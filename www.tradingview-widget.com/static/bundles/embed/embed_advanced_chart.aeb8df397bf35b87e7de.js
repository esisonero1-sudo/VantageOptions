(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [6425, 73127, 77038], {
        320403(e, t) {
            "use strict";
            var i, s = !("undefined" == typeof window || !window.document || !window.document.createElement);

            function n() {
                if (i) return i;
                if (!s || !window.document.body) return "indeterminate";
                var e = window.document.createElement("div");
                return e.appendChild(document.createTextNode("ABCD")), e.dir = "rtl", e.style.fontSize = "14px", e.style.width = "4px", e.style.height = "1px", e.style.position = "absolute", e.style.top = "-1000px", e.style.overflow = "scroll", document.body.appendChild(e), i = "reverse", e.scrollLeft > 0 ? i = "default" : (e.scrollLeft = 1, 0 === e.scrollLeft && (i = "negative")), document.body.removeChild(e), i
            }
            t.detectScrollType = n, t.getNormalizedScrollLeft = function(e, t) {
                var i = e.scrollLeft;
                if ("rtl" !== t) return i;
                var s = n();
                if ("indeterminate" === s) return Number.NaN;
                switch (s) {
                    case "negative":
                        return e.scrollWidth - e.clientWidth + i;
                    case "reverse":
                        return e.scrollWidth - e.clientWidth - i
                }
                return i
            }
        },
        620622(e, t, i) {
            "use strict";
            var {
                clone: s
            } = i(478243), n = i(484175).MagnetMode;
            const {
                defaultsAsIs: r,
                userDefaultsToken: o,
                defaultsOverridesVersion: a,
                applyDefaultOverridesToLinetools: l,
                getOverriddenThemedColors: u
            } = i(706167);
            var c = function(e) {
                void 0 === TradingView.defaultProperties && (TradingView.defaultProperties = {
                    drawings: {
                        magnet: !1,
                        magnetSnapsToIndicators: !1,
                        magnetMode: n.WeakMagnet,
                        stayInDrawingMode: !1,
                        drawOnAllCharts: !0,
                        drawOnAllChartsMode: 1
                    }
                }, l());
                for (var t = e.split("."), i = TradingView.defaultProperties, r = 0; r < t.length; r++) i && (i = i[t[r]]);
                return null != i ? s(i) : {}
            };

            function d(e) {
                return r(e, c)
            }
            TradingView.saveDefaults = function(e, t) {
                void 0 === t ? TVSettings.remove(e) : TVSettings.setJSON(e, t)
            }, TradingView.factoryDefaults = c, window.defaults = d;
            const {
                setDefaultPropertyDeps: h
            } = i(29061);
            h({
                userDefaults: d,
                factoryDefaults: c,
                userDefaultsToken: o,
                defaultsOverridesVersion: a,
                saveDefaults: TradingView.saveDefaults,
                getOverriddenThemedColors: u
            }), t.defaults = d, t.factoryDefaults = c, TradingView.saveDefaults
        },
        810190(e) {
            "use strict";
            var t = {},
                i = {
                    XCBT: "CBOT",
                    XNYM: "NYMEX",
                    XCME: "CME",
                    XCEC: "COMEX"
                };
            t.convertSymbolDataToTV = function(e, t, s) {
                return s = 2 === s || "floor" === s || "pit" === s ? "PIT" : "GBX", t && i[t] ? {
                    status: "ok",
                    data: {
                        symbol: e,
                        exchange: i[t] + "_" + s
                    }
                } : {
                    status: "error",
                    data: "Exchange `" + t + "` is not supported"
                }
            }, e.exports = t
        },
        934490(e, t, i) {
            "use strict";
            var s = i(413274),
                n = i(847455),
                r = i(506990),
                o = i(742986),
                a = (i(192469), i(172751), i(438867), i(286915), i(784887), i(803718), i(763582), i(767016), i(153855)),
                l = (i(89627), i(190538), i(441035)),
                u = (i(683008), i(826408)),
                c = i(904187),
                d = i(739643),
                h = i(329178);
            const p = async e => {
                    const [t, s] = await Promise.all([Promise.all([i.e(4509), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(25648)]).then(i.bind(i, 602669)), Promise.all([i.e(4509), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(25648)]).then(i.bind(i, 934294))]), n = t.LineToolRiskRewardLong, r = s.LineToolRiskRewardShort;
                    return (0, h.registerLoadedLineTool)((0, h.asLineToolName)("LineToolRiskRewardLong"), n, !1), (0, h.registerLoadedLineTool)((0, h.asLineToolName)("LineToolRiskRewardShort"), r, !1), "LineToolRiskRewardLong" === e ? n : r
                },
                m = new Map([
                    ["LineToolImage", async () => (await Promise.all([i.e(59305), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(47692)]).then(i.bind(i, 922380))).LineToolImage],
                    ["LineToolPriceNote", async () => (await Promise.all([i.e(35007), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(24013)]).then(i.bind(i, 843936))).LineToolPriceNote],
                    ["LineToolTextNote", async () => (await Promise.all([i.e(79359), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(5917)]).then(i.bind(i, 620309))).LineToolTextNote],
                    ["LineToolNote", async () => (await Promise.all([i.e(53404), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(98557)]).then(i.bind(i, 644817))).LineToolNote],
                    ["LineToolFibSpiral", async () => (await Promise.all([i.e(10318), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(57234)]).then(i.bind(i, 220265))).LineToolFibSpiral],
                    ["LineToolCircleLines", async () => (await Promise.all([i.e(23770), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(81758)]).then(i.bind(i, 911998))).LineToolCyclicLines],
                    ["LineToolNoteAbsolute", async () => (await Promise.all([i.e(53404), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(98557)]).then(i.bind(i, 644817))).LineToolNoteAbsolute],
                    ["LineToolTable", async () => (await Promise.all([i.e(59563), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(39843)]).then(i.bind(i, 102578))).LineToolTable],
                    ["LineToolFibRetracement", async () => (await Promise.all([i.e(69627), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(52129), i.e(52341), i.e(24137)]).then(i.bind(i, 561220))).LineToolFibRetracement],
                    ["LineToolFibChannel", async () => (await Promise.all([i.e(69627), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(52129), i.e(74878)]).then(i.bind(i, 249390))).LineToolFibChannel],
                    ["LineToolFibSpeedResistanceArcs", async () => (await Promise.all([i.e(7880), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(26070)]).then(i.bind(i, 884853))).LineToolFibSpeedResistanceArcs],
                    ["LineToolProjection", async () => (await Promise.all([i.e(68097), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(72132), i.e(79134)]).then(i.bind(i, 851367))).LineToolProjection],
                    ["LineToolTrendBasedFibExtension", async () => (await Promise.all([i.e(69627), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(52129), i.e(52341), i.e(10788)]).then(i.bind(i, 302062))).LineToolTrendBasedFibExtension],
                    ["LineToolElliott", async () => (await Promise.all([i.e(55851), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(74570)]).then(i.bind(i, 788425))).LineToolElliott],
                    ["LineToolFibCircles", async () => (await Promise.all([i.e(31114), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(84984)]).then(i.bind(i, 808737))).LineToolFibCircles],
                    ["LineToolVertLine", async () => (await Promise.all([i.e(80695), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(1826)]).then(i.bind(i, 204928))).LineToolVertLine],
                    ["LineToolCrossLine", async () => (await Promise.all([i.e(81979), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(64158)]).then(i.bind(i, 679413))).LineToolCrossLine],
                    ["LineToolBarsPattern", async () => (await Promise.all([i.e(94853), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(64890)]).then(i.bind(i, 16449))).LineToolBarsPattern],
                    ["LineToolTrendBasedFibTime", async () => (await Promise.all([i.e(38243), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(90470)]).then(i.bind(i, 369509))).LineToolTrendBasedFibTime],
                    ["LineToolFibTimeZone", async () => (await Promise.all([i.e(94071), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(64588)]).then(i.bind(i, 569630))).LineToolFibTimeZone],
                    ["LineToolDateRange", async () => (await Promise.all([i.e(90732), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(34647)]).then(i.bind(i, 505501))).LineToolDateRange],
                    ["LineToolPriceRange", async () => (await Promise.all([i.e(90732), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(34647)]).then(i.bind(i, 920681))).LineToolPriceRange],
                    ["LineToolDateAndPriceRange", async () => (await Promise.all([i.e(90732), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(34647)]).then(i.bind(i, 451840))).LineToolDateAndPriceRange],
                    ["LineToolParallelChannel", async () => (await Promise.all([i.e(52929), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(46250)]).then(i.bind(i, 707637))).LineToolParallelChannel],
                    ["LineToolTrendAngle", async () => (await Promise.all([i.e(40534), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(64097), i.e(27052)]).then(i.bind(i, 290129))).LineToolTrendAngle],
                    ["LineToolTrendLine", async () => (await Promise.all([i.e(86332), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(64097), i.e(74409)]).then(i.bind(i, 663173))).LineToolTrendLine],
                    ["LineToolInfoLine", async () => (await Promise.all([i.e(86332), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(64097), i.e(74409)]).then(i.bind(i, 568532))).LineToolInfoLine],
                    ["LineToolPitchfan", async () => (await Promise.all([i.e(41641), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(50317)]).then(i.bind(i, 474057))).LineToolPitchfan],
                    ["LineToolGannSquare", async () => (await Promise.all([i.e(46498), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(45947)]).then(i.bind(i, 318215))).LineToolGannSquare],
                    ["LineToolFibSpeedResistanceFan", async () => (await Promise.all([i.e(10823), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(21596)]).then(i.bind(i, 6015))).LineToolFibSpeedResistanceFan],
                    ["LineToolGannComplex", async () => (await Promise.all([i.e(30328), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(47296), i.e(52086)]).then(i.bind(i, 201189))).LineToolGannComplex],
                    ["LineToolGannFixed", async () => (await Promise.all([i.e(30328), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(47296), i.e(71596)]).then(i.bind(i, 678091))).LineToolGannFixed],
                    ["LineToolGannFan", async () => (await Promise.all([i.e(23347), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(56409)]).then(i.bind(i, 338041))).LineToolGannFan],
                    ["LineToolFibWedge", async () => (await Promise.all([i.e(85474), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(72132), i.e(46739)]).then(i.bind(i, 294784))).LineToolFibWedge],
                    ["LineToolPitchfork", async () => (await Promise.all([i.e(41641), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(50317)]).then(i.bind(i, 863372))).LineToolPitchfork],
                    ["LineToolDisjointAngle", async () => (await Promise.all([i.e(22870), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(20031), i.e(87607)]).then(i.bind(i, 231708))).LineToolDisjointChannel],
                    ["LineToolFlatBottom", async () => (await Promise.all([i.e(22870), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(20031), i.e(8336)]).then(i.bind(i, 712399))).LineToolFlatBottom],
                    ["LineToolIcon", async () => (await Promise.all([i.e(33677), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(27458), i.e(23114)]).then(i.bind(i, 74450))).LineToolIcon],
                    ["LineToolEmoji", async () => (await Promise.all([i.e(14645), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(27458), i.e(88697)]).then(i.bind(i, 179169))).LineToolEmoji],
                    ["LineToolSticker", async () => (await Promise.all([i.e(14645), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(27458), i.e(30774)]).then(i.bind(i, 500069))).LineToolSticker],
                    ["LineToolHeadAndShoulders", async () => (await Promise.all([i.e(70973), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(77242), i.e(83119)]).then(i.bind(i, 724387))).LineToolHeadAndShoulders],
                    ["LineToolRotatedRectangle", async () => (await Promise.all([i.e(71684), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(44468)]).then(i.bind(i, 617124))).LineToolRotatedRectangle],
                    ["LineToolTrianglePattern", async () => (await Promise.all([i.e(98127), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(77242), i.e(71632)]).then(i.bind(i, 213541))).LineToolTrianglePattern],
                    ["LineToolTriangle", async () => (await Promise.all([i.e(71684), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(21977)]).then(i.bind(i, 551680))).LineToolTriangle],
                    ["LineTool5PointsPattern", async () => (await Promise.all([i.e(98127), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(77242), i.e(2501)]).then(i.bind(i, 863025))).LineTool5PointsPattern],
                    ["LineToolThreeDrivers", async () => (await Promise.all([i.e(58881), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(65995), i.e(93765)]).then(i.bind(i, 872700))).LineToolThreeDrivers],
                    ["LineToolABCD", async () => (await Promise.all([i.e(58881), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(65995), i.e(86237)]).then(i.bind(i, 602037))).LineToolABCD],
                    ["LineToolPolyline", async () => (await Promise.all([i.e(71684), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(15734)]).then(i.bind(i, 815853))).LineToolPolyline],
                    ["LineToolPrediction", async () => (await Promise.all([i.e(43625), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(72186)]).then(i.bind(i, 666462))).LineToolPrediction],
                    ["LineToolPath", async () => (await Promise.all([i.e(42643), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(43496)]).then(i.bind(i, 522887))).LineToolPath],
                    ["LineToolArrowMarker", async () => (await Promise.all([i.e(92799), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(9075)]).then(i.bind(i, 506597))).LineToolArrowMarker],
                    ["LineToolPriceLabel", async () => (await Promise.all([i.e(74061), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(73397)]).then(i.bind(i, 179332))).LineToolPriceLabel],
                    ["LineToolSignpost", async () => (await Promise.all([i.e(40650), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(3524)]).then(i.bind(i, 188787))).LineToolSignpost],
                    ["LineToolBrush", async () => (await Promise.all([i.e(43352), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(77479)]).then(i.bind(i, 53369))).LineToolBrush],
                    ["LineToolArc", async () => (await Promise.all([i.e(71684), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(40243)]).then(i.bind(i, 76623))).LineToolArc],
                    ["LineToolCallout", async () => (await Promise.all([i.e(22175), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(10643)]).then(i.bind(i, 358250))).LineToolCallout],
                    ["LineToolBalloon", async () => (await Promise.all([i.e(51562), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(66040)]).then(i.bind(i, 304821))).LineToolBalloon],
                    ["LineToolComment", async () => (await Promise.all([i.e(51562), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(66040)]).then(i.bind(i, 338651))).LineToolComment],
                    ["LineToolText", async () => (await Promise.all([i.e(22175), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(18072)]).then(i.bind(i, 204104))).LineToolText],
                    ["LineToolHorzLine", async () => (await Promise.all([i.e(76528), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(20557), i.e(6852)]).then(i.bind(i, 914285))).LineToolHorzLine],
                    ["LineToolHorzRay", async () => (await Promise.all([i.e(81979), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(20557), i.e(71662)]).then(i.bind(i, 378345))).LineToolHorzRay],
                    ["LineToolRectangle", async () => (await Promise.all([i.e(47561), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(33124)]).then(i.bind(i, 450402))).LineToolRectangle],
                    ["LineToolCircle", async () => (await Promise.all([i.e(39721), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(16421), i.e(44165)]).then(i.bind(i, 428096))).LineToolCircle],
                    ["LineToolEllipse", async () => (await Promise.all([i.e(39721), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(16421), i.e(10505)]).then(i.bind(i, 720026))).LineToolEllipse],
                    ["LineToolTimeCycles", async () => (await Promise.all([i.e(86444), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(47390)]).then(i.bind(i, 526692))).LineToolTimeCycles],
                    ["LineToolSineLine", async () => (await Promise.all([i.e(23770), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(7637)]).then(i.bind(i, 311207))).LineToolSineLine],
                    ["LineToolGhostFeed", async () => (await Promise.all([i.e(67910), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(50927)]).then(i.bind(i, 282352))).LineToolGhostFeed],
                    ["LineToolBezierQuadro", async () => (await Promise.all([i.e(86444), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(36536), i.e(61877)]).then(i.bind(i, 101367))).LineToolBezierQuadro],
                    ["LineToolBezierCubic", async () => (await Promise.all([i.e(86444), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(36536), i.e(993)]).then(i.bind(i, 563245))).LineToolBezierCubic],
                    ["LineToolArrow", async () => (await Promise.all([i.e(86332), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(64097), i.e(74409)]).then(i.bind(i, 819306))).LineToolArrow],
                    ["LineToolRay", async () => (await Promise.all([i.e(86332), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(64097), i.e(74409)]).then(i.bind(i, 993105))).LineToolRay],
                    ["LineToolExtended", async () => (await Promise.all([i.e(86332), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(64097), i.e(74409)]).then(i.bind(i, 499818))).LineToolExtended],
                    ["LineToolSchiffPitchfork", async () => (await Promise.all([i.e(41641), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(50317)]).then(i.bind(i, 625915))).LineToolSchiffPitchfork],
                    ["LineToolSchiffPitchfork2", async () => (await Promise.all([i.e(41641), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(50317)]).then(i.bind(i, 822541))).LineToolSchiffPitchfork2],
                    ["LineToolInsidePitchfork", async () => (await Promise.all([i.e(41641), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(75808), i.e(50317)]).then(i.bind(i, 25651))).LineToolInsidePitchfork],
                    ["LineToolTextAbsolute", async () => (await Promise.all([i.e(22175), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(18072)]).then(i.bind(i, 204104))).LineToolTextAbsolute],
                    ["LineToolArrowMarkLeft", async () => (await Promise.all([i.e(17905), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(25634)]).then(i.bind(i, 318641))).LineToolArrowMarkLeft],
                    ["LineToolArrowMarkRight", async () => (await Promise.all([i.e(17905), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(25634)]).then(i.bind(i, 318641))).LineToolArrowMarkRight],
                    ["LineToolArrowMarkUp", async () => (await Promise.all([i.e(17905), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(25634)]).then(i.bind(i, 318641))).LineToolArrowMarkUp],
                    ["LineToolArrowMarkDown", async () => (await Promise.all([i.e(17905), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(25634)]).then(i.bind(i, 318641))).LineToolArrowMarkDown],
                    ["LineToolFlagMark", async () => (await Promise.all([i.e(66331), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(11911)]).then(i.bind(i, 675706))).LineToolFlagMark],
                    ["LineToolCypherPattern", async () => (await Promise.all([i.e(98127), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(77242), i.e(2501)]).then(i.bind(i, 476715))).LineToolCypherPattern],
                    ["LineToolElliottImpulse", async () => (await Promise.all([i.e(55851), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(74570)]).then(i.bind(i, 788425))).LineToolElliottImpulse],
                    ["LineToolElliottTriangle", async () => (await Promise.all([i.e(55851), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(74570)]).then(i.bind(i, 788425))).LineToolElliottTriangle],
                    ["LineToolElliottTripleCombo", async () => (await Promise.all([i.e(55851), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(74570)]).then(i.bind(i, 788425))).LineToolElliottTripleCombo],
                    ["LineToolElliottCorrection", async () => (await Promise.all([i.e(55851), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(74570)]).then(i.bind(i, 788425))).LineToolElliottCorrection],
                    ["LineToolElliottDoubleCombo", async () => (await Promise.all([i.e(55851), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(74570)]).then(i.bind(i, 788425))).LineToolElliottDoubleCombo],
                    ["LineToolRiskRewardLong", () => p("LineToolRiskRewardLong")],
                    ["LineToolRiskRewardShort", () => p("LineToolRiskRewardShort")],
                    ["LineToolPosition", async () => (await Promise.all([i.e(89004), i.e(36751), i.e(66472), i.e(84179), i.e(63604)]).then(i.bind(i, 893958))).LineToolPosition],
                    ["LineToolOrder", async () => (await Promise.all([i.e(9652), i.e(36751), i.e(66472), i.e(84179), i.e(88483)]).then(i.bind(i, 347624))).LineToolOrder],
                    ["LineToolHighlighter", async () => (await Promise.all([i.e(43352), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(77479)]).then(i.bind(i, 326082))).LineToolHighlighter]
                ]);
            m.set("LineToolTweet", async () => (await Promise.all([i.e(38779), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(26976), i.e(20247)]).then(i.bind(i, 280201))).LineToolTweet), m.set("LineToolIdea", async () => (await Promise.all([i.e(40635), i.e(91335), i.e(90647), i.e(23892), i.e(98133), i.e(36751), i.e(64751), i.e(66472), i.e(61779), i.e(63538), i.e(26976), i.e(64320), i.e(84436)]).then(i.bind(i, 495585))).LineToolIdea);
            const y = new Map([
                ["LineToolAnchoredVWAP", async () => (await Promise.all([i.e(6336), i.e(36751), i.e(64751), i.e(61779), i.e(73139), i.e(12832), i.e(93658), i.e(56085), i.e(42628)]).then(i.bind(i, 212578))).LineToolAnchoredVWAP],
                ["LineToolRegressionTrend", async () => (await Promise.all([i.e(1926), i.e(36751), i.e(66472), i.e(73139), i.e(56085), i.e(1100)]).then(i.bind(i, 761536))).LineToolRegressionTrend],
                ["LineToolVbPFixed", async () => (await Promise.all([i.e(15879), i.e(36751), i.e(64751), i.e(61779), i.e(73139), i.e(12832), i.e(56085), i.e(70059)]).then(i.bind(i, 821132))).LineToolVbPFixed],
                ["LineToolFixedRangeVolumeProfile", async () => (await Promise.all([i.e(15879), i.e(36751), i.e(64751), i.e(61779), i.e(73139), i.e(12832), i.e(56085), i.e(70059)]).then(i.bind(i, 587433))).LineToolFixedRangeVolumeProfile]
            ]);
            y.set("LineToolAnchoredVolumeProfile", async () => (await Promise.all([i.e(15879), i.e(36751), i.e(64751), i.e(61779), i.e(73139), i.e(12832), i.e(56085), i.e(70059)]).then(i.bind(i, 393480))).LineToolAnchoredVolumeProfile), (0, h.setLineToolLoader)({
                loadLineTool: async function(e) {
                    const t = y.has(e),
                        i = (0, u.ensureDefined)((t ? y : m).get(e)),
                        s = (0, u.ensureDefined)(await i());
                    (0, h.registerLoadedLineTool)(e, s, t)
                },
                loadMetaInfoIfRequired: async function(e) {
                    (function(e) {
                        return !!["LineToolRiskRewardLong", "LineToolRiskRewardShort"].includes(e) || (0, d.isStudyLineToolName)(e) || y.has((0, h.asLineToolName)(e))
                    })(e) && await (0, c.studyMetaInfoRepository)().findAllJavaStudies()
                }
            }, m.keys(), y.keys());
            var _ = i(102110);
            var g = i(202e3);
            class f extends g.DialogRenderer {
                show(e) {
                    const t = this._promise = Promise.all([Promise.all([i.e(55156), i.e(20866), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(33207), i.e(96927), i.e(57817), i.e(27121), i.e(23799), i.e(96125), i.e(29541), i.e(56249), i.e(96381), i.e(54562), i.e(32207), i.e(22375), i.e(91953), i.e(44765), i.e(61013), i.e(54523), i.e(24111), i.e(52127), i.e(24663), i.e(79229), i.e(58092), i.e(70342), i.e(83083), i.e(4836), i.e(85681), i.e(48868), i.e(45131), i.e(39035), i.e(22074), i.e(32789), i.e(15128), i.e(82775), i.e(85376), i.e(71413), i.e(60819), i.e(89873), i.e(91951), i.e(21796), i.e(90497), i.e(66747), i.e(78312), i.e(72879), i.e(93278), i.e(31343), i.e(96726), i.e(42868), i.e(80665), i.e(98671), i.e(36137), i.e(9553), i.e(80912)]).then(i.bind(i, 641348)), this._loadDeps()]).then(([i, s]) => {
                        this._promise === t && (this._dialog && (this._dialog.hide(), this._dialog.visible().unsubscribe(this._subscribe)), this._dialog = new i.DetailsDialogRenderer(s), this._dialog.visible().subscribe(this._subscribe), this._dialog.show(e))
                    })
                }
                hide() {
                    this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe)
                }
                constructor(e) {
                    super(), this._dialog = null, this._promise = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }, this._loadDeps = e.loadDeps
                }
            }
            var S = i(167079),
                b = i(958409);
            async function v() {
                const {
                    createDetailsUserState: e
                } = await i.e(36661).then(i.bind(i, 973218));
                return e(() => {})
            }
            var w = i(762304);
            (0, w.isFeaturesetEnabled)("use_localstorage_for_settings") && l.sync(void 0), (0, i(592055).disableGlassOnPage)();
            var P = i(706167),
                T = i(93738),
                C = i(686285),
                L = i(23132),
                I = i(613923),
                x = i(563923),
                R = i(173067),
                E = i(283947),
                A = i(917651),
                D = i(341456);
            const M = new Set([L.ChartStyle.Renko, L.ChartStyle.Kagi, L.ChartStyle.PnF, L.ChartStyle.LineBreak]);

            function k(e, t) {
                return M.has(e) && I.Interval.isIntraday(t)
            }

            function F(e) {
                return e.hasModel()
            }

            function V(e) {
                return e.model().model().mainSeries().style()
            }
            var O = i(252451),
                B = i(76475),
                N = i(897222),
                W = i(380133),
                $ = i(20413);

            function U(e, t = {}) {
                const {
                    onStopped: s
                } = t;
                let n = !1,
                    r = null;
                const o = () => {
                        r = Promise.all([i.e(8963), i.e(67365)]).then(i.bind(i, 848422)).then(({
                            showSessionRejectedDialog: t
                        }) => t({
                            isSignedIn: (0, $.isAuthenticated)(),
                            canSignIn: !(0, w.isFeaturesetEnabled)("widget"),
                            onSignIn: u,
                            onSignInAgain: () => {
                                (0, $.getLoginStateChange)().subscribe(null, () => {
                                    (0, $.isAuthenticated)() ? o(): (e.resumeConnection(), u())
                                }, !0), window.TradingView.signOut()
                            },
                            onClose: () => {
                                r = null
                            }
                        }))
                    },
                    a = () => {
                        s ? .(), o()
                    },
                    l = () => {
                        (0, $.isAuthenticated)() || null === e.sessionRejected().value() || null !== r || o()
                    },
                    u = () => {
                        (0, W.runOrSignIn)(() => e.resumeConnection(), {
                            source: "session rejected",
                            onUnmountEvent: l
                        })
                    };
                e.sessionRejected().subscribe(t => null === t ? (r ? .then(e => e()), void(r = null)) : null === r ? n || (0, $.isAuthenticated)() || (0, w.isFeaturesetEnabled)("widget") || (0, N.isOnMobileAppPage)("any") ? void a() : (n = !0, void(0, B.fetch)("/accounts/logout/", {
                    method: "POST",
                    headers: {
                        accept: "html"
                    },
                    credentials: "same-origin"
                }).then(t => t.ok ? e.resumeConnection() : a(), a)) : void 0)
            }
            var z = i(93117);

            function H() {
                return Promise.all([i.e(7370), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(95325), i.e(71421), i.e(56259), i.e(57817), i.e(67708), i.e(63082), i.e(26369), i.e(27611), i.e(71026), i.e(13082), i.e(91951), i.e(56438), i.e(29762), i.e(71753)]).then(i.bind(i, 734784))
            }
            var j = i(178674),
                K = i(947765),
                q = i(929400),
                G = i(946101),
                Y = i(48580),
                Q = i(86854),
                X = i(696346);
            var Z = i(250580),
                J = i(117746),
                ee = i(111163);
            const te = (0, Y.getLogger)("SymbolSearchDialog");

            function ie(e, t) {
                if (!(0, Q.areShortcutsEnabled)() || ! function(e) {
                        if (e.ctrlKey) return !1;
                        if (e.metaKey) return !1;
                        if (!e.charCode) return !1;
                        if (!e.which || e.which <= 32) return !1;
                        const t = e.target;
                        return !(t && (/^(input|textarea)$/i.test(t.tagName) || t.isContentEditable || "listbox" === t.getAttribute("role")) || X.keypressSharedLock.isHeld())
                    }(e)) return !1;
                e.preventDefault();
                const i = String.fromCharCode(e.charCode);
                return (0, w.isFeaturesetEnabled)("show_interval_dialog_on_key_press") && function(e) {
                    return /[1-9]/.test(e)
                }(i) ? t.showChangeIntervalDialog({
                    initVal: i
                }) : (0, w.isFeaturesetEnabled)("symbol_search_hot_key") && (ne(t.symbolSearchUI, {
                    defaultValue: i,
                    selectSearchOnInit: !1,
                    source: "keyboard",
                    searchType: "supercharts",
                    trackResultsOptions: {
                        trackResults: !(0, w.isFeaturesetEnabled)("widget"),
                        emptySearchType: Z.EmptySearchType.EmptyResultChart
                    },
                    enableOptionsChain: (0, w.isFeaturesetEnabled)("symbol_search_option_chain_selector")
                }), (0, J.trackEvent)("GUI", "SS", "hotkey")), !0
            }
            class se {
                activate() {
                    this._isActive || (this._isActive = !0, this._deps.preloadChangeIntervalDialog(), window.addEventListener("keypress", e => {
                        ie(e, this._deps)
                    }))
                }
                constructor(e) {
                    this._isActive = !1, this._deps = e
                }
            }
            async function ne(e, t) {
                try {
                    await e.show(t)
                } catch (e) {
                    te.logError(`The symbol search dialog failed to load or CustomUI rejected symbol selection ${(0,ee.getErrorMessage)(e)}`)
                }
            }
            var re = i(508956);

            function oe(e, t, i, s) {
                const n = document.createElement("link");
                n.rel = e, s && (n.as = s), i && (n.crossOrigin = i), n.href = String(t), document.head.appendChild(n)
            }
            var ae = i(523062);
            const le = (0, b.default)(() => {
                (function(e, {
                    crossOrigin: t
                }) {
                    oe("preconnect", e, t)
                })((0, ae.getSymbolSearchUrl)(), {
                    crossOrigin: "anonymous"
                })
            });
            class ue extends g.DialogRenderer {
                show(e) {
                    le(), this._load().then(t => {
                        this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = t, t.visible().subscribe(this._subscribe), t.show(e), re.emit("compare_add")
                    })
                }
                hide() {
                    this._dialog ? .hide()
                }
                _load() {
                    return Promise.all([this._loadCompareChartHost(), i.e(17336).then(i.bind(i, 311745)), Promise.all([i.e(66347), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(5293), i.e(54629), i.e(62573), i.e(56249), i.e(61068), i.e(54562), i.e(99543), i.e(30055), i.e(22375), i.e(61013), i.e(79443), i.e(24111), i.e(53754), i.e(52127), i.e(67961), i.e(63457), i.e(73022), i.e(65842), i.e(23687), i.e(62197), i.e(67471), i.e(7775), i.e(39979), i.e(70927), i.e(69311), i.e(75213), i.e(55677), i.e(83957), i.e(46835), i.e(73120), i.e(2737), i.e(91951), i.e(71126), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(5241), i.e(13496), i.e(275), i.e(87079), i.e(66913), i.e(22347)]).then(i.bind(i, 371640)), this._loadDeps()]).then(([e, t, i, s]) => i.getCompareDialogRenderer(new t.CompareModel(e), s))
                }
                constructor(e, t) {
                    super(), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }, this._loadCompareChartHost = e, this._loadDeps = t
                }
            }

            function ce() {
                return Promise.all([i.e(37597), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(5293), i.e(54629), i.e(62573), i.e(56249), i.e(54562), i.e(99543), i.e(30055), i.e(22375), i.e(61013), i.e(79443), i.e(24111), i.e(53754), i.e(52127), i.e(67961), i.e(63457), i.e(73022), i.e(65842), i.e(23687), i.e(62197), i.e(67471), i.e(7775), i.e(39979), i.e(70927), i.e(69311), i.e(75213), i.e(55677), i.e(83957), i.e(46835), i.e(73120), i.e(99538), i.e(91951), i.e(71126), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(5241), i.e(13496), i.e(275), i.e(87079), i.e(66913), i.e(68481)]).then(i.bind(i, 60139))
            }
            async function de() {
                const {
                    showDefaultSearchDialog: e
                } = await ce();
                return e
            }
            async function he() {
                le();
                const {
                    showSymbolSearchItemsDialog: e
                } = await Promise.all([i.e(37597), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(5293), i.e(54629), i.e(62573), i.e(56249), i.e(54562), i.e(99543), i.e(30055), i.e(22375), i.e(61013), i.e(79443), i.e(24111), i.e(53754), i.e(52127), i.e(67961), i.e(63457), i.e(73022), i.e(65842), i.e(23687), i.e(62197), i.e(67471), i.e(7775), i.e(39979), i.e(70927), i.e(69311), i.e(75213), i.e(55677), i.e(83957), i.e(46835), i.e(73120), i.e(99538), i.e(91951), i.e(71126), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(5241), i.e(13496), i.e(275), i.e(87079), i.e(66913), i.e(68481)]).then(i.bind(i, 428453));
                return e
            }

            function pe(e) {
                return {
                    showSymbolSearchDialog: t => {
                        !async function(t) {
                            const [i, s] = await Promise.all([he(), e()]);
                            i(t, s)
                        }(t)
                    },
                    preload: () => {
                        Promise.all([he(), e()])
                    }
                }
            }
            var me = i(189625);
            class ye {
                async show(e) {
                    if (null !== this._provider) {
                        const t = await this._provider.getSymbol(e.accountTradableEnabled ? {
                                accountTradableEnabled: !0
                            } : void 0),
                            i = (0, me.getSymbolSearchCompleteOverrideFunction)(),
                            s = await i(t.symbol);
                        return e.setSymbol ? e.setSymbol(s, "symbol search UI") : o.linking.setSymbolAndLogInitiator(s.symbol, "symbol search UI"), {
                            symbol: s.symbol
                        }
                    }
                    le();
                    const [t, i] = await this._load();
                    return new Promise(s => {
                        t({ ...e,
                            onSearchComplete: e => {
                                s({
                                    symbol: e.symbol
                                })
                            }
                        }, i)
                    })
                }
                setProvider(e) {
                    this._provider = e
                }
                preload() {
                    null === this._provider && this._load()
                }
                preconnect() {
                    null === this._provider && le()
                }
                constructor(e, t) {
                    this._provider = null, this._load = (0, b.default)(() => Promise.all([e(), t()]))
                }
            }

            function _e() {
                return Promise.all([i.e(40528), i.e(36771), i.e(3785), i.e(67708), i.e(63082), i.e(96066), i.e(48839), i.e(18570), i.e(91951), i.e(80293), i.e(46772)]).then(i.bind(i, 569272))
            }
            let ge = null;

            function fe(e) {
                const t = ge = _e().then(i => {
                    t === ge && i.showChangeIntervalDialog(e)
                });
                return t
            }
            async function Se() {
                const {
                    OptionsSymbolSearch: e
                } = await Promise.all([i.e(84972), i.e(97941), i.e(71755), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(33207), i.e(49883), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(29541), i.e(62573), i.e(56249), i.e(32207), i.e(99543), i.e(30065), i.e(91953), i.e(23687), i.e(72721), i.e(55125), i.e(45131), i.e(8739), i.e(91951), i.e(23826), i.e(94052), i.e(60072), i.e(68353)]).then(i.bind(i, 315562));
                return {
                    itemsDialog: {
                        markedListFlag: null,
                        optionsSymbolSearch: e,
                        trading: null
                    },
                    isOpenBlocked: null
                }
            }

            function be(e) {
                return {
                    getActiveChartData: () => {
                        const t = e.activeChartWidget.value().model().mainSeries(),
                            i = t.quotes();
                        return {
                            symbolName: t.getSymbolName(),
                            interval: t.interval(),
                            quotes: i && {
                                currencyCode: i.currency_code,
                                lastPrice: i.last_price,
                                lastPriceTime: i.lp_time,
                                primaryName: i["symbol-primaryname"]
                            }
                        }
                    }
                }
            }
            var ve = i(211039),
                we = i(901947),
                Pe = i(683137),
                Te = i(132070),
                Ce = i(140897),
                Le = i(270931),
                Ie = i(535122),
                xe = i(429130),
                Re = i(414417),
                Ee = i(717481);
            var Ae = i(756642);
            var De = i(478243),
                Me = i(238182),
                ke = i(110464),
                Fe = i(722562);
            var Ve = i(938029);
            async function Oe(e, t, s, n, r, o = G.ConfirmInputsType.Default, a, l, u) {
                let c, d = [];
                const h = e.model().model(),
                    p = (0, De.clone)(t),
                    m = new Fe.Property({
                        inputs: p
                    }),
                    y = function(e, t) {
                        return t === G.ConfirmInputsType.Symbol ? e.inputs.filter(t => t.id === e.symbolInputId()) : e.inputs.filter(e => e.confirm)
                    }(s, o),
                    _ = () => {
                        c && h.removeCustomSource(c)
                    },
                    g = () => {
                        _(), r()
                    },
                    f = e => {
                        n({
                            inputs: e,
                            parentSources: d
                        }), _()
                    },
                    S = y.filter(ke.isTimeOrPriceNotHiddenInput);
                if (S.length > 0) try {
                    const t = await Promise.all([i.e(26981), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(63082), i.e(62573), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(77271), i.e(79443), i.e(62598), i.e(27611), i.e(44096), i.e(41737), i.e(88804), i.e(33291), i.e(36079), i.e(10442), i.e(96149), i.e(56917), i.e(15456), i.e(91951), i.e(23826), i.e(94052), i.e(97051), i.e(25447), i.e(3039)]).then(i.bind(i, 178589)),
                        n = await t.selectInputValuesOnChart(e, S, m, s.shortDescription, s.inputs);
                    if (c = n.customSourceId, n.destPane && Me.StudyMetaInfo.getSourceInputIds(s).length > 0) {
                        const e = n.destPane.mainDataSource();
                        d = e === h.mainSeries() ? [] : [e]
                    } else d = []
                } catch (e) {
                    return void g()
                }
                S.length !== y.length ? Promise.all([i.e(26981), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(63082), i.e(62573), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(77271), i.e(79443), i.e(62598), i.e(27611), i.e(44096), i.e(41737), i.e(88804), i.e(33291), i.e(36079), i.e(10442), i.e(96149), i.e(56917), i.e(15456), i.e(91951), i.e(23826), i.e(94052), i.e(97051), i.e(25447), i.e(3039)]).then(i.bind(i, 978471)).then(t => {
                    const n = new t.ConfirmInputsDialogRenderer(function(e) {
                        if (e === G.ConfirmInputsType.Symbol) return T.t(null, void 0, i(344320));
                        return T.t(null, void 0, i(747259))
                    }(o), y, m, o, s, f, g, (0, Ve.getTimezoneName)(e.model()), void 0, a, l, u);
                    return n.show(), n
                }) : f(m.state().inputs || {})
            }
            let Be = null;
            class Ne extends g.DialogRenderer {
                show(e) {
                    const t = this._chartWidgetCollection,
                        s = t.activeChartWidget.value();
                    return s.generalPropertiesDefinitions().then(n => Promise.all([Promise.all([i.e(16306), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(54629), i.e(63082), i.e(62573), i.e(56249), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(30055), i.e(22375), i.e(77271), i.e(79443), i.e(54523), i.e(53754), i.e(97911), i.e(67961), i.e(62598), i.e(45981), i.e(27611), i.e(25903), i.e(78325), i.e(65842), i.e(44096), i.e(94079), i.e(41737), i.e(47361), i.e(3225), i.e(71026), i.e(88804), i.e(33291), i.e(36079), i.e(10442), i.e(96149), i.e(67345), i.e(56917), i.e(76229), i.e(72834), i.e(13050), i.e(79591), i.e(43679), i.e(93256), i.e(80496), i.e(91951), i.e(71126), i.e(3469), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(13496), i.e(97051), i.e(25447), i.e(87834), i.e(50625)]).then(i.bind(i, 510969)), this._loadCustomIntervals()]).then(([i, r]) => {
                        const o = new i.GeneralChartPropertiesDialogRenderer({
                            chartWidgetCollection: t,
                            propertyPages: n,
                            activePageId: this._activePageId,
                            model: s.model(),
                            openSolution: this._openSolution,
                            symbolSearch: this._symbolSearch,
                            getCustomIntervals: r
                        });
                        return this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = o, o.visible().subscribe(this._subscribe), o.show(e), this._activePageId = void 0, o
                    }))
                }
                hide() {
                    this._dialog ? .hide()
                }
                isVisible() {
                    return this.visible().value()
                }
                focusOnText() {}
                setActivePage(e) {
                    this._activePageId = e
                }
                constructor(e, t, i, s) {
                    super(), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }, this._chartWidgetCollection = e, this._openSolution = t, this._symbolSearch = i, this._loadCustomIntervals = s
                }
            }
            let We = null;
            let $e = null;
            var Ue = i(266136),
                ze = i(810190),
                He = i(450233),
                je = i(428329),
                Ke = i(750455),
                qe = i.n(Ke),
                Ge = i(955243),
                Ye = i(929035),
                Qe = i(395953);
            const Xe = {
                    Area: L.ChartStyle.Area,
                    "HLC area": L.ChartStyle.HLCArea,
                    Bars: L.ChartStyle.Bar,
                    Candles: L.ChartStyle.Candle,
                    "Heiken Ashi": L.ChartStyle.HeikinAshi,
                    "Hollow Candles": L.ChartStyle.HollowCandle,
                    Line: L.ChartStyle.Line,
                    Renko: L.ChartStyle.Renko,
                    Kagi: L.ChartStyle.Kagi,
                    "Point & figure": L.ChartStyle.PnF,
                    "Line Break": L.ChartStyle.LineBreak,
                    Baseline: L.ChartStyle.Baseline,
                    LineWithMarkers: L.ChartStyle.LineWithMarkers,
                    Stepline: L.ChartStyle.Stepline,
                    Columns: L.ChartStyle.Column,
                    "High-low": L.ChartStyle.HiLo
                },
                Ze = ["1", "30", "60"];

            function Je(e = []) {
                let t = e.map(e => Xe[e]) || [L.ChartStyle.Candle, L.ChartStyle.Renko, L.ChartStyle.Kagi, L.ChartStyle.PnF];
                return (0, w.isFeaturesetEnabled)("widget") && (t = [L.ChartStyle.Bar, L.ChartStyle.Candle, L.ChartStyle.Area]), t
            }

            function et(e = []) {
                return (0, Qe.mergeResolutions)(e, (0, w.isFeaturesetEnabled)("star_some_intervals_by_default") ? Ze : [])
            }
            var tt = i(960048);

            function it() {
                return Promise.all([i.e(98111), i.e(84717), i.e(93066)]).then(i.bind(i, 905083))
            }
            var st = i(461165);
            class nt {
                visible() {
                    return this._visibility.readonly()
                }
                show(e, t, i) {
                    this._isFirstShow && (this._isFirstShow = !1, this._onFirstShow());
                    const s = Array.isArray(e) ? e : [],
                        n = Array.isArray(e) ? void 0 : e;
                    null === this._dialog && this._requestDialog(s, t, i, n), this._dialog ? .open(s, void 0, t, i, n)
                }
                hide() {
                    this._dialog ? .hide()
                }
                getDialog() {
                    return this._dialog
                }
                resetAllPages() {
                    this._dialog ? .resetAllStudies()
                }
                _onFirstShow() {}
                _onDialogHidden() {}
                _requestDialog(e, t, i, s) {
                    return null === this._dialogPromise && (this._dialogPromise = this._createDialog().then(n => {
                        this._dialog = n, this._dialog.visible().subscribe(e => {
                            this._visibility.setValue(e), e || this._onDialogHidden()
                        }), this._dialog.open(e, void 0, t, i, s)
                    })), this._dialogPromise
                }
                constructor() {
                    this._visibility = new st.WatchedValue(!1), this._isFirstShow = !0, this._dialogPromise = null, this._dialog = null
                }
            }
            class rt extends nt {
                async _createDialog() {
                    return new((await Promise.all([i.e(94991), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(90647), i.e(33207), i.e(56259), i.e(96927), i.e(57817), i.e(96125), i.e(54562), i.e(63457), i.e(31533), i.e(61925), i.e(62197), i.e(29347), i.e(1861), i.e(49253), i.e(76229), i.e(17146), i.e(43990), i.e(73704), i.e(91951), i.e(72879), i.e(56438), i.e(16949)]).then(i.bind(i, 619654))).StudyTechnicalsSearchDialog)(this._insertStudyService, this._requestJavaStudies, this._options)
                }
                constructor(e, t, i) {
                    super(), this._insertStudyService = e, this._requestJavaStudies = t, this._options = i
                }
            }
            var ot = i(729623),
                at = i(235976);
            var lt = i(999053);
            async function ut(e, t, i, s) {
                const n = e.model().model().insertStudyStub(t, i, s);
                return n.setStatus({
                    type: lt.StudyStatusType.Loading,
                    startTime: Date.now()
                }), n
            }
            class ct {
                async insertStudy(e) {
                    const t = this._chartWidgetCollection.activeChartWidget.value();
                    if (!t) return null;
                    const {
                        descriptor: i,
                        insertionInfo: s,
                        parentIds: n = [],
                        onInsertStart: r
                    } = e, o = s.stubTitle ? ? "", a = await (e => new Promise(t => {
                        e.withModel(null, () => {
                            t(e.model().model())
                        })
                    }))(t), l = n.map(e => a.getStudyById(e)).filter(De.notNull);
                    if (s.isFundamental) {
                        const e = function(e) {
                                const t = e ? .symbolSource(),
                                    i = t ? .symbolInfo() ? ? null;
                                return null === i ? t ? .symbol() : i.ticker || i.full_name
                            }(l[0]),
                            n = void 0 !== e ? function(e) {
                                return (t, i, s) => {
                                    const n = {},
                                        r = s.symbolInputId();
                                    return r && (n[r] = e), {
                                        inputs: n,
                                        parentSources: []
                                    }
                                }
                            }(e) : void 0,
                            a = await ut(t, o, !1, i),
                            u = await t.replaceStubByStudy(a, i, [], s, n, r);
                        return u ? .metaInfo() ? ? null
                    }
                    if (void 0 !== s.isOverlay && "pine" === i.type) {
                        const e = await ut(t, o, s.isOverlay, i),
                            n = await t.replaceStubByStudy(e, i, l, s, void 0, r);
                        return n ? .metaInfo() ? ? null
                    }
                    if ("java" === i.type) {
                        const e = (0, at.tryFindStudyLineToolNameByStudyId)(i.studyId);
                        if (null !== e) return await (0, at.initLineTool)(e), ot.tool.setValue(e), null
                    }
                    const u = await t.insertStudy(i, l, s, void 0, r);
                    return u ? .metaInfo() ? ? null
                }
                getStudyOnStudyCounter() {
                    return this._chartWidgetCollection.activeCharWidgetModel().value() ? .model().chartApi().getChildStudyCounter() ? ? 0
                }
                getFundamentalStudiesCounter() {
                    return this._chartWidgetCollection.activeCharWidgetModel().value() ? .model().chartApi().getFundamentalCounter() ? ? 0
                }
                getStudiesCounter() {
                    return this._chartWidgetCollection.activeCharWidgetModel().value() ? .model().chartApi().getStudyCounter() ? ? 0
                }
                constructor(e) {
                    this._chartWidgetCollection = e
                }
            }
            var dt = i(869099),
                ht = i(784046),
                pt = i(756067),
                mt = i(747083);

            function yt(e, t, i) {
                const s = {
                    name: e,
                    frameElementId: t,
                    data: i
                };
                window.parent.postMessage(s, "*")
            }

            function _t(e, t) {
                function i(i) {
                    i.data && i.data.name && i.data.name === e && t(i.data.data)
                }
                return window.addEventListener("message", i, !1), () => {
                    window.removeEventListener("message", i, !1)
                }
            }
            var gt = function(e) {
                    return e.SetSymbol = "set-symbol", e.SetInterval = "set-interval", e
                }({}),
                ft = function(e) {
                    return e.SymbolClick = "tv-widget-symbol-click", e.WidgetLoad = "tv-widget-load", e.WidgetReady = "tv-widget-ready", e.ResizeIframe = "tv-widget-resize-iframe", e.NoData = "tv-widget-no-data", e
                }({});

            function St(e) {
                return "seekingalpha" === e || "smartlab-custom" === e ? Promise.all([i.e(52344), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(29541), i.e(54629), i.e(62573), i.e(56249), i.e(85125), i.e(32207), i.e(99543), i.e(30055), i.e(44765), i.e(79443), i.e(24111), i.e(53754), i.e(24663), i.e(97911), i.e(67961), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(73022), i.e(78325), i.e(65842), i.e(64849), i.e(31599), i.e(31533), i.e(74693), i.e(72721), i.e(83083), i.e(55125), i.e(39979), i.e(70927), i.e(65063), i.e(13075), i.e(62746), i.e(55031), i.e(40215), i.e(28131), i.e(67836), i.e(72388), i.e(85057), i.e(28390), i.e(73537), i.e(69684), i.e(79591), i.e(50767), i.e(60238), i.e(62534), i.e(73849), i.e(91951), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(42868), i.e(99721), i.e(80665), i.e(77962), i.e(86163), i.e(32051)]).then(i.bind(i, 132051)) : "cme" === e ? Promise.all([i.e(91718), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(29541), i.e(54629), i.e(62573), i.e(56249), i.e(85125), i.e(32207), i.e(99543), i.e(30055), i.e(44765), i.e(79443), i.e(24111), i.e(53754), i.e(24663), i.e(97911), i.e(67961), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(73022), i.e(78325), i.e(65842), i.e(64849), i.e(31599), i.e(31533), i.e(74693), i.e(72721), i.e(83083), i.e(55125), i.e(39979), i.e(70927), i.e(65063), i.e(13075), i.e(62746), i.e(55031), i.e(40215), i.e(28131), i.e(67836), i.e(72388), i.e(85057), i.e(28390), i.e(73537), i.e(69684), i.e(79591), i.e(50767), i.e(60238), i.e(91951), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(42868), i.e(99721), i.e(80665), i.e(77962), i.e(86163), i.e(44984)]).then(i.bind(i, 944984)) : Promise.all([i.e(57564), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(29541), i.e(54629), i.e(62573), i.e(56249), i.e(85125), i.e(32207), i.e(99543), i.e(30055), i.e(44765), i.e(79443), i.e(24111), i.e(53754), i.e(24663), i.e(97911), i.e(67961), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(73022), i.e(78325), i.e(65842), i.e(64849), i.e(31599), i.e(31533), i.e(74693), i.e(72721), i.e(83083), i.e(55125), i.e(39979), i.e(70927), i.e(65063), i.e(13075), i.e(62746), i.e(55031), i.e(40215), i.e(28131), i.e(67836), i.e(72388), i.e(85057), i.e(28390), i.e(73537), i.e(69684), i.e(79591), i.e(50767), i.e(60238), i.e(62534), i.e(91951), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(42868), i.e(99721), i.e(80665), i.e(77962), i.e(86163), i.e(24798)]).then(i.bind(i, 324798))
            }
            var bt = i(681232),
                vt = function(e) {
                    return e.TrackingModeHint = "hint.trackingMode", e.TouchPaintingHint = "hint.touchPainting", e.StartNotFocusedZoomHint = "hint.startFocusedZoom", e.ResizeChartsInLayoutHint = "hint.startResizingChartInLayout", e.FinishBuildPathByDblClickHint = "hint.finishBuildPathByDblClick", e.FinishBuildPolylineByDblClickHint = "hint.finishBuildPolylineByDblClick", e.DemostrationCursorSelectedHint = "hint.demonstrationCursorSelected", e
                }({}),
                wt = i(375349);
            const Pt = ["LineToolTrendLine", "LineToolRay", "LineToolInfoLine", "LineToolExtended", "LineToolRegressionTrend", "LineToolRotatedRectangle", "LineToolParallelChannel", "LineToolFlatBottom", "LineToolDisjointAngle", "LineToolPitchfork", "LineToolSchiffPitchfork", "LineToolSchiffPitchfork2", "LineToolInsidePitchfork", "LineToolVertLine", "LineToolCrossLine", "LineToolHorzLine", "LineToolHorzRay", "LineToolTrendAngle"];

            function Tt(e, t = !1, s = !1) {
                if (!(0, w.isFeaturesetEnabled)("popup_hints")) return () => {};
                const n = e.getContainer();
                let r = null,
                    o = null,
                    a = null;
                return ot.tool.subscribe(c), ot.createdLineTool.subscribe(null, h), ot.finishedLineTool.subscribe(null, p), e.layoutSizesChanged().subscribe(m), t || pt.isAnyMobile || !g(vt.StartNotFocusedZoomHint) || (a = function(e, t) {
                    let i = !1;
                    const s = n => {
                        n ? (i && t(n), e.onZoom().unsubscribe(null, s)) : i || (t(n), i = !0)
                    };
                    return e.onZoom().subscribe(null, s), () => e.onZoom().unsubscribe(null, s)
                }(e, function(e) {
                    if (!g(vt.StartNotFocusedZoomHint)) return;
                    if (e) o && (a = null, f(vt.StartNotFocusedZoomHint));
                    else {
                        const e = (0, wt.humanReadableModifiers)(wt.Modifiers.Mod, !1);
                        _(vt.StartNotFocusedZoomHint, (t, i) => t.showFocusedZoomHint(e, i))
                    }
                })), () => {
                    ot.tool.unsubscribe(c), ot.createdLineTool.unsubscribe(null, h), ot.finishedLineTool.unsubscribe(null, p), e.layoutSizesChanged().unsubscribe(m), a ? .()
                };

                function c() {
                    const t = ot.tool.value(),
                        n = pt.isAnyMobile;
                    if (r ? .hide(), !n && (0, ot.toolIsDemonstration)(t) && g(vt.DemostrationCursorSelectedHint)) {
                        return void y(T.t(null, {
                            replace: {
                                key: (0, wt.humanReadableModifiers)(wt.Modifiers.Alt, !1)
                            }
                        }, i(582303)), vt.DemostrationCursorSelectedHint)
                    }
                    if (s && n && (a = t, Pt.includes(a))) return void async function(t) {
                        {
                            const s = () => (0, ot.resetToCursor)(!0);
                            if (r) r.show(t, s);
                            else {
                                const n = await Promise.all([i.e(27174), i.e(90647), i.e(8079), i.e(91951), i.e(21766)]).then(i.bind(i, 624134));
                                r = new n.DrawingHintsRenderer(e), t === ot.tool.value() && r.show(t, s)
                            }
                        }
                    }(t);
                    var a;
                    if (!g(vt.TouchPaintingHint)) return;
                    const l = (0, d.isLineToolDrawWithoutPoints)(t);
                    !(0, d.isStudyLineToolName)(t) || "LineToolRegressionTrend" === t || l || n ? (0, d.isLineToolName)(t) && !(0, d.isLineDrawnWithPressedButton)(t) && !l && n ? y(T.t(null, void 0, i(730935)), vt.TouchPaintingHint) : o && o.hide() : y(T.t(null, void 0, i(161528)), vt.TouchPaintingHint)
                }

                function h() {
                    const e = ot.tool.value();
                    "LineToolPath" === e && g(vt.FinishBuildPathByDblClickHint) ? y(T.t(null, void 0, i(641161)), vt.FinishBuildPathByDblClickHint) : "LineToolPolyline" === e && g(vt.FinishBuildPolylineByDblClickHint) && y(T.t(null, void 0, i(580985)), vt.FinishBuildPolylineByDblClickHint)
                }

                function p() {
                    if (o) {
                        const e = ot.tool.value();
                        "LineToolPath" === e ? f(vt.FinishBuildPathByDblClickHint) : "LineToolPolyline" === e && f(vt.FinishBuildPolylineByDblClickHint)
                    }
                }

                function m() {
                    if (!g(vt.ResizeChartsInLayoutHint)) return;
                    y(pt.isAnyMobile ? T.t(null, void 0, i(137149)) : T.t(null, void 0, i(296471)), vt.ResizeChartsInLayoutHint)
                }

                function y(e, t) {
                    return _(t, (t, i) => t.show(e, i))
                }
                async function _(e, t) {
                    if (!o) {
                        const e = ot.tool.value(),
                            t = await Promise.all([i.e(73785), i.e(91335), i.e(20127), i.e(26775), i.e(96927), i.e(97765), i.e(61925), i.e(72721), i.e(91420), i.e(91951), i.e(77588)]).then(i.bind(i, 934097));
                        if (o = new t.ChartEventHintRenderer(n), e !== ot.tool.value()) return
                    }
                    t(o, f.bind(null, e))
                }

                function g(e) {
                    return !Boolean(l.getBool(e))
                }

                function f(e) {
                    l.setValue(e, !0, {
                        forceFlush: !0
                    }), (0, u.ensureNotNull)(o).destroy(), null !== a && a(), o = null
                }
            }

            function Ct(e, t) {
                const s = T.t(null, {
                        replace: {
                            emoji: "👍"
                        }
                    }, i(2229)),
                    n = T.t(null, {
                        replace: {
                            emoji: "👍"
                        }
                    }, i(388770)),
                    r = T.t(null, {
                        replace: {
                            emoji: "👍"
                        }
                    }, i(834822));
                re.on("onServerScreenshotCopiedToClipboard", () => a(s), null), re.on("onClientScreenshotCopiedToClipboard", () => a(n), null), re.on("onServerScreenshotEmbedCodeCopiedToClipboard", () => a(r), null);
                let o = null;

                function a(s) {
                    o ? o.show(s) : Promise.all([i.e(91335), i.e(20127), i.e(11945), i.e(1085), i.e(91951), i.e(43180)]).then(i.bind(i, 617321)).then(i => {
                        o || (o = new i.ChartScreenshotHintRenderer(e, {
                            bottomPadding: t.seriesControlBarEnabled
                        }), o.show(s))
                    })
                }
            }
            var Lt = i(485491);
            class It {
                getCustomWatchLists() {
                    return Promise.resolve([this._list])
                }
                getSymbols(e) {
                    return Promise.resolve(this._list.symbols)
                }
                createWatchList(e) {
                    throw new Error("not implemented")
                }
                putWatchList(e) {
                    throw new Error("not implemented")
                }
                removeWatchList(e) {
                    throw new Error("not implemented")
                }
                renameWatchList(e, t) {
                    return Promise.resolve(null)
                }
                replaceSymbols(e, t) {
                    return this._list.symbols = [...t], Promise.resolve(this._list.symbols)
                }
                addSymbols(e, t) {
                    return this._list.symbols.push(...t), Promise.resolve(this._list.symbols)
                }
                removeSymbols(e, t) {
                    return this._list.symbols = this._list.symbols.filter(e => !t.includes(e)), Promise.resolve(this._list.symbols)
                }
                setActive(e) {
                    return Promise.resolve(this._list)
                }
                getActive() {
                    return Promise.resolve(this._list)
                }
                changeDescription(e, t) {
                    throw new Error("not implemented")
                }
                getCustomWatchlist(e) {
                    throw new Error("not implemented")
                }
                renameSeparator(e, t, i) {
                    return Promise.resolve(null)
                }
                constructor(e = []) {
                    this._list = {
                        id: "DEFAULT_SINGLE_WATCHLIST",
                        type: "custom",
                        name: T.t(null, void 0, i(397788)),
                        description: null,
                        symbols: [...e],
                        shared: !1,
                        persistedState: null
                    }
                }
            }
            var xt = i(102352),
                Rt = i(722938);
            const Et = new Rt.Delegate,
                At = new Rt.Delegate,
                Dt = new Rt.Delegate,
                Mt = new Rt.Delegate,
                kt = new Rt.Delegate;
            var Ft = i(739194),
                Vt = i(424292);
            class Ot {
                destroy() {
                    this._settings.onSync.unsubscribeAll(this)
                }
                getCustomWatchLists() {
                    this._updateLists();
                    const e = [];
                    return Object.keys(this._lists).forEach(t => {
                        const i = this._getList(t);
                        i && e.push(this._toSymbolList(i))
                    }), Promise.resolve(e)
                }
                createWatchList(e) {
                    const t = !(0, w.isFeaturesetEnabled)("watchlist_cross_tab_sync"),
                        i = this._createList({
                            id: e.id,
                            title: e.name || this._pickTitle(),
                            symbols: e.symbols || []
                        }, t);
                    return Dt.fire(i.id, [...i.symbols]), Promise.resolve(this._toSymbolList(i))
                }
                putWatchList(e) {
                    this._updateLists();
                    const t = this._getList(e.id),
                        i = t ? .title,
                        s = e.name,
                        n = {
                            id: e.id,
                            symbols: (0, Ft.remoteSymbolsFormLocalState)(e.id, e.symbols),
                            title: e.name
                        };
                    return this.saveList(n), void 0 !== i && i !== s && kt.fire(e.id, i, s), null !== t ? Et.fire(e.id) : Dt.fire(e.id, e.symbols), Promise.resolve(this._toSymbolList(n))
                }
                removeWatchList(e) {
                    const {
                        id: t
                    } = e;
                    return this._settings.remove(`savedwatch.${t}`, {
                        forceFlush: !0
                    }), delete this._lists[t], Mt.fire(t), Promise.resolve()
                }
                renameWatchList(e, t) {
                    this._updateLists();
                    const {
                        name: i
                    } = e;
                    e.name = t;
                    const s = this._getList(e.id);
                    return this.saveList({
                        id: e.id,
                        symbols: s ? s.symbols : e.symbols,
                        title: t
                    }), kt.fire(e.id, i, t), Promise.resolve(null)
                }
                replaceSymbols(e, t) {
                    const i = this._getList(e.id);
                    return null === i || (i.symbols = (0, Ft.remoteSymbolsFormLocalState)(e.id, t), Vt.pendingOpenSeparators.delete(e.id), this.saveList(i), Et.fire(e.id)), Promise.resolve(null)
                }
                addSymbols(e, t) {
                    if (Vt.pendingOpenSeparators.has(e.id)) {
                        const t = (0, Ft.getLocalListSymbols)(e.id);
                        return this.replaceSymbols(e, t).then(() => [...t])
                    }
                    const i = this._getList(e.id);
                    return null === i ? Promise.resolve([]) : (i.symbols.push(...t), this.saveList(i), Et.fire(e.id), Promise.resolve([...i.symbols]))
                }
                removeSymbols(e, t) {
                    if (Vt.pendingOpenSeparators.has(e.id)) {
                        const t = (0, Ft.getLocalListSymbols)(e.id);
                        return this.replaceSymbols(e, t).then(() => [...t])
                    }
                    const i = this._getList(e.id);
                    if (null === i) return Promise.resolve([]);
                    const s = new Set(t);
                    return i.symbols = i.symbols.filter(e => !s.has(e) && !s.has((0, Ft.separatorRemoteRepresentation)(e, !1))), this.saveList(i), Et.fire(e.id), Promise.resolve([...i.symbols])
                }
                setActive(e) {
                    return this._settings.setValue(this._activeListSettingsKey, e.id), At.fire(), Promise.resolve(null)
                }
                getActive() {
                    const e = this._getActive();
                    return Promise.resolve(this._toSymbolList(e))
                }
                changeDescription(e, t) {
                    throw new Error("not implemented")
                }
                renameSeparator(e, t, i) {
                    this._updateLists();
                    const s = this._getList(e);
                    if (null === s) return Promise.resolve(null);
                    const {
                        oldSeparator: n,
                        newSeparator: r
                    } = (0, Ft.remoteRenameSeparators)(e, t, i), o = s.symbols.indexOf(n);
                    return -1 === o || (s.symbols[o] = r, this.saveList(s), Et.fire(e)), Promise.resolve(null)
                }
                saveList(e, t = !1) {
                    const i = {
                        symbols: e.symbols,
                        title: String(e.title)
                    };
                    this._settings.setJSON(`savedwatch.${e.id}`, i, {
                        forceFlush: !0,
                        skipCrossWindowEvent: t
                    }), this._lists[e.id] = i
                }
                getCustomWatchlist(e) {
                    throw new Error("not implemented")
                }
                _createList(e, t = !1) {
                    const i = {
                        id: e.id ? ? (0, xt.randomHash)(),
                        symbols: e.symbols,
                        title: e.title
                    };
                    return this.saveList(i, t), i
                }
                _getList(e) {
                    if (this._updateLists(), this._lists.hasOwnProperty(e)) {
                        const t = this._lists[e];
                        return {
                            id: e,
                            symbols: t.symbols.slice(),
                            title: t.title
                        }
                    }
                    return null
                }
                _toSymbolList(e) {
                    const {
                        symbols: t,
                        collapsedSeparators: i
                    } = (0, Ft.localCollapseStateFromRemoteSymbols)(e.symbols);
                    return {
                        type: "custom",
                        id: e.id,
                        name: e.title,
                        description: null,
                        symbols: t,
                        shared: !1,
                        collapsedSeparators: i,
                        persistedState: null
                    }
                }
                _updateLists() {
                    this._lists = {};
                    this._settings.keys().forEach(e => {
                        const t = /^savedwatch\.(.*)$/.exec(e);
                        if (!t) return;
                        const i = t[1],
                            s = this._settings.getJSON(e, null);
                        s && (s.symbols || (s.symbols = []), this._lists[i] = s)
                    })
                }
                _getActive() {
                    const e = this._settings.getValue(this._activeListSettingsKey),
                        [t, i] = Object.entries(this._lists)[0],
                        s = {
                            id: t,
                            ...i
                        };
                    return void 0 !== e && this._getList(e) || s
                }
                _pickTitle() {
                    this._updateLists();
                    const e = Object.keys(this._lists).map(e => this._lists[e].title);
                    for (let t = 1;; t++) {
                        const s = T.t(null, void 0, i(397788)) + (t > 1 ? ` (${t})` : "");
                        if (-1 === e.indexOf(s)) return s
                    }
                }
                constructor(e = [], t = l) {
                    if (this._lists = {}, this._activeListSettingsKey = "widgetbar.widget.watchlist", (0, w.isFeaturesetEnabled)("trading_terminal") && (this._activeListSettingsKey += "terminal"), this._settings = t, this._settings.onSync.subscribe(this, this._updateLists), this._updateLists(), 0 === Object.keys(this._lists).length) {
                        const t = this._createList({
                            title: this._pickTitle(),
                            symbols: [...e]
                        }, !0);
                        this.setActive({
                            id: t.id,
                            type: "custom"
                        })
                    }
                }
            }
            var Bt = i(280773);
            class Nt {
                enter() {
                    const e = this._document.documentElement;
                    for (const t of ["requestFullscreen", "mozRequestFullScreen", "webkitRequestFullscreen", "msRequestFullscreen"])
                        if ("function" == typeof e[t]) {
                            e[t]();
                            break
                        }
                    this.isFullscreen.setValue(!0)
                }
                exit() {
                    const e = this._document;
                    for (const t of ["exitFullscreen", "mozCancelFullScreen", "mozExitFullscreen", "webkitExitFullscreen", "msExitFullscreen"])
                        if ("function" == typeof e[t]) {
                            e[t]();
                            break
                        }
                    this.isFullscreen.setValue(!1)
                }
                constructor(e) {
                    this._document = e, this.isFullscreen = new st.WatchedValue;
                    const t = () => {
                        const e = ["fullscreenElement", "webkitFullscreenElement", "mozFullscreenElement", "mozFullScreenElement", "msFullscreenElement"];
                        for (let t = 0; t < e.length; t++) {
                            const i = e[t];
                            if (i in this._document) {
                                this.isFullscreen.setValue(!!this._document[i]);
                                break
                            }
                        }
                    };
                    t();
                    for (const i of ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange"]) e.addEventListener(i, t, !1)
                }
            }
            class Wt {
                enter() {
                    this.isFullscreen.setValue(!0), re.emit("onInternalFullscreenShow"), this._element.addEventListener("keydown", this._handleExit)
                }
                exit() {
                    this.isFullscreen.setValue(!1), re.emit("onInternalFullscreenHide"), this._element.removeEventListener("keydown", this._handleExit)
                }
                constructor(e) {
                    this.isFullscreen = new st.WatchedValue, this._handleExit = e => {
                        27 !== (0, wt.hashFromEvent)(e) || e.defaultPrevented || (e.preventDefault(), this.exit())
                    }, this._element = e
                }
            }
            var $t = i(124357);
            var Ut = function(e) {
                return e[e.MinChartHeight = 300] = "MinChartHeight", e[e.MinChartWidth = 300] = "MinChartWidth", e[e.DefaultOffset = 4] = "DefaultOffset", e[e.ThinOffset = 1] = "ThinOffset", e[e.TopToolbarMargin = 0] = "TopToolbarMargin", e
            }({});

            function zt(e, t) {
                let i = 0;
                for (const {
                        min: s,
                        max: n
                    } of t) {
                    if (e < s || n < s) continue;
                    const t = Math.min(e, n);
                    if (i = Math.max(i, t), e === i) break
                }
                return i
            }

            function Ht(e) {
                const t = [];
                if (void 0 === e) return [];
                Array.isArray(e) || (e = [e]);
                for (const i of e) {
                    let e, s;
                    isFinite(i) ? e = s = Number(i) : (e = +i.min, s = +i.max), (e < 0 || isNaN(e)) && (e = 0), isNaN(s) && (s = 1 / 0), e <= s && s > 0 && t.push({
                        min: e,
                        max: s
                    })
                }
                return t.sort((e, t) => e.min - t.min || e.max - t.max), t
            }

            function jt(e, t) {
                if (e.length !== t.length) return !1;
                for (let i = e.length; i--;) {
                    if (e[i].min !== t[i].min) return !1;
                    if (e[i].max !== t[i].max) return !1
                }
                return !0
            }
            const Kt = (0, w.isFeaturesetEnabled)("no_min_chart_width"),
                qt = (0,
                    w.isFeaturesetEnabled)("bypass_chart_height_check");

            function Gt(e) {
                const t = (0, w.isFeaturesetEnabled)("side_toolbar_in_fullscreen_mode"),
                    i = (0, w.isFeaturesetEnabled)("header_in_fullscreen_mode");
                return "center" === e || "left" === e && t || "top" === e && i || "analysis" === e
            }
            var Yt = i(977350),
                Qt = i(927113),
                Xt = i(743337),
                Zt = i(663892),
                Jt = i(594404),
                ei = i(651158);

            function ti() {
                return Promise.all([i.e(16122), i.e(31299)]).then(i.bind(i, 284800))
            }
            var ii = i(998176),
                si = i(799902),
                ni = i(613566),
                ri = i(365556);
            var oi = i(552173),
                ai = i(802774),
                li = i(25085);
            var ui = function(e) {
                    return e.AdvancedChart = "advanced-chart", e.TechnicalAnalysis = "technical-analysis", e.MarketOverview = "market-overview", e.MarketQuotes = "market-quotes", e.Hotlists = "hotlists", e.EconomicCalendar = "events", e.Ticker = "tickers", e.TickerTape = "ticker-tape", e.SingleQuote = "single-quote", e.MiniSymbolOverview = "mini-symbol-overview", e.SymbolOverview = "symbol-overview", e.SymbolInfo = "symbol-info", e.ForexCrossRates = "forex-cross-rates", e.ForexHeatMap = "forex-heat-map", e.Screener = "screener", e.CryptoMktScreener = "crypto-mkt-screener", e.Financials = "financials", e.SymbolProfile = "symbol-profile", e.TimelineWidget = "timeline", e.StockHeatmap = "stock-heatmap", e.CryptoCoinsHeatmap = "crypto-coins-heatmap", e.EtfHeatmap = "etf-heatmap", e
                }({}),
                ci = i(339502),
                di = i(233227),
                hi = i(122626),
                pi = i(420022);
            class mi {
                hasView(e) {
                    return this._views.has(e) || this._externalViews.has(e)
                }
                registerView(e, t) {
                    this._externalViews.delete(e), this._views.set(e, t)
                }
                registerExternalView(e, t) {
                    this._views.delete(e), this._externalViews.set(e, t)
                }
                showView(e, t) {
                    if (null === e) return void this._onViewChanged(null);
                    const i = this._externalViews.get(e);
                    if (void 0 !== i) return void i(t);
                    (0, u.assert)(this.hasView(e), `Analysis view with a name "${e}" is not registered!`);
                    const s = this._viewRequestId = (0, xt.randomHash)();
                    (0, u.ensure)(this._views.get(e))(t).then(t => {
                        if (this._viewRequestId !== s) return;
                        const i = this._getContext(e);
                        t.setContext(i), this._onViewChanged(e), t.setCloseAction(() => {
                            this._onViewChanged(null)
                        }), (0, pi.closeFullscreenDialogs)(), t.show()
                    })
                }
                constructor(e, t) {
                    this._views = new Map, this._externalViews = new Map, this._viewRequestId = null, this._getContext = e, this._onViewChanged = t
                }
            }
            const yi = (0, Y.getLogger)("Platform.GUI.SidePanels");
            var _i = i(142642);
            const gi = new st.WatchedValue(!1);
            let fi = null,
                Si = null,
                bi = null;

            function vi(e, t) {
                fi ? ? = t, e.registerAnalysisView(_i.TECHNICALS_VIEW_ID, async e => (await (bi ? ? = async function() {
                    const {
                        TechnicalsDialogController: e
                    } = await i.e(74341).then(i.bind(i, 865282));
                    return Si = new e((0, u.ensureNotNull)(fi, "Technicals symbol data loader")), Si.visible().subscribe(e => gi.setValue(e)), Si
                }(), bi)).prepare(e))
            }
            var wi = i(929046),
                Pi = i(255748);
            let Ti;
            class Ci extends Pi.AnalysisViewController {
                static getInstance() {
                    return Ti || (Ti = new Ci), Ti
                }
                async _renderer() {
                    const {
                        FinancialsDialogRenderer: e
                    } = await Promise.all([i.e(65940), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(57817), i.e(49883), i.e(67708), i.e(58712), i.e(23799), i.e(96125), i.e(5293), i.e(29541), i.e(63082), i.e(62573), i.e(85125), i.e(96066), i.e(54562), i.e(32207), i.e(99543), i.e(30065), i.e(22375), i.e(91953), i.e(61013), i.e(54523), i.e(24111), i.e(52127), i.e(97765), i.e(63457), i.e(27611), i.e(58092), i.e(64535), i.e(62197), i.e(71026), i.e(70342), i.e(83083), i.e(4836), i.e(88804), i.e(95667), i.e(19911), i.e(49253), i.e(85681), i.e(55677), i.e(48868), i.e(45131), i.e(39035), i.e(32789), i.e(33793), i.e(15128), i.e(82775), i.e(263), i.e(40285), i.e(10167), i.e(91951), i.e(90497), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(31343), i.e(48994), i.e(80610), i.e(98671), i.e(36137), i.e(76274)]).then(i.bind(i, 550555));
                    return e
                }
            }
            const Li = async () => {
                const {
                    createFinancialsDeps: e
                } = await Promise.all([i.e(65940), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(57817), i.e(49883), i.e(67708), i.e(58712), i.e(23799), i.e(96125), i.e(5293), i.e(29541), i.e(63082), i.e(62573), i.e(85125), i.e(96066), i.e(54562), i.e(32207), i.e(99543), i.e(30065), i.e(22375), i.e(91953), i.e(61013), i.e(54523), i.e(24111), i.e(52127), i.e(97765), i.e(63457), i.e(27611), i.e(58092), i.e(64535), i.e(62197), i.e(71026), i.e(70342), i.e(83083), i.e(4836), i.e(88804), i.e(95667), i.e(19911), i.e(49253), i.e(85681), i.e(55677), i.e(48868), i.e(45131), i.e(39035), i.e(32789), i.e(33793), i.e(15128), i.e(82775), i.e(263), i.e(40285), i.e(10167), i.e(91951), i.e(90497), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(31343), i.e(48994), i.e(80610), i.e(98671), i.e(36137), i.e(76274)]).then(i.bind(i, 721174));
                return e()
            };
            let Ii;
            class xi extends Pi.AnalysisViewController {
                static getInstance() {
                    return Ii || (Ii = new xi), Ii
                }
                async _renderer() {
                    const {
                        SeasonalsDialogRenderer: e
                    } = await Promise.all([i.e(36692), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(99815), i.e(33207), i.e(96927), i.e(49883), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(5293), i.e(29541), i.e(62573), i.e(85125), i.e(32207), i.e(99543), i.e(30055), i.e(30065), i.e(91953), i.e(61013), i.e(52127), i.e(64535), i.e(83083), i.e(78667), i.e(95667), i.e(70927), i.e(85681), i.e(36079), i.e(67345), i.e(72834), i.e(79072), i.e(69684), i.e(38709), i.e(9762), i.e(91951), i.e(90497), i.e(78312), i.e(72879), i.e(23826), i.e(94052), i.e(48994), i.e(70049), i.e(37717), i.e(38449)]).then(i.bind(i, 852680));
                    return e
                }
            }
            i(779474);
            async function Ri(e, t) {
                const [{
                    openSharePopupImpl: s
                }, n] = await Promise.all([Promise.all([i.e(78237), i.e(71755), i.e(69839), i.e(36771), i.e(95325), i.e(71421), i.e(56259), i.e(27121), i.e(97911), i.e(64849), i.e(55031), i.e(48585), i.e(91951), i.e(37769), i.e(69739), i.e(5331)]).then(i.bind(i, 588501)), Ei(e.widget, t)]);
                s(e, n)
            }
            async function Ei(e, t) {
                if ("screenshotName" in e) {
                    const {
                        WidgetSharePopupContent: e
                    } = await Promise.all([i.e(78237), i.e(71755), i.e(69839), i.e(36771), i.e(95325), i.e(71421), i.e(56259), i.e(27121), i.e(97911), i.e(64849), i.e(55031), i.e(48585), i.e(91951), i.e(37769), i.e(69739), i.e(5331)]).then(i.bind(i, 684194));
                    return (0, s.jsx)(e, {})
                }
                if (void 0 === t) throw new Error("A screenshot source widget needs an opener made by createOpenSharePopup");
                return t()
            }
            const Ai = (Di = {
                loadScreenshotSourceContent: async function() {
                    const [{
                        bindScreenshotWidget: e
                    }, {
                        ToolWidgetScreenshotContent: t
                    }] = await Promise.all([Promise.all([i.e(29171), i.e(71755), i.e(69839), i.e(36771), i.e(26775), i.e(71421), i.e(56259), i.e(58712), i.e(98615), i.e(45629), i.e(24111), i.e(64849), i.e(55031), i.e(67836), i.e(69739), i.e(65540)]).then(i.bind(i, 909703)), Promise.all([i.e(29171), i.e(71755), i.e(69839), i.e(36771), i.e(26775), i.e(71421), i.e(56259), i.e(58712), i.e(98615), i.e(45629), i.e(24111), i.e(64849), i.e(55031), i.e(67836), i.e(69739), i.e(65540)]).then(i.bind(i, 791746))]), n = e(t);
                    return (0, s.jsx)(n, {})
                }
            }, e => Ri(e, Di.loadScreenshotSourceContent));
            var Di;
            class Mi extends Pi.AnalysisViewController {
                async _renderer() {
                    const {
                        StockBondsDialogRenderer: e
                    } = await Promise.all([i.e(19652), i.e(42535), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(29541), i.e(54629), i.e(63082), i.e(56249), i.e(96066), i.e(96381), i.e(32207), i.e(30065), i.e(22375), i.e(91953), i.e(61013), i.e(54523), i.e(26369), i.e(52127), i.e(63457), i.e(25607), i.e(58092), i.e(64535), i.e(4871), i.e(23687), i.e(61925), i.e(29347), i.e(72141), i.e(82574), i.e(1861), i.e(68454), i.e(62224), i.e(86501), i.e(29616), i.e(91951), i.e(21796), i.e(72879), i.e(93278), i.e(31343), i.e(48994), i.e(81895), i.e(98244), i.e(96726), i.e(80610), i.e(64946), i.e(5474), i.e(6489)]).then(i.bind(i, 868433));
                    return e
                }
            }
            const ki = (0, b.default)(() => new Mi);
            class Fi extends Pi.AnalysisViewController {
                async _renderer() {
                    const {
                        EtfsDialogRenderer: e
                    } = await Promise.all([i.e(19652), i.e(21080), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(29541), i.e(54629), i.e(63082), i.e(56249), i.e(96066), i.e(96381), i.e(32207), i.e(30065), i.e(22375), i.e(91953), i.e(61013), i.e(54523), i.e(26369), i.e(52127), i.e(63457), i.e(25607), i.e(58092), i.e(64535), i.e(4871), i.e(23687), i.e(61925), i.e(29347), i.e(72141), i.e(82574), i.e(1861), i.e(68454), i.e(62224), i.e(86501), i.e(87147), i.e(91951), i.e(21796), i.e(72879), i.e(93278), i.e(31343), i.e(48994), i.e(81895), i.e(98244), i.e(96726), i.e(80610), i.e(64946), i.e(5474), i.e(8208)]).then(i.bind(i, 755292));
                    return e
                }
            }
            const Vi = (0, b.default)(() => new Fi);
            class Oi extends Pi.AnalysisViewController {
                async _renderer() {
                    const {
                        ForwardCurveDialogRenderer: e
                    } = await Promise.all([i.e(96299), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(99815), i.e(23799), i.e(5293), i.e(29541), i.e(85125), i.e(32207), i.e(30065), i.e(91953), i.e(61013), i.e(52127), i.e(64535), i.e(70342), i.e(4836), i.e(95667), i.e(85681), i.e(79072), i.e(38709), i.e(57915), i.e(18471), i.e(91951), i.e(48994), i.e(37717), i.e(69903), i.e(68519)]).then(i.bind(i, 33378));
                    return e
                }
            }
            const Bi = (0, b.default)(() => new Oi);
            let Ni;
            class Wi extends Pi.AnalysisViewController {
                static getInstance() {
                    return Ni || (Ni = new Wi), Ni
                }
                async _renderer() {
                    const {
                        BondYieldCurveDialogRenderer: e
                    } = await Promise.all([i.e(17609), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(99815), i.e(23799), i.e(5293), i.e(29541), i.e(85125), i.e(32207), i.e(30065), i.e(91953), i.e(61013), i.e(52127), i.e(64535), i.e(70342), i.e(4836), i.e(95667), i.e(85681), i.e(79072), i.e(38709), i.e(57915), i.e(94797), i.e(91951), i.e(48994), i.e(37717), i.e(69903), i.e(37213)]).then(i.bind(i, 551692));
                    return e
                }
            }
            class $i extends Pi.AnalysisViewController {
                async _renderer() {
                    const {
                        ContractsDialogRenderer: e
                    } = await Promise.all([i.e(19652), i.e(80716), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(23799), i.e(96125), i.e(29541), i.e(54629), i.e(63082), i.e(56249), i.e(96066), i.e(96381), i.e(32207), i.e(30065), i.e(22375), i.e(91953), i.e(61013), i.e(54523), i.e(26369), i.e(52127), i.e(63457), i.e(25607), i.e(58092), i.e(64535), i.e(4871), i.e(23687), i.e(61925), i.e(29347), i.e(72141), i.e(82574), i.e(1861), i.e(68454), i.e(62224), i.e(79072), i.e(86501), i.e(92890), i.e(91951), i.e(21796), i.e(72879), i.e(93278), i.e(31343), i.e(48994), i.e(81895), i.e(98244), i.e(96726), i.e(80610), i.e(64946), i.e(5474), i.e(34555)]).then(i.bind(i, 348180));
                    return e
                }
            }
            const Ui = (0, b.default)(() => new $i);
            var zi = i(385245);
            let Hi;
            class ji extends Pi.AnalysisViewController {
                static getInstance() {
                    return Hi ? ? = new ji, Hi
                }
                async _renderer() {
                    const {
                        ChartTableViewDialogRenderer: e
                    } = await Promise.all([i.e(56147), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(90647), i.e(99815), i.e(33207), i.e(15136), i.e(49883), i.e(23799), i.e(29541), i.e(62573), i.e(85125), i.e(61068), i.e(32207), i.e(30055), i.e(30065), i.e(91953), i.e(77271), i.e(61013), i.e(52127), i.e(97765), i.e(64535), i.e(74693), i.e(19911), i.e(98628), i.e(95733), i.e(37426), i.e(72074), i.e(71922), i.e(91951), i.e(23826), i.e(48994), i.e(84195), i.e(4409), i.e(76203), i.e(46650)]).then(i.bind(i, 688496));
                    return e
                }
            }
            async function Ki() {
                const {
                    technicalsSymbolDataService: e
                } = await Promise.all([i.e(94371), i.e(21319)]).then(i.bind(i, 435079));
                return e
            }
            var qi = i(339523),
                Gi = i(227868),
                Yi = i(53141),
                Qi = i(69810);
            const Xi = new Map([
                ["seasonals", "seasonals"],
                [_i.TECHNICALS_VIEW_ID, "technicals"],
                ["bonds", "bonds"],
                ["etfs", "etfs"],
                ["documents", "documents"],
                ["contracts", "contracts"],
                ["forward-curve", "forward-curve"]
            ]);

            function Zi(e, t) {
                const i = (0, qi.determineBaseUrl)((0, Gi.getEnvValue)("locale_domains") ? ? {}) || window.location.origin,
                    s = new URL(e, i);
                return s.pathname = `${s.pathname.replace(/\/+$/,"")}/${t}/`, s.href
            }

            function Ji() {
                const e = (0, Qi.activeProSymbolQuotesProvider)(),
                    t = e.quotes();
                if (null === t || "ok" !== t.status) return (0, Yi.getSymbolPagePath)({
                    proName: e.requestedSymbol() ? ? void 0
                });
                const {
                    pro_name: i,
                    type: s,
                    typespecs: n,
                    root: r
                } = t.values;
                return (0, Yi.getSymbolPagePath)({
                    proName: i,
                    type: s,
                    typespecs: n,
                    root: r
                })
            }
            var es = i(597800),
                ts = i.n(es),
                is = i(433534),
                ss = i.n(is),
                ns = i(876572),
                rs = i(681370),
                os = i(19746),
                as = i(221296),
                ls = i(230370),
                us = i(151259),
                cs = i(382122);
            const ds = {
                showGoProOrderDialog(e) {
                    (0, cs.showGoProOrderDialog)(e)
                },
                showGoProOrderDialogWithUserDeclaration(e) {
                    const {
                        selectedPackages: t
                    } = e, s = 1 === t ? .length ? t[0].id : void 0;
                    Promise.resolve().then(i.bind(i, 542884)).then(t => t.showWithUserDeclarationDialog({
                        callback: () => (0, cs.showGoProOrderDialog)(e),
                        exchangeId: s
                    }))
                },
                visitPaymentPage(e, t) {
                    Promise.resolve().then(i.bind(i, 781898)).then(i => {
                        i.visitPaymentPage(e, t)
                    })
                }
            };
            var hs = i(349919),
                ps = i(310611),
                ms = i(114262),
                ys = i(757538);
            var _s = i(758043),
                gs = i(781898);
            const fs = {
                showOrderDialogFromSymbolPage(e) {
                    !async function(e) {
                        const {
                            openPaymentOrderDialogFromSymbolPage: t
                        } = await Promise.all([i.e(14835), i.e(49829), i.e(40218)]).then(i.bind(i, 210914));
                        t(e)
                    }(e)
                },
                showOrderDialogForPlan: e => (0, _s.showPaymentOrderDialog)(e),
                showOrderDialogForAiAddon(e) {
                    const {
                        productId: t,
                        ...i
                    } = e, s = (0, hs.getTVD)() ? .contracts ? .link.OpenExternal;
                    if (s) {
                        const e = new URL("/pricing/", window.location.origin);
                        return e.searchParams.append("order_ai_addon", t), void window.open(e.href, void 0, s)
                    }(0, gs.visitPaymentPage)(ps.BillingCycle.Monthly, {
                        productName: t,
                        fixedCycle: !0,
                        ...i
                    })
                },
                showOrderDialogForPremiumNewsAddon(e) {
                    (0, gs.visitPaymentPage)(ps.BillingCycle.Monthly, {
                        productName: ys.PREMIUM_NEWS_ADDON_PRODUCT_ID,
                        fixedCycle: !0,
                        ...e
                    })
                }
            };
            var Ss = i(857533),
                bs = i(198329),
                vs = i(290876),
                ws = i(540053);
            class Ps extends g.DialogRenderer {
                show() {
                    this._load().then(e => e.show())
                }
                hide() {
                    this._dialog ? .hide()
                }
                _load() {
                    return Promise.all([i.e(97503), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(95325), i.e(71421), i.e(57817), i.e(67708), i.e(27121), i.e(29541), i.e(63082), i.e(96066), i.e(54562), i.e(44765), i.e(24663), i.e(79229), i.e(64849), i.e(31599), i.e(33793), i.e(14394), i.e(53346), i.e(91951), i.e(71126), i.e(18512), i.e(66747), i.e(61086), i.e(53375), i.e(84952)]).then(i.bind(i, 217104)).then(e => (this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new e.ObjectTreeDialogRenderer(this._openSolution, this._manageDrawings), this._dialog.visible().subscribe(this._subscribe), this._dialog))
                }
                constructor(e, t) {
                    super(), this._dialog = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }, this._openSolution = e, this._manageDrawings = t
                }
            }
            var Ts = i(199200);
            var Cs = i(474077),
                Ls = i(299529);
            const Is = pe(Se),
                xs = new ye(de, Se),
                Rs = function(e) {
                    return new se({
                        symbolSearchUI: e,
                        showChangeIntervalDialog: fe,
                        preloadChangeIntervalDialog: _e
                    })
                }(xs);
            (0, j.registerService)(us.GOPRO_ORDER_DIALOG_OPENER_SERVICE, ds), (0,
                j.registerService)(ms.ORDER_DIALOG_OPENER_SERVICE, fs), (0, bs.registerEmbedWalls)({
                showSignModal: Ss.showSignModal
            });
            const Es = (0, Cs.createDrawingsVisibility)(),
                As = new Ls.HideOptions(Es),
                Ds = (0, oi.getInitDataField)("widgetDefaults"),
                Ms = (0, ri.extractWidgetSettings)(Ds),
                ks = function(e, t = (0, ei.getWrapperBridgeEnvironment)()) {
                    if (!(0, ei.isWrapperFrame)(t)) return null;
                    let i = null,
                        s = !1;
                    const n = [],
                        r = (e, t) => {
                            null !== i ? e(i) : s ? t ? .() : n.push({
                                call: e,
                                fallback: t
                            })
                        };
                    return ti().then(i => i.initChartWrapper(e, t)).catch(() => null).then(e => {
                        i = e, s = null === e;
                        for (const {
                                call: t,
                                fallback: i
                            } of n.splice(0)) null === e ? i ? .() : t(e)
                    }), {
                        isWhiteLabel: (0, ei.isWrapperWhiteLabel)(t.hashSettings, e.isWhiteLabelGranted),
                        track: e => r(t => t.track(e), e),
                        attach: e => r(t => t.attach(e)),
                        setCreated: (e, t) => r(i => i.setCreated(e, t)),
                        windowMessageService: e => {
                            let t = null;
                            return {
                                post: (s, n, r) => {
                                    null !== i && (t ? ? = i.windowMessageService(e)), (t ? ? e).post(s, n, r)
                                },
                                on: (t, i, s) => {
                                    e.on(t, i, s)
                                }
                            }
                        },
                        disconnected: () => r(e => e.disconnected())
                    }
                }({
                    isWhiteLabelGranted: !0 === Ds.logo ? .whitelabel,
                    customer: Ds.customer,
                    location: window.location
                });
            ks && (Ds.logo = { ...Ds.logo,
                whitelabel: ks.isWhiteLabel
            });
            const Fs = ks ? null : function(e = (0, ei.getWrapperBridgeEnvironment)()) {
                if ((0, ei.isWrapperMode)(e.hashSettings) || void 0 === e.hashSettings[Jt.WRAPPER_THEME_KEY]) return null;
                const t = ti().then(t => t.initChartPopupTheme(e)).catch(() => null);
                return {
                    attach: e => {
                        t.then(t => t ? .attach(e))
                    }
                }
            }();
            (0, rs.installSupport)({
                siteOrigin: "",
                shouldOpenOnLoad: !1,
                loadShortcutsReference: ls.loadShortcutsReference,
                loadWhatsNew: null,
                showDesktopNotification: null,
                showToast: null,
                showSignModal: Ss.showSignModal,
                renderPineSource: os.renderPineSource,
                supportBillingActions: null,
                loadAvailableOffers: null,
                hadPaidPlan: null,
                switchAccount: null,
                loadConversionData: null,
                loadBrokers: null,
                getActiveBrokerId: null,
                openAiSupport: null,
                askAiSupport: null,
                hasAiSupport: null,
                openWhatsNew: null,
                loadDialog: as.loadDialog
            });
            const Vs = () => {
                try {
                    !async function(e) {
                        Math.random() > .005 || (await (0, li.getUnboundTracker)()) ? .trackSelfDesc("iglu:com.tradingview/widget_load_meta_info/jsonschema/1-0-0", e)
                    }({
                        widget_id: ui.AdvancedChart,
                        symbols: JSON.stringify([Ms.symbol]),
                        customer: Ms.customer
                    })
                } catch {}
            };
            ks ? ks.track(Vs) : Vs();
            const Os = void 0 !== Ms.extended_hours ? Pn(Ms.extended_hours) ? "extended" : "regular" : void 0 !== Ds.def_extended_hours ? Pn(Ds.def_extended_hours) ? "extended" : "regular" : Ds.def_session_id;
            const Bs = Ds.customer,
                Ns = Ds.customerReadableName;
            let Ws = Ms.range || Ds.def_range;
            const $s = Pn(Ms.withdateranges ? ? Ds.def_withdateranges),
                Us = Pn(Ms.save_image ? ? (0, oi.getInitDataField)("def_save_image"), !0);
            let zs;
            (void 0 === Ms.allow_symbol_change ? Pn(Ds.def_hide_symbol_edit) : !Pn(Ms.allow_symbol_change)) && ((0, w.setEnabled)("header_symbol_search", !1), (0, w.setEnabled)("disable_legend_inplace_symbol_change", !0), (0, w.setEnabled)("symbol_search_hot_key", !1)), (0, w.setEnabled)("header_screenshot", Boolean(Us)), "bovespa" === Bs && ((0, w.disable)("header_settings"), zs = [{
                symbol: "IBOV",
                title: "Bovespa Index"
            }, {
                symbol: "IBXX",
                title: "Brazil 100 Index"
            }, {
                symbol: "IBXL",
                title: "Brazil 50 Index"
            }, {
                symbol: "IBRA",
                title: "Brazil Broad-Based Index"
            }, {
                symbol: "IGCX",
                title: "Special Corporate Governance Stock Index"
            }, {
                symbol: "ITAG",
                title: "Special Tag-Along Stock Index"
            }, {
                symbol: "IGNM",
                title: "Novo Mercado Corporate Governance Equity Index"
            }]);
            const {
                shopConf: Hs
            } = window;
            window.pro = Ue.shopConfService.init(Hs);
            let js = Ms.symbol || Ds.def_symbol || (0, He.getDefaultSymbol)();
            "cme" === Ms.symbology && (js = (e => {
                const t = new je.SymbolToken(e);
                if (!t.root()) return e;
                const i = ze.CMEToTVSymbologyAdapter.convertSymbolDataToTV(t.root(), t.exchange(), Ms.venue ? ? "");
                return i.status !== ze.TVResponseStatus.Ok ? e : (i.data.symbol && t.root(i.data.symbol), i.data.exchange && t.exchange(i.data.exchange), t.toString())
            })(js));
            const Ks = qe()(parent),
                qs = [];
            let Gs, Ys = [];
            if (Ms.watchlist && (Ys = (Array.isArray(Ms.watchlist) ? Ms.watchlist : Ms.watchlist.split(/\x1f/)).map(e => e.trim()).filter(Boolean)), Ys.length || Ms.editablewatchlist) {
                const e = {
                    title: T.t(null, void 0, i(397788)),
                    lazyLoad: !0,
                    emptyHeader: !0,
                    preloadDelay: 6e4,
                    type: "watchlist",
                    properties: {
                        list: Ys
                    }
                };
                e.readonly = !Ms.editablewatchlist, Ms.editablewatchlist ? (e.data = {
                    hideTitleButton: !0
                }, e.settingsKey = "onwidget.watchlist", e.unAuthEditable = !0, function(e) {
                    const t = new Ot(e);
                    (0, j.registerService)(Lt.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE, t)
                }(Ys)) : function(e) {
                    const t = new It(e);
                    (0, j.registerService)(Lt.SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE, t)
                }(Ys), qs.push(e)
            }
            Pn(Ms.details) && qs.push({
                title: T.t(null, void 0, i(443447)),
                lazyLoad: !0,
                emptyHeader: !0,
                noHeaderSpace: !0,
                type: "detail"
            }), void 0 !== Ms.widgetbar_width && (Gs = +Ms.widgetbar_width), (!Gs || !isFinite(Gs) || Gs < 200) && (Gs = 200);
            const Qs = qs.length ? [{
                name: r.BASE_PAGE_NAME,
                title: T.t(null, {
                    context: "widgetbar_page_title"
                }, i(48232)),
                icon: ts(),
                widgets: qs.map(e => e)
            }] : [];
            Ms.hotlist && Qs.push({
                name: n.HOTLIST_PAGE_NAME,
                title: T.t(null, {
                    context: "widgetbar_page_title"
                }, i(85382)),
                icon: ss(),
                widgets: ["volume_gainers", "percent_change_gainers", "percent_change_loosers"].map(e => ({
                    title: T.t(null, void 0, i(468710)),
                    lazyLoad: !0,
                    emptyHeader: !0,
                    type: "hotlist",
                    properties: {
                        exchangeByLocale: {
                            default: window.COUNTRY_CODE_TO_DEFAULT_EXCHANGE.en
                        },
                        groupByLocale: {
                            default: e
                        }
                    }
                }))
            });
            const Xs = new class {
                    allocate() {
                        this.free();
                        const e = this._window.document,
                            t = e.createElement("div");
                        t.classList.add("js-rootresizer__contents"), t.style.position = "relative", t.style.width = "100%", t.style.height = "100%", e.body.insertAdjacentElement("afterbegin", t), e.body.insertAdjacentElement("afterbegin", this._layoutSizeSensor), this._visibilityApi = new $t.VisibilityApi(this._window.document);
                        const i = {
                            alive: new st.WatchedValue(!0),
                            fullscreenable: new st.WatchedValue(!0),
                            container: new st.WatchedValue(t),
                            width: new st.WatchedValue,
                            height: new st.WatchedValue,
                            availWidth: new st.WatchedValue,
                            availHeight: new st.WatchedValue,
                            visible: this._visibilityApi.isVisible,
                            fullscreen: this._fullscreenApi.isFullscreen,
                            remove: () => {
                                i.alive.setValue(!1)
                            },
                            attach: () => {
                                i.alive.setValue(!1), this._window.close()
                            },
                            requestFullscreen: () => {
                                this._requestFullscreen()
                            },
                            exitFullscreen: () => {
                                this._exitFullscreen()
                            }
                        };
                        return i.alive.subscribe(e => {
                            e || i !== this._area || this.free()
                        }), this._area = i, this._resizeHandler = () => {
                            const e = this._width(i) || 800,
                                t = this._height(i) || 600;
                            i.availHeight.setValue(t), i.availWidth.setValue(e), i.height.setValue(t), i.width.setValue(e)
                        }, this._area.height.subscribe(this._updateDocumentHeight, {
                            callWithLast: !0
                        }), this._resizeHandler(), this._viewport.addEventListener("resize", this._resizeHandler), new Bt.ResizerDetacherState(i).bridge()
                    }
                    free() {
                        if (this._resizeHandler && (this._viewport.removeEventListener("resize", this._resizeHandler), this._resizeHandler = void 0), this._visibilityApi && (this._visibilityApi.destroy(), this._visibilityApi = void 0), this._area) {
                            const e = this._area;
                            this._area = void 0, e.height.unsubscribe(this._updateDocumentHeight), e.alive.setValue(!1);
                            const t = e.container.value(),
                                i = t ? .parentElement;
                            i && (i.removeChild(t), i.removeChild(this._layoutSizeSensor))
                        }
                    }
                    _height(e) {
                        if ("visual" === this._viewportType) return this._layoutSizeSensor.clientHeight;
                        return e.container.value().clientHeight
                    }
                    _width(e) {
                        return e.container.value().clientWidth
                    }
                    _requestFullscreen() {
                        this._fullscreenApi.enter()
                    }
                    _exitFullscreen() {
                        this._fullscreenApi.exit()
                    }
                    _initFullscreen() {
                        this._fullscreenApi.isFullscreen.subscribe(e => {
                            this._resizeHandler && this._resizeHandler()
                        })
                    }
                    constructor(e, t) {
                        this._updateDocumentHeight = e => {
                            "visual" === this._viewportType && this._window.document.documentElement.style.setProperty("height", `${e}px`, "important")
                        }, this._window = e, this._fullscreenApi = t ? new Wt(e.document.body) : new Nt(e.document), this._viewportType = pt.isIOS && !(0, N.isOnMobileAppPage)("any") && this._window.visualViewport ? "visual" : "quirks", "visual" === this._viewportType ? this._viewport = (0, u.ensure)(this._window.visualViewport) : this._viewport = this._window;
                        const i = this._layoutSizeSensor = this._window.document.createElement("div");
                        i.id = "layout-size-sensor", i.style.position = "fixed", i.style.top = "0", i.style.left = "0", i.style.right = "0", i.style.bottom = "0", i.style.pointerEvents = "none", i.style.visibility = "hidden", this._initFullscreen()
                    }
                }(window),
                Zs = new class {
                    allocate(e) {
                        const t = e && e.areaName;
                        if (-1 === this._availableAreas.indexOf(t)) throw new Error("unknown options.areaName");
                        this.free(t);
                        const i = this._createDOM(t),
                            s = {
                                name: t,
                                canNegotiate: {
                                    width: "left" === t || "right" === t || "tradingpanel" === t || "topleft" === t,
                                    height: "top" === t || "bottom" === t || "topleft" === t || "extratop" === t
                                },
                                negotiations: {
                                    width: [],
                                    height: []
                                },
                                remove: () => {
                                    for (const e in this._areas) this._areas[e] === s && this.free(e)
                                },
                                negotiateWidth: e => {
                                    if (!s.canNegotiate.width) return;
                                    const t = Ht(e);
                                    jt(s.negotiations.width, t) || (s.negotiations.width = t, this.recalculate())
                                },
                                negotiateHeight: e => {
                                    if (!s.canNegotiate.height) return;
                                    const t = Ht(e);
                                    jt(s.negotiations.height, t) || (s.negotiations.height = t, this.recalculate())
                                },
                                requestFullscreen: () => {
                                    this._fullscreenArea || ("right" !== t && "center" !== t || (this._fullscreenArea = t), "center" === t && this._bridge.requestFullscreen(), this._updateFullscreen())
                                },
                                exitFullscreen: () => {
                                    t === this._fullscreenArea && (this._fullscreenArea = void 0, "center" === t && this._bridge.exitFullscreen(), this._updateFullscreen())
                                },
                                width: new st.WatchedValue,
                                height: new st.WatchedValue,
                                availWidth: new st.WatchedValue,
                                availHeight: new st.WatchedValue,
                                alive: new st.WatchedValue(!0),
                                container: new st.WatchedValue(i),
                                visible: new st.WatchedValue(!0),
                                fullscreen: new st.WatchedValue(!1),
                                fullscreenable: new st.WatchedValue("right" === t || "center" === t),
                                rdState: new Bt.ResizerDetacherState
                            };
                        return s.rdState.pushOwner(s), this._areas[t] = s, s.rdState.owner.subscribe(e => {
                            const i = s.container.value();
                            if (e !== s) i && (i.innerHTML = "", i.parentElement && i.parentElement.removeChild(i));
                            else {
                                let e = null;
                                for (let i = this._availableAreas.indexOf(t); i--;) {
                                    const t = this._availableAreas[i];
                                    if (this.affectsLayout(t)) {
                                        e = this._areas[t].container.value();
                                        break
                                    }
                                }
                                i && (e && i.parentElement ? i.insertAdjacentElement("afterend", e) : this._container.appendChild(i))
                            }
                            this.recalculate()
                        }, {
                            callWithLast: !0
                        }), s.rdState.bridge()
                    }
                    free(e) {
                        const t = this._areas[e];
                        if (!t) return;
                        this._areas[e] = void 0;
                        const i = t.container.value();
                        i && i.parentElement && i.parentElement.removeChild(i), t.alive.setValue(!1)
                    }
                    hasArea(e) {
                        return void 0 !== this._areas[e]
                    }
                    recalculate() {
                        const e = {};
                        this._recalcSingleRunToken = e;
                        const t = this._areas.topleft,
                            i = this._areas.left,
                            s = this._areas.tradingpanel,
                            n = this._areas.right,
                            r = this._areas.top,
                            o = this._areas.bottom,
                            a = this._areas.center,
                            l = this._areas.extratop,
                            u = this._areas.analysis,
                            c = this._width.value(),
                            d = this._height.value();
                        let h = 0,
                            p = 0,
                            m = 0,
                            y = 0,
                            _ = 0,
                            g = 0,
                            f = 0,
                            S = 0;
                        if (e === this._recalcSingleRunToken && l) {
                            const e = this._processVisibility(l);
                            S = this._setHeight(l, e, d), this._setWidth(l, e, c)
                        }
                        if (e === this._recalcSingleRunToken && t) {
                            const e = this._processVisibility(t);
                            f = this._setHeight(t, e, d), g = this._setWidth(t, e, c);
                            const i = t.container.value();
                            e && i && (i.style.top = S + "px")
                        }
                        let b = 0;
                        if (e === this._recalcSingleRunToken && r) {
                            const e = this._processVisibility(r),
                                t = r.container.value();
                            e && t && (t.style.left = g + "px", t.style.top = S + "px");
                            const i = c - g;
                            this._setWidth(r, e, i), h = this._setHeight(r, e, d), h && (b = Ut.ThinOffset)
                        }
                        if (e === this._recalcSingleRunToken && i) {
                            const e = this._processVisibility(i),
                                t = Math.max(f, h);
                            m = this._setWidth(i, e, c), m && (m += Ut.DefaultOffset), m && b === Ut.ThinOffset && (b = Ut.DefaultOffset);
                            const s = i.container.value();
                            e && s && (s.style.top = t + S + b + "px"), this._setHeight(i, e, d - t - S - b)
                        }
                        if (e === this._recalcSingleRunToken && s) {
                            const e = this._processVisibility(s);
                            let t = c - m;
                            Kt || (t -= Ut.MinChartWidth), _ = this._setWidth(s, e, t), _ && b === Ut.ThinOffset && (b = Ut.DefaultOffset), this._setHeight(s, e, d - S - h - b)
                        }
                        if (e === this._recalcSingleRunToken && n) {
                            const e = this._processVisibility(n);
                            let t = c - m - _;
                            Kt || (t -= Ut.MinChartWidth), y = this._setWidth(n, e, t), y && b === Ut.ThinOffset && (b = Ut.DefaultOffset), this._setHeight(n, e, d - S - h - b);
                            const i = n.container.value();
                            e && i && (i.style.top = h + S + b + "px")
                        }
                        const v = _ + y,
                            w = v ? Ut.DefaultOffset : 0;
                        let P = 0,
                            T = c - m - _ - y - w;
                        const C = Boolean(_ || !v);
                        if (!y && _ && (T += Ut.DefaultOffset), e === this._recalcSingleRunToken && o) {
                            const e = this._processVisibility(o),
                                t = o.container.value();
                            e && t && (t.style.left = m + "px", t.classList.toggle("no-border-top-left-radius", !m), t.classList.toggle("no-border-top-right-radius", C)), this._setWidth(o, e, T);
                            const i = d - S;
                            P = Math.min(Ut.MinChartHeight, i - Ut.TopToolbarMargin);
                            const s = this._setHeight(o, e, i - Ut.TopToolbarMargin);
                            p = 0 === s ? 0 : s + Ut.DefaultOffset
                        }
                        const L = Boolean(h && (m || v));
                        if (this._container.classList.toggle("layout-with-border-radius", L), this._container.classList.toggle("neutral-rounded-border", !0), e === this._recalcSingleRunToken && a) {
                            const e = this._processVisibility(a),
                                t = a.container.value();
                            e && t && (t.style.left = m + "px", t.style.top = h + S + b + "px", t.classList.toggle("no-border-bottom-left-radius", !p || !m), t.classList.toggle("no-border-bottom-right-radius", C || !p), t.classList.toggle("no-border-top-left-radius", Boolean(!m && v)), t.classList.toggle("no-border-top-right-radius", C)), this._setWidth(a, e, T);
                            const i = d - h - p - S - b;
                            this._setHeight(a, e, Math.max(i, P))
                        }
                        if (e === this._recalcSingleRunToken && u) {
                            const e = this._processVisibility(u),
                                t = u.container.value();
                            e && t && (t.style.left = "0px", t.style.top = h + S + b + "px", t.classList.toggle("no-border-bottom-left-radius", !0), t.classList.toggle("no-border-bottom-right-radius", C || !p), t.classList.toggle("no-border-top-left-radius", !0), t.classList.toggle("no-border-top-right-radius", C));
                            const i = c - y - w;
                            this._setWidth(u, e, i);
                            const s = d - h - S - b;
                            this._setHeight(u, e, s)
                        }
                        if (e === this._recalcSingleRunToken && s && this.affectsLayout("tradingpanel")) {
                            const e = s.container.value();
                            e && (e.style.right = _ && y ? `${y+Ut.DefaultOffset}px` : `${y}px`, e.style.top = S + h + b + "px", e.style.borderTopRightRadius = L && y ? "4px" : "0px")
                        }
                        e === this._recalcSingleRunToken && this._updateVisibility()
                    }
                    affectsLayout(e) {
                        const t = this._areas[e];
                        if (!t) return !1;
                        if (t.rdState.owner.value() !== t) return !1;
                        if (this._fullscreenArea && this._fullscreenArea !== e) return Gt(e);
                        if (this._width.value() <= 567 || this._height.value() <= 445 && !qt) {
                            if (!["center", "top", "left", "topleft", "extratop", "analysis"].includes(e)) return !1
                        }
                        return !0
                    }
                    _updateVisibility() {
                        const e = this._bridge.visible.value();
                        for (let t = 0; t < this._availableAreas.length; t++) {
                            const i = this._availableAreas[t],
                                s = this._areas[i];
                            s && (e && this.affectsLayout(i) ? s.visible.setValue(!0) : s.visible.setValue(!1))
                        }
                    }
                    _onParentFullscreenChange() {
                        this._bridge.fullscreen.value() || (this._fullscreenArea = void 0, this._updateFullscreen())
                    }
                    _updateFullscreen() {
                        const e = void 0 !== this._fullscreenArea;
                        for (let t = 0; t < this._availableAreas.length; t++) {
                            const i = this._availableAreas[t],
                                s = this._areas[i];
                            if (!s) continue;
                            if (i === this._fullscreenArea) {
                                s.fullscreen.setValue(!0);
                                continue
                            }
                            s.fullscreen.setValue(!1);
                            const n = s.container.value();
                            n && n.classList.toggle("js-hidden", e && !Gt(i))
                        }
                        this._updateVisibility(), this.recalculate()
                    }
                    _createDOM(e) {
                        const t = document.createElement("div");
                        return t.classList.add("layout__area--" + e), t.style.position = "absolute", "tradingpanel" === e && (t.style.borderTopRightRadius = "4px"), "bottom" === e ? t.style.bottom = "0" : t.style.top = "0", "right" === e || "tradingpanel" === e ? t.style.right = "0" : t.style.left = "0", t
                    }
                    constructor(e) {
                        this._processVisibility = e => {
                                const t = e.container.value();
                                return this.affectsLayout(e.name) ? (t && t.classList.toggle("js-hidden", !1), !0) : (t && t.classList.toggle("js-hidden", !0), !1)
                            }, this._setWidth = (e, t, i) => {
                                let s = i;
                                this._fullscreenArea !== e.name && (e.availWidth.setValue(i), e.canNegotiate.width && (s = zt(i, e.negotiations.width))), t || (s = 0);
                                const n = e.container.value();
                                return n && t && (n.style.width = s + "px"), e.width.setValue(s), s
                            },
                            this._setHeight = (e, t, i) => {
                                let s = i;
                                this._fullscreenArea !== e.name && (e.availHeight.setValue(i), e.canNegotiate.height && (s = zt(i, e.negotiations.height))), t || (s = 0);
                                const n = e.container.value();
                                return n && t && (n.style.height = s + "px"), e.height.setValue(s), s
                            };
                        const t = e.container.value();
                        if (!t) throw new Error("bridge.container.value() must be an element");
                        this._container = t, this._availableAreas = ["left", "tradingpanel", "right", "top", "bottom", "center", "topleft", "extratop", "analysis"], this._areas = {}, this._bridge = e, this._width = e.width, this._height = e.height, this._width.subscribe(() => this.recalculate()), this._height.subscribe(() => this.recalculate()), this._bridge.visible.subscribe(() => this._updateVisibility()), this._bridge.fullscreen.subscribe(() => this._onParentFullscreenChange()), this.recalculate()
                    }
                }(Xs.allocate()),
                Js = Pn(Ms.hide_top_toolbar) ? null : Zs.allocate({
                    areaName: "top"
                }),
                en = void 0 === Ms.hide_side_toolbar || +Ms.hide_side_toolbar ? null : Zs.allocate({
                    areaName: "left"
                }),
                tn = Zs.allocate({
                    areaName: "center"
                }),
                sn = Qs.length ? Zs.allocate({
                    areaName: "right"
                }) : null,
                nn = new class {
                    analysisPanelVisible() {
                        return this._analysisPanelVisibility
                    }
                    canShowFloatingToolbars() {
                        return this._canShowFloatingToolbars
                    }
                    registerAnalysisView(e, t) {
                        this._analysisViewSet.registerView(e, t)
                    }
                    registerExternalAnalysisView(e, t) {
                        this._analysisViewSet.registerExternalView(e, t)
                    }
                    hasAnalysisView(e) {
                        return this._analysisViewSet.hasView(e)
                    }
                    showAnalysisView(e, t) {
                        this._analysisViewSet.showView(e, t)
                    }
                    actualContent() {
                        return this._actualContent
                    }
                    registerSidePanel(e) {
                        const t = (0, u.ensure)(this._sidePanels, "side panels");
                        t.register(e), this._chartPageGrid ? .persistedState().value().activePanels.includes(e.id) && t.show(e.id, void 0, {
                            notTrackEvent: !0
                        }).catch(t => {
                            yi.logError(`Failed to restore side panel "${e.id}": ${String(t)}`)
                        })
                    }
                    hasSidePanel(e) {
                        return this._sidePanels ? .has(e) ? ? !1
                    }
                    showSidePanel(e, t, i) {
                        return (0, u.ensure)(this._sidePanels, "side panels").show(e, t, i)
                    }
                    preloadSidePanel(e) {
                        this._sidePanels ? .preload(e)
                    }
                    closeSidePanel(e) {
                        this._sidePanels ? .close(e)
                    }
                    sidePanel(e) {
                        return this._sidePanels ? .get(e) ? ? null
                    }
                    _announceAnalysisViewAsDialog(e) {
                        if (e !== this._dialogEventsSessionOpen)
                            if (e) {
                                if (["extratop", "topleft", "top", "right"].some(e => this._chartResizer.hasArea(e))) return;
                                this._dialogEventsSessionOpen = !0, this._dialogEventDispatcher.dispatch(di.DialogEvent.Open), this._dialogEventDispatcher.dispatch(di.DialogEvent.FullscreenOn)
                            } else this._dialogEventsSessionOpen = !1, this._dialogEventDispatcher.dispatch(di.DialogEvent.FullscreenOff), this._dialogEventDispatcher.dispatch(di.DialogEvent.Close)
                    }
                    constructor(e, t = {}) {
                        this._analysisPanelVisibility = new st.WatchedValue(!1), this._actualContent = new st.WatchedValue(null), this._dialogEventDispatcher = new di.DialogEventDispatcher, this._dialogEventsSessionOpen = !1, this._analysisViewSet = new mi(e => ({
                                layout: this,
                                root: this._analysisArea.container.value(),
                                header: "workspace"
                            }), e => this._actualContent.setValue(e)), this._chartResizer = e, this._chartPageGrid = t.chartPageGrid, this._sidePanels = t.sidePanels, this._analysisArea = this._chartResizer.allocate({
                                areaName: "analysis"
                            }),
                            this._canShowFloatingToolbars = (0, hi.combine)(e => null === e, this._actualContent.weakReference()), this._analysisPanelVisibility.subscribe(e => {
                                this._analysisArea.container.value().style.display = e ? "grid" : "none"
                            }, {
                                callWithLast: !0
                            }), this._actualContent.subscribe(e => {
                                this._analysisPanelVisibility.setValue(null !== e), this._announceAnalysisViewAsDialog(null !== e)
                            }, {
                                callWithLast: !0
                            })
                    }
                }(Zs);
            if (function(e) {
                    e.registerAnalysisView("yield-curve", async e => {
                            const t = await async function() {
                                const {
                                    bondYieldCurveDialogDeps: e
                                } = await Promise.all([i.e(17609), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(99815), i.e(23799), i.e(5293), i.e(29541), i.e(85125), i.e(32207), i.e(30065), i.e(91953), i.e(61013), i.e(52127), i.e(64535), i.e(70342), i.e(4836), i.e(95667), i.e(85681), i.e(79072), i.e(38709), i.e(57915), i.e(94797), i.e(91951), i.e(48994), i.e(37717), i.e(69903), i.e(37213)]).then(i.bind(i, 561370));
                                return e
                            }();
                            return Wi.getInstance().prepare({ ...e,
                                ...t
                            })
                        }), e.registerAnalysisView(zi.CHART_TABLE_VIEW_ID, async e => ji.getInstance().prepare(e)),
                        function(e, t) {
                            e.registerAnalysisView(wi.FINANCIALS_VIEW_ID, async e => {
                                const i = await t();
                                return Ci.getInstance().prepare({ ...e,
                                    deps: i
                                })
                            })
                        }(e, Li)
                }(nn), !0 === Ds.logo ? .whitelabel ? function(e) {
                    e.registerAnalysisView("seasonals", async e => xi.getInstance().prepare({ ...e,
                        openSharePopup: Ai
                    })), e.registerAnalysisView("bonds", async e => ki().prepare(e)), e.registerAnalysisView("etfs", async e => Vi().prepare(e)), e.registerAnalysisView("forward-curve", async e => {
                        const t = await async function() {
                            const {
                                forwardCurveDialogDeps: e
                            } = await Promise.all([i.e(96299), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(26775), i.e(16703), i.e(99815), i.e(23799), i.e(5293), i.e(29541), i.e(85125), i.e(32207), i.e(30065), i.e(91953), i.e(61013), i.e(52127), i.e(64535), i.e(70342), i.e(4836), i.e(95667), i.e(85681), i.e(79072), i.e(38709), i.e(57915), i.e(18471), i.e(91951), i.e(48994), i.e(37717), i.e(69903), i.e(68519)]).then(i.bind(i, 561370));
                            return e
                        }();
                        return Bi().prepare({ ...e,
                            ...t
                        })
                    }), e.registerAnalysisView("contracts", async e => Ui().prepare(e)), vi(e, Ki)
                }(nn) : function(e) {
                    for (const [t, i] of Xi) e.registerExternalAnalysisView(t, () => {
                        window.open(Zi(Ji(), i), "_blank", "noopener")
                    })
                }(nn), (0, j.registerService)(ci.PAGE_LAYOUT_SERVICE, nn), Ws) {
                const e = (0, Xt.validateTimeFrame)(Ws);
                e && (Ms.range = Ws, Ms.interval = e.targetResolution)
            }
            let rn, on;
            rn = void 0 === Ms.interval ? void 0 === Ms.style ? Ds.def_interval ? ? "1" : (0, A.getDefaultResolution)((0, L.isRangeStyle)(parseInt(Ms.style))) : Ms.interval, on = void 0 === Ms.style ? void 0 === Ms.interval ? Ds.def_style ? ? ai.ChartStyle.Candle : (0, D.getDefaultStyle)(I.Interval.isRange(Ms.interval)) : parseInt(Ms.style);
            const an = window.urlParams;
            (an ? .referral_id || an ? .no_referral_id) && (0, ni.enableWidgetReferralProgram)(an.referral_id || "", "aggressive");
            const ln = (0, b.default)(v),
                un = new f({
                    loadDeps: () => (0, S.loadDetailsDeps)(ln)
                }),
                cn = {
                    contextMenu: _.ContextMenuManager,
                    saveLoad: Ts.lazySiteSaveLoadServices,
                    trading: {
                        tradedContextLinking: null,
                        tradingPreferencesService: null,
                        tradingFeatureFlagsService: null,
                        sellBuyButtonsVisibilityService: null,
                        tradingBrokerService: null,
                        tradingChartContextMenuService: null,
                        tradingPlaceOrderService: null
                    },
                    workspace: {
                        showSymbolInfoDialog: async function(e) {
                            return (await Promise.all([i.e(90743), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(95325), i.e(71421), i.e(33207), i.e(96927), i.e(57817), i.e(27121), i.e(96125), i.e(5293), i.e(54562), i.e(44765), i.e(24663), i.e(79229), i.e(75213), i.e(98628), i.e(71413), i.e(82542), i.e(91951), i.e(72879), i.e(56438), i.e(96726), i.e(37769), i.e(63968)]).then(i.bind(i, 542610))).SymbolInfoDialogImpl.getInstance().show(e)
                        },
                        showChangeIntervalDialog: fe,
                        showChartObjectsWidget: function() {
                            const e = window.widgetbar;
                            if (e) {
                                const t = (0, u.ensureNotNull)(e.setPage(r.OBJECT_TREE_PAGE_NAME)),
                                    i = (0, u.ensureNotNull)(t.widget("object_tree"));
                                return void(0, u.ensureDefined)(i.properties).setValue({
                                    selectedPage: r.DATA_WINDOW_PAGE_NAME
                                })
                            }
                        },
                        objectTreeDialog: new Ps(ns.openSupport, null),
                        pageLayout: nn
                    },
                    details: { ...(dn = async function() {
                            const [{
                                getSymbolData: e
                            }, {
                                getFuturesContracts: t
                            }, s, {
                                hasFinancialsByAvailabilityFlags: n
                            }] = await Promise.all([Promise.all([i.e(34067), i.e(42868), i.e(73678)]).then(i.bind(i, 478147)), Promise.all([i.e(34067), i.e(42868), i.e(73678)]).then(i.bind(i, 618826)), Promise.all([i.e(34067), i.e(42868), i.e(73678)]).then(i.bind(i, 245098)), Promise.all([i.e(34067), i.e(42868), i.e(73678)]).then(i.bind(i, 292970))]);
                            return {
                                getSymbolData: e,
                                getFuturesRequestParams: s.getFuturesRequestParams,
                                getFuturesContracts: t,
                                prepareFuturesData: s.prepareFuturesData,
                                getCryptoDerivativeSymbolName: s.getCryptoDerivativeSymbolName,
                                hasFinancialsByAvailabilityFlags: n
                            }
                        }, {
                            createMetricsAction: (e, t, s) => Promise.all([Promise.all([i.e(34067), i.e(42868), i.e(73678)]).then(i.bind(i, 339053)), dn()]).then(([i, n]) => i.detailsMetricsAction(e, t, s, n)).catch(() => null)
                        }),
                        showDialog: () => un.show(),
                        createSymbolNote: null
                    },
                    forecast: {
                        createAction: async function(e) {
                            const {
                                createForecastAction: t
                            } = await Promise.all([i.e(50166), i.e(62519)]).then(i.bind(i, 705984));
                            return t(e)
                        }
                    },
                    hideDrawings: {
                        toggleHideMode: () => As.toggleHideMode(),
                        showAllHidden: () => As.toggleHideOptions(!1)
                    },
                    calendar: {
                        dialogOpener: null,
                        loadEventsClientFactory: null
                    },
                    community: (0, bt.createCommunityExternalServices)(),
                    dialogs: {
                        showChartDataExportDialog: null,
                        showGoToDateDialog: null,
                        showGoToTradingViewReferralDialog: e => {
                            (0, si.showGoToTradingViewReferralDialog)(e)
                        },
                        manageDrawingsDialogOpener: null
                    },
                    hints: Yt.chartHintsServices,
                    support: {
                        dialogOpener: ns.openSupport,
                        chatAssistantOpener: () => (0, ns.openSupport)({
                            kind: "section",
                            section: "chat-assistant"
                        }),
                        createIncidentsSource: () => (0, vs.createChartIncidentsSource)({
                            origin: Ms.support_host ? ? ""
                        })
                    },
                    symbolSearch: function(e, t) {
                        return {
                            showDialog: t => {
                                ne(e, t)
                            },
                            activateKeyPressHandler: () => {
                                t.activate()
                            },
                            setUIProvider: t => e.setProvider(t),
                            createCompareDialogRenderer: e => new ue(e, Se)
                        }
                    }(xs, Rs),
                    payment: {
                        isPaidForProfessional: ws.isPaidForProfessional
                    },
                    symbolStatus: {
                        showSignModal: e => {
                            Promise.all([i.e(19333), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(56259), i.e(15136), i.e(67708), i.e(5293), i.e(63082), i.e(96066), i.e(61068), i.e(77271), i.e(79443), i.e(97765), i.e(62598), i.e(12021), i.e(48839), i.e(41737), i.e(11945), i.e(3225), i.e(65638), i.e(52549), i.e(81465), i.e(91951), i.e(90497), i.e(71046), i.e(94704), i.e(85974)]).then(i.bind(i, 857533)).then(t => t.showSignModal(e))
                        },
                        showExchangeAgreementDialog: () => {},
                        trackMarketDataStatus: K.trackMarketDataStatus,
                        trackMarketDataSolution: q.trackMarketDataSolution
                    }
                };
            var dn;
            const hn = !0 === Ds.logo ? .whitelabel || (0, a.isFeatureEnabled)("disable_widget_kagi_renko_paywall") ? null : new class {
                    refuseChartStyle(e, t) {
                        if (!e.hasModel()) return !1;
                        const i = (0, A.getResolutionByChartStyle)(t, e.resolutionWV().value(), e.model().model().defaultResolutions());
                        return this._refuse([t], i)
                    }
                    refuseResolution(e, t) {
                        const i = e.filter(F).map(e => {
                            const i = V(e);
                            return (0, L.isRangeStyle)(i) && !I.Interval.isRange(t) ? (0, D.getLastUsedStyle)() : i
                        });
                        return this._refuse(i, t)
                    }
                    refuseDateRange(e, t) {
                        return this._refuse(e.filter(F).map(V), t)
                    }
                    refuseChange(e, t) {
                        const {
                            chartStyle: i,
                            resolution: s
                        } = t;
                        return void 0 !== i && void 0 !== s ? this._refuse([i], s) : void 0 !== i ? this.refuseChartStyle(e, i) : void 0 !== s && this.refuseResolution([e], s)
                    }
                    isOpeningRefused(e, t) {
                        return k(e, t) && !(0, E.enabled)(R.ProductFeatures.KAGI_RENKO)
                    }
                    showPaywall() {
                        (0, x.trackGoProFeature)("kagiRenko"), this._showReferralDialog({
                            feature: "kagiRenko"
                        })
                    }
                    _refuse(e, t) {
                        return !(!e.some(e => k(e, t)) || (0, E.enabled)(R.ProductFeatures.KAGI_RENKO)) && (this.showPaywall(), !0)
                    }
                    constructor(e) {
                        this._showReferralDialog = e
                    }
                }(cn.dialogs.showGoToTradingViewReferralDialog),
                pn = !0 === hn ? .isOpeningRefused(on, rn);
            pn && (rn = "D", Ws = void 0, Ms.range = void 0);
            const mn = window.chartWidgetCollection = new C.ChartWidgetCollection({
                resizerBridge: tn,
                padding: 5,
                edge: Number(Ms.padding) || 0,
                publishedChartsEnabled: !1,
                saveChartEnabled: !1,
                externalServices: cn,
                changeGuard: hn ? ? void 0,
                widgetOptions: {
                    onWidget: !0,
                    useUserChartPreferences: !Pn(Ms.doNotStoreSettings, !1),
                    propertyPagesEnabled: !1,
                    chartEventsEnabled: !1,
                    newsNotificationsEnabled: !1,
                    esdEnabled: (0, w.isFeaturesetEnabled)("esdonwidget"),
                    sourceStatusesWidget: {
                        errorSolution: !1
                    },
                    marketStatusWidgetEnabled: !0,
                    chartWarningWidget: {
                        subscriptionFullInfo: !1
                    },
                    widgetCustomer: Bs,
                    customerReadableName: Ns,
                    hideIdeas: !0,
                    controlBarEnabled: !0,
                    addVolume: !Pn(Ms.hide_volume),
                    muteSessionErrors: !(0, w.isFeaturesetEnabled)("referral_program_for_widget_owners"),
                    defSymbol: js,
                    defInterval: rn,
                    defStyle: on,
                    defSessionId: Os,
                    timezone: Ms.timezone || Ds.def_timezone,
                    defTimeframe: Ws,
                    isDrawingToolbarVisible: dt.isDrawingToolbarVisible,
                    watermarkEnabled: !0,
                    paneContextMenuEnabled: !1,
                    compareSymbols: zs,
                    timeScaleWidget: {
                        contextMenuEnabled: !1,
                        timezoneMenuEnabled: !1
                    },
                    timeScale: {
                        preserveBarSpacing: !0,
                        lockVisibleTimeRangeOnResize: !1
                    },
                    legendWidgetEnabled: !Pn(Ms.hide_legend),
                    legendWidget: {
                        contextMenu: {
                            settings: !1,
                            fundamentals: !1,
                            showOpenMarketStatus: !0
                        }
                    },
                    goToDateEnabled: !1,
                    handleScroll: {
                        vertTouchDrag: Pn(Ms.verttouchdrag),
                        horzTouchDrag: Pn(Ms.horztouchdrag, !0)
                    },
                    handleScale: {
                        mouseWheel: "investopedia" !== Bs && "eurex" !== Bs
                    },
                    currencyConversionEnabled: !0,
                    unitConversionEnabled: !0,
                    metricConversionEnabled: !0
                },
                seriesControlBarEnabled: !!$s,
                loadBottomToolbarRenderer: () => Promise.all([i.e(89876), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(96927), i.e(58712), i.e(98615), i.e(27121), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(79229), i.e(64849), i.e(31599), i.e(4871), i.e(72721), i.e(55125), i.e(50983), i.e(73849), i.e(43938), i.e(91951), i.e(55381)]).then(i.bind(i, 653155)).then(e => e.BottomToolbarRenderer),
                seriesControlBar: {
                    timeFramesWidgetEnabled: !0,
                    timeFramesWidget: {
                        goToDateEnabled: !1,
                        availableTimeFrames: mt.availableTimeFrames
                    },
                    timeWidgetEnabled: !0,
                    timeWidget: {
                        timezoneMenuEnabled: !1
                    },
                    adjustForDividendsButtonEnabled: !0,
                    sessionIdButtonEnabled: Boolean(Os),
                    backAdjustmentButtonEnabled: !1,
                    settlementAsCloseButtonEnabled: !1,
                    percentageScaleButtonEnabled: !1,
                    logScaleButtonEnabled: !1,
                    autoScaleButtonEnabled: !1,
                    layoutFullscreenButtonEnabled: !0,
                    mobileChangeLayoutEnabled: !1
                },
                mobileForceChartMaximizeEnabled: !1
            });
            (0, j.registerService)(G.CHART_PROPERTIES_DIALOGS, new class {
                showConfirmInputsDialog(e, t, i, s, n, r, o) {
                    return this._customIntervals().then(a => Oe(e, t, i, s, n, r, this._symbolSearch, a, o))
                }
                showEditObjectDialog(e, t, s, n, r, o) {
                    return this._customIntervals().then(a => function(e, t, s, n, r, o, a, l) {
                        return Promise.all([i.e(83545), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(54629), i.e(63082), i.e(62573), i.e(56249), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(30055), i.e(77271), i.e(79443), i.e(53754), i.e(97911), i.e(67961), i.e(62598), i.e(45981), i.e(27611), i.e(25903), i.e(78325), i.e(65842), i.e(44096), i.e(94079), i.e(74693), i.e(41737), i.e(47361), i.e(3225), i.e(71026), i.e(88804), i.e(33291), i.e(65063), i.e(36079), i.e(10442), i.e(96149), i.e(67345), i.e(56917), i.e(72834), i.e(43679), i.e(96454), i.e(98301), i.e(28792), i.e(91951), i.e(71126), i.e(18512), i.e(66747), i.e(3469), i.e(64751), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(13496), i.e(97051), i.e(25447), i.e(87834), i.e(35522), i.e(25237)]).then(i.bind(i, 623563)).then(i => {
                            Be ? .hide();
                            const u = i.EditObjectDialogRenderer;
                            return Be = new u(e, t, s, n, o, a, l), Be.show(r), Be
                        })
                    }(e, t, this._saveLoadBackend, s, n, r, o, {
                        symbolSearch: this._symbolSearch,
                        getCustomIntervals: a,
                        studySettingsPage: this._studySettingsPage
                    }))
                }
                showSourcePropertiesEditor(e) {
                    return this._customIntervals().then(t => function(e, t, s, n) {
                        return Promise.all([i.e(44998), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(54629), i.e(63082), i.e(62573), i.e(56249), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(30055), i.e(77271), i.e(79443), i.e(53754), i.e(97911), i.e(67961), i.e(62598), i.e(45981), i.e(27611), i.e(25903), i.e(78325), i.e(65842), i.e(44096), i.e(94079), i.e(41737), i.e(47361), i.e(3225), i.e(71026), i.e(88804), i.e(33291), i.e(36079), i.e(10442), i.e(96149), i.e(67345), i.e(56917), i.e(72834), i.e(43679), i.e(96454), i.e(98301), i.e(64504), i.e(91951), i.e(71126), i.e(18512), i.e(66747), i.e(3469), i.e(36751), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(13496), i.e(97051), i.e(25447), i.e(87834), i.e(35522), i.e(12060)]).then(i.bind(i, 125524)).then(i => {
                            We ? .hide();
                            const r = i.SourcePropertiesEditorRenderer;
                            return We = new r(e, t, s, n), We.show({
                                shouldReturnFocus: e.shouldReturnFocus
                            }), We
                        })
                    }(e, this._saveLoadBackend, this._symbolSearch, t))
                }
                showSourcesPropertiesEditor(e) {
                    return this._customIntervals().then(t => async function(e, t, s, n) {
                        const {
                            SourcesPropertiesEditorRenderer: r
                        } = await Promise.all([i.e(44998), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(96927), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(54629), i.e(63082), i.e(62573), i.e(56249), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(30055), i.e(77271), i.e(79443), i.e(53754), i.e(97911), i.e(67961), i.e(62598), i.e(45981), i.e(27611), i.e(25903), i.e(78325), i.e(65842), i.e(44096), i.e(94079), i.e(41737), i.e(47361), i.e(3225), i.e(71026), i.e(88804), i.e(33291), i.e(36079), i.e(10442), i.e(96149), i.e(67345), i.e(56917), i.e(72834), i.e(43679), i.e(96454), i.e(98301), i.e(64504), i.e(91951), i.e(71126), i.e(18512), i.e(66747), i.e(3469), i.e(36751), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(19962), i.e(5241), i.e(13496), i.e(97051), i.e(25447), i.e(87834), i.e(35522), i.e(12060)]).then(i.bind(i, 630854)), o = new r(e, t, s, n);
                        return null !== $e && ($e.hide(), $e = o), o.show(), o
                    }(e, this._saveLoadBackend, this._symbolSearch, t))
                }
                async selectInputValuesOnChart(e, t, s, n, r) {
                    return (await Promise.all([i.e(26981), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(71421), i.e(99815), i.e(33207), i.e(57817), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(63082), i.e(62573), i.e(85125), i.e(96066), i.e(61068), i.e(54562), i.e(99543), i.e(77271), i.e(79443), i.e(62598), i.e(27611), i.e(44096), i.e(41737), i.e(88804), i.e(33291), i.e(36079), i.e(10442), i.e(96149), i.e(56917), i.e(15456), i.e(91951), i.e(23826), i.e(94052), i.e(97051), i.e(25447), i.e(3039)]).then(i.bind(i, 178589))).selectInputValuesOnChart(e, t, s, n, r)
                }
                createGeneralChartPropertiesRenderer(e, t) {
                    return new Ne(e, t, this._symbolSearch, () => this._customIntervals())
                }
                _customIntervals() {
                    return this._loadCustomIntervals ? .().catch(() => {}) ? ? Promise.resolve(void 0)
                }
                constructor(e) {
                    this._symbolSearch = e.symbolSearch, this._loadCustomIntervals = e.loadCustomIntervals, this._saveLoadBackend = e.saveLoadBackend, this._studySettingsPage = e.studySettingsPage
                }
            }({
                symbolSearch: {
                    show: e => {
                        ne(xs, e)
                    }
                },
                loadCustomIntervals: () => i.e(6657).then(i.bind(i, 205060)).then(e => () => e.customIntervalsServiceInstance.get()),
                saveLoadBackend: Ts.lazySiteSaveLoadServices.backend
            })), (0, j.registerService)(ve.THEMES_PROVIDER_SERVICE, Pe), (0, j.registerService)(we.CHART_THEME_SWITCH_SERVICE, function(e) {
                return {
                    switchToAnotherStdTheme: () => function(e) {
                        const t = (0, xe.getCurrentTheme)().name === Ie.StdTheme.Dark ? Ie.StdTheme.Light : Ie.StdTheme.Dark,
                            s = e.chartModels().value().every(e => null !== e.model().getThemeNameIfStdTheme()),
                            n = () => (0, Ee.loadTheme)(e, {
                                themeName: t,
                                standardTheme: !0
                            }).then(() => {
                                e.readOnly() || (0, j.serviceOrNull)(Te.CHART_SAVER_SERVICE) ? .saveChartSilently()
                            });
                        if (s) return n();
                        const r = T.t(null, {
                            replace: {
                                name: (0, Ce.capitalizeFirstLetter)(t)
                            }
                        }, i(38659));
                        return new Promise(e => {
                            (0, Le.showConfirm)({
                                text: r,
                                onConfirm: ({
                                    dialogClose: t
                                }) => {
                                    n().then(e), t()
                                },
                                onCancel: ({
                                    dialogClose: i
                                }) => {
                                    (0, Re.setTheme)(t), (0, xe.syncTheme)(), i(), e()
                                }
                            })
                        })
                    }(e),
                    applyCustomTheme: t => (0, Ee.loadTheme)(e, {
                        themeName: t,
                        standardTheme: !1
                    }).then(() => {
                        e.readOnly() || (0, j.serviceOrNull)(Te.CHART_SAVER_SERVICE) ? .saveChartSilently(), (0, J.trackEvent)("GUI", "Switch to custom theme")
                    }),
                    showRemoveThemeDialog: (e, t, i) => new Promise(s => {
                        (0, Ae.showRemoveThemeDialogAsync)(e, e => {
                            t ? .(e), s()
                        }, s, s, i)
                    })
                }
            }(mn));
            let yn = !1;
            mn.onAboutToBeDestroyed.subscribe(null, () => {
                yn = !0
            }, !0), Ms.studies_overrides && mn.applyStudiesOverrides(JSON.parse(Ms.studies_overrides)), Promise.all([i.e(89618), i.e(4980), i.e(72264)]).then(i.bind(i, 26049)).then(e => {
                e.addBrandingSource(mn, {
                    referralUrl: ni.referenceToTradingView,
                    getSheriffActions: async () => {
                        const {
                            getWidgetSheriffActions: e
                        } = await i.e(59210).then(i.bind(i, 976176));
                        return e()
                    },
                    trackLinkClick: (e, t) => {
                        i.e(59210).then(i.bind(i, 583934)).then(({
                            sendWidgetTrackData: i
                        }) => i(e, t))
                    }
                }, null)
            });
            const _n = mn.activeChartWidget.value();
            if (window.chartWidget = _n, !mn.readOnly()) {
                const e = new ct(mn);
                window.studyMarket = new rt(e, () => (0, c.studyMetaInfoRepository)().findAllJavaStudies(), {
                    onWidget: !0
                })
            }
            let gn;
            if (o.linking.bindToWidgetCollection(mn), yt(ft.WidgetLoad, Ms.frameElementId || null, void 0), Ms.theme) {
                const e = Ms.theme.toLowerCase();
                if (xe.themes[e]) {
                    (0, Re.setTheme)(e);
                    const t = (0, ht.getStdTheme)(e);
                    t && t.content && (gn = t.content, Ms.style && (gn.mainSourceProperties.style = parseInt(Ms.style)), (0, P.applyDefaultsOverrides)(gn, {
                        mainSeriesProperties: "mainSourceProperties"
                    }, !0))
                }
            }
            let fn = !1,
                Sn = !1;
            _n.withModel(null, function() {
                const e = _n.model().mainSeries();
                pn && hn ? .showPaywall(), _n.applyOverrides({
                    "mainSeriesProperties.showCountdown": !1
                }), gn && _n.model().model().restoreTheme(gn, !1), Ms.backgroundColor && _n.applyOverrides((0, Zt.backgroundOverrides)(Ms.backgroundColor)), Ms.gridColor && _n.applyOverrides((0, Zt.gridOverrides)(Ms.gridColor));
                const t = (0,
                    Zt.addCompareSymbols)(_n, Ms.compareSymbols);
                ks ? .setCreated("compareSymbols", t), e.dataEvents().symbolResolved().subscribe(e, () => {
                    const e = (0, Zt.insertStudies)(window.chartWidget, Ms.studies, (0, Zt.studyCountLimit)(Bs));
                    ks ? .setCreated("studies", e)
                }, !0);
                const i = {
                    collection: mn,
                    widget: _n,
                    kagiRenkoPaywall: hn,
                    reloadTheme: e => (0, Ee.loadTheme)(mn, {
                        themeName: e,
                        standardTheme: !0,
                        noUndo: !0,
                        syncState: !1
                    }),
                    fontFamily: ii.CHART_FONT_FAMILY_WV
                };
                ks ? .attach(i), Fs ? .attach(i), e.dataEvents().completed().subscribe(this, () => {
                    gn && wn(), Tt && !fn && (Tt(mn, !0), fn = !0), Ct && !Sn && (Ct(mn.getContainer(), {
                        seriesControlBarEnabled: !!$s
                    }), Sn = !0)
                }), e.dataEvents().symbolError().subscribe(null, () => {
                    yt(ft.NoData, Ms.frameElementId || null, void 0)
                })
            });
            const bn = function(e) {
                let t = null;
                return () => (t ? ? = Promise.all([i.e(14622), i.e(25157)]).then(i.bind(i, 413627)).then(t => t.createChartToolbarHosts(e)), t)
            }(mn);
            en && (async () => {
                const [e, t, {
                    DrawingToolbar: n
                }, {
                    LineToolPropertiesWidget: r
                }, {
                    ActionsTable: o
                }, {
                    LockOptions: a
                }, {
                    activeChartCommands: l,
                    objectsTreeOpener: u,
                    chartFloatingTooltipEnabled: c,
                    drawingToolsState: d
                }] = await Promise.all([Promise.all([i.e(14599), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(15136), i.e(49883), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(54629), i.e(56249), i.e(61068), i.e(30055), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(78325), i.e(64849), i.e(31599), i.e(4871), i.e(94079), i.e(31533), i.e(74693), i.e(72721), i.e(72141), i.e(55125), i.e(65063), i.e(21109), i.e(55031), i.e(10442), i.e(40215), i.e(67836), i.e(72388), i.e(73537), i.e(26055), i.e(30488), i.e(36539), i.e(85753), i.e(91951), i.e(71126), i.e(18512), i.e(907), i.e(19962), i.e(81895), i.e(77962), i.e(49766), i.e(28103), i.e(1617), i.e(42934)]).then(i.t.bind(i, 779474, 19)), Promise.all([i.e(14599), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(15136), i.e(49883), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(54629), i.e(56249), i.e(61068), i.e(30055), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(78325), i.e(64849), i.e(31599), i.e(4871), i.e(94079), i.e(31533), i.e(74693), i.e(72721), i.e(72141), i.e(55125), i.e(65063), i.e(21109), i.e(55031), i.e(10442), i.e(40215), i.e(67836), i.e(72388), i.e(73537), i.e(26055), i.e(30488), i.e(36539), i.e(85753), i.e(91951), i.e(71126), i.e(18512), i.e(907), i.e(19962), i.e(81895), i.e(77962), i.e(49766), i.e(28103), i.e(1617), i.e(42934)]).then(i.t.bind(i, 214041, 19)), Promise.all([i.e(14599), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(15136), i.e(49883), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(54629), i.e(56249), i.e(61068), i.e(30055), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(78325), i.e(64849), i.e(31599), i.e(4871), i.e(94079), i.e(31533), i.e(74693), i.e(72721), i.e(72141), i.e(55125), i.e(65063), i.e(21109), i.e(55031), i.e(10442), i.e(40215), i.e(67836), i.e(72388), i.e(73537), i.e(26055), i.e(30488), i.e(36539), i.e(85753), i.e(91951), i.e(71126), i.e(18512), i.e(907), i.e(19962), i.e(81895), i.e(77962), i.e(49766), i.e(28103), i.e(1617), i.e(42934)]).then(i.bind(i, 534643)), Promise.all([i.e(14599), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(15136), i.e(49883), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(54629), i.e(56249), i.e(61068), i.e(30055), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(78325), i.e(64849), i.e(31599), i.e(4871), i.e(94079), i.e(31533), i.e(74693), i.e(72721), i.e(72141), i.e(55125), i.e(65063), i.e(21109), i.e(55031), i.e(10442), i.e(40215), i.e(67836), i.e(72388), i.e(73537), i.e(26055), i.e(30488), i.e(36539), i.e(85753), i.e(91951), i.e(71126), i.e(18512), i.e(907), i.e(19962), i.e(81895), i.e(77962), i.e(49766), i.e(28103), i.e(1617), i.e(42934)]).then(i.bind(i, 434959)), Promise.all([i.e(14599), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(15136), i.e(49883), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(54629), i.e(56249), i.e(61068), i.e(30055), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(78325), i.e(64849), i.e(31599), i.e(4871), i.e(94079), i.e(31533), i.e(74693), i.e(72721), i.e(72141), i.e(55125), i.e(65063), i.e(21109), i.e(55031), i.e(10442), i.e(40215), i.e(67836), i.e(72388), i.e(73537), i.e(26055), i.e(30488), i.e(36539), i.e(85753), i.e(91951), i.e(71126), i.e(18512), i.e(907), i.e(19962), i.e(81895), i.e(77962), i.e(49766), i.e(28103), i.e(1617), i.e(42934)]).then(i.bind(i, 465053)), Promise.all([i.e(14599), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(26775), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(56259), i.e(15136), i.e(49883), i.e(58712), i.e(98615), i.e(27121), i.e(22371), i.e(45629), i.e(54629), i.e(56249), i.e(61068), i.e(30055), i.e(44765), i.e(24111), i.e(24663), i.e(97911), i.e(45981), i.e(79229), i.e(25903), i.e(25607), i.e(78325), i.e(64849), i.e(31599), i.e(4871), i.e(94079), i.e(31533), i.e(74693), i.e(72721), i.e(72141), i.e(55125), i.e(65063), i.e(21109), i.e(55031), i.e(10442), i.e(40215), i.e(67836), i.e(72388), i.e(73537), i.e(26055), i.e(30488), i.e(36539), i.e(85753), i.e(91951), i.e(71126), i.e(18512), i.e(907), i.e(19962), i.e(81895), i.e(77962), i.e(49766), i.e(28103), i.e(1617), i.e(42934)]).then(i.bind(i, 756050)), bn()]);
                if (yn) return;
                const h = new a(Es);
                t.render((0, s.jsx)(n, {
                    chartWidgetCollection: mn,
                    activeChartCommands: l,
                    objectsTreeOpener: u,
                    chartFloatingTooltipEnabled: c,
                    drawingToolsState: d,
                    hideOptions: As,
                    lockOptions: h,
                    resizerBridge: en,
                    screenshotButton: "cme" === Bs,
                    pageLayout: nn
                }), en.container.value()), window.lineToolPropertiesToolbar = new r(mn, cn, d, {
                    showMenu: _.ContextMenuManager.showMenu,
                    ActionsTable: o
                })
            })();
            const vn = {
                loadChartDataExportDialog: () => H().then(e => t => {
                    e.showChartExportDialogOrNotification(mn, t)
                })
            };

            function wn() {
                document.querySelectorAll(".loading-indicator").forEach(e => {
                    e instanceof HTMLElement && (e.style.display = "none")
                })
            }

            function Pn(e, t = !1) {
                return !1 === e || !0 === e ? e : "1" === e || 1 === e || "true" === e || "0" !== e && 0 !== e && "false" !== e && t
            }
            Js && (async () => {
                    const [e, t, n, {
                        HeaderToolbar: r
                    }, {
                        FavoriteChartStylesService: o
                    }, {
                        FavoriteIntervalsService: a
                    }, {
                        activeChartCommands: u,
                        chartSettingsDialogOpener: d,
                        drawingToolsState: h
                    }] = await Promise.all([St(Bs), Promise.all([i.e(55636), i.e(96927), i.e(50983), i.e(36539), i.e(94316), i.e(91951), i.e(43926)]).then(i.t.bind(i, 779474, 19)), Promise.all([i.e(55636), i.e(96927), i.e(50983), i.e(36539), i.e(94316), i.e(91951), i.e(43926)]).then(i.t.bind(i, 214041, 19)), Promise.all([i.e(55636), i.e(96927), i.e(50983), i.e(36539), i.e(94316), i.e(91951), i.e(43926)]).then(i.bind(i, 682168)), Promise.all([i.e(55636), i.e(96927), i.e(50983), i.e(36539), i.e(94316), i.e(91951), i.e(43926)]).then(i.bind(i, 870574)), Promise.all([i.e(55636), i.e(96927), i.e(50983), i.e(36539), i.e(94316), i.e(91951), i.e(43926)]).then(i.bind(i, 31103)), bn()]), p = await e.getToolSet(), m = pt.mobiletouch ? [Qt.DisplayMode.Full] : void 0;
                    n.render((0, s.jsx)(r, {
                        tools: p,
                        chartApiInstance: (0, O.getChartApi)(),
                        availableTimeFrames: mt.availableTimeFrames,
                        chartWidgetCollection: mn,
                        chartLayoutHost: (0, z.createChartLayoutHost)(mn),
                        ungatedToolActivation: h,
                        favoriteChartStylesService: new o(tt.TVXWindowEvents, l, Je()),
                        favoriteIntervalsService: new a(tt.TVXWindowEvents, l, et(), Qe.isResolutionMultiplierValid),
                        ideas: !1,
                        resizerBridge: Js,
                        popupButton: Pn(Ms.show_popup_button),
                        studyMarket: window.studyMarket,
                        javaStudiesProvider: () => (0, c.studyMetaInfoRepository)().findAllJavaStudies(),
                        windowMessageService: ks ? ks.windowMessageService(Ks) : Ks,
                        isFundamental: !1,
                        allowedModes: m,
                        supportDialogOpener: ns.openSupport,
                        chartHintsServices: Yt.chartHintsServices,
                        chartDataExportDialogOpener: vn,
                        activeChartCommands: u,
                        chartSettingsDialogOpener: d,
                        symbolSearchUI: xs,
                        telegramShareDataProvider: be(mn)
                    }), Js.container.value())
                })(), sn && (async () => {
                    const [{
                        WidgetBar: e
                    }, {
                        configuration: t
                    }, {
                        initWatchlistsDialogAction: s
                    }] = await Promise.all([Promise.all([i.e(5228), i.e(91335), i.e(20127), i.e(96927), i.e(79229), i.e(23687), i.e(21109), i.e(50983), i.e(26055), i.e(64010), i.e(91951), i.e(21796), i.e(65264), i.e(56382)]).then(i.bind(i, 335207)), Promise.all([i.e(5228), i.e(91335), i.e(20127), i.e(96927), i.e(79229), i.e(23687), i.e(21109), i.e(50983), i.e(26055), i.e(64010), i.e(91951), i.e(21796), i.e(65264), i.e(56382)]).then(i.bind(i, 83701)), Promise.all([i.e(5228), i.e(91335), i.e(20127), i.e(96927), i.e(79229), i.e(23687), i.e(21109), i.e(50983), i.e(26055), i.e(64010), i.e(91951), i.e(21796), i.e(65264), i.e(56382)]).then(i.bind(i, 358705))]);
                    Qs.forEach(e => {
                        e.widgets = e.widgets ? .filter(e => !(void 0 !== e.isEnabled && !e.isEnabled))
                    });
                    window.widgetbar = new e({
                        resizerBridge: sn,
                        affectsLayout: () => Zs.affectsLayout("right"),
                        initHotkeyActions: s,
                        readonly: !0,
                        state: {
                            width: Gs,
                            pages: Qs
                        },
                        showCloseButton: !0,
                        configuration: () => t({
                            chartApiInstance: (0, O.getChartApi)(),
                            symbolSearchDialogOpener: Is,
                            loadDetailsUserState: ln
                        }),
                        models: () => [],
                        fixedBodyStateChanged: Ge.fixedBodyStateChanged
                    })
                })(), _n.onDisconnected().subscribe(null, e => {
                    var t;
                    wn(), e && (ks ? .disconnected(), t = () => {
                        (0, O.getChartApi)().disconnect(), setTimeout(() => {
                            (0, O.getChartApiSite)().resumeConnection(), _n.reconnect()
                        }, 500)
                    }, it().then(e => e.showCriticalErrorMessage(t)))
                }), _n.onReconnectBailout().subscribe(null, () => {
                    var e;
                    ks ? .disconnected(), e = () => {
                        setTimeout(() => {
                            (0, O.getChartApiSite)().resumeConnection()
                        }, 0)
                    }, it().then(t => t.showDisconnectedMessage(e))
                }),
                function(e = {}) {
                    const {
                        onStopped: t
                    } = e, s = (0, O.getChartApiSite)();
                    let n = null;
                    s.enableProtocolErrorBailout(), U(s, {
                        onStopped: t
                    }), s.protocolErrorBailout().subscribe(e => {
                        if (!e) return n ? .then(e => e()), void(n = null);
                        null === n && (t ? .(), n = Promise.all([i.e(80925), i.e(12850)]).then(i.bind(i, 33753)).then(({
                            showProtocolErrorBailoutDialog: e
                        }) => e({
                            onReconnect: () => s.resumeConnection(),
                            onClose: () => {
                                n = null
                            }
                        })))
                    })
                }({
                    onStopped: () => ks ? .disconnected()
                }), document.querySelectorAll(".tv-content").forEach(e => {
                    e.addEventListener("contextmenu", e => {
                        e.target instanceof Element && e.target.matches("input, textarea") || e.preventDefault()
                    })
                }), Ms.whotrades && (0, w.setEnabled)("whotrades_auth_only", !0), document.querySelectorAll(".loading-indicator").forEach(e => {
                    e.remove()
                }), (() => {
                    let e;
                    const t = t => {
                        void 0 !== e && (0, Ye.getQuoteSessionInstance)("simple").unsubscribe("widgetQuoteListener", e), e = t, (0, Ye.getQuoteSessionInstance)("simple").subscribe("widgetQuoteListener", t, e => {
                            const t = e.values,
                                i = ["change", "change_percent", "last_price", "original_name", "short_name", "exchange", "description", "volume"],
                                s = {};
                            for (let e = 0; e < i.length; e++) {
                                const n = i[e];
                                if (!t.hasOwnProperty(n)) return;
                                s[n] = t[n]
                            }
                            s.volume = 1e100 === t.volume ? void 0 : t.volume, Ks.post(parent, "quoteUpdate", s)
                        })
                    };
                    _n.withModel(null, () => {
                        const e = _n.model().mainSeries();
                        e.properties().childs().symbol.subscribe(e, e => {
                            t(e.value()), "telegram" === Bs && Ks.post(parent, "symbolChanged", e.value())
                        })
                    }), Ks.on("quoteSubscribe", () => {
                        const e = _n.model().mainSeries().properties().childs().symbol.value();
                        t(e)
                    }), Ks.on("imageCanvas", (e, t) => {
                        mn.clientSnapshot().then(e => {
                            try {
                                t({
                                    dataUrl: e.toDataURL("image/png"),
                                    width: e.width,
                                    height: e.height
                                })
                            } catch {
                                t()
                            }
                        }).catch(() => {
                            t()
                        })
                    }), Ks.on("symbolInfo", (e, t) => {
                        const i = (0, u.ensureNotNull)(_n.model().mainSeries().symbolInfo()),
                            s = _n.model().mainSeries().properties().childs().interval.value();
                        t({
                            name: i.name,
                            exchange: i.exchange,
                            description: i.description,
                            type: i.type,
                            interval: s
                        })
                    }), Ks.on("widgetReady", (e, t) => {
                        _n.withModel(null, () => {
                            let e;
                            _n.model().mainSeries().symbolInfo() ? t() : (e = () => {
                                t(), _n.model().mainSeries().dataEvents().symbolResolved().unsubscribe(null, e)
                            }, _n.model().mainSeries().dataEvents().symbolResolved().subscribe(null, e))
                        })
                    }), _t(gt.SetSymbol, e => {
                        e && e.symbol && mn.setSymbol(e.symbol)
                    }), _t(gt.SetInterval, e => {
                        e && e.interval && mn.setResolution(e.interval)
                    })
                })(), window.applyStudiesOverrides = e => {
                    e && window.chartWidgetCollection.applyStudiesOverrides(e)
                }
        },
        663892(e, t, i) {
            "use strict";
            i.d(t, {
                addCompareSymbols: () => u,
                applyVolumeColors: () => y,
                backgroundOverrides: () => d,
                gridOverrides: () => h,
                insertStudies: () => c,
                removeStudies: () => p,
                studyCountLimit: () => l,
                volumeStudies: () => m
            });
            var s = i(654399),
                n = i(752294),
                r = i(906810),
                o = i(120263),
                a = i(665217);

            function l(e) {
                return e ? 20 : 5
            }

            function u(e, t) {
                if (!t) return Promise.resolve([]);
                const i = [];
                try {
                    const s = "string" == typeof t ? JSON.parse(decodeURIComponent(t)) : t;
                    if (!Array.isArray(s) || 0 === s.length) return Promise.resolve([]);
                    const n = e.model().model().mainSeries();
                    for (let t = 0; t < s.length; t++) {
                        const o = s[t];
                        if (o.symbol && o.position && r.CompareOption[o.position]) switch (o.position) {
                            case "SameScale":
                                i.push(e.addCompareAsOverlay(o.symbol, !1, n.isYield()));
                                break;
                            case "NewPriceScale":
                                i.push(e.addOverlayStudy(o.symbol, !0));
                                break;
                            case "NewPane":
                                i.push(e.addOverlayStudy(o.symbol, !1))
                        }
                    }
                } catch (e) {}
                return g(i)
            }

            function c(e, t, i) {
                if (!t) return Promise.resolve([]);
                const s = e.model().model(),
                    n = [];
                try {
                    const e = JSON.parse("string" == typeof t ? t : JSON.stringify(t));
                    e.slice(0, i).forEach(e => {
                        const t = s.createStudyInserter(_(e.id));
                        t.setForceOverlay(e.overlay), n.push(t.insert(() => Promise.resolve({
                            inputs: e.inputs,
                            parentSources: []
                        })))
                    })
                } catch (e) {
                    ((Array.isArray(t) ? t : t.split(/\x1f/)) || []).slice(0, i).forEach(e => {
                        n.push(s.createStudyInserter(_(e)).insert())
                    })
                }
                return g(n)
            }

            function d(e) {
                return {
                    "paneProperties.background": e,
                    "paneProperties.backgroundType": o.ColorType.Solid
                }
            }

            function h(e) {
                return {
                    "paneProperties.vertGridProperties.color": e,
                    "paneProperties.horzGridProperties.color": e
                }
            }

            function p(e, t) {
                const i = e.model().model(),
                    s = new Set(i.dataSources());
                for (const e of t) s.has(e) && i.removeSource(e)
            }

            function m(e) {
                return e.model().model().dataSources().filter(e => (0, s.isStudy)(e) && "Volume@tv-basicstudies" === e.metaInfo().id)
            }

            function y(e, t) {
                const i = e.metaInfo().defaults.palettes ? .volumePalette ? .colors,
                    s = t.growing ? ? i ? .[0] ? .color,
                    r = t.falling ? ? i ? .[1] ? .color,
                    o = {};
                void 0 !== s && (o["palettes.volumePalette.colors.0.color"] = s), void 0 !== r && (o["palettes.volumePalette.colors.1.color"] = r), (0, n.applyOverridesToStudy)(e, o)
            }

            function _(e) {
                return (0, a.isPineIdString)(e) ? {
                    type: "pine",
                    pineId: e
                } : {
                    type: "java",
                    studyId: e
                }
            }

            function g(e) {
                return Promise.all(e.map(e => e.catch(() => null))).then(e => e.filter(e => null !== e))
            }
        },
        743337(e, t, i) {
            "use strict";
            i.d(t, {
                validateTimeFrame: () => a
            });
            var s = i(747083),
                n = i(722623),
                r = i(747427);
            const o = [...(0, s.availableTimeFrames)(null, r.Status.Ready)];

            function a(e) {
                return o.find(t => t.value.value === e)
            }
            o.splice(7, 0, n.timeFrames["24m"])
        },
        167079(e, t, i) {
            "use strict";
            async function s() {
                const {
                    detailsScannerClient: e
                } = await Promise.all([i.e(60072), i.e(22950)]).then(i.bind(i, 884887));
                return e
            }
            async function n(e) {
                const [t, n, {
                    DetailsSeasonals: r
                }] = await Promise.all([s(), e(), Promise.all([i.e(52377), i.e(70342), i.e(4836), i.e(48868), i.e(15128), i.e(59007), i.e(91951), i.e(78312), i.e(67963)]).then(i.bind(i, 651825))]);
                return {
                    scannerClient: t,
                    details: {
                        userState: n,
                        SeasonalsWidget: r
                    },
                    notes: null
                }
            }
            i.d(t, {
                loadDetailsDeps: () => n
            })
        },
        252451(e, t, i) {
            "use strict";
            i.d(t, {
                getChartApi: () => l,
                getChartApiLocalOrNull: () => d,
                getChartApiOrNull: () => u,
                getChartApiSite: () => c,
                setChartApi: () => a
            });
            var s = i(48580),
                n = i(675041);
            const r = (0, s.getLogger)("ChartApi");
            let o = null;

            function a(e, t) {
                null !== o && o.kind !== e && r.logWarn(`Chart API is already installed as "${o.kind}", replacing with "${e}"`), o = {
                    kind: e,
                    instance: t
                }
            }

            function l() {
                if (null === o) throw new Error("Chart API is not installed on this page. Use getChartApiOrNull() if the backend is optional here.");
                return o.instance
            }

            function u() {
                return null === o ? null : o.instance
            }

            function c() {
                return p("site")
            }

            function d() {
                return h("local")
            }

            function h(e) {
                return null !== o && o.kind === e ? o.instance : null
            }

            function p(e) {
                const t = h(e);
                if (null === t) throw new Error(`Chart API "${e}" is not installed on this page` + (null === o ? "." : `; installed backend is "${o.kind}".`));
                return t
            }
            const m = {
                get: u,
                getSite: c,
                getLocal: d
            };
            n.qaGlobals.provide("chartApi", m)
        },
        216113(e, t, i) {
            "use strict";
            i.d(t, {
                STANDARD_SECONDS_MULTIPLIERS: () => s,
                STANDARD_TICKS_MULTIPLIERS: () => n,
                getStandardSecondsMultipliers: () => r,
                getStandardTicksMultipliers: () => o
            });
            const s = [1, 5, 10, 15, 30, 45],
                n = [1, 10, 100, 1e3];

            function r() {
                return s
            }

            function o() {
                return n
            }
        },
        420022(e, t, i) {
            "use strict";
            i.d(t, {
                CLOSE_FULLSCREEN_DIALOGS_COMMAND: () => n,
                closeFullscreenDialogs: () => r
            });
            var s = i(508956);
            const n = "CLOSE_FULLSCREEN_DIALOGS_COMMAND";

            function r() {
                s.emit(n)
            }
        },
        662033(e, t, i) {
            "use strict";
            i.d(t, {
                getExchanges: () => o,
                getWidgetConfiguredExchanges: () => a,
                getWidgetSymbolSearchConfig: () => l
            });
            var s = i(424319),
                n = i(525634),
                r = i(552173);

            function o() {
                return s.default
            }

            function a(e, t) {
                if (void 0 === t) return e;
                const {
                    allowedExchanges: i
                } = t;
                let s = e;
                if (void 0 !== i && i.length > 0) {
                    const t = new Map;
                    for (const i of e) "" === i.value || i.hideInSymbolSearch || t.set(i.value, i);
                    const n = i.map(e => t.get(e.toUpperCase())).filter(e => void 0 !== e);
                    n.length > 0 && (s = n)
                }
                return s
            }

            function l() {
                if (!(0, n.onWidget)()) return;
                const e = (0, r.getInitDataField)("widgetDefaults");
                if (void 0 === e) return;
                const t = e.symbol_search_default_exchange,
                    i = "string" == typeof t && "" !== t ? t : void 0,
                    s = e.symbol_search_allowed_exchanges,
                    o = Array.isArray(s) ? s.filter(e => "string" == typeof e) : void 0;
                return void 0 !== i || void 0 !== o && 0 !== o.length ? {
                    defaultExchange: i,
                    allowedExchanges: o
                } : void 0
            }
        },
        762304(e, t, i) {
            "use strict";
            i.d(t, {
                disable: () => s.disable,
                enable: () => s.enable,
                isFeaturesetEnabled: () => s.enabled,
                setEnabled: () => s.setEnabled
            });
            var s = i(212254);
            "object" == typeof __initialDisabledFeaturesets && Array.isArray(__initialDisabledFeaturesets) && __initialDisabledFeaturesets.forEach(s.disable), "object" == typeof __initialEnabledFeaturesets && Array.isArray(__initialEnabledFeaturesets) && __initialEnabledFeaturesets.forEach(s.enable)
        },
        350618(e, t, i) {
            "use strict";
            i.d(t, {
                SymbolSubpath: () => s
            });
            var s = function(e) {
                return e.Empty = "", e.TechnicalsPath = "technicals/", e.FinancialsOverviewPath = "financials-overview/", e.TimelinePath = "history-timeline/", e.NewsPath = "news/", e.DocumentsPath = "documents/", e.OptionsPath = "options/", e.ProfilePath = "profile/", e.HoldingsPath = "holdings/", e
            }({})
        },
        53141(e, t, i) {
            "use strict";
            i.d(t, {
                SymbolSubpath: () => n.SymbolSubpath,
                getSymbolPagePath: () => d,
                makeSymbolChartUrl: () => f,
                makeSymbolPageUrl: () => g
            });
            var s = i(227868),
                n = i(350618),
                r = i(170119),
                o = i(339523),
                a = i(31591),
                l = i(608996);
            const u = new Set(["SP:SPX", "CBOE:SPX"]);

            function c(e) {
                const t = { ...e
                };
                if ("spread" === t.type || "expression" === t.type) {
                    const e = t.shortName && h(t.shortName),
                        i = t.proName && h(t.proName);
                    t.type = void 0, t.shortName = e, t.proName = i
                }
                return t
            }

            function d(e, t) {
                const i = c(e);
                return m(y(i, t), p(i))
            }

            function h(e) {
                return (0, a.tokenize)(e).find(e => e.type === a.TokenType.Symbol) ? .value
            }

            function p(e) {
                const t = {
                    shortName: e.shortName,
                    exchange: e.exchange,
                    proName: e.proName,
                    type: e.type,
                    typespecs: e.typespecs,
                    root: e.root
                };
                return t.proName && t.proName.includes(":") && ([t.exchange, t.shortName] = t.proName.split(":")), t
            }

            function m(e, t) {
                const i = encodeURIComponent(t.shortName || ""),
                    s = encodeURIComponent(t.exchange || ""),
                    n = encodeURIComponent(t.proName || ""),
                    r = encodeURIComponent(t.root || "");
                return e.replace("{tvexchange}", s).replace("{tvsymbol}", i).replace("{tvprosymbol}", n).replace("{tvroot}", r)
            }

            function y(e, t = n.SymbolSubpath.Empty) {
                const i = p(e),
                    {
                        type: s,
                        typespecs: r,
                        shortName: o,
                        proName: a,
                        exchange: c,
                        root: d
                    } = i;
                return void 0 === o && void 0 === a ? (console.warn("Params missed"), "/") : a && u.has(a) ? `/symbols/{tvsymbol}/${t}` : s || r ? "commodity" === s && r && r.includes("cfd") ? "/symbols/{tvsymbol}/?exchange={tvexchange}" : !d || !r || "futures" !== s || r.includes("continuous") && o ? .endsWith("1!") || r.includes("exchange-continuous") ? c && ("forex" === s || r && (0, l.hasCryptoTypespec)(r)) ? "/symbols/{tvsymbol}/?exchange={tvexchange}" : c ? `/symbols/{tvexchange}-{tvsymbol}/${t}` : `/symbols/{tvsymbol}/${t}` : `/symbols/{tvexchange}-{tvroot}1!/${t}?contract={tvsymbol}` : c ? `/symbols/{tvexchange}-{tvsymbol}/${t}` : `/symbols/{tvsymbol}/${t}`
            }

            function _(e, t, i = {}, n) {
                const a = (0, s.getEnvValue)("locale_domains"),
                    l = (a ? (0, o.determineBaseUrl)(a, n) : window.location.origin) + m(e, p(c(t)));
                return (0, r.withUtmParametersReplaced)(l, i)
            }

            function g(e, t, i, s) {
                const n = c(e);
                return _(y(n, s), n, t, i)
            }

            function f(e, t) {
                return _("/chart/?symbol={tvprosymbol}", e, t)
            }
        },
        508956(e, t, i) {
            "use strict";
            i.d(t, {
                emit: () => c,
                emitOnce: () => d,
                on: () => l,
                subscribe: () => u,
                unsubscribe: () => a
            });
            var s = i(722938);
            const n = {},
                r = [],
                o = {};

            function a(e, t, i) {
                n[e].unsubscribe(i, t)
            }

            function l(e, t, i) {
                u(e, t, i)
            }

            function u(e, t, i, r) {
                n.hasOwnProperty(e) || (n[e] = new s.Delegate), o[e] ? t.call(i) : n[e].subscribe(i, t, r)
            }

            function c(e, ...t) {
                const i = [e].concat(t);
                r.forEach(e => {
                    e.apply(null, i)
                }), n.hasOwnProperty(e) && n[e].fire.apply(n[e], t)
            }

            function d(e) {
                o[e] && console.warn(`Something went wrong: emitOnce called multiple times with same event (${e})`), o[e] = !0, c.apply(null, arguments)
            }
        },
        897222(e, t, i) {
            "use strict";
            i.d(t, {
                isMobile: () => a,
                isOnMobileAppPage: () => r,
                isPlatformMobile: () => l,
                urlWithMobileAppParams: () => o
            });
            var s = i(166090),
                n = i(756067);

            function r(e, t = !1) {
                const {
                    searchParams: i
                } = new URL(String(location));
                let n = "true" === i.get("mobileapp_new"),
                    r = "true" === i.get("mobileapp");
                if (!t) {
                    const e = s.get("tv_app") || "";
                    n || = ["android", "android_nps"].includes(e), r || = "ios" === e
                }
                return !("new" !== e && "any" !== e || !n) || !("new" === e || !r)
            }

            function o(e, t = !1) {
                if (r("new", t)) {
                    const t = new URL(e, location.href);
                    t.searchParams.set("mobileapp_new", "true"), e = t.toString()
                }
                if (r("old", t)) {
                    const t = new URL(e, location.href);
                    t.searchParams.set("mobileapp", "true"), e = t.toString()
                }
                return e
            }

            function a() {
                const e = window.matchMedia("(min-width: 602px) and (min-height: 445px)").matches;
                return n.isAnyMobile && !e
            }

            function l() {
                return !r("any") && a()
            }
        },
        69810(e, t, i) {
            "use strict";
            i.d(t, {
                activeProSymbolQuotesProvider: () => l
            });
            var s = i(958409),
                n = i(742986),
                r = i(929035),
                o = i(567146),
                a = i(722938);
            const l = (0, s.default)(() => {
                const e = (0, r.getQuoteSessionInstance)("full");
                let t = null;
                const i = new a.Delegate,
                    s = (e, t) => {
                        i.fire(e, t)
                    };
                return n.linking.proSymbol.subscribe(i => {
                    t && e.unsubscribe("ACTIVE_PRO_SYMBOL_QUOTES_PROVIDER", t, s), t = i, i && e.subscribe("ACTIVE_PRO_SYMBOL_QUOTES_PROVIDER", i, s)
                }, {
                    callWithLast: !0
                }), {
                    quotes: () => t ? o.QUOTE_FIELDS_CACHE.get(t) : null,
                    quotesUpdate: () => i,
                    requestedSymbol: () => t
                }
            })
        },
        929035(e, t, i) {
            "use strict";
            i.d(t, {
                getQuoteSessionInstance: () => u
            });
            var s = i(840107),
                n = i(489823),
                r = i(102352),
                o = i(48580),
                a = i(252451);
            (0, o.getLogger)("QuoteSessionManager");
            const l = {};

            function u(e = "full") {
                return l[e] || function(e = "full", t) {
                    l[e] = t
                }(e, new s.QuoteSessionMultiplexer({
                    name: e,
                    api: (0, a.getChartApi)(),
                    fields: c[e],
                    fastNewSymbolsDelayMs: 50,
                    extensions: {
                        formatter: e => new d(e).formatter,
                        snapshot: e => new h(e).snapshot
                    }
                })), l[e]
            }
            const c = {
                simple: ["base-currency-logoid", "logo", "ch", "chp", "currency-logoid", "currency_code", "currency_id", "base_currency_id", "current_session", "description", "exchange", "format", "fractional", "is_tradable", "language", "local_description", "listed_exchange", "logoid", "lp", "lp_time", "minmov", "minmove2", "original_name", "pricescale", "pro_name", "short_name", "type", "typespecs", "update_mode", "volume", "variable_tick_size", "value_unit_id", "unit_id", "measure"]
            };
            c.simpleDetailed = [...c.simple, "ask", "bid", "fundamentals", "high_price", "is_tradable", "low_price", "open_price", "prev_close_price", "rch", "rchp", "rtc", "rtc_time", "status", "basic_eps_net_income", "beta_1_year", "earnings_per_share_basic_ttm", "industry", "market_cap_basic", "price_earnings_ttm", "sector", "volume", "dividends_yield", "timezone"], c.full = [],
                c.watchlist = [...c.simple, "rchp", "nchp", "rtc", "country_code", "provider_id", "dividends_availability", "financials_availability", "earnings_availability", "sector"], c.portfolio = ["pro_name", "short_name", "exchange", "listed_exchange", "description", "local_description", "language", "sector", "type", "typespecs", "industry", "currency_code", "currency_id", "ch", "chp", "logo", "logoid", "currency-logoid", "base-currency-logoid", "earnings_per_share_forecast_next_fq", "earnings_release_next_date", "earnings_release_date", "earnings_per_share_fq", "lp", "fractional", "minmov", "minmove2", "pricescale", "volume", "average_volume", "market_cap_calc", "market_cap_basic", "total_revenue", "earnings_per_share_basic_ttm", "price_earnings_ttm", "beta_1_year", "dps_common_stock_prim_issue_fy", "dividends_yield", "fundamental_currency_code", "rates_mc", "rates_fy", "rates_ttm", "format", "value_unit_id", "unit_id", "measure"], c.portfolioHoldings = ["pro_name", "short_name", "description", "exchange", "listed_exchange", "type", "typespecs", "sector", "currency_code", "value_unit_id", "unit_id", "measure", "fundamental_currency_code", "lp", "ch", "chp", "fractional", "minmov", "minmove2", "pricescale", "format", "volume", "average_volume", "market_cap_calc", "market_cap_basic", "total_revenue", "earnings_per_share_basic_ttm", "price_earnings_ttm", "beta_1_year", "dps_common_stock_prim_issue_fy", "dividends_yield"], c.notes = ["short_name", "pro_name", "logoid", "currency-logoid", "base-currency-logoid", "logo", "symbol-primaryname", "type", "typespecs"], c.estimates = ["fundamental_data", "type", "typespecs", "earnings_per_share_forecast_next_symbol_currency_fq", "earnings_release_next_aligned_date", "earnings_release_next_calendar_date", "earnings_release_next_date"], c.economic = ["reference-last-period", "lp", "currency_code", "value_unit_id", "unit_id", "measure"], c.options = ["ask", "bid", "lp", "volume", "oi", "pricescale"];
            class d {
                constructor(e) {
                    this._formatterValuesCache = {}, this._waitingForFormatters = {}, this.formatter = (e, t) => {
                        if (this._waitingForFormatters[e]) return this._waitingForFormatters[e];

                        function i(e) {
                            const i = t && !e.fractional ? 1 : e.minmov;
                            return new n.PriceFormatter({
                                priceScale: e.pricescale,
                                minMove: i,
                                fractional: e.fractional,
                                minMove2: e.minmove2
                            })
                        }
                        const s = new Promise((t, s) => {
                            if (this._formatterValuesCache[e]) t(i(this._formatterValuesCache[e]));
                            else {
                                const n = (0, r.guid)();
                                this._multiplexer.subscribe(n, [e], r => {
                                    "error" === r.status && (this._waitingForFormatters[e] = null, s("Quotes snapshot is not received")),
                                        function(e) {
                                            return e && null != e.pricescale && null != e.minmov
                                        }(r.values) && (this._waitingForFormatters[e] = null, this._formatterValuesCache[e] = r.values, t(i(r.values)), this._multiplexer.unsubscribe(n, e))
                                })
                            }
                        });
                        return this._waitingForFormatters[e] = s, s
                    }, this._multiplexer = e
                }
            }
            class h {
                constructor(e) {
                    this._snapshotValuesCache = {}, this._waitingForSnapshot = {}, this.snapshot = e => {
                        if (this._waitingForSnapshot[e]) return this._waitingForSnapshot[e];
                        const t = new Promise((t, i) => {
                            if (this._snapshotValuesCache[e]) t(this._snapshotValuesCache[e]);
                            else {
                                const s = (0, r.guid)();
                                this._multiplexer.subscribe(s, [e], n => {
                                    "error" === n.status && (this._waitingForSnapshot[e] = null,
                                        i("Quotes snapshot is not received"));
                                    const r = n.values;
                                    r && r.minmov && r.pricescale && r.description && (this._waitingForSnapshot[e] = null, this._snapshotValuesCache[e] = r, t(r), this._multiplexer.unsubscribe(s, e))
                                })
                            }
                        });
                        return this._waitingForSnapshot[e] = t, t
                    }, this._multiplexer = e
                }
            }
            "undefined" != typeof window && (window.getQuoteSessionInstance = u)
        },
        495046(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                getTranslatedSymbolDescription: () => r
            });
            var s = i(227868),
                n = i(176195);

            function r(e) {
                return (0, n.getTranslatedSymbolDescription)(e, {
                    localizedDescriptionAllowed: !0,
                    uiLanguage: (0, s.getEnvValue)("language")
                })
            }
        },
        380133(e, t, i) {
            "use strict";
            i.d(t, {
                runOrSignIn: () => n
            });
            const s = (0, i(762304).isFeaturesetEnabled)("widget");

            function n(e, t) {
                s ? e() : window.runOrSignIn(e, t)
            }
        },
        663188(e, t, i) {
            "use strict";
            i.d(t, {
                sessionThenLocal: () => s,
                sessionThenTvSettings: () => n
            });
            var s = {};
            i.r(s), i.d(s, {
                get: () => b,
                logger: () => g,
                remove: () => S,
                set: () => f
            });
            var n = {};
            i.r(n), i.d(n, {
                get: () => C,
                logger: () => w,
                remove: () => T,
                set: () => P
            });
            var r = i(48580),
                o = i(89627),
                a = i(111163),
                l = i(5004),
                u = i(958409),
                c = i(153855),
                d = i(349919);
            const h = (0, r.getLogger)("Lib.SessionScopedSettings");
            const p = (0, u.default)(() => function() {
                const e = (0, d.getTVD)();
                return void 0 !== e ? null != (t = e.sessionStorage) && "object" == typeof t && "getItem" in t && "function" == typeof t.getItem && "setItem" in t && "function" == typeof t.setItem && "removeItem" in t && "function" == typeof t.removeItem && (0, c.isFeatureEnabled)("use_desktop_session_storage") ? e.sessionStorage : null : (0, c.isFeatureEnabled)("use_browser_session_storage") ? window.sessionStorage : null;
                var t
            }());

            function m(e, t) {
                const i = p();
                if (null !== i) try {
                    i.setItem(e, t)
                } catch (e) {
                    h ? .logWarn(`sessionStorage.setItem failed, because of exception: ${(0,a.getErrorMessage)(e)}`)
                }
            }

            function y(e) {
                const t = p();
                return null === t ? null : t.getItem(e)
            }

            function _(e) {
                const t = p();
                if (null !== t) try {
                    t.removeItem(e)
                } catch (e) {
                    h ? .logWarn(`sessionStorage.removeItem failed, because of exception: ${(0,a.getErrorMessage)(e)}`)
                }
            }
            const g = (0, r.getLogger)("Lib.SessionScopedSettings");

            function f(e, t) {
                try {
                    const i = (0, l.settingValueToString)(t);
                    m(e, i), o.TVLocalStorage.setItem(e, i)
                } catch (e) {
                    g ? .logWarn(`sessionThenLocal.set failed: ${(0,a.getErrorMessage)(e)}`)
                }
            }

            function S(e) {
                try {
                    _(e), o.TVLocalStorage.removeItem(e)
                } catch (e) {
                    g ? .logWarn(`sessionThenLocal.remove failed: ${(0,a.getErrorMessage)(e)}`)
                }
            }

            function b(e, t, i) {
                try {
                    return (0, l.parseSettingValue)(function(e, t) {
                        let i = y(e);
                        null === i && (i = o.TVLocalStorage.getItem(e) ? ? t, m(e, i));
                        return i
                    }(e, (0, l.settingValueToString)(t)), i)
                } catch (e) {
                    return g ? .logWarn(`sessionThenLocal.get is about to return the default value due to error: ${(0,a.getErrorMessage)(e)}`), t
                }
            }
            var v = i(441035);
            const w = (0, r.getLogger)("Lib.SessionScopedSettings");

            function P(e, t) {
                try {
                    const i = (0, l.settingValueToString)(t);
                    m(e, i), v.setValue(e, i)
                } catch (e) {
                    w ? .logWarn(`sessionThenTvSettings.set failed: ${(0,a.getErrorMessage)(e)}`)
                }
            }

            function T(e) {
                try {
                    _(e), v.remove(e)
                } catch (e) {
                    w ? .logWarn(`sessionThenTvSettings.remove failed: ${(0,a.getErrorMessage)(e)}`)
                }
            }

            function C(e, t, i) {
                try {
                    return (0, l.parseSettingValue)(function(e, t) {
                        let i = y(e);
                        null === i && (i = v.getValue(e) ? ? t, m(e, i));
                        return i
                    }(e, (0, l.settingValueToString)(t)), i)
                } catch (e) {
                    return w ? .logWarn(`sessionThenTvSettings.get is about to return the default value due to error: ${(0,a.getErrorMessage)(e)}`), t
                }
            }
        },
        5004(e, t, i) {
            "use strict";

            function s(e, t) {
                const i = JSON.parse(e);
                if (void 0 === t) return i;
                if (t(i)) return i;
                throw new TypeError("Parsed value does not satisfy the provided validation predicate")
            }

            function n(e) {
                return JSON.stringify(e)
            }
            i.d(t, {
                parseSettingValue: () => s,
                settingValueToString: () => n
            })
        },
        441035(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                default: () => X,
                getBool: () => F,
                getFloat: () => V,
                getInt: () => O,
                getJSON: () => M,
                getValue: () => D,
                keys: () => W,
                keysMask: () => $,
                loaded: () => G,
                loadedModel: () => Y,
                onSync: () => j,
                remove: () => k,
                setJSON: () => N,
                setSettingsAdapter: () => q,
                setValue: () => B,
                sync: () => K
            });
            var s = i(722938),
                n = i(48580),
                r = i(99652),
                o = i(762304),
                a = i(153855),
                l = i(863683),
                u = i(525634),
                c = i(76475),
                d = i(960048),
                h = i(89627);
            window.TradingView = window.TradingView || {};
            const p = ["s.tradingview.com", "betacdn.tradingview.com"],
                m = ((0, o.isFeaturesetEnabled)("use_localstorage_for_settings"), "local" === window.environment ? 5e3 : 12e4),
                y = (0, u.onWidget)() ? "tradingview-widget" : "tradingview",
                _ = y + ".";
            let g, f, S, b = !1,
                v = null,
                w = {},
                P = [];
            const T = [/^widgetbar\.widget\.watchlist.+/, /.+quicks$/, /^widgetbar\.layout-settings$/, /^ChartSideToolbarWidget\.visible$/, /^onwidget\.watchlist$/, /^chart\.favoriteDrawings$/, /^chart\.favoriteDrawingsPosition$/, /^chart\.favoriteLibraryIndicators$/, /^loadChartDialog.favorites$/, /^ChartFavoriteDrawingToolbarWidget\.visible/, /^trading\.chart\.proterty$/, /^trading_floating_toolbar\.position$/, /^trading\.orderWidgetMode\./, /^symbolWatermark$/, /^pinereference\.size$/, /^pinereference\.position$/, /^hint\.+/, /^ChartDrawingToolbarWidget\.visible/];
            const C = () => !(v || window.is_authenticated),
                L = e => _ + e,
                I = e => e.substring(_.length),
                x = (0, n.getLogger)("Lib.TVSettings"),
                R = e => {
                    if (b || S) return;
                    if ((0, a.isFeatureEnabled)("disable_save_settings")) return void x ? .logWarn("Settings flashing has been skipped because of disable_save_settings featuretoggle");
                    if ((0, o.isFeaturesetEnabled)("widget")) return;
                    if (C()) return;
                    if (0 === P.length) return;
                    const t = P;
                    P = [];
                    const i = {};
                    for (let e = t.length; e--;) {
                        const s = t[e];
                        i[s] = w[s] ? ? null
                    }
                    const s = new FormData;
                    s.append("delta", JSON.stringify(i)), e && navigator.sendBeacon ? navigator.sendBeacon("/savesettings/", s) : (0, c.fetch)("/savesettings/", {
                        method: "POST",
                        credentials: "include",
                        body: s
                    }).then(i => {
                        if (i.ok || (P = P.concat(t)), [429, 503].includes(i.status)) {
                            const t = 1e3 * +(i.headers.get("retry-after") || 0) || 3e5;
                            S = setTimeout(() => {
                                S = void 0, R(e)
                            }, t)
                        }
                    }).catch(() => {
                        P = P.concat(t)
                    })
                },
                E = () => {
                    g = void 0, P.length && R()
                },
                A = (e, t = {}) => {
                    if (v) null == w[e] ? v.removeValue(e) : v.setValue(e, w[e]);
                    else if (C()) try {
                        null == w[e] ? h.TVLocalStorage.removeItem(L(e)) : h.TVLocalStorage.setItem(L(e), w[e])
                    } catch (e) {} else P.push(e), g || (g = setTimeout(E, m));
                    t.skipCrossWindowEvent || d.TVXWindowEvents.emit("settings", JSON.stringify({
                        key: e,
                        value: w[e]
                    }))
                };

            function D(e, t) {
                const i = w[e];
                return i ? ? t
            }

            function M(e, t) {
                const i = D(e);
                if (null == i) return t;
                try {
                    return JSON.parse(i)
                } catch (i) {
                    return k(e), t
                }
            }

            function k(e, t = {}) {
                return null != w[e] && (delete w[e],
                    A(e)), t.forceFlush && R(), Q
            }

            function F(e, t) {
                const i = D(e);
                return null == i ? t : !(!i || "false" === i || 0 === +i)
            }

            function V(e, t) {
                const i = D(e);
                if (null == i) return t;
                const s = parseFloat(i);
                if (!isFinite(s)) throw new TypeError('"' + i + '" is not float (key: "' + e + '")');
                return s
            }

            function O(e, t) {
                const i = D(e);
                if (null == i) return t;
                const s = parseInt(i, 10);
                if (!isFinite(s)) throw new TypeError('"' + i + '" is not int (key: "' + e + '")');
                return s
            }

            function B(e, t, i = {}) {
                const s = "" + t;
                return w[e] !== s && (w[e] = s, A(e, i)), i.forceFlush && !f && (f = setTimeout(() => {
                    f = void 0, R()
                }, 10)), Q
            }

            function N(e, t, i) {
                return B(e, JSON.stringify(t), i), Q
            }

            function W() {
                return Object.keys(w)
            }

            function $(e) {
                const t = W(),
                    i = [],
                    s = new RegExp("^" + (0, r.regExpEscape)(e).replace(/\\\*\\\*/gi, ".+").replace(/\\\*/gi, "[^.]+") + "$", "gi");
                for (let e = t.length - 1; e >= 0; e--) s.test(t[e]) && i.push(t[e]), s.lastIndex = 0;
                return i
            }
            d.TVXWindowEvents.on("settings", e => {
                const t = JSON.parse(e);
                null == t.value ? delete w[t.key] : w[t.key] = t.value
            });
            const U = e => {
                    for (let t = 0; t < T.length; ++t)
                        if (T[t].exec(e)) return !0;
                    return !1
                },
                z = e => e.substring(0, _.length) === _,
                H = e => {
                    w = {};
                    const t = 0 === Object.keys(e).length;
                    t || (e => {
                        Object.keys(e).forEach(t => {
                            w[t] = e[t] + ""
                        })
                    })(e), (e => {
                        for (let t = h.TVLocalStorage.length; t--;) {
                            const i = h.TVLocalStorage.key(t);
                            i && z(i) && (e && B(I(i), h.TVLocalStorage.getItem(i)), h.TVLocalStorage.removeItem(i))
                        }
                    })(t)
                },
                j = new s.Delegate;

            function K(e) {
                null !== e ? (v ? H(v.initialSettings || {}) : C() ? ((() => {
                    if (!(0, u.onWidget)() || !p.includes(window.location.host)) return;
                    const e = "tradingview.";
                    for (let t = h.TVLocalStorage.length; t--;) {
                        const i = h.TVLocalStorage.key(t);
                        if (0 === i.indexOf(e)) {
                            const t = i.replace(e, y + ".");
                            h.TVLocalStorage.setItem(t, h.TVLocalStorage.getItem(i)), h.TVLocalStorage.removeItem(i)
                        }
                    }
                })(), (() => {
                    w = {};
                    const e = !(0, o.isFeaturesetEnabled)("save_chart_properties_to_local_storage");
                    for (let t = h.TVLocalStorage.length; t--;) {
                        const i = h.TVLocalStorage.key(t);
                        if (!i || !z(i)) continue;
                        const s = i.substring(_.length);
                        e && !U(s) || (w[s] = h.TVLocalStorage.getItem(i))
                    }
                })()) : H(e || {}), j.fire()) : b = !0
            }

            function q(e) {
                v = e
            }
            const G = !1,
                Y = !1,
                Q = {
                    loaded: G,
                    loadedModel: Y,
                    getValue: D,
                    getJSON: M,
                    getBool: F,
                    getFloat: V,
                    getInt: O,
                    setValue: B,
                    setJSON: N,
                    remove: k,
                    keys: W,
                    keysMask: $,
                    sync: K,
                    onSync: j,
                    setSettingsAdapter: q
                },
                X = Q;
            window.TVSettings = Q, document.addEventListener("visibilitychange", () => {
                "hidden" !== document.visibilityState && !0 !== document.hidden || R()
            }), window.addEventListener("pagehide", () => {
                R(!0)
            }), window.addEventListener("beforeunload", () => {
                R(!0)
            }), l.flushDelegate.subscribe(null, () => {
                R()
            }), setTimeout(async () => {
                const {
                    clearOldSettings: e
                } = await i.e(35980).then(i.bind(i, 567435));
                e()
            }, 3e4)
        },
        226212(e, t, i) {
            "use strict";
            i.d(t, {
                AddonSubtype: () => n,
                ProductType: () => s
            });
            var s = function(e) {
                    return e[e.ProPlan = 1] = "ProPlan", e[e.NewsFeed = 3] = "NewsFeed", e[e.Exchange = 4] = "Exchange", e[e.Connection = 6] = "Connection", e[e.Coins = 8] = "Coins", e[e.ScriptPackage = 9] = "ScriptPackage", e[e.AIAddon = 10] = "AIAddon", e[e.Addon = 11] = "Addon", e
                }({}),
                n = function(e) {
                    return e.PremiumNews = "premium_news", e
                }({})
        },
        25085(e, t, i) {
            "use strict";
            async function s() {
                if (!window.user || window.user.do_not_track) return null;
                const {
                    getTrackerInstance: e
                } = await Promise.all([i.e(21165), i.e(66399)]).then(i.bind(i, 913608));
                return e()
            }
            async function n() {
                const {
                    getUnboundTrackerInstance: e
                } = await Promise.all([i.e(21165), i.e(66399)]).then(i.bind(i, 913608));
                return e()
            }
            i.d(t, {
                getTracker: () => s,
                getUnboundTracker: () => n
            })
        },
        429130(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                DEFAULT_THEME: () => u,
                getCurrentTheme: () => d,
                getThemedColor: () => h,
                restoreTheme: () => p,
                savedThemeName: () => m,
                syncTheme: () => y,
                themes: () => c
            });
            var s = i(93738),
                n = i(867594),
                r = i(953716),
                o = i(925166),
                a = i(535122),
                l = i(414417);
            const u = "light",
                c = {
                    [a.StdTheme.Light]: {
                        name: a.StdTheme.Light,
                        label: () => s.t(null, {
                            context: "colorThemeName"
                        }, i(247167)),
                        order: 2,
                        getThemedColor: e => (0, r.getHexColorByName)(e)
                    },
                    [a.StdTheme.Dark]: {
                        name: a.StdTheme.Dark,
                        label: () => s.t(null, {
                            context: "colorThemeName"
                        }, i(945362)),
                        order: 1,
                        getThemedColor: e => {
                            const t = n[e] || e;
                            return (0, r.getHexColorByName)(t)
                        }
                    }
                };

            function d() {
                return c[l.watchedTheme.value()] || c[u]
            }

            function h(e) {
                return d().getThemedColor(e)
            }

            function p() {
                (0, l.setTheme)((0, o.getThemeFromUserSettings)() || u)
            }

            function m() {
                return (0, o.getThemeFromUserSettings)()
            }

            function y() {
                (0, o.saveThemeInUserSettings)(d().name)
            }
        },
        31591(e, t, i) {
            "use strict";
            i.d(t, {
                TokenType: () => r,
                factorOutBraces: () => p,
                getTokenAtPos: () => h,
                isBinaryOperator: () => c,
                isSpread: () => d,
                parseToken: () => y,
                shortName: () => m,
                symbolTokenEscapeRe: () => a,
                tokenize: () => u
            });
            var s = i(937604),
                n = i(153855),
                r = function(e) {
                    return e.Symbol = "symbol", e.IncompleteSymbol = "incompleteSymbol", e.Number = "number", e.IncompleteNumber = "incompleteNumber", e.SeparatorPrefix = "separatorPrefix", e.OpenBrace = "openBrace", e.CloseBrace = "closeBrace", e.Plus = "plus", e.Minus = "minus", e.Multiply = "multiply", e.Divide = "divide", e.Power = "power", e.Whitespace = "whitespace", e.Unparsed = "unparsed", e
                }({});
            const o = /(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF])(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!|:.&])*|'.+?'/,
                a = /[+\-/*]/,
                l = (e = (0, n.isFeatureEnabled)("allow_trailing_whitespace_in_number_token")) => ({
                    number: e ? /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))(?:\s*(?=\s*$))?|\.\d+(?:\s*(?=\s*$))?/ : /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))|\.\d+/,
                    incompleteNumber: /\./,
                    symbol: o,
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

            function u(e, t = l()) {
                if (!e) return [];
                const i = [],
                    s = Object.keys(t);
                let n;
                const r = ((e = l()) => new RegExp(Object.values(e).map(e => {
                    return null === e ? "" : `(${"string"==typeof e?(t=e,t.replace(/[\^$()[\]{}*+?|\\]/g,"\\$&")):e.source})`;
                    var t
                }).filter(e => "" !== e).concat(".").join("|"), "g"))(t);
                for (; n = r.exec(e);) {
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

            function c(e) {
                return "plus" === e || "minus" === e || "multiply" === e || "divide" === e || "power" === e
            }

            function d(e) {
                return e.length > 1 && e.some(e => c(e.type))
            }

            function h(e, t) {
                for (let i = 0; i < e.length; i++) {
                    const s = e[i],
                        n = "symbol" === s.type || "incompleteSymbol" === s.type || "number" === s.type;
                    if (s.offset <= t && t <= s.offset + s.value.length && n) return s
                }
                return null
            }

            function p(e) {
                e = function(e) {
                    const t = [];
                    for (const i of e) "whitespace" !== i.type && t.push(i);
                    return t
                }(e);
                const t = [],
                    i = [];
                let s;
                for (let n = 0; n < e.length; n++) {
                    const r = e[n];
                    switch (r.type) {
                        case "plus":
                        case "minus":
                        case "multiply":
                        case "divide":
                        case "power":
                            i.length && i[i.length - 1].minPrecedence > r.precedence && (i[i.length - 1].minPrecedence = r.precedence);
                            break;
                        case "openBrace":
                            s = {
                                minPrecedence: 1 / 0,
                                openBraceIndex: n
                            }, i.push(s);
                            break;
                        case "closeBrace":
                            {
                                if (s = i.pop(), !s) break;
                                const r = e[s.openBraceIndex - 1],
                                    o = e[n + 1],
                                    a = r && ("plus" === r.type || "multiply" === r.type);
                                (!c(o ? .type) || o ? .precedence <= s.minPrecedence) && (!c(r ? .type) || r ? .precedence < s ? .minPrecedence || r ? .precedence === s ? .minPrecedence && a) && (t.unshift(s.openBraceIndex), t.push(n), i.length && i[i.length - 1].minPrecedence > s.minPrecedence && (i[i.length - 1].minPrecedence = s.minPrecedence))
                            }
                    }
                }
                for (let i = t.length; i--;) e.splice(t[i], 1);
                return e
            }

            function m(e) {
                return p(u(e)).reduce((e, t) => {
                    if ("symbol" !== t.type) return e + t.value;
                    const [, i] = y(t);
                    return i ? e + i : e
                }, "")
            }

            function y(e) {
                const t = /^'?(?:([A-Z0-9_]+):)?(.*?)'?$/i.exec(e.value);
                return null === t ? [void 0, void 0] : [t[1], t[2]]
            }
        },
        117746(e, t, i) {
            "use strict";
            i.d(t, {
                CategoryList: () => u,
                EventList: () => c,
                LabelList: () => d,
                trackEvent: () => l
            });
            var s = i(48580),
                n = i(296851),
                r = i(762304);
            i(508956);
            const o = (0, s.getLogger)("Common.TrackEvent");
            let a = !1;
            const l = (e, t, i) => {
                if (a) return;
                let s = (e ? e + ":" : "") + t;
                i && (s += " " + i), o.logNormal(s), (0, r.isFeaturesetEnabled)("widget") || window._UNIT_TESTS || (0, n.gtag)("event", t, {
                    event_category: e,
                    event_label: i
                })
            };
            var u = function(e) {
                    return e.GUI = "GUI", e
                }({}),
                c = function(e) {
                    return e.ChartHeaderToolbar = "Chart Header Toolbar", e.ChartBottomToolbar = "Chart Bottom Toolbar", e.ChartLeftToolbar = "Chart Left Toolbar", e.TimeInterval = "Time Interval", e.LoadChartLayout = "Load chart layout", e
                }({}),
                d = function(e) {
                    return e.Range = "range", e.GoTo = "go to", e.ChartProperties = "chart properties", e.Compare = "compare", e.SelectLayout = "select layout", e.MagnetMode = "magnet mode", e.MagnetSnaps = "magnet snaps", e.DrawingMode = "drawing mode", e.LockAllDrawing = "lock all drawing", e.LockIndicators = "lock indicators", e.LockAll = "lock all", e.RemoveDrawing = "remove drawing", e.RemoveIndicator = "remove indicator", e.RemoveAll = "remove all", e.HideDrawings = "hide drawings", e.HideIndicators = "hide indicators", e.HidePositions = "hide positions", e.HideAll = "hide all", e.Sync = "sync", e.SyncMode = "sync mode", e.SwitchChartLayout = "Switch chart layout", e.DeleteChartLayout = "Delete chart layout", e.LoadChartLayout = "Load chart layout", e.AddToFavorites = "Add to favorites", e.Sort = "Sort", e
                }({})
        },
        805207(e, t, i) {
            "use strict";
            i.d(t, {
                trustedImageDomain: () => n
            });
            var s = i(227868);

            function n() {
                return (0, s.getEnvValue)("AWS_BBS3_DOMAIN")
            }
        },
        857533(e, t, i) {
            "use strict";
            i.d(t, {
                isSignModalOpen: () => p,
                showSignModal: () => h
            });
            var s = i(715461),
                n = i(4115),
                r = i(208753),
                o = i(106098),
                a = i(188153),
                l = i(349919),
                u = i(178674),
                c = i(147469);
            let d = () => !1;
            async function h(e) {
                const t = (0, u.serviceOrNull)(c.SIGN_IN_UNAVAILABLE_SERVICE);
                if (null !== t) return t.showSignInUnavailable(), void e ? .onUnmountEvent ? .();
                const n = (0, s.isShowPromoVideo)(),
                    h = Object.assign({}, e, {
                        isShowVideo: n
                    }),
                    p = (0, l.getTVD)();
                if (p && p.signIn) return p.signIn(h); {
                    n && function() {
                        const {
                            poster: e
                        } = a.STORY_POSTERS[(0, r.pickStoryIndex)(o.STORY_NAMES)], t = document.createElement("link");
                        t.rel = "preload", t.as = "image", t.href = e, document.head.appendChild(t)
                    }();
                    const e = await Promise.all([i.e(19333), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(56259), i.e(15136), i.e(67708), i.e(5293), i.e(63082), i.e(96066), i.e(61068), i.e(77271), i.e(79443), i.e(97765), i.e(62598), i.e(12021), i.e(48839), i.e(41737), i.e(11945), i.e(3225), i.e(65638), i.e(52549), i.e(81465), i.e(91951), i.e(90497), i.e(71046), i.e(94704), i.e(85974)]).then(i.bind(i, 809589));
                    return d = e.isSignModalOpen, e.showSignModal(h)
                }
            }

            function p() {
                return d()
            }
            n.oneTapSignModalDelegate.subscribe(null, h)
        },
        747083(e, t, i) {
            "use strict";
            i.d(t, {
                availableTimeFrames: () => c
            });
            var s = i(826408),
                n = i(722623),
                r = i(747427),
                o = i(600787),
                a = i(519927);
            const l = {
                    [r.Status.Delayed]: [n.timeFrames.ytd, n.timeFrames["12m"], n.timeFrames["60m"], n.timeFrames.all],
                    [r.Status.Ready]: [n.timeFrames["1d"], n.timeFrames["5d"], n.timeFrames["1m"], n.timeFrames["3m"], n.timeFrames["6m"], n.timeFrames.ytd, n.timeFrames["12m"], n.timeFrames["60m"], n.timeFrames.all]
                },
                u = new Map([
                    ["1D", (0, a.getFromForDay)(1)],
                    ["5D", (0, a.getFromForDay)(5)],
                    ["7D", (0, a.getFromForDay)(7)],
                    ["1M", (0, a.getFromForMonthsAgo)(1)],
                    ["3M", (0, a.getFromForMonthsAgo)(3)],
                    ["6M", (0, a.getFromForMonthsAgo)(6)],
                    ["12M", (0, a.getFromForYearsAgo)(1)],
                    ["24M", (0, a.getFromForYearsAgo)(2)],
                    ["36M", (0, a.getFromForYearsAgo)(3)],
                    ["60M", (0, a.getFromForYearsAgo)(5)],
                    ["YTD", (0, a.getStartOfTheYear)()],
                    ["LASTSESSION", (0, a.getFromForDay)(1)],
                    ["ALL", -1 / 0]
                ]);

            function c(e, t, i = -1 / 0) {
                let a;
                null !== e ? a = (l[r.Status.Ready] || []).filter(t => null === (0, o.getResolutionUnsupportedReason)(e, t.targetResolution)) : (t === r.Status.DelayedSteaming && (t = r.Status.Ready), t === r.Status.EOD && (t = r.Status.Delayed), a = l[t] || []);
                const c = [];
                for (let e = 0; e < a.length; e++) {
                    const t = a[e];
                    if (c.push(t), (0, s.ensureDefined)(u.get(t.value.value)) < i) break
                }
                return c.length && "ALL" !== c[c.length - 1].value.value && (c[c.length - 1] = { ...c[c.length - 1],
                    text: n.timeFrames.all.text,
                    value: { ...c[c.length - 1].value,
                        value: n.timeFrames.all.value.value
                    }
                }), c
            }
        },
        198990(e, t, i) {
            "use strict";
            i.d(t, {
                getChartWidgetApiTimeConverter: () => l
            });
            var s = i(826408),
                n = i(762304),
                r = i(488242);
            const o = (0, n.isFeaturesetEnabled)("end_of_period_timescale_marks"),
                a = (0, n.isFeaturesetEnabled)("secondary_series_extend_time_scale");

            function l(e, t, i) {
                return new c(function(e, t) {
                    const i = function(e, t) {
                        return e + t.session + t.timezone + (t.corrections || "") + (t.session_holidays || "")
                    }(e, t);
                    let s = u.get(i);
                    void 0 === s && (s = (0, r.createDwmAligner)(e, t), u.set(i, s));
                    return s
                }(e, t), i)
            }
            const u = new Map;
            class c {
                convertPublicTimeToInternalTime(e) {
                    return null !== this._dwmAligner ? this._dwmAligner.timeToSessionStart(1e3 * e) / 1e3 : e
                }
                convertInternalTimeToPublicTime(e) {
                    return null !== this._dwmAligner ? this._dwmAligner.timeToExchangeTradingDay(1e3 * e) / 1e3 : e
                }
                convertTimePointIndexToPublicTime(e) {
                    const t = this._chartModel.timeScale();
                    if (t.isEmpty()) return null;
                    let i = o ? function(e, t) {
                        const i = e.indexToUserTime(t);
                        if (null === i) return null;
                        return i.getTime() / 1e3
                    }(t, e) : this.convertTimePointIndexToInternalTime(e);
                    if (null !== i) {
                        const t = this._chartModel.mainSeries().bars(),
                            s = t.contains(e),
                            n = t.firstIndex(),
                            r = t.lastIndex();
                        !s && (null !== n && null !== r && n <= e && e <= r) && a || (i = this.convertInternalTimeToPublicTime(i))
                    }
                    return i
                }
                convertTimePointIndexToInternalTime(e) {
                    const t = this._chartModel.timeScale();
                    if (t.isEmpty()) return null;
                    const i = t.points(),
                        {
                            firstIndex: n,
                            lastIndex: r
                        } = (0, s.ensureNotNull)(i.range().value());
                    let o = null;
                    if (n <= e && e <= r) o = i.valueAt(e);
                    else if (e > r) {
                        const i = this._chartModel.mainSeries().syncModel();
                        if (null !== i) {
                            const n = (0, s.ensureNotNull)(t.indexToTimePoint(r));
                            o = i.projectTime(n, e - r)
                        }
                    }
                    return null !== o && Number.isFinite(o) ? o : null
                }
                constructor(e, t) {
                    this._dwmAligner = e, this._chartModel = t
                }
            }
        },
        990918(e, t, i) {
            "use strict";
            i.d(t, {
                CHART_WIDGET_COLLECTION_SERVICE: () => o,
                CollectionViewMode: () => r.CollectionViewMode,
                chartWidgetCollectionService: () => a
            });
            var s = i(881594),
                n = i(178674),
                r = i(257296);
            const o = (0, s.createServiceDescriptor)("ChartWidgetCollectionService");

            function a() {
                return (0, n.hasService)(o) ? (0, n.service)(o) : null
            }
        },
        756642(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                showRemoveThemeDialogAsync: () => l,
                showThemeSaveDialogAsync: () => a
            });
            var s = i(93738),
                n = i(270931),
                r = i(178674),
                o = i(211039);
            async function a(e, t, s, n) {
                const [a, l] = await Promise.all([Promise.all([i.e(53789), i.e(79671)]).then(i.bind(i, 855019)), (0, r.service)(o.THEMES_PROVIDER_SERVICE).loadThemes()]);
                a.showThemeSaveDialog(e, t, l, s, n)
            }

            function l(e, t, a, l, u) {
                window.is_authenticated && (0, n.showConfirm)({
                    text: s.t(null, {
                        replace: {
                            name: e
                        }
                    }, i(974114)),
                    onConfirm: async ({
                        dialogClose: i
                    }) => {
                        await (0, r.service)(o.THEMES_PROVIDER_SERVICE).removeTheme(e), t && t(e), i()
                    },
                    onClose: a,
                    onCancel: l
                }, u)
            }
        },
        447293(e, t, i) {
            "use strict";
            i.d(t, {
                DefaultProperty: () => B,
                allowSavingDefaults: () => E,
                cleanUpStateKeys: () => w.cleanUpStateKeys,
                createDefaultsState: () => x,
                extractAllPropertiesKeys: () => w.extractAllPropertiesKeys,
                extractState: () => w.extractState,
                extractThemedColors: () => A
            });
            var s = i(203681),
                n = i(601969),
                r = i(554718),
                o = i(105970),
                a = i(755496),
                l = i(167502),
                u = i(144555),
                c = i(295635),
                d = i(880115),
                h = i(304221),
                p = i(826408),
                m = i(141182),
                y = i(48580),
                _ = i(772261),
                g = i(535122),
                f = i(414417),
                S = i(929563),
                b = i(722938),
                v = i(771940),
                w = i(261358),
                P = i(29061),
                T = i(840425),
                C = i(722562);
            const L = (0, y.getLogger)("ThemedDefaults");

            function I(e) {
                return e.value() === g.StdTheme.Dark ? g.StdTheme.Dark : g.StdTheme.Light
            }

            function x(e, t, i) {
                t.startsWith("study_") && L.logError("createDefaultsState: should not call this for studies");
                const r = {},
                    o = (0, P.defaultPropertyDeps)(),
                    a = (0, s.default)((e ? o.userDefaults : o.factoryDefaults)(t));
                return (0, w.cleanUpStateKeys)(a, i), (0, n.default)(r, a), r
            }
            let R = !1;

            function E(e) {
                R = e
            }

            function A(e, t) {
                const i = (0, w.extractAllPropertiesKeys)(e),
                    s = [];
                for (const n of i) {
                    const i = (0, r.default)(e, n),
                        o = (0, r.default)(t, n);
                    (0, p.assert)(void 0 !== i, `Light theme value for ${n} is undefined`), (0,
                        p.assert)(void 0 !== o, `Dark theme value for ${n} is undefined`), s.push({
                        path: n,
                        colors: [i, o]
                    })
                }
                return s
            }

            function D(e, t) {
                e.includes(t) || e.push(t)
            }

            function M(e, t) {
                const i = e.indexOf(t); - 1 !== i && e.splice(i, 1)
            }

            function k(e, t) {
                const i = (0, a.default)(e, (e, i, s) => {
                    if (void 0 === t[s]) return e;
                    if (!(0, l.default)(i, t[s]))
                        if ((0, d.default)(i) && (0, d.default)(t[s]) && !(0, c.default)(i)) {
                            const n = k(i, t[s]);
                            void 0 !== n && (e[s] = n)
                        } else e[s] = i;
                    return e
                }, {});
                return (0, u.default)(i) ? void 0 : i
            }
            const F = new WeakMap;

            function V(e) {
                return e === g.StdTheme.Dark ? 1 : 0
            }

            function O(e, t) {
                if (e === t) return !0;
                if (typeof e != typeof t) return !1;
                if (!(0, h.default)(e) || !(0, h.default)(t)) return !1;
                const i = (0, m.tryParseRgba)(e),
                    s = (0, m.tryParseRgba)(t);
                return !(!i || !s) && !!(0, _.colorsAreCloseEnough)(e, t)
            }
            class B extends C.Property {
                destroy() {
                    this._theme ? .release(), this._unsubscribeWatchedTheme ? .(), super.destroy()
                }
                applyTemplate(e, t) {
                    this.mergeAndFire((0, w.extractState)((0, n.default)((0, s.default)(t), e), this._allStateKeys, this._excludedTemplateKeys))
                }
                preferences() {
                    return (0, w.extractState)(this._plainState(this._excludedDefaultsKeys), this._allDefaultsKeys)
                }
                template() {
                    return (0, w.extractState)(this.state(void 0, T.PropertyKeyType.TemplateKey), void 0, this._excludedTemplateKeys)
                }
                mergePreferences(e) {
                    this.mergeAndFire((0, w.extractState)(e, this._allDefaultsKeys, this._excludedDefaultsKeys))
                }
                addExcludedKey(e, t) {
                    t & T.PropertyKeyType.DefaultsKey && D(this._excludedDefaultsKeys, e), t & T.PropertyKeyType.StateKey && D(this._excludedStateKeys, e), t & T.PropertyKeyType.TemplateKey && D(this._excludedTemplateKeys, e)
                }
                removeExcludedKey(e, t) {
                    t & T.PropertyKeyType.DefaultsKey && M(this._excludedDefaultsKeys, e), t & T.PropertyKeyType.StateKey && M(this._excludedStateKeys, e)
                }
                restoreFactoryDefaults() {
                    const e = this.factoryDefaults();
                    (0, w.cleanUpStateKeys)(e, this._excludedDefaultsKeys), this.mergeAndFire(e), this._defaultName.startsWith("study_") && !this._defaultName.startsWith("study_VbPFixed") || this._saveDefaultsConsumer(this._defaultName), this._restoreFactoryDefaultsEvent.fire()
                }
                onRestoreFactoryDefaults() {
                    return this._restoreFactoryDefaultsEvent
                }
                saveDefaults(e) {
                    if (!this._useUserPreferences || this._forbidSavingDefaults) return;
                    if (void 0 === e) return void this._saveStateAsDefaults(this._plainState(this._excludedDefaultsKeys), this.themeState());
                    const t = (0, w.extractState)((0, n.default)(super.state(this._excludedDefaultsKeys), (0, s.default)(e)), void 0, this._excludedDefaultsKeys),
                        i = this._themeStateOf(t),
                        r = (0, w.extractState)((0, s.default)(t), this._allStateKeys, this._excludedStateKeys);
                    this._saveStateAsDefaults(r, i)
                }
                themeDefaults(e) {
                    if (this._themedColors) return function(e, t) {
                        const i = {},
                            s = V(t);
                        for (const {
                                path: t,
                                colors: n
                            } of e)(0, o.default)(i, t, n[s]);
                        return i
                    }(this._themedColors, e === g.StdTheme.Dark ? g.StdTheme.Dark : g.StdTheme.Light);
                    const t = this._factoryDefaultsSupplier();
                    return (0, w.extractState)(t, this._themedDefaultsKeys, this._excludedDefaultsKeys)
                }
                factoryDefaults() {
                    return this._factoryDefaultsForTheme(I(this._theme))
                }
                themeState() {
                    return this._themeStateOf(super.state(this._excludedDefaultsKeys))
                }
                allThemePropertiesAreDefault(e) {
                    (0,
                        p.assert)(!!this._themedColors, "This method should not be called if themed colors are not set");
                    return function(e, t, i = []) {
                        for (const s of i) {
                            const i = s.path;
                            if (!O((0, r.default)(e, i), (0, r.default)(t, i))) return !1
                        }
                        return !0
                    }(this.themeState(), this.themeDefaults(e), this._themedColors)
                }
                clone(e) {
                    return new B(this._options())
                }
                setThemedColors(e) {
                    if (this._themedColors = e, void 0 === this._unsubscribeWatchedTheme) {
                        const e = () => {
                            this._updateThemedColors(!1)
                        };
                        this._theme.subscribe(e), this._unsubscribeWatchedTheme = () => this._theme.unsubscribe(e)
                    }
                    this._updateThemedColors(!0)
                }
                applyDefaultThemedProperties(e) {
                    this._themedColors && this.mergeAndFire(this.themeDefaults(e))
                }
                state(e, t) {
                    return (0, w.extractState)(super.state([...this._excludedStateKeys, ...e ? ? []], t), this._allStateKeys)
                }
                fullState() {
                    return super.state()
                }
                _plainState(e) {
                    return this.state(e)
                }
                _updateThemedColors(e) {
                    if (!this._themedColors) return;
                    const t = I(this._theme),
                        i = t === g.StdTheme.Light ? g.StdTheme.Dark : g.StdTheme.Light;
                    for (const s of this._themedColors) {
                        const n = (0, p.ensureDefined)(this.childByPath(s.path)),
                            r = s.colors[V(i)];
                        ("" === n.value() || !e && O(n.value(), r)) && n.setValue(s.colors[V(t)])
                    }
                }
                _userSettingsState() {
                    return x(!0, this._defaultName, [])
                }
                _userSettings() {
                    if (!this._useUserPreferences) return;
                    const e = this._userSettingsState();
                    if (!e) return;
                    const t = (0, v.extractStateWithSchema)(e, this._schema, T.PropertyKeyType.DefaultsKey);
                    return (0, w.extractState)(t, this._allDefaultsKeys, this._excludedDefaultsKeys)
                }
                _options() {
                    return {
                        defaultName: this._defaultName,
                        factoryDefaultsSupplier: this._factoryDefaultsSupplier,
                        state: this.state(),
                        nonThemedDefaultsKeys: this._nonThemedDefaultsKeys,
                        themedDefaultsKeys: this._themedDefaultsKeys,
                        excludedDefaultsKeys: this._excludedDefaultsKeys,
                        themedColors: this._themedColors,
                        replaceThemedColorsOnThemeChange: this._replaceThemedColorsOnThemeChange,
                        allStateKeys: this._allStateKeys,
                        excludedStateKeys: this._excludedDefaultsKeys,
                        excludedTemplateKeys: this._excludedTemplateKeys,
                        useUserPreferences: this._useUserPreferences,
                        saveNonDefaultUserPreferencesOnly: this._saveNonDefaultUserPreferencesOnly,
                        ignoreAllowSavingDefaults: this._ignoreAllowSavingDefaults,
                        saveDefaultsConsumer: this._saveDefaultsConsumer,
                        alwaysSaveDefaultKeys: this._alwaysSaveDefaultKeys,
                        theme: this._theme.spawnOwnership()
                    }
                }
                _childChanged(e, t) {
                    super._childChanged(e, t), this._propertyAffectsDefaults(t) && this.saveDefaults()
                }
                _fireMergeAndFireChangedProps(e) {
                    this._forbidSavingDefaults = !0, super._fireMergeAndFireChangedProps(e), this._forbidSavingDefaults = !1, e.some(e => this._propertyAffectsDefaults(e.pathToRootProperty())) && this.saveDefaults()
                }
                _saveStateAsDefaults(e, t) {
                    let i;
                    if (this._saveNonDefaultUserPreferencesOnly) {
                        const s = this.factoryDefaults();
                        if (i = k((0, w.extractState)(e, this._nonThemedDefaultsKeys), (0, w.extractState)(s, this._nonThemedDefaultsKeys, this._excludedDefaultsKeys)), this._alwaysSaveDefaultKeys.length) {
                            const t = (0, w.extractState)(e, this._alwaysSaveDefaultKeys);
                            i = i ? ? {}, (0, n.default)(i, t)
                        }
                        const r = k(t, this.themeDefaults(I(this._theme)));
                        (0, u.default)(r) || (i = i ? ? {}, (0, n.default)(i, t))
                    } else i = (0,
                        w.extractState)(e, this._allDefaultsKeys);
                    this._saveDefaultsConsumer(this._defaultName, i)
                }
                _themeStateOf(e) {
                    const t = this._themedColors;
                    return t ? (0, w.extractState)(e, t.map(e => e.path)) : (0, w.extractState)(e, this._themedDefaultsKeys)
                }
                _factoryDefaultsForTheme(e) {
                    return (0, n.default)(this._factoryDefaultsSupplier(), this.themeDefaults(e))
                }
                _propertyAffectsDefaults(e) {
                    return (this._ignoreAllowSavingDefaults || R) && !this._defaultName.startsWith("replayStudyStrategy") && (!this._defaultName.startsWith("study_") || this._defaultName.startsWith("study_VbPFixed")) && (this._allDefaultsKeys && this._allDefaultsKeys.includes(e) || !this._allDefaultsKeys && !this._excludedDefaultsKeys ? .includes(e)) && (0, C.isPrimitiveType)(this.childByPath(e) ? .value())
                }
                constructor(e) {
                    const {
                        defaultName: t,
                        nonThemedDefaultsKeys: i,
                        themedDefaultsKeys: s,
                        excludedDefaultsKeys: r = [],
                        themedColors: o,
                        replaceThemedColorsOnThemeChange: a = !1,
                        allStateKeys: l,
                        excludedStateKeys: u = [],
                        excludedTemplateKeys: c = [],
                        state: d,
                        useUserPreferences: h = !0,
                        saveNonDefaultUserPreferencesOnly: m = !1,
                        ignoreAllowSavingDefaults: y = !1,
                        alwaysSaveDefaultKeys: _ = ["version"],
                        saveDefaultsConsumer: T = (e, t) => (0, P.defaultPropertyDeps)().saveDefaults(e, t),
                        factoryDefaultsSupplier: C = () => x(!1, t, []),
                        schema: L,
                        theme: R = f.watchedTheme.spawnOwnership(),
                        cacheDefaults: E = !1
                    } = e, A = I(R), D = (0, P.defaultPropertyDeps)().userDefaultsToken, M = E && void 0 !== D, k = function(e, t, i) {
                        const s = (0, P.defaultPropertyDeps)().defaultsOverridesVersion ? .() ? ? 0;
                        return `${e}|${t}|${i}|${f.watchedTheme.value()}|${s}`
                    }(t, h, A), V = M && h ? D(t) : void 0, O = M ? function(e, t, i, s) {
                        const n = F.get(e) ? .get(t);
                        return void 0 === n || n.userDefaultsToken !== i ? null : void 0 === s || n.schema === s ? n : null
                    }(new.target, k, V, L) : null, B = L ? ? O ? .schema ? ? (0, v.createPropertySchema)(C());
                    super(void 0, B), this._themedColors = [], this._restoreFactoryDefaultsEvent = new b.Delegate, this._replaceThemedColorsOnThemeChange = !1, this._forbidSavingDefaults = !1, this._defaultName = t, this._useUserPreferences = h, this._saveNonDefaultUserPreferencesOnly = m, this._ignoreAllowSavingDefaults = y, this._saveDefaultsConsumer = T, this._factoryDefaultsSupplier = C, this._allStateKeys = l, this._excludedStateKeys = u, this._nonThemedDefaultsKeys = i, this._themedDefaultsKeys = s, this._allDefaultsKeys = i || s ? [...i ? ? [], ...s ? ? []] : void 0, this._excludedDefaultsKeys = r, this._excludedTemplateKeys = c, this._themedColors = o, this._alwaysSaveDefaultKeys = _, (0, p.assert)(void 0 === this._allDefaultsKeys || 0 === this._excludedDefaultsKeys.length, "Defaults keys and excluded defaults keys cannot be used at the same time"), (0, p.assert)(void 0 === this._allStateKeys || 0 === this._excludedStateKeys.length, "State keys and excluded state keys cannot be used at the same time"), this._theme = R;
                    let N = O ? .defaults;
                    void 0 === N && (N = (0, n.default)(this._factoryDefaultsForTheme((0, S.isStdThemeName)(A) ? A : g.StdTheme.Light), this._userSettings()), M && function(e, t, i) {
                        let s = F.get(e);
                        void 0 === s && (s = new Map, F.set(e, s)), s.set(t, i)
                    }(new.target, k, {
                        userDefaultsToken: V,
                        schema: B,
                        defaults: N
                    })), this.merge(N), this.merge((0, w.extractState)(d, l, u)), o && a && this.setThemedColors(o), this._restoreFactoryDefaultsEvent = new b.Delegate
                }
            }
        },
        280153(e, t, i) {
            "use strict";
            i.d(t, {
                groupRowZOrder: () => n,
                highestGroupSource: () => o,
                itemRowZOrder: () => r,
                lowestGroupSource: () => a
            });
            var s = i(482189);

            function n(e) {
                return o(e) ? .zorder() ? ? null
            }

            function r(e) {
                return (0, s.isLineToolsGroup)(e) ? n(e) ? ? Number.NEGATIVE_INFINITY : e.zorder()
            }

            function o(e, t) {
                return l(e, t, (e, t) => e.zorder() > t.zorder())
            }

            function a(e, t) {
                return l(e, t, (e, t) => e.zorder() < t.zorder())
            }

            function l(e, t, i) {
                let s = null;
                for (const n of e.subtreeLineTools()) t ? .has(n) || (null === s || i(n, s)) && (s = n);
                return s
            }
        },
        24450(e, t, i) {
            "use strict";
            i.d(t, {
                blobImageFilter: () => p,
                checkImageSize: () => _,
                generateLink: () => y,
                getDownloadUrl: () => f,
                imageIsOversized: () => m,
                uploadImage: () => g
            });
            var s = i(76475),
                n = i(805207),
                r = i(93738),
                o = i(48580);
            const a = 2e3,
                l = 2e3;

            function u(e) {
                return e.width > a || e.height > l
            }
            const c = (0, o.getLogger)("Chart.Uploader");
            async function d(e) {
                const t = new FormData,
                    i = "name" in e ? e.name : "image.png";
                t.append("content_type", e.type), t.append("filename", i), t.append("size", "" + e.size);
                try {
                    const e = await (0, s.fetch)("/charts/uploads/generate-link/", {
                        method: "POST",
                        body: t
                    });
                    if (!e.ok) throw new Error(`Error generating upload link: ${e.status}`);
                    return e.json()
                } catch (t) {
                    throw c.logError(`Error generating upload link: ${t}. blob.type: ${e.type} blob.size: ${e.size} filename: ${i}`), t
                }
            }
            async function h(e) {
                return new Promise((t, i) => {
                    const s = new FileReader;
                    s.onload = e => {
                        const s = new Image;
                        s.src = e.target ? .result, s.onload = () => {
                            t(!u(s))
                        }, s.onerror = i
                    }, s.onerror = i, s.readAsDataURL(e)
                })
            }

            function p(e) {
                return "image/png" === e.type || "image/jpeg" === e.type || "image/webp" === e.type
            }

            function m(e) {
                return u(e)
            }
            async function y(e) {
                return d(e)
            }
            async function _(e) {
                return h(e)
            }
            async function g(e) {
                return async function(e) {
                    if (!await h(e)) throw new Error(r.t(null, void 0, i(601703)));
                    try {
                        const t = await d(e),
                            i = t.data.fields,
                            n = new FormData;
                        for (const e of Object.keys(i)) n.append(e, i[e]);
                        n.append("file", e);
                        const r = await (0, s.fetch)(t.data.url, {
                            method: "POST",
                            body: n
                        });
                        if (r.ok) return t.data.url + t.filepath;
                        throw new Error(`Upload response is not ok: ${r.status}`)
                    } catch (e) {
                        throw new Error(`Error uploading image: ${e.message}`)
                    }
                }(e)
            }

            function f(e) {
                return function(e) {
                    return new URL(new URL(e).pathname, (0, n.trustedImageDomain)()).toString()
                }(e)
            }
        },
        533430(e, t, i) {
            "use strict";
            i.d(t, {
                isLineTool: () => r,
                isStudyLineTool: () => o
            });
            var s = i(478243),
                n = i(739643);

            function r(e) {
                return (0, s.isObject)(e) && "isLineTool" in e && e.isLineTool
            }

            function o(e) {
                return r(e) && (0, n.isStudyLineToolName)(e.toolname)
            }
        },
        543799(e, t, i) {
            "use strict";
            i.d(t, {
                lineToolsStudyIds: () => s
            });
            const s = {
                LineToolAnchoredVWAP: "AnchoredVWAP@tv-basicstudies",
                LineToolRegressionTrend: "RegressionTrend@tv-basicstudies",
                LineToolFixedRangeVolumeProfile: "VbPFixed@tv-basicstudies",
                LineToolVbPFixed: "VbPFixed@tv-volumebyprice"
            }; {
                const e = {
                    LineToolAnchoredVolumeProfile: "VbPAnchored@tv-basicstudies"
                };
                for (const [t, i] of Object.entries(e)) s[t] = i
            }
        },
        235976(e, t, i) {
            "use strict";
            i.d(t, {
                cloneLineTool: () => V,
                createLineTool: () => I,
                createLineToolProperties: () => R,
                createStudyLineToolProperties: () => E,
                ensureAllLineToolsLoadedForLayout: () => C,
                initAllLineToolsFromContent: () => L,
                initLineTool: () => v,
                isBrushBasedLineTool: () => D,
                isEditableTextLineTool: () => k,
                isLineTool: () => g.isLineTool,
                prepareLineToolPropertiesByOwnerSource: () => x,
                setNewToolProperties: () => S,
                supportsPhantomMode: () => A,
                tryFindStudyLineToolNameByStudyId: () => F,
                unsetNewToolProperties: () => b
            });
            var s = i(880115),
                n = i(826408),
                r = i(431172),
                o = i(48580),
                a = i(62090),
                l = i(686813),
                u = i(341456),
                c = i(739643),
                d = i(543799),
                h = i(803305),
                p = i(694177),
                m = i(136809),
                y = i(329178),
                _ = i(522399),
                g = i(533430);
            let f = null;

            function S(e, t, i) {
                return null !== f && f.tool === e && f.toolData === t || (b(!0), f = {
                    properties: R(i.backgroundTheme().spawnOwnership(), e, !i.readOnly()),
                    tool: e,
                    toolData: t
                }), f.properties
            }

            function b(e) {
                e && f ? .properties.destroy(), f = null
            }
            async function v(e) {
                await (0, y.loadMetaInfoForLinetoolIfRequired)(e);
                const t = (0, y.asLineToolName)(e);
                (0, y.isLineToolLoaded)(t) || (0, c.isLineToolName)(t) && await (0, y.loadLineTool)(t)
            }

            function w(e, t) {
                const i = "charts" in e ? e.charts : [e];
                for (const e of i) {
                    for (const i of e.panes)
                        for (const e of i.sources) t((0, _.getLineToolTypeFromState)(e));
                    e.lineToolsGroups ? .groups.forEach(e => {
                        e.tools.forEach(e => t(e))
                    })
                }
            }
            class P extends Error {
                constructor(e, t) {
                    super(`Failed to load line tool: ${e}`), this.name = "LineToolLoadError", this.toolName = e, this.originalError = t
                }
            }
            const T = (0, o.getLogger)("LineToolsSynchronizer");
            async function C(e) {
                const t = new Set,
                    i = e => {
                        (0, y.isAsyncGenericLineToolName)(e) && t.add(e)
                    };
                for (const t of e) w(t, i);
                const s = [...t],
                    n = (await Promise.allSettled(s.map(e => (0, y.ensureLineToolLoaded)(e).catch(t => {
                        throw new P(e, t)
                    })))).filter(e => "rejected" === e.status);
                n.length > 0 && n.forEach(e => {
                    const t = e.reason;
                    T.logError(`Failed to load line tool: ${t.toolName}`)
                })
            }
            async function L(e) {
                if (!e) return;
                const t = new Set;
                w(e, e => {
                    (0, c.isLineToolName)(e) && t.add(e)
                }), await Promise.all(Array.from(t).map(e => v(e)))
            }

            function I(e, t, i, s, r, o, a, l) {
                (0, n.assert)((0, c.isLineToolName)(e), "Unknown line tool: " + e);
                const u = (0, y.asLineToolName)(e);
                let d;
                if ((0, n.assert)((0, y.isLineToolLoaded)(u), `Line tool ${u} is not loaded`), r || i || null === f || f.tool !== e || (i = f.properties, b(!1)), (0, y.isAsyncStudyLineToolName)(u)) {
                    d = new((0, y.getLoadedLineTool)(u))(t, i, (0, n.ensureDefined)(s), r, o)
                } else {
                    d = new((0, y.getLoadedLineTool)(u))(t, i, r, o, l)
                }
                return d.toolname = e, b(!0), void 0 !== a && (0, p.shouldAffectUser)("DrawingCreations", m.sparseUsersTrackingCoefficient) && (0, h.trackChartDrawingCreation)(e, a), d
            }

            function x(e, t) {
                const i = (0, n.ensureNotNull)(t.symbolSource()),
                    s = i.symbolInfo(),
                    r = t.currencyOriginSource().value(),
                    o = t.unitOriginSource().value(),
                    a = s ? (0, u.extractLineToolSymbolFromSymbolInfo)(s, i.symbol()) : i.symbol();
                e.childs().symbol.setValue(a), i.model().currencyConversionEnabled() && r.isConvertedToOtherCurrency() && e.childs().currencyId.setValue(r.currency()), i.model().unitConversionEnabled() && o.isConvertedToOtherUnit() && e.childs().unitId.setValue(o.unit()), i.model().metricConversionEnabled() && e.childs().metricId.setValue(i.model().mainSeries().metric() ? ? "price"), e.childs().symbolStateVersion.setValue(l.LineToolSymbolStateVersion.CurrentVersion), e.childs().zOrderVersion.setValue(l.LineToolZOrderVersion.CurrentVersion)
            }

            function R(e, t, i, s) {
                (0,
                    n.assert)((0, c.isLineToolName)(t), `${t} should be name of the line tool`);
                const r = (0, y.asLineToolName)(t);
                if ((0, n.assert)((0, y.isLineToolLoaded)(r), `Line tool ${r} is not loaded`), (0, y.isAsyncStudyLineToolName)(r)) {
                    return (0, y.getLoadedLineTool)(r).createProperties(e, s)
                }
                return (0, y.getLoadedLineTool)(r).createProperties(e, s, i)
            }

            function E(e, t, i, s, r, o) {
                (0, n.assert)((0, c.isStudyLineToolName)(t), `${t} should be name of the study line tool`);
                const a = (0, y.asLineToolName)(t);
                if ((0, y.isAsyncStudyLineToolName)(a)) {
                    return (0, y.getLoadedLineTool)(a).createPropertiesFromStudyMetaInfoAndState(i, s, r, o, e)
                }
                throw new Error(`Property creation is not implemented for study line tool ${t}`)
            }

            function A(e) {
                (0, n.assert)((0, c.isLineToolName)(e), `${e} should be name of the line tool`);
                const t = (0, y.asLineToolName)(e);
                (0, n.assert)((0, y.isLineToolLoaded)(t), `Line tool ${t} is not loaded`);
                const i = (0, y.getLoadedLineTool)(t);
                return void 0 !== i && Boolean(i.supportPhantomMode)
            }

            function D(e) {
                return (0, g.isLineTool)(e) && (0, c.isLineDrawnWithPressedButton)(e.toolname)
            }
            const M = ["editableTextStyle", "editableText", "editableTextProperties"];

            function k(e) {
                return (0, s.default)(e) && M.every(t => t in e)
            }

            function F(e) {
                let t = null;
                return e === d.lineToolsStudyIds.LineToolRegressionTrend ? t = "LineToolRegressionTrend" : e === d.lineToolsStudyIds.LineToolVbPFixed ? t = "LineToolVbPFixed" : e === d.lineToolsStudyIds.LineToolFixedRangeVolumeProfile && (t = "LineToolFixedRangeVolumeProfile"), t
            }

            function V(e, t, i, s, o, l) {
                const u = t.toolname,
                    c = t.properties().state();
                c.intervalsVisibilities = (0, a.mergeIntervalVisibilitiesDefaults)(c ? .intervalsVisibilities);
                const d = R(e.backgroundTheme().spawnOwnership(), t.toolname, !e.readOnly(), c);
                d.childs().visible.setValue(!0);
                const h = (0, n.ensureNotNull)(t.ownerSource()),
                    p = I(u, e, d, null, void 0, void 0, o, l);
                d.childs().adjustedToSplitTime.setValueSilently(t.adjustedToSplitTime()), void 0 !== s && p.setId(s), p.supportsTargetSignature() && null !== h.signature().value() ? p.setTargetSignature(h.signature().value()) : p.setOwnerSource(h), p.toolname = u;
                const m = p.clonePositionOffset();
                if (t.isFixed()) {
                    const e = (0, n.ensureDefined)(t.fixedPoint()),
                        s = i ? e.add(new r.Point(m.xCoordOffset, m.yCoordOffset)) : e;
                    p.addFixedPoint(s)
                }
                const y = t.normalizedPoints(),
                    _ = i ? function(e, t, i) {
                        const s = (0, n.ensureNotNull)(t.priceScale()),
                            r = (0, n.ensureNotNull)(t.firstValue());
                        return e.map(e => {
                            const t = e.price,
                                n = s.priceToCoordinate(t, r) + i.yCoordOffset,
                                o = s.coordinateToPrice(n, r),
                                a = e.interval;
                            return {
                                time_t: e.time_t,
                                price: o,
                                offset: e.offset + i.barOffset,
                                interval: a
                            }
                        })
                    }(y, h, m) : y,
                    g = t.points();
                return p.restorePoints(_, g), p.cloneData && p.cloneData(t), p.recalculateStateByData && p.recalculateStateByData(), p
            }
        },
        717481(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                loadTheme: () => a
            });
            var s = i(178674),
                n = i(211039),
                r = i(784046),
                o = i(706167);
            async function a(e, t) {
                const {
                    themeName: i,
                    standardTheme: a,
                    syncState: l = !0,
                    noUndo: u = !1,
                    applyOverrides: c = !1,
                    onlyActiveChart: d = !1
                } = t, h = await (a ? Promise.resolve((0, r.getStdTheme)(i)) : (0, s.service)(n.THEMES_PROVIDER_SERVICE).loadTheme(i)), p = !a;
                if (void 0 !== h.content) {
                    const t = !a || d;
                    c && (void 0 !== (m = h.content).chartProperties && (0,
                        o.applyDefaultsOverrides)(m.chartProperties), void 0 !== m.mainSourceProperties && (0, o.applyDefaultsOverrides)(m.mainSourceProperties, void 0, !0, "mainSeriesProperties")), await e.applyTheme({
                        theme: h.content,
                        onlyActiveChart: t,
                        restoreNonThemeDefaults: p,
                        themeName: i,
                        standardTheme: a,
                        syncState: l,
                        noUndo: u
                    })
                }
                var m;
                return h
            }
        },
        94011(e, t, i) {
            "use strict";
            i.d(t, {
                magnetEnabled: () => _,
                magnetMode: () => g,
                magnetSnapsToIndicators: () => f,
                setIsMagnetEnabled: () => S,
                setMagnetMode: () => b,
                setMagnetSnapsToIndicators: () => v
            });
            var s = i(461165),
                n = i(447293),
                r = i(484175),
                o = i(729623),
                a = i(739643),
                l = i(801584);
            const u = new s.WatchedValue(!1),
                c = new s.WatchedValue(r.MagnetMode.WeakMagnet),
                d = new s.WatchedValue(!1),
                h = (0, l.modifierPressed)(),
                p = (0, l.shiftPressed)();

            function m() {
                const e = h.value();
                if (p.value() && (o.isToolEditingNow.value() || o.isToolCreatingNow.value())) return void u.setValue(!1);
                let t, i;
                if (o.activePointSelectionMode.value() === o.SelectPointMode.Replay) t = i = !1;
                else {
                    const s = o.tool.value(),
                        n = o.isStudyEditingNow.value() || o.activePointSelectionMode.value() === o.SelectPointMode.Study;
                    t = e && ((0, a.isLineToolName)(s) || o.isToolEditingNow.value() || (0, o.toolIsMeasure)(s) || n), i = (0, o.properties)().childs().magnet.value()
                }
                c.setValue(!i && t ? r.MagnetMode.StrongMagnet : (0, o.properties)().childs().magnetMode.value()), u.setValue(t ? !i : i)
            }

            function y() {
                d.setValue((0, o.properties)().childs().magnetSnapsToIndicators.value())
            }

            function _() {
                return u
            }

            function g() {
                return c
            }

            function f() {
                return d
            }

            function S(e) {
                (0, n.allowSavingDefaults)(!0), (0, o.properties)().childs().magnet.setValue(e), (0, n.allowSavingDefaults)(!1)
            }

            function b(e) {
                (0, n.allowSavingDefaults)(!0), (0, o.properties)().childs().magnetMode.setValue(e), (0, o.properties)().childs().magnet.setValue(!0), (0, n.allowSavingDefaults)(!1)
            }

            function v(e) {
                (0, n.allowSavingDefaults)(!0), (0, o.properties)().childs().magnetSnapsToIndicators.setValue(e), (0, n.allowSavingDefaults)(!1)
            }(0, o.runOnDrawingStateReady)(() => {
                (0, o.properties)().childs().magnet.subscribe(null, m), (0, o.properties)().childs().magnetMode.subscribe(null, m), (0, o.properties)().childs().magnetSnapsToIndicators.subscribe(null, y), h.subscribe(m), p.subscribe(m), o.tool.subscribe(m), o.isToolEditingNow.subscribe(m), m(), y()
            })
        },
        887467(e, t, i) {
            "use strict";
            i.d(t, {
                ModelSelection: () => c,
                selectionItemId: () => a.selectionItemId
            });
            var s = i(903919),
                n = i(942830),
                r = i(85958),
                o = i(533430),
                a = i(223383),
                l = i(482189);

            function u(e) {
                return (0, o.isLineTool)(e) && e.boundToSymbol() || (0, l.isLineToolsGroup)(e) || (0, r.isAlertLabel)(e)
            }
            class c {
                isEmpty() {
                    return 0 === this._items.length
                }
                add(e) {
                    if (this._items.length > 0 && !u(this._items[0]) && this.clear(), u(e))
                        if ((0, l.isLineToolsGroup)(e)) this._items.push(e);
                        else {
                            const t = (0, s.lowerbound)(this._items, e, (e, t) => !(0, l.isLineToolsGroup)(e) && !(0, l.isLineToolsGroup)(t) && e.zorder() < t.zorder());
                            this._items.splice(t, 0, e)
                        }
                    else this.clear(), this._items = [e];
                    this._set.add(e), this._invalidateCache()
                }
                canBeAddedToSelection(e) {
                    return 0 === this._items.length || u(this._items[0]) && u(e)
                }
                isSelected(e) {
                    return this._set.has(e)
                }
                isCustomSourceSelected(e) {
                    return this.isSelected(e)
                }
                allItems() {
                    return this._items.slice(0)
                }
                allItemsSorted() {
                    return Array.from(this._set)
                }
                allSources() {
                    return null === this._sourcesOnlyCache && (this._sourcesOnlyCache = this._items.filter(e => !(0, l.isLineToolsGroup)(e))), this._sourcesOnlyCache
                }
                dataSources() {
                    return null === this._dataSourcesCache && (this._dataSourcesCache = this._items.filter(e => !(0, l.isLineToolsGroup)(e) && (0, n.isDataSource)(e))), this._dataSourcesCache
                }
                lineDataSources() {
                    return null === this._lineSourcesCache && (this._lineSourcesCache = this._items.filter(o.isLineTool)), this._lineSourcesCache
                }
                customSources() {
                    return null === this._customSourcesCache && (this._customSourcesCache = this._items.filter(e => !(0, l.isLineToolsGroup)(e) && !(0, n.isDataSource)(e))), this._customSourcesCache
                }
                lineToolGroups() {
                    return null === this._lineSourcesGroupsCache && (this._lineSourcesGroupsCache = this._items.filter(l.isLineToolsGroup)), this._lineSourcesGroupsCache
                }
                checkLineToolAndGroupSelection() {
                    this._items.forEach(e => (0, o.isLineTool)(e) && e.calcIsActualSymbol());
                    const e = e => !(0, o.isLineTool)(e) && !(0, l.isLineToolsGroup)(e) || e.isActualSymbol();
                    this._items.forEach(t => {
                        e(t) || this._set.delete(t)
                    }), this._items = this._items.filter(e), this._invalidateCache()
                }
                remove(e) {
                    this._items = this._items.filter(t => t !== e), this._set.delete(e), this._invalidateCache()
                }
                removeByIds(e) {
                    const t = [];
                    for (const i of this._items) e.has((0, a.selectionItemId)(i)) ? this._set.delete(i) : t.push(i);
                    this._items = t, this._invalidateCache()
                }
                clear() {
                    this._items = [], this._set.clear(), this._invalidateCache()
                }
                _invalidateCache() {
                    this._customSourcesCache = null, this._dataSourcesCache = null, this._lineSourcesCache = null, this._lineSourcesGroupsCache = null, this._sourcesOnlyCache = null
                }
                constructor() {
                    this._items = [], this._set = new Set, this._dataSourcesCache = null, this._customSourcesCache = null, this._lineSourcesCache = null, this._lineSourcesGroupsCache = null, this._sourcesOnlyCache = null
                }
            }
        },
        917651(e, t, i) {
            "use strict";
            i.d(t, {
                getDefaultResolution: () => a,
                getResolutionByChartStyle: () => l,
                setLastUsedResolution: () => o
            });
            var s = i(613923),
                n = i(23132),
                r = i(441035);

            function o(e) {
                s.Interval.isValid(e) && (s.Interval.isRange(e) ? r.setValue("chart.lastUsedRangeResolution", e) : r.setValue("chart.lastUsedTimeBasedResolution", e))
            }

            function a(e) {
                return e ? "100R" : "1D"
            }

            function l(e, t, i, o = null) {
                const a = (0, n.isRangeStyle)(e),
                    l = s.Interval.isRange(t);
                if (!a && l) return function(e) {
                    const t = r.getValue("chart.lastUsedTimeBasedResolution");
                    if (void 0 !== t && s.Interval.isTimeBased(t)) return t;
                    let i = "1D";
                    for (const t of e) {
                        const e = s.Interval.parse(t);
                        if (e.isTimeBased()) {
                            const t = e.value();
                            if ("1D" === t) return t;
                            i = t
                        }
                    }
                    return i
                }(i);
                if (a && !l) {
                    const e = function(e) {
                        const t = r.getValue("chart.lastUsedRangeResolution");
                        if (void 0 !== t && s.Interval.isRange(t)) return t;
                        let i = "100R";
                        for (const t of e) {
                            const e = s.Interval.parse(t);
                            if (e.isRange()) {
                                const t = e.value();
                                if ("100R" === t) return t;
                                i = t
                            }
                        }
                        return i
                    }(i);
                    return e
                }
                return t
            }
        },
        141312(e, t, i) {
            "use strict";
            i.d(t, {
                Series: () => Ht
            });
            var s = i(167502),
                n = i(826408),
                r = i(461165),
                o = i(122626),
                a = i(478243),
                l = i(478316),
                u = i(722938),
                c = i(48580),
                d = i(613923),
                h = i(217981),
                p = i(317701),
                m = i(79046),
                y = i(766848),
                _ = i(62390),
                g = i(330125),
                f = i(117746),
                S = i(656032),
                b = i(508956),
                v = i(762304),
                w = i(227406),
                P = i(840425),
                T = i(751727),
                C = i(630055),
                L = i(441056),
                I = i(488242),
                x = i(230487),
                R = i(780207),
                E = i(722562),
                A = i(341456),
                D = i(527755),
                M = i(23132),
                k = i(171462),
                F = i(761225),
                V = i(292676),
                O = i(167586),
                B = i(489823),
                N = i(747427),
                W = i(802774),
                $ = i(407807),
                U = i(702402),
                z = i(240323),
                H = i(717928),
                j = i(839065),
                K = i(493879),
                q = i(405350),
                G = i(71002),
                Y = i(531517),
                Q = i(711148),
                X = i(116528),
                Z = i(120679),
                J = i(61664),
                ee = i(295123),
                te = i(895453),
                ie = i(122993),
                se = i(471214),
                ne = i(746308),
                re = i(871831),
                oe = i(313675),
                ae = i(184640),
                le = i(415376),
                ue = i(104865),
                ce = i(891837),
                de = i(657673),
                he = i(44681),
                pe = i(345228),
                me = i(193389),
                ye = i(209810),
                _e = i(696342),
                ge = i(557640),
                fe = i(957808),
                Se = i(242961),
                be = i(295651),
                ve = i(295045),
                we = i(14576),
                Pe = i(565952),
                Te = i(702431),
                Ce = i(516222),
                Le = i(678903),
                Ie = i(653998),
                xe = i(38152),
                Re = i(938284),
                Ee = i(556403),
                Ae = i(353730),
                De = i(327937),
                Me = i(915349),
                ke = i(995984),
                Fe = i(928731),
                Ve = i(994836),
                Oe = i(393614),
                Be = i(708262),
                Ne = i(917651),
                We = i(85063),
                $e = i(595236),
                Ue = i(613700),
                ze = i(989309),
                He = i(336625),
                je = i(896648),
                Ke = i(526372),
                qe = i(194450),
                Ge = i(365325),
                Ye = i(756067),
                Qe = i(761505),
                Xe = i(7681),
                Ze = i(793483),
                Je = i(961710),
                et = i(598093),
                tt = i(311337),
                it = i(700213),
                st = i(865323),
                nt = i(386909),
                rt = i(693722),
                ot = i(600787),
                at = i(713438),
                lt = i(912759),
                ut = i(813992),
                ct = i(36622),
                dt = i(612123),
                ht = i(546881),
                pt = i(654399),
                mt = i(608996),
                yt = i(881395),
                _t = i(384322),
                gt = i(546798),
                ft = i(381785),
                St = i(533430),
                bt = i(999053),
                vt = i(825696),
                wt = i(258130),
                Pt = i(568110),
                Tt = i(120263),
                Ct = i(768304),
                Lt = i(821213),
                It = i(965735),
                xt = i(28768),
                Rt = i(921679);
            const Et = (0, v.isFeaturesetEnabled)("price_scale_always_last_bar_value"),
                At = (0, v.isFeaturesetEnabled)("display_data_mode"),
                Dt = !(0, v.isFeaturesetEnabled)("hide_series_legend_item"),
                Mt = (0, v.isFeaturesetEnabled)("hide_price_scale_global_last_bar_value"),
                kt = (0, v.isFeaturesetEnabled)("no_bars_status"),
                Ft = (0, v.isFeaturesetEnabled)("charting_library_debug_mode"),
                Vt = (0, v.isFeaturesetEnabled)("chart_style_hilo_last_price"),
                Ot = (0, c.getLogger)("Chart.Series"),
                Bt = He.lastDayChangeAvailable && Ye.isAnyMobile || He.alwaysShowLastPriceAndLastDayChange;
            let Nt = !1;
            const Wt = {
                countdownEnabled: !0,
                lastPriceAnimationEnabled: !0
            };

            function $t(e, t, i) {
                return void 0 === t ? null : `${e}=${t} (${i?"changed":"unchanged"})`
            }

            function Ut(e) {
                const t = e.state();
                return t.data.forEach(e => e.value.splice(7, 1)), t
            }

            function zt(e) {
                const {
                    seriesStatus: t,
                    additionalStudyStatus: i
                } = e;
                if (W.seriesLoadingStatuses.has(t)) return N.Status.Loading;
                if (i) {
                    if (t !== N.Status.InvalidSymbol && i.type === bt.StudyStatusType.Error) return N.Status.CalculationError;
                    if (W.seriesReadyStatuses.has(t) && (i.type === bt.StudyStatusType.Loading || i.type === bt.StudyStatusType.Undefined)) return N.Status.Loading
                }
                return t
            }
            class Ht extends C.PriceDataSource {
                setId(e) {
                    super.setId(e), (0, _e.getPersistentLogger)() ? .addPersistentLogEntry(`Set series Id to ${e}`, c.LOGLEVEL.INFO, "chart.series")
                }
                supportsConflatedChunks() {
                    return !0
                }
                conflatedChunks(e, t) {
                    return this.data().conflatedChunks(e, t)
                }
                isBondDataRestricted() {
                    return this._isBondDataRestricted
                }
                seriesErrorMessage() {
                    const {
                        seriesStatus: e,
                        additionalStudyStatus: t
                    } = this._status.value();
                    return this.isFailed() ? this._seriesErrorMessage : W.seriesLoadingStatuses.has(e) ? null : t ? .type === bt.StudyStatusType.Error ? (0, vt.convertStudyStatusToString)({
                        type: bt.StudyStatusType.Error,
                        errorDescription: t.errorDescription
                    }, !0) : null
                }
                destroy() {
                    this._lastSplits.destroy(), this._seriesStatus.destroy(), this._quotesProvider.quotesUpdate().unsubscribeAll(this), this._quotesProvider.destroy(), this._marketStatusQuotesProvider ? .destroy(), this.clearGotoDateResult(), this._legendView.destroy(), this._floatingTooltipView.destroy(), this._marketStatusModel.destroy(), this._model.symbolAliasService() ? .onAliasChanged().unsubscribeAll(this), this._aliasSymbolInfo ? .release(), this._studyBindingsLoader ? .destroy(), this._studyBindings ? .destroy(), this._studyBindings = null, this._dataUpdatedModeModel ? .destroy(), this._dataProblemModel.destroy(), this._delayStatusPaneView ? .destroy(), this._paneView && this._paneView.destroy && this._paneView.destroy(), this._loadTimeTracker ? .destroy(), this._seriesSource.destroy(), this._quotesProvider.quotesUpdate().unsubscribeAll(this), this._model.timeScale().visibleBarsStrictRangeChanged().unsubscribeAll(this), this._unsubscribeRestartToSessionIdChange(), this._paramsNotApplicableForReplay.destroy(), this._onTimeFrameApplied.destroy(), this._deferredDestroyed.resolve(), this._properties.destroy(), this._isInReplay.destroy(), this._availableUnits.destroy(), this._symbolResolvingActive.unsubscribe(this._realignLineToolsBound), (0, v.isFeaturesetEnabled)("alerts") && this._symbolResolvingActive.unsubscribe(this._updateAlertCreationAvailableBound), this._intervalChanged.destroy(), this._intradayRestricted.destroy(), null !== this._countdownUpdateTimer && (this._model.clearInterval(this._countdownUpdateTimer), this._countdownUpdateTimer = null), super.destroy()
                }
                barColorer() {
                    if (this._barColorerCache) return this._barColorerCache;
                    let e = null;
                    const t = this._model.panes();
                    for (let i = t.length - 1; i >= 0; i--) {
                        const s = t[i].dataSources().filter(pt.isStudy).filter(e => e.hasBarColorer() && !e.isSourceHidden()).sort((e, t) => e.zorder() - t.zorder());
                        for (let t = 0; t < s.length; t++) {
                            const i = (0, n.ensureNotNull)(s[t].barColorer());
                            null === e ? e = i : e.pushBackBarColorer(i)
                        }
                    }
                    return null === e ? e = new ht.SeriesBarColorer(this) : e.pushBackBarColorer(new ht.SeriesBarColorer(this)), this._barColorerCache = e, e
                }
                createPaneView() {
                    this._paneView = null, this._projectionBarsPaneView = null, this._waterlineView = null, this._priceLineView = this.hasClosePrice() ? new $e.SeriesPriceLinePaneView(this) : null;
                    const e = this._properties.childs().style.value();
                    switch (e) {
                        case W.ChartStyle.Bar:
                            this._paneView = new Xe.SeriesBarsPaneView(this, this._model);
                            break;
                        case W.ChartStyle.VolFootprint:
                        case W.ChartStyle.VolCandle:
                        case W.ChartStyle.Candle:
                            this._paneView = new Ze.SeriesCandlesPaneView(this, this._model, e === W.ChartStyle.VolFootprint ? Je.volumeFootprintCandleScaleCoeff : void 0);
                            break;
                        case W.ChartStyle.Line:
                        case W.ChartStyle.TPO:
                        case W.ChartStyle.LineWithMarkers:
                        case W.ChartStyle.Stepline:
                            this._paneView = new et.SeriesLinePaneView(this, this._model);
                            break;
                        case W.ChartStyle.Area:
                            this._paneView = new tt.SeriesAreaPaneView(this, this._model);
                            break;
                        case W.ChartStyle.HLCArea:
                            this._paneView = new it.SeriesHLCAreaPaneView(this, this._model);
                            break;
                        case W.ChartStyle.HeikinAshi:
                            this._paneView = new st.SeriesHeikenAshiPaneView(this, this._model);
                            break;
                        case W.ChartStyle.HollowCandle:
                            this._paneView = new nt.SeriesHollowCandlesPaneView(this, this._model);
                            break;
                        case W.ChartStyle.Column:
                            this._paneView = new Qe.SeriesColumnsPaneView(this, this._model);
                            break;
                        case W.ChartStyle.Baseline:
                            {
                                this._paneView = new rt.SeriesBaselinePaneView(this, this._model);
                                const e = this._properties.childs().baselineStyle.childs();this._waterlineView = new Ue.SeriesWaterlinePaneView({
                                    paneHeight: () => this.priceScale().height(),
                                    color: () => e.baselineColor.value(),
                                    baseLevelPercentage: () => e.baseLevelPercentage.value()
                                });
                                break
                            }
                        case W.ChartStyle.HiLo:
                            this._paneView = new ze.SeriesHiLoPaneView(this, this._model);
                            break;
                        case W.ChartStyle.HLCBars:
                            this._paneView = new Lt.SeriesHLCBarsPaneView(this, this._model)
                    }
                    switch (e) {
                        case W.ChartStyle.Renko:
                            this._paneView = new je.SeriesRenkoPaneView(this, this._model), this._projectionBarsPaneView = new je.SeriesProjectionRenkoPaneView(this, this._model);
                            break;
                        case W.ChartStyle.LineBreak:
                            this._paneView = new Ke.SeriesPriceBreakPaneView(this, this._model), this._projectionBarsPaneView = new Ke.SeriesProjectionPriceBreakPaneView(this, this._model);
                            break;
                        case W.ChartStyle.Kagi:
                            this._paneView = new qe.SeriesKagiPaneView(this, this._model), this._projectionBarsPaneView = new qe.SeriesProjectionKagiPaneView(this, this._model);
                            break;
                        case W.ChartStyle.PnF:
                            this._paneView = new Ge.SeriesPnFPaneView(this, this._model), this._projectionBarsPaneView = new Ge.SeriesProjectionPnFPaneView(this, this._model)
                    }
                    if (e === W.ChartStyle.Range && (this._properties.childs().rangeStyle.childs().barStyle.value() === _t.RangeBarStyle.Bars ? (this._paneView = new Xe.SeriesBarsPaneView(this, this._model), this._projectionBarsPaneView = new ve.SeriesProjectionRangeBarsPaneView(this, this._model)) : (this._paneView = new Ze.SeriesCandlesPaneView(this, this._model), this._projectionBarsPaneView = new ve.SeriesProjectionRangeCandlesPaneView(this, this._model))), e === W.ChartStyle.SVP && (this._paneView = me.EmptyPaneView.instance()), null === this._paneView) throw Error("Unknown chart style assigned: " + e)
                }
                properties() {
                    return this._properties
                }
                zorder() {
                    return 0
                }
                quotesProvider() {
                    return this._quotesProvider
                }
                currentSession() {
                    return this._currentSession
                }
                syncModel() {
                    if (!this._syncModel) {
                        const e = this.symbolInfo(),
                            t = this.interval();
                        if (!e || !t) return null;
                        this._syncModel = new K.SyncModel(e, t)
                    }
                    return this._syncModel
                }
                labelPaneViews() {
                    return this._labelPaneViews
                }
                topPaneViews() {
                    const e = [];
                    if (null !== this._gotoDateView && e.push(this._gotoDateView), this._lastPriceAnimationActive) {
                        const t = this._lineStyleLastPriceCirclePaneView;
                        t.animationActive() && setTimeout(() => this._model.invalidate(Me.InvalidationMask.cursor()), 0), t.invalidateStage(), e.push(t)
                    }
                    return 0 !== e.length ? e : null
                }
                paneViews(e) {
                    if (!this.properties().childs().visible.value() || !this._model.isSnapshot() && !this._wasCompletedBefore()) return null;
                    const t = e === this._model.paneForSource(this),
                        i = t ? [(0, n.ensureNotNull)(this._baseHorizontalLineView), (0, n.ensureNotNull)(this._paneView)] : [];
                    if (i.push(...this._studyBindings ? .paneViews(e) ? ? []), t) {
                        if (this.style() !== W.ChartStyle.VolFootprint && this._delayStatusPaneView && !this.isInReplay().value()) {
                            const e = this._delayStatusPaneView.get();
                            e && (e.setBarsProvider(this._projectionBarsPaneView), i.push(e))
                        }
                        this._endOfDataPaneView && i.push(this._endOfDataPaneView), this._futureBarsPaneView && i.push(this._futureBarsPaneView), this._projectionBarsPaneView && i.push(this._projectionBarsPaneView), null !== this._waterlineView && i.push(this._waterlineView), i.push((0, n.ensureNotNull)(this._prevClosePriceLineView)), null !== this._priceLineView && i.push(this._priceLineView), window.TradingView.printing && this._lastPriceAnimationActive && (this._lineStyleLastPriceCirclePaneView.stopAnimation(), i.push(this._lineStyleLastPriceCirclePaneView)), i.push(...this._highLowAvgPaneViews), i.push(...this._averagePaneViews)
                    }
                    return i
                }
                widgetSideAreaViews(e) {
                    return this._studyBindings ? .widgetSideAreaViews(e) ? ? null
                }
                priceAxisViews(e, t) {
                    return e.findTargetPriceAxisViews(this, t, this._priceAxisViews, this._priceLineAxisViews)
                }
                clearHighLowPriceCache() {
                    this._highLowPriceCache.clear()
                }
                clearAveragePriceCache() {
                    this._averagePriceCache.clear()
                }
                priceScale() {
                    return (0, n.ensureNotNull)(this._priceScale)
                }
                setPriceScale(e) {
                    this._priceScale !== e && (this._priceScaleAboutToBeChanged.fire(), this._priceScale = e, this._properties.removeProperty("priceAxisProperties"), this._properties.addChild("priceAxisProperties", e.properties()), this._properties.childs().priceAxisProperties.fireChanged(), (0, b.emit)("series_event", "price_scale_changed"), this._priceScaleChanged.fire(e))
                }
                priceScaleChanged() {
                    return this._priceScaleChanged
                }
                priceScaleAboutToBeChanged() {
                    return this._priceScaleAboutToBeChanged
                }
                applyPreferences(e) {
                    const t = (0, a.clone)(e);
                    this.priceScale().setMode({
                        autoScale: t.priceAxisProperties.autoScale,
                        percentage: t.priceAxisProperties.percentage,
                        log: t.priceAxisProperties.log,
                        lockScale: t.priceAxisProperties.lockScale
                    }), this.setChartStyleWithIntervalIfNeeded(t.style);
                    const {
                        style: i,
                        interval: s,
                        ...n
                    } = t;
                    this._properties.mergePreferences(n), this._properties.saveDefaults(), this.createPaneView(), this.invalidateBarStylesCache()
                }
                disconnect() {
                    this._withStudyBindings(e => e.stop()), this._seriesSource.stop(), this._predictBars = 0, this._isFullSessionFutureTickmarksMode = !1, this._updateStatus({ ...this._status.value(),
                        seriesStatus: N.Status.Offline
                    })
                }
                isStarted() {
                    return this._seriesSource.isStarted()
                }
                isCompleted() {
                    return this._seriesCompleted
                }
                restart(e) {
                    if (this._status.value().seriesStatus === N.Status.Snapshot) return;
                    this._areStudiesStoppedForRestrictedBond = !1;
                    let t = null;
                    this._pendingTimeRange && (t = this._pendingTimeRange, this._seriesSource.isStarted() || (this._seriesSource.setTimeframe(t), this._pendingTimeRange = null));
                    const i = this._properties.childs().interval.value();
                    const s = (0,
                            g.getServerInterval)(i),
                        n = this._getResolvingSymbolObject();
                    this._seriesSource.canModifySeries(n, s) ? (this._seriesLoaded = !1, this._seriesCompleted = !1, this._lastCompleteFlags = null, this._awaitingFirstData = !0, this._onRestarted.fire(), this._isBondDataRestricted = !1, this._setStatus(N.Status.Resolving), this._updateSymbolInfo(null), d.Interval.isEqual(i, this._prevRequestedInterval) || this._notifyIntervalChanged(i), e || this._removeReplaySubscriber(), this._modifyReplaySeries(this.getReplaySymbolString(), i), this._onTimeFrameApplied.fire(t), this._data = null, this.model().recalcVisibleRangeStudies(L.RecalcVisibleRangeStudiesReason.SeriesRestart), this._seriesSource.modifySeries(n, s, t), this._seriesSource.isStarted() || this._seriesSource.start(), this._prevRequestedInterval = this.interval(), this._pendingTimeRange = null, this._withStudyBindings(e => e.restart()), this.updateAllViews((0, Oe.sourceChangeEvent)(this.id())), this._model.lightUpdate()) : this._seriesSource.isStarted() || (this._updateSymbolInfo(null), this._seriesSource.start(), this._withStudyBindings(e => e.restart()))
                }
                isSymbolInvalid() {
                    return this._status.value().seriesStatus === N.Status.InvalidSymbol
                }
                getSymbolString() {
                    return (0, Ee.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject(), !0)
                }
                getReplaySymbolString() {
                    return (0, Ee.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject({
                        skipSavedMetric: !0,
                        skipDefaultSession: !0
                    }), !0)
                }
                getAlertSymbolString() {
                    return (0, Ee.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject({
                        overriddenSymbol: this.actualSymbol(),
                        doNotAddUnsupportedOnCurrentSymbolFields: !0,
                        skipSavedMetric: !0
                    }), !0)
                }
                getAlertProSymbolString() {
                    return (0, Ee.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject({
                        overriddenSymbol: this.proSymbol(),
                        doNotAddUnsupportedOnCurrentSymbolFields: !0,
                        skipSavedMetric: !0
                    }), !0)
                }
                getQuotesSymbolString() {
                    return (0, Ee.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getExtendedSymbolObject({
                        skipMetric: !0
                    }), !0)
                }
                invalidateBarStylesCache(e) {
                    Ot.logDebug("Invalidate style cache starting from " + e), this._clearStylePlot(this.bars(), e), this._clearStylePlot(this.nsBars())
                }
                isLoading() {
                    return W.seriesLoadingStatuses.has(this.statusWV().value())
                }
                isFailed() {
                    const e = this.status();
                    return e === N.Status.Error || e === N.Status.InvalidSymbol || e === N.Status.NoBars || e === N.Status.UnsupportedResolution || e === N.Status.CalculationError
                }
                isStatusError() {
                    return this.status() === N.Status.Error
                }
                unsupportedResolutionState() {
                    return this._unsupportedResolutionState.readonly()
                }
                actualSymbol() {
                    return (0, F.actualSymbol)(this.symbolInfo(), this.symbol())
                }
                proSymbol() {
                    return (0, F.proSymbol)(this.symbolInfo(), this.symbol())
                }
                onStyleChanged() {
                    return this._onStyleChanged
                }
                style() {
                    return this.properties().childs().style.value()
                }
                setStyle(e) {
                    this.setSymbolParams({
                        style: e
                    })
                }
                isRangeBasedStyle() {
                    return (0, M.isRangeBasedStyle)(this.style())
                }
                symbolSameAsCurrent(e) {
                    return this.symbol() === e || (0, Re.symbolSameAsCurrent)(e, this.symbolInfo())
                }
                symbolSameAsResolved(e) {
                    return this._model.isSnapshot() ? this.symbolSameAsCurrent(e) : this._seriesSource.symbolSameAsResolved(e)
                }
                status() {
                    return this._seriesStatus.value()
                }
                statusWV() {
                    return this._seriesStatus
                }
                compositeStatusVW() {
                    return this._status
                }
                symbol() {
                    return this.properties().childs().symbol.value()
                }
                symbolOrAlias() {
                    const e = this.symbol(),
                        t = this._model.symbolAliasService() ? .getAliasByProName(e);
                    return t ? .aliasName ? ? e
                }
                symbolChanged() {
                    return this.properties().childs().symbol
                }
                seriesSource() {
                    return this._seriesSource
                }
                symbolInfo() {
                    return this._symbolInfo.value()
                }
                aliasSymbolInfo() {
                    return (this._aliasSymbolInfo ? ? this._symbolInfo).value()
                }
                symbolInfoWV() {
                    return this._symbolInfo.readonly()
                }
                lastSplits() {
                    return this._lastSplits
                }
                overrideLastSplits(e) {
                    this._overriddenLastSplits.setValue(e)
                }
                symbolResolved() {
                    return this.dataEvents().symbolResolved()
                }
                symbolResolvingActive() {
                    return this._symbolResolvingActive
                }
                symbolHibernated() {
                    return this._seriesAlwaysFalseHibernatedVW
                }
                getSymbolName() {
                    return this.symbolInfo() ? .name ? ? ""
                }
                firstValue() {
                    const e = this._firstBarRow();
                    if (null === e) return null;
                    const t = this._barFunction(e.value, x.BarFunctionTargetValue.FirstPrice);
                    return (0, X.resolveBaseValue)(t, this.data(), e.index, this._readFirstPrice)
                }
                firstBar() {
                    return this._firstBarRow() ? .value ? ? null
                }
                formatter(e = !0) {
                    return e ? this._formatter : this._ignoreMinMoveFormatter
                }
                defaultFormatter() {
                    return this._defaultFormatter
                }
                priceStep(e = !0) {
                    return e ? this._priceStep : this._ignoreMinMovePriceStep
                }
                bars() {
                    return this.data().bars()
                }
                nsBars() {
                    return this.data().nsBars()
                }
                interval() {
                    return this.properties().childs().interval.value()
                }
                setInterval(e) {
                    this.setSymbolParams({
                        interval: e
                    })
                }
                intervalObj() {
                    return this._intervalObj.readonly()
                }
                prevClose() {
                    const e = this.priceScale();
                    if (e.isEmpty() || this.data().isEmpty()) return null;
                    const t = this.quotes(),
                        i = this.firstValue();
                    if (null === t || null === i) return null;
                    const s = t.prev_close_price;
                    return void 0 === s ? null : {
                        coordinate: e.priceToCoordinate(s, i),
                        formattedPricePercentage: e.formatPricePercentage(s, i, {
                            signPositive: !0
                        }),
                        formattedPriceAbsolute: e.formatPriceAbsolute(s),
                        formattedPriceIndexedTo100: e.formatPriceIndexedTo100(s, i)
                    }
                }
                priceLineColor(e) {
                    return this.properties().childs().priceLineColor.value() || e
                }
                hasClosePrice() {
                    return Vt || this.properties().childs().style.value() !== W.ChartStyle.HiLo
                }
                lastValueData(e, t, i) {
                    const s = {
                            noData: !0
                        },
                        n = this.priceScale();
                    if (this.model().timeScale().isEmpty() || n.isEmpty() || this.data().isEmpty()) return s;
                    const r = this.model().timeScale().visibleBarsStrictRange(),
                        o = this.firstValue();
                    if (null === r || null === o) return s;
                    let a, l;
                    if (t) {
                        const e = this.data().bars().last();
                        if (null === e) return s;
                        a = e.value, l = e.index
                    } else {
                        const e = this.data().bars().search(r.lastBar(), y.PlotRowSearchMode.NearestLeft);
                        if (null === e) return s;
                        a = e.value, l = e.index
                    }
                    const u = (void 0 !== e ? a[e] : this._barFunction(a, x.BarFunctionTargetValue.LastValuePrice)) ? ? NaN,
                        c = this.barColorer().barStyle(l, !1),
                        d = n.priceToCoordinate(u, o),
                        h = { ...n.getFormattedValues(u, o, !0),
                            noData: !1,
                            color: c.barColor,
                            coordinate: d,
                            index: l
                        };
                    return i && (h.price = u), h
                }
                isDWM() {
                    return this.intervalObj().value().isDWM()
                }
                isPulse() {
                    const e = this.symbolInfo();
                    return null !== e && (e.resolutions ? ? []).length > 0
                }
                data() {
                    return this._data ? ? this._seriesSource.data()
                }
                clearData() {
                    (0, n.assert)(null === this._data, "Cannot clear loaded data"), this._withStudyBindings(e => e.clearData()), this._seriesSource.clearData()
                }
                nearestData(e, t) {
                    return this.data().search(e, t) ? ? void 0
                }
                nearestIndex(e, t) {
                    return this.nearestData(e, t) ? .index
                }
                nearestValue(e, t, i) {
                    const s = this.nearestData(e, i);
                    return s ? .value[t] ? ? void 0
                }
                onSymbolIntervalChanged() {
                    return this._symbolIntervalChanged
                }
                priceScalePosition() {
                    const e = this.model().paneForSource(this);
                    if (null === e) return "no-scale";
                    const t = e.priceScalePosition(this.priceScale());
                    return "overlay" === t ? "no-scale" : t
                }
                firstBarTime() {
                    const e = this.data().first();
                    return null === e ? null : e.value[x.SeriesPlotIndex.Time]
                }
                onIntervalChanged() {
                    return this._intervalChanged
                }
                onStatusChanged() {
                    return this._onStatusChanged
                }
                intradayRestricted() {
                    return this._intradayRestricted
                }
                onRestarted() {
                    return this._onRestarted
                }
                fixLastBar(e) {
                    if (!this._futureBarsPaneView) {
                        const t = this.bars().lastIndex();
                        t && (this._futureBarsPaneView = new ae.FutureBarsPaneView(this.model().timeScale(), this, t, e))
                    }
                }
                requestFutureTickmarks(e, t = !1) {
                    const i = t && e > 500 && !this._isFullSessionFutureTickmarksMode;
                    !W.seriesReadyStatuses.has(this._status.value().seriesStatus) || !i && this._predictBars >= e || (i && (this._isFullSessionFutureTickmarksMode = !0, this._seriesSource.setFutureTickmarksMode(m.FutureTickmarsMode.FullSingleSession)), this._predictBars = Math.max(this._predictBars, e), this._seriesSource.requestMoreTickmarks(this._predictBars))
                }
                requestMoreData(e) {
                    if (!W.seriesReadyStatuses.has(this._status.value().seriesStatus)) return;
                    if (this._model.timeScale().isEmpty()) return;
                    const t = this._model.timeScale().visibleBarsStrictRange();
                    if (null === t) return;
                    if (0 === this.bars().size()) return;
                    if (this.requestFutureTickmarks(t.lastBar() - (0, n.ensureNotNull)(this.data().last()).index), !this._requestMoreDataAvailable) return;
                    const i = (0, n.ensureNotNull)(this.bars().firstIndex()),
                        s = e || Math.max(i - t.firstBar(), i - (this._studyBindings ? .requestMoreDataIndex() ? ? i));
                    if (s <= 0) return;
                    if (!Number.isFinite(s)) return void Ot.logWarn("requestMoreData: invalid bar count: " + s + ", visible bars: [" + t.firstBar() + ", " + t.lastBar() + "], last index: " + (0, n.ensureNotNull)(this.data().last()).index + ", predicted bars: " + this._predictBars + ", required bars:" + e);
                    this._requestMoreDataAvailable = !1;
                    const r = this._colorOnPrevBar() ? 2 : 0;
                    this._seriesSource.requestMoreData(s + r), this._setStatus(N.Status.Loading)
                }
                isNeedRestart(e) {
                    return this._status.value().seriesStatus !== N.Status.Snapshot && (void 0 === e && (e = this.properties().childs().style.value()), (0, k.styleChangeRequiresRestart)(this._prevChartStyle, e))
                }
                isStyleSupported(e) {
                    return !this.isInReplay().value() || (0, k.isStyleSupportedForReplay)(e)
                }
                sessionId() {
                    return this.properties().childs().sessionId.value()
                }
                sessionIdChanged() {
                    return this._sessionIdChanged
                }
                sessionsTracker() {
                    return this._sessionsTracker
                }
                priceRange(e) {
                    const t = this._priceScale;
                    if (this.data().isEmpty() || !t) return null;
                    const {
                        startTimePoint: i,
                        endTimePoint: s
                    } = e;
                    if (t.isLockScale()) {
                        const e = this._model.mainSeriesScaleRatio();
                        if (null !== e) {
                            const i = t.internalHeight() / (this.model().timeScale().barSpacing() / e),
                                r = (0, n.ensureNotNull)(this.data().search(s, y.PlotRowSearchMode.NearestLeft)).value,
                                o = ((0, n.ensure)(r[x.SeriesPlotIndex.High]) + (0, n.ensure)(r[x.SeriesPlotIndex.Low])) / 2;
                            return new R.PriceRange(o - .5 * i, o + .5 * i)
                        }
                    }
                    const r = this.priceSource();
                    let o, a, l;
                    if (null !== r ? (o = this.data().bars().minMaxOnRangeCached(i, s, [{
                            name: r,
                            offset: 0
                        }]), a = this.data().nsBars().minMaxOnRangeCached(i, s, [{
                            name: r,
                            offset: 0
                        }])) : (o = this.data().bars().minMaxOnRangeCached(i, s, [{
                            name: "low",
                            offset: 0
                        }, {
                            name: "high",
                            offset: 0
                        }]), a = this.data().nsBars().minMaxOnRange(i, s, [{
                            name: "low",
                            offset: 0
                        }, {
                            name: "high",
                            offset: 0
                        }])), o = (0, p.mergeMinMax)(o, a), null === o) return null;
                    if (o.min === o.max) {
                        const e = 5 / (this.symbolInfo() ? .pricescale ? ? 100);
                        l = new R.PriceRange(o.min - e, o.max + e)
                    } else l = new R.PriceRange(o.min, o.max);
                    return t.isLog() ? new R.PriceRange(t.priceToLogical(l.minValue()), t.priceToLogical(l.maxValue())) : l
                }
                autoScaleInfo(e) {
                    let t = {
                        range: this.priceRange(e),
                        topPixelMargin: this._paneView ? .topPixelMargin ? .(),
                        bottomPixelMargin: this._paneView ? .bottomPixelMargin ? .()
                    };
                    if (!e.scaleSeriesOnly) {
                        const i = this._model.allStudies().filter(e => e.isVisible()),
                            s = (e, t) => void 0 === e ? t : void 0 === t ? e : Math.max(e, t),
                            n = i.map(t => t.autoScaleInfo({ ...e,
                                forceOverlayOnly: !0
                            }));
                        this._studyBindings && n.push(...this._studyBindings.autoScaleInfos(e));
                        const r = (e, t) => ({
                            range: e.range ? t.range ? e.range.merge(t.range) : e.range : t.range,
                            topPixelMargin: s(e.topPixelMargin, t.topPixelMargin),
                            bottomPixelMargin: s(e.bottomPixelMargin, t.bottomPixelMargin)
                        });
                        t = n.reduce(r, t)
                    }
                    return t
                }
                onChartStyleChanged() {
                    if (this._updateBarFunction(), this.isNeedRestart()) {
                        const e = this._saveLeftEdgeIfRequired(!1);
                        this.data().clear();
                        const t = (0, k.isStyleSupportedForReplay)(this.style());
                        this.isInReplay().value() && !t && this._removeReplaySubscriber(), e || this.model().timeScale().scrollToRealtime(!1), this.restart(t)
                    }
                    const e = this.properties();
                    this._prevChartStyle !== e.childs().style.value() && this._withStudyBindings(e => e.syncStudy(this.style())), this._prevChartStyle = e.childs().style.value(), this._onStyleChanged.fire(e.childs().style.value()), this.invalidateBarStylesCache(), this._updateLastPriceAnimationActive(), this._styleToRecover ? .originalStyle !== this.style() && (this._styleToRecover = null), this._updateTimeScaleTimePointWeights()
                }
                setChartStyleWithIntervalIfNeeded(e, t) {
                    const i = this.interval(),
                        s = t ? ? (0, Ne.getResolutionByChartStyle)(e, i, this._model.defaultResolutions(), this.symbolInfo()),
                        n = d.Interval.isEqual(s, i);
                    this.setSymbolParams({
                        interval: n ? void 0 : s,
                        style: e
                    })
                }
                getInputsProperties() {
                    const e = this._properties.child(`${this.getStyleShortName()}Style`);
                    return e ? .childs().inputs ? ? new E.Property
                }
                getInputsInfoProperties() {
                    const e = this._studyBindings ? .getInputsInfoProperties();
                    if (e) return e;
                    const t = this._properties.child(`${this.getStyleShortName()}Style`);
                    return t ? .childs().inputInfo ? ? new E.Property
                }
                getSourceIcon() {
                    return {
                        type: "loadSvg",
                        svgId: `series.${this.style()}`
                    }
                }
                onSourceIconChanged() {
                    return this._onStyleChanged
                }
                purgeSymbolInfo() {
                    this._symbolInfo.setValue(null),
                        this._quotesLastSplits.setValue(null), this._lastIntradayCheckedProName = null, (0, de.forgetResolvedSource)(this)
                }
                idForAlert() {
                    return (0, te.getSeriesIdForAlert)(this.getAlertSymbolString(), this.interval())
                }
                hasStateForAlert() {
                    const e = this.symbolInfo();
                    return super.hasStateForAlert() && !(0, mt.isEconomicSymbol)(e ? .type) && !(0, F.isMetricActive)(e)
                }
                stateForAlert() {
                    const e = this.idForAlert(),
                        t = ie.FormattersSerializer.serialize(this._formatter);
                    let i;
                    const s = this.isDWM() ? O.SubsessionId.Regular : this.sessionIdProxyProperty().value(),
                        r = this.symbolInfo();
                    if (r && r.subsessions && r.subsessions.length > 1) {
                        const e = r.subsessions ? .find(e => e.id === s);
                        e && (i = (0, se.translateSessionExtendedDescription)(e.description, r.type))
                    }
                    const o = this.properties().childs();
                    return {
                        id: e,
                        type: "MainSeries",
                        actualSymbol: this.actualSymbol(),
                        symbolString: this.getAlertSymbolString(),
                        interval: this.interval(),
                        style: o.style.value(),
                        styleInputs: this.getInputsProperties().state(),
                        sessionId: s,
                        sessionDescription: i,
                        dividendsAdjustment: (0, n.ensureDefined)(o.dividendsAdjustment).value(),
                        boxSize: this.data().boxSize,
                        reversalAmount: this.data().reversalAmount,
                        isSpread: this.isSpread(),
                        formatter: t
                    }
                }
                async stateForAlertAsync() {
                    return this.stateForAlert()
                }
                styleStudyInfos() {
                    let e = {
                        haStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.HeikinAshi, !0))
                        },
                        renkoStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.Renko, !0))
                        },
                        pbStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.LineBreak, !0))
                        },
                        kagiStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.Kagi, !0))
                        },
                        pnfStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.PnF, !0))
                        },
                        rangeStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.Range, !0))
                        }
                    };
                    return e = { ...e,
                        svpStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.SVP, !0))
                        }
                    }, e = { ...e,
                        volFootprintStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.VolFootprint, !0))
                        },
                        tpoStyle: {
                            studyId: (0, n.ensureNotNull)((0, A.chartStyleStudyId)(W.ChartStyle.TPO, !0, this._properties.childs().tpoStyle.childs().inputs.state()))
                        }
                    }, e
                }
                dataEvents() {
                    return this._seriesSource.dataEvents()
                }
                isSpread() {
                    return "spread" === this.symbolInfo() ? .type
                }
                isYield() {
                    const e = this.symbolInfo();
                    return null !== e && (0, mt.isYield)(e)
                }
                dividendsAdjustmentProperty() {
                    return (0, n.ensureDefined)(this._properties.childs().dividendsAdjustment)
                }
                sessionIdProxyProperty() {
                    return this._sessionIdProxyProperty
                }
                symbolTextSourceProxyProperty() {
                    return this._symbolTextSourceProxyProperty
                }
                setTextSourceIsAlwaysTickerRestrictionEnabled(e) {
                    this._textSourceIsAlwaysTickerRestrictionEnabled = e, this._recalcSymbolTextSourceProxyProperty()
                }
                isDWMProperty() {
                    return this._isDWMProperty
                }
                isPrePostMarketPricesAvailableProperty() {
                    return this._isPrePostMarketPricesAvailableProperty
                }
                isOvernightMarketPricesAvailableProperty() {
                    return this._isOvernightMarketPricesAvailableProperty
                }
                isSettlementAsCloseForbiddenProperty() {
                    return this._isSettlementAsCloseForbiddenProperty
                }
                isBackAdjustmentForbiddenProperty() {
                    return this._isBackAdjustmentForbiddenProperty
                }
                getStyleShortName() {
                    const e = this.style(),
                        t = M.STYLE_SHORT_NAMES[e];
                    return (0, n.assert)(!!t, `Missed short name for style ${e}`), t
                }
                invalidateBarColorerCache() {
                    this._barColorerCache = null, this.invalidateBarStylesCache()
                }
                paramsNotApplicableForReplay() {
                    return this._paramsNotApplicableForReplay
                }
                onTimeFrameApplied() {
                    return this._onTimeFrameApplied
                }
                onInReplayStateChanged() {
                    return this._onInReplayStateChanged
                }
                onReplayModified() {
                    return this._onReplaySubscriberSeriesModified
                }
                dataWindowView() {
                    return this._dataWindowView
                }
                chartFloatingTooltipView() {
                    return this._studyBindings ? .activeStudy() ? .chartFloatingTooltipView ? .() ? ? this._floatingTooltipView
                }
                statusView() {
                    return Dt ? this._statusView : null
                }
                legendView() {
                    return this._legendView
                }
                marketStatusModel() {
                    return this._marketStatusModel
                }
                isMainSeries() {
                    return !0
                }
                dataUpdatedModeModel() {
                    return this._dataUpdatedModeModel
                }
                dataProblemModel() {
                    return this._dataProblemModel
                }
                setDefaultTimeframe(e) {
                    this._pendingTimeRange = e
                }
                loadDataTo(e) {
                    const t = this._properties.childs().interval.value();
                    this._onTimeFrameApplied.fire(e), this._seriesSource.modifySeries(this._getResolvingSymbolObject(), (0, g.getServerInterval)(t), e)
                }
                isInReplay() {
                    return this._isInReplay
                }
                quotes() {
                    return this.data().isEmpty() ? null : this._quotesProvider.quotes().value()
                }
                base() {
                    return this._base
                }
                pointValue() {
                    return this._pointValue
                }
                barCloseTime() {
                    return this._lastBarCloseTime
                }
                priceSource() {
                    let e = null;
                    const t = this._properties.childs();
                    switch (t.style.value()) {
                        case W.ChartStyle.Line:
                            e = t.lineStyle.childs().priceSource.value();
                            break;
                        case W.ChartStyle.TPO:
                            e = t.tpoStyle.childs().priceSource.value();
                            break;
                        case W.ChartStyle.LineWithMarkers:
                            e = t.lineWithMarkersStyle.childs().priceSource.value();
                            break;
                        case W.ChartStyle.Stepline:
                            e = t.steplineStyle.childs().priceSource.value();
                            break;
                        case W.ChartStyle.Area:
                            e = t.areaStyle.childs().priceSource.value();
                            break;
                        case W.ChartStyle.Baseline:
                            e = t.baselineStyle.childs().priceSource.value();
                            break;
                        case W.ChartStyle.Column:
                            e = t.columnStyle.childs().priceSource.value()
                    }
                    return e
                }
                lineColorAtYPercentFromTop(e) {
                    let t;
                    switch (this.style()) {
                        case W.ChartStyle.Line:
                            t = this.properties().childs().lineStyle.childs();
                            break;
                        case W.ChartStyle.LineWithMarkers:
                            t = this.properties().childs().lineWithMarkersStyle.childs();
                            break;
                        case W.ChartStyle.Stepline:
                            t = this.properties().childs().steplineStyle.childs();
                            break;
                        default:
                            t = null
                    }
                    return t ? t.colorType ? .value() === Tt.ColorType.Solid ? t.color.value() : this._lineColorAtYPercentFromTop.gradientColor((0, n.ensureDefined)(t.gradientStartColor).value(), (0, n.ensureDefined)(t.gradientEndColor).value(), e) : null
                }
                updateAllViews(e) {
                    this._studyBindings ? .updateAllViews(e), this._delayStatusPaneView ? .get() ? .update(e), e.type !== Ve.ChangeEventType.HoverChange && (this._paneView ? .update(e), this._dataWindowView.update(), this._legendView.update(), this._statusView.update(), this._floatingTooltipView.update(e), this._averagePaneViews.forEach(t => t.update(e)), this._highLowAvgPaneViews.forEach(t => t.update(e)), this._labelPaneViews.forEach(t => t.update(e)), this._priceAxisViews.forEach(t => t.update(e)),
                        this._priceLineAxisViews.forEach(t => t.update(e)), this._futureBarsPaneView ? .update(e), this._projectionBarsPaneView ? .update(e), this._waterlineView ? .update(e), this._prevClosePriceLineView ? .update(e), this._priceLineView ? .update(e), this._gotoDateView ? .update(e), this._endOfDataPaneView ? .update(e), this._baseHorizontalLineView ? .update(e), this._model.activeStrategySource().value() ? .updateAllViews(e), this._model.replayStudyStrategy().value() ? .updateAllViews(e), this._lineStyleLastPriceCirclePaneView.update(e))
                }
                styleStudyInfo(e) {
                    return this.styleStudyInfos()[e]
                }
                barFunction() {
                    return this._barFunction
                }
                precomputedBarStyle(e) {
                    return this._precomputedBarStyles.get(e)
                }
                setPrecomputedBarStyle(e, t) {
                    this._precomputedBarStyles.set(e, t)
                }
                symbolParams() {
                    return (0, Re.symbolParams)(this)
                }
                compareSymbolParams(e) {
                    return (0, Re.compareSymbolParams)(this, e, this._model.unitConversionEnabled(), this._model.metricConversionEnabled())
                }
                setSymbolParams(e) {
                    e = this._withoutRestrictedIntradayInterval(e);
                    const {
                        symbol: t,
                        currency: i,
                        unit: s,
                        metric: r,
                        style: o,
                        interval: a,
                        session: l
                    } = e, {
                        symbolChanged: u,
                        intervalChanged: c,
                        currencyChanged: d,
                        unitChanged: h,
                        metricChanged: p,
                        styleChanged: m,
                        sessionChanged: y
                    } = this.compareSymbolParams(e), _ = [$t("symbol", t, u), $t("interval", a, c), $t("currency", i, d), $t("unit", s, h), $t("metric", r, p), $t("style", o, m), $t("session", l, y)].filter(e => null !== e).join("; ");
                    Ot.logInfo(`Applying series symbol params: ${_}`);
                    const g = this.properties().childs();
                    void 0 !== t && g.symbol.setValue(t), void 0 !== i && g.currencyId.setValue(i), void 0 !== s && g.unitId.setValue(s), void 0 !== r && p && (this._metricToRecover ? ? = {
                        metric: g.metricId.value() || null
                    }, g.metricId.setValue(r), null !== r && (0, A.setLastUsedMetric)(r)), u && (this._metricToRecover = null), c && g.interval.setValue((0, n.ensureDefined)(a)), void 0 !== o && m && g.style.setValue(o);
                    let f = !1;
                    void 0 !== l && y && (g.sessionId.setValue(l), f = !this.isDWM()), m && (f || = this.isNeedRestart(), this.onChartStyleChanged());
                    let S = Promise.resolve();
                    return !f && (u || c || d || h || p) && (S = this._applySymbolParamsChanges({
                        symbolChanged: u,
                        currencyChanged: d,
                        unitChanged: h,
                        metricChanged: p,
                        intervalChanged: c,
                        styleChanged: m
                    })), (u || d || h || p) && this.model().checkLineToolAndGroupSelection(), S
                }
                setSymbol(e) {
                    this.setSymbolParams({
                        symbol: e
                    })
                }
                currency() {
                    return this.properties().childs().currencyId.value() || null
                }
                setCurrency(e) {
                    this.setSymbolParams({
                        currency: e
                    })
                }
                currencyOriginSource() {
                    return this._currencyOriginSource.readonly()
                }
                setMetric(e) {
                    this.setSymbolParams({
                        metric: e
                    })
                }
                recoverNotPermittedMetric() {
                    const e = this._metricToRecover ? .metric ? ? null;
                    this._metricToRecover = null, null === e ? (0, A.clearLastUsedMetric)() : (0, A.setLastUsedMetric)(e), this.properties().childs().metricId.setValue(e), this.rerequestData()
                }
                unit() {
                    return this.properties().childs().unitId.value() || null
                }
                setUnit(e) {
                    this.setSymbolParams({
                        unit: e
                    })
                }
                unitOriginSource() {
                    return this._unitOriginSource.readonly()
                }
                measureUnitId() {
                    return this.symbolInfo() ? .metrics ? null : (0, F.measureUnitId)(this.symbolInfo())
                }
                metric() {
                    return this.properties().childs().metricId.value() || null
                }
                valueAt(e, t) {
                    return this.data().search(e) ? .value[t] ? ? null
                }
                symbolSource() {
                    return this
                }
                symbolSourceWV() {
                    return this._symbolSourceWV.readonly()
                }
                barsProvider() {
                    return this
                }
                title(e) {
                    return this.symbolTitle(e)
                }
                name() {
                    return this.symbolTitle(gt.TitleDisplayTarget.StatusLine)
                }
                symbolTitle(e, t, i) {
                    let s = this.properties().childs().symbol.value();
                    const n = this.aliasSymbolInfo();
                    if (null !== n) {
                        s = (0, A.symbolTitle)(n, t);
                        const e = t ? null : (0, j.symbolMetricTitle)(this._model, this.symbolInfo());
                        null !== e && (s = `${n.name} ${A.symbolTitleSeparator} ${e}${s.slice(n.name.length)}`)
                    }
                    if (i) return s;
                    let r = (0, Ae.translatedIntervalString)(this.properties().childs().interval.value());
                    return e === gt.TitleDisplayTarget.DataWindow && (r = (0, It.forceRTLStr)(r)), `${s}, ${r}`
                }
                setObsoleteZOrder(e) {
                    this._obsoleteZOrder = e
                }
                obsoleteZOrder() {
                    return this._obsoleteZOrder
                }
                valuesProvider() {
                    return this._valuesProvider
                }
                legendValuesProvider() {
                    return this._studyBindings ? .legendValuesProvider() ? ? this._legendValuesProvider
                }
                tableViewValuesProvider() {
                    return this._studyBindings ? .tableViewValuesProvider() ? ? this._tableViewValuesProvider
                }
                dataWindowValuesProvider() {
                    return this._studyBindings ? .dataWindowValuesProvider() ? ? this._dataWindowValuesProvider
                }
                chartFloatingTooltipValuesProvider() {
                    return this._studyBindings ? .activeStudy() ? .chartFloatingTooltipValuesProvider() ? ? this._chartFloatingTooltipValuesProvider
                }
                statusProvider(e) {
                    return new xe.SeriesStatusProvider(this, this.properties().childs().statusViewStyle, e)
                }
                moveItem(e, t, i) {
                    if (this.style() === W.ChartStyle.Baseline && 0 === t) {
                        const t = this.priceScale(),
                            i = this.properties().childs().baselineStyle,
                            s = t.height(),
                            n = 100 - e.y / s * 100,
                            r = n < 0 ? 0 : Math.round(10 * n) / 10;
                        i.childs().baseLevelPercentage.setValue(Math.max(Math.min(r, 100), 0))
                    }
                }
                rerequestData() {
                    this._applySymbolParamsChanges({
                        force: !0
                    })
                }
                switchToReplay(e, t, i) {
                    this._replaySubscriber.setValue(e), this._isReplayResolutionAvailableForUser = t, this._onInReplayStateChanged.fire(), e.onSeriesModified().subscribe(this, () => this._onReplaySubscriberSeriesModified.fire()), e.modifySeries(this.getReplaySymbolString(), this._properties.childs().interval.value(), i), this.rerequestData()
                }
                switchToRealtime() {
                    this.isInReplay().value() && (this._removeReplaySubscriber(), this.rerequestData())
                }
                async canChangeResolution(e) {
                    {
                        if (!this.isInReplay().value()) return !0;
                        const t = "changeResolution";
                        if (!(0, n.ensureNotNull)(this._isReplayResolutionAvailableForUser)(e)) return this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.UnsupportedIntradyReplay, t), !1;
                        const i = (0, n.ensureNotNull)(this._replaySubscriber.value()),
                            s = await i.canChangeSymbolParams(this.getReplaySymbolString(), e);
                        return s.res || this._replaySubscriber.value() !== i || this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.UnsupportedDepth, t), s.res
                    }
                }
                async canChangeSymbol(e) {
                    {
                        if (!this.isInReplay().value()) return {
                            result: !0
                        };
                        const t = this._getExtendedSymbolObject({
                            overriddenSymbol: e
                        });
                        delete t["currency-id"], delete t["unit-id"];
                        const i = (0, Ee.encodeExtendedSymbolOrGetSimpleSymbolString)(t, !0),
                            s = "changeSymbol";
                        return new Promise((e, t) => {
                            const r = (0, n.ensureNotNull)(this._replaySubscriber.value());
                            this._model.chartApi().resolveSymbol((0, Be.makeNextSymbolId)(), i, o => {
                                if (this._replaySubscriber.value() !== r && t(new Error("Replay subscriber changed")), "symbol_error" === o.method) this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.InvalidSymbol, s), e({
                                    result: !1,
                                    reason: T.NotApplicableForReplayReason.InvalidSymbol
                                });
                                else if (o.params[1].is_replayable) {
                                    const o = this.interval();
                                    (0, n.ensureNotNull)(this._isReplayResolutionAvailableForUser)(o) ? r.canChangeSymbolParams(i, o).then(i => (this._replaySubscriber.value() !== r && t(new Error("Replay subscriber changed")), i.res ? e({
                                        result: !0
                                    }) : (this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.UnsupportedDepth, s), e({
                                        result: !1,
                                        reason: T.NotApplicableForReplayReason.UnsupportedDepth
                                    })))): (this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.UnsupportedIntradyReplay, s), e({
                                        result: !1,
                                        reason: T.NotApplicableForReplayReason.UnsupportedIntradyReplay
                                    }))
                                } else this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.ReplayUnsupported, s), e({
                                    result: !1,
                                    reason: T.NotApplicableForReplayReason.ReplayUnsupported
                                })
                            })
                        })
                    }
                }
                requestMoreDataAvailable() {
                    return this._requestMoreDataAvailable
                }
                seriesLoaded() {
                    return this._seriesLoaded
                }
                isFirstDataSinceRestart() {
                    return this._firstDataSinceRestart
                }
                endOfData() {
                    return void 0 !== this._lastCompleteFlags ? .data_completed
                }
                endOfDataType() {
                    return this._lastCompleteFlags ? .data_completed ? ? null
                }
                dataPoweredBy() {
                    return this._dataPoweredBy
                }
                boxSizeValue() {
                    return this._boxSizeValue
                }
                isUserDeletable() {
                    return !1
                }
                changeTimeFrame() {
                    (0, f.trackEvent)("GUI", "Change timeframe")
                }
                state(e) {
                    const t = this.obsoleteZOrder();
                    let i = {
                        type: "MainSeries",
                        id: this.id(),
                        zorder: t,
                        ...this.styleStudyInfos(),
                        formattingDeps: this._formattingDeps,
                        studyBindings: this._studyBindings ? .state(!!e)
                    };
                    const s = this.properties().state(void 0, P.PropertyKeyType.StateKey);
                    if (s.symbol = (0, F.symbolToSaveInState)(this.symbolInfo() ? ? this._model.chartApi().lastSymbolResolveInfo(s.symbol), s.symbol), this._model.unitConversionEnabled() || (s.unitId = null), i.state = s, e) {
                        let e = this.bars();
                        const t = this._model.timeScale().visibleExtendedDataRange(e, yt.ExtendDirection.LeftEdge);
                        null !== t && (e = e.range(t.firstBar(), t.lastBar())), i = { ...i,
                            bars: Ut(e),
                            nsBars: Ut(this.nsBars()),
                            symbolInfo: this.symbolInfo(),
                            rtPrice: this.data().lastProjectionPrice,
                            boxSize: this.data().boxSize,
                            reversalAmount: this.data().reversalAmount
                        }
                    }
                    return i
                }
                restoreState(e, t, i) {
                    t && this._setStatus(N.Status.Snapshot), !this._model.unitConversionEnabled() && e.state && delete e.state.unitId, e.state && d.Interval.isRange(e.state.interval) && (e.state.style = W.ChartStyle.Range);
                    const s = e.state;
                    if (void 0 !== s) {
                        const e = s.style,
                            t = ue.chartStylePermissions.get(e);
                        t && !this._model.isSnapshot() && (s.style = W.ChartStyle.Line, (0, le.runOrGoProWithoutSync)(t.wall, () => {
                            s.style = e
                        }, t.feature))
                    }
                    if (this._properties.mergeAndFire(e.state), null !== this._properties.childs().metricId.value() || i || this._properties.childs().metricId.setValue("price"), this._prevChartStyle = this.properties().childs().style.value(), this.createPaneView(), t) {
                        const t = e;
                        this.restoreData(t.bars, t.nsBars, t.symbolInfo, t.rtPrice, t.boxSize, t.reversalAmount)
                    }
                    e.formattingDeps && (this._formattingDeps = e.formattingDeps, this._recreatePriceFormattingDependencies()), this._withStudyBindings(i => {
                        i.restoreState(e.studyBindings ? ? {}, t), i.syncStudy(this.style())
                    })
                }
                restoreData(e, t, i, s, n, r) {
                    this._updateStatus({
                        seriesStatus: N.Status.Snapshot
                    }), this._data = new x.SeriesData, this._data.bars().restoreState(e), this._data.nsBars().restoreState(t), this._updateSymbolInfo(i), this._data.lastProjectionPrice = s, this._data.boxSize = n;
                    const o = this.properties().childs();
                    n || (o.style.value() === W.ChartStyle.PnF ? this._data.boxSize = o.pnfStyle.childs().inputs.childs().boxSize.value() : o.style.value() === W.ChartStyle.Renko && (this._data.boxSize = o.renkoStyle.childs().inputs.childs().boxSize.value())), this._data.reversalAmount = r, r || o.style.value() === W.ChartStyle.Kagi && (this._data.reversalAmount = o.kagiStyle.childs().inputs.childs().reversalAmount.value())
                }
                async setGotoDateResult(e, t) {
                    this._gotoDateResultCleared = !1;
                    const s = await Promise.all([i.e(5538), i.e(88358)]).then(i.bind(i, 666477));
                    this._gotoDateResultCleared || (this._gotoDateView = new s.GotoDateView(this, e, t), this._gotoDateView.doNotShowLastAvailableBar(this._doNotShowLastAvailableBar), this._model.updateSource(this))
                }
                clearGotoDateResult() {
                    this._gotoDateView = null, this._gotoDateResultCleared = !0
                }
                doNotShowLastAvailableBar(e) {
                    this._doNotShowLastAvailableBar = e, this._gotoDateView ? .doNotShowLastAvailableBar(e)
                }
                dataUpdated() {
                    return this.dataEvents().dataUpdated()
                }
                moveData(e) {
                    const t = this._seriesSource.moveData(e);
                    null !== this._volumePointWeights && this._volumePointWeights.moveData(e), this._withStudyBindings(t => t.moveData(e)), t.then(() => {
                        this._isDestroyed || this.bars().isEmpty() || this._onIndexDiffsApplied(e)
                    })
                }
                async seriesCreated() {
                    const e = this._seriesSource.instanceId();
                    if (null !== e) return e;
                    const t = await Promise.race([this._deferredDestroyed.promise.then(() => {}), this._model.isSnapshot() ? Promise.resolve(null) : new Promise(e => {
                        this.dataEvents().created().subscribe(this, e, !0)
                    })]);
                    if (void 0 === t) throw new Error("Series has been destroyed");
                    return t
                }
                createStudyBindingsStatusWidgets(e) {
                    return this._studyBindings ? .createStatusWidgets(e) ? ? []
                }
                activeStudyBinding() {
                    return this._studyBindings ? .activeStudy() ? ? null
                }
                contextMenuStatName() {
                    return "SeriesContextMenu"
                }
                _updateBarFunction() {
                    this._barFunction = (0, dt.barFunctionByStyle)(this.style(), this.priceSource())
                }
                _updateSessionIdProxyProperty(e) {
                    const t = this._properties.childs().sessionId.value();
                    let i = t;
                    if (e) {
                        const e = this.symbolInfo();
                        null !== e && (i = e.subsession_id || t)
                    }
                    this._ignoreSessionIdProxyPropertyChanges = !0, this._sessionIdProxyProperty.setValue(i), this._ignoreSessionIdProxyPropertyChanges = !1
                }
                _onSessionIdProxyPropertyChanged() {
                    this._ignoreSessionIdProxyPropertyChanges || this._properties.childs().sessionId.setValue(this._sessionIdProxyProperty.value()), this._updateLastPriceAnimationActive()
                }
                _onSymbolResolved(e) {
                    if (this._seriesErrorMessage = null, this._isBondDataRestricted = !1, (0, ce.isBondDataRestricted)(e)) return void this._restrictBondData();
                    this._restartStudiesStoppedForRestrictedBond(), this._updateSymbolInfo(e), (0, de.resetConversionIfRestricted)(this, e, this._model), this._restrictIntradayInterval(e), this._model.updateSource(this), this._model.onWidget() || ((0, f.trackEvent)("Symbol", e.listed_exchange, e.name), (0, f.trackEvent)("Symbol Type", e.type, e.listed_exchange));
                    const t = e.minmov / e.pricescale,
                        i = this.properties().childs();
                    i.style.value() === W.ChartStyle.Renko && i.renkoStyle.childs().inputs.childs().boxSize.value() < t ? i.renkoStyle.childs().inputs.merge({
                        boxSize: t
                    }) : i.style.value() === W.ChartStyle.PnF && i.pnfStyle.childs().inputs.childs().boxSize.value() < t ? i.pnfStyle.childs().inputs.merge({
                        boxSize: t
                    }) : i.style.value() === W.ChartStyle.Kagi && i.kagiStyle.childs().inputs.childs().reversalAmount.value() < t && i.kagiStyle.childs().inputs.merge({
                        reversalAmount: t
                    }), this._checkChartStyle(), this._formattingDeps = {
                        format: e.format,
                        pricescale: e.pricescale,
                        minmov: e.minmov,
                        fractional: e.fractional,
                        minmove2: e.minmove2,
                        variable_tick_size: e.variable_tick_size
                    }, this._updateLastPriceAnimationActive()
                }
                _onSymbolError(e) {
                    this._isBondDataRestricted = !1, this._applyInvalidSymbolState(), this._sendTelemetryCounter("symbol_error", this._getTelemetryAdditionalData(e, !1))
                }
                _sendTelemetryCounter(e, t) {
                    void 0 === t && (t = this._getTelemetryAdditionalData());
                    const i = Object.assign({
                        count: 1
                    }, {
                        additional: t
                    });
                    ee.telemetry.sendChartReport(e, i)
                }
                _getTelemetryAdditionalData(e, t) {
                    t = void 0 === t || t;
                    const i = {
                        symbol: this.actualSymbol()
                    };
                    return t && (i.resolution = this.interval()), void 0 !== e && (i.reason = e), i
                }
                _onSeriesTimeFrame(e, t, i, s, n) {
                    const r = (0, D.isSingleValueBasedStyle)(this.style()) ? e + .5 : e;
                    let o = t;
                    if (void 0 === n) null !== i && i.type !== _.TimeFrameType.PeriodBack || (o += this._model.studyAwareDefaultRightOffset());
                    else if (n.applyDefaultRightMargin) o += this._model.studyAwareDefaultRightOffset();
                    else if (n.percentRightMargin) {
                        const e = t - r + 1,
                            i = Math.max(0, Math.min(.99, n.percentRightMargin / 100));
                        o += i * e / (1 - i)
                    }
                    this._model.setTimeViewport(r, o)
                }
                _onSeriesError(e) {
                    let t = e.error;
                    const i = e.ctx;
                    if (i) {
                        const e = {};
                        Object.keys(i).forEach(t => {
                            e[t] = i[t].toString()
                        }), t = (0, l.formatByKey)(t, e)
                    }
                    Ft && Ot.logNormal("Error reason: " + t), this._seriesErrorMessage = t;
                    const s = (0, at.determineSeriesErrorStatus)({
                        hasDetailedErrorMapping: !0,
                        errorMessage: t,
                        noBarsStatusAvailable: kt,
                        hasSymbolInfo: !!this.symbolInfo()
                    });
                    this._setStatus(s), this._seriesLoaded = !0, this._sendTelemetryCounter("series_error", this._getTelemetryAdditionalData(t)), this._enablePriceRangeReady()
                }
                _onSeriesLoading(e) {
                    this._setStatus(N.Status.Loading)
                }
                _onDataUpdated(e, t, i, s, r) {
                    if (t && r && this._colorOnPrevBar() && this._precomputedBarStyles.delete(r.value), s) {
                        const e = this.symbolInfo();
                        this._volumePointWeights = null !== e && (0, F.hasVolume)(e) ? (0, fe.createVolumeBasedTimePointWeights)(this.bars().fullRangeIterator()) : null, this._updateTimeScaleTimePointWeights()
                    }
                    if (null !== this._volumePointWeights) {
                        const e = t ? this.bars().fullRangeIterator() : i ? this.bars().rangeIterator(i.index, (0, n.ensureNotNull)(this.bars().lastIndex())) : null;
                        null !== e && (0, fe.applyBarVolumes)(this._volumePointWeights, e)
                    }
                    t ? this._requestMoreDataAvailable = !0 : this._lastPriceAnimationActive && this._seriesLoaded && this._lineStyleLastPriceCirclePaneView.update((0, Oe.sourceChangeEvent)(this.id())), this._lastBarCloseTime = e && e.closeTime || null, this._boxSizeValue.setValue(this.data().boxSize), this._statusView.update();
                    const o = this.bars().firstIndex(),
                        a = this.bars().lastIndex();
                    null !== o && null !== a ? this._dataRangeUpdated.fire({
                        type: "partial",
                        startIndex: i ? .index ? ? o,
                        endIndex: t ? r ? .index ? ? a : a
                    }) : this._dataRangeUpdated.fire({
                        type: "full"
                    }), this.clearAveragePriceCache(), this.clearHighLowPriceCache();
                    const l = this.model();
                    this._firstDataSinceRestart = s && this._awaitingFirstData, s && (this._awaitingFirstData = !1), t && !this._firstDataSinceRestart && l.mainSeries() === this && l.viewportInteractionClock().noteHistoryExtended();
                    const u = (0, n.ensureNotNull)(l.paneForSource(this));
                    l.recalculatePane(u, (0, Oe.sourceChangeEvent)({
                        sourceId: this.id(),
                        realtime: !t,
                        firstUpdatedTimePointIndex: i ? .index ? ? void 0
                    })), l.updateSource(this)
                }
                _plotsDataRange() {
                    const e = this.bars().firstIndex(),
                        t = this.bars().lastIndex();
                    return null !== e && null !== t ? [e, t] : null
                }
                _setStatus(e) {
                    const t = { ...this._status.value(),
                        seriesStatus: e
                    };
                    this._updateStatus(t), this._statusView.update(), this.model().updateSource(this), this._onStatusChanged.fire()
                }
                _onBarReceived(e) {
                    this.model().recalcVisibleRangeStudies(L.RecalcVisibleRangeStudiesReason.DataUpdate)
                }
                _onUnsupportedResolutionRequested() {
                    const e = (0, n.ensureNotNull)(this._getStateForUnsupportedResolution(!1));
                    this._seriesErrorMessage = e.reason, this._unsupportedResolutionState.setValue(e), this._setStatus(N.Status.UnsupportedResolution), this._seriesLoaded = !0, this.clearData(), this._model.timeScale().points().clear(), this._enablePriceRangeReady()
                }
                _getStateForUnsupportedResolution(e = !1) {
                    const t = this.symbolInfo();
                    if (null === t) return null;
                    const i = this.interval(),
                        s = (0, ot.getResolutionUnsupportedReason)(t, i) ? ? (e ? "unsupported_resolution" : null);
                    if (null === s) return null;
                    return (0, ut.buildUnsupportedResolutionState)({
                        symbolInfo: t,
                        resolution: i,
                        reason: s,
                        hasResolutionPolicy: !0,
                        isInternalDataFeed: (0, S.isTradingViewData)(),
                        defaultResolutions: this._model.defaultResolutions(),
                        isAuthenticated: !!window.is_authenticated,
                        isPro: !!window.user ? .is_pro
                    })
                }
                _recreateFormatter() {
                    {
                        const e = (0, ct.createSeriesFormatters)({
                            formattingDeps: this._formattingDeps,
                            aliasFormattingDeps: this.aliasSymbolInfo(),
                            symbolFormattingDeps: this.symbolInfo(),
                            minTick: this.properties().childs().minTick.value()
                        });
                        this._defaultFormatter = e.defaultFormatter, this._formatter = e.formatter, this._ignoreMinMoveFormatter = e.ignoreMinMoveFormatter
                    }
                    this._priceScale ? .updateFormatter(), this._formatterChanged.fire()
                }
                _recreatePriceStep() {
                    const {
                        priceStep: e,
                        ignoreMinMovePriceStep: t
                    } = (0, ct.calculatePriceSteps)(this.symbolInfo());
                    this._ignoreMinMovePriceStep = t, this._priceStep !== e && (this._priceStep = e, this._priceStepChanged.fire())
                }
                _recreatePriceFormattingDependencies() {
                    this._recreateFormatter(), this._recreatePriceStep()
                }
                _onQuotesUpdate(e, t) {
                    {
                        const i = void 0 !== t.values.change || void 0 !== t.values.change_percent;
                        i && Bt && this._legendView.update();
                        const s = void 0 !== t.values.prev_close_price;
                        s && ((0, n.ensureNotNull)(this._prevClosePriceLineView).update((0, Oe.sourceChangeEvent)(this.id())), (0, n.ensureNotNull)(this._prevClosePriceAxisView).update((0, Oe.sourceChangeEvent)(this.id()))), (i || s) && this.model().updateSource(this), this._quotesLastSplits.setValue(e.values.last_splits ? ? null)
                    }
                    void 0 !== e.values.current_session && e.values.current_session !== this._currentSession && (this._currentSession = e.values.current_session, this._updateLastPriceAnimationActive())
                }
                _updateIsNonRegularMarketPricesForbiddenProperties() {
                    const e = this.symbolInfo(); {
                        const t = (0, F.symbolHasPreOrPostMarket)(e) && (this.isDWM() || !!e && (0, A.isRegularSessionId)(this.sessionIdProxyProperty().value(), e));
                        this._isPrePostMarketPricesAvailableProperty.setValue(t)
                    } {
                        const t = !this.isDWM() && (0, F.symbolHasNightMarket)(e) && !!e && !(0, F.isStock24hSessionId)(this.sessionIdProxyProperty().value()) && !(0, A.isRegularSessionId)(this.sessionIdProxyProperty().value(), e);
                        this._isOvernightMarketPricesAvailableProperty.setValue(t)
                    }
                }
                _updateSettlementAsCloseForbiddenProperty() {
                    const e = this.isDWM() && Boolean(this.symbolInfo() ? .has_settlement);
                    this._isSettlementAsCloseForbiddenProperty.setValue(!e)
                }
                _updateBackAdjustmentForbiddenProperty() {
                    const e = Boolean(this.symbolInfo() ? .has_backadjustment);
                    this._isBackAdjustmentForbiddenProperty.setValue(!e)
                }
                _removeReplaySubscriber() {
                    {
                        if (!this.isInReplay().value()) return;
                        const e = this._replaySubscriber.value();
                        this._replaySubscriber.setValue(null), this._isReplayResolutionAvailableForUser = null, this._onInReplayStateChanged.fire(), e ? .onSeriesModified().unsubscribeAll(this), e ? .destroy()
                    }
                }
                _getSymbolForApi() {
                    return this.symbol()
                }
                _getSymbolObject(e = {}) {
                    const t = this._getExtendedSymbolObject(e),
                        i = this.properties().childs().style.value();
                    if (W.SYMBOL_STRING_DATA.hasOwnProperty(i) && !W.chartStylesWithAttachedStudies.includes(i)) {
                        return {
                            symbol: t,
                            type: this.styleStudyInfo(this.getStyleShortName() + "Style").studyId + "!",
                            inputs: this.getInputsProperties().state()
                        }
                    }
                    return t
                }
                _getExtendedSymbolObject(e = {}) {
                    const {
                        overriddenSymbol: t,
                        skipMetric: i,
                        skipSavedMetric: s,
                        doNotAddUnsupportedOnCurrentSymbolFields: r,
                        skipDefaultSession: o
                    } = e, a = {
                        symbol: t ? ? this._getSymbolForApi()
                    }, l = this.properties().childs(), u = this.currency();
                    null !== u && (a["currency-id"] = u);
                    const c = this.unit();
                    if (this._model.unitConversionEnabled() && null !== c && (a["unit-id"] = c), this._model.metricConversionEnabled() && !i) {
                        let e = this.metric();
                        s || null !== e || null !== this.symbolInfo() || (e = (0, A.getLastUsedMetric)()), null !== e && (a.metric = e)
                    }
                    if (!this.isDWM()) {
                        const e = l.sessionId.value();
                        o && e === Ee.DEFAULT_SESSION || (a.session = e)
                    } {
                        const e = this.symbolInfo(),
                            t = e ? .allowed_adjustment ? ? "none",
                            i = "any" === t || "dividends" === t,
                            s = "any" === t || "splits" === t;
                        r ? l ? .dividendsAdjustment ? .value() && i ? a.adjustment = "dividends" : s && (a.adjustment = "splits") : a.adjustment = (0, n.ensureDefined)(l.dividendsAdjustment).value() ? "dividends" : "splits", !l.backAdjustment.value() || r && !e ? .has_backadjustment || (a.backadjustment = "default"), l.settlementAsClose.value() || r && !e ? .has_settlement || (a["settlement-as-close"] = !1)
                    }
                    return a
                }
                _checkChartStyle() {
                    const e = this.style();
                    (0, F.isCloseBasedSymbol)(this.symbolInfo()) || this.intervalObj().value().is1Tick() ? (0, D.isSingleValueBasedStyle)(e) || (this.requestingStyleIsNotSupported.fire(), this._styleToRecover = {
                        correctedStyle: this.style(),
                        originalStyle: e
                    }) : "hlc" === this.symbolInfo() ? .visible_plots_set ? (0, D.isHLCBasedStyle)(e) || (0, D.isSingleValueBasedStyle)(e) || (this.requestingStyleIsNotSupported.fire(), this._styleToRecover = {
                        correctedStyle: this.style(),
                        originalStyle: e
                    }) : null !== this._styleToRecover && (this.requestingStyleSupportRecovered.fire(this._styleToRecover.originalStyle), this._styleToRecover = null)
                }
                _updateSymbolInfo(e) {
                    if (e) {
                        const t = this._getResolvingSymbolObject(),
                            i = this._properties.childs(),
                            n = (0, A.symbolCurrency)(e),
                            r = (0, F.symbolUnit)(e, this._model.unitConversionEnabled()),
                            o = (0, F.symbolMetric)(e, this._model.metricConversionEnabled());
                        (0, H.currencyUnitVisibilityProperty)().value() === We.VisibilityType.AlwaysOff || n === i.currencyId.value() && r === i.unitId.value() || this._model.fullUpdate();
                        const a = n !== i.currencyId.value(),
                            l = r !== i.unitId.value(),
                            u = o !== i.metricId.value();
                        i.currencyId.setValueSilently(n), i.unitId.setValueSilently(r), i.metricId.setValueSilently(o), u || (this._metricToRecover = null), this._symbolInfo.setValue(e), i.shortName.setValue(e.name);
                        const c = (0, V.extractSymbolNameFromSymbolInfo)(e, this.symbol());
                        c && i.symbol.setValue(c), a && i.currencyId.fireChanged(), l && i.unitId.fireChanged(), u && i.metricId.fireChanged();
                        const d = this._getResolvingSymbolObject(),
                            h = this._seriesSource.symbol();
                        (0, s.default)(t, h) && !(0, s.default)(d, h) && this._seriesSource.updateExtSymbol(d), this._updateSessionIdProxyProperty(!0)
                    } else this._symbolInfo.setValue(null);
                    const t = this.aliasSymbolInfo(),
                        i = t ? t.pricescale / t.minmov : 100;
                    this._base = Number.isFinite(i) && i > 0 ? i : 100, this._pointValue = e && e.pointvalue || 1;
                    const n = this.getQuotesSymbolString();
                    n !== this._quotesProvider.symbol() && this._quotesLastSplits.setValue(null), this._quotesProvider.setQuotesSessionSymbol(n), this._updateMarketStatusQuotesSymbol(null !== e), this._marketStatusModel.setSymbolInfo(e), e && this._recreatePriceFormattingDependencies(), this._statusView.update(), this.priceScale().updateFormatter(), this._symbolResolvingActive.setValue(!e), this._updateIsNonRegularMarketPricesForbiddenProperties(), this._dataPoweredBy = (0, J.getDataVendorString)(e), this._updateBackAdjustmentForbiddenProperty(), this._updateSettlementAsCloseForbiddenProperty()
                }
                _updateMarketStatusQuotesSymbol(e) {
                    if (null === this._marketStatusQuotesProvider) return;
                    const t = this._getSymbolForApi();
                    if (e) {
                        if (this._marketStatusQuotesResolvedSymbol = t, null !== this._marketStatusQuotesSymbol) return
                    } else {
                        if (t === this._marketStatusQuotesSymbol || t === this._marketStatusQuotesResolvedSymbol) return;
                        this._marketStatusQuotesResolvedSymbol = null
                    }
                    this._marketStatusQuotesSymbol = t, this._marketStatusQuotesProvider.setQuotesSessionSymbol(t)
                }
                _createHighLowAvgViews() {
                    const e = this.properties().childs().highLowAvgPrice,
                        t = this._getHighLowPrice.bind(this),
                        i = (0, Ce.createHighLowViews)(this._model, this, e, t);
                    this._highLowAvgPaneViews.push(...i.paneViews),
                        this._labelPaneViews.push(...i.panePriceAxisViews), this._priceAxisViews.push(...i.priceAxisViews), this._priceLineAxisViews.push(...i.priceLineAxisViews)
                }
                _createAverageViews() {}
                _getHighLowPrice(e) {
                    if (!this._highLowPriceCache.has(e)) {
                        const e = this._model.timeScale().visibleBarsStrictRange();
                        if (null === e) return null;
                        const t = function(e, t, i) {
                            return e.minMaxOnRangeCached(t, i, [{
                                name: "low",
                                offset: 0
                            }, {
                                name: "high",
                                offset: 0
                            }])
                        }(this._model.mainSeries().bars(), e.firstBar(), e.lastBar());
                        if (null === t) return null;
                        this._highLowPriceCache.set(Ce.HighLowPrice.Low, t.min), this._highLowPriceCache.set(Ce.HighLowPrice.High, t.max)
                    }
                    return this._highLowPriceCache.get(e)
                }
                _getAveragePrice(e) {
                    return null
                }
                _updateCompleteStatusMode(e) {
                    switch (e = "pulsed" === e ? "delayed" : e) {
                        case "streaming":
                            this._setStatus(N.Status.Ready);
                            break;
                        case "endofday":
                            this._setStatus(N.Status.EOD);
                            break;
                        case "delayed":
                            this._setStatus(N.Status.Delayed);
                            break;
                        case "replay":
                            this._setStatus(N.Status.Replay)
                    }
                    e.match(/delayed_streaming/) && this._setStatus(N.Status.DelayedSteaming)
                }
                _onSeriesCompleted(e) {
                    if (this._status.value().seriesStatus === N.Status.UnsupportedResolution) return;
                    this._sendTelemetryCounter("series_loaded", this._getTelemetryAdditionalData()), this._seriesErrorMessage = null, this._updateCompleteStatusMode(e.updateMode), this._lastCompleteFlags = e.flags ? ? null;
                    const t = (0, n.ensureNotNull)(this._model.paneForSource(this));
                    t.recalculatePriceScale(this.priceScale(), (0, Oe.sourceChangeEvent)(this.id()));
                    const s = Me.InvalidationMask.full();
                    if (null !== this._model.appliedTimeFrame().value() && s.lockVisibleTimeRangeOnResize(), this._model.invalidate(s), !this.priceScale().isLockScale() || this.model().timeScale().isEmpty() || this._seriesLoaded || (this.model().timeScale().correctOffset(), this.model().timeScale().correctBarSpacing(), this.model().resetPriceScale(t, this.priceScale())), this._seriesLoaded = !0, this._seriesCompleted = !0, this.model().recalcVisibleRangeStudies(L.RecalcVisibleRangeStudiesReason.SeriesCompleted), this.model().recalcStudyBasedLineTools(), !Nt) {
                        Nt = !0;
                        (0, i(742977).trackTiming)("Chart", "Time to series", window.performance.now())
                    }
                    if (this.requestMoreData(), null !== this._savedLeftEdge && this._status.value().seriesStatus !== N.Status.Loading) {
                        const e = 1e3 * this._savedLeftEdge,
                            t = this._pendingScrollToLeftEdge;
                        setTimeout(() => {
                            const i = () => {
                                    t ? .resolve()
                                },
                                s = this.syncModel();
                            null !== s ? this._model.syncTimeWithModel(s.syncSourceTarget(), e, {
                                targetPointAlignment: "left",
                                alignIfTargetPointIsVisible: !0,
                                autoscaleAfterScroll: !1
                            }).then(i, i) : i()
                        }, 0), this._savedLeftEdge = null, this._pendingScrollToLeftEdge = null
                    }
                    this._enablePriceRangeReady()
                }
                _onSeriesDataCleared() {
                    this._dataRangeUpdated.fire({
                        type: "full"
                    })
                }
                _notifyIntervalChanged(e) {
                    const t = {
                        timeframe: this._pendingTimeRange ? ? void 0
                    };
                    this._intervalChanged.fire(e, t), this._pendingTimeRange = t.timeframe ? ? null
                }
                _onCurrencyChanged() {
                    this._currencyChanged.fire()
                }
                _onUnitChanged() {
                    this._unitChanged.fire()
                }
                _onMetricChanged() {
                    this._metricChanged.fire()
                }
                _saveLeftEdgeIfRequired(e, t = null) {
                    if (this._savedLeftEdge = null, this._pendingScrollToLeftEdge ? .resolve(),
                        this._pendingScrollToLeftEdge = null, !t && !e && this._model.properties().childs().scalesProperties.childs().saveLeftEdge.value()) {
                        const e = this._model.timeScale();
                        if (!e.isEmpty()) {
                            let t = e.visibleBarsStrictRange() ? .firstBar();
                            if (void 0 !== t) {
                                const i = this._seriesSource.data() ? .bars().first();
                                return null != i && (t = Math.max(t, i.index)), this._savedLeftEdge = this._alignLeftEdgeToTradingDay(e.indexToTimePoint(t)), null !== this._savedLeftEdge && (this._pendingScrollToLeftEdge = (0, w.createDeferredPromise)()), !0
                            }
                        }
                    }
                    return !1
                }
                _alignLeftEdgeToTradingDay(e) {
                    if (null === e || !this.isDWM()) return e;
                    const t = this.symbolInfo();
                    if (null === t) return e;
                    const i = (0, I.createDwmAligner)(this.interval(), t);
                    return null === i ? e : i.timeToExchangeTradingDay(1e3 * e) / 1e3
                }
                async _processReplayOnApplySymbolParamsChanges(e, t) {
                    if (this.isInReplay().value()) {
                        const i = () => this._removeReplaySubscriber();
                        e && (d.Interval.isRange(t) ? i() : (0, n.ensureNotNull)(this._isReplayResolutionAvailableForUser)(t) ? await this.canChangeResolution(t) || i() : (i(), this._paramsNotApplicableForReplay.fire(T.NotApplicableForReplayReason.UnsupportedIntradyReplay, "changeResolution")))
                    }
                }
                async _applySymbolParamsChanges(e) {
                    this._lastCompleteFlags = null, this.clearGotoDateResult();
                    const t = this.interval(),
                        i = this.currency(),
                        s = this.unit(),
                        n = this.metric();
                    this._syncRangeWithInterval(t);
                    const {
                        symbolChanged: r,
                        intervalChanged: o,
                        currencyChanged: a,
                        unitChanged: l,
                        metricChanged: u,
                        force: c
                    } = e, d = this._seriesSource.symbol(), h = (null !== d && void 0 !== (0, Ee.extractExtendedSymbol)(d).session) !== (!this.isDWM() && this.sessionId() !== Ee.DEFAULT_SESSION);
                    if ((null !== i && a || null !== s && l || null !== n && u) && this.isInReplay().value()) {
                        const e = this.symbolInfo();
                        (null === e || null !== i && e.original_currency_id !== i || null !== s && e.original_unit_id !== s) && this._removeReplaySubscriber()
                    }
                    if (this._syncModel = null, this._prevRequestedInterval = t, this._status.value().seriesStatus !== N.Status.Snapshot && (!this._seriesSource.isStarted() || r || a || l || u || h) && this._updateSymbolInfo(null), this._processReplayOnApplySymbolParamsChanges(!!o, t), this._status.value().seriesStatus === N.Status.Snapshot) return void this._realignLineTools();
                    this._isBondDataRestricted = !1, this._setStatus(N.Status.Resolving), this._updateIsNonRegularMarketPricesForbiddenProperties(), this._updateBackAdjustmentForbiddenProperty(), this._updateSettlementAsCloseForbiddenProperty(), this._symbolIntervalChanged.fire(), o && this._notifyIntervalChanged(t), this._awaitingFirstData = !0, this._onRestarted.fire(), this._seriesLoaded = !1, this._seriesCompleted = !1, this._lineStyleLastPriceCirclePaneView.stopAnimation();
                    let p = null;
                    this._pendingTimeRange && (p = this._pendingTimeRange, this._pendingTimeRange = null), this._onTimeFrameApplied.fire(p), this._modifyReplaySeries(this.getReplaySymbolString(), t);
                    const m = this._shouldDefineNumberOfBarsForModifySeries(e) && this._visibleBarsCount() || null;
                    this.model().recalcVisibleRangeStudies(L.RecalcVisibleRangeStudiesReason.SeriesRestart), this._saveLeftEdgeIfRequired(!!r, p), this._data = null, this._seriesSource.modifySeries(this._getResolvingSymbolObject(), (0, g.getServerInterval)(t), p, c, m),
                        this._seriesSource.isStarted() || (this._predictBars = 0, this._isFullSessionFutureTickmarksMode = !1, this._seriesSource.start()), (r || a || l || u) && this.disablePriceRangeReady(), this.updateAllViews((0, Oe.sourceChangeEvent)(this.id())), this._model.lightUpdate(), this._pendingScrollToLeftEdge && await this._pendingScrollToLeftEdge.promise
                }
                _realignLineTools() {
                    this.model().realignLineTools()
                }
                async _modifyReplaySeries(e, t) {
                    const i = this._replaySubscriber.value();
                    i ? .modifySeries(e, t)
                }
                _getResolvingSymbolObject() {
                    let e = this._getSymbolObject({
                        overriddenSymbol: this._symbolForResolve(),
                        skipDefaultSession: !0
                    });
                    const t = this._replaySubscriber.value();
                    return t && (e = t.generateReplaySymbol(e)), e
                }
                _applyInvalidSymbolState() {
                    this._setStatus(N.Status.InvalidSymbol), this._properties.childs().shortName.setValue(this._properties.childs().symbol.value()), this._model.clearAllStudies(), this.updateAllViews((0, Oe.sourceChangeEvent)(this.id())), this._model.updateSource(this), this._symbolResolvingActive.setValue(!1)
                }
                _restrictIntradayInterval(e) {
                    if (this._model.isSnapshot()) return;
                    const t = null === this._lastIntradayCheckedProName;
                    this._lastIntradayCheckedProName = e.pro_name, (0, he.isIntradayRestrictedResolution)(this.interval()) && (0, he.isIntradayExchangeRestricted)(e) && (this.setSymbolParams({
                        interval: "D",
                        style: (0, M.isRangeStyle)(this.style()) ? (0, A.getLastUsedSingleValueBasedStyle)() : void 0
                    }), this._intradayRestricted.fire(e, t))
                }
                _withoutRestrictedIntradayInterval(e) {
                    if (this._symbolResolvingActive.value() || this._model.isSnapshot()) return e;
                    const t = this.symbolInfo(),
                        i = void 0 !== e.symbol && !this.symbolSameAsResolved(e.symbol);
                    if (void 0 === e.interval || i || null === t || !(0, he.isIntradayRestrictedResolution)(e.interval) || !(0, he.isIntradayExchangeRestricted)(t)) return e;
                    this._intradayRestricted.fire(t, !1);
                    const s = void 0 !== e.style && d.Interval.isEqual((0, Ne.getResolutionByChartStyle)(e.style, this.interval(), this._model.defaultResolutions()), e.interval);
                    return { ...e,
                        interval: (0, he.isIntradayRestrictedResolution)(this.interval()) ? "D" : void 0,
                        style: s ? void 0 : e.style
                    }
                }
                _restrictBondData() {
                    this._stopStudiesForRestrictedBond(), this._seriesSource.stopWithError(), this._isBondDataRestricted = !0, this._applyInvalidSymbolState(), this._clearPriceScalesForRestrictedBond();
                    for (const e of this._model.allStudies()) e.updateBondComparisonStatus()
                }
                _clearPriceScalesForRestrictedBond() {
                    for (const e of this._model.panes()) e.clearPriceRanges()
                }
                _stopStudiesForRestrictedBond() {
                    this._withStudyBindings(e => e.stop()), this._model.allStudies().filter(e => e.isStarted()).forEach(e => e.stop()), this._model.sessions().get() ? .stop(), this._model.allLineToolsIncludingHidden().filter(St.isStudyLineTool).forEach(e => e.stop()), this._areStudiesStoppedForRestrictedBond = !0
                }
                _restartStudiesStoppedForRestrictedBond() {
                    if (this._areStudiesStoppedForRestrictedBond) {
                        this._areStudiesStoppedForRestrictedBond = !1, this._withStudyBindings(e => e.restart());
                        for (const e of this._model.allStudies()) e.isStarted() || e.restart();
                        this._model.sessions().get() ? .restart()
                    }
                }
                _onSymbolResolvedForSessionsTracking(e) {
                    this._sessionsTracker ? .tryToUpdateSessionSnapshot({
                        sessionType: e.subsession_id ? ? null,
                        symbolName: e.pro_name,
                        symbolType: e.type,
                        interval: this.interval(),
                        isDWM: this.isDWM(),
                        isReplay: null !== this._replaySubscriber.value()
                    })
                }
                _onSymbolErrorForSessionsTracking() {
                    this._sessionsTracker ? .resetIndirectSessionSource()
                }
                _onSessionIdPropertyChanged() {
                    this._sessionIdChanged.fire(), this.isDWM() || (this._saveLeftEdgeIfRequired(!1), this.restart(!0), this._updateLastPriceAnimationActive()), this._syncModel = null
                }
                _subscribeRestartToSessionIdChange() {
                    this.properties().childs().sessionId.subscribe(this, this._onSessionIdPropertyChangedBound)
                }
                _unsubscribeRestartToSessionIdChange() {
                    this.properties().childs().sessionId.unsubscribe(this, this._onSessionIdPropertyChangedBound)
                }
                _updateLastPriceAnimationActive() {
                    if (!this._options.lastPriceAnimationEnabled || (0, v.isFeaturesetEnabled)("disable_pulse_animation")) return;
                    const e = this._lastPriceAnimationActive,
                        t = this.properties().childs(),
                        i = this.symbolInfo();
                    this._lastPriceAnimationActive = (0, lt.isLastPriceAnimationActive)({
                        style: t.style.value(),
                        visible: t.visible.value(),
                        isSnapshot: this._model.isSnapshot(),
                        hasSymbolInfo: !!i,
                        isRegularSession: !i || (0, A.isRegularSessionId)(this.sessionIdProxyProperty().value(), i),
                        isDWM: this.isDWM(),
                        currentSession: this.currentSession()
                    }), this._lastPriceAnimationActive && e !== this._lastPriceAnimationActive && this.model().invalidate(Me.InvalidationMask.cursor())
                }
                _onPropertiesChanged(e) {
                    const t = this._properties.childs();
                    if (e === t.symbol || e === t.interval || e === t.timeframe) return;
                    const i = this._id.value();
                    this.createPaneView(), this.updateAllViews((0, Oe.sourceChangeEvent)(i)), this.model().updateSource(this), (0, b.emit)("series_properties_changed", i)
                }
                _recalcSymbolTextSourceProxyProperty() {
                    this._textSourceIsAlwaysTickerRestrictionEnabled ? this._symbolTextSourceProxyProperty.setValue("ticker") : this._symbolTextSourceProxyProperty.setValue(this._properties.childs().statusViewStyle.childs().symbolTextSource.value())
                }
                _clearStylePlot(e, t) {
                    if (0 === e.size()) return;
                    if (void 0 === t && e !== this.nsBars()) return void(this._precomputedBarStyles = new WeakMap);
                    const i = t ? ? (0, n.ensureNotNull)(e.firstIndex()),
                        s = (0, n.ensureNotNull)(e.lastIndex()) + 1;
                    e.range(i, s).each((e, t) => (this._precomputedBarStyles.delete(t), !1))
                }
                _visibleBarsCount() {
                    const e = this._model.timeScale().visibleBarsStrictRange();
                    return e ? .count()
                }
                _symbolForResolve() {
                    const e = this.symbol();
                    return this._seriesSource.symbolSameAsResolved(e) ? this._seriesSource.resolvedSymbol() ? ? e : e
                }
                _shouldDefineNumberOfBarsForModifySeries(e) {
                    return !1
                }
                _onShowCountdownChanged(e) {
                    e.value() ? this._countdownUpdateTimer = this._model.setInterval(() => {
                        this._priceAxisView.updateCountdown ? .(), this._projectionPriceAxisView.updateCountdown ? .()
                    }, 500) : null !== this._countdownUpdateTimer && (this._model.clearInterval(this._countdownUpdateTimer), this._countdownUpdateTimer = null)
                }
                _onFormatterPropsChanged() {
                    this._recreateFormatter(), this._model.fullUpdate()
                }
                _updateStatus(e) {
                    e.seriesStatus !== N.Status.UnsupportedResolution && this._unsupportedResolutionState.setValue(null), this._status.setValue(e)
                }
                _wasCompletedBefore() {
                    return this.isCompleted() && (this._studyBindings ? .wasCompletedBefore() ? ? !0)
                }
                _withStudyBindings(e) {
                    null === this._studyBindings ? this._studyBindingsLoader ? .callFunction(e) : e(this._studyBindings)
                }
                _firstBarRow() {
                    const e = this.model().timeScale().visibleBarsStrictRange();
                    if (null === e) return null;
                    const t = this.data().search(e.firstBar(), y.PlotRowSearchMode.NearestRight);
                    return null !== t ? t : this.data().search(e.firstBar(), y.PlotRowSearchMode.NearestLeft)
                }
                _colorOnPrevBar() {
                    const e = new Map([
                        [W.ChartStyle.Candle, "candleStyle"],
                        [W.ChartStyle.Bar, "barStyle"],
                        [W.ChartStyle.VolCandle, "volCandlesStyle"],
                        [W.ChartStyle.HeikinAshi, "haStyle"],
                        [W.ChartStyle.Column, "columnStyle"]
                    ]);
                    e.set(W.ChartStyle.VolFootprint, "volFootprintStyle");
                    const t = e.get(this.style());
                    return !!t && this._properties.childs()[t].childs().barColorsOnPrevClose.value()
                }
                _syncRangeWithInterval(e) {
                    d.Interval.isRange(e) && this._properties.childs().rangeStyle.childs().inputs.childs().range.setValue(d.Interval.parse(e).multiplier())
                }
                _restartIfStyleMatches(e) {
                    this.style() === e && this.restart()
                }
                constructor(e, t, l, c, p = {}) {
                    super(e, T.MainSeriesId.Value), this.isSeries = !0, this.requestingStyleIsNotSupported = new u.Delegate, this.requestingStyleSupportRecovered = new u.Delegate, this._paneView = null, this._futureBarsPaneView = null, this._projectionBarsPaneView = null, this._waterlineView = null, this._priceLineView = null, this._gotoDateView = null, this._baseHorizontalLineView = null, this._priceStep = null, this._symbolInfo = new r.WatchedValue(null), this._isPrePostMarketPricesAvailableProperty = new E.Property(!1), this._isOvernightMarketPricesAvailableProperty = new E.Property(!1), this._isBackAdjustmentForbiddenProperty = new E.Property(!0), this._isSettlementAsCloseForbiddenProperty = new E.Property(!0), this._highLowPriceCache = new Map, this._averagePriceCache = new Map, this._prevClosePriceAxisView = null, this._priceScaleAboutToBeChanged = new u.Delegate, this._onRestarted = new u.Delegate, this._intradayRestricted = new u.Delegate, this._onStatusChanged = new u.Delegate, this._intervalChanged = new u.Delegate, this._sessionIdChanged = new u.Delegate, this._requestMoreDataAvailable = !0, this._lineStyleLastPriceCirclePaneView = new De.LastPriceCirclePaneView(this), this._prevClosePriceLineView = null, this._dataPoweredBy = null, this._symbolResolvingActive = new r.WatchedValue(!1), this._predictBars = 0, this._isFullSessionFutureTickmarksMode = !1, this._syncModel = null, this._data = null, this._lastCompleteFlags = null, this._barColorerCache = null, this._marketStatusQuotesSymbol = null, this._marketStatusQuotesResolvedSymbol = null, this._quotesLastSplits = new r.WatchedValue(null), this._overriddenLastSplits = new r.WatchedValue(null), this._lastSplits = (0, o.combine)((e, t) => t || e, this._quotesLastSplits.weakReference(), this._overriddenLastSplits.weakReference()), this._boxSizeValue = new r.WatchedValue, this._base = 100, this._pointValue = 1, this._formattingDeps = null, this._defaultFormatter = new B.PriceFormatter({
                            priceScale: this._base
                        }), this._formatter = new B.PriceFormatter({
                            priceScale: this._base
                        }), this._ignoreMinMoveFormatter = new B.PriceFormatter({
                            priceScale: this._base
                        }), this._ignoreMinMovePriceStep = null,
                        this._lastBarCloseTime = null, this._onSessionIdPropertyChangedBound = this._onSessionIdPropertyChanged.bind(this), this._ignoreSessionIdProxyPropertyChanges = !1, this._realignLineToolsBound = this._realignLineTools.bind(this), this._textSourceIsAlwaysTickerRestrictionEnabled = !1, this._lastPriceAnimationActive = !1, this._currentSession = h.MarketStatus.Close, this._onStyleChanged = new u.Delegate, this._obsoleteZOrder = 0, this._seriesErrorMessage = null, this._isBondDataRestricted = !1, this._lastIntradayCheckedProName = null, this._areStudiesStoppedForRestrictedBond = !1, this._seriesAlwaysFalseHibernatedVW = new r.WatchedValue(!1), this._styleToRecover = null, this._rangeStyleIntervalCoupling = null, this._metricToRecover = null, this._precomputedBarStyles = new WeakMap, this._doNotShowLastAvailableBar = !1, this._gotoDateResultCleared = !1, this._endOfDataPaneView = null, this._delayStatusPaneView = null, this._pendingTimeRange = null, this._replaySubscriber = new r.WatchedValue(null), this._symbolIntervalChanged = new u.Delegate, this._isReplayResolutionAvailableForUser = null, this._onInReplayStateChanged = new u.Delegate, this._onReplaySubscriberSeriesModified = new u.Delegate, this._paramsNotApplicableForReplay = new u.Delegate, this._onTimeFrameApplied = new u.Delegate, this._seriesLoaded = !1, this._awaitingFirstData = !0, this._firstDataSinceRestart = !1, this._seriesCompleted = !1, this._status = new r.WatchedValue({
                            seriesStatus: N.Status.Offline
                        }), this._prevRequestedInterval = "", this._unsupportedResolutionState = new r.WatchedValue(null), this._countdownUpdateTimer = null, this._deferredDestroyed = (0, w.createDeferredPromise)(), this._volumePointWeights = null, this._studyBindings = null, this._studyBindingsLoader = null, this._lineColorAtYPercentFromTop = new ge.GradientColorCache, this._savedLeftEdge = null, this._pendingScrollToLeftEdge = null, this._symbolSourceWV = new r.WatchedValue(this), this._currencyOriginSource = new r.WatchedValue(this), this._unitOriginSource = new r.WatchedValue(this), this._updateTimeScaleTimePointWeights = () => {
                            this._model.timeScale().setTimePointWeights(this.style() === W.ChartStyle.VolCandle ? this._volumePointWeights : null)
                        }, this._readFirstPrice = e => this._barFunction(e, x.BarFunctionTargetValue.FirstPrice), this._solutionOpener = p.solutionOpener ? ? null, this._createIncidentsSource = p.createIncidentsSource ? ? null, this._isPaidForProfessional = p.isPaidForProfessional ? ? null, this._symbolStatusServices = p.symbolStatusServices ? ? null;
                    const m = t.childs(),
                        y = m.interval;
                    this._intervalObj = new r.WatchedValue(d.Interval.parse(y.value())), y.subscribe(this, () => this._intervalObj.setValue(d.Interval.parse(y.value()))), this._seriesStatus = (0, o.combine)(zt, this._status.weakReference()), this._studyBindings = new ye.SeriesStudiesBindings(this), this._withStudyBindings(e => {
                        e.onStatusChanged().subscribe(this, () => {
                            const t = this.status(),
                                i = this._status.value(),
                                n = e.status();
                            n ? .type !== bt.StudyStatusType.Error || this.isFailed() || (this._seriesErrorMessage = (0, vt.convertStudyStatusToString)(n)), this._updateStatus({ ...this._status.value(),
                                additionalStudyStatus: n
                            }), this.status() !== t && (this._statusView.update(), this._model.updateSource(this)), (0,
                                s.default)(i, this._status) || this._onStatusChanged.fire()
                        })
                    }), this._seriesSource = new Fe.SeriesDataSource(e.chartApi(), "s", c);
                    const _ = this._seriesSource.dataEvents();
                    _.symbolResolved().subscribe(this, this._onSymbolResolved), _.symbolError().subscribe(this, this._onSymbolError), _.seriesTimeFrame().subscribe(this, this._onSeriesTimeFrame), _.seriesError().subscribe(this, this._onSeriesError), _.loading().subscribe(this, this._onSeriesLoading), _.completed().subscribe(this, this._onSeriesCompleted), _.dataUpdated().subscribe(this, this._onDataUpdated), _.barReceived().subscribe(this, this._onBarReceived), _.unsupportedResolutionRequested().subscribe(this, this._onUnsupportedResolutionRequested), _.cleared().subscribe(this, this._onSeriesDataCleared), this._quotesProvider = new Y.QuotesProvider(void 0, e.collapsed().spawnOwnership()), this._quotesProvider.quotesUpdate().subscribe(this, this._onQuotesUpdate), this._marketStatusQuotesProvider = new Y.QuotesProvider("full", e.collapsed().spawnOwnership()), this._withStudyBindings(e => e.bindToSeriesProperties(t)), this._properties = t, m.currencyId.subscribe(this, this._onCurrencyChanged), m.unitId.subscribe(this, this._onUnitChanged), m.metricId.subscribe(this, this._onMetricChanged), m.timeframe.subscribe(this, this.changeTimeFrame), t.subscribe(this, this._onPropertiesChanged), this._sessionIdProxyProperty = new E.Property(m.sessionId.value()), m.sessionId.subscribe(this, () => this._updateSessionIdProxyProperty()), this._sessionIdProxyProperty.subscribe(this, this._onSessionIdProxyPropertyChanged), this._loadTimeTracker = new ne.SeriesLoadTimeTracker({
                        dataEvents: _,
                        turnaround: () => this._seriesSource.turnaround(),
                        isInReplay: () => this._isInReplay.value(),
                        report: re.reportSeriesLoadTime
                    }), this._sessionsTracker = (0, oe.createChartSessionsTracker)(this._model), null !== this._sessionsTracker && (_.symbolResolved().subscribe(this, this._onSymbolResolvedForSessionsTracking), _.symbolError().subscribe(this, this._onSymbolErrorForSessionsTracking), _.symbolInvalid().subscribe(this, this._onSymbolErrorForSessionsTracking)), this._symbolTextSourceProxyProperty = new E.Property, this._recalcSymbolTextSourceProxyProperty(), m.statusViewStyle.childs().symbolTextSource.subscribe(this, this._recalcSymbolTextSourceProxyProperty), this._symbolTextSourceProxyProperty.subscribe(this, () => e.lightUpdate()), this._options = (0, a.merge)((0, a.clone)(Wt), l), this._prevChartStyle = m.style.value(), this._priceAxisView = new Q.SeriesPriceAxisView(this, e, {
                        alwaysShowGlobalLast: !Mt,
                        showCountdown: l.countdownEnabled
                    });
                    let g = null;
                    Et || Mt || (g = new Q.SeriesPriceAxisView(this, e, {
                            visibleOnHistoryOnly: !0,
                            showSymbolLabel: !1,
                            showCountdown: !1,
                            alwaysShowGlobalLast: !1,
                            useSolidBodyColor: !1
                        })), this._priceLinePriceAxisView = new we.SeriesPriceLineAxisView(this), this._priceLineAxisViews = [this._priceLinePriceAxisView], this._projectionPriceAxisView = new Pe.ProjectionSeriesPriceAxisView(this, e, {
                            showCountdown: l.countdownEnabled
                        }), this._priceAxisViews = [this._priceAxisView, this._projectionPriceAxisView], null !== g && this._priceAxisViews.push(g), this._prevClosePriceAxisView = new Se.PrevCloseSeriesPriceAxisView(this, e),
                        this._priceAxisViews.unshift(this._prevClosePriceAxisView), this._prevClosePriceLineView = new be.SeriesPrevClosePriceLinePaneView(this), this._panePriceAxisView = new Te.PanePriceAxisView(this._priceAxisView, this, e), this._historyPricePanePriceAxisView = null !== g ? new Te.PanePriceAxisView(g, this, e) : null, this._projectionPanePriceAxisView = new Te.PanePriceAxisView(this._projectionPriceAxisView, this, e), this._labelPaneViews = [this._panePriceAxisView, this._projectionPanePriceAxisView], null !== this._historyPricePanePriceAxisView && this._labelPaneViews.push(this._historyPricePanePriceAxisView), this._highLowAvgPaneViews = [], this._averagePaneViews = [], this._createHighLowAvgViews(), this._subscribeRestartToSessionIdChange(), m.visible.subscribe(this, this._updateLastPriceAnimationActive), this._updateLastPriceAnimationActive(), m.minTick.subscribe(this, this._onFormatterPropsChanged), this._dataWindowView = new ke.SeriesDataWindowView(this, e), this._legendView = new U.SeriesLegendView(this, e), this._statusView = new $.SeriesStatusView(this, m.statusViewStyle), this._floatingTooltipView = new Ct.SeriesChartFloatingTooltipView(e), this._marketStatusModel = new z.MarketStatusModel(this._marketStatusQuotesProvider ? ? this._quotesProvider), this._dataUpdatedModeModel = At ? new q.DataUpdatedModeModel(this._symbolInfo.spawn().ownership(), this._seriesStatus.spawn().ownership(), (0, wt.createWVFromGetterAndSubscription)(() => this._lastCompleteFlags ? .rt_update_period, _.completed()).ownership(), this._isPaidForProfessional) : null, this._dataProblemModel = new G.DataProblemModel(this._quotesProvider, this._symbolInfo.spawn().ownership(), this._createIncidentsSource), m.backAdjustment.subscribe(this, () => {
                            this.isStarted() && this.restart()
                        }), m.settlementAsClose.subscribe(this, () => {
                            this.isDWM() && this.isStarted() && this.restart()
                        }), this._symbolResolvingActive.subscribe(this._realignLineToolsBound), this._intervalChanged.subscribe(this, this._realignLineToolsBound), this._intervalChanged.subscribe(this, () => this._checkChartStyle()), (0, v.isFeaturesetEnabled)("widget") || Promise.all([i.e(22699), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(90647), i.e(56259), i.e(57817), i.e(26369), i.e(23123), i.e(53537), i.e(91951), i.e(56438), i.e(98143), i.e(91833)]).then(i.bind(i, 915957)).then(e => {
                            this._endOfDataPaneView = new e.EndOfDataLollipopPaneView(this, this._solutionOpener)
                        }), this._withStudyBindings(e => e.syncStudy(this.style())), this._aliasSymbolInfo = (0, Z.createAliasSymbolInfoWV)(this._symbolInfo.weakReference(), this._model.symbolAliasService()), this._aliasSymbolInfo.subscribe(() => this._onFormatterPropsChanged()), (0, v.isFeaturesetEnabled)("alerts") && this._symbolResolvingActive.subscribe(this._updateAlertCreationAvailableBound), this._model.onWidget() || this._model.isSnapshot() || this._symbolInfo.subscribe(e => {
                            if ((0, F.getSymbolDelaySeconds)(e) > 0) {
                                if (this._delayStatusPaneView) return;
                                this._delayStatusPaneView = new pe.AsyncResourceWrapper(Promise.all([i.e(4332), i.e(12448)]).then(i.bind(i, 691305)).then(({
                                    DelayStatusPaneView: e
                                }) => new e(this, this._isPaidForProfessional, this._symbolStatusServices)), e => {
                                    e.destroy(),
                                        this._delayStatusPaneView = null
                                })
                            } else this._delayStatusPaneView ? .destroy()
                        }), this.createPaneView(), this._properties.addExcludedKey("visible", P.PropertyKeyType.DefaultsKey), this._properties.addExcludedKey("currencyId", P.PropertyKeyType.DefaultsKey), this._futureBarsPaneView = null, this._priceLineView = null, this._baseHorizontalLineView = new ft.SeriesHorizontalBaseLinePaneView(this);
                    for (const [, e] of Object.entries(M.STYLE_SHORT_NAMES)) this._properties.child(`${e}Style`) ? .subscribe(this, () => this.invalidateBarStylesCache());
                    const S = m.renkoStyle.childs().inputs.childs();
                    S.boxSize.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Renko)), S.style.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Renko)), S.atrLength.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Renko)), S.percentageLTP.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Renko)), S.wicks.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Renko)), S.sources.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Renko)), m.pbStyle.childs().inputs.childs().lb.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.LineBreak));
                    const b = m.kagiStyle.childs().inputs.childs();
                    b.reversalAmount.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Kagi)), b.style.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Kagi)), b.atrLength.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Kagi)), b.percentageLTP.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Kagi));
                    const C = m.pnfStyle.childs().inputs.childs();
                    C.boxSize.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), C.reversalAmount.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), C.sources.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), C.style.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), C.atrLength.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), C.percentageLTP.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), C.oneStepBackBuilding.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.PnF)), m.rangeStyle.childs().inputs.childs().phantomBars.subscribe(this, () => this._restartIfStyleMatches(W.ChartStyle.Range)), this._isDWMProperty = new E.Property(this.isDWM()), this._onRestarted.subscribe(this, () => this._isDWMProperty.setValue(this.isDWM())), m.dividendsAdjustment ? .subscribe(this, () => {
                            const e = (0, n.ensureDefined)(m.dividendsAdjustment).value();
                            (0, f.trackEvent)("Dividends adjust", !0 === e ? "On" : "Off"), this.restart()
                        }), this._dataPoweredBy = null, m.showCountdown.subscribe(this, this._onShowCountdownChanged), this._onShowCountdownChanged(m.showCountdown), this._recreatePriceFormattingDependencies(), m.lineStyle.childs().priceSource.subscribe(this, this._updateBarFunction), m.lineWithMarkersStyle.childs().priceSource.subscribe(this, this._updateBarFunction), m.steplineStyle.childs().priceSource.subscribe(this, this._updateBarFunction), m.areaStyle.childs().priceSource.subscribe(this, this._updateBarFunction),
                        m.baselineStyle.childs().priceSource.subscribe(this, this._updateBarFunction), m.columnStyle.childs().priceSource.subscribe(this, this._updateBarFunction), m.tpoStyle.childs().priceSource.subscribe(this, this._updateBarFunction), this._updateBarFunction(), this._isInReplay = (0, o.combine)(e => null !== e, this._replaySubscriber.weakReference()), this._valuesProvider = new Pt.SeriesValuesProvider(this, this.model()), this._legendValuesProvider = new Le.SeriesLegendValuesProvider(this, this.model()), this._tableViewValuesProvider = new xt.SeriesTableViewValuesProvider(this, this.model()), this._dataWindowValuesProvider = new Pt.SeriesValuesProvider(this, this.model()), this._valuesProvider = new Pt.SeriesValuesProvider(this, this.model()), this._chartFloatingTooltipValuesProvider = new Ie.SeriesChartFloatingTooltipValuesProvider(this, this.model()), this._isCurrencyOrigin.setValue(!0), this._isUnitOrigin.setValue(!0);
                    const L = () => {
                        const t = this._symbolInfo.value(),
                            i = (0, F.symbolUnit)(t, e.unitConversionEnabled());
                        null !== t && null !== i ? this._unitMetaData.setValue({
                            unitOriginName: this.proSymbol(),
                            convertibleGroups: (0, Rt.unitConvertibleGroups)(t, i, this._availableUnits.value()),
                            isConvertedToOtherUnit: (0, F.isConvertedToOtherUnit)(t, e.unitConversionEnabled()),
                            originalUnit: (0, F.symbolOriginalUnit)(t, e.unitConversionEnabled()),
                            currentUnit: i
                        }) : this._unitMetaData.setValue(null)
                    };
                    this._availableUnits = e.availableUnits().spawn(), this._symbolInfo.subscribe(() => {
                        const e = this._symbolInfo.value(),
                            t = (0, A.symbolCurrency)(e);
                        null !== e && null !== t ? this._currencyMetaData.setValue({
                            originalCurrency: (0, A.symbolOriginalCurrency)(e),
                            currentCurrency: t,
                            baseCurrency: (0, F.symbolBaseCurrency)(e),
                            isCurrencyConvertible: (0, F.symbolCurrencyConvertible)(e),
                            isConvertedToOtherCurrency: (0, A.isConvertedToOtherCurrency)(e),
                            currencyOriginName: this.proSymbol()
                        }) : this._currencyMetaData.setValue(null)
                    }), this._symbolInfo.subscribe(L), this._availableUnits.subscribe(L)
                }
            }
        },
        268372(e, t, i) {
            "use strict";
            i.d(t, {
                LineStudyPlotStyle: () => s.LineStudyPlotStyle,
                StudyPlotDisplayTarget: () => s.StudyPlotDisplayTarget,
                StudyPlotType: () => s.StudyPlotType,
                doesLinePlotStyleSupportFillBreaks: () => s.doesLinePlotStyleSupportFillBreaks,
                doesLinePlotStyleSupportLineStyle: () => s.doesLinePlotStyleSupportLineStyle,
                isAlertConditionPlot: () => s.isAlertConditionPlot,
                isArrowsPlot: () => s.isArrowsPlot,
                isBarColorerPlot: () => s.isBarColorerPlot,
                isBgColorerPlot: () => s.isBgColorerPlot,
                isCandleBorderColorerPlot: () => s.isCandleBorderColorerPlot,
                isCandleWickColorerPlot: () => s.isCandleWickColorerPlot,
                isCharsPlot: () => s.isCharsPlot,
                isColorerPlot: () => s.isColorerPlot,
                isDataPlot: () => s.isDataPlot,
                isDownColorerPlot: () => s.isDownColorerPlot,
                isLinePlot: () => s.isLinePlot,
                isNonVisualPlot: () => s.isNonVisualPlot,
                isOhlcClosePlot: () => s.isOhlcClosePlot,
                isOhlcColorerPlot: () => s.isOhlcColorerPlot,
                isOhlcHighPlot: () => s.isOhlcHighPlot,
                isOhlcLowPlot: () => s.isOhlcLowPlot,
                isOhlcOpenPlot: () => s.isOhlcOpenPlot,
                isOhlcPlot: () => s.isOhlcPlot,
                isOhlcPlotStyleBars: () => s.isOhlcPlotStyleBars,
                isOhlcPlotStyleCandles: () => s.isOhlcPlotStyleCandles,
                isPaletteColorerPlot: () => s.isPaletteColorerPlot,
                isPlotSupportDisplay: () => s.isPlotSupportDisplay,
                isPlotTitleDefined: () => s.isPlotTitleDefined,
                isPlotWithTechnicalValues: () => s.isPlotWithTechnicalValues,
                isShapesPlot: () => s.isShapesPlot,
                isTextColorerPlot: () => s.isTextColorerPlot,
                isUpColorerPlot: () => s.isUpColorerPlot
            });
            var s = i(522257)
        },
        29197(e, t, i) {
            "use strict";

            function s(e, t = "shift", i) {
                return {
                    studyConstructorAsyncGetter: e,
                    colorRotationMode: t,
                    colorRotationComparator: i
                }
            }
            i.d(t, {
                addStudyInfoToMap: () => r,
                createStudyInfo: () => s,
                getStudyClassName: () => a,
                getStudyInfoByName: () => o
            });
            const n = new Map;

            function r(e, t) {
                n.set(e, t)
            }

            function o(e) {
                return n.get(e)
            }

            function a(e) {
                for (const [t, i] of n.entries())
                    if (i.studyConstructor === e) return t;
                return null
            }
        },
        904187(e, t, i) {
            "use strict";
            i.d(t, {
                emptyPineId: () => _.emptyPineId,
                isStudyDescriptor: () => _.isStudyDescriptor,
                studyMetaInfoRepository: () => v
            });
            var s = i(958409),
                n = i(252451),
                r = i(93738),
                o = i(826408),
                a = i(48580),
                l = i(238182),
                u = i(757536),
                c = i(421977),
                d = i(868573),
                h = i(42816),
                p = i(670801),
                m = i(316653),
                y = i(227406),
                _ = i(52452);
            const g = (0, a.getLogger)("Chart.Studies.StudyMetaInfoRepository", {
                color: "#606"
            });
            class f {
                async requestMetaInfo() {
                    if (null === this._rawStudiesMetaInfoDeferredPromise) {
                        this._rawStudiesMetaInfoDeferredPromise = (0, y.createDeferredPromise)();
                        const e = await this._chartApi.requestMetadata(),
                            t = e.params[1].metainfo.slice(); {
                            const i = e.params[1].migrations.slice();
                            this._processSiteMetaInfo(t, i)
                        }
                        this._studyVersioning = new d.StudyVersioning(this._javaStudiesMetaInfo, this._studiesMigrations), this._requestFinished(), this._rawStudiesMetaInfoDeferredPromise.resolve(this._rawStudiesMetaInfo)
                    }
                    return this._rawStudiesMetaInfoDeferredPromise.promise
                }
                async findById(e) {
                    this._isReady || await this.requestMetaInfo();
                    const t = this._findStudyMetaInfo(e);
                    if (null !== t) {
                        const e = this._compileErrors.get(t);
                        return e ? Promise.reject(e) : Promise.resolve(t)
                    }
                    return "pine" === e.type ? this._compilePine(e) : Promise.reject(`unexpected study id=${e.studyId} with type=${e.type}`)
                }
                findByIdSync(e) {
                    return this._findStudyMetaInfo(e)
                }
                isReady() {
                    return this._isReady
                }
                async findAllJavaStudies() {
                    return this._isReady || await this.requestMetaInfo(), this._javaStudiesMetaInfo
                }
                studyVersioning() {
                    return (0, o.ensureNotNull)(this._studyVersioning)
                }
                getInternalMetaInfoArray() {
                    return this._javaStudiesMetaInfo
                }
                addPineMetaInfo(e, t) {
                    const i = b(this._pineMetaInfoCache, e);
                    return t && (!Array.isArray(t) || t.length > 0) && (t = Array.isArray(t) ? new m.PineCompileFailErrorImpl({
                        warnings: [],
                        errors: t
                    }, e) : t, this._compileErrors.set(i, t)), i
                }
                async getLatestMetaInfoForPineStudy(e, t) {
                    const i = await (0, p.requestUserScripts)();
                    let s;
                    if (i) {
                        const n = i.find(t => t.scriptIdPart === e);
                        if (n) {
                            const e = c.Version.parse(t),
                                i = c.Version.parse(n.version);
                            e.isLess(i) && (s = n.version)
                        }
                    }
                    if (void 0 !== s) {
                        const t = {
                            type: "pine",
                            pineId: e,
                            pineVersion: s
                        };
                        return this.findById(t)
                    }
                    return null
                }
                _processMigrations(e) {
                    this._studiesMigrations = [];
                    for (let t = 0; e && t < e.length; t++) this._studiesMigrations.push(e[t])
                }
                _processSiteMetaInfo(e, t) {
                    for (const t of e) d.StudyVersioning.verifyInputsMaxValue(t), S(t);
                    this._rawStudiesMetaInfo = e, this._processMigrations(t);
                    for (const e of this._rawStudiesMetaInfo) b(this._javaStudiesMetaInfo, e);
                    (0, h.overrideStudyDefaults)(this._javaStudiesMetaInfo)
                }
                _processLibraryMetaInfo(e) {}
                _requestFinished() {
                    this._isReady = !0
                }
                _findStudyMetaInfo(e) {
                    return "java" === e.type ? ((0, o.assert)(0 !== this._javaStudiesMetaInfo.length, "Java studies metainfo should be define here"), this._javaStudiesMetaInfo.find(t => t.id === e.studyId) || null) : this._pineMetaInfoCache.find(t => t.scriptIdPart === e.pineId && (void 0 === e.pineVersion || (0, o.ensureDefined)(t.pine).version === e.pineVersion)) || null
                }
                _compilePine(e) {
                    g.logNormal(`Compiling ${e.pineId} script`);
                    const t = (0, p.translateScriptAsync2)(e.pineId, e.pineVersion || "last").then(({
                        metaInfo: t,
                        compileErrors: i
                    }) => (g.logNormal(`Compiling ${e.pineId} is successful`), this.addPineMetaInfo((0, o.ensureDefined)(t), i.errors)));
                    return t.catch(t => {
                        t instanceof m.PineCompileFailErrorImpl && this.addPineMetaInfo(t.metaInfo, t), g.logNormal(`Compiling ${e.pineId} is failed`)
                    }), t
                }
                constructor(e) {
                    this._isReady = !1, this._studyVersioning = null, this._rawStudiesMetaInfo = [], this._rawStudiesMetaInfoDeferredPromise = null, this._javaStudiesMetaInfo = [], this._pineMetaInfoCache = [], this._compileErrors = new WeakMap, this._studiesMigrations = [], this._chartApi = e
                }
            }

            function S(e) {
                e.description_localized = r.t(e.description, {
                    context: "study"
                }, i(884693))
            }

            function b(e, t) {
                const i = new l.StudyMetaInfo(t).state();
                (0, u.migrateMetaInfoAndPropState)(i);
                const s = new l.StudyMetaInfo(i);
                let n = !0;
                const r = e.findIndex(e => e.id === s.id);
                if (-1 === r) e.push(s);
                else {
                    const t = e[r],
                        i = void 0 !== t.pine ? c.Version.parse(t.pine.version) : null,
                        o = void 0 !== s.pine ? c.Version.parse(s.pine.version) : null;
                    null === o || null === i || o.isGreaterOrEqual(i) ? ((0, h.removeStudyDefaults)(t), e[r] = s) : n = !1
                }
                return n && (0, h.createStudyDefaults)(s), s
            }
            const v = (0, s.default)(() => new f((0, n.getChartApi)()))
        },
        385245(e, t, i) {
            "use strict";
            i.d(t, {
                CHART_TABLE_VIEW_ID: () => s
            });
            const s = "chart-table-view"
        },
        901947(e, t, i) {
            "use strict";
            i.d(t, {
                CHART_THEME_SWITCH_SERVICE: () => s
            });
            const s = (0, i(881594).createServiceDescriptor)("ChartThemeSwitchService")
        },
        395953(e, t, i) {
            "use strict";
            i.d(t, {
                getMaxResolutionValue: () => g,
                getResolutionValidationConfig: () => m,
                intervalIsSupported: () => P,
                isAvailable: () => f,
                isCustomSecondsAvailable: () => p,
                isIntervalEnabled: () => w,
                isResolutionMultiplierValid: () => y,
                isSecondsEnabled: () => S,
                isStandardSecondsResolution: () => b,
                mergeResolutions: () => _
            });
            var s = i(762304),
                n = i(252451),
                r = i(195539),
                o = i(216113),
                a = i(153855),
                l = i(613923),
                u = i(274007),
                c = i(482322),
                d = i(54842);
            const h = (0, a.isFeatureEnabled)("custom_ticks"),
                p = (0, a.isFeatureEnabled)("custom_second_intervals");

            function m() {
                return {
                    ticksEnabled: (0, r.isTicksEnabled)(),
                    validTickMultipliers: h ? null : (0, o.getStandardTicksMultipliers)(),
                    validSecondMultipliers: p ? null : (0, o.getStandardSecondsMultipliers)(),
                    maxSecondsMultiplier: p ? 299 : c.maxResolutionValues[l.ResolutionKind.Seconds]
                }
            }

            function y(e) {
                return (0, d.isResolutionMultiplierValid)(e, m())
            }

            function _(...e) {
                return (0, d.mergeResolutions)(m(), ...e)
            }

            function g(e) {
                return (0, d.getMaxResolutionValue)(e, m())
            }

            function f(e, t) {
                const i = l.Interval.parse(e);
                if (i.isRange()) return t.range.value();
                if (i.isRange()) return !1;
                if (!(0, r.isTicksEnabled)() && i.isTicks()) return !1;
                const s = i.value(),
                    n = t.dataFrequencyResolution.value();
                if (void 0 !== n && (0, c.compareResolutions)(s, n) < 0) return !1;
                const o = t.supportedResolutions.value();
                return void 0 !== o ? void 0 !== o.find(e => (0, u.normalizeIntervalString)(e) === s) : i.isTicks() ? Boolean(t.ticks.value()) : i.isIntraday() ? Boolean(t.intraday.value()) : i.isDWM()
            }

            function S() {
                return !0
            }

            function b(e) {
                const t = l.Interval.parse(e);
                return t.isSeconds() && ((0, o.getStandardSecondsMultipliers)() ? .includes(t.multiplier()) ? ? !1)
            }

            function v(e) {
                return !(!(0, r.isTicksEnabled)() && e.isTicks())
            }

            function w(e) {
                return v(l.Interval.parse(e))
            }

            function P(e, t) {
                if ((0, s.isFeaturesetEnabled)("allow_supported_resolutions_set_only")) {
                    const i = l.Interval.normalize(e);
                    return null !== i && f(i, t)
                } {
                    const i = l.Interval.parse(e);
                    if (!i.isValid() || !v(i)) return !1;
                    if (!(0, s.isFeaturesetEnabled)("custom_resolutions")) {
                        const t = l.Interval.normalize(e),
                            i = (0, n.getChartApi)().defaultResolutions().filter(w);
                        if (!t || -1 === i.indexOf(t)) return !1
                    }
                    const r = t.dataFrequencyResolution.value();
                    if (void 0 !== r && (0, c.getApplicableIntervalForFrequency)(r, i.value()) !== i.value()) return !1;
                    if (i.isRange()) return t.range.value();
                    if (i.isRange()) return !1;
                    if (i.isTicks()) return t.ticks.value();
                    if (i.isIntraday()) return t.intraday.value(); {
                        const e = t.supportedResolutions.value();
                        return !e || e.includes(i.value())
                    }
                }
            }
        },
        752294(e, t, i) {
            "use strict";
            i.d(t, {
                applyOverridesToStudy: () => u,
                applyOverridesToStudyDefaults: () => c
            });
            var s = i(826408),
                n = i(48580),
                r = i(522257),
                o = i(573846);
            const a = (0, n.getLogger)("Chart.Model.StudyPropertiesOverrider");

            function l(e, t, i, s) {
                const n = i.split(".");
                if (0 === n.length || 0 === n[0].length) return;
                const r = function(e) {
                        const t = e.split(":");
                        return {
                            name: t[0],
                            type: 2 === t.length ? t[1] : null
                        }
                    }(n[0]),
                    o = r.name,
                    l = r.type,
                    u = null !== l,
                    c = !u || "band" === l,
                    p = !u || "area" === l,
                    m = !u || "input" === l,
                    y = !u || "plot" === l ? h.getPlotIdByTitle(e, o) : null,
                    _ = c ? h.getBandIndexByName(e, o) : null,
                    g = p ? h.getFilledAreaIdByTitle(e, o) : null,
                    f = m ? h.getInputByName(e, o) : null,
                    S = t.hasOwnProperty(o);
                if ((null !== y ? 1 : 0) + (null !== _ ? 1 : 0) + (null !== g ? 1 : 0) + (null !== f ? 1 : 0) + (S ? 1 : 0) > 1) return void a.logWarn(`Study '${e.description}' has ambiguous identifier '${o}'`);
                const b = n[1];
                if (null !== y) {
                    if (1 === n.length) return void a.logWarn(`Path of sub-property of '${o}' plot for study '${e.description}' must be not empty`);
                    const i = n.slice(1);
                    d.applyPlotProperty(e, t, y, i, s)
                } else if (null !== f) d.applyInputValue(t, f, s);
                else if (null !== _) {
                    if (void 0 === b) return void a.logWarn(`Property name of '${o}' band for study '${e.description}' must be set`);
                    d.applyBandProperty(t, _, b, s)
                } else if (null !== g) {
                    if (void 0 === b) return void a.logWarn(`Property name of '${o}' area for study '${e.description}' must be set`);
                    d.applyFilledAreaProperty(t, g, b, s)
                } else S ? d.setRootProperty(t, n, s) : a.logWarn(`Study '${e.description}' has no plot or input '${o}'`)
            }

            function u(e, t) {
                const i = e.properties(),
                    s = i.state();
                for (const i in t) t.hasOwnProperty(i) && l(e.metaInfo(), s, i, t[i]);
                i.mergeAndFire(s)
            }

            function c(e, t, i, s) {
                for (const n in e) {
                    if (!e.hasOwnProperty(n)) continue;
                    const r = n.indexOf(".");
                    if (-1 === r) continue;
                    const o = n.substring(0, r),
                        u = h.getMetaInfoByDescription(t, o);
                    if (null === u) {
                        a.logWarn(`There is no such study ${o}`);
                        continue
                    }
                    const c = i(u);
                    null !== c ? (l(u, c, n.substring(r + 1), e[n]), s(u, c)) : a.logWarn(`Cannot apply overrides for study ${o}`)
                }
            }
            var d, h;
            ! function(e) {
                e.applyPlotProperty = function(e, t, i, n, l) {
                    if (void 0 === t.styles) return void a.logWarn("Study does not have styles");
                    const u = n[0];
                    if ("color" === u) {
                        const o = function(e, t, i) {
                            if (void 0 === e.plots) return null;
                            for (const s of e.plots) {
                                if (!(0, r.isPaletteColorerPlot)(s) || void 0 === t.palettes) continue;
                                const e = t.palettes[s.palette];
                                if (s.target === i && void 0 !== e) return e
                            }
                            return null
                        }(e, t, i);
                        return void
                        function(e, t, i, n, r) {
                            void 0 !== e.styles ? null === t && !isNaN(n) && n > 0 ? a.logWarn(`Study plot does not have color #${n}`) : ((0 === n || isNaN(n)) && ((0, s.ensureDefined)(e.styles[i]).color = String(r), n = 0), null !== t && ((0, s.ensureDefined)(t.colors ? .[n]).color = String(r))) : a.logWarn("Study does not have styles")
                        }(t, o, i, n.length > 1 ? parseInt(n[1]) : NaN, l)
                    }
                    const c = t.styles[i];
                    if (void 0 !== c && c.hasOwnProperty(u)) {
                        if ("plottype" === u) {
                            const e = o.plotTypeMap[String(l)];
                            if (void 0 === e) return void a.logWarn(`Unsupported plot type for plot: ${l}`);
                            l = e
                        }
                        c[u] = l
                    } else a.logWarn(`Study plot does not have property '${u}'`)
                }, e.applyBandProperty = function(e, t, i, s) {
                    if (void 0 === e.bands) return void a.logWarn("Study does not have bands");
                    const n = e.bands[t];
                    if (void 0 !== n && n.hasOwnProperty(i)) {
                        if ("plottype" === i) {
                            const e = o.plotTypeMap[String(s)];
                            if (void 0 === e) return void a.logWarn(`Unsupported plot type for band: ${s}`);
                            s = e
                        }
                        n[i] = s
                    } else a.logWarn(`Study band does not have property '${i}'`)
                }, e.applyFilledAreaProperty = function(e, t, i, s) {
                    if (void 0 === e.filledAreasStyle) return void a.logWarn("Study does not have areas");
                    const n = e.filledAreasStyle[t];
                    void 0 !== n && n.hasOwnProperty(i) ? n[i] = s : a.logWarn(`Study area does not have property '${i}'`)
                }, e.applyInputValue = function(e, t, i) {
                    void 0 !== e.inputs && e.inputs.hasOwnProperty(t) ? e.inputs[t] = i : a.logWarn(`Study does not have input '${t}'`)
                }, e.setRootProperty = function(e, t, i) {
                    if (0 === t.length) return;
                    let s = e;
                    for (const e of t.slice(0, -1)) {
                        if (null == s || !s.hasOwnProperty(e)) break;
                        s = s[e]
                    }
                    const n = t[t.length - 1];
                    null != s && s.hasOwnProperty(n) ? s[n] = i : a.logWarn(`Study does not have property ${t.join(".")}`)
                }
            }(d || (d = {})),
            function(e) {
                e.getInputByName = function(e, t) {
                        if (void 0 === e.inputs) return null;
                        t = t.toLowerCase();
                        for (const i of e.inputs)
                            if (i.name.toLowerCase() === t) return i.id;
                        return null
                    }, e.getPlotIdByTitle = function(e, t) {
                        if (void 0 === e.styles) return null;
                        t = t.toLowerCase();
                        for (const i in e.styles) {
                            const s = e.styles[i];
                            if ((void 0 !== s && void 0 !== s.title ? s.title : i).toLowerCase() === t) return i
                        }
                        return null
                    }, e.getFilledAreaIdByTitle = function(e, t) {
                        if (void 0 === e.filledAreas) return null;
                        t = t.toLowerCase();
                        for (const i of e.filledAreas)
                            if (i.title.toLowerCase() === t) return i.id;
                        return null
                    }, e.getBandIndexByName = function(e, t) {
                        if (void 0 === e.bands) return null;
                        t = t.toLowerCase();
                        for (let i = 0; i < e.bands.length; ++i)
                            if (e.bands[i].name.toLowerCase() === t) return i;
                        return null
                    },
                    e.getMetaInfoByDescription = function(e, t) {
                        t = t.toLowerCase();
                        for (const i of e)
                            if (i.description.toLowerCase() === t || i.shortDescription.toLowerCase() === t) return i;
                        return null
                    }
            }(h || (h = {}))
        },
        365556(e, t, i) {
            "use strict";
            i.d(t, {
                extractWidgetSettings: () => r,
                widgetSettingsBlacklist: () => s
            });
            const s = {
                whitelabel: !0,
                permissionOverrides: !0,
                linkCapturingAllowed: !0,
                symbol_search_default_exchange: !0,
                symbol_search_allowed_exchanges: !0
            };

            function n(e, t = []) {
                return Object.keys(e).forEach(i => {
                    (Object.prototype.hasOwnProperty.call(s, i) || t.includes(i)) && delete e[i]
                }), e
            }

            function r(e, t = [], i) {
                return function(e, t, i, s = [], r) {
                    const o = i.slice(1);
                    let a = {};
                    try {
                        const t = decodeURIComponent(o);
                        "" !== t && (a = JSON.parse(t), void 0 !== r && r(e, a), n(a, s))
                    } catch (e) {
                        a = {}, console.warn("Hash params parsing error! Hash params ignored.")
                    }
                    const l = t.slice(1);
                    let u = {};
                    try {
                        const i = t.includes("%") ? decodeURIComponent(l) : t;
                        new URLSearchParams(i).forEach((e, t) => {
                            u[t] = e
                        }), void 0 !== r && r(e, u), n(u, s)
                    } catch (e) {
                        u = {}, console.warn("Search query params parsing error! Search query params ignored.")
                    }
                    return Object.assign({}, e, a, u)
                }(e, location.search, location.hash, t, i)
            }
        },
        594404(e, t, i) {
            "use strict";
            i.d(t, {
                BRIDGE: () => s,
                BRIDGE_VERSION: () => n,
                WHITE_LABEL_REQUESTED_KEY: () => l,
                WRAPPER_MODE_KEY: () => o,
                WRAPPER_SHERIFF_ACTIONS: () => r,
                WRAPPER_THEME_KEY: () => a
            });
            const s = "tv-wc-bridge",
                n = 1,
                r = ["white-label", "hide-attribution-link", "no-links", "block", "expand-logo", "large-trade-logo"],
                o = "wc",
                a = "wcTheme",
                l = "whitelabel-requested"
        },
        651158(e, t, i) {
            "use strict";
            i.d(t, {
                getWrapperBridgeEnvironment: () => l,
                isWrapperFrame: () => o,
                isWrapperMode: () => r,
                isWrapperWhiteLabel: () => a
            });
            var s = i(552173),
                n = i(594404);

            function r(e) {
                return 1 === e[n.WRAPPER_MODE_KEY]
            }

            function o(e) {
                return r(e.hashSettings) && e.window.parent !== e.window
            }

            function a(e, t) {
                return !0 === e[n.WHITE_LABEL_REQUESTED_KEY] && t
            }

            function l() {
                return {
                    window,
                    hashSettings: (0, s.getInitDataField)("hashSettings") ? ? {}
                }
            }
        },
        929046(e, t, i) {
            "use strict";
            i.d(t, {
                FINANCIALS_VIEW_ID: () => s
            });
            const s = "financials"
        },
        345342(e, t, i) {
            "use strict";
            i.d(t, {
                AggregateError: () => n,
                accumulateErrors: () => r
            });
            class s extends Error {
                constructor(e, t, i) {
                    super(e), this.type = i, this.status = t
                }
            }
            class n extends Error {
                constructor(e) {
                    super(e.map(e => e.message).join("\n")), this.errors = [], this.errors = e
                }
            }

            function r(e, t) {
                return Object.entries(e).map(e => new s(e[1].join("\n"), t, e[0]))
            }
        },
        433645(e, t, i) {
            "use strict";
            i.d(t, {
                check: () => n
            });
            var s = i(712767);
            async function n() {
                const {
                    is_restricted: e
                } = await (0, s.getCountries)();
                return e
            }
        },
        215028(e, t, i) {
            "use strict";
            i.d(t, {
                showRestrictedCountryNotificationDialog: () => r
            });
            var s = i(93738),
                n = i(270931);

            function r() {
                (0, n.showWarning)({
                    title: s.t(null, void 0, i(413685)),
                    text: s.t(null, void 0, i(975338))
                })
            }
        },
        318528(e, t, i) {
            "use strict";
            i.d(t, {
                initOrderDialogLoader: () => d,
                showOrderDialogLoaderImmediately: () => c
            });
            const s = "loaderContainer-nvTz23Ev",
                n = "loaderOrderContainer-nvTz23Ev",
                r = "delayed-nvTz23Ev",
                o = "openAnimation-nvTz23Ev",
                a = "openOrderAnimation-nvTz23Ev";
            let l = null,
                u = null;

            function c() {
                u ? .classList.remove(r)
            }

            function d(e = !1, t = !1) {
                return l ? ? = async function(e, t) {
                    const c = document.querySelector("body"),
                        d = document.createElement("div");
                    c.classList.add("i-no-scroll"), d.classList.add(s), e && d.classList.add(n);
                    t && d.classList.add(r);
                    c.appendChild(d), u = d;
                    const {
                        renderOrderDialogSpaceLoader: h
                    } = await Promise.all([i.e(91951), i.e(88069)]).then(i.bind(i, 550631)), p = h(d);
                    e ? window.requestAnimationFrame(() => d.classList.add(a)) : d.classList.add(o);
                    return () => {
                        p(), d && c.contains(d) && c.removeChild(d), l = null, u = null
                    }
                }(e, t).catch(e => {
                    throw l = null, e
                }), l
            }
        },
        382122(e, t, i) {
            "use strict";
            async function s(e) {
                (await Promise.all([i.e(21791), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(54629), i.e(63082), i.e(62573), i.e(56249), i.e(85125), i.e(96066), i.e(61068), i.e(99543), i.e(30065), i.e(22375), i.e(77271), i.e(79443), i.e(53754), i.e(97765), i.e(62598), i.e(27611), i.e(73022), i.e(48839), i.e(23687), i.e(44096), i.e(61925), i.e(41737), i.e(11945), i.e(29347), i.e(71026), i.e(1861), i.e(67471), i.e(7775), i.e(95667), i.e(39979), i.e(19911), i.e(33291), i.e(81739), i.e(69311), i.e(36079), i.e(96149), i.e(2589), i.e(70992), i.e(69507), i.e(65638), i.e(46835), i.e(48472), i.e(12914), i.e(11951), i.e(71619), i.e(80447), i.e(43081), i.e(29166), i.e(18004), i.e(91317), i.e(59611), i.e(91951), i.e(90497), i.e(33864), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(13496), i.e(97051), i.e(87079), i.e(54672), i.e(50616), i.e(97202)]).then(i.bind(i, 378722))).openGoProOrderDialog(e)
            }
            i.d(t, {
                showGoProOrderDialog: () => s
            })
        },
        758043(e, t, i) {
            "use strict";
            async function s(e) {
                const {
                    loadPurchasedIndicatorsOpener: t,
                    ...s
                } = e, [n, r] = await Promise.all([Promise.all([i.e(21791), i.e(97941), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(16703), i.e(95325), i.e(90647), i.e(71421), i.e(99815), i.e(33207), i.e(56259), i.e(96927), i.e(15136), i.e(49883), i.e(67708), i.e(58712), i.e(98615), i.e(22371), i.e(45629), i.e(96125), i.e(5293), i.e(54629), i.e(63082), i.e(62573), i.e(56249), i.e(85125), i.e(96066), i.e(61068), i.e(99543), i.e(30065), i.e(22375), i.e(77271), i.e(79443), i.e(53754), i.e(97765), i.e(62598), i.e(27611), i.e(73022), i.e(48839), i.e(23687), i.e(44096), i.e(61925), i.e(41737), i.e(11945), i.e(29347), i.e(71026), i.e(1861), i.e(67471), i.e(7775), i.e(95667), i.e(39979), i.e(19911), i.e(33291), i.e(81739), i.e(69311), i.e(36079), i.e(96149), i.e(2589), i.e(70992), i.e(69507), i.e(65638), i.e(46835), i.e(48472), i.e(12914), i.e(11951), i.e(71619), i.e(80447), i.e(43081), i.e(29166), i.e(18004), i.e(91317), i.e(59611), i.e(91951), i.e(90497), i.e(33864), i.e(72879), i.e(23826), i.e(93278), i.e(94052), i.e(13496), i.e(97051), i.e(87079), i.e(54672), i.e(50616), i.e(97202)]).then(i.bind(i, 378722)), s.scriptPackageId ? t ? .().catch(() => {}) : void 0]);
                return n.openPaymentOrderDialog({ ...s,
                    openPurchasedIndicators: r
                })
            }
            i.d(t, {
                showPaymentOrderDialog: () => s
            })
        },
        781898(e, t, i) {
            "use strict";
            i.d(t, {
                visitPaymentPage: () => v
            });
            var s = i(93738),
                n = i(758043),
                r = i(310611),
                o = i(433645),
                a = i(215028),
                l = i(318528),
                u = i(496671),
                c = i(542884),
                d = i(898341),
                h = i(632468),
                p = i(525634),
                m = i(270931),
                y = function(e) {
                    return e.PAYPAL = "paypal", e.BITCOIN = "bitcoin", e
                }({}),
                _ = i(350538),
                g = i(760239),
                f = i(757538),
                S = i(266136),
                b = i(226212);

            function v(e = "y", t = {}, u) {
                const d = t.productName ? ? "pro",
                    p = (t.paymentMethod || y.PAYPAL) === y.BITCOIN ? "Bitcoin payment" : "Paypal payment",
                    v = u ? ? (0, l.initOrderDialogLoader)();
                window.runOrSignIn(async () => {
                    if ((0, h.isPurchaseBlockedInMobileApp)()) return (0, m.showWarning)({
                        title: s.t(null, void 0, i(968323)),
                        text: s.t(null, void 0, i(132254))
                    }), void(await v)();
                    const [l, u] = await Promise.all([(0, o.check)(), i.e(577).then(i.bind(i, 542737)).then(e => e.updateConversionData("gopro-payment-dialog")), S.shopConfService.ensureValidShopConf()]);
                    return l ? ((0, a.showRestrictedCountryNotificationDialog)(), void(await v)()) : "function" != typeof t.canVisit || t.canVisit() ? u.state.hasOpenedDispute ? ((0, m.showWarning)({
                        title: s.t(null, void 0, i(176403)),
                        text: s.t(null, void 0, i(894226)),
                        backdrop: !0,
                        buttonText: s.t(null, {
                            context: "dispute-dialog"
                        }, i(430725))
                    }), void(await v)()) : void S.shopConfService.runOrUpdate(() => {
                        let i = e;
                        !t.fixedCycle && Object.values(r.BillingCycle).includes(i) || (i = e.includes("y") ? r.BillingCycle.OneYear : r.BillingCycle.Monthly), window.user.is_trial && t.exchangesOnly && t.initialSelectedPackageName && (i = r.BillingCycle.Monthly);
                        const s = S.shopConfService.getProduct(d),
                            o = () => (0, n.showPaymentOrderDialog)({
                                productId: t.productName,
                                billingCycle: i,
                                fixedCycle: t.fixedCycle,
                                exchanges: t.selectedPackages,
                                scriptPackageId: t.scriptPackageId,
                                coupon: w(),
                                planStatus: t.planStatus,
                                initialSelectedPackageName: t.initialSelectedPackageName,
                                orderMode: t.orderMode,
                                initialState: {
                                    user: u.user,
                                    state: u.state
                                },
                                exchangesOnly: t.exchangesOnly,
                                isExpertPlan: s.is_expert,
                                onClose: t.onClose,
                                onPurchase: t.onPurchase,
                                onGoToPurchased: t.onGoToPurchased,
                                loadPurchasedIndicatorsOpener: t.loadPurchasedIndicatorsOpener,
                                source: t.source
                            });
                        if (t.isPromoOrder && s.text_id !== _.ExpertPlans.PremiumExpert) return o().then(async () => (await v)());
                        const a = 1 === t.selectedPackages ? .length ? t.selectedPackages[0].id : void 0;
                        return (0, c.showWithUserDeclarationDialog)({
                            callback: o,
                            isExpertProduct: s.is_expert,
                            isAiAddonPurchase: (0, g.isPurchasableAiAddonProductId)(d),
                            isPremiumNewsAddonPurchase: (0, f.isPremiumNewsAddonProductId)(d),
                            exchangeId: a
                        }).then(async () => {
                            (await v)()
                        })
                    }) : void(t.reloadIfCantVisit ? location.reload() : location.href = "/")
                }, {
                    source: p,
                    paidAccountCheck: S.shopConfService.getProduct(d).type === b.ProductType.ProPlan,
                    paidAccountSuccessButtonText: s.t(null, {
                        context: "order-dialog"
                    }, i(581525)),
                    onUnmountEvent: async () => {
                        u ? u() : (await v)()
                    },
                    username: t.username
                })
            }

            function w() {
                const {
                    coupon: e,
                    coupon_billing_cycle: t,
                    coupon_offer: i
                } = (0, u.getUrlParams)();
                if (t) return e;
                const s = window.user.available_offers[d.OFFERS.coupon];
                return s && (!(0, p.onGoPro)() || Boolean(i) || Object.keys(window.user.available_offers).every(e => e === d.OFFERS.coupon || window.user.available_offers[e] ? .can_be_skipped)) ? s.code : void 0
            }
        },
        760239(e, t, i) {
            "use strict";
            i.d(t, {
                AI_ADDON_BUNDLE_PLAN: () => r,
                AI_ADDON_PRODUCT_ID: () => n,
                isAiAddonProductId: () => o,
                isPurchasableAiAddonProductId: () => a
            });
            var s = i(350538);
            const n = "ai_addon",
                r = s.ProPlans.Pro;

            function o(e) {
                return a(e) || "ai_addon_promo" === e
            }

            function a(e) {
                return e === n || "ai_addon_decrease_price_test" === e || "ai_addon_increase_price_test" === e
            }
        },
        310611(e, t, i) {
            "use strict";
            i.d(t, {
                BillingCycle: () => s,
                MONTHLY_SUBSCRIPTION_DAYS_LEN: () => r,
                REFUND_DAYS_ALLOWANCE: () => o,
                WEEKLY_SUBSCRIPTION_DAYS_LEN: () => n
            });
            var s = function(e) {
                return e.Monthly = "m", e.ThreeMonths = "3m", e.OneYear = "y", e
            }({});
            const n = 7,
                r = 30,
                o = 14
        },
        151259(e, t, i) {
            "use strict";
            i.d(t, {
                GOPRO_ORDER_DIALOG_OPENER_SERVICE: () => s
            });
            const s = (0, i(881594).createServiceDescriptor)("GoProOrderDialogOpener")
        },
        114262(e, t, i) {
            "use strict";
            i.d(t, {
                ORDER_DIALOG_OPENER_SERVICE: () => s
            });
            const s = (0, i(881594).createServiceDescriptor)("OrderDialogOpener")
        },
        757538(e, t, i) {
            "use strict";
            i.d(t, {
                PREMIUM_NEWS_ADDON_BUNDLE_PLAN: () => r,
                PREMIUM_NEWS_ADDON_PRODUCT_ID: () => n,
                isPremiumNewsAddonProductId: () => o
            });
            var s = i(350538);
            const n = "premium_news",
                r = s.ProPlans.Pro;

            function o(e) {
                return e === n
            }
        },
        872261(e, t, i) {
            "use strict";
            i.d(t, {
                CUSTOM_SUFFIX: () => r,
                EA_SUFFIX: () => n,
                TRIAL_SUFFIX: () => s
            });
            const s = "_trial",
                n = "_discount",
                r = "_custom"
        },
        712767(e, t, i) {
            "use strict";
            i.d(t, {
                getCountries: () => r
            });
            var s = i(76475);
            let n = null;
            async function r() {
                if (null !== n) return n;
                const e = await (0, s.fetch)("/accounts/countries/", {
                    credentials: "include"
                });
                if (!e.ok) {
                    const t = await e.json();
                    throw Error(String(t))
                }
                const t = await e.json();
                return n = { ...t,
                    current_country_code: t.current_country_code ? ? "US"
                }, n
            }
        },
        283947(e, t, i) {
            "use strict";
            i.d(t, {
                canUpgradePlan: () => y,
                enabled: () => h,
                getConfig: () => m
            });
            var s = i(350538),
                n = i(173067),
                r = i(862087),
                o = i(226212),
                a = i(266136),
                l = i(826408),
                u = i(127711),
                c = i(502587),
                d = i(223038);

            function h(e, t, i) {
                const s = i ? ? window.user,
                    r = m(e, t, i);
                return !!r && !(r[n.ProductFeatures.DISABLE_ON_TRIAL] && (!s || s.is_trial))
            }
            s.ProPlans.Free, s.ProPlans.Free, s.ProPlans.Pro, s.ProPlans.Pro, s.ProPlans.ProTrial, s.ProPlans.ProTrial, s.ProPlans.ProRealtime, s.ProPlans.ProRealtime, s.ProPlans.ProRealtimeTrial, s.ProPlans.ProRealtimeTrial, s.ProPlans.ProPremium, s.ProPlans.ProPremium, s.ProPlans.ProPremiumTrial, s.ProPlans.ProPremiumTrial;
            s.ExpertPlans.ProExpert, s.ExpertPlans.ProExpert, s.ExpertPlans.PremiumExpert, s.ExpertPlans.PremiumExpert, s.ExpertPlans.ProExpertTrial, s.ExpertPlans.ProExpertTrial, s.ExpertPlans.PremiumExpertTrial, s.ExpertPlans.PremiumExpertTrial;

            function p(e) {
                const t = c[e];
                return t ? t.extends ? Object.assign({}, p(t.extends), t) : t : null
            }

            function m(e, t, i) {
                let n = p(t || (function(e) {
                    const t = e ? ? window.user;
                    let i = t ? .pro_plan || s.ProPlans.Free;
                    return i !== s.ProPlans.Free && !(0, d.isTrialProduct)(i) || (i = (0, d.getProductForTrial)(i)), i
                }(i) ? ? ""));
                if (!n) return null;
                const o = (0, r.embedWidgetCustomer)();
                return o && u[o] && (n = Object.assign({}, n, u[o])), n && n[e] || null
            }

            function y() {
                const e = m(n.ProductFeatures.BACKEND_CONNECTIONS) ? .limit ? ? 0,
                    t = a.shopConfService.getProductsByType(o.ProductType.ProPlan);
                for (const i of t)
                    if ((m(n.ProductFeatures.BACKEND_CONNECTIONS, (0, l.ensureDefined)(i.id)) ? .limit ? ? 0) > e) return !0;
                return !1
            }
        },
        632468(e, t, i) {
            "use strict";
            i.d(t, {
                isPurchaseBlockedInMobileApp: () => a,
                warnIfPurchaseBlockedInMobileApp: () => l
            });
            var s = i(270931),
                n = i(897222),
                r = i(93738);
            const o = "ios_pay_on_web";

            function a() {
                if ((0, n.isOnMobileAppPage)("new")) return !0;
                if (!(0, n.isOnMobileAppPage)("old")) return !1;
                try {
                    return null === window.sessionStorage.getItem(o)
                } catch {
                    return !0
                }
            }

            function l() {
                return !!a() && ((0, s.showWarning)({
                    title: r.t(null, void 0, i(968323)),
                    text: r.t(null, void 0, i(132254))
                }), !0)
            }
        },
        88811(e, t, i) {
            "use strict";
            i.d(t, {
                getProductId: () => h,
                isExchange: () => u,
                isPaidPro: () => a,
                isPlan: () => l,
                isPremiumNewsAddon: () => d,
                isPro: () => o,
                isProductDefined: () => n,
                isTrial: () => r
            });
            var s = i(226212);

            function n(e) {
                return !(!e || !Object.keys(e).length)
            }

            function r(e) {
                return !!e.is_trial
            }

            function o(e) {
                return !!e ? .pro_plan
            }

            function a(e) {
                return o(e) && !r(e)
            }

            function l(e) {
                return e.type === s.ProductType.ProPlan
            }

            function u(e) {
                return e.type === s.ProductType.Exchange
            }

            function c(e) {
                return e.type === s.ProductType.Addon
            }

            function d(e) {
                return c(e) && e.subtype === s.AddonSubtype.PremiumNews
            }

            function h(e) {
                return e ? u(e) || function(e) {
                    return e.type === s.ProductType.Coins
                }(e) || function(e) {
                    return e.type === s.ProductType.AIAddon
                }(e) || c(e) ? e.text_id ? ? "" : e.discount_text_id ? ? e.text_id ? ? "" : ""
            }
        },
        114746(e, t, i) {
            "use strict";
            i.d(t, {
                syncUserData: () => u,
                updateUser: () => l
            });
            var s = i(76475),
                n = i(117746);
            const r = (0, i(48580).getLogger)("User.Sync"),
                o = ["not_authenticated", "login_required"];

            function a(e) {
                return `${e}_${window.user&&window.user.username||""}`
            }

            function l(e) {
                const {
                    source: t,
                    isAuthenticated: i,
                    proPlan: s,
                    fireLoginChange: r = !0
                } = e;
                s !== window.user.pro_plan && (window.user.pro_plan = s, window.user.is_pro = Boolean(s), (0, n.trackEvent)("Sync User Data", "Different Pro Plan", a(t))), i !== window.is_authenticated && (window.is_authenticated = i, r && window.loginStateChange.fire(), (0, n.trackEvent)("Sync User Data", "Different Auth", a(t)))
            }
            async function u(e) {
                try {
                    const t = await (0, s.fetch)("/pro-plans/profile/"),
                        i = await t.json();
                    if (t.ok) {
                        return void l({
                            source: e,
                            isAuthenticated: !0,
                            proPlan: i.pro_plan
                        })
                    }
                    if (403 === t.status) {
                        const t = i;
                        return o.includes(t.code) ? void l({
                            source: e,
                            isAuthenticated: !1,
                            proPlan: void 0
                        }) : void r.logError(t.detail)
                    }
                    r.logError(`Unable to handle unexpected response: ${t.status}`)
                } catch (e) {
                    r.logError(e.message)
                }
            }
        },
        613566(e, t, i) {
            "use strict";
            i.d(t, {
                enableWidgetReferralProgram: () => a,
                referenceToTradingView: () => l
            });
            var s = i(762304),
                n = i(117746),
                r = i(170119);
            let o;

            function a(e, t) {
                o = e, (0, s.enable)("referral_program_for_widget_owners"), (0, n.trackEvent)("Referral program enabled", t || "aggressive")
            }

            function l() {
                let e = "https://www.tradingview.com";
                return o && (e += "?aff_id=" + encodeURIComponent(o)), e = (0, r.withUtmParametersReplaced)(e, (0, r.extractUtmParameters)(location.href)), e
            }
        },
        878286(e, t, i) {
            "use strict";
            i.d(t, {
                isSignedExchangeAgreement: () => a,
                saveExchangeAgreement: () => r
            });
            var s = i(76475),
                n = i(345342);

            function r(e) {
                return (0, s.fetch)("/exchange-agreement/", {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    method: "POST",
                    body: JSON.stringify(e)
                }).then(e => e.ok ? e.json() : e.json().then(t => {
                    throw new n.AggregateError((0, n.accumulateErrors)(t.errors, e.status))
                }))
            }
            const o = {};
            async function a(e) {
                let t = "/is-signed-exchange-agreement/";
                if (e.exchange && (t += `?exchange=${e.exchange}`, o[e.exchange])) return o[e.exchange];
                const i = await (0, s.fetch)(t);
                if (!i.ok) {
                    const e = await i.json();
                    throw Error(e.detail)
                }
                const n = await i.json();
                return e.exchange && (o[e.exchange] = n), n
            }
        },
        801117(e, t, i) {
            "use strict";
            async function s(e) {
                Promise.all([i.e(4896), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(26775), i.e(90647), i.e(96927), i.e(15136), i.e(61068), i.e(79443), i.e(97765), i.e(48839), i.e(41737), i.e(11945), i.e(69507), i.e(12914), i.e(80447), i.e(99531), i.e(91951), i.e(90497), i.e(80293), i.e(49829), i.e(28178), i.e(47961)]).then(i.bind(i, 871014)).then(({
                    showDeclarationDialog: t
                }) => t(e))
            }
            i.d(t, {
                showDeclarationDialog: () => s
            })
        },
        542884(e, t, i) {
            "use strict";
            i.d(t, {
                showWithUserDeclarationDialog: () => o
            });
            var s = i(801117);
            var n = i(131843),
                r = i(924260);
            const o = e => {
                const {
                    callback: t,
                    isExpertProduct: o,
                    isCloseButtonShown: a,
                    onClose: l,
                    exchangeId: u,
                    isAiAddonPurchase: c,
                    isPremiumNewsAddonPurchase: d
                } = e;
                return null === window.user.declared_status ? ((0, r.trackUserDeclarationEvent)(r.UserDeclarationTrackerAction.Show, n.UserStatus.NonPro), (0, s.showDeclarationDialog)({
                    onClose: l,
                    callback: t,
                    isExpertProduct: o,
                    isCloseButtonShown: void 0 === a || a,
                    exchangeId: u,
                    isAiAddonPurchase: c,
                    isPremiumNewsAddonPurchase: d
                })) : (e => void 0 !== e && !e && window.user ? .declared_status === n.UserStatus.Pro && !window.user ? .is_expert && Boolean(window.user ? .is_pro))(o) ? async function(e = {}) {
                    Promise.all([i.e(94503), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(5293), i.e(97765), i.e(48839), i.e(19911), i.e(12914), i.e(20542), i.e(71619), i.e(70331), i.e(91951), i.e(80293), i.e(49829), i.e(54672), i.e(28178), i.e(57714)]).then(i.bind(i, 515616)).then(({
                        showUpgradeToProDialog: t
                    }) => t(e))
                }({
                    onClose: l
                }) : t()
            }
        },
        924260(e, t, i) {
            "use strict";
            i.d(t, {
                UserDeclarationTrackerAction: () => n,
                trackUserDeclarationEvent: () => r
            });
            var s = i(25085),
                n = function(e) {
                    return e.Show = "show_user_declaration", e.Close = "close_user_declaration", e.ShowBeforeYouProceed = "show_before_you_proceed", e.ClickExplorePlans = "click_explore_plans", e.ShowPassionBeatsProfession = "show_passion_beats_profession", e
                }({});
            async function r(e, t) {
                const i = await (0, s.getTracker)(),
                    n = {
                        action: e,
                        status: t
                    };
                i && i.trackSelfDesc("iglu:com.tradingview/user_declaration_event/jsonschema/1-0-0", n)
            }
        },
        355597(e, t, i) {
            "use strict";
            i.d(t, {
                isAbsentParam: () => n,
                isScriptLibrary: () => o,
                isScriptStrategy: () => r
            });
            var s = i(408586);

            function n(e) {
                return null == e
            }

            function r(e) {
                return e.kind === s.PineKind.Strategy
            }

            function o(e) {
                return e.kind === s.PineKind.Library
            }
        },
        670801(e, t, i) {
            "use strict";
            i.d(t, {
                evalMetaInfoExprsAsync: () => f,
                getLastVersion: () => g,
                isAuthToGetPineSourceCode: () => m,
                processLegacy: () => S,
                requestBuiltinScripts: () => y,
                requestUserScripts: () => _,
                translateScriptAsync2: () => p
            });
            var s = i(48580),
                n = i(462204),
                r = i(103387),
                o = (i(715668), i(324768)),
                a = i(791762);
            const l = (0, s.getLogger)("Chart.Study.Versioning"),
                u = new n.RequestCache,
                c = new n.RequestCache,
                d = new n.SingleRequestCache;
            (0, r.applyGlobalScriptListeners)(u, c, d);
            const h = {};

            function p(e, t) {
                const i = `${e}-${t}`;
                let s = h[i];
                return s || (s = async function(e, t) {
                    try {
                        const i = await (0,
                                o.pineFacadeFetch)({
                                urlPath: `translate/${e}/${t}`
                            }),
                            s = (0, r.handleTranslateResult)(i);
                        (0, a.logPineMetaInfoIssues)("Pine.translateScriptAsync2", s.metaInfo);
                        return +t < 0 && (u.delete(e), c.delete(e), d.clear(), (0, r.onLegacyScriptProceed)(s.metaInfo)), s
                    } catch (e) {
                        throw e
                    }
                }(e, t).catch(e => {
                    throw delete h[i], e
                }), h[i] = s), s
            }

            function m(e, t) {
                const i = u.get(e);
                if (i) return i;
                const s = (0, o.pineFacadeFetch)({
                    urlPath: `is_auth_to_get/${e}/${t}`
                });
                return u.set(e, s), s
            }
            async function y() {
                try {
                    l.logNormal("Request built-in scripts");
                    const e = await (0, o.pineFacadeFetch)({
                        urlPath: "list",
                        urlParams: {
                            filter: "standard"
                        }
                    });
                    return l.logNormal("Request built-in scripts finished"), e
                } catch (e) {
                    throw l.logWarn("Request built-in scripts finished with fail"), e
                }
            }

            function _() {
                if (!window.is_authenticated) return Promise.resolve([]);
                const e = d.get();
                if (e) return e;
                const t = (0, o.pineFacadeFetch)({
                    urlPath: "list",
                    urlParams: {
                        filter: "saved"
                    }
                });
                return d.reset(t), t
            }
            async function g(e) {
                try {
                    l.logNormal("Request the last script versions");
                    return (await (0, o.pineFacadeFetch)({
                        method: "GET",
                        urlPath: `versions/${e}/last`
                    }))[0] ? ? null
                } catch (e) {
                    return l.logWarn("Request script versions finished with fail"), null
                }
            }
            async function f(e, t) {
                const i = await (0, o.pineFacadeFetch)({
                    method: "POST",
                    urlPath: "eval_pine_ex/",
                    data: {
                        username: window.user ? .username ? ? "",
                        source: e,
                        inputs: JSON.stringify(t ? ? {})
                    },
                    dataFormat: "urlencoded"
                });
                return (0, r.handleResult)(i)
            }
            async function S(e, t) {
                const i = await (0, o.pineFacadeFetch)({
                        method: "POST",
                        urlPath: `process_legacy/${e}`,
                        data: t ? {
                            source: t
                        } : void 0
                    }),
                    {
                        metaInfo: s
                    } = (0, r.handleResult)(i);
                return (0, a.logPineMetaInfoIssues)("Pine.processLegacy", s), s
            }
        },
        531495(e, t, i) {
            "use strict";
            i.d(t, {
                BuiltinFilters: () => r,
                CommonFilters: () => o,
                FundamentalKeys: () => l,
                PublicScriptsType: () => a,
                StudiesKeys: () => n,
                StudySearchTabId: () => s
            });
            var s = function(e) {
                    return e.Favorites = "favorites", e.BuiltIns = "built-ins", e.PublicLibrary = "public-library", e.UserScripts = "my-scripts", e.InviteOnlyScripts = "invite-only-scripts", e.Purchased = "purchased", e.Fundamentals = "fundamentals", e.EditorsPicks = "editors-picks", e.Top = "top", e.Trending = "trending", e.Store = "store", e.Recommended = "recommended", e
                }({}),
                n = function(e) {
                    return e.User = "Script$USER", e.Public = "Script$PUB", e.InviteOnly = "Script$INVITE", e.Purchased = "Script$PURCHASED", e.Favorite = "Script$FAVORITE", e.BuiltIn = "tv-basicstudies", e.CandlestickPatterns = "candlestick-patterns", e.Standard = "Script$STD", e.VolumeProfile = "tv-volumebyprice", e.OptionStudies = "tv-optionstudies", e.Strategies = "strategies", e.EditorsPicks = "editorsPicks", e.EditorsPicksIndicators = "editorsPicksIndicators", e.EditorsPicksStrategies = "editorsPicksStrategies", e.Top = "top", e.TopIndicators = "topIndicators", e.TopStrategies = "topStrategies", e.Trending = "trending", e.TrendingIndicators = "trendingIndicators", e.TrendingStrategies = "trendingStrategies", e.Store = "store", e.AutoJava = "auto-java", e.AutoStandard = "auto-standard", e.Auto = "auto", e.OldChartPatterns = "tv-chartpatterns", e.ChartPatterns = "tv-chart_patterns", e.Recommended = "Script$RECOMMENDED", e
                }({}),
                r = function(e) {
                    return e.Patterns = "patterns", e.Profiles = "profiles", e.Options = "options", e
                }({}),
                o = function(e) {
                    return e.AllTypes = "all_types", e.Indicators = "indicators", e.Strategies = "strategies", e.Libraries = "libraries", e
                }({}),
                a = function(e) {
                    return e[e.Indicator = 1] = "Indicator", e[e.Strategy = 2] = "Strategy", e[e.Library = 3] = "Library", e
                }({}),
                l = function(e) {
                    return e.Favorites = "favorites", e.IncomeStatement = "income statements", e.BalanceSheet = "balance sheet", e.Forecasts = "forecasts", e.Estimates = "estimates", e.CashFlow = "cash flow", e.Ratios = "ratios", e.Statistics = "statistics", e.Derivatives = "derivatives", e.Ownership = "ownership", e.Network = "network", e.Social = "social", e.Financials = "financials", e.BondMetrics = "bond metrics", e
                }({})
        },
        934069(e, t, i) {
            "use strict";
            i.d(t, {
                helpEntryPointAttributes: () => r,
                readHelpEntryPoint: () => o
            });
            const s = "data-help-entry-point",
                n = {
                    help_center_search: !0,
                    help_center_article: !0,
                    chat_url: !0,
                    pricing_popup: !0,
                    settings_popup: !0,
                    help_menu: !0
                };

            function r(e) {
                return {
                    [s]: e
                }
            }

            function o(e) {
                const t = e.closest(`[${s}]`) ? .getAttribute(s) ? ? null;
                return null !== t && Object.prototype.hasOwnProperty.call(n, t) ? t : void 0
            }
        },
        25624(e, t, i) {
            "use strict";
            i.d(t, {
                SYMBOL_LIST_SERVICE: () => s
            });
            const s = (0, i(881594).createServiceDescriptor)("SymbolListService")
        },
        847455(e, t, i) {
            "use strict";
            i.d(t, {
                HOTLIST_PAGE_NAME: () => s
            });
            const s = "hotlist"
        },
        485491(e, t, i) {
            "use strict";
            i.d(t, {
                SYMBOL_LIST_REPOSITORY_BACKEND_SERVICE: () => s
            });
            const s = (0, i(881594).createServiceDescriptor)("SymbolListRepositoryBackend")
        },
        739194(e, t, i) {
            "use strict";
            i.d(t, {
                getLocalListSymbols: () => h,
                localCollapseStateFromRemoteSymbols: () => l,
                remoteRenameSeparators: () => c,
                remoteSymbolsFormLocalState: () => u,
                separatorRemoteRepresentation: () => d
            });
            var s = i(826408),
                n = i(937604),
                r = i(178674),
                o = i(25624);
            const a = new RegExp(`^${n.SEPARATOR_PREFIX}(⁤)?(.+)$`);

            function l(e) {
                const t = [],
                    i = [];
                return e.forEach(e => {
                    const [, s, r] = e.match(a) || [];
                    if (r) {
                        const e = `${n.SEPARATOR_PREFIX}${r}`;
                        s && i.push(e), t.push(e)
                    } else t.push(e)
                }), {
                    symbols: t,
                    collapsedSeparators: i
                }
            }

            function u(e, t) {
                const i = m(e);
                return t.map(e => i ? .hasOwnProperty(e) ? d(e, i[e]) : e)
            }

            function c(e, t, i) {
                const s = m(e);
                if (s ? .hasOwnProperty(i)) {
                    const e = s[i];
                    return {
                        oldSeparator: d(t, e),
                        newSeparator: d(i, e)
                    }
                }
                return {
                    oldSeparator: t,
                    newSeparator: i
                }
            }

            function d(e, t) {
                const i = e.replace(n.SEPARATOR_PREFIX, "").replace("⁤", "");
                return `${n.SEPARATOR_PREFIX}${t?"⁤":""}${i}`
            }

            function h(e) {
                const t = p();
                return (0, s.ensureDefined)(t.markedLists ? .lists.byColor[e] ? .symbols || t.customLists.lists.byId[e] ? .symbols)
            }

            function p() {
                return (0, r.service)(o.SYMBOL_LIST_SERVICE).store.getState()
            }

            function m(e) {
                return p().collapsedSeparators[e]
            }
        },
        424292(e, t, i) {
            "use strict";
            i.d(t, {
                pendingOpenSeparators: () => s
            });
            const s = new Set
        },
        906810(e, t, i) {
            "use strict";
            i.d(t, {
                CompareOption: () => s,
                SymbolSearchDialogMode: () => n,
                SymbolSearchDialogWidth: () => r,
                SymbolSearchState: () => o
            });
            var s = function(e) {
                    return e[e.SamePctScale = 0] = "SamePctScale", e[e.NewPriceScale = 1] = "NewPriceScale", e[e.NewPane = 2] = "NewPane", e[e.SameScale = 3] = "SameScale", e
                }({}),
                n = function(e) {
                    return e.SymbolSearch = "symbolSearch", e.Watchlist = "watchlist", e.Exchange = "exchange", e.Compare = "compare", e.Options = "options", e
                }({}),
                r = function(e) {
                    return e.Fixed = "fixed", e.Auto = "auto", e
                }({}),
                o = function(e) {
                    return e.Noop = "noop", e.Initial = "initial", e.Loading = "loading", e.LoadingWithPaginated = "loadingWithPaginated", e.Good = "good", e.ResetFilter = "resetFilter", e.ResetTabFilter = "resetTabFilter", e.Empty = "empty", e
                }({})
        },
        189625(e, t, i) {
            "use strict";
            i.d(t, {
                getSymbolSearchCompleteOverrideFunction: () => n
            });
            let s = (e, t) => Promise.resolve({
                symbol: e,
                name: e
            });

            function n() {
                return s
            }
        },
        523062(e, t, i) {
            "use strict";
            i.d(t, {
                getSymbolSearchUrl: () => o
            });
            var s = i(227868),
                n = i(858497);
            const r = {
                0: {
                    0: "/symbol_search/v3/",
                    1: "/symbol_search/"
                },
                1: {
                    0: "/local_search/v3/",
                    1: "/local_search/"
                }
            };

            function o(e) {
                let t = "https://" + (0, s.requireEnvValue)("SS_HOST");
                const i = (0, n.isProd)() ? 0 : 1;
                t += r[i][e ? 0 : 1];
                const o = (0, s.getEnvValue)("SS_URL");
                return o && (t = o), t
            }
        },
        142642(e, t, i) {
            "use strict";
            i.d(t, {
                TECHNICALS_VIEW_ID: () => s
            });
            const s = "technicals"
        },
        869099(e, t, i) {
            "use strict";
            i.d(t, {
                isDrawingToolbarVisible: () => h,
                saveDrawingToolbarVisibility: () => p
            });
            var s = i(441035),
                n = i(762304),
                r = i(153855),
                o = i(663188),
                a = i(461165);
            const l = "ChartDrawingToolbarWidget.visible",
                u = (0, r.isFeatureEnabled)("session_scoped_left_toolbar_visibility"),
                c = !(0, n.isFeaturesetEnabled)("hide_left_toolbar_by_default"),
                d = u ? o.sessionThenTvSettings.get(l, c, e => "boolean" == typeof e) : s.getBool(l, c),
                h = new a.WatchedValue(d);

            function p(e) {
                u ? o.sessionThenTvSettings.set(l, e) : s.setValue(l, e)
            }
        },
        506990(e, t, i) {
            "use strict";
            i.d(t, {
                BASE_PAGE_NAME: () => s,
                DATA_WINDOW_PAGE_NAME: () => r,
                OBJECT_TREE_PAGE_NAME: () => n
            });
            const s = "base",
                n = "object_tree",
                r = "data-window"
        },
        694805(e, t, i) {
            "use strict";
            i.d(t, {
                ToolbarClickArea: () => s,
                ToolbarClickButton: () => n,
                ToolbarClickButtonOption: () => r
            });
            var s = function(e) {
                    return e.TopToolbar = "top toolbar", e.LeftToolbar = "left toolbar", e.BottomToolbar = "bottom toolbar", e.BottomPanel = "bottom panel", e.RightPanel = "right panel", e.Watchlist = "watchlist", e.ManageLayout = "manage layout", e.Hotkey = "hotkey", e
                }({}),
                n = function(e) {
                    return e.SymbolSearch = "symbol search", e.Interval = "interval", e.ChartStyle = "chart style", e.Compare = "compare", e.Indicators = "indicators", e.Financials = "financials", e.IndicatorTemplates = "indicator templates", e.Alert = "alert", e.BarReplay = "bar replay", e.Undo = "undo", e.Redo = "redo", e.LayoutType = "layout type", e.ManageLayouts = "manage layouts", e.ChartSettings = "chart settings", e.FullscreenMode = "fullscreen mode", e.Snapshot = "snapshot", e.TelegramShare = "telegram share", e.Publish = "publish", e.Copy = "copy", e.TopToolbarTradeButton = "top_toolbar_trade_button", e.Cursors = "cursors", e.TrendLineTools = "trend line tools", e.GanAndFibTools = "gan and fib tools", e.GeometricShapes = "geometric shapes", e.AnnotationTools = "annotation tools", e.Patterns = "patterns", e.PredictionTools = "prediction tools", e.Icons = "icons", e.Measure = "measure", e.ZoomIn = "zoom in", e.ZoomOut = "zoom out", e.MagnetMode = "magnet mode", e.MagnetSnaps = "magnet snaps", e.DrawingMode = "drawing mode", e.Lock = "lock", e.HideDrawings = "hide", e.Sync = "sync", e.Remove = "remove", e.FavoriteToolbar = "favorite toolbar", e.ObjectTree = "object tree", e.Day = "1d", e.FiveDays = "5d", e.Month = "1m", e.ThreeMonths = "3m", e.SixMonths = "6m", e.YTD = "ytd", e.Year = "1y", e.FiveYears = "5y", e.All = "all", e.GoTo = "go to",
                        e.DateRange = "date range", e.Timezone = "timezone", e.Session = "session", e.Adj = "adj", e.Percent = "percent", e.Log = "log", e.Auto = "auto", e.MaximizeChart = "maximize chart", e.Watchlist = "watchlist", e.Alerts = "alerts", e.DataWindow = "data window", e.Hotlist = "hotlist", e.Calendar = "calendar", e.CalendarDialog = "calendar dialog", e.OrderPanel = "order panel", e.DOM = "dom", e.HelpCenter = "help center", e.Export = "export", e.MakeACopy = "make a copy", e
                }({}),
                r = function(e) {
                    return e.Menu = "menu", e.On = "on", e.Off = "off", e
                }({})
        },
        255748(e, t, i) {
            "use strict";
            i.d(t, {
                AnalysisViewController: () => r
            });
            var s = i(102352),
                n = i(202e3);
            class r extends n.DialogRenderer {
                async show(e) {
                    const t = this._requestId = (0, s.randomHash)(),
                        i = await this.prepare(e);
                    t === this._requestId && i.show()
                }
                hide() {
                    this._dialog ? .hide()
                }
                prepare(e) {
                    return this._load(e)
                }
                async _load(e) {
                    const t = await this._renderer();
                    return this._dialog ? .hide(), this._dialog ? .visible().unsubscribe(this._subscribe), this._dialog = new t(e), this._dialog.visible().subscribe(this._subscribe), this._dialog
                }
                constructor(...e) {
                    super(...e), this._dialog = null, this._requestId = null, this._subscribe = e => {
                        this._setVisibility(e)
                    }
                }
            }
        },
        202e3(e, t, i) {
            "use strict";
            i.d(t, {
                DialogRenderer: () => n
            });
            var s = i(461165);
            class n {
                visible() {
                    return this._visibility.readonly()
                }
                _setVisibility(e) {
                    this._visibility.setValue(e)
                }
                constructor() {
                    this._container = document.createElement("div"), this._visibility = new s.WatchedValue(!1), this._rootInstance = null
                }
            }
        },
        339502(e, t, i) {
            "use strict";
            i.d(t, {
                PAGE_LAYOUT_SERVICE: () => s
            });
            const s = (0, i(881594).createServiceDescriptor)("PageLayoutService")
        },
        927113(e, t, i) {
            "use strict";
            i.d(t, {
                DisplayMode: () => s
            });
            var s = function(e) {
                return e.Small = "small", e.Medium = "medium", e.Full = "full", e
            }({})
        },
        79619(e, t, i) {
            "use strict";
            i.d(t, {
                Action: () => u,
                Loader: () => d,
                Separator: () => c
            });
            var s = i(826408),
                n = i(722938),
                r = i(375349),
                o = i(102352),
                a = i(284352);
            class l extends n.Delegate {
                subscribe(e, t, i) {
                    const s = 0 === this._listenersCount();
                    super.subscribe(e, t, i), s && this._listenersCount() > 0 && this._onStartListening && (this._onStopListening = this._onStartListening())
                }
                unsubscribe(e, t) {
                    const i = 0 === this._listenersCount();
                    super.unsubscribe(e, t), !i && 0 === this._listenersCount() && this._onStopListening && (this._onStopListening(), this._onStopListening = null)
                }
                unsubscribeAll(e) {
                    const t = 0 === this._listenersCount();
                    super.unsubscribeAll(e), !t && 0 === this._listenersCount() && this._onStopListening && (this._onStopListening(), this._onStopListening = null)
                }
                destroy() {
                    this._onStopListening && (this._onStopListening(), this._onStopListening = null), super.destroy()
                }
                constructor(e) {
                    super(), this._onStartListening = null, this._onStopListening = null, this._onStartListening = e || null
                }
            }
            class u {
                custom() {
                    return this._customAction
                }
                execute() {
                    this._options.checkable && this.update({
                        checked: !this._options.checked
                    }), this._options.onExecute && this._options.onExecute(this)
                }
                getLabel() {
                    return this._options.label || ""
                }
                getSubItems() {
                    return this._options.subItems || []
                }
                isDisabled() {
                    return !0 === this._options.disabled
                }
                isActive() {
                    return !0 === this._options.active
                }
                isCheckable() {
                    return !0 === this._options.checkable
                }
                isChecked() {
                    return !0 === this._options.checked
                }
                isLoading() {
                    return !0 === this._options.loading
                }
                loadOptions() {
                    return this._loadOptionsPromise ? this._loadOptionsPromise : this._loadOptionsGetter ? (this._loadOptionsPromise = this._loadOptionsGetter().then(e => this.update({ ...e,
                        loading: !1
                    })), this._loadOptionsPromise) : null
                }
                getSize() {
                    return this._options.size ? ? a.ActionSize.Normal
                }
                getPayload() {
                    return this._options.payload
                }
                update(e) {
                    this._destroyed || (this._unbindShortcut(), e.hotkeyHash && (this._options.shortcutHint = (0, r.humanReadableHash)(e.hotkeyHash)), this._options = Object.assign(this._options, e), this._bindShortcut(), this._onUpdate.fire(this))
                }
                onUpdate() {
                    return this._onUpdate
                }
                getState() {
                    return this.loadOptions(), {
                        actionId: this._options.actionId,
                        label: this.getLabel(),
                        styledLabel: this._options.styledLabel,
                        disabled: this.isDisabled(),
                        active: this.isActive(),
                        subItems: this.getSubItems(),
                        checkable: this.isCheckable(),
                        checked: this.isChecked(),
                        loading: this.isLoading(),
                        size: this.getSize(),
                        doNotCloseOnClick: this._options.doNotCloseOnClick || !1,
                        shortcutHint: this._options.shortcutHint,
                        hint: this._options.hint,
                        icon: this._options.icon,
                        iconId: this._options.iconId,
                        iconChecked: this._options.iconChecked,
                        onDelete: this._options.onDelete,
                        showToolboxOnHover: this._options.showToolboxOnHover || !1,
                        statName: this._options.statName,
                        name: this._options.name,
                        invisibleHotkey: this._options.invisibleHotkey,
                        noInteractive: this._options.noInteractive,
                        isTitleItem: this._options.isTitleItem,
                        checkboxState: this._options.checkboxState,
                        jsxLabel: "jsxLabel" in this._options ? this._options.jsxLabel : void 0,
                        isRepeatAccepted: this._options.isRepeatAccepted,
                        fullLabel: this._options.fullLabel
                    }
                }
                destroy() {
                    this._destroyed = !0, this._onUpdate.destroy(), this._unbindShortcut(), this._options.onDestroy ? .(), this._customAction ? .destroy()
                }
                options() {
                    return this._options
                }
                _bindShortcut() {
                    if (!this._options.hotkeyGroup || !this._options.hotkeyHash) return;
                    const e = "string" == typeof this._options.label ? this._options.label : this._options.name;
                    this._hotkeyAction = this._options.hotkeyGroup.add({
                        hotkey: this._options.hotkeyHash,
                        isRepeatAccepted: this._options.isRepeatAccepted,
                        desc: e,
                        handler: () => this.execute(),
                        isDisabled: () => this.isDisabled()
                    })
                }
                _unbindShortcut() {
                    this._hotkeyAction && (this._hotkeyAction.destroy(), delete this._hotkeyAction)
                }
                constructor(e) {
                    this.type = a.MenuItemType.Action, this._destroyed = !1, this._loadOptionsPromise = null, this._customAction = null;
                    const {
                        actionId: t,
                        options: i,
                        optionsLoader: n,
                        customActionOptions: r,
                        customActionOptionsLoader: c,
                        id: d = o.guid(),
                        onStartListening: h
                    } = e;
                    (0, s.assert)(void 0 !== t, "actionId must be defined"), this.id = d, this._onUpdate = new l(h), this._options = {
                        actionId: t,
                        ...i
                    }, this.update(i), this._loadOptionsGetter = n ? ? null, this._loadOptionsGetter && (this._options.loading = !0), r && (this._customAction = new u({
                        actionId: t,
                        options: r,
                        optionsLoader: c,
                        id: d
                    }))
                }
            }
            class c {
                getHint() {
                    return this._hint
                }
                constructor(e) {
                    this.type = a.MenuItemType.Separator, this.id = o.guid(), this._hint = e
                }
            }
            class d extends u {
                isLoading() {
                    return !0
                }
                getSize() {
                    return a.ActionSize.Big
                }
                constructor(e) {
                    super({
                        actionId: e,
                        options: {}
                    })
                }
            }
        },
        553497(e, t, i) {
            "use strict";
            i.d(t, {
                dpr1PixelRatioInfo: () => n,
                equalPixelRatios: () => o,
                equalRenderingInfos: () => r
            });
            var s = i(932520);
            const n = {
                horizontalPixelRatio: 1,
                verticalPixelRatio: 1
            };

            function r(e, t) {
                return (0, s.equalSizes)(e.mediaSize, t.mediaSize) && (0, s.equalSizes)(e.bitmapSize, t.bitmapSize) && o(e, t)
            }

            function o(e, t) {
                return e.horizontalPixelRatio === t.horizontalPixelRatio && e.verticalPixelRatio === t.verticalPixelRatio
            }
        },
        903919(e, t, i) {
            "use strict";
            i.d(t, {
                calculateMinMax: () => L,
                collectAllPaths: () => E,
                compareTwoCollectionsByIds: () => b,
                compareTwoSets: () => v,
                findFirst: () => f,
                indexOf: () => S,
                intersect: () => y,
                join: () => _,
                lowerbound: () => l,
                lowerboundExt: () => a,
                mapEntriesGenerator: () => P,
                minMax: () => C,
                moveAfter: () => p,
                moveBefore: () => m,
                moveToHead: () => h,
                nestedMapGenerator: () => T,
                removeEmptyObjectsFromRecordInplace: () => x,
                removeItemFromArray: () => g,
                revertRecord: () => A,
                subtract: () => d,
                sum: () => w,
                upperbound: () => c
            });
            var s = i(144555),
                n = i(880115),
                r = i(826408);

            function o(e, t) {
                return e < t
            }

            function a(e, t, i, s, n) {
                let r = n - s;
                for (; 0 < r;) {
                    const n = r >> 1,
                        o = s + n;
                    i(e(o), t) ? (s = o + 1, r -= n + 1) : r = n
                }
                return s
            }

            function l(e, t, i, s = 0, n = e.length) {
                return a(t => e[t], t, i, s, n)
            }

            function u(e, t, i = 0, s = e.length) {
                return l(e, t, o, i, s)
            }

            function c(e, t, i, s = 0, n = e.length) {
                let r = n - s;
                for (; 0 < r;) {
                    const n = r >> 1,
                        o = s + n;
                    i(t, e[o]) ? r = n : (s = o + 1, r -= n + 1)
                }
                return s
            }

            function d(e, t) {
                return e.filter(e => !t.includes(e))
            }

            function h(e, t) {
                const i = e.indexOf(t);
                return i < 0 ? e.slice() : [t].concat(e.slice(0, i)).concat(e.slice(i + 1))
            }

            function p(e, t, i) {
                const s = new Set(t),
                    n = [],
                    r = [],
                    o = [];
                return e.forEach((e, t) => {
                    s.has(e) ? r.push(e) : (n.push(e), o.push(t))
                }), i = i < e.length - 1 ? u(o, i + 1) : n.length, n.splice(i, 0, ...r), {
                    newItems: n,
                    movedItemsStartIndex: i
                }
            }

            function m(e, t, i) {
                const s = new Set(t),
                    n = [],
                    r = [],
                    o = [];
                return e.forEach((e, t) => {
                    s.has(e) ? r.push(e) : (n.push(e), o.push(t))
                }), i = i <= e.length - 1 ? u(o, i) : n.length, n.splice(i, 0, ...r), {
                    newItems: n,
                    movedItemsStartIndex: i
                }
            }

            function y(e, t) {
                const i = new Set;
                return e.forEach(e => {
                    t.has(e) && i.add(e)
                }), i
            }

            function _(e, t) {
                const i = new Set(e);
                return t.forEach(e => i.add(e)), i
            }

            function g(e, t) {
                const i = e.indexOf(t);
                (0, r.assert)(-1 !== i, "Item is not found"), e.splice(i, 1)
            }

            function f(e, t) {
                for (const i of e)
                    if (t(i)) return i;
                return null
            }

            function S(e, t) {
                for (let i = 0; i < e.length; i++)
                    if (t(e[i])) return i;
                return -1
            }

            function b(e, t) {
                if (e.length !== t.length) return !1;
                for (let i = 0; i < e.length; ++i)
                    if (e[i].id() !== t[i].id()) return !1;
                return !0
            }

            function v(e, t) {
                if (e.size !== t.size) return !1;
                for (const i of e)
                    if (!t.has(i)) return !1;
                return !0
            }

            function w(e) {
                return e.reduce((e, t) => e + t, 0)
            }

            function* P(e) {
                for (const [t, i] of e) yield [t, i]
            }

            function* T(e, t) {
                for (const [i, s] of e)
                    if (void 0 === t)
                        for (const [, e] of s) yield [i, e];
                    else {
                        const e = s.get(t);
                        void 0 !== e && (yield [i, e])
                    }
            }

            function C(e) {
                return [Math.min(...e), Math.max(...e)]
            }

            function L(e, t) {
                return C(e.map(t))
            }

            function I(e) {
                for (let t = e.length - 1; t >= 0; t--) Array.isArray(e[t]) ? (I(e[t]), (0, s.default)(e[t]) && e.splice(t, 1)) : (0, n.default)(e[t]) && (x(e[t]), (0, s.default)(e[t]) && e.splice(t, 1))
            }

            function x(e) {
                const t = Object.keys(e);
                for (const i of t) Array.isArray(e[i]) ? (I(e[i]), (0, s.default)(e[i]) && delete e[i]) : (0, n.default)(e[i]) && (x(e[i]), (0, s.default)(e[i]) && delete e[i]);
                return e
            }

            function R(e, t, i) {
                const s = Object.keys(e);
                for (const r of s) {
                    const s = t ? `${t}.${r}` : r;
                    (0, n.default)(e[r]) ? R(e[r], s, i): i.push(s)
                }
            }

            function E(e) {
                const t = [];
                return R(e, "", t), t
            }

            function A(e) {
                return Object.entries(e).reduce((e, [t, i]) => (e[i] = t, e), {})
            }
        },
        946073(e, t, i) {
            "use strict";

            function s(e, t) {
                const i = () => {
                    e.removeEventListener("abort", i), t()
                };
                return e.addEventListener("abort", i, {
                    once: !0
                }), () => e.removeEventListener("abort", i)
            }

            function n(e) {
                let t = null,
                    i = null;
                return (n, ...r) => {
                    i ? .(), i = null, t ? .abort();
                    const o = new AbortController;
                    return t = o, n ? .aborted ? o.abort() : null !== n && (i = s(n, () => o.abort())), e(o.signal, ...r)
                }
            }

            function r(e) {
                if (!l(e)) throw e
            }

            function o(e) {
                if (l(e)) throw e
            }

            function a() {
                return new DOMException("Aborted", "AbortError")
            }

            function l(e) {
                return e instanceof Error && "AbortError" === e.name || "object" == typeof e && null !== e && "name" in e && "AbortError" === e.name
            }

            function u(e, t) {
                return null === e ? t : e.aborted ? (t.catch(() => {}), Promise.reject(a())) : new Promise((i, n) => {
                    const r = s(e, () => n(a()));
                    t.finally(r).then(i, n)
                })
            }
            async function c(e, t) {
                let i;
                try {
                    await u(e, new Promise(e => {
                        i = setTimeout(e, t)
                    }))
                } finally {
                    clearTimeout(i)
                }
            }
            i.d(t, {
                createAbortError: () => a,
                delay: () => c,
                isAbortError: () => l,
                respectAbort: () => u,
                respectLatest: () => n,
                rethrowAbortError: () => o,
                skipAbortError: () => r
            })
        },
        140897(e, t, i) {
            "use strict";

            function s(e) {
                return e.charAt(0).toUpperCase() + e.substring(1)
            }
            i.d(t, {
                capitalizeFirstLetter: () => s
            })
        },
        722938(e, t, i) {
            "use strict";
            i.d(t, {
                Delegate: () => m
            });
            var s = i(48580),
                n = i(70968);
            const r = (0, s.getLogger)("Common.Delegate");
            let o = 0;

            function a(e) {
                return !e.skip
            }

            function l(e) {
                return !e.skip && !e.singleShot
            }

            function u(e) {
                return !e.singleShot
            }

            function c() {}

            function d(e) {
                e.skip = !0, e.object = null, e.member = c
            }

            function h(e) {
                const t = e.prev,
                    i = e.next;
                null !== t && (t.next = i, e.prev = null), null !== i && (i.prev = t)
            }

            function p(e, t) {
                d(t), h(t), e.dead++, t.singleShot && e.singleShots--
            }
            class m {
                subscribe(e, t, i) {
                    const s = {
                            object: e,
                            member: t,
                            singleShot: !!i,
                            skip: !1,
                            seq: o++,
                            prev: null,
                            next: null
                        },
                        r = this._arrayStore;
                    if (null !== r) return r.listeners.push(s), i && r.singleShots++, void g(r.byObject, s);
                    s.prev = this._tail, null === this._tail ? this._head = s : this._tail.next = s, this._tail = s, this._count++, i && this._singleShots++, this._count > n.LIST_MAX_SIZE && this._toArrayStore()
                }
                unsubscribe(e, t) {
                    const i = this._arrayStore;
                    if (null !== i) {
                        const s = i.byObject.get(e);
                        if (void 0 === s) return;
                        for (let n = 0; n < s.length; ++n) {
                            const r = s[n];
                            if (r.member === t) return 1 === s.length ? i.byObject.delete(e) : s.splice(n, 1), p(i, r), void this._afterRemove(i)
                        }
                        return
                    }
                    for (let i = this._head; null !== i; i = i.next)
                        if (i.object === e && i.member === t) return d(i), void this._unlink(i)
                }
                unsubscribeAll(e) {
                    const t = this._arrayStore;
                    if (null !== t) {
                        const i = t.byObject.get(e);
                        if (void 0 === i) return;
                        t.byObject.delete(e);
                        for (let e = 0; e < i.length; ++e) p(t, i[e]);
                        return void this._afterRemove(t)
                    }
                    for (let t = this._head; null !== t;) {
                        const i = t.next;
                        t.object === e && (d(t), this._unlink(t)), t = i
                    }
                }
                destroy() {
                    this._resetList(), this._arrayStore = null
                }
                _listenersCount() {
                    const e = this._arrayStore;
                    return null === e ? this._count : e.listeners.length - e.dead
                }
                _unlink(e) {
                    null === e.prev ? this._head = e.next : e.prev.next = e.next, null === e.next ? this._tail = e.prev : e.next.prev = e.prev, this._count--,
                        e.singleShot && this._singleShots--
                }
                _toArrayStore() {
                    const e = [];
                    for (let t = this._head; null !== t; t = t.next) e.push(t);
                    this._arrayStore = function(e) {
                        const t = {
                            listeners: e,
                            dead: 0,
                            singleShots: 0,
                            byObject: new Map
                        };
                        for (let i = 0; i < e.length; ++i) g(t.byObject, e[i]), e[i].singleShot && t.singleShots++;
                        return t
                    }(e), this._resetList()
                }
                _afterRemove(e) {
                    if (e.dead > e.listeners.length - e.dead) {
                        const t = e.listeners.filter(a);
                        if (t.length < n.LIST_MAX_SIZE >> 2) return void this._toList(t);
                        e.listeners = t, e.dead = 0
                    }
                }
                _toList(e) {
                    this._arrayStore = null, this._resetList();
                    for (let t = 0; t < e.length; ++t) {
                        const i = e[t];
                        i.prev = this._tail, i.next = null, null === this._tail ? this._head = i : this._tail.next = i, this._tail = i, this._count++, i.singleShot && this._singleShots++
                    }
                }
                _resetList() {
                    this._head = null, this._tail = null, this._count = 0, this._singleShots = 0
                }
                _fireImpl(...e) {
                    const t = this._arrayStore;
                    if (null !== t) {
                        const i = t.listeners;
                        return t.singleShots > 0 ? (function(e) {
                                const t = e.listeners;
                                if (1 === e.singleShots)
                                    for (let i = 0; i < t.length; ++i) {
                                        const s = t[i];
                                        if (s.singleShot && !s.skip) {
                                            f(e.byObject, s), h(s);
                                            break
                                        }
                                    } else {
                                        const i = new Set;
                                        for (let e = 0; e < t.length; ++e) {
                                            const s = t[e];
                                            s.singleShot && !s.skip && (i.add(s.object), h(s))
                                        }
                                        for (const t of i) {
                                            const i = e.byObject.get(t);
                                            if (void 0 !== i) {
                                                const s = i.filter(u);
                                                0 === s.length ? e.byObject.delete(t) : e.byObject.set(t, s)
                                            }
                                        }
                                    }
                                e.listeners = t.filter(l), e.dead = 0, e.singleShots = 0
                            }(t), t.listeners.length < n.LIST_MAX_SIZE >> 2 && this._toList(t.listeners), y(i, i.length, e), void
                            function(e) {
                                for (let t = 0; t < e.length; ++t) e[t].singleShot && d(e[t])
                            }(i)) : void y(i, i.length, e)
                    }
                    const i = this._tail;
                    if (null !== i) {
                        if (this._singleShots > 0) {
                            const t = [];
                            for (let e = this._head; null !== e;) {
                                const i = e.next;
                                t.push(e), e.singleShot && this._unlink(e), e = i
                            }
                            return void y(t, t.length, e)
                        }! function(e, t, i) {
                            for (let s = e; null !== s && s.seq <= t; s = s.next) s.skip || _(s, i)
                        }(this._head, i.seq, e)
                    }
                }
                constructor() {
                    this.fire = this._fireImpl.bind(this), this._head = null, this._tail = null, this._count = 0, this._singleShots = 0, this._arrayStore = null
                }
            }

            function y(e, t, i) {
                for (let s = 0; s < t; ++s) {
                    const t = e[s];
                    t.skip || _(t, i)
                }
            }

            function _(e, t) {
                try {
                    e.member.apply(e.object || null, t)
                } catch (e) {
                    r.logError(`${e&&(e.stack||e.message)}`)
                }
            }

            function g(e, t) {
                const i = e.get(t.object);
                void 0 === i ? e.set(t.object, [t]) : i.push(t)
            }

            function f(e, t) {
                const i = e.get(t.object);
                if (void 0 === i) return;
                const s = i.indexOf(t); - 1 !== s && (1 === i.length ? e.delete(t.object) : i.splice(s, 1))
            }
        },
        696346(e, t, i) {
            "use strict";
            i.d(t, {
                keypressSharedLock: () => s
            });
            const s = new class {
                hold(e) {
                    if (e.aborted) return;
                    const t = () => {
                        e.removeEventListener("abort", t), this._holders.delete(e)
                    };
                    e.addEventListener("abort", t), this._holders.add(e)
                }
                isHeld() {
                    return this._holders.size > 0
                }
                constructor() {
                    this._holders = new Set
                }
            }
        },
        708718(e, t, i) {
            "use strict";

            function s(e, t, i) {
                return Math.min(Math.max(e, t), i)
            }

            function n(e) {
                return e < 0 ? -1 : e > 0 ? 1 : 0
            }

            function r(e) {
                if (e < 0) return !1;
                if (e > 1e18) return !0;
                for (let t = e; t > 1; t /= 10)
                    if (t % 10 != 0) return !1;
                return !0
            }

            function o(e, t, i) {
                return t - e <= i
            }

            function a(e, t, i) {
                return Math.abs(e - t) < i
            }

            function l(e) {
                return e <= 0 ? NaN : Math.log(e) / Math.log(10)
            }

            function u(e, t) {
                return e < t ? -1 : e > t ? 1 : 0
            }

            function c(e, t = u) {
                if (e.length < 1) throw Error("array is empty");
                let i = e[0];
                for (let s = 0; s < e.length; ++s) t(e[s], i) < 0 && (i = e[s]);
                return i
            }

            function d(e, t = u) {
                if (e.length < 1) throw Error("array is empty");
                let i = e[0];
                for (let s = 0; s < e.length; ++s) t(e[s], i) > 0 && (i = e[s]);
                return i
            }

            function h(e) {
                const t = Math.ceil(e);
                return t % 2 != 0 ? t - 1 : t
            }

            function p(e) {
                const t = Math.ceil(e);
                return t % 2 == 0 ? t - 1 : t
            }

            function m(e) {
                return e > 0 ? Math.floor(e) : Math.ceil(e)
            }

            function y(e) {
                return e % 2 == 0
            }

            function _(e) {
                return Math.round(1e10 * e) / 1e10
            }
            i.d(t, {
                ceiledEven: () => h,
                ceiledOdd: () => p,
                clamp: () => s,
                equal: () => a,
                fixComputationError: () => _,
                greaterOrEqual: () => o,
                isBaseDecimal: () => r,
                isEven: () => y,
                log10: () => l,
                max: () => d,
                min: () => c,
                sign: () => n,
                toInt: () => m
            })
        },
        965735(e, t, i) {
            "use strict";
            i.d(t, {
                detectAutoDirection: () => v,
                forceLTRStr: () => p,
                forceLTRStrSsr: () => m,
                forceRTLMarksStr: () => d,
                forceRTLStr: () => _,
                getLTRScrollLeft: () => g,
                getLTRScrollLeftOffset: () => f,
                isRtl: () => o,
                setDocumentDirGetter: () => r,
                startWithLTR: () => h,
                stripLTRMarks: () => c,
                stripLTRStrSsr: () => y
            });
            var s = i(320403);
            let n = () => null;

            function r(e) {
                n = e
            }
            const o = () => "rtl" === function() {
                    const e = n();
                    if (null === e) throw new Error("Document direction getter is not set, call setDocumentDirGetter to set it");
                    return e
                }(),
                a = "‪",
                l = "‬",
                u = new RegExp("‎|‏|‪|‫|‬", "g");

            function c(e) {
                return "" !== e && o() && null != e ? e.replace(u, "") : e
            }

            function d(e) {
                return "" !== e && o() && null != e ? "‏" + e + "‎" : e
            }

            function h(e) {
                return "" !== e && o() && null != e ? "‎" + e : e
            }

            function p(e) {
                return "" !== e && o() && null != e ? a + e + l : e
            }

            function m(e) {
                return a + e + l
            }

            function y(e) {
                return e.startsWith(a) && e.endsWith(l) ? e.slice(1, -1) : e
            }

            function _(e) {
                return "" !== e && o() && null != e ? "‫" + e + l : e
            }

            function g(e) {
                return (0, s.getNormalizedScrollLeft)(e, "rtl")
            }

            function f(e, t) {
                const i = (0, s.detectScrollType)();
                if ("indeterminate" === i) return 0;
                switch (i) {
                    case "negative":
                        t = e.clientWidth - e.scrollWidth + t;
                        break;
                    case "reverse":
                        t = e.scrollWidth - e.clientWidth - t
                }
                return t
            }
            const S = /[^\u0000-\u0040\u005B-\u0060\u007B-\u00BF\u00D7\u00F7\u02B9-\u02FF\u2000-\u200E\u2010-\u2029\u202C\u202F-\u2BFF]/,
                b = /[\u0590-\u07FF\u200F\u202B\u202E\uFB1D-\uFDFD\uFE70-\uFEFC]/;

            function v(e) {
                const t = S.exec(e);
                return t ? b.test(t[0]) ? "rtl" : "ltr" : ""
            }
        },
        178674(e, t, i) {
            "use strict";
            i.d(t, {
                hasService: () => u,
                registerService: () => a,
                service: () => c,
                serviceOrNull: () => d,
                unregisterService: () => l,
                waitServiceRegistered: () => h
            });
            var s = i(227406),
                n = i(461165);
            const r = {},
                o = new Map;

            function a(e, t) {
                if (u(e)) throw new Error("Service already registered");
                p(e).setValue(t);
                const i = o.get(e);
                void 0 !== i && (o.delete(e), i.resolve(t))
            }

            function l(e) {
                if (!u(e)) throw new Error("Service not found");
                p(e).setValue(null)
            }

            function u(e) {
                return null !== p(e).value()
            }

            function c(e) {
                const t = p(e).value();
                if (null === t) throw new Error("ServiceLocator: Service " + e + " not found");
                return t
            }

            function d(e) {
                return p(e).value()
            }

            function h(e) {
                if (u(e)) return Promise.resolve(c(e));
                let t = o.get(e);
                return void 0 === t && (t = (0, s.createDeferredPromise)(), o.set(e, t)), t.promise
            }

            function p(e) {
                let t = r[e];
                return t || (t = new n.WatchedValue(null), r[e] = t), t
            }
        },
        428329(e, t, i) {
            "use strict";
            i.d(t, {
                SymbolToken: () => _,
                getExchange: () => x,
                getExchanges: () => I,
                hasBatsSymbols: () => E,
                hasEodSymbols: () => A,
                safeShortName: () => M,
                shortName: () => D
            });
            const s = [{
                d: "E-Mini S&P 500",
                t: "ES"
            }, {
                d: "E-Mini Nasdaq 100",
                t: "NQ"
            }, {
                d: "Gold",
                t: "GC"
            }, {
                d: "Silver",
                t: "SI"
            }, {
                d: "Crude Oil WTI",
                t: "CL"
            }, {
                d: "Natural Gas",
                t: "NG"
            }, {
                d: "Australian Dollar",
                t: "6A"
            }, {
                d: "Australian Dollar (Floor)",
                t: "AD"
            }, {
                d: "Euro FX",
                t: "6E"
            }, {
                d: "Euro FX (Floor)",
                t: "EC"
            }, {
                d: "Corn",
                t: "ZC"
            }, {
                d: "Corn (Floor)",
                t: "C"
            }, {
                d: "Eurodollar",
                t: "GE"
            }, {
                d: "Eurodollar (Floor)",
                t: "ED"
            }];
            class n {
                toString() {
                    return this.value
                }
                constructor() {
                    this.value = ""
                }
            }
            class r extends n {
                constructor(e) {
                    super(), this.value = e
                }
            }
            class o extends n {
                constructor(...e) {
                    super(...e), this.value = "("
                }
            }
            class a extends n {
                constructor(...e) {
                    super(...e), this.value = ")"
                }
            }
            class l extends n {
                constructor(...e) {
                    super(...e), this.precedence = 0, this.commutative = !1
                }
            }
            class u extends l {
                constructor(...e) {
                    super(...e), this.value = "+", this.precedence = 0, this.commutative = !0
                }
            }
            class c extends l {
                constructor(...e) {
                    super(...e), this.value = "-", this.precedence = 0, this.commutative = !1
                }
            }
            class d extends l {
                constructor(...e) {
                    super(...e), this.value = "*", this.precedence = 1, this.commutative = !0
                }
            }
            class h extends l {
                constructor(...e) {
                    super(...e), this.value = "/", this.precedence = 1, this.commutative = !1
                }
            }
            class p extends l {
                constructor(...e) {
                    super(...e), this.value = "^", this.precedence = 2, this.commutative = !1
                }
            }
            const m = /^'?(?:([A-Z0-9_]+):)?(.*?)'?$/i,
                y = /[+\-/*]/;
            class _ extends n {
                toString() {
                    if (Object.prototype.hasOwnProperty.call(this, "_ticker")) {
                        const e = y.test(this._ticker) ? "'" : "";
                        return e + (this._exchange ? this._exchange + ":" : "") + this._ticker + e
                    }
                    return this.value
                }
                parse() {
                    const e = m.exec(this.value);
                    e[1] && (this._exchange = e[1]), this._ticker = e[2]
                }
                parseAsFutures() {
                    Object.prototype.hasOwnProperty.call(this, "_ticker") || this.parse();
                    const e = e => s.some(t => t.t === e);
                    for (let t = 2; t >= 1; --t) {
                        const i = this._ticker.slice(0, t);
                        if (e(i)) {
                            this._root = i, this._contract = this._ticker.slice(t);
                            break
                        }
                    }
                }
                exchange(e) {
                    if (Object.prototype.hasOwnProperty.call(this, "_ticker") || this.parse(), !(arguments.length > 0)) return this._exchange;
                    null == e ? delete this._exchange : this._exchange = e + ""
                }
                ticker(e) {
                    if (Object.prototype.hasOwnProperty.call(this, "_ticker") || this.parse(), !(arguments.length > 0)) return this._ticker;
                    null == e ? delete this._ticker : this._ticker = e + "", delete this._root, delete this._contract
                }
                root(e) {
                    if (Object.prototype.hasOwnProperty.call(this, "_root") || this.parseAsFutures(), !(arguments.length > 0)) return this._root;
                    null == e ? delete this._root : (this._root = e + "", this._root && (this._ticker = this._root + (this._contract || "")))
                }
                contract(e) {
                    if (Object.prototype.hasOwnProperty.call(this, "_contract") || this.parseAsFutures(), !(arguments.length > 0)) return this._root;
                    null == e ? delete this._contract : (this._contract = e + "", this._root && (this._ticker = this._root + this._contract))
                }
                constructor(e) {
                    super(), this.value = e
                }
            }
            class g extends n {
                toString() {
                    return Object.prototype.hasOwnProperty.call(this, "_normalizedValue") ? this._normalizedValue : this.value
                }
                parse() {
                    this._normalizedValue = this.value.replace(/^0+|\.0*$/g, "").replace(/(\.\d*?)0+$/, "$1").replace(/^(\.|$)/, "0$1")
                }
                constructor(e) {
                    super(), this.value = e
                }
            }
            class f extends n {
                constructor(e) {
                    super(), this.value = e
                }
            }
            class S extends _ {
                incompleteSuggest() {
                    if ("'" !== this.value) return String("'")
                }
                constructor(...e) {
                    super(...e), this.isIncomplete = !0
                }
            }
            class b extends g {
                constructor(...e) {
                    super(...e), this.isIncomplete = !0
                }
            }
            const v = new Map;

            function w(e) {
                return e ? /[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF^][a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!:.&]*|'.+?'/ : /[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF][a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!|:.&]*|'.+?'/
            }

            function P(e) {
                let t = v.get(e);
                if (void 0 === t) {
                    const i = function(e) {
                            return [{
                                pattern: "(",
                                ctor: o
                            }, {
                                pattern: ")",
                                ctor: a
                            }, {
                                pattern: "+",
                                ctor: u
                            }, {
                                pattern: "-",
                                ctor: c
                            }, {
                                pattern: "*",
                                ctor: d
                            }, {
                                pattern: "/",
                                ctor: h
                            }, {
                                pattern: "^",
                                ctor: p
                            }, {
                                pattern: /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))|\.\d+/,
                                ctor: g
                            }, {
                                pattern: /\./,
                                ctor: b
                            }, {
                                pattern: w(e),
                                ctor: _
                            }, {
                                pattern: /'[^']*/,
                                ctor: S
                            }, {
                                pattern: /[\0-\x20\s]+/,
                                ctor: r
                            }]
                        }(e),
                        s = new RegExp(i.map(e => "(" + ("string" == typeof e.pattern ? e.pattern.replace(/[\^$()[\]{}*+?|\\]/g, "\\$&") : e.pattern.source) + ")").concat(".").join("|"), "g");
                    t = {
                        tokens: i,
                        tokenRe: s
                    }, v.set(e, t)
                }
                return t
            }

            function T(e, t, i = !1) {
                const {
                    tokens: s,
                    tokenRe: n
                } = P(i), o = [], a = e ? ? "";
                let l = n.exec(a);
                for (; null !== l;) {
                    let e = !1;
                    for (let t = s.length; t--;)
                        if (l[t + 1]) {
                            if (s[t].ctor) {
                                const e = new s[t].ctor(l[t + 1]);
                                e.offset = l.index, o.push(e)
                            }
                            e = !0;
                            break
                        }
                    if (!e) {
                        const e = new f(l[0]);
                        e.offset = l.index, o.push(e)
                    }
                    l = n.exec(a)
                }
                if (t && t.recover) {
                    let e;
                    for (let t = o.length; t--;) {
                        const i = o[t];
                        if (i instanceof g || i instanceof _) {
                            if (void 0 !== e) {
                                const i = new _(""),
                                    s = o.splice(t, e - t + 1, i);
                                i.value = s.map(e => e.value).join("")
                            }
                            e = t
                        } else i instanceof r || (e = void 0)
                    }
                }
                return o
            }

            function C(e) {
                const t = [];
                for (let i = 0; i < e.length; i++) e[i] instanceof r || t.push(e[i]);
                return t
            }

            function L(e) {
                e = C(e);
                const t = [],
                    i = [];
                for (let s = 0; s < e.length; s++) {
                    const n = e[s];
                    if (n instanceof l) i.length && i[i.length - 1].minPrecedence > n.precedence && (i[i.length - 1].minPrecedence = n.precedence);
                    else if (n instanceof o) i.push({
                        minPrecedence: 1 / 0,
                        openBraceIndex: s
                    });
                    else if (n instanceof a) {
                        const n = i.pop(),
                            r = e[n.openBraceIndex - 1],
                            o = e[s + 1];
                        o instanceof l && !(o.precedence <= n.minPrecedence) || !(!(r instanceof l) || r.precedence < n.minPrecedence || r.precedence === n.minPrecedence && r.commutative) || (t.unshift(n.openBraceIndex), t.push(s), i.length && i[i.length - 1].minPrecedence > n.minPrecedence && (i[i.length - 1].minPrecedence = n.minPrecedence))
                    }
                }
                for (let i = t.length; i--;) e.splice(t[i], 1);
                return e
            }

            function I(e, t = !1) {
                if ("string" != typeof e) throw new TypeError("expression must be a string");
                return T(e, void 0, t).filter(e => e instanceof _).map(e => e.exchange()).filter(e => Boolean(e))
            }

            function x(e, t = !1) {
                const i = I(e, t);
                return 1 !== i.length ? null : i[0]
            }

            function R(e, t, i) {
                return I(e, i).some(e => t.includes((e || "").toUpperCase()))
            }

            function E(e, t = !1) {
                return R(e, ["BATS"], t)
            }

            function A(e, t = !1) {
                const i = x(e, t);
                return Boolean(i) && -1 !== i.toUpperCase().indexOf("_EOD")
            }

            function D(e, t = !1) {
                if ("string" != typeof e) throw new TypeError("expression must be a string");
                const i = L(C(T(e, void 0, t)));
                return i.forEach(e => {
                    e instanceof _ && e.exchange(null)
                }), k(i)
            }

            function M(e) {
                try {
                    return D(e)
                } catch (t) {
                    return e
                }
            }

            function k(e) {
                return e.join("")
            }
        },
        496671(e, t, i) {
            "use strict";

            function s(e) {
                return decodeURIComponent(e.replace(/\+/g, " ")).replace(/<\/?[^>]+(>|$)/g, "")
            }

            function n(e) {
                const t = /([^&=]+)=?([^&]*)/g,
                    i = {};
                if (!e) return i;
                let n = t.exec(e);
                for (; n;) i[s(n[1])] = s(n[2]), n = t.exec(e);
                return i
            }

            function r() {
                return n(window.location.search.substring(1))
            }

            function o(e) {
                const t = [];
                for (const i in e)
                    if (e.hasOwnProperty(i) && null != e[i]) {
                        const s = e[i],
                            n = "object" == typeof s ? JSON.stringify(s) : String(s);
                        t.push({
                            key: i,
                            pair: encodeURIComponent(i) + "=" + encodeURIComponent(n)
                        })
                    }
                return t.sort((e, t) => e.key > t.key ? 1 : e.key < t.key ? -1 : 0).map(e => e.pair).join("&")
            }
            i.d(t, {
                createUrlParams: () => o,
                getUrlParams: () => r
            })
        },
        111163(e, t, i) {
            "use strict";
            i.d(t, {
                getErrorMessage: () => a,
                getLoggerMessage: () => o
            });
            var s = i(93738),
                n = i(452938);
            class r extends Error {
                constructor({
                    detailedErrorMessage: e,
                    userFriendlyMessage: t,
                    cause: i
                }) {
                    super(t), this.name = "UserFriendlyError", this.detailedErrorMessage = e, this.cause = i
                }
            }

            function o(e) {
                return e instanceof r ? (0, n.removeTags)(e.detailedErrorMessage) : a(e)
            }

            function a(e) {
                if (void 0 === e) return s.t(null, void 0, i(991258));
                let t;
                return t = e instanceof Error ? e.message : "object" == typeof e ? "error" in e ? e.error : JSON.stringify(e) : e.toString(), (0, n.removeTags)(t)
            }
        },
        212254(e, t, i) {
            "use strict";
            i.d(t, {
                disable: () => c,
                enable: () => u,
                enabled: () => a,
                setEnabled: () => l
            });
            var s = i(558948);
            const n = new Map,
                r = new Map,
                o = new Set;

            function a(e) {
                const t = n.get(e);
                if (void 0 !== t) return t;
                const i = r.get(e);
                return !!i && i.some(a)
            }

            function l(e, t) {
                n.set(String(e), Boolean(t))
            }

            function u(e) {
                l(e, !0)
            }

            function c(e) {
                l(e, !1)
            }! function() {
                for (const [e, t] of Object.entries(s))
                    if (o.add(e), "subsets" in t)
                        for (const i of t.subsets) {
                            o.add(i);
                            let t = r.get(i);
                            void 0 === t && (t = [], r.set(i, t)), t.push(e)
                        }
            }()
        },
        800363(e, t, i) {
            "use strict";
            i.d(t, {
                availableDateFormats: () => v,
                dateFormatFunctions: () => f,
                defaultDateFormat: () => P,
                getDateFormatWithWeekday: () => S
            });
            var s = i(93738),
                n = i(639081),
                r = i(653990);
            const o = {
                    1: () => s.t(null, void 0, i(657374)),
                    2: () => s.t(null, void 0, i(617341)),
                    3: () => s.t(null, void 0, i(103305)),
                    4: () => s.t(null, void 0, i(526785)),
                    5: () => s.t(null, {
                        context: "short"
                    }, i(734750)),
                    6: () => s.t(null, void 0, i(87745)),
                    7: () => s.t(null, void 0, i(183959)),
                    8: () => s.t(null, void 0, i(93762)),
                    9: () => s.t(null, void 0, i(178469)),
                    10: () => s.t(null, void 0, i(728337)),
                    11: () => s.t(null, void 0, i(646545)),
                    12: () => s.t(null, void 0, i(769036))
                },
                a = {
                    1: () => s.t(null, void 0, i(89767)),
                    2: () => s.t(null, void 0, i(948923)),
                    3: () => s.t(null, void 0, i(367935)),
                    4: () => s.t(null, void 0, i(175507))
                },
                l = (e, t) => (t ? e.getMonth() : e.getUTCMonth()) + 1,
                u = (e, t) => t ? e.getDate() : e.getUTCDate(),
                c = (e, t) => t ? e.getFullYear() : e.getUTCFullYear(),
                d = (e, t) => e.toLocaleDateString((0, r.getLanguage)() ? (0, r.mapLanguageCode)((0, r.getLanguage)()) : void 0, {
                    weekday: "short",
                    timeZone: "local" === t ? void 0 : t
                }),
                h = (e, t) => a[((e, t) => Math.floor((l(e, t) - 1) / 3) + 1)(e, t)](),
                p = (e, t) => (0, n.numberToStringWithLeadingZero)(u(e, t), 2),
                m = (e, t) => o[l(e, t)](),
                y = (e, t) => (0, n.numberToStringWithLeadingZero)(l(e, t), 2),
                _ = (e, t) => (0, n.numberToStringWithLeadingZero)(c(e, t) % 100, 2),
                g = (e, t) => (0, n.numberToStringWithLeadingZero)(c(e, t), 4),
                f = {
                    "qq 'yy": (e, t) => `${h(e,t)} '${_(e,t)}`,
                    "qq yy": (e, t) => `${h(e,t)} ${_(e,t)}`,
                    "qq yyyy": (e, t) => `${h(e,t)} ${g(e,t)}`,
                    "dd MMM 'yy": (e, t) => `${p(e,t)} ${m(e,t)} '${_(e,t)}`,
                    "dd MMM yy": (e, t) => `${p(e,t)} ${m(e,t)} ${_(e,t)}`,
                    "MMM 'yy": (e, t) => `${m(e,t)} '${_(e,t)}`,
                    "MMM yy": (e, t) => `${m(e,t)} ${_(e,t)}`,
                    "MMM dd, yyyy": (e, t) => `${m(e,t)} ${p(e,t)}, ${g(e,t)}`,
                    "MMM d, yyyy": (e, t) => `${m(e,t)} ${((e,t)=>(0,n.numberToStringWithLeadingZero)(u(e,t),0))(e,t)}, ${g(e,t)}`,
                    "MMM yyyy": (e, t) => `${m(e,t)} ${g(e,t)}`,
                    "MMM dd": (e, t) => `${m(e,t)} ${p(e,t)}`,
                    "dd MMM": (e, t) => `${p(e,t)} ${m(e,t)}`,
                    "yyyy-MM-dd": (e, t) => `${g(e,t)}-${y(e,t)}-${p(e,t)}`,
                    "yy-MM-dd": (e, t) => `${_(e,t)}-${y(e,t)}-${p(e,t)}`,
                    "yy/MM/dd": (e, t) => `${_(e,t)}/${y(e,t)}/${p(e,t)}`,
                    "yyyy/MM/dd": (e, t) => `${g(e,t)}/${y(e,t)}/${p(e,t)}`,
                    "dd-MM-yyyy": (e, t) => `${p(e,t)}-${y(e,t)}-${g(e,t)}`,
                    "dd-MM-yy": (e, t) => `${p(e,t)}-${y(e,t)}-${_(e,t)}`,
                    "dd/MM/yy": (e, t) => `${p(e,t)}/${y(e,t)}/${_(e,t)}`,
                    "dd/MM/yyyy": (e, t) => `${p(e,t)}/${y(e,t)}/${g(e,t)}`,
                    "MM/dd/yy": (e, t) => `${y(e,t)}/${p(e,t)}/${_(e,t)}`,
                    "MM/dd/yyyy": (e, t) => `${y(e,t)}/${p(e,t)}/${g(e,t)}`
                };

            function S(e, t) {
                return "ja" === (0, r.getLanguage)() ? (i, s) => `${f[e](i,s)} (${d(i,t)})` : (i, s) => `${d(i,t)} ${f[e](i,s)}`
            }
            const b = ["qq yy", "dd MMM yy", "MMM yy"],
                v = Object.keys(f).filter(e => !b.includes(e)),
                w = ["ja", "ko", "zh", "zh_TW"],
                P = () => w.includes((0, r.getLanguage)()) ? "yyyy-MM-dd" : "dd MMM 'yy"
        },
        639081(e, t, i) {
            "use strict";
            i.d(t, {
                numDependencyFormatter: () => r,
                numberToStringWithLeadingZero: () => n,
                yieldCurveTickmarksPriceFormatter: () => o
            });
            var s = i(478243);

            function n(e, t) {
                if (!(0, s.isNumber)(e)) return "n/a";
                if (!(0, s.isInteger)(t)) throw new TypeError("invalid length");
                if (t < 0 || t > 24) throw new TypeError("invalid length");
                if (0 === t) return e.toString();
                return ("00000000000000000000" + e.toString()).slice(-t)
            }

            function r(e) {
                const t = new Map;
                return i => {
                    const s = i ? ? -1;
                    let n = t.get(s);
                    return n || (n = e(i), t.set(s, n)), n
                }
            }

            function o(e) {
                const t = function(e, t) {
                    let i = t;
                    for (; i > 0; i--) {
                        const t = Math.pow(10, i);
                        if (e.map(e => Math.round(e * t)).some(e => e % 10)) break
                    }
                    return i
                }(e, 4);
                return e.map(e => `${e.toFixed(t)}%`)
            }
        },
        731730(e, t, i) {
            "use strict";
            i.d(t, {
                PLACE_HOLDER: () => o,
                VolumeFormatter: () => u
            });
            var s = i(93738),
                n = i(478243),
                r = i(184267);
            const o = "---",
                a = [{
                    value: 3,
                    letter: "K"
                }, {
                    value: 6,
                    letter: "M"
                }, {
                    value: 9,
                    letter: "B"
                }, {
                    value: 12,
                    letter: "T"
                }];

            function l(e, t) {
                const i = e - t;
                return a.find(e => e.value >= i) ? ? a[a.length - 1]
            }
            class u {
                state() {
                    const {
                        ignoreLocaleNumberFormat: e,
                        ...t
                    } = this._options;
                    return t
                }
                format(e, t) {
                    if (!(0, n.isNumber)(e)) return o;
                    if (Math.abs(e) >= 1e100) return s.t(null, {
                        context: "volume-formatter"
                    }, i(57062));
                    let r = "";
                    Math.abs(e) < 1 && (e = +e.toFixed(this._precision)), e < 0 ? r = "−" : e > 0 && t ? .signPositive && (r = "+"), e = Math.abs(e);
                    const a = !!(t ? .ignoreLocaleNumberFormat ? ? this._options.ignoreLocaleNumberFormat);
                    if (this._noDimension) return `${r}${this._formatNumber(e,a,this._formatter)}`;
                    let u, c, d = Math.floor(Math.log10(e)) + 1;
                    if (d <= this._significantDigits && (e = +e.toFixed(this._precision), d = Math.floor(Math.log10(e)) + 1), d <= this._significantDigits) u = this._formatNumber(e, a, this._formatter);
                    else {
                        let t = l(d, this._significantDigits);
                        const i = Math.pow(10, t.value);
                        e = +(e / i).toFixed(this._dimensionPrecision) * i,
                            t = l(Math.floor(Math.log10(e)) + 1, this._significantDigits), u = this._formatNumber(e / Math.pow(10, t.value), a, this._dimensionFormatter), c = t.letter
                    }
                    return c ? `${r}${u}${this._spaceBeforeDimension}${c}` : `${r}${u}`
                }
                parse(e, t) {
                    if (e === o) return {
                        error: "not a number",
                        res: !1,
                        value: NaN
                    };
                    const i = {
                            K: 1e3,
                            M: 1e6,
                            B: 1e9,
                            T: 1e12
                        },
                        s = (e = e.replace("−", "-")).slice(-1);
                    if (i.hasOwnProperty(s)) {
                        const r = this._formatter.parse(e.slice(0, -1).trim(), t),
                            o = r.res ? r.value : NaN;
                        return (0, n.isNumber)(o) ? {
                            res: !0,
                            value: o * i[s]
                        } : {
                            error: "not a number",
                            res: !1,
                            value: NaN
                        }
                    } {
                        const i = this._formatter.parse(e.trim(), t);
                        let s = i.res ? i.value : NaN;
                        return -0 === s && (s = 0), (0, n.isNumber)(s) ? {
                            res: !0,
                            value: s
                        } : {
                            error: "not a number",
                            res: !1,
                            value: NaN
                        }
                    }
                }
                static serialize(e) {
                    return e.state()
                }
                static deserialize(e) {
                    return new u(e)
                }
                _formatNumber(e, t, i) {
                    if (this._fractionalValues && 0 !== e) {
                        const t = 14 - Math.ceil(Math.log10(e)),
                            i = Math.pow(10, t);
                        e = Math.round(e * i) / i
                    }
                    return i.format(e, {
                        ignoreLocaleNumberFormat: t
                    })
                }
                constructor(e = {}) {
                    this.type = "volume";
                    const {
                        precision: t = 0,
                        minPrecision: i = 0,
                        dimensionPrecision: s = 2,
                        dimensionMinPrecision: n = 0,
                        significantDigits: o = 3,
                        ignoreLocaleNumberFormat: a,
                        noExponentialForm: l,
                        removeSpaceBeforeDimension: u,
                        noDimension: c = !1
                    } = e;
                    this._noDimension = c, this._precision = t, this._formatter = new r.NumericFormatter({
                        ignoreLocaleNumberFormat: a,
                        precision: this._precision,
                        minPrecision: i,
                        noExponentialForm: l
                    }), this._dimensionPrecision = s, this._dimensionFormatter = new r.NumericFormatter({
                        ignoreLocaleNumberFormat: a,
                        precision: this._dimensionPrecision,
                        minPrecision: n,
                        noExponentialForm: l
                    }), this._significantDigits = o, this._fractionalValues = void 0 !== t && t > 0, this._spaceBeforeDimension = u ? "" : " ", this._options = e
                }
            }
        },
        141182(e, t, i) {
            "use strict";
            i.d(t, {
                areEqualRgb: () => h,
                areEqualRgba: () => m,
                blendRgba: () => w,
                distanceRgb: () => b,
                hslToRgb: () => f,
                invertRgb: () => v,
                normalizeAlphaComponent: () => c,
                parseRgb: () => k,
                parseRgba: () => V,
                rgb: () => d,
                rgbToBlackWhiteString: () => D,
                rgbToHexString: () => x,
                rgbToHsl: () => _,
                rgba: () => p,
                rgbaToString: () => A,
                shiftColor: () => C,
                shiftRgb: () => P,
                shiftRgba: () => T,
                tryParseRgb: () => M,
                tryParseRgba: () => F
            });
            var s = i(478243),
                n = i(238822);

            function r(e, t, i) {
                return (0, s.isNaN)(t) || t < e ? e : t > i ? i : Math.round(t)
            }

            function o(e, t, i) {
                return (0, s.isNaN)(t) || t < e ? e : t > i ? i : Math.round(1e4 * t) / 1e4
            }

            function a(e) {
                return r(0, e, 255)
            }

            function l(e) {
                return r(0, e, 255)
            }

            function u(e) {
                return r(0, e, 255)
            }

            function c(e) {
                return o(0, e, 1)
            }

            function d(e, t, i) {
                return [a(e), l(t), u(i)]
            }

            function h(e, t) {
                return e[0] === t[0] && e[1] === t[1] && e[2] === t[2]
            }

            function p(e, t, i, s) {
                if (Array.isArray(e)) {
                    const i = e;
                    return s = t, [i[0], i[1], i[2], c(s)]
                } {
                    const n = t;
                    return i = i || 0, s = s || 0, [a(e), l(n), u(i), c(s)]
                }
            }

            function m(e, t) {
                return e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3]
            }

            function y(e) {
                return o(0, e, 1)
            }

            function _(e) {
                const [t, i, s] = e, n = t / 255, r = i / 255, o = s / 255, a = Math.min(n, r, o), l = Math.max(n, r, o);
                let u = 0,
                    c = 0;
                const d = (a + l) / 2;
                if (a === l) u = 0, c = 0;
                else {
                    const e = l - a;
                    switch (c = d > .5 ? e / (2 - l - a) : e / (l + a), l) {
                        case n:
                            u = ((r - o) / e + (r < o ? 6 : 0)) / 6;
                            break;
                        case r:
                            u = ((o - n) / e + 2) / 6;
                            break;
                        case o:
                            u = ((n - r) / e + 4) / 6
                    }
                }
                return [u, c, d]
            }

            function g(e, t, i) {
                return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? e + 6 * (t - e) * i : i < .5 ? t : i < 2 / 3 ? e + (t - e) * (2 / 3 - i) * 6 : e
            }

            function f(e) {
                const [t, i, s] = e;
                let n, r, o;
                if (0 === i) n = r = o = s;
                else {
                    const e = s < .5 ? s * (1 + i) : s + i - s * i,
                        a = 2 * s - e;
                    n = g(a, e, t + 1 / 3), r = g(a, e, t), o = g(a, e, t - 1 / 3)
                }
                return [a(255 * n), l(255 * r), u(255 * o)]
            }
            const S = [.199, .687, .114];

            function b(e, t) {
                const [i, s, n] = e, [r, o, a] = t, l = r - i, u = o - s, c = a - n;
                return Math.sqrt(l * l + u * u + c * c)
            }

            function v(e) {
                const [t, i, s] = e;
                return [255 - t, 255 - i, 255 - s]
            }

            function w(e, t) {
                const [i, s, n, r] = e, [o, d, h, p] = t, m = c(1 - (1 - p) * (1 - r));
                return [a(o * p / m + i * r * (1 - p) / m), l(d * p / m + s * r * (1 - p) / m), u(h * p / m + n * r * (1 - p) / m), m]
            }

            function P(e, t, i = .05) {
                const s = _(e),
                    n = s[0] + t * i;
                return s[0] = y(n - Math.floor(n)), f(s)
            }

            function T(e, t, i = .05) {
                const [s, n, r, o] = e, [a, l, u] = P([s, n, r], t, i);
                return [a, l, u, o]
            }

            function C(e, t, i = .05) {
                return A(T(V(e), t, i))
            }

            function L(e) {
                const t = O.re.exec(e);
                return null !== t ? O.parse(t) : null
            }

            function I(e) {
                const t = B.re.exec(e);
                return null !== t ? B.parse(t) : null
            }

            function x(e) {
                const [t, i, s] = e, n = t.toString(16), r = i.toString(16), o = s.toString(16);
                return "#" + (1 === n.length ? "0" : "") + n + (1 === r.length ? "0" : "") + r + (1 === o.length ? "0" : "") + o
            }

            function R(e) {
                const t = N.re.exec(e);
                return null !== t ? N.parse(t) : null
            }

            function E(e) {
                const t = W.re.exec(e);
                return null !== t ? W.parse(t) : null
            }

            function A(e) {
                const [t, i, s, n] = e;
                return `rgba(${t}, ${i}, ${s}, ${n})`
            }

            function D(e, t) {
                if (t < 0 || t > 255) throw new Error("invalid threshold value, valid values are [0, 255]");
                return function(e) {
                    return S[0] * e[0] + S[1] * e[1] + S[2] * e[2]
                }(e) >= t ? "white" : "black"
            }

            function M(e) {
                e = e.toLowerCase();
                const t = (0, n.tryParseNamedRgba)(e);
                if (null !== t) {
                    const [e, i, s] = t;
                    return [e, i, s]
                }
                const i = L(e);
                if (null !== i) return i;
                const s = I(e);
                if (null !== s) return s;
                const r = R(e);
                if (null !== r) return r;
                const o = E(e);
                if (null !== o) {
                    const [e, t, i] = o;
                    return [e, t, i]
                }
                return null
            }

            function k(e) {
                const t = M(e);
                if (null !== t) return t;
                throw new Error("Passed color string does not match any of the known color representations")
            }

            function F(e) {
                e = e.toLowerCase();
                const t = (0, n.tryParseNamedRgba)(e);
                if (null !== t) return t;
                const i = L(e);
                if (null !== i) {
                    const [e, t, s] = i;
                    return [e, t, s, 1]
                }
                const s = I(e);
                if (null !== s) {
                    const [e, t, i] = s;
                    return [e, t, i, 1]
                }
                const r = R(e);
                if (null !== r) {
                    const [e, t, i] = r;
                    return [e, t, i, 1]
                }
                const o = E(e);
                return null !== o ? o : null
            }

            function V(e) {
                const t = F(e);
                if (null !== t) return t;
                throw new Error("Passed color string does not match any of the known color representations")
            }
            var O, B, N, W;
            ! function(e) {
                e.re = /^rgb\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*\)$/, e.parse = function(e) {
                    return [a(parseInt(e[1], 10)), l(parseInt(e[2], 10)), u(parseInt(e[3], 10))]
                }
            }(O || (O = {})),
            function(e) {
                e.re = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/, e.parse = function(e) {
                    return [a(parseInt(e[1], 16)), l(parseInt(e[2], 16)), u(parseInt(e[3], 16))]
                }
            }(B || (B = {})),
            function(e) {
                e.re = /^#([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/, e.parse = function(e) {
                    return [a(parseInt(e[1] + e[1], 16)), l(parseInt(e[2] + e[2], 16)), u(parseInt(e[3] + e[3], 16))]
                }
            }(N || (N = {})),
            function(e) {
                e.re = /^rgba\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?[\d]{0,10}(?:\.\d+)?)\s*\)$/, e.parse = function(e) {
                    return [a(parseInt(e[1], 10)), l(parseInt(e[2], 10)), u(parseInt(e[3], 10)), c(parseFloat(e[4]))]
                }
            }(W || (W = {}))
        },
        274007(e, t, i) {
            "use strict";
            i.d(t, {
                normalizeIntervalString: () => r,
                normalizeResolutionsList: () => o
            });
            var s = i(478243),
                n = i(613923);

            function r(e) {
                return n.Interval.parse(e).value()
            }

            function o(e) {
                return Array.isArray(e) ? e : Object.keys(e).map(n.Interval.normalize).filter(s.notNull)
            }
        },
        613923(e, t, i) {
            "use strict";
            i.d(t, {
                Interval: () => c,
                ResolutionKind: () => r,
                SpecialResolutionKind: () => o,
                isHour: () => h
            });
            const s = /^(\d*)([TSHDWMR])$/,
                n = /^(\d+)$/;
            var r = function(e) {
                    return e.Ticks = "ticks", e.Seconds = "seconds", e.Minutes = "minutes", e.Days = "days", e.Weeks = "weeks", e.Months = "months", e.Range = "range", e.Invalid = "invalid", e
                }({}),
                o = function(e) {
                    return e.Hours = "hours", e
                }({});
            const a = {
                ticks: 1e3,
                seconds: 1e3
            };
            a.minutes = 60 * a.seconds, a.days = 1440 * a.minutes, a.weeks = 7 * a.days;
            const l = {
                    T: "ticks",
                    S: "seconds",
                    D: "days",
                    W: "weeks",
                    M: "months",
                    R: "range"
                },
                u = new Set(["ticks", "seconds", "minutes"]);
            class c {
                kind() {
                    return this._kind
                }
                guiKind() {
                    return this.isMinuteHours() ? "hours" : this._kind
                }
                multiplier() {
                    return this._multiplier
                }
                isValid() {
                    return "invalid" !== this.kind() && this.multiplier() > 0
                }
                isDWM() {
                    return this.isValid() && !this.isRange() && !this.isIntraday() && !this.isTicks()
                }
                isIntraday() {
                    const e = u.has(this.kind());
                    return this.isValid() && e
                }
                isSeconds() {
                    return "seconds" === this.kind()
                }
                isMinutes() {
                    return "minutes" === this.kind()
                }
                isMinuteHours() {
                    return "minutes" === this.kind() && h(this.multiplier())
                }
                isDays() {
                    return "days" === this.kind()
                }
                isWeeks() {
                    return "weeks" === this.kind()
                }
                isMonths() {
                    return "months" === this.kind()
                }
                isRange() {
                    return "range" === this.kind()
                }
                isTicks() {
                    return "ticks" === this.kind()
                }
                is1Tick() {
                    return this.isTicks() && 1 === this.multiplier()
                }
                isTimeBased() {
                    return !this.isRange()
                }
                letter() {
                    return this.isValid() && "minutes" !== this.kind() ? this.kind()[0].toUpperCase() : ""
                }
                value() {
                    return this.isValid() ? "minutes" === this.kind() ? this.multiplier() + "" : this.multiplier() + this.letter() : ""
                }
                isEqualTo(e) {
                    if (!(e instanceof c)) throw new Error("Argument is not an Interval");
                    return !(!this.isValid() || !e.isValid()) && (this.kind() === e.kind() && this.multiplier() === e.multiplier())
                }
                inMilliseconds(e = Date.now()) {
                    if (!this.isValid() || this.isRange()) return NaN;
                    if (this.isMonths()) {
                        const t = new Date(e);
                        t.setUTCMonth(t.getUTCMonth() + (this.multiplier() || 1));
                        return +t - e
                    }
                    const t = this.multiplier();
                    return a[this.kind()] * t
                }
                static isEqual(e, t) {
                    return e === t || c.parse(e).isEqualTo(c.parse(t))
                }
                static parseExt(e) {
                    e = (e + "").toUpperCase().split(",")[0];
                    let t = s.exec(e);
                    return null !== t ? "H" === t[2] ? {
                        interval: new c("minutes", 60 * d(t[1])),
                        guiResolutionKind: "hours"
                    } : {
                        interval: new c(l[t[2]], d(t[1])),
                        guiResolutionKind: l[t[2]]
                    } : (t = n.exec(e), null !== t ? {
                        interval: new c("minutes", d(t[1])),
                        guiResolutionKind: "minutes"
                    } : {
                        interval: new c("invalid", 0),
                        guiResolutionKind: "invalid"
                    })
                }
                static parse(e) {
                    return c.parseExt(e).interval
                }
                static kind(e) {
                    return c.parse(e).kind()
                }
                static isValid(e) {
                    return c.parse(e).isValid()
                }
                static isDWM(e) {
                    return c.parse(e).isDWM()
                }
                static isIntraday(e) {
                    return c.parse(e).isIntraday()
                }
                static isSeconds(e) {
                    return c.parse(e).isSeconds()
                }
                static isMinutes(e) {
                    return c.parse(e).isMinutes()
                }
                static isMinuteHours(e) {
                    return c.parse(e).isMinuteHours()
                }
                static isDays(e) {
                    return c.parse(e).isDays()
                }
                static isWeeks(e) {
                    return c.parse(e).isWeeks()
                }
                static isMonths(e) {
                    return c.parse(e).isMonths()
                }
                static isRange(e) {
                    return c.parse(e).isRange()
                }
                static isTicks(e) {
                    return c.parse(e).isTicks()
                }
                static isTimeBased(e) {
                    return c.parse(e).isTimeBased()
                }
                static normalize(e) {
                    const t = c.parse(e);
                    return t.isValid() ? t.value() : null
                }
                constructor(e, t) {
                    this._kind = "invalid", this._multiplier = 0, "invalid" !== e && t > 0 && (this._kind = e, this._multiplier = t)
                }
            }

            function d(e) {
                return 0 === e.length ? 1 : parseInt(e, 10)
            }

            function h(e) {
                return e >= 60 && !(e % 60)
            }
        },
        937604(e, t, i) {
            "use strict";
            i.d(t, {
                SEPARATOR_PREFIX: () => s,
                isSeparatorItem: () => n
            });
            const s = "###";

            function n(e) {
                return e.startsWith(s)
            }
        },
        174316(e, t, i) {
            "use strict";
            i.d(t, {
                MediumTimeFrameOptionsMode: () => s
            });
            var s = function(e) {
                return e[e.UseLastSession = 0] = "UseLastSession", e[e.Use1D = 1] = "Use1D", e[e.UseLastSessionAnd1D = 2] = "UseLastSessionAnd1D", e
            }({})
        },
        519927(e, t, i) {
            "use strict";
            i.d(t, {
                getFromForDay: () => a,
                getFromForMonthsAgo: () => r,
                getFromForYearsAgo: () => o,
                getMediumTimeFrameOptions: () => c,
                getMiniTimeFrameOptions: () => u,
                getStartOfTheYear: () => l
            });
            var s = i(174316),
                n = i(828279);

            function r(e) {
                const t = new Date;
                return t.setMonth(t.getMonth() - e), Math.trunc(t.valueOf() / 1e3)
            }

            function o(e) {
                const t = new Date;
                return t.setFullYear(t.getFullYear() - e), Math.trunc(t.valueOf() / 1e3)
            }

            function a(e) {
                const t = new Date;
                return t.setDate(t.getDate() - e), Math.trunc(t.valueOf() / 1e3)
            }

            function l() {
                return Math.trunc(new Date((new Date).getFullYear(), 0, 1).valueOf() / 1e3)
            }

            function u(e) {
                const t = (0, n.getTimeFrames)();
                return [{ ...t[e ? "lastsession" : "1d"]
                }, { ...t["1m"],
                    targetResolution: "1D",
                    from: r(1)
                }, { ...t["3m"],
                    targetResolution: "1D",
                    from: r(3)
                }, { ...t["12m"],
                    from: o(1)
                }, { ...t["60m"],
                    targetResolution: "1M",
                    from: o(5)
                }, { ...t.all
                }]
            }

            function c(e) {
                const t = (0, n.getTimeFrames)(),
                    i = [];
                return e !== s.MediumTimeFrameOptionsMode.Use1D && i.push({ ...t.lastsession
                }), e !== s.MediumTimeFrameOptionsMode.UseLastSession && i.push({ ...t["1d"]
                }), [...i, { ...t["1m"],
                    targetResolution: "60",
                    from: r(1)
                }, { ...t["3m"],
                    targetResolution: "120",
                    from: r(3)
                }, { ...t["12m"],
                    from: o(1)
                }, { ...t["60m"],
                    targetResolution: "1W",
                    from: o(5)
                }, { ...t.all
                }]
            }
        },
        828279(e, t, i) {
            "use strict";
            i.d(t, {
                getTimeFrames: () => o
            });
            var s = i(93738),
                n = i(62390),
                r = i(383373);

            function o(e) {
                return {
                    "1d": {
                        text: s.t(null, void 0, i(938100)),
                        value: {
                            value: "1D",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["1D"] ? ? (0, r.stringAsResolution)("1"),
                        description: (0, r.daysStringLiteral)(1)
                    },
                    "5d": {
                        text: s.t(null, void 0, i(82855)),
                        value: {
                            value: "5D",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["5D"] ? ? (0, r.stringAsResolution)("5"),
                        description: (0, r.daysStringLiteral)(5)
                    },
                    "1w": {
                        text: s.t(null, void 0, i(492135)),
                        value: {
                            value: "7D",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["7D"] ? ? (0, r.stringAsResolution)("15"),
                        description: (0, r.weeksStringLiteral)(1)
                    },
                    "1m": {
                        text: s.t(null, void 0, i(832733)),
                        value: {
                            value: "1M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["1M"] ? ? (0, r.stringAsResolution)("30"),
                        description: (0, r.monthsStringLiteral)(1)
                    },
                    "3m": {
                        text: s.t(null, void 0, i(819078)),
                        value: {
                            value: "3M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["3M"] ? ? (0,
                            r.stringAsResolution)("60"),
                        description: (0, r.monthsStringLiteral)(3)
                    },
                    "6m": {
                        text: s.t(null, void 0, i(68076)),
                        value: {
                            value: "6M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["6M"] ? ? (0, r.stringAsResolution)("120"),
                        description: (0, r.monthsStringLiteral)(6)
                    },
                    "12m": {
                        text: s.t(null, void 0, i(770303)),
                        value: {
                            value: "12M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["12M"] ? ? (0, r.stringAsResolution)("1D"),
                        description: (0, r.yearsStringLiteral)(1)
                    },
                    "24m": {
                        text: s.t(null, void 0, i(934777)),
                        value: {
                            value: "24M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["24M"] ? ? (0, r.stringAsResolution)("1W"),
                        description: (0, r.yearsStringLiteral)(2)
                    },
                    "36m": {
                        text: s.t(null, void 0, i(272098)),
                        value: {
                            value: "36M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["36M"] ? ? (0, r.stringAsResolution)("1W"),
                        description: (0, r.yearsStringLiteral)(3)
                    },
                    "60m": {
                        text: s.t(null, void 0, i(446560)),
                        value: {
                            value: "60M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["60M"] ? ? (0, r.stringAsResolution)("1W"),
                        description: (0, r.yearsStringLiteral)(5)
                    },
                    "120m": {
                        text: s.t(null, void 0, i(995066)),
                        value: {
                            value: "120M",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .["120M"] ? ? (0, r.stringAsResolution)("1M"),
                        description: (0, r.yearsStringLiteral)(10)
                    },
                    ytd: {
                        text: s.t(null, void 0, i(422369)),
                        value: {
                            value: "YTD",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .YTD ? ? (0, r.stringAsResolution)("1D"),
                        description: s.t(null, void 0, i(485420))
                    },
                    all: {
                        text: s.t(null, void 0, i(233690)),
                        value: {
                            value: "ALL",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .ALL ? ? (0, r.stringAsResolution)("1M")
                    },
                    lastsession: {
                        text: s.t(null, void 0, i(938100)),
                        value: {
                            value: "LASTSESSION",
                            type: n.TimeFrameType.PeriodBack
                        },
                        targetResolution: e ? .LASTSESSION ? ? (0, r.stringAsResolution)("1"),
                        description: (0, r.daysStringLiteral)(1)
                    }
                }
            }
        },
        383373(e, t, i) {
            "use strict";
            i.d(t, {
                daysStringLiteral: () => o,
                hoursStringLiteral: () => r,
                minutesStringLiteral: () => n,
                monthsStringLiteral: () => l,
                stringAsResolution: () => c,
                weeksStringLiteral: () => a,
                yearsStringLiteral: () => u
            });
            var s = i(93738);
            const n = e => s.t(null, {
                    plural: "{str} minutes",
                    count: e,
                    replace: {
                        str: `${e}`
                    }
                }, i(4390)),
                r = e => s.t(null, {
                    plural: "{str} hours",
                    count: e,
                    replace: {
                        str: `${e}`
                    }
                }, i(210574)),
                o = e => s.t(null, {
                    plural: "{str} days",
                    count: e,
                    replace: {
                        str: `${e}`
                    }
                }, i(103030)),
                a = e => s.t(null, {
                    plural: "{str} weeks",
                    count: e,
                    replace: {
                        str: `${e}`
                    }
                }, i(644625)),
                l = e => s.t(null, {
                    plural: "{str} months",
                    count: e,
                    replace: {
                        str: `${e}`
                    }
                }, i(694617)),
                u = e => s.t(null, {
                    plural: "{str} years",
                    count: e,
                    replace: {
                        str: `${e}`
                    }
                }, i(216402)),
                c = e => e
        },
        722623(e, t, i) {
            "use strict";
            i.d(t, {
                timeFrames: () => s
            });
            const s = (0, i(828279).getTimeFrames)()
        },
        955243(e, t, i) {
            "use strict";
            i.d(t, {
                fixedBodyStateChanged: () => c,
                setFixedBodyState: () => d
            });
            var s = i(722938);
            const n = (() => {
                let e;
                return () => {
                    if (void 0 === e) {
                        const t = document.createElement("div"),
                            i = t.style;
                        i.visibility = "hidden", i.width = "100px", i.msOverflowStyle = "scrollbar", document.body.appendChild(t);
                        const s = t.offsetWidth;
                        t.style.overflow = "scroll";
                        const n = document.createElement("div");
                        n.style.width = "100%", t.appendChild(n);
                        const r = n.offsetWidth;
                        t.parentNode ? .removeChild(t), e = s - r
                    }
                    return e
                }
            })();
            let r = 0,
                o = !1;

            function a() {
                const {
                    body: e
                } = document;
                return e.scrollHeight > e.clientHeight
            }

            function l(e) {
                document.body.style.paddingRight = `${e}px`
            }
            const u = new s.Delegate,
                c = u;

            function d(e) {
                const {
                    body: t
                } = document;
                if (e && 1 === ++r) {
                    const e = getComputedStyle(t),
                        i = e.overflow,
                        s = parseInt(e.paddingRight);
                    "hidden" !== i.toLowerCase() && t.scrollHeight > t.offsetHeight && (t.style.paddingRight = `${s+n()}px`, o = !0), t.classList.add("i-no-scroll"), u.fire({
                        isFixed: !0,
                        wasScrolled: o,
                        getScrollbarWidth: n,
                        hasBodyScrollbar: a,
                        setBodyPaddingRight: l
                    })
                } else if (!e && r > 0 && 0 === --r) {
                    t.classList.remove("i-no-scroll");
                    const e = o;
                    o && (t.style.paddingRight = "0px", o = !1), u.fire({
                        isFixed: !1,
                        wasScrolled: e,
                        getScrollbarWidth: n,
                        hasBodyScrollbar: a,
                        setBodyPaddingRight: l
                    })
                }
            }
        },
        289237(e, t, i) {
            "use strict";
            i.d(t, {
                CubicBezier: () => r,
                color: () => o,
                dur: () => s,
                easingFunc: () => n
            });
            const s = 350,
                n = {
                    linear: e => e,
                    easeInQuad: e => e * e,
                    easeOutQuad: e => e * (2 - e),
                    easeInOutQuad: e => e < .5 ? 2 * e * e : (4 - 2 * e) * e - 1,
                    easeInCubic: e => e * e * e,
                    easeOutCubic: e => --e * e * e + 1,
                    easeInOutCubic: e => e < .5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1,
                    easeInQuart: e => e * e * e * e,
                    easeOutQuart: e => 1 - --e * e * e * e,
                    easeInOutQuart: e => e < .5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e,
                    easeInQuint: e => e * e * e * e * e,
                    easeOutQuint: e => 1 + --e * e * e * e * e,
                    easeInOutQuint: e => e < .5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e
                };
            class r {
                easingFunc(e) {
                    return this._mX1 === this._mY1 && this._mX2 === this._mY2 ? e : this._calcBezier(this._getTForX(e))
                }
                _a(e, t) {
                    return 1 - 3 * t + 3 * e
                }
                _b(e, t) {
                    return 3 * t - 6 * e
                }
                _c(e) {
                    return 3 * e
                }
                _calcBezier(e) {
                    return ((this._a(this._mY1, this._mY2) * e + this._b(this._mY1, this._mY2)) * e + this._c(this._mY1)) * e
                }
                _getSlope(e) {
                    return 3 * this._a(this._mX1, this._mX2) * e * e + 2 * this._b(this._mX1, this._mX2) * e + this._c(this._mX1)
                }
                _getTForX(e) {
                    let t = e;
                    for (let i = 0; i < 4; ++i) {
                        const i = this._getSlope(t);
                        if (0 === i) return t;
                        t -= (this._calcBezier(t) - e) / i
                    }
                    return t
                }
                constructor(e, t, i, s) {
                    this._mX1 = e, this._mY1 = t, this._mX2 = i, this._mY2 = s
                }
            }
            const o = {
                black70: "#4A4A4A",
                black80: "#535353"
            }
        },
        592055(e, t, i) {
            "use strict";
            i.d(t, {
                disableGlassOnPage: () => o,
                isGlassDisabled: () => a,
                setGlassDisabledFlag: () => r
            });
            let s = !1,
                n = !1;

            function r(e) {
                s = e
            }

            function o() {
                n = !0
            }

            function a() {
                return s || n
            }
        },
        556403(e, t, i) {
            "use strict";
            i.d(t, {
                DEFAULT_SESSION: () => n,
                compareSymbols: () => f,
                decodeExtendedSymbol: () => m,
                encodeExtendedSymbolOrGetSimpleSymbolString: () => h,
                encodeExtendedSymbolStructural: () => d,
                extractExtendedSymbol: () => _,
                isEncodedExtendedSymbol: () => p,
                isStudySymbol: () => l,
                replaceExtendedSymbol: () => S,
                unwrapSimpleSymbol: () => y
            });
            var s = i(478243);
            const n = "regular";

            function r(e) {
                return "=" + JSON.stringify(o(e))
            }

            function o(e) {
                return Object.keys(e).sort().reduce((t, i) => ("[object Object]" === Object.prototype.toString.call(e[i]) ? t[i] = o(e[i]) : t[i] = e[i], t), {})
            }

            function a(e) {
                return (0, s.isString)(e)
            }

            function l(e) {
                return !a(e) && "inputs" in e
            }

            function u(e) {
                return !a(e) && "replay" in e
            }

            function c(e) {
                return u(e) || function(e) {
                    return !a(e) && u(e.symbol)
                }(e)
            }

            function d(e) {
                return l(e) || c(e) || e.session || e.adjustment || e["currency-id"] || e["unit-id"] || e.metric ? r(e) : e.symbol
            }

            function h(e, t) {
                return t ? d(e) : r(e)
            }

            function p(e) {
                return "=" === e[0]
            }

            function m(e) {
                if (!p(e)) return {
                    symbol: e
                };
                try {
                    return JSON.parse(e.slice(1))
                } catch (t) {
                    return {
                        symbol: e
                    }
                }
            }

            function y(e) {
                return a(e) ? e : y(e.symbol)
            }

            function _(e) {
                if (a(e)) return {
                    symbol: e
                };
                let t = e;
                for (; !a(t.symbol);) t = t.symbol;
                return t
            }
            const g = ["symbol", "session", "unit-id", "currency-id", "metric", "adjustment", "backadjustment", "settlement-as-close"];

            function f(e, t) {
                return g.every(i => e[i] === t[i])
            }

            function S(e, t) {
                let i = e;
                for (; !a(i.symbol);) i = i.symbol;
                i.symbol = t
            }
        },
        317701(e, t, i) {
            "use strict";
            i.d(t, {
                PlotList: () => h,
                mergeMinMax: () => p
            });
            var s = i(826408),
                n = i(48580),
                r = i(903919),
                o = i(62663),
                a = i(766848);
            const l = (0, n.getLogger)("Chart.PlotList"),
                u = 30;

            function c(e) {
                return e.index
            }

            function d(e) {
                return e.value[0]
            }
            class h {
                clear() {
                    this._items = [], this._start = 0, this._end = 0, this._shareRead = !1, this._minMaxCache.clear(), this._invalidateSearchCaches()
                }
                first() {
                    return this.size() > 0 ? this._items[this._start] : null
                }
                last() {
                    return this.size() > 0 ? this._items[this._end - 1] : null
                }
                firstIndex() {
                    return this.size() > 0 ? this._indexAt(this._start) : null
                }
                firstPlottableIndex() {
                    if (this.isEmpty()) return null;
                    for (let e = this._start; e < this._end; ++e) {
                        const t = this._indexAt(e);
                        if (t > o.UNPLOTTABLE_TIME_POINT_INDEX) return t
                    }
                    return null
                }
                lastIndex() {
                    return this.size() > 0 ? this._indexAt(this._end - 1) : null
                }
                clone() {
                    const e = this.firstIndex(),
                        t = this.lastIndex();
                    return null === e || null === t ? new h : this.range(e, t)
                }
                size() {
                    return this._end - this._start
                }
                isEmpty() {
                    return 0 === this.size()
                }
                contains(e) {
                    return null !== this.search(e, a.PlotRowSearchMode.Exact)
                }
                valueAt(e) {
                    const t = this.search(e);
                    return null !== t ? t.value : null
                }
                add(e, t) {
                    if (this._shareRead) return l.logDebug("add: readonly collection modification attempt"), !1;
                    const i = {
                            index: e,
                            value: t
                        },
                        s = this._nonCachedSearch(e, a.PlotRowSearchMode.Exact, c);
                    return this._invalidateSearchCaches(), null === s ? (this._items.splice(this._lowerbound(e, c), 0, i), this._start = 0, this._end = this._items.length, !0) : (this._items[s] = i, !1)
                }
                search(e, t = a.PlotRowSearchMode.Exact, i) {
                    return this._searchImpl(e, t, this._rowSearchCacheByIndex, this._rowSearchCacheByIndexWithoutEmptyValues, c, i)
                }
                searchByTime(e, t = a.PlotRowSearchMode.Exact, i) {
                    return this._searchImpl(e, t, this._rowSearchCacheByTime, this._rowSearchCacheByTimeWithoutEmptyValues, d, i)
                }
                fold(e, t) {
                    let i = t;
                    for (let t = this._start; t < this._end; ++t) {
                        i = e(this._indexAt(t), this._valueAt(t), i)
                    }
                    return i
                }
                findFirst(e, t) {
                    const i = void 0 !== t && Math.min(this._start + t, this._end) || this._end;
                    for (let t = this._start; t < i; ++t) {
                        const i = this._indexAt(t),
                            s = this._valueAt(t);
                        if (e(i, s)) return {
                            index: i,
                            value: s
                        }
                    }
                    return null
                }
                findLast(e, t) {
                    const i = void 0 !== t && Math.max(this._end - t, this._start) || this._start;
                    for (let t = this._end - 1; t >= i; --t) {
                        const i = this._indexAt(t),
                            s = this._valueAt(t);
                        if (e(i, s)) return {
                            index: i,
                            value: s
                        }
                    }
                    return null
                }
                each(e) {
                    for (let t = this._start; t < this._end; ++t) {
                        if (e(this._indexAt(t), this._valueAt(t))) break
                    }
                }
                reduce(e, t) {
                    let i = t;
                    for (let t = this._start; t < this._end; ++t) {
                        i = e(i, this._indexAt(t), this._valueAt(t))
                    }
                    return i
                }
                range(e, t) {
                    const i = new h(this._plotFunctions, this._emptyValuePredicate);
                    return i._items = this._items, i._start = this._lowerbound(e, c), i._end = this._upperbound(t), i._shareRead = !0, i
                }
                plottableRange(e) {
                    const t = new h(this._plotFunctions, this._emptyValuePredicate);
                    return t._items = this._items,
                        t._start = this._upperbound(o.UNPLOTTABLE_TIME_POINT_INDEX), t._end = this._end, t._shareRead = !0, !0 === e && t._start > this._start && (t._start -= 1), t
                }
                rangeCountback(e, t) {
                    if (null === this.firstIndex()) return new h;
                    const i = new h(this._plotFunctions, this._emptyValuePredicate);
                    return i._items = this._items, i._end = this._upperbound(e), i._start = Math.max(this._start, i._end - t), i._shareRead = !0, i
                }
                rangeIterator(e, t) {
                    const i = this._lowerbound(e, c),
                        s = this._upperbound(t);
                    return this._rangeIteratorImpl(i, s)
                }
                fullRangeIterator() {
                    return this._rangeIteratorImpl(this._start, this._end)
                }
                minMaxOnRangeCached(e, t, i) {
                    if (this.isEmpty()) return null;
                    let s = null;
                    for (const n of i) {
                        s = p(s, this._minMaxOnRangeCachedImpl(e - n.offset, t - n.offset, n.name))
                    }
                    return s
                }
                minMaxOnRange(e, t, i) {
                    if (this.isEmpty()) return null;
                    let s = null;
                    for (const n of i) {
                        s = p(s, this._minMaxOnRange(e - n.offset, t - n.offset, n.name))
                    }
                    return s
                }
                merge(e) {
                    return this._shareRead ? (l.logDebug("merge: readonly collection modification attempt"), null) : 0 === e.length ? null : this.isEmpty() || e[e.length - 1].index < this._items[0].index ? this._prepend(e) : e[0].index > this._items[this._items.length - 1].index ? this._append(e) : 1 === e.length && e[0].index === this._items[this._items.length - 1].index ? (this._updateLast(e[0]), e[0]) : this._merge(e)
                }
                addTail(e, t = !1) {
                    if (0 === e.length) return;
                    let i = 0;
                    t && this._end - this._start > 0 && (i = 1, this._items[this._end - this._start - 1].value = e[0].value);
                    for (let t = i; t < e.length; ++t) {
                        const i = e[t],
                            s = this.lastIndex();
                        if (null === s) {
                            l.logError("Can't add tail to the empty plotlist");
                            break
                        }
                        this.add(s + 1, i.value)
                    }
                    this._invalidateSearchCaches()
                }
                move(e) {
                    if (this._shareRead) return void l.logDebug("move: readonly collection modification attempt");
                    if (0 === e.length) return;
                    const t = this._items.slice();
                    for (const i of e) {
                        const e = this._bsearch(i.old, c);
                        if (null !== e && void 0 !== t[e])
                            if (i.new === o.INVALID_TIME_POINT_INDEX) t[e] = void 0;
                            else {
                                t[e] = {
                                    index: i.new,
                                    value: t[e].value
                                };
                                const s = this._bsearch(i.new, c);
                                if (null !== s) {
                                    const e = t[s];
                                    void 0 !== e && e.index === i.new && (t[s] = void 0)
                                }
                            }
                    }
                    this._items = t.filter(e => void 0 !== e).sort((e, t) => e.index - t.index), this._invalidateSearchCaches(), this._minMaxCache.clear(), this._start = 0, this._end = this._items.length
                }
                remove(e) {
                    if (this._shareRead) return l.logDebug("remove: readonly collection modification attempt"), null;
                    const t = this._nonCachedSearch(e, a.PlotRowSearchMode.NearestRight, c);
                    if (null === t) return null;
                    const i = this._items.splice(t);
                    return this._end = this._items.length, this._minMaxCache.clear(), this._invalidateSearchCaches(), i.length > 0 ? i[0] : null
                }
                state() {
                    const e = this._items.slice(this._start, this._end);
                    return {
                        start: 0,
                        end: e.length,
                        data: e
                    }
                }
                restoreState(e) {
                    e ? (this._start = e.start, this._end = e.end, this._shareRead = !1, this._items = e.data, this._minMaxCache.clear(), this._invalidateSearchCaches()) : this.clear()
                }
                _indexAt(e) {
                    return this._items[e].index
                }
                _valueAt(e) {
                    return this._items[e].value
                }
                _length() {
                    return this._items.length
                }
                _searchImpl(e, t, i, s, n, r) {
                    const o = void 0 !== r ? i : s,
                        a = void 0 !== r ? 1e4 * (t + 1) + r : t;
                    let l = o.get(e);
                    if (void 0 !== l) {
                        const e = l.get(a);
                        if (void 0 !== e) return e
                    }
                    const u = this._nonCachedSearch(e, t, n, r);
                    if (null === u) return null;
                    const c = {
                        index: this._indexAt(u),
                        value: this._valueAt(u)
                    };
                    return void 0 === l && (l = new Map, o.set(e, l)), l.set(a, c), c
                }
                _nonCachedSearch(e, t, i, s) {
                    const n = this._lowerbound(e, i),
                        r = n === this._end || e !== i(this._items[n]);
                    if (r && t !== a.PlotRowSearchMode.Exact) switch (t) {
                        case a.PlotRowSearchMode.NearestLeft:
                            return this._searchNearestLeft(n, s);
                        case a.PlotRowSearchMode.NearestRight:
                            return this._searchNearestRight(n, s);
                        default:
                            throw new TypeError("Unknown search mode")
                    }
                    if (void 0 === s || r || t === a.PlotRowSearchMode.Exact) return r ? null : n;
                    switch (t) {
                        case a.PlotRowSearchMode.NearestLeft:
                            return this._nonEmptyNearestLeft(n, s);
                        case a.PlotRowSearchMode.NearestRight:
                            return this._nonEmptyNearestRight(n, s);
                        default:
                            throw new TypeError("Unknown search mode")
                    }
                }
                _nonEmptyNearestRight(e, t) {
                    const i = (0, s.ensure)(this._emptyValuePredicate),
                        n = (0, s.ensure)(t);
                    for (; e < this._end && i(this._valueAt(e), n);) e += 1;
                    return e === this._end ? null : e
                }
                _nonEmptyNearestLeft(e, t) {
                    const i = (0, s.ensureNotNull)(this._emptyValuePredicate),
                        n = (0, s.ensure)(t);
                    for (; e >= this._start && i(this._valueAt(e), n);) e -= 1;
                    return e < this._start ? null : e
                }
                _searchNearestLeft(e, t) {
                    if (e === this._start) return null;
                    const i = e - 1,
                        s = i !== this._end ? i : null;
                    return void 0 !== t && null !== s ? this._nonEmptyNearestLeft(s, t) : s
                }
                _searchNearestRight(e, t) {
                    const i = e,
                        s = i !== this._end ? i : null;
                    return void 0 !== t && null !== s ? this._nonEmptyNearestRight(s, t) : s
                }
                _bsearch(e, t) {
                    const i = this._lowerbound(e, t);
                    return i !== this._end && e === t(this._items[i]) ? i : null
                }
                _lowerbound(e, t) {
                    return (0, r.lowerbound)(this._items, e, (e, i) => t(e) < i, this._start, this._end)
                }
                _upperbound(e) {
                    return (0, r.upperbound)(this._items, e, (e, t) => t.index > e, this._start, this._end)
                }
                _plotMinMax(e, t, i) {
                    let s = null;
                    const n = this._plotFunctions.get(i);
                    if (void 0 === n) throw new Error(`Plot "${i}" is not registered`);
                    for (let i = e; i < t; i++) {
                        const e = n(this._items[i].value);
                        null == e || Number.isNaN(e) || (null === s ? s = {
                            min: e,
                            max: e
                        } : (e < s.min && (s.min = e), e > s.max && (s.max = e)))
                    }
                    return s
                }
                _invalidateCacheForRow(e) {
                    const t = Math.floor(e.index / u);
                    this._minMaxCache.forEach(e => e.delete(t))
                }
                _prepend(e) {
                    return (0, s.assert)(!this._shareRead, "collection should not be readonly"), (0, s.assert)(0 !== e.length, "plotRows should not be empty"), this._invalidateSearchCaches(), this._minMaxCache.clear(), this._items = e.concat(this._items), this._start = 0, this._end = this._items.length, e[0]
                }
                _append(e) {
                    return (0, s.assert)(!this._shareRead, "collection should not be readonly"), (0, s.assert)(0 !== e.length, "plotRows should not be empty"), this._invalidateSearchCaches(), this._minMaxCache.clear(), this._items = this._items.concat(e), this._start = 0, this._end = this._items.length, e[0]
                }
                _updateLast(e) {
                    (0, s.assert)(!this.isEmpty(), "plot list should not be empty");
                    const t = this._items[this._end - 1];
                    (0, s.assert)(t.index === e.index, "last row index should match new row index"), this._invalidateCacheForRow(e), this._invalidateSearchCaches(), this._items[this._end - 1] = e
                }
                _merge(e) {
                    return (0, s.assert)(0 !== e.length, "plot rows should not be empty"), this._invalidateSearchCaches(), this._minMaxCache.clear(), this._items = function(e, t) {
                        const i = function(e, t) {
                                const i = e.length,
                                    s = t.length;
                                let n = i + s,
                                    r = 0,
                                    o = 0;
                                for (; r < i && o < s;) e[r].index < t[o].index ? r++ : e[r].index > t[o].index ? o++ : (r++, o++, n--);
                                return n
                            }(e, t),
                            s = new Array(i);
                        let n = 0,
                            r = 0;
                        const o = e.length,
                            a = t.length;
                        let l = 0;
                        for (; n < o && r < a;) e[n].index < t[r].index ? (s[l] = e[n], n++) : e[n].index > t[r].index ? (s[l] = t[r], r++) : (s[l] = t[r], n++, r++), l++;
                        for (; n < o;) s[l] = e[n], n++, l++;
                        for (; r < a;) s[l] = t[r], r++, l++;
                        return s
                    }(this._items, e), this._start = 0, this._end = this._items.length, e[0]
                }
                _minMaxOnRangeCachedImpl(e, t, i) {
                    if (this.isEmpty()) return null;
                    let n = null;
                    const r = (0, s.ensureNotNull)(this.firstIndex()),
                        o = (0, s.ensureNotNull)(this.lastIndex()),
                        a = Math.max(e, r),
                        l = Math.min(t, o),
                        c = Math.ceil(a / u) * u,
                        d = Math.max(c, Math.floor(l / u) * u);
                    n = p(n, this._minMaxOnRange(a, Math.min(c, t, l), i));
                    let h = this._minMaxCache.get(i);
                    void 0 === h && (h = new Map, this._minMaxCache.set(i, h));
                    for (let e = Math.max(c + 1, a); e < d; e += u) {
                        const t = Math.floor(e / u);
                        let s = h.get(t);
                        if (void 0 === s) {
                            const e = t * u,
                                n = (t + 1) * u - 1;
                            s = this._minMaxOnRange(e, n, i), h.set(t, s)
                        }
                        n = p(n, s)
                    }
                    n = p(n, this._minMaxOnRange(d, l, i));
                    return n
                }
                _minMaxOnRange(e, t, i) {
                    return this._plotMinMax(this._lowerbound(e, c), this._upperbound(t), i)
                }
                _rangeIteratorImpl(e, t) {
                    let i = e - 1;
                    return {
                        [Symbol.iterator]() {
                            return this
                        },
                        next: () => (i += 1, i >= t ? {
                            done: !0,
                            value: void 0
                        } : {
                            done: !1,
                            value: this._items[i]
                        })
                    }
                }
                _invalidateSearchCaches() {
                    this._rowSearchCacheByIndex.clear(), this._rowSearchCacheByIndexWithoutEmptyValues.clear(), this._rowSearchCacheByTime.clear(), this._rowSearchCacheByTimeWithoutEmptyValues.clear()
                }
                constructor(e = null, t = null) {
                    this._items = [], this._start = 0, this._end = 0, this._shareRead = !1, this._minMaxCache = new Map, this._rowSearchCacheByIndex = new Map, this._rowSearchCacheByIndexWithoutEmptyValues = new Map, this._rowSearchCacheByTime = new Map, this._rowSearchCacheByTimeWithoutEmptyValues = new Map, this._plotFunctions = e || new Map, this._emptyValuePredicate = t
                }
            }

            function p(e, t) {
                if (null === e) return t;
                if (null === t) return e;
                return {
                    min: Math.min(e.min, t.min),
                    max: Math.max(e.max, t.max)
                }
            }
        },
        54842(e, t, i) {
            "use strict";
            i.d(t, {
                formatDirectionalResolution: () => g,
                getMaxResolutionValue: () => d,
                getTranslatedResolution: () => _,
                getTranslatedResolutionModel: () => y,
                isResolutionMultiplierValid: () => h,
                mergeResolutions: () => m,
                sortResolutions: () => p
            });
            var s = i(352837),
                n = i(93738),
                r = i(965735),
                o = i(613923),
                a = i(274007),
                l = i(482322);

            function u(e, t) {
                if (!t) return {
                    [o.ResolutionKind.Invalid]: "",
                    [o.ResolutionKind.Ticks]: n.t(null, {
                        context: "interval_short"
                    }, i(218036)),
                    [o.ResolutionKind.Seconds]: n.t(null, {
                        context: "interval_short"
                    }, i(390809)),
                    [o.ResolutionKind.Minutes]: n.t(null, {
                        context: "interval_short"
                    }, i(6184)),
                    [o.SpecialResolutionKind.Hours]: n.t(null, {
                        context: "interval_short"
                    }, i(24073)),
                    [o.ResolutionKind.Days]: n.t(null, {
                        context: "interval_short"
                    }, i(191432)),
                    [o.ResolutionKind.Weeks]: n.t(null, {
                        context: "interval_short"
                    }, i(323570)),
                    [o.ResolutionKind.Months]: n.t(null, {
                        context: "interval_short"
                    }, i(88910)),
                    [o.ResolutionKind.Range]: n.t(null, {
                        context: "interval_short"
                    }, i(281107))
                }[e];
                switch (e) {
                    case o.ResolutionKind.Ticks:
                        return n.t(null, {
                            plural: "ticks",
                            count: t
                        }, i(506447));
                    case o.ResolutionKind.Days:
                        return n.t(null, {
                            plural: "days",
                            count: t
                        }, i(743002));
                    case o.ResolutionKind.Weeks:
                        return n.t(null, {
                            plural: "weeks",
                            count: t
                        }, i(388105));
                    case o.ResolutionKind.Months:
                        return n.t(null, {
                            plural: "months",
                            count: t
                        }, i(323485));
                    case o.ResolutionKind.Seconds:
                        return n.t(null, {
                            plural: "seconds",
                            count: t
                        }, i(665530));
                    case o.ResolutionKind.Minutes:
                        return n.t(null, {
                            plural: "minutes",
                            count: t
                        }, i(113642));
                    case o.SpecialResolutionKind.Hours:
                        return n.t(null, {
                            plural: "hours",
                            count: t
                        }, i(419114));
                    case o.ResolutionKind.Range:
                        return n.t(null, {
                            plural: "ranges",
                            count: t
                        }, i(61649));
                    default:
                        return e
                }
            }

            function c(e, t) {
                if (e === o.ResolutionKind.Seconds) return t.maxSecondsMultiplier;
                const i = l.maxResolutionValues[e];
                return Number.isNaN(i) ? 1 : i
            }

            function d(e, t) {
                return c(o.Interval.parseExt(e).guiResolutionKind, t)
            }

            function h(e, t) {
                const {
                    interval: i,
                    guiResolutionKind: s
                } = o.Interval.parseExt(e);
                if (!i.isValid()) return !1;
                const n = i.multiplier();
                if (s === o.ResolutionKind.Seconds && null !== t.validSecondMultipliers) return t.validSecondMultipliers.includes(n);
                if (t.ticksEnabled && s === o.ResolutionKind.Ticks) return t.validTickMultipliers ? .includes(n) ? ? !0;
                return (s === o.SpecialResolutionKind.Hours ? n / 60 : n) <= c(s, t)
            }

            function p(e) {
                return e.sort(l.compareResolutions)
            }

            function m(e, ...t) {
                let i = [].concat(...t);
                return i = (0, s.default)(i.filter(t => h(t, e)).map(a.normalizeIntervalString)), p(i)
            }

            function y(e, t) {
                const i = o.Interval.parse(e);
                let s = i.multiplier(),
                    n = i.kind();
                if (!i.isValid()) {
                    if (t) return null;
                    throw new TypeError(`Can't translate invalid interval: ${e}`)
                }
                return i.isMinuteHours() && (s = Math.floor(s / 60), n = o.SpecialResolutionKind.Hours), {
                    multiplier: s.toString(),
                    shortKind: u(n),
                    hint: `${s} ${u(n,s)}`,
                    mayOmitMultiplier: i.isDWM() && 1 === s,
                    mayOmitShortKind: i.isMinutes() && !i.isMinuteHours()
                }
            }

            function _(e) {
                const {
                    multiplier: t,
                    shortKind: i
                } = y(e);
                return `${t}${i}`
            }

            function g(e) {
                return (0, r.isRtl)() ? " " + (0, r.forceRTLStr)(" ," + e) : ", " + e
            }
        },
        482322(e, t, i) {
            "use strict";
            i.d(t, {
                compareResolutions: () => a,
                getApplicableDefaultResolution: () => l,
                getApplicableIntervalForFrequency: () => u,
                maxResolutionValues: () => n
            });
            var s = i(613923);
            const n = {
                    [s.ResolutionKind.Ticks]: 1,
                    [s.ResolutionKind.Seconds]: 60,
                    [s.ResolutionKind.Minutes]: 1440,
                    [s.SpecialResolutionKind.Hours]: 24,
                    [s.ResolutionKind.Days]: 365,
                    [s.ResolutionKind.Weeks]: 52,
                    [s.ResolutionKind.Months]: 12,
                    [s.ResolutionKind.Range]: 1e6,
                    [s.ResolutionKind.Invalid]: NaN
                },
                r = {
                    [s.ResolutionKind.Ticks]: 0,
                    [s.ResolutionKind.Seconds]: 1,
                    [s.ResolutionKind.Minutes]: 2,
                    [s.SpecialResolutionKind.Hours]: 3,
                    [s.ResolutionKind.Days]: 4,
                    [s.ResolutionKind.Weeks]: 5,
                    [s.ResolutionKind.Months]: 6,
                    [s.ResolutionKind.Range]: 7,
                    [s.ResolutionKind.Invalid]: 8
                };

            function o(e) {
                const t = s.Interval.parse(e),
                    i = t.multiplier() || 1;
                return t.isMinuteHours() ? [s.SpecialResolutionKind.Hours, i / 60] : [t.kind(), i]
            }

            function a(e, t) {
                if (e === t) return 0;
                const [i, s] = o(e), [n, a] = o(t);
                return i !== n ? r[i] - r[n] : s - a
            }

            function l(e, t) {
                return e.find(e => a(e, t) >= 0) ? ? e[e.length - 1]
            }

            function u(e, t) {
                return a(t, e) >= 0 ? t : e
            }
        },
        665217(e, t, i) {
            "use strict";
            i.d(t, {
                extractPineId: () => n,
                isCandleStickId: () => u,
                isCustomPineId: () => o,
                isDraftPineVersion: () => d,
                isEdgrPineId: () => c,
                isPineIdString: () => r,
                isPublishedPineId: () => a,
                isStandardPineId: () => l
            });
            var s = i(421977);

            function n(e) {
                const t = e.indexOf("$"),
                    i = e.indexOf("@");
                return t < 0 && i >= 0 ? null : e.substring(Math.max(t + 1, 0), i >= 0 ? i : e.length)
            }

            function r(e) {
                return e === n(e)
            }

            function o(e) {
                return e.startsWith("USER;")
            }

            function a(e) {
                return e.startsWith("PUB;")
            }

            function l(e) {
                return e.startsWith("STD;")
            }

            function u(e) {
                return e.includes("Candlestick%1Pattern%1")
            }

            function c(e) {
                return e.startsWith("EDGR_")
            }

            function d(e) {
                return 0 === s.Version.parse(e).major()
            }
        },
        110464(e, t, i) {
            "use strict";
            i.d(t, {
                ChartColorDependentStudyInputNames: () => _,
                InputDisplayFlags: () => l,
                RangeDependentStudyInputNames: () => m,
                StudyInputType: () => n,
                StudyStrategyCommissionTypeInputValue: () => h,
                StudyStrategyInputInternalID: () => c,
                StudyStrategyQtyTypeInputValue: () => d,
                areStudyInputsEqual: () => p,
                editableStudyInputs: () => S,
                getInputValue: () => a,
                isExtendedInput: () => r,
                isExtendedInputSource: () => o,
                isStrategyInput: () => w,
                isStudyInputDependsOnChart: () => v,
                isStudyInputDependsOnChartColors: () => b,
                isStudyInputOptionsInfo: () => u,
                isTimeOrPriceNotHiddenInput: () => f,
                rangeDependentStudyInputNamesList: () => y,
                rangeDependentStudyInputsToTimeRange: () => g,
                userEditableInputFilter: () => P
            });
            var s = i(880115),
                n = function(e) {
                    return e.Integer = "integer", e.Float = "float", e.Price = "price", e.Bool = "bool", e.Text = "text", e.Symbol = "symbol", e.Session = "session", e.Source = "source", e.Resolution = "resolution", e.Time = "time", e.BarTime = "bar_time", e.Color = "color", e.Textarea = "text_area", e
                }({});

            function r(e) {
                return (0, s.default)(e)
            }

            function o(e) {
                return "source" === e.t
            }

            function a(e) {
                return r(e) ? e.v : e
            }
            var l = function(e) {
                return e[e.None = 0] = "None", e[e.DataWindow = 2] = "DataWindow", e[e.StatusLine = 8] = "StatusLine", e[e.All = 15] = "All", e
            }({});

            function u(e) {
                return ["text", "integer", "float", "price", "session", "resolution"].includes(e.type) && e.hasOwnProperty("options")
            }
            var c = function(e) {
                    return e.InitialCapital = "initial_capital", e.Currency = "currency", e.DefaultQTYValue = "default_qty_value", e.DefaultQTYType = "default_qty_type", e.Pyramiding = "pyramiding", e.ComissionValue = "commission_value", e.ComissionType = "commission_type", e.BacktestFillLimitsAssumtion = "backtest_fill_limits_assumption", e.Slippage = "slippage", e.CalcOnOrderFills = "calc_on_order_fills", e.CalcOnEveryTick = "calc_on_every_tick", e.CalcOnHistoryBar = "calc_on_every_history_tick", e.MarginLong = "margin_long", e.MarginShort = "margin_short", e.BarDetalization = "use_bar_magnifier", e.ProcessOrdersOnClose = "process_orders_on_close", e.FillOrdersOnStandardOHLC = "fill_orders_on_standard_ohlc", e
                }({}),
                d = function(e) {
                    return e.Fixed = "fixed", e.CashPerOrder = "cash_per_order", e.PercentOfEquity = "percent_of_equity", e
                }({}),
                h = function(e) {
                    return e.Percent = "percent", e.CashPerContract = "cash_per_contract", e.CashPerOrder = "cash_per_order", e
                }({});

            function p(e, t, i) {
                for (const s of e)
                    if (t[s.id] !== i[s.id]) return !1;
                return !0
            }
            var m = function(e) {
                return e.FirstBar = "first_visible_bar_time", e.LastBar = "last_visible_bar_time", e.Realtime = "subscribeRealtime", e
            }({});
            const y = Object.values(m);
            var _ = function(e) {
                return e.FgColor = "__chart_fgcolor", e.BgColor = "__chart_bgcolor", e
            }({});

            function g(e) {
                return {
                    from: Math.round(e.first_visible_bar_time / 1e3),
                    to: Math.round(e.last_visible_bar_time / 1e3)
                }
            }

            function f(e) {
                return ("time" === e.type || "price" === e.type) && !0 !== e.isHidden
            }

            function S(e) {
                const t = e.filter(f);
                if (0 === t.length) return [];
                const i = new Map,
                    s = [];
                t.forEach(e => {
                    const {
                        group: t,
                        inline: n
                    } = e;
                    if (void 0 === n) return void s.push(e);
                    const r = n + (t || "");
                    if (i.has(r)) i.get(r) ? .push(e);
                    else {
                        const t = [e];
                        i.set(r, t), s.push(t)
                    }
                });
                const n = [];
                for (let e = 0; e < s.length; e++) {
                    const t = s[e];
                    Array.isArray(t) ? 2 === t.length && t[0].type !== t[1].type ? n.push(t) : n.push(...t) : n.push(t)
                }
                return n
            }

            function b(e) {
                return Object.values(_).map(e => e).includes(e.id)
            }

            function v(e) {
                return !!b(e) || y.includes(e.id)
            }

            function w(e) {
                return "strategy_props" === e.groupId
            }

            function P(e) {
                return !e.groupId && !e.isHidden && "first_visible_bar_time" !== e.id && "last_visible_bar_time" !== e.id
            }
        },
        522257(e, t, i) {
            "use strict";
            i.d(t, {
                InternalStudyPlotType: () => r,
                LineStudyPlotStyle: () => s,
                OhlcStudyPlotStyle: () => A,
                StudyPlotDisplayTarget: () => o,
                StudyPlotType: () => n,
                doesLinePlotStyleSupportFillBreaks: () => O,
                doesLinePlotStyleSupportLineStyle: () => V,
                isAlertConditionPlot: () => x,
                isArrowsPlot: () => c,
                isBarColorerPlot: () => b,
                isBgColorerPlot: () => v,
                isCandleBorderColorerPlot: () => C,
                isCandleWickColorerPlot: () => T,
                isCharsPlot: () => u,
                isColorerPlot: () => S,
                isDataOffsetPlot: () => h,
                isDataPlot: () => d,
                isDownColorerPlot: () => I,
                isLinePlot: () => a,
                isNonVisualPlot: () => F,
                isOhlcClosePlot: () => _,
                isOhlcColorerPlot: () => P,
                isOhlcHighPlot: () => m,
                isOhlcLowPlot: () => y,
                isOhlcOpenPlot: () => p,
                isOhlcPlot: () => g,
                isOhlcPlotStyleBars: () => D,
                isOhlcPlotStyleCandles: () => M,
                isPaletteColorerPlot: () => f,
                isPlotSupportDisplay: () => R,
                isPlotTitleDefined: () => E,
                isPlotWithTechnicalValues: () => k,
                isShapesPlot: () => l,
                isTextColorerPlot: () => w,
                isUpColorerPlot: () => L
            });
            var s = function(e) {
                    return e[e.Line = 0] = "Line", e[e.Histogram = 1] = "Histogram", e[e.Cross = 3] = "Cross", e[e.Area = 4] = "Area", e[e.Columns = 5] = "Columns", e[e.Circles = 6] = "Circles", e[e.LineWithBreaks = 7] = "LineWithBreaks", e[e.AreaWithBreaks = 8] = "AreaWithBreaks", e[e.StepLine = 9] = "StepLine", e[e.StepLineWithDiamonds = 10] = "StepLineWithDiamonds", e[e.StepLineWithBreaks = 11] = "StepLineWithBreaks", e
                }({}),
                n = function(e) {
                    return e.Line = "line", e.Colorer = "colorer", e.BarColorer = "bar_colorer", e.BgColorer = "bg_colorer", e.TextColorer = "text_colorer", e.OhlcColorer = "ohlc_colorer", e.CandleWickColorer = "wick_colorer", e.CandleBorderColorer = "border_colorer", e.UpColorer = "up_colorer", e.DownColorer = "down_colorer", e.Shapes = "shapes", e.Chars = "chars", e.Arrows = "arrows", e.Data = "data", e.DataOffset = "dataoffset", e.OhlcOpen = "ohlc_open", e.OhlcHigh = "ohlc_high", e.OhlcLow = "ohlc_low", e.OhlcClose = "ohlc_close", e
                }({}),
                r = function(e) {
                    return e.AlertCondition = "alertcondition", e
                }({}),
                o = function(e) {
                    return e[e.None = 0] = "None", e[e.Pane = 1] = "Pane", e[e.DataWindow = 2] = "DataWindow", e[e.PriceScale = 4] = "PriceScale", e[e.StatusLine = 8] = "StatusLine", e[e.PineScreener = 16] = "PineScreener", e[e.All = 4294967295] = "All", e
                }({});

            function a(e) {
                return "line" === e.type
            }

            function l(e) {
                return "shapes" === e.type
            }

            function u(e) {
                return "chars" === e.type
            }

            function c(e) {
                return "arrows" === e.type
            }

            function d(e) {
                return "data" === e.type
            }

            function h(e) {
                return "dataoffset" === e.type
            }

            function p(e) {
                return "ohlc_open" === e.type
            }

            function m(e) {
                return "ohlc_high" === e.type
            }

            function y(e) {
                return "ohlc_low" === e.type
            }

            function _(e) {
                return "ohlc_close" === e.type
            }

            function g(e) {
                return p(e) || m(e) || y(e) || _(e)
            }

            function f(e) {
                return "colorer" === e.type && "palette" in e
            }

            function S(e) {
                return "colorer" === e.type
            }

            function b(e) {
                return "bar_colorer" === e.type
            }

            function v(e) {
                return "bg_colorer" === e.type
            }

            function w(e) {
                return "text_colorer" === e.type
            }

            function P(e) {
                return "ohlc_colorer" === e.type
            }

            function T(e) {
                return "wick_colorer" === e.type
            }

            function C(e) {
                return "border_colorer" === e.type
            }

            function L(e) {
                return "up_colorer" === e.type
            }

            function I(e) {
                return "down_colorer" === e.type
            }

            function x(e) {
                return "alertcondition" === e.type
            }

            function R(e) {
                return a(e) || l(e) || u(e) || c(e)
            }

            function E(e) {
                return "Plot" !== e
            }
            var A = function(e) {
                return e.OhlcBars = "ohlc_bars", e.OhlcCandles = "ohlc_candles", e
            }({});

            function D(e) {
                return "ohlc_bars" === e.plottype
            }

            function M(e) {
                return "ohlc_candles" === e.plottype
            }

            function k(e) {
                return S(e) || b(e) || v(e) || d(e) || h(e) || P(e) || x(e) || L(e) || I(e) || C(e) || T(e) || w(e)
            }

            function F(e) {
                return S(e) || w(e) || b(e) || d(e) || h(e) || P(e) || T(e) || C(e) || L(e) || I(e) || x(e)
            }

            function V(e) {
                return [0, 7, 9, 11, 10, 4, 8].includes(e)
            }

            function O(e) {
                return [0, 4, 9, 10].includes(e)
            }
        },
        77564(e, t, i) {
            "use strict";

            function s(e) {
                if (void 0 === e) return null;
                const t = e.match(/(delayed_streaming)_(\d+)/);
                return null === t ? null : {
                    mode: t[1],
                    interval: parseInt(t[2])
                }
            }

            function n(e) {
                const t = s(e.update_mode);
                return null === t || (e.update_mode = t.mode, e.update_mode_seconds = t.interval), e
            }
            i.d(t, {
                normalizeUpdateMode: () => n,
                parseUpdateMode: () => s
            })
        },
        761225(e, t, i) {
            "use strict";
            i.d(t, {
                actualSymbol: () => P,
                displayedSymbolName: () => w,
                getSourceForEconomySymbol: () => v,
                getSymbolDelaySeconds: () => F,
                getSymbolDisplayExchange: () => M,
                getSymbolTradedExchange: () => D,
                hasVolume: () => A,
                isCloseBasedSymbol: () => x,
                isConvertedToOtherMetric: () => h,
                isConvertedToOtherUnit: () => d,
                isFutureContinuousSymbolWithBackajustment: () => k,
                isFuturesContractSymbol: () => O,
                isMeasureUnitSymbol: () => R,
                isMetricActive: () => p,
                isRegularSessionId: () => I,
                isSpreadSymbolWithManyLegs: () => V,
                isStock23hSessionId: () => L,
                isStock24hSessionId: () => C,
                measureUnitId: () => E,
                proSymbol: () => T,
                symbolBaseCurrency: () => r,
                symbolCurrencyConvertible: () => n,
                symbolHasEconomicEvents: () => S,
                symbolHasElectronicSession: () => g,
                symbolHasNightMarket: () => _,
                symbolHasPreOrPostMarket: () => y,
                symbolHasSeveralSessions: () => f,
                symbolMetric: () => u,
                symbolOriginalMetric: () => c,
                symbolOriginalUnit: () => l,
                symbolToSaveInState: () => b,
                symbolUnit: () => a,
                symbolUnitConvertibleGroupsIfExist: () => m
            });
            var s = i(608996);

            function n(e) {
                return null !== e && !(0, s.isSpread)(e.type)
            }

            function r(e) {
                return e.base_currency_id || null
            }

            function o(e, t) {
                return t && null !== e && !(0, s.isSpread)(e.type)
            }

            function a(e, t) {
                if (null === e || !t) return null;
                const i = e.unit_id;
                return void 0 === i || "" === i ? null : i
            }

            function l(e, t) {
                return t ? e.original_unit_id || a(e, t) : null
            }

            function u(e, t) {
                return t && e.metrics ? .current || null
            }

            function c(e, t) {
                return t ? e.metrics ? .default || u(e, t) : null
            }

            function d(e, t) {
                return !(null === e || !o(e, t)) && (void 0 !== e.original_unit_id && e.original_unit_id !== e.unit_id)
            }

            function h(e, t) {
                return !(null === e || !t) && (void 0 !== e ? .metrics ? .default && e ? .metrics ? .default !== e ? .metrics ? .current)
            }

            function p(e) {
                return Boolean(e ? .metrics ? .current && "price" !== e.metrics.current)
            }

            function m(e, t) {
                return null !== e && o(e, t) ? e.unit_conversion_types || null : []
            }

            function y(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.some(e => "premarket" === e.id || "postmarket" === e.id)
            }

            function _(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.some(e => "24h" === e.id)
            }

            function g(e) {
                return null !== e && void 0 !== e.subsessions && (e.subsessions.some(e => "regular" === e.id) && e.subsessions.some(e => "us_regular" === e.id))
            }

            function f(e) {
                return null !== e && void 0 !== e.subsessions && e.subsessions.filter(e => !e.private).length > 1
            }

            function S(e) {
                return null !== e && ((0, s.isForexSymbol)(e.type) || (0, s.isCFDSymbol)(e.type, e.typespecs) || (0, s.hasCryptoTypespec)(e.typespecs || []))
            }

            function b(e, t) {
                return e ? e.ticker ? ? e.pro_name ? ? t : t
            }

            function v(e, t) {
                return (0, s.isEconomicSymbol)(e.type) ? e.source2 ? .description ? ? null : null
            }

            function w(e) {
                let t = e && (function(e) {
                    return (0, s.isFutures)(e.type) && e.front_contract || null
                }(e) || e.name) || "";
                return t.length > 40 && (t = t.substring(0, 37) + "..."), t.trim()
            }

            function P(e, t) {
                return null !== e ? e.full_name : t
            }

            function T(e, t) {
                return e ? .pro_name ? ? t
            }

            function C(e) {
                return "24h" === e
            }

            function L(e) {
                return "23h" === e
            }

            function I(e, t, i) {
                return i ? ["stock", "fund", "index", "dr"].includes(t.type) && "regular" === e || (0, s.isFutures)(t.type) && "us_regular" === e : "regular" === e
            }

            function x(e) {
                return "c" === e ? .visible_plots_set
            }

            function R(e) {
                return null !== e && ("unit" === e.measure && null !== E(e))
            }

            function E(e) {
                return e ? .value_unit_id ? ? null
            }

            function A(e) {
                return "ohlcv" === e.visible_plots_set
            }

            function D(e) {
                return e.exchange
            }

            function M(e, t) {
                const i = v(e);
                return null !== i ? i : t && !(0, s.isForexSymbol)(e.type) ? e.exchange_listed_name ? ? e.exchange : e.exchange
            }

            function k(e) {
                return null !== e && (0, s.isFutures)(e.type) && Boolean(e.has_backadjustment && e.typespecs ? .includes("continuous"))
            }

            function F(e) {
                return Math.max(0, e ? .delay ? ? 0)
            }

            function V(e) {
                return (0, s.isSpread)(e ? .type) && (e ? .legs ? ? []).length > 1
            }

            function O(e) {
                return null !== e && (0, s.isFutures)(e.type) && !Boolean(e.typespecs ? .includes("continuous"))
            }
        },
        471214(e, t, i) {
            "use strict";
            i.d(t, {
                compareSubsessionsForMenu: () => m,
                translateSessionDescription: () => u,
                translateSessionExtendedDescription: () => h,
                translateSessionShortDescription: () => d
            });
            var s = i(93738),
                n = i(167586);
            const r = s.t(null, {
                    context: "sessions"
                }, i(496703)),
                o = s.t(null, {
                    context: "sessions"
                }, i(23067)),
                a = new Map([
                    ["premarket", s.t(null, {
                        context: "sessions"
                    }, i(572014))],
                    ["postmarket", s.t(null, {
                        context: "sessions"
                    }, i(671294))],
                    ["regular trading hours", s.t(null, {
                        context: "sessions"
                    }, i(845067))],
                    ["extended trading hours", s.t(null, {
                        context: "sessions"
                    }, i(422252))],
                    ["electronic trading hours", s.t(null, {
                        context: "sessions"
                    }, i(427985))],
                    ["24h", r],
                    ["24 hours", r],
                    ["23h", o],
                    ["23 hours", o],
                    ["night", s.t(null, {
                        context: "sessions"
                    }, i(279379))]
                ]),
                l = new Map([
                    ["regular trading hours", s.t(null, {
                        context: "sessions"
                    }, i(439881))],
                    ["extended trading hours", s.t(null, {
                        context: "sessions"
                    }, i(198289))]
                ]);

            function u(e, t) {
                const i = e.toLowerCase();
                if ("stock" === t) {
                    const e = l.get(i);
                    if (void 0 !== e) return e
                }
                return a.get(i) ? ? e
            }
            const c = new Map([
                ["premarket", s.t(null, {
                    context: "sessions"
                }, i(867555))],
                ["postmarket", s.t(null, {
                    context: "sessions"
                }, i(900516))],
                ["regular trading hours", s.t(null, {
                    context: "sessions"
                }, i(925526))],
                ["extended trading hours", s.t(null, {
                    context: "sessions"
                }, i(689965))],
                ["electronic trading hours", s.t(null, {
                    context: "sessions"
                }, i(689965))],
                ["24h", s.t(null, {
                    context: "sessions"
                }, i(874200))],
                ["24 hours", s.t(null, {
                    context: "sessions"
                }, i(874200))],
                ["23h", s.t(null, {
                    context: "sessions"
                }, i(747036))],
                ["23 hours", s.t(null, {
                    context: "sessions"
                }, i(747036))]
            ]);

            function d(e) {
                return c.get(e.toLowerCase()) ? ? e
            }

            function h(e, t) {
                return u(e, t)
            }
            const p = [n.SubsessionId.Regular, n.SubsessionId.Extended, n.SubsessionId.TwentyThreeHour, n.SubsessionId.TwentyFourHour, n.SubsessionId.PreMarket, n.SubsessionId.PostMarket];

            function m(e, t) {
                const i = p.indexOf(e.id),
                    s = p.indexOf(t.id);
                return (-1 === i ? Number.MAX_SAFE_INTEGER : i) - (-1 === s ? Number.MAX_SAFE_INTEGER : s)
            }
        },
        608996(e, t, i) {
            "use strict";
            i.d(t, {
                hasCryptoTypespec: () => a,
                isBond: () => d,
                isCFDSymbol: () => s,
                isCorporateBond: () => h,
                isCryptoSpot: () => l,
                isCryptoSpotUsd: () => S,
                isCryptoSymbol: () => r,
                isCryptoassetSpot: () => b,
                isDex: () => y,
                isEconomicSymbol: () => p,
                isEtf: () => u,
                isForexSymbol: () => f,
                isFundEtf: () => c,
                isFutures: () => g,
                isGovernmentOnlyBond: () => v,
                isHip3Symbol: () => o,
                isOption: () => m,
                isPreIpo: () => C,
                isSpread: () => _,
                isStockSymbol: () => n,
                isStocksSymbol: () => P,
                isSymbolDelisted: () => T,
                isYield: () => w
            });

            function s(e, t) {
                return Boolean(t ? .includes("cfd")) && ["commodity", "futures", "index", "stock", "fund"].includes(e)
            }

            function n(e, t) {
                return "stock" === e && void 0 !== t && !t.includes("cfd") && !t.includes("ndf")
            }

            function r(e) {
                return void 0 !== e && e.includes("crypto")
            }

            function o(e) {
                return void 0 !== e && e.includes("hip3")
            }

            function a(e) {
                return void 0 !== e && e.includes("crypto")
            }

            function l(e, t) {
                return "spot" === e && a(t)
            }

            function u(e, t) {
                return c(e, t) || "stock" === e && t.includes("fund") && t.includes("etf") || "structured" === e && t.includes("etn")
            }

            function c(e, t) {
                return function(e, t) {
                    return "fund" === e && t.includes("mutual")
                }(e, t) || "fund" === e && t.includes("etf")
            }

            function d(e) {
                return "bond" === e
            }

            function h(e, t) {
                return "bond" === e && t.includes("corporate")
            }

            function p(e) {
                return "economic" === e
            }

            function m(e) {
                return "option" === e
            }

            function y(e) {
                return "dex" === e ? .centralization
            }

            function _(e) {
                return "spread" === e
            }

            function g(e) {
                return "futures" === e
            }

            function f(e) {
                return "forex" === e
            }

            function S(e, t, i) {
                return a(t) && "spot" === e && "USD" === i
            }

            function b(e, t) {
                return "spot" === e && t.includes("cryptoasset")
            }

            function v(e, t) {
                return Boolean("bond" === e && t.includes("government") && !t.includes("benchmark"))
            }

            function w(e) {
                return Boolean(e.typespecs ? .includes("yield"))
            }

            function P(e, t) {
                return "stock" === e && t.includes("common") || "stock" === e && t.includes("preferred") || "stock" === e && t.includes("forward") || "stock" === e && t.includes("bonus") || "stock" === e && t.includes("cfd") || "fund" === e && t.includes("unit") || "fund" === e && t.includes("trust") || "fund" === e && t.includes("reit") || "fund" === e && t.includes("etn") || "fund" === e && t.includes("closedend") || "bond" === e && t.includes("convertible") || "dr" === e || "warrant" === e || "structured" === e && !t.includes("etn")
            }

            function T(e) {
                return e ? .includes("discontinued") ? ? !1
            }

            function C(e, t = []) {
                return P(e, t) && t.includes("pre-ipo")
            }
        },
        835936(e, t, i) {
            "use strict";
            i.d(t, {
                mobiletouch: () => n,
                setClasses: () => o,
                touch: () => r
            });
            var s = i(756067);
            const n = s.mobiletouch,
                r = s.touch;

            function o() {
                document.documentElement.classList.add(s.touch ? "feature-touch" : "feature-no-touch", s.mobiletouch ? "feature-mobiletouch" : "feature-no-mobiletouch")
            }
        },
        750455(e, t, i) {
            "use strict";
            const {
                isFeaturesetEnabled: s
            } = i(762304);
            window.TradingView = window.TradingView || {};
            var n, r, o, a, l, u, c, d = (r = Object.create(null), o = Object.create(null), a = Object.create(null), l = 0, u = 0, c = "TradingView", window.addEventListener && window.addEventListener("message", function(e) {
                var t;
                try {
                    t = JSON.parse(e.data), s("charting_library_debug_mode") && console.log(`${(new Date).toISOString()} PostMessage: incoming message: ` + JSON.stringify(t))
                } catch (e) {
                    return
                }
                if (t && t.provider && t.provider === c)
                    if ("get" === t.type) {
                        if (!o[t.name]) return;
                        o[t.name].forEach(function(e) {
                            "function" == typeof e && e.call(t, t.data, function(e) {
                                var i = {
                                    id: t.id,
                                    type: "on",
                                    name: t.name,
                                    client_id: t.client_id,
                                    data: e,
                                    provider: c
                                };
                                n.postMessage(JSON.stringify(i), "*")
                            })
                        })
                    } else if ("on" === t.type) r[t.client_id] && r[t.client_id][t.id] && (r[t.client_id][t.id].call(t, t.data), delete r[t.client_id][t.id]);
                else if ("post" === t.type) {
                    if (!o[t.name]) return;
                    o[t.name].forEach(function(e) {
                        "function" == typeof e && e.call(t, t.data, function() {})
                    })
                }
            }), function(e, t) {
                r[t] = Object.create(null), a[t] = e, n = e;
                var i = "";
                return {
                    on: function(e, t, i) {
                        o[e] && i || (o[e] = []), o[e].push(t)
                    },
                    get: function(e, i, s) {
                        var n = {
                            id: l++,
                            type: "get",
                            name: e,
                            client_id: t,
                            data: i,
                            provider: c
                        };
                        r[t][n.id] = s, a[t].postMessage(JSON.stringify(n), "*")
                    },
                    post: function(e, t, s) {
                        var n = {
                            id: u++,
                            type: "post",
                            name: t,
                            client_id: i,
                            data: s,
                            provider: c
                        };
                        e && "function" == typeof e.postMessage && e.postMessage(JSON.stringify(n), "*")
                    },
                    setClientId: function(e) {
                        i = e
                    }
                }
            });
            e.exports = d
        },
        278034(e, t, i) {
            "use strict";
            var s = i(779474),
                n = Symbol.for("react.element"),
                r = Symbol.for("react.fragment"),
                o = Object.prototype.hasOwnProperty,
                a = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
                l = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function u(e, t, i) {
                var s, r = {},
                    u = null,
                    c = null;
                for (s in void 0 !== i && (u = "" + i), void 0 !== t.key && (u = "" + t.key), void 0 !== t.ref && (c = t.ref), t) o.call(t, s) && !l.hasOwnProperty(s) && (r[s] = t[s]);
                if (e && e.defaultProps)
                    for (s in t = e.defaultProps) void 0 === r[s] && (r[s] = t[s]);
                return {
                    $$typeof: n,
                    type: e,
                    key: u,
                    ref: c,
                    props: r,
                    _owner: a.current
                }
            }
            t.Fragment = r, t.jsx = u, t.jsxs = u
        },
        122749(e, t) {
            "use strict";
            var i = Symbol.for("react.element"),
                s = Symbol.for("react.portal"),
                n = Symbol.for("react.fragment"),
                r = Symbol.for("react.strict_mode"),
                o = Symbol.for("react.profiler"),
                a = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                u = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                d = Symbol.for("react.memo"),
                h = Symbol.for("react.lazy"),
                p = Symbol.iterator;
            var m = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                y = Object.assign,
                _ = {};

            function g(e, t, i) {
                this.props = e, this.context = t, this.refs = _, this.updater = i || m
            }

            function f() {}

            function S(e, t, i) {
                this.props = e, this.context = t, this.refs = _, this.updater = i || m
            }
            g.prototype.isReactComponent = {}, g.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, g.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, f.prototype = g.prototype;
            var b = S.prototype = new f;
            b.constructor = S, y(b, g.prototype), b.isPureReactComponent = !0;
            var v = Array.isArray,
                w = Object.prototype.hasOwnProperty,
                P = {
                    current: null
                },
                T = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function C(e, t, s) {
                var n, r = {},
                    o = null,
                    a = null;
                if (null != t)
                    for (n in void 0 !== t.ref && (a = t.ref), void 0 !== t.key && (o = "" + t.key), t) w.call(t, n) && !T.hasOwnProperty(n) && (r[n] = t[n]);
                var l = arguments.length - 2;
                if (1 === l) r.children = s;
                else if (1 < l) {
                    for (var u = Array(l), c = 0; c < l; c++) u[c] = arguments[c + 2];
                    r.children = u
                }
                if (e && e.defaultProps)
                    for (n in l = e.defaultProps) void 0 === r[n] && (r[n] = l[n]);
                return {
                    $$typeof: i,
                    type: e,
                    key: o,
                    ref: a,
                    props: r,
                    _owner: P.current
                }
            }

            function L(e) {
                return "object" == typeof e && null !== e && e.$$typeof === i
            }
            var I = /\/+/g;

            function x(e, t) {
                return "object" == typeof e && null !== e && null != e.key ? function(e) {
                    var t = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + e.replace(/[=:]/g, function(e) {
                        return t[e]
                    })
                }("" + e.key) : t.toString(36)
            }

            function R(e, t, n, r, o) {
                var a = typeof e;
                "undefined" !== a && "boolean" !== a || (e = null);
                var l = !1;
                if (null === e) l = !0;
                else switch (a) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case i:
                            case s:
                                l = !0
                        }
                }
                if (l) return o = o(l = e), e = "" === r ? "." + x(l, 0) : r, v(o) ? (n = "", null != e && (n = e.replace(I, "$&/") + "/"), R(o, t, n, "", function(e) {
                    return e
                })) : null != o && (L(o) && (o = function(e, t) {
                    return {
                        $$typeof: i,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(o, n + (!o.key || l && l.key === o.key ? "" : ("" + o.key).replace(I, "$&/") + "/") + e)), t.push(o)), 1;
                if (l = 0, r = "" === r ? "." : r + ":", v(e))
                    for (var u = 0; u < e.length; u++) {
                        var c = r + x(a = e[u], u);
                        l += R(a, t, n, c, o)
                    } else if (c = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = p && e[p] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof c)
                        for (e = c.call(e), u = 0; !(a = e.next()).done;) l += R(a = a.value, t, n, c = r + x(a, u++), o);
                    else if ("object" === a) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function E(e, t, i) {
                if (null == e) return e;
                var s = [],
                    n = 0;
                return R(e, s, "", "", function(e) {
                    return t.call(i, e, n++)
                }), s
            }

            function A(e) {
                if (-1 === e._status) {
                    var t = e._result;
                    (t = t()).then(function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 1, e._result = t)
                    }, function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 2, e._result = t)
                    }), -1 === e._status && (e._status = 0, e._result = t)
                }
                if (1 === e._status) return e._result.default;
                throw e._result
            }
            var D = {
                    current: null
                },
                M = {
                    transition: null
                },
                k = {
                    ReactCurrentDispatcher: D,
                    ReactCurrentBatchConfig: M,
                    ReactCurrentOwner: P
                };
            t.Children = {
                map: E,
                forEach: function(e, t, i) {
                    E(e, function() {
                        t.apply(this, arguments)
                    }, i)
                },
                count: function(e) {
                    var t = 0;
                    return E(e, function() {
                        t++
                    }), t
                },
                toArray: function(e) {
                    return E(e, function(e) {
                        return e
                    }) || []
                },
                only: function(e) {
                    if (!L(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = g, t.Fragment = n, t.Profiler = o, t.PureComponent = S, t.StrictMode = r, t.Suspense = c, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = k, t.cloneElement = function(e, t, s) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var n = y({}, e.props),
                    r = e.key,
                    o = e.ref,
                    a = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (o = t.ref, a = P.current), void 0 !== t.key && (r = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
                    for (u in t) w.call(t, u) && !T.hasOwnProperty(u) && (n[u] = void 0 === t[u] && void 0 !== l ? l[u] : t[u])
                }
                var u = arguments.length - 2;
                if (1 === u) n.children = s;
                else if (1 < u) {
                    l = Array(u);
                    for (var c = 0; c < u; c++) l[c] = arguments[c + 2];
                    n.children = l
                }
                return {
                    $$typeof: i,
                    type: e.type,
                    key: r,
                    ref: o,
                    props: n,
                    _owner: a
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: l,
                    _currentValue: e,
                    _currentValue2: e,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: a,
                    _context: e
                }, e.Consumer = e
            }, t.createElement = C, t.createFactory = function(e) {
                var t = C.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: u,
                    render: e
                }
            }, t.isValidElement = L, t.lazy = function(e) {
                return {
                    $$typeof: h,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: A
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: d,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = M.transition;
                M.transition = {};
                try {
                    e()
                } finally {
                    M.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return D.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return D.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return D.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return D.current.useEffect(e, t)
            }, t.useId = function() {
                return D.current.useId()
            }, t.useImperativeHandle = function(e, t, i) {
                return D.current.useImperativeHandle(e, t, i)
            }, t.useInsertionEffect = function(e, t) {
                return D.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return D.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return D.current.useMemo(e, t)
            }, t.useReducer = function(e, t, i) {
                return D.current.useReducer(e, t, i)
            }, t.useRef = function(e) {
                return D.current.useRef(e)
            }, t.useState = function(e) {
                return D.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, i) {
                return D.current.useSyncExternalStore(e, t, i)
            }, t.useTransition = function() {
                return D.current.useTransition()
            }, t.version = "18.2.0"
        },
        779474(e, t, i) {
            "use strict";
            e.exports = i(122749)
        },
        413274(e, t, i) {
            "use strict";
            e.exports = i(278034)
        },
        433534(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" width="44" height="44"><path fill="currentColor" fill-rule="evenodd" d="M29.48 15.32c-.16-.14-.4-.07-.48.13a6.05 6.05 0 0 1-2.38 3.13 6.16 6.16 0 0 1-.8.42c-.06.03-.14-.03-.13-.1a19.45 19.45 0 0 0 .08-.9v-.1c.38-5.91-2.43-9.13-4.59-10.41a7.4 7.4 0 0 0-.79-.4c-.1-.05-.21.13-.2.24a5.7 5.7 0 0 1-.04.73v.01c-.27 2.49-2.22 4.29-4.21 6.14-1.63 1.5-3.29 3.05-4.11 5.02a10.48 10.48 0 0 0-.83 4.06A10.9 10.9 0 0 0 20.17 34c.95-.59 1.34-1.82 1.33-3.04 0-.35-.04-.7-.11-1.03.28 0 .68.14 1.07.41A3.36 3.36 0 0 1 23.83 34 10.89 10.89 0 0 0 33 23.29c0-3.15-1.36-5.98-3.52-7.97Zm-4.56 17.4c4.1-1.23 7.08-5 7.08-9.43 0-2.5-.94-4.78-2.5-6.52a6.43 6.43 0 0 1-3.27 3.14m-1.3 12.81a4.3 4.3 0 0 0-2.2-3.39c-.4-.23-.88-.4-1.34-.4h-1.22l.24 1.2c.13.62.12 1.3-.03 1.86-.1.41-.27.73-.48.94A9.9 9.9 0 0 1 12 23.3c0-1.3.27-2.53.75-3.67.42-1 1.1-1.91 1.95-2.81.6-.64 1.23-1.23 1.9-1.84l.87-.82c1.57-1.5 3.2-3.22 3.61-5.54 1.9 1.34 4.29 4.44 3.61 10.16-.09.78.7 1.52 1.55 1.14"/></svg>'
        },
        597800(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" width="44" height="44" fill="none"><path fill="currentColor" d="M30 10a3 3 0 0 1 3 3v17l-.004.154a3 3 0 0 1-2.842 2.842L30 33H14l-.155-.004A3 3 0 0 1 11 30V13a3 3 0 0 1 3-3zm-16 1a2 2 0 0 0-2 2v17a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V13a2 2 0 0 0-2-2zm14 16H16v-1h12zm0-5H16v-1h12zm0-5H16v-1h12z"/></svg>'
        },
        932520(e, t, i) {
            "use strict";
            i.d(t, {
                CanvasRenderingTarget2D: () => r,
                bindCanvasElementBitmapSizeTo: () => n.bindTo,
                equalSizes: () => s.equalSizes,
                size: () => s.size,
                tryCreateCanvasRenderingTarget2D: () => o
            });
            var s = i(74279),
                n = i(413185),
                r = function() {
                    function e(e, t, i) {
                        if (0 === t.width || 0 === t.height) throw new TypeError("Rendering target could only be created on a media with positive width and height");
                        if (this._mediaSize = t, 0 === i.width || 0 === i.height) throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");
                        this._bitmapSize = i, this._context = e
                    }
                    return e.prototype.useMediaCoordinateSpace = function(e) {
                        try {
                            return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), this._context.scale(this._horizontalPixelRatio, this._verticalPixelRatio), e({
                                context: this._context,
                                mediaSize: this._mediaSize
                            })
                        } finally {
                            this._context.restore()
                        }
                    }, e.prototype.useBitmapCoordinateSpace = function(e) {
                        try {
                            return this._context.save(), this._context.setTransform(1, 0, 0, 1, 0, 0), e({
                                context: this._context,
                                mediaSize: this._mediaSize,
                                bitmapSize: this._bitmapSize,
                                horizontalPixelRatio: this._horizontalPixelRatio,
                                verticalPixelRatio: this._verticalPixelRatio
                            })
                        } finally {
                            this._context.restore()
                        }
                    }, Object.defineProperty(e.prototype, "_horizontalPixelRatio", {
                        get: function() {
                            return this._bitmapSize.width / this._mediaSize.width
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "_verticalPixelRatio", {
                        get: function() {
                            return this._bitmapSize.height / this._mediaSize.height
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e
                }();

            function o(e, t) {
                var i = e.canvasElementClientSize;
                if (0 === i.width || 0 === i.height) return null;
                var s = e.bitmapSize;
                if (0 === s.width || 0 === s.height) return null;
                var n = e.canvasElement.getContext("2d", t);
                return null === n ? null : new r(n, i, s)
            }
        },
        809436(e) {
            "use strict";
            e.exports = JSON.parse('{"dur":"350ms","dur-fast":"60ms","ease-in-like":"cubic-bezier(0.33, 0, 0.11, 1)","ease-out-like":"cubic-bezier(0.89, 0, 0.67, 1)","motion-duration-40":"40ms","motion-duration-70":"70ms","motion-duration-120":"120ms","motion-duration-150":"150ms","motion-duration-200":"200ms","motion-duration-250":"250ms","motion-duration-300":"300ms","motion-duration-400":"400ms","motion-duration-500":"500ms","motion-duration-700":"700ms","motion-duration-1000":"1000ms","motion-curve-out-strong":"cubic-bezier(0.23, 1, 0.32, 1)","motion-curve-out-soft":"cubic-bezier(0.25, 0.46, 0.45, 0.94)","motion-curve-out":"ease-out","motion-curve-in-out-strong":"cubic-bezier(0.77, 0, 0.175, 1)","motion-curve-ease":"ease","motion-curve-sheet":"cubic-bezier(0.32, 0.72, 0, 1)","motion-curve-linear":"linear","motion-scale-95":"0.95","motion-scale-97":"0.97","motion-scale-98":"0.98","motion-distance-4":"4px","motion-distance-8":"8px","motion-distance-full":"100%","motion-appear-fade":"$motion-duration-70 $motion-curve-out","motion-appear":"$motion-duration-150 $motion-curve-out-strong","motion-disappear":"$motion-duration-120 $motion-curve-out-soft","motion-enter":"$motion-duration-200 $motion-curve-out-strong","motion-exit":"$motion-duration-150 $motion-curve-out-strong","motion-slide-in":"$motion-duration-500 $motion-curve-sheet","motion-slide-out":"$motion-duration-300 $motion-curve-sheet","motion-notify-in":"$motion-duration-400 $motion-curve-ease","motion-notify-out":"$motion-duration-200 $motion-curve-out-strong","motion-color":"$motion-duration-150 $motion-curve-ease","motion-toggle":"$motion-duration-250 $motion-curve-out-strong","motion-toggle-color":"$motion-duration-250 $motion-curve-ease","motion-move":"$motion-duration-200 $motion-curve-in-out-strong","motion-turn":"$motion-duration-150 $motion-curve-out-strong","motion-expand":"$motion-duration-200 $motion-curve-out-strong","motion-collapse":"$motion-duration-150 $motion-curve-out-strong","motion-crossfade":"$motion-duration-200 $motion-curve-ease","motion-shake":"$motion-duration-400 $motion-curve-linear","motion-flash":"$motion-duration-1000 $motion-curve-ease","motion-progress":"$motion-duration-150 $motion-curve-linear","motion-scale-appear":"$motion-scale-98","motion-scale-enter":"$motion-scale-97","motion-scale-pop":"$motion-scale-95","motion-nudge":"$motion-distance-4","motion-shift":"$motion-distance-8","motion-travel":"$motion-distance-full","motion-stagger":"$motion-duration-40","motion-delay-hint":"$motion-duration-500","motion-delay-loader":"$motion-duration-700","size-feed-item-width":"480px","size-feed-hident":"20px","size-feed-vident":"20px","size-base-indent":"4px","size-layout-small-horzpadding":"12px","size-layout-horzpadding":"20px","size-drawings-toolbar-item-height":"38px","size-header-linkindent":"15px","size-header-height":"64px","size-nav-header-height":"58px","size-sticky-symbol-header-height":"60px","size-dialog-fixed-header-height":"72px","size-site-widget-padding":"20px","size-site-widget-padding-tablet":"12px","size-collapse-tabs-height":"56px","size-no-scroll-choicer-height":"56px","size-main-chart-area-indent":"4px","size-main-chart-area-radius":"0","size-searchbar-height":"80px","size-searchbar-height-tablet":"54px","size-searchbar-btn-width-tablet":"66px","size-content-top-vindent":"48px","size-layout-width":"1020px","size-layout-width-wide":"1520px","size-checkbox-side":"18px","size-checkbox-click-expand":"10px","size-control-input-height--xsmall":"19px","size-control-input-height--small":"27px","size-control-input-height":"34px","size-control-input-height--large":"48px","size-control-input-padding-horz":"12px","size-tabs-horz-indent":"16px","size-avatar-border-radius":"3px","size-chart-view-spacing":"25px","size-chart-view-spacing-tablet":"20px","radius-embed-widget-wrapper":"3px","typography-platform-regular-16px-line-height":"24px","typography-platform-regular-18px-line-height":"28px","media-notebook":"all and (max-width: 1530px)","media-tablet":"all and (max-width: 1019px)","media-phone":"all and (max-width: 767px)","media-phone-vertical":"all and (max-width: 479px)","media-extreme-thin":"all and (max-width: 329px)","media-show-drawer":"all and (max-width: 567px)","media-mf-legacy-phone-vertical":"all and (min-width: 330px)","media-mf-legacy-phone":"all and (min-width: 480px)","media-mf-legacy-notebook":"all and (min-width: 1020px)","media-mf-legacy-desktop-medium":"all and (min-width: 1480px)","media-mf-legacy-desktop":"all and (min-width: 1531px)","media-mf-phone-vertical":"all and (min-width: 320px)","media-mf-phone-landscape":"all and (min-width: 568px)","media-mf-tablet-vertical":"all and (min-width: 768px)","media-mf-tablet-landscape":"all and (min-width: 1024px)","media-mf-laptop":"all and (min-width: 1280px)","media-mf-desktop-medium":"all and (min-width: 1440px)","media-mf-desktop-large":"all and (min-width: 1920px)","media-mf-desktop-extra-large":"all and (min-width: 2560px)","container-tablet":"(max-width: 1019px)","container-phone":"(max-width: 767px)","container-phone-vertical":"(max-width: 479px)","container-mf-phone-vertical":"(min-width: 300px)","container-mf-phone-landscape":"(min-width: 548px)","container-mf-tablet-vertical":"(min-width: 702px)","container-mf-tablet-landscape":"(min-width: 958px)","container-mf-laptop":"(min-width: 1214px)","container-mf-desktop-medium":"(min-width: 1374px)","container-mf-desktop-large":"(min-width: 1854px)","container-mf-desktop-extra-large":"(min-width: 2494px)","media-laptop":"all and (min-width: 1280px) and (max-width: 1439px)","media-laptop-and-desktop-medium":"all and (min-width: 1280px) and (max-width: 1919px)","media-landscape":"all and (min-device-width: 375px) and (max-device-height: 812px) and (orientation: landscape)","media-phone-landscape":"all and (max-height: 440px) and (orientation: landscape)","media-widgetbar-breakpoint":"all and (max-width: 1064px)","z-index-content-page":1,"z-index-chart-legend":6,"z-index-chart-right-corner-controls":7,"z-index-loading-screen":8,"z-index-chart-range-overlay":10,"z-index-dropdown":99,"z-index-toolbar-popup-menu":100,"z-index-tooltip":1000,"z-index-user-link-popup":900,"z-index-sticky-search-bar":101,"z-index-resizable-drawer":800,"z-index-fullscreen":102,"z-index-screen-overlay":125,"z-index-panel-host":140,"z-index-overlap-manager":150,"disabled-state-opacity":0.5,"size-gap-minimum":"20px","size-gap-medium":"40px","size-gap-maximum":"100px"}')
        }
    },
    e => {
        e.O(0, [58667, 24339, 72038, 62870, 12021, 64724, 1801, 60708, 4195, 72524, 57925, 70833, 69169, 80814, 22426, 21845, 25586, 69505, 92696, 7477, 40107, 50864, 89823, 51676, 17588, 39391, 64935, 62412, 15338, 11034, 52842, 16024, 84995], () => {
            return t = 934490, e(e.s = t);
            var t
        });
        e.O()
    }
]);