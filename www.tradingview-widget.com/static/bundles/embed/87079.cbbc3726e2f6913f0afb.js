(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [87079], {
        47839(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => n
            });
            const n = {
                xxxsmall: "xxxsmall-Afd6t4Zj",
                xxsmall: "xxsmall-Afd6t4Zj",
                xsmall: "xsmall-Afd6t4Zj",
                small: "small-Afd6t4Zj",
                medium: "medium-Afd6t4Zj",
                large: "large-Afd6t4Zj",
                xlarge: "xlarge-Afd6t4Zj",
                counter: "counter-Afd6t4Zj",
                "color-danger": "color-danger-Afd6t4Zj",
                "color-accent": "color-accent-Afd6t4Zj",
                "color-accent-light": "color-accent-light-Afd6t4Zj",
                "color-neutral-bold": "color-neutral-bold-Afd6t4Zj",
                "color-neutral": "color-neutral-Afd6t4Zj",
                "borderColor-primary": "borderColor-primary-Afd6t4Zj",
                "borderColor-secondary": "borderColor-secondary-Afd6t4Zj",
                "borderColor-tertiary": "borderColor-tertiary-Afd6t4Zj",
                disabled: "disabled-Afd6t4Zj"
            }
        },
        767696(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => n
            });
            const n = {
                inputBox: "inputBox-ZUgKz8EH",
                disabled: "disabled-ZUgKz8EH",
                start: "start-ZUgKz8EH",
                end: "end-ZUgKz8EH",
                xsmall: "xsmall-ZUgKz8EH",
                small: "small-ZUgKz8EH",
                medium: "medium-ZUgKz8EH",
                large: "large-ZUgKz8EH",
                input: "input-ZUgKz8EH",
                caretFocus: "caretFocus-ZUgKz8EH",
                stretch: "stretch-ZUgKz8EH",
                inputContainer: "inputContainer-ZUgKz8EH",
                naturalSize: "naturalSize-ZUgKz8EH",
                startSlot: "startSlot-ZUgKz8EH",
                endSlot: "endSlot-ZUgKz8EH",
                hideNativeControls: "hideNativeControls-ZUgKz8EH",
                layout: "layout-ZUgKz8EH"
            }
        },
        721607(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => n
            });
            const n = {
                highlighted: "highlighted-IqQxdnLC",
                highlightedSelected: "highlightedSelected-IqQxdnLC"
            }
        },
        197559(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => n
            });
            const n = {
                inputWrapper: "inputWrapper-ItgUurrJ"
            }
        },
        530709(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => n
            });
            const n = {
                emptyStateContainer: "emptyStateContainer-OnWrJIw7",
                emptyStateText: "emptyStateText-OnWrJIw7"
            }
        },
        983413(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => n
            });
            const n = {
                wrapper: "wrapper-UGrFhmWs"
            }
        },
        253404(e, t, a) {
            "use strict";
            a.d(t, {
                useTheme: () => i
            });
            var n = a(482514),
                o = a(414417);

            function i() {
                return (0, n.useWatchedValueReadonly)({
                    watchedValue: o.watchedTheme
                })
            }
        },
        684556(e, t, a) {
            "use strict";
            a.d(t, {
                getLocale: () => i,
                getLocaleIso: () => r
            });
            var n = a(844225);
            const o = function() {
                const e = document.getElementById("page-locale-links") ? .textContent,
                    t = e ? JSON.parse(e) : [];
                if (0 === t.length) return n;
                const a = {};
                return t.forEach(({
                    locale: e,
                    url: t
                }) => {
                    a[e] = { ...n[e],
                        href: t
                    }
                }), a
            }();

            function i(e) {
                return e = e || window.locale, o[e]
            }

            function r(e) {
                return e = e || window.locale, o[e] ? .iso
            }
        },
        136840(e, t, a) {
            "use strict";
            a.d(t, {
                triesTranslateCountrieName: () => o
            });
            var n = a(93738);

            function o(e) {
                const t = i.get(e);
                return void 0 !== t ? t() : e
            }
            const i = new Map([
                ["Africa", () => n.t(null, void 0, a(650344))],
                ["Americas", () => n.t(null, void 0, a(991464))],
                ["Asia", () => n.t(null, void 0, a(689182))],
                ["Europe", () => n.t(null, void 0, a(952367))],
                ["Pacific", () => n.t(null, void 0, a(990575))],
                ["Middle East", () => n.t(null, void 0, a(685751))],
                ["Afghanistan", () => n.t(null, void 0, a(993101))],
                ["Åland Islands", () => n.t(null, void 0, a(906554))],
                ["Aland Islands", () => n.t(null, void 0, a(906554))],
                ["Albania", () => n.t(null, void 0, a(280025))],
                ["Algeria", () => n.t(null, void 0, a(296181))],
                ["American Samoa", () => n.t(null, void 0, a(104553))],
                ["Andorra", () => n.t(null, void 0, a(965213))],
                ["Angola", () => n.t(null, void 0, a(77720))],
                ["Anguilla", () => n.t(null, void 0, a(854902))],
                ["Antarctica", () => n.t(null, void 0, a(297570))],
                ["Antigua and Barbuda", () => n.t(null, void 0, a(74589))],
                ["Argentina", () => n.t(null, void 0, a(857587))],
                ["Armenia", () => n.t(null, void 0, a(779952))],
                ["Aruba", () => n.t(null, void 0, a(114756))],
                ["Australia", () => n.t(null, void 0, a(279233))],
                ["Austria", () => n.t(null, void 0, a(238278))],
                ["Azerbaijan", () => n.t(null, void 0, a(46817))],
                ["Bahamas", () => n.t(null, void 0, a(335259))],
                ["Bahrain", () => n.t(null, void 0, a(578665))],
                ["Bangladesh", () => n.t(null, void 0, a(452015))],
                ["Barbados", () => n.t(null, void 0, a(829387))],
                ["Belarus", () => n.t(null, void 0, a(523552))],
                ["Belgium", () => n.t(null, void 0, a(83324))],
                ["Belize", () => n.t(null, void 0, a(787701))],
                ["Benin", () => n.t(null, void 0, a(588848))],
                ["Bermuda", () => n.t(null, void 0, a(314737))],
                ["Bhutan", () => n.t(null, void 0, a(284442))],
                ["Bolivia", () => n.t(null, void 0, a(931304))],
                ["Bonaire, Sint Eustatius and Saba", () => n.t(null, void 0, a(557235))],
                ["Bosnia and Herzegovina", () => n.t(null, void 0, a(970691))],
                ["Botswana", () => n.t(null, void 0, a(425378))],
                ["Bouvet Island", () => n.t(null, void 0, a(730763))],
                ["Brazil", () => n.t(null, void 0, a(612967))],
                ["British Indian Ocean Territory", () => n.t(null, void 0, a(744246))],
                ["British Virgin Islands", () => n.t(null, void 0, a(653340))],
                ["Brunei", () => n.t(null, void 0, a(391906))],
                ["Bulgaria", () => n.t(null, void 0, a(714031))],
                ["Burkina Faso", () => n.t(null, void 0, a(198297))],
                ["Burundi", () => n.t(null, void 0, a(75822))],
                ["Cabo Verde", () => n.t(null, void 0, a(601097))],
                ["Cambodia", () => n.t(null, void 0, a(555489))],
                ["Cameroon", () => n.t(null, void 0, a(977028))],
                ["Canada", () => n.t(null, void 0, a(15189))],
                ["Cayman Islands", () => n.t(null, void 0, a(641026))],
                ["Central African Republic", () => n.t(null, void 0, a(77478))],
                ["Chad", () => n.t(null, void 0, a(48355))],
                ["Chile", () => n.t(null, void 0, a(904338))],
                ["China", () => n.t(null, void 0, a(602519))],
                ["Christmas Island", () => n.t(null, void 0, a(956464))],
                ["Cocos (Keeling) Islands", () => n.t(null, void 0, a(325732))],
                ["Colombia", () => n.t(null, void 0, a(135867))],
                ["Comoros", () => n.t(null, void 0, a(484136))],
                ["Congo", () => n.t(null, void 0, a(964858))],
                ["Congo (the Democratic Republic of the)", () => n.t(null, void 0, a(271558))],
                ["Cook Islands", () => n.t(null, void 0, a(708859))],
                ["Curacao", () => n.t(null, void 0, a(589417))],
                ["Costa Rica", () => n.t(null, void 0, a(268844))],
                ["Côte d'Ivoire", () => n.t(null, void 0, a(498762))],
                ["Croatia", () => n.t(null, void 0, a(4074))],
                ["Cuba", () => n.t(null, void 0, a(769140))],
                ["Curaçao", () => n.t(null, void 0, a(945171))],
                ["Cyprus", () => n.t(null, void 0, a(634737))],
                ["Czechia", () => n.t(null, void 0, a(261990))],
                ["Czech Republic", () => n.t(null, void 0, a(129808))],
                ["Denmark", () => n.t(null, void 0, a(852501))],
                ["Djibouti", () => n.t(null, void 0, a(507798))],
                ["Dominica", () => n.t(null, void 0, a(194326))],
                ["Dominican Republic", () => n.t(null, void 0, a(818604))],
                ["Ecuador", () => n.t(null, void 0, a(413397))],
                ["Egypt", () => n.t(null, void 0, a(337437))],
                ["El Salvador", () => n.t(null, void 0, a(880872))],
                ["Equatorial Guinea", () => n.t(null, void 0, a(746524))],
                ["Eritrea", () => n.t(null, void 0, a(730873))],
                ["Estonia", () => n.t(null, void 0, a(94120))],
                ["Falkland Islands", () => n.t(null, void 0, a(993475))],
                ["Eswatini", () => n.t(null, void 0, a(898303))],
                ["Ethiopia", () => n.t(null, void 0, a(33191))],
                ["European Union", () => n.t(null, void 0, a(535146))],
                ["Falkland Islands (Malvinas)", () => n.t(null, void 0, a(607723))],
                ["Faroe Islands", () => n.t(null, void 0, a(452487))],
                ["Fiji", () => n.t(null, void 0, a(152409))],
                ["Finland", () => n.t(null, void 0, a(976454))],
                ["France", () => n.t(null, void 0, a(136238))],
                ["French Guiana", () => n.t(null, void 0, a(976079))],
                ["French Polynesia", () => n.t(null, void 0, a(863825))],
                ["French Southern Territories", () => n.t(null, void 0, a(328607))],
                ["Gabon", () => n.t(null, void 0, a(367690))],
                ["Gambia", () => n.t(null, void 0, a(708785))],
                ["Georgia", () => n.t(null, void 0, a(795951))],
                ["Germany", () => n.t(null, void 0, a(466698))],
                ["Ghana", () => n.t(null, void 0, a(498679))],
                ["Gibraltar", () => n.t(null, void 0, a(771017))],
                ["Greece", () => n.t(null, void 0, a(793289))],
                ["Greenland", () => n.t(null, void 0, a(318399))],
                ["Grenada", () => n.t(null, void 0, a(932086))],
                ["Guadeloupe", () => n.t(null, void 0, a(164877))],
                ["Guam", () => n.t(null, void 0, a(544325))],
                ["Guatemala", () => n.t(null, void 0, a(877487))],
                ["Guernsey", () => n.t(null, void 0, a(408916))],
                ["Guinea", () => n.t(null, void 0, a(436455))],
                ["Guinea-Bissau", () => n.t(null, void 0, a(308229))],
                ["Guyana", () => n.t(null, void 0, a(242116))],
                ["Haiti", () => n.t(null, void 0, a(894709))],
                ["Heard Island and McDonald Islands", () => n.t(null, void 0, a(236123))],
                ["Holy See", () => n.t(null, void 0, a(12749))],
                ["Honduras", () => n.t(null, void 0, a(202816))],
                ["Hong Kong", () => n.t(null, void 0, a(463779))],
                ["Hungary", () => n.t(null, void 0, a(661366))],
                ["Iceland", () => n.t(null, void 0, a(440188))],
                ["India", () => n.t(null, void 0, a(372520))],
                ["Indonesia", () => n.t(null, void 0, a(802975))],
                ["Iraq", () => n.t(null, void 0, a(371746))],
                ["Ireland", () => n.t(null, void 0, a(711527))],
                ["Isle of Man", () => n.t(null, void 0, a(207825))],
                ["Israel", () => n.t(null, void 0, a(803354))],
                ["Italy", () => n.t(null, void 0, a(898163))],
                ["Jamaica", () => n.t(null, void 0, a(1635))],
                ["Japan", () => n.t(null, void 0, a(200068))],
                ["Jersey", () => n.t(null, void 0, a(118598))],
                ["Jordan", () => n.t(null, void 0, a(583009))],
                ["Kazakhstan", () => n.t(null, void 0, a(277560))],
                ["Kenya", () => n.t(null, void 0, a(814966))],
                ["Kiribati", () => n.t(null, void 0, a(446293))],
                ["Kosovo", () => n.t(null, void 0, a(67686))],
                ["Kuwait", () => n.t(null, void 0, a(395130))],
                ["Kyrgyzstan", () => n.t(null, void 0, a(458660))],
                ["Laos", () => n.t(null, void 0, a(591180))],
                ["Latvia", () => n.t(null, void 0, a(282773))],
                ["Lebanon", () => n.t(null, void 0, a(945613))],
                ["Lesotho", () => n.t(null, void 0, a(653395))],
                ["Liberia", () => n.t(null, void 0, a(6621))],
                ["Libya", () => n.t(null, void 0, a(555352))],
                ["Liechtenstein", () => n.t(null, void 0, a(386667))],
                ["Lithuania", () => n.t(null, void 0, a(892100))],
                ["Luxembourg", () => n.t(null, void 0, a(975447))],
                ["Macau", () => n.t(null, void 0, a(532269))],
                ["Macao", () => n.t(null, void 0, a(307062))],
                ["Macedonia", () => n.t(null, void 0, a(459108))],
                ["Madagascar", () => n.t(null, void 0, a(660188))],
                ["Malawi", () => n.t(null, void 0, a(245948))],
                ["Malaysia", () => n.t(null, void 0, a(627967))],
                ["Maldives", () => n.t(null, void 0, a(331615))],
                ["Mali", () => n.t(null, void 0, a(623465))],
                ["Malta", () => n.t(null, void 0, a(563237))],
                ["Marshall Islands", () => n.t(null, void 0, a(477843))],
                ["Martinique", () => n.t(null, void 0, a(135152))],
                ["Mauritania", () => n.t(null, void 0, a(667996))],
                ["Mauritius", () => n.t(null, void 0, a(150054))],
                ["Mayotte", () => n.t(null, void 0, a(483149))],
                ["Mexico", () => n.t(null, void 0, a(865700))],
                ["Micronesia (Federated States of)", () => n.t(null, void 0, a(291098))],
                ["Moldova", () => n.t(null, void 0, a(321336))],
                ["Monaco", () => n.t(null, void 0, a(208904))],
                ["Mongolia", () => n.t(null, void 0, a(913709))],
                ["Montenegro", () => n.t(null, void 0, a(739365))],
                ["Montserrat", () => n.t(null, void 0, a(333262))],
                ["Morocco", () => n.t(null, void 0, a(721433))],
                ["Mozambique", () => n.t(null, void 0, a(100026))],
                ["Myanmar", () => n.t(null, void 0, a(23943))],
                ["Namibia", () => n.t(null, void 0, a(570618))],
                ["Nauru", () => n.t(null, void 0, a(473437))],
                ["Nepal", () => n.t(null, void 0, a(471288))],
                ["Netherlands", () => n.t(null, void 0, a(616862))],
                ["New Caledonia", () => n.t(null, void 0, a(249588))],
                ["New Zealand", () => n.t(null, void 0, a(4216))],
                ["Nicaragua", () => n.t(null, void 0, a(623440))],
                ["Niger", () => n.t(null, void 0, a(592189))],
                ["Nigeria", () => n.t(null, void 0, a(849868))],
                ["Niue", () => n.t(null, void 0, a(907470))],
                ["Norfolk Island", () => n.t(null, void 0, a(967412))],
                ["North Macedonia", () => n.t(null, void 0, a(729782))],
                ["Northern Mariana Islands", () => n.t(null, void 0, a(612557))],
                ["Norway", () => n.t(null, void 0, a(845523))],
                ["Oman", () => n.t(null, void 0, a(285293))],
                ["Pakistan", () => n.t(null, void 0, a(844436))],
                ["Palau", () => n.t(null, void 0, a(798476))],
                ["Palestine, State of", () => n.t(null, void 0, a(698083))],
                ["Panama", () => n.t(null, void 0, a(100729))],
                ["Papua New Guinea", () => n.t(null, void 0, a(725697))],
                ["Paraguay", () => n.t(null, void 0, a(420135))],
                ["Peru", () => n.t(null, void 0, a(851111))],
                ["Philippines", () => n.t(null, void 0, a(613647))],
                ["Pitcairn", () => n.t(null, void 0, a(384382))],
                ["Poland", () => n.t(null, void 0, a(968609))],
                ["Portugal", () => n.t(null, void 0, a(39894))],
                ["Puerto Rico", () => n.t(null, void 0, a(843327))],
                ["Qatar", () => n.t(null, void 0, a(933753))],
                ["Réunion", () => n.t(null, void 0, a(872680))],
                ["La Reunion", () => n.t(null, void 0, a(872680))],
                ["Romania", () => n.t(null, void 0, a(905945))],
                ["Russia", () => n.t(null, void 0, a(934883))],
                ["Russian Federation", () => n.t(null, void 0, a(390598))],
                ["SINT MAARTEN (DUTCH PART)", () => n.t(null, void 0, a(795021))],
                ["Rwanda", () => n.t(null, void 0, a(758297))],
                ["Saint Barthélemy", () => n.t(null, void 0, a(199483))],
                ["Saint Helena, Ascension and Tristan da Cunha", () => n.t(null, void 0, a(955835))],
                ["Saint Kitts and Nevis", () => n.t(null, void 0, a(576975))],
                ["Saint Lucia", () => n.t(null, void 0, a(258311))],
                ["Saint Martin (French part)", () => n.t(null, void 0, a(425064))],
                ["Saint Pierre and Miquelon", () => n.t(null, void 0, a(797035))],
                ["Saint Vincent and the Grenadines", () => n.t(null, void 0, a(622613))],
                ["Samoa", () => n.t(null, void 0, a(598963))],
                ["San Marino", () => n.t(null, void 0, a(999762))],
                ["Sao Tome and Principe", () => n.t(null, void 0, a(279382))],
                ["Saudi Arabia", () => n.t(null, void 0, a(761523))],
                ["Senegal", () => n.t(null, void 0, a(224289))],
                ["Serbia", () => n.t(null, void 0, a(718529))],
                ["Seychelles", () => n.t(null, void 0, a(420821))],
                ["Sierra Leone", () => n.t(null, void 0, a(164992))],
                ["Singapore", () => n.t(null, void 0, a(643795))],
                ["Sint Maarten (Dutch part)", () => n.t(null, void 0, a(73640))],
                ["Slovakia", () => n.t(null, void 0, a(263432))],
                ["Slovenia", () => n.t(null, void 0, a(721821))],
                ["Solomon Islands", () => n.t(null, void 0, a(18178))],
                ["Somalia", () => n.t(null, void 0, a(60057))],
                ["South Africa", () => n.t(null, void 0, a(310082))],
                ["South Georgia and the South Sandwich Islands", () => n.t(null, void 0, a(447854))],
                ["South Korea", () => n.t(null, void 0, a(587752))],
                ["South Sudan", () => n.t(null, void 0, a(457186))],
                ["Spain", () => n.t(null, void 0, a(788321))],
                ["Sri Lanka", () => n.t(null, void 0, a(804766))],
                ["Sudan", () => n.t(null, void 0, a(974404))],
                ["Suriname", () => n.t(null, void 0, a(818837))],
                ["Svalbard and Jan Mayen", () => n.t(null, void 0, a(973915))],
                ["Sweden", () => n.t(null, void 0, a(369963))],
                ["Switzerland", () => n.t(null, void 0, a(733971))],
                ["Syria", () => n.t(null, void 0, a(274485))],
                ["Taiwan", () => n.t(null, void 0, a(273157))],
                ["Tajikistan", () => n.t(null, void 0, a(968458))],
                ["Tanzania", () => n.t(null, void 0, a(498183))],
                ["Thailand", () => n.t(null, void 0, a(553044))],
                ["Timor-Leste", () => n.t(null, void 0, a(803051))],
                ["Togo", () => n.t(null, void 0, a(832448))],
                ["Tokelau", () => n.t(null, void 0, a(104177))],
                ["Tonga", () => n.t(null, void 0, a(250555))],
                ["Trinidad and Tobago", () => n.t(null, void 0, a(31487))],
                ["Tunisia", () => n.t(null, void 0, a(67759))],
                ["Turkey", () => n.t(null, void 0, a(631810))],
                ["Turkmenistan", () => n.t(null, void 0, a(735683))],
                ["Turks and Caicos Islands", () => n.t(null, void 0, a(970624))],
                ["Tuvalu", () => n.t(null, void 0, a(430134))],
                ["U.S. Virgin Islands", () => n.t(null, void 0, a(431377))],
                ["UAE", () => n.t(null, void 0, a(163110))],
                ["USA", () => n.t(null, void 0, a(301117))],
                ["Uganda", () => n.t(null, void 0, a(588693))],
                ["Ukraine", () => n.t(null, void 0, a(317475))],
                ["United Arab Emirates", () => n.t(null, void 0, a(249091))],
                ["United Kingdom", () => n.t(null, void 0, a(28273))],
                ["United States", () => n.t(null, void 0, a(967941))],
                ["United States Minor Outlying Islands", () => n.t(null, void 0, a(736799))],
                ["Uruguay", () => n.t(null, void 0, a(928553))],
                ["USA", () => n.t(null, void 0, a(301117))],
                ["Uzbekistan", () => n.t(null, void 0, a(783970))],
                ["Vanuatu", () => n.t(null, void 0, a(416257))],
                ["Venezuela", () => n.t(null, void 0, a(643503))],
                ["Vietnam", () => n.t(null, void 0, a(85221))],
                ["Virgin Islands (British)", () => n.t(null, void 0, a(423206))],
                ["Virgin Islands (U.S.)", () => n.t(null, void 0, a(301229))],
                ["Wallis and Futuna", () => n.t(null, void 0, a(590505))],
                ["Western Sahara", () => n.t(null, void 0, a(881277))],
                ["Yemen", () => n.t(null, void 0, a(409384))],
                ["Zambia", () => n.t(null, void 0, a(867393))],
                ["Zimbabwe", () => n.t(null, void 0, a(959155))]
            ])
        },
        999077(e, t, a) {
            "use strict";
            a.d(t, {
                ScreenerHeaderPopoverItem: () => C
            });
            var n = a(413274),
                o = a(779474),
                i = a(914487),
                r = a.n(i),
                l = a(136369),
                s = a(835446),
                c = a(769159),
                u = a(362330),
                d = a(59821),
                g = a(361807),
                h = a(813588);
            const m = "sectionWrapper-FoyZcMFh",
                p = "toolbar-FoyZcMFh",
                v = "leftToolbar-FoyZcMFh",
                f = "rightToolbar-FoyZcMFh",
                x = "bottomToolbar-FoyZcMFh";

            function S(e) {
                const {
                    id: t,
                    role: a,
                    onClick: i,
                    leftSlot: l,
                    leftSlotAriaLabelledby: s,
                    rightSlot: c,
                    rightSlotAriaLabelledby: S,
                    bottomSlot: b,
                    bottomSlotAriaLabelledby: E,
                    ariaControls: k,
                    ariaLabel: T,
                    children: A,
                    className: C,
                    popoverItemButtonRef: I,
                    dataQaId: _,
                    onOnlyKeyboardContextActionKeyDown: N
                } = e, {
                    onKeyDown: y
                } = (0, u.useHorizontalMenuKeyboardNavigation)(), [R, M] = (0, o.useState)([]), w = (0, d.useWrappedIntoContextActionsContext)(l, M), z = (0, d.useWrappedIntoContextActionsContext)(c, M), L = (0, d.useWrappedIntoContextActionsContext)(b, M), B = (0, o.useId)(), P = !!l || !!c || !!b, O = (0, o.useCallback)(e => {
                    y(e), N && N(e)
                }, [y, N]);
                return (0, n.jsxs)("div", {
                    "data-qa-id": _,
                    onKeyDown: O,
                    className: m,
                    children: [(0, n.jsx)(g.CustomPopoverItem, {
                        id: t,
                        role: a,
                        onClick: i,
                        ref: I,
                        ariaExpanded: !!P || void 0,
                        ariaControls: k ? ? (P ? B : void 0),
                        ariaHaspopup: P ? "menu" : void 0,
                        ariaLabel: T,
                        dataQaId: `${h.UI_LIB_DATA_QA_ID_PREFIX}screener-header-popover-item`,
                        focusable: !0,
                        children: (0, n.jsxs)("div", {
                            className: C,
                            children: [w && (0, n.jsx)("div", {
                                role: "toolbar",
                                "aria-orientation": "horizontal",
                                "aria-labelledby": s,
                                className: r()(p, v),
                                children: w
                            }), A, z && (0, n.jsx)("div", {
                                role: "toolbar",
                                "aria-orientation": "horizontal",
                                "aria-labelledby": S,
                                className: r()(p, f),
                                children: z
                            }), L && (0, n.jsx)("div", {
                                role: "toolbar",
                                "aria-orientation": "horizontal",
                                "aria-labelledby": E,
                                className: r()(p, x),
                                children: L
                            })]
                        })
                    }), P && (0, n.jsx)("div", {
                        id: B,
                        role: "menu",
                        "aria-orientation": "horizontal",
                        "aria-owns": R.length ? R.join(" ") : void 0,
                        "aria-hidden": 0 === R.length
                    })]
                })
            }
            const b = "wrapper-CnlZvevr",
                E = "singleRow-CnlZvevr",
                k = "titleWrapper-CnlZvevr",
                T = "iqi-CnlZvevr",
                A = "no-active-state-CnlZvevr";

            function C(e) {
                const {
                    id: t,
                    role: a,
                    leftSlot: i,
                    leftSlotAriaLabelledby: u,
                    title: d,
                    onClick: g,
                    ariaLabel: h,
                    rightSlot: m,
                    rightSlotAriaLabelledby: p,
                    bottomSlot: v,
                    bottomSlotAriaLabelledby: f,
                    popoverItemButtonRef: x,
                    ariaControls: C,
                    titleId: I,
                    dataQaId: _,
                    onOnlyKeyboardContextActionKeyDown: N,
                    infoOnClick: y,
                    infoIcon: R = l.IconQuestionInformationIcon.Question,
                    infoIntent: M,
                    infoTitle: w
                } = e, z = (0, o.useMemo)(() => (0, o.forwardRef)((e, t) => (0, n.jsx)("button", { ...e,
                    ref: t,
                    type: "button"
                })), []), {
                    className: L,
                    ...B
                } = (0, c.useTooltip)({
                    tooltip: w,
                    doNotShowTooltipOnTouch: !1,
                    onClick: y
                });
                return (0, n.jsx)(S, {
                    dataQaId: _,
                    id: t,
                    role: a,
                    onClick: g,
                    leftSlot: i,
                    leftSlotAriaLabelledby: u,
                    rightSlot: m,
                    rightSlotAriaLabelledby: p,
                    bottomSlot: v,
                    bottomSlotAriaLabelledby: f,
                    ariaLabel: h,
                    className: r()(b, !v && E),
                    popoverItemButtonRef: x,
                    ariaControls: C,
                    onOnlyKeyboardContextActionKeyDown: N,
                    children: (0, n.jsxs)("div", {
                        className: k,
                        id: I,
                        children: [d, w && (0, n.jsx)("span", {
                            className: T,
                            children: (0, n.jsx)(s.ContextAction, {
                                children: (0, n.jsx)(l.IconQuestionInformation, {
                                    ariaLabel: w,
                                    icon: R,
                                    onClick: y,
                                    tooltip: w,
                                    intent: M,
                                    renderComponent: z,
                                    className: r()(L, A),
                                    "data-tooltip-show-on-focus": "true",
                                    ...B
                                })
                            })
                        })]
                    })
                })
            }
        },
        235832(e, t, a) {
            "use strict";
            a.d(t, {
                Badge: () => s
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o);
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

            function l({
                href: e,
                onClick: t,
                reference: a,
                ...o
            }) {
                return e ? (0, n.jsx)("a", {
                    href: e,
                    onClick: t,
                    target: "_blank",
                    ref: a,
                    ...o
                }) : t ? (0, n.jsx)("button", {
                    onClick: t,
                    ref: a,
                    ...o
                }) : (0, n.jsx)("span", {
                    ref: a,
                    ...o
                })
            }

            function s({
                className: e,
                size: t,
                leftSlot: a,
                rightSlot: o,
                children: s,
                ...c
            }) {
                const u = i()(e, r.badge, t && r[t], s && r.hasChildren);
                return (0, n.jsxs)(l, {
                    className: u,
                    ...c,
                    children: [a && (0, n.jsx)("div", {
                        className: r.slot,
                        children: a
                    }), s && (0, n.jsx)("span", {
                        className: r.content,
                        children: s
                    }), o && (0, n.jsx)("div", {
                        className: r.slot,
                        children: o
                    })]
                })
            }
        },
        944739(e, t, a) {
            "use strict";
            a.d(t, {
                BadgeSize: () => n
            });
            var n = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e
            }({})
        },
        44495(e, t, a) {
            "use strict";
            a.d(t, {
                BackButton: () => s
            });
            var n = a(413274),
                o = a(779474),
                i = a(425179),
                r = a(594230),
                l = a.n(r);
            const s = o.forwardRef((e, t) => {
                const {
                    ariaLabel: a,
                    flipIconOnRtl: o,
                    iconStrokeWidth: r,
                    ...s
                } = e;
                return (0, n.jsx)(i.NavButton, { ...s,
                    ariaLabel: a,
                    ref: t,
                    icon: l(),
                    flipIconOnRtl: o
                })
            })
        },
        725985(e, t, a) {
            "use strict";
            a.d(t, {
                BorderCounterColor: () => c,
                Counter: () => u,
                CounterColor: () => s,
                CounterSize: () => l
            });
            var n = a(413274),
                o = a(914487),
                i = a.n(o),
                r = (a(779474), a(47839)),
                l = function(e) {
                    return e.XXXSmall = "xxxsmall", e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e
                }({}),
                s = function(e) {
                    return e.Danger = "danger", e.Accent = "accent", e.AccentLight = "accent-light", e.NeutralBold = "neutral-bold", e.Neutral = "neutral", e
                }({}),
                c = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e.Tertiary = "tertiary", e.None = "none", e
                }({});

            function u(e) {
                const {
                    className: t,
                    count: a,
                    compact: o = !0,
                    size: l = "xlarge",
                    color: s = "danger",
                    sign: c,
                    borderColor: u = "none",
                    "aria-label": d,
                    "aria-hidden": g,
                    disabled: h,
                    ...m
                } = e, p = m;
                let v;
                v = !("xxsmall" === l || "xxxsmall" === l) ? "string" == typeof a ? a : a ? o && a >= 100 ? "99+" : c && a > 0 ? `+${a}` : a : "" : "";
                const f = i()(t, r.default.counter, r.default[l], r.default[`color-${s}`], "none" !== u && r.default[`borderColor-${u}`], h && r.default.disabled);
                return (0, n.jsx)("span", { ...p,
                    className: f,
                    role: void 0 !== d ? "img" : void 0,
                    "aria-label": d,
                    "aria-hidden": g,
                    children: v
                })
            }
        },
        394197(e, t, a) {
            "use strict";
            a.d(t, {
                HighlightedText: () => o
            });
            var n = a(413274);
            a(779474);

            function o(e) {
                const {
                    hightlightedParts: t,
                    highlightClassname: a
                } = e, o = t.map((e, t) => e.highlight ? (0, n.jsx)("span", {
                    className: a,
                    children: e.text
                }, t) : e.text);
                return (0, n.jsx)(n.Fragment, {
                    children: o
                })
            }
        },
        987387(e, t, a) {
            "use strict";
            a.d(t, {
                getSubstringHighlight: () => o,
                highlightedCharsToTextParts: () => i
            });
            var n = a(198633);

            function o(e, t) {
                if (!t) return [{
                    highlight: !1,
                    text: e
                }];
                const a = "string" == typeof t ? new RegExp((0, n.regexpEscape)(t), "gi") : t,
                    o = (0, n.matchAll)(e, a),
                    i = [];
                let r = 0;
                return o.forEach(t => {
                    t.index - r > 0 && i.push({
                        highlight: !1,
                        text: e.substring(r, t.index)
                    }), r = t.index + t[0].length;
                    const a = t[0];
                    i.push({
                        highlight: !0,
                        text: a
                    })
                }), r !== e.length && i.push({
                    highlight: !1,
                    text: e.substring(r)
                }), i
            }

            function i(e, t) {
                const a = [];
                let n = 0;
                for (let o = 1; o <= t.length; o++) {
                    const i = !!e[o],
                        r = !!e[o - 1];
                    i === r && o !== t.length || (a.push({
                        text: t.substring(n, o),
                        highlight: r
                    }), n = o)
                }
                return a
            }
        },
        775428(e, t, a) {
            "use strict";
            a.d(t, {
                Input: () => p,
                InputInteractiveWrapper: () => h,
                InputSize: () => m
            });
            var n = a(413274),
                o = a(779474),
                i = a(914487),
                r = a.n(i),
                l = a(738715),
                s = a(498773),
                c = a(807002),
                u = a(295315),
                d = a(449872),
                g = a(767696);
            const h = c.TextboxCoreInteractiveWrapper;
            var m = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e
            }({});

            function p(e) {
                const {
                    startSlot: t,
                    endSlot: a,
                    adjustForStartSlot: i = !!t,
                    adjustForEndSlot: c = !!a,
                    showNativeControls: h,
                    disableStretch: m,
                    disableFocusRing: p,
                    blinkingCaret: v,
                    size: f = "medium",
                    intent: x = u.TextboxViewBoxIntent.Default,
                    borderStyle: S = u.TextboxViewBoxBorderStyle.Default,
                    readOnly: b,
                    disabled: E,
                    inputRef: k,
                    containerRef: T,
                    id: A,
                    tabIndex: C,
                    dataAttributes: I,
                    placeholder: _,
                    value: N,
                    name: y,
                    form: R,
                    type: M,
                    inputMode: w,
                    autoFocus: z,
                    autoComplete: L,
                    autoCapitalize: B,
                    autoCorrect: P,
                    maxLength: O,
                    pattern: j,
                    required: F,
                    min: D,
                    max: H,
                    step: U,
                    onChange: K,
                    inputOnFocus: Z,
                    inputOnBlur: X,
                    inputOnSelect: V,
                    inputOnKeyDown: G,
                    inputOnKeyUp: W,
                    containerOnClick: q,
                    containerOnMouseDown: J,
                    containerOnMouseUp: Q,
                    containerOnMouseEnter: $,
                    containerOnMouseLeave: Y,
                    role: ee,
                    ariaLabelledby: te,
                    ariaLabel: ae,
                    ariaDescribedby: ne,
                    ariaActivedescendant: oe,
                    ariaRequired: ie,
                    ariaReadonly: re,
                    ariaInvalid: le,
                    ariaErrormessage: se,
                    ariaDisabled: ce,
                    ariaControls: ue,
                    ariaAutocomplete: de,
                    ariaHaspopup: ge,
                    ariaExpanded: he,
                    ...me
                } = e;
                (0, d.checkNoExtraProps)(me);
                const [pe, ve] = (0, o.useState)(!1);
                return (0, n.jsx)(l.TextboxCoreBox, {
                    className: r()(g.default.inputBox, E && g.default.disabled, g.default[f], m ? g.default.naturalSize : g.default.stretch),
                    ref: T,
                    onClick: q,
                    onMouseDown: J,
                    onMouseUp: Q,
                    onMouseEnter: $,
                    onMouseLeave: Y,
                    children: (0, n.jsx)(u.TextboxViewBox, {
                        focused: !p && pe,
                        intent: x,
                        readOnly: b,
                        disabled: E,
                        borderStyle: S,
                        children: (0, n.jsxs)("div", {
                            className: g.default.layout,
                            children: [(0, n.jsx)("div", {
                                className: g.default.start,
                                children: t
                            }), (0, n.jsx)("div", {
                                className: g.default.inputContainer,
                                children: (0, n.jsx)(s.TextboxCoreInput, {
                                    className: r()(g.default.input, i && g.default.startSlot, p && !v && g.default.caretFocus, c && g.default.endSlot, !h && g.default.hideNativeControls),
                                    value: N,
                                    onChange: K,
                                    type: M,
                                    ref: k,
                                    onFocus: e => {
                                        Z ? .(e), ve(!0)
                                    },
                                    onBlur: e => {
                                        X ? .(e), ve(!1)
                                    },
                                    disabled: E,
                                    placeholder: _,
                                    readOnly: b,
                                    id: A,
                                    tabIndex: C,
                                    name: y,
                                    form: R,
                                    inputMode: w,
                                    autoFocus: z,
                                    autoComplete: L,
                                    autoCapitalize: B,
                                    autoCorrect: P,
                                    maxLength: O,
                                    pattern: j,
                                    required: F,
                                    min: D,
                                    max: H,
                                    step: U,
                                    role: ee,
                                    "aria-activedescendant": oe,
                                    "aria-labelledby": te,
                                    "aria-label": ae,
                                    "aria-describedby": ne,
                                    "aria-required": ie,
                                    "aria-readonly": re,
                                    "aria-invalid": le,
                                    "aria-errormessage": se,
                                    "aria-disabled": ce,
                                    "aria-controls": ue,
                                    "aria-autocomplete": de,
                                    "aria-haspopup": ge,
                                    "aria-expanded": he,
                                    onSelect: V,
                                    onKeyDown: G,
                                    onKeyUp: W,
                                    ...I
                                })
                            }), (0, n.jsx)("div", {
                                className: g.default.end,
                                children: a
                            })]
                        })
                    })
                })
            }
        },
        738715(e, t, a) {
            "use strict";
            a.d(t, {
                TextboxCoreBox: () => r
            });
            var n = a(413274),
                o = a(779474),
                i = a(715792);
            const r = (0,
                o.forwardRef)(function(e, t) {
                const {
                    children: a,
                    onMouseDown: r,
                    ...l
                } = e, s = (0, o.useRef)(null), c = (0, o.useMemo)(() => ({
                    ref: s
                }), [s]);
                return (0, n.jsx)("div", { ...l,
                    ref: t,
                    onMouseDown: e => {
                        r ? .(e), s.current && e.target === s.current || (i.wrapperEvents.has(e.nativeEvent) ? i.wrapperEvents.delete(e.nativeEvent) : (e.preventDefault(), s.current ? .focus()))
                    },
                    children: (0, n.jsx)(i.TextboxCoreContext.Provider, {
                        value: c,
                        children: a
                    })
                })
            })
        },
        715792(e, t, a) {
            "use strict";
            a.d(t, {
                TextboxCoreContext: () => n,
                wrapperEvents: () => o
            });
            const n = a(779474).createContext({}),
                o = new WeakSet
        },
        498773(e, t, a) {
            "use strict";
            a.d(t, {
                TextboxCoreInput: () => r
            });
            var n = a(779474),
                o = a(652832),
                i = a(715792);
            const r = (0, n.forwardRef)(function(e, t) {
                const a = (0, n.useContext)(i.TextboxCoreContext),
                    r = (0, o.useMergedRefs)([a.ref, t]);
                return (0, n.createElement)("input", { ...e,
                    ref: r
                })
            })
        },
        807002(e, t, a) {
            "use strict";
            a.d(t, {
                TextboxCoreInteractiveWrapper: () => r
            });
            var n = a(413274),
                o = (a(779474), a(715792));
            const i = "contents-VA2d_084";

            function r(e) {
                return (0, n.jsx)("div", {
                    className: i,
                    onMouseDown: e => {
                        e.target !== e.currentTarget && o.wrapperEvents.add(e.nativeEvent)
                    },
                    children: e.children
                })
            }
        },
        295315(e, t, a) {
            "use strict";
            a.d(t, {
                TextboxViewBox: () => u,
                TextboxViewBoxBorderStyle: () => c,
                TextboxViewBoxIntent: () => s
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o),
                r = a(449872);
            const l = {
                textbox: "textbox-JsAkTqSR",
                readonly: "readonly-JsAkTqSR",
                focused: "focused-JsAkTqSR",
                danger: "danger-JsAkTqSR",
                warning: "warning-JsAkTqSR",
                success: "success-JsAkTqSR",
                disabled: "disabled-JsAkTqSR",
                none: "none-JsAkTqSR"
            };
            var s = function(e) {
                    return e.Default = "default", e.Success = "success", e.Warning = "warning", e.Danger = "danger", e
                }({}),
                c = function(e) {
                    return e.None = "none", e.Default = "default", e
                }({});

            function u(e) {
                const {
                    children: t,
                    intent: a = "default",
                    borderStyle: o = "default",
                    readOnly: s,
                    disabled: c,
                    focused: u,
                    ...d
                } = e;
                return (0, r.checkNoExtraProps)(d), (0, n.jsx)("div", {
                    className: i()(l.textbox, u && !c && l.focused, c && l.disabled, s && l.readonly, l[a], l[o]),
                    children: t
                })
            }
        },
        892818(e, t, a) {
            "use strict";
            a.d(t, {
                LayoutEquilateral: () => i
            });
            var n = a(413274);
            a(779474);
            const o = "layoutEquilateral-pj8rJVhZ";

            function i(e) {
                const {
                    children: t
                } = e;
                return (0, n.jsx)("div", {
                    className: o,
                    children: t
                })
            }
        },
        643770(e, t, a) {
            "use strict";
            a.d(t, {
                PillActiveArea: () => T
            });
            var n = a(413274),
                o = a(779474),
                i = a(914487),
                r = a.n(i),
                l = a(736537),
                s = a(77080),
                c = a(668806),
                u = a(952065),
                d = a(280151),
                g = a(715639),
                h = a(813588);
            const m = "activeArea-xzAtFmlE",
                p = "activeAreaContent-xzAtFmlE",
                v = "noStretch-xzAtFmlE",
                f = "stretch-xzAtFmlE",
                x = "hasClickListener-xzAtFmlE",
                S = "disabled-xzAtFmlE",
                b = "selected-xzAtFmlE",
                E = "children-xzAtFmlE",
                k = "pill-active-area-";

            function T(e) {
                const t = (0, o.useRef)(null),
                    {
                        tooltip: a,
                        ariaLabel: i,
                        children: T,
                        isSelected: A,
                        onClick: C,
                        onKeyDown: I,
                        ariaControls: _,
                        ariaHaspopup: N,
                        ariaExpanded: y,
                        ariaPressed: R,
                        dataQaId: M,
                        tooltipPlacement: w = [l.TooltipPlacements.Top, l.TooltipPlacements.Bottom],
                        reference: z = t,
                        stretch: L = !1,
                        ...B
                    } = e,
                    P = (0, g.filterDataProps)(B),
                    O = (0, c.useFunctionalRefObject)(z),
                    {
                        disabled: j
                    } = (0, o.useContext)(d.PillInternalContext),
                    F = (0, o.useId)(),
                    {
                        open: D,
                        close: H,
                        visible: U
                    } = (0, u.useTooltipState)({
                        openDelay: 500,
                        closeDelay: 0
                    }),
                    K = (0, o.useRef)(!1),
                    Z = (0,
                        o.useRef)(!1),
                    X = (0, o.useRef)(!1),
                    V = (0, o.useCallback)(() => {
                        const e = K.current,
                            t = Z.current;
                        e || t ? D() : H()
                    }, [D, H]),
                    G = (0, o.useCallback)(() => {
                        K.current = !0, V()
                    }, [V]),
                    W = (0, o.useCallback)(() => {
                        K.current = !1, V()
                    }, [V]),
                    q = (0, o.useCallback)(() => {
                        K.current = !1, Z.current = !1, V()
                    }, [V]),
                    J = void 0 !== C && !j;
                (0, o.useEffect)(() => {
                    !J && X.current && (X.current = !1, Z.current = !1)
                }, [J]);
                const Q = (0, o.useCallback)(() => {
                        const e = O.current;
                        e && e.matches(":focus-visible") && (Z.current = !0, X.current = !0, V())
                    }, [O, V]),
                    $ = (0, o.useCallback)(() => {
                        X.current = !1, Z.current = !1, V()
                    }, [V]),
                    Y = C ? "button" : "div";
                return (0, n.jsxs)(n.Fragment, {
                    children: [a && (0, n.jsx)(s.TooltipStateless, {
                        id: F,
                        open: U,
                        onClose: H,
                        anchor: O,
                        content: a,
                        isRtl: !1,
                        placement: w,
                        hasArrow: !0,
                        dataQaId: (0, h.dataQaIds)(`${h.UI_LIB_DATA_QA_ID_PREFIX}${k}tooltip`, M)
                    }), (0, n.jsx)(Y, {
                        id: e.id,
                        "aria-describedby": a ? F : void 0,
                        "aria-label": i,
                        "aria-controls": _,
                        "aria-haspopup": N,
                        "aria-expanded": y,
                        "aria-pressed": R,
                        "aria-disabled": J ? j : void 0,
                        ref: O,
                        className: r()(j && S, m, A && b, L ? f : v, C && x),
                        onClick: J ? C : void 0,
                        onKeyDown: J ? I : void 0,
                        onMouseEnter: G,
                        onMouseDown: q,
                        onMouseLeave: W,
                        onFocus: Q,
                        onBlur: $,
                        tabIndex: J ? 0 : -1,
                        "data-qa-id": (0, h.dataQaIds)(`${h.UI_LIB_DATA_QA_ID_PREFIX}${k}button`, M),
                        ...P,
                        children: (0, n.jsx)("div", {
                            className: p,
                            children: (0, n.jsx)("div", {
                                className: E,
                                children: T
                            })
                        })
                    })]
                })
            }
        },
        662947(e, t, a) {
            "use strict";
            a.d(t, {
                ArrowIconPillPart: () => x
            });
            var n = a(413274),
                o = a(779474),
                i = a(914487),
                r = a.n(i),
                l = a(983065),
                s = a(763259),
                c = a(153662),
                u = a(786268),
                d = a.n(u),
                g = a(107777),
                h = a.n(g);
            const m = "arrow-mJAi1T0i",
                p = "open-mJAi1T0i",
                v = "active-mJAi1T0i",
                f = "nonActive-mJAi1T0i";

            function x(e) {
                const {
                    size: t
                } = (0, o.useContext)(s.PillContext);
                return (0, n.jsx)(l.BlockIcon, {
                    className: r()(m, e.open && p, e.active ? v : f),
                    icon: t === c.PillSize.XSmall ? h() : d()
                })
            }
        },
        985184(e, t, a) {
            "use strict";
            a.d(t, {
                HorizontalStackIconPillPart: () => d
            });
            var n = a(413274),
                o = (a(779474), a(950505)),
                i = a(691266);
            const r = "stack-Eeej0hhe",
                l = "flag-Eeej0hhe",
                s = "counterBox-Eeej0hhe",
                c = "counter-Eeej0hhe",
                u = "slot-Eeej0hhe";

            function d(e) {
                const t = e.icons ? ? (e.urls ? ? []).map(e => ({
                    url: e
                }));
                return (0, n.jsxs)("div", {
                    className: r,
                    children: [t.slice(0, e.limit).map((e, t) => e.url ? (0, n.jsx)("img", {
                        className: l,
                        src: e.url,
                        "aria-hidden": !0
                    }, e.url + ":" + t) : void 0 === e.placeholderLetter && e.slot ? (0, n.jsx)("span", {
                        className: u,
                        "aria-hidden": !0,
                        children: e.slot
                    }, "slot:" + t) : (0, n.jsx)(o.CircleLogo, {
                        className: l,
                        size: i.CircleLogoSize.XXXSmall,
                        placeholderLetter: e.placeholderLetter,
                        "aria-hidden": !0
                    }, "letter:" + t)), t.length > e.limit && (0, n.jsxs)("div", {
                        className: s,
                        children: [" ", (0, n.jsxs)("div", {
                            className: c,
                            children: ["+", t.length - e.limit]
                        })]
                    })]
                })
            }
        },
        917295(e, t, a) {
            "use strict";
            a.d(t, {
                SvgIconPillPart: () => u
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o),
                r = a(983065);
            const l = "pillIcon-j5NG0VVT",
                s = "active-j5NG0VVT",
                c = "nonActive-j5NG0VVT";

            function u(e) {
                const {
                    iconSvg: t
                } = e;
                return (0, n.jsx)(r.BlockIcon, {
                    className: i()(l, e.active ? s : c),
                    icon: t
                })
            }
        },
        824367(e, t, a) {
            "use strict";
            a.d(t, {
                UrlIconPillPart: () => l
            });
            var n = a(413274),
                o = (a(779474), a(950505)),
                i = a(691266);
            const r = "flag-jA5TgLTR";

            function l(e) {
                return (0, n.jsx)("div", {
                    className: r,
                    children: (0, n.jsx)(o.CircleLogo, {
                        size: i.CircleLogoSize.XXXSmall,
                        logoUrl: e.iconUrl,
                        placeholderLetter: e.placeholderLetter
                    })
                })
            }
        },
        478144(e, t, a) {
            "use strict";
            a.d(t, {
                PillLayoutEquilateral: () => n
            });
            const n = a(892818).LayoutEquilateral
        },
        498510(e, t, a) {
            "use strict";
            a.d(t, {
                PillLayoutSpaceBetween: () => d,
                PillLayoutUniversal: () => g
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o);
            const r = "layout-peJUSRdZ",
                l = "stretch-peJUSRdZ",
                s = "space-peJUSRdZ",
                c = "endTextSlot-peJUSRdZ",
                u = "startTextSlot-peJUSRdZ";
            var d = function(e) {
                return e[e.Start = 1] = "Start", e[e.StartMiddle = 2] = "StartMiddle", e[e.MiddleEnd = 4] = "MiddleEnd", e[e.End = 8] = "End", e
            }({});

            function g(e) {
                function t(t) {
                    return 0 !== ((e.spaceBetween ? ? 0) & t)
                }
                return (0, n.jsxs)("div", {
                    className: i()(r, e.stretch && l),
                    children: [e.startIconSlot && (0, n.jsxs)("div", {
                        children: [" ", e.startIconSlot, " "]
                    }), t(1) && (0, n.jsx)("div", {
                        className: s
                    }), e.startTextSlot && (0, n.jsx)("div", {
                        className: u,
                        children: e.startTextSlot
                    }), t(2) && (0, n.jsx)("div", {
                        className: s
                    }), e.middleIconSlot && (0, n.jsxs)("div", {
                        children: [" ", e.middleIconSlot, " "]
                    }), t(4) && (0, n.jsx)("div", {
                        className: s
                    }), e.endTextSlot && (0, n.jsx)("div", {
                        className: c,
                        children: e.endTextSlot
                    }), t(8) && (0, n.jsx)("div", {
                        className: s
                    }), e.endIconSlot && (0, n.jsxs)("div", {
                        children: [" ", e.endIconSlot, " "]
                    })]
                })
            }
        },
        280151(e, t, a) {
            "use strict";
            a.d(t, {
                Pill: () => g,
                PillInternalContext: () => d
            });
            var n = a(413274),
                o = a(779474),
                i = a(914487),
                r = a.n(i),
                l = a(153662),
                s = a(763259),
                c = a(668806);
            const u = {
                    wrapper: "wrapper-eTfGDaEr",
                    stretch: "stretch-eTfGDaEr",
                    disabled: "disabled-eTfGDaEr",
                    square: "square-eTfGDaEr",
                    xsmall: "xsmall-eTfGDaEr",
                    round: "round-eTfGDaEr",
                    small: "small-eTfGDaEr",
                    medium: "medium-eTfGDaEr",
                    primary: "primary-eTfGDaEr",
                    secondary: "secondary-eTfGDaEr",
                    tertiary: "tertiary-eTfGDaEr",
                    quarterly: "quarterly-eTfGDaEr",
                    ghost: "ghost-eTfGDaEr",
                    pill: "pill-eTfGDaEr",
                    blinkAnimation: "blinkAnimation-eTfGDaEr",
                    blinking: "blinking-eTfGDaEr",
                    "pill-focus-outline-blinking-after-intro": "pill-focus-outline-blinking-after-intro-eTfGDaEr",
                    "pill-focus-outline-blinking-after": "pill-focus-outline-blinking-after-eTfGDaEr",
                    blinkForeground: "blinkForeground-eTfGDaEr",
                    "pill-focus-outline-blinking-foreground": "pill-focus-outline-blinking-foreground-eTfGDaEr",
                    highlighting: "highlighting-eTfGDaEr",
                    "pill-focus-outline-highlighting-animation-after": "pill-focus-outline-highlighting-animation-after-eTfGDaEr",
                    "pill-focus-outline-highlighting-animation-foreground": "pill-focus-outline-highlighting-animation-foreground-eTfGDaEr"
                },
                d = (0, o.createContext)({
                    disabled: !1
                });

            function g(e) {
                const {
                    size: t = l.DEFAULT_PILL_SIZE,
                    type: a = l.DEFAULT_PILL_TYPE,
                    shape: i = l.DEFAULT_PILL_SHAPE
                } = (0, o.useContext)(s.PillContext), g = e.type ? ? a, {
                    onFocus: h
                } = (0, o.useContext)(s.PillsScrollContext), m = (0, o.useRef)(null), {
                    blinkingState: p = l.DEFAULT_PILL_BLINKING_STATE,
                    children: v,
                    reference: f = m,
                    disabled: x,
                    id: S,
                    stretch: b,
                    dataQaId: E
                } = e, k = (0, c.useFunctionalRefObject)(f), T = (0, o.useMemo)(() => ({
                    disabled: x ? ? !1
                }), [x]);
                return (0, n.jsx)(d.Provider, {
                    value: T,
                    children: (0, n.jsx)("div", {
                        ref: k,
                        id: S,
                        className: r()(u.wrapper, u[t], u[i], b && u.stretch),
                        onFocus: h,
                        "data-qa-id": E,
                        children: (0, n.jsxs)("div", {
                            className: r()(u.pill, u[g], u.blinkAnimation, u[p], x && u.disabled),
                            children: [(0, n.jsx)("div", {
                                className: u.blinkForeground
                            }), v]
                        })
                    })
                })
            }
        },
        858383(e, t, a) {
            "use strict";
            a.d(t, {
                PillActiveText: () => l
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o);
            const r = "activeText-cn0GnOBd";

            function l(e) {
                return (0, n.jsx)("div", {
                    className: i()(r, e.className),
                    children: e.children
                })
            }
        },
        763756(e, t, a) {
            "use strict";
            a.d(t, {
                PillPrimaryText: () => l
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o);
            const r = "primaryText-DXcoCV2J";

            function l(e) {
                return (0, n.jsx)("div", {
                    className: i()(r, e.className),
                    children: e.children
                })
            }
        },
        763259(e, t, a) {
            "use strict";
            a.d(t, {
                PillContext: () => i,
                PillsScrollContext: () => r
            });
            a(413274);
            var n = a(779474),
                o = a(153662);
            const i = (0, n.createContext)({
                    size: o.DEFAULT_PILL_SIZE,
                    type: o.DEFAULT_PILL_TYPE,
                    shape: o.DEFAULT_PILL_SHAPE
                }),
                r = (0, n.createContext)({})
        },
        153662(e, t, a) {
            "use strict";
            a.d(t, {
                DEFAULT_PILL_BLINKING_STATE: () => u,
                DEFAULT_PILL_SHAPE: () => l,
                DEFAULT_PILL_SIZE: () => c,
                DEFAULT_PILL_TYPE: () => s,
                PillBlinkingState: () => i,
                PillShape: () => r,
                PillSize: () => o,
                PillType: () => n
            });
            var n = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e.Tertiary = "tertiary", e.Quarterly = "quarterly", e.Ghost = "ghost", e
                }({}),
                o = function(e) {
                    return e.Medium = "medium", e.Small = "small", e.XSmall = "xsmall", e
                }({}),
                i = function(e) {
                    return e.Blinking = "blinking", e.Highlighting = "highlighting", e.NotBlinking = "notBlinking", e
                }({}),
                r = function(e) {
                    return e.Square = "square", e.Round = "round", e
                }({});
            const l = "square",
                s = "secondary",
                c = "small",
                u = "notBlinking"
        },
        565208(e, t, a) {
            "use strict";
            a.d(t, {
                DoubleFocusSearch: () => j
            });
            var n = a(413274),
                o = a(779474),
                i = a(587168),
                r = a(841579),
                l = a(804097),
                s = a(87515),
                c = a(514362),
                u = a(356735),
                d = a(661737),
                g = a(580149),
                h = a(375349);
            const m = (0, o.createContext)({
                    currentActivedescendant: void 0,
                    showFocus: !0
                }),
                p = "focused-Lji95nPR",
                v = o.forwardRef((e, t) => {
                    const {
                        id: a,
                        ariaSetSize: i,
                        ariaPosinset: r,
                        isSelected: l,
                        optionElement: s,
                        onClick: c
                    } = e, {
                        currentActivedescendant: u,
                        showFocus: d
                    } = (0, o.useContext)(m);
                    return (0, n.jsx)("div", {
                        role: "option",
                        "aria-setsize": i,
                        "aria-posinset": r,
                        "aria-selected": l,
                        className: u === a && d ? p : "",
                        ref: t,
                        id: a,
                        onClick: c,
                        children: s
                    }, a)
                }),
                f = "pinnedItems-n1l0bAlM";

            function x(e) {
                const {
                    createItem: t,
                    items: a,
                    pinnedItems: u = [],
                    getSearchResults: p,
                    multiselectable: x,
                    onSearchChange: E,
                    onItemChange: k,
                    noOptionsText: T,
                    noOptionsIcon: A,
                    searchPlaceholder: C,
                    searchClearButtonAriaLabel: I,
                    isOnlyPopoverItem: _,
                    isOpen: N,
                    refToSearchElement: y,
                    anchorButtonRef: R,
                    isFocusVisibleInitial: M = !0,
                    searchQueryInitial: w = "",
                    selectItemOnSpace: z = !1,
                    keyDownThrottleMs: L = 0
                } = e, B = (0, o.useId)(), [P, O] = (0, o.useState)(w), [j, F] = (0, o.useState)(M), [D, H] = (0, o.useState)(void 0), U = (0, o.useCallback)(() => O(""), []), K = (0, o.useMemo)(() => (0, i.default)(H, L, {
                    leading: !0,
                    trailing: !1
                }), [L]), Z = (0, d.useSafeMatchMedia)("(hover: hover)"), X = (0, o.useRef)(!1), V = (0, o.useRef)(null), G = (0, g.mergeRefs)([V, y]), W = (0, o.useMemo)(() => S(p && P ? p(a, P) : a, t, P), [t, p, a, P]), q = (0, o.useMemo)(() => S(u, t, P), [t, u, P]), J = (0, o.useMemo)(() => [...q, ...W], [W, q]), Q = J[0] ? .data ? .id, $ = J.length > 0, Y = (0, o.useCallback)(e => {
                    const t = document.getElementById(`${B}_${e}`),
                        a = document.getElementById(B);
                    t && a ? .contains(t) && (0, l.scrollPopoverItemIntoView)(t)
                }, [B]), ee = (0, o.useCallback)(e => {
                    K(e), e && Y(e)
                }, [Y, K]), te = (0, o.useCallback)((e, t) => {
                    const {
                        data: a
                    } = e, o = `${B}_${a.id}`;
                    return (0, n.jsx)(v, {
                        id: o,
                        ariaSetSize: J.length,
                        ariaPosinset: t,
                        isSelected: a.isSelected,
                        optionElement: e.element,
                        onClick: () => {
                            Z && (F(!1), K(a.id), X.current = !0, V.current ? .focus())
                        }
                    }, o)
                }, [Z, B, J.length, K]), ae = (0, o.useMemo)(() => W.map((e, t) => te(e, q.length + t + 1)), [W, q.length, te]), ne = (0, o.useMemo)(() => q.map((e, t) => te(e, t + 1)), [q, te]), oe = ae.length > 0, ie = !!D, re = q.length > 0 ? q.map(e => `${B}_${e.data.id}`).join(" ") : void 0, le = (0, o.useCallback)(e => {
                    const t = {
                        isActive: !ie && oe,
                        onFocus: () => V ? .current ? .focus()
                    };
                    return (0, n.jsx)(m.Provider, {
                        value: {
                            currentActivedescendant: `${B}_${D}`,
                            showFocus: j
                        },
                        children: (0, n.jsxs)("div", {
                            role: "listbox",
                            id: B,
                            "aria-multiselectable": x,
                            "aria-owns": re,
                            children: [(0, n.jsx)(b, { ...t
                            }, "FocusStubTop"), e, (0, n.jsx)(b, { ...t
                            }, "FocusStubBottom")]
                        })
                    })
                }, [D, ie, oe, B, x, re, j]), se = oe ? ae : [(0, n.jsx)(s.NoOptionsPopoverItem, {
                    role: "option",
                    text: T,
                    icon: A,
                    ariaDisabled: !0,
                    ariaSelected: !1
                }, "NoOptionsItem")], ce = (0, n.jsx)(r.SearchPopoverItem, {
                    hideFocusOutline: !0,
                    autoFocus: Z,
                    value: P,
                    clearButtonAriaLabel: I,
                    placeholder: C,
                    inputRef: G,
                    ariaControls: B,
                    ariaExpanded: !0,
                    ariaActiveDescendant: D && Z ? `${B}_${D}` : void 0,
                    ariaLabel: C,
                    role: "combobox",
                    onBlur: () => {
                        X.current = !1, K(void 0)
                    },
                    onChange: e => {
                        O(e), E ? .(e)
                    },
                    onMouseDown: () => {
                        X.current = !0, D || (ee(Q), F(!1))
                    },
                    onMouseUp: () => {
                        X.current = !1
                    },
                    onFocus: e => {
                        if (X.current) return void(X.current = !1);
                        if (!J.length) return;
                        if (!e.relatedTarget) return void ee(Q);
                        const t = e.currentTarget.compareDocumentPosition(e.relatedTarget) & Node.DOCUMENT_POSITION_FOLLOWING ? J[J.length - 1].data.id : Q;
                        ee(t)
                    },
                    onKeyDown: e => {
                        if (j || F(!0), !D) return;
                        const t = (0, h.hashFromEvent)(e),
                            n = z && 32 === t && 0 === P.length;
                        if (13 === t || n) {
                            const t = [...u, ...a].find(e => e.id === D);
                            if (!t) return;
                            k(t, !t.isSelected), e.stopPropagation(), e.preventDefault()
                        }
                        const o = J.findIndex(e => e.data.id === D);
                        if (40 === t) {
                            const t = o === J.length - 1;
                            t ? t && _ && ee(J[0].data.id) : (e.stopPropagation(), e.preventDefault(), ee(J[o + 1].data.id))
                        }
                        if (38 === t) {
                            const t = 0 === o;
                            t ? t && _ && ee(J[J.length - 1].data.id) : (e.stopPropagation(), e.preventDefault(), ee(J[o - 1].data.id))
                        }
                    }
                });
                (0, o.useEffect)(() => {
                    document.activeElement === V.current && ($ ? Q && ee(Q) : K(void 0))
                }, [Q, ee, $, P, K]), (0, o.useEffect)(() => {
                    N || (O(""), E ? .(""), F(!0));
                    const e = R ? .current;
                    if (!e) return;
                    const t = e => {
                        0 !== e.detail && F(N)
                    };
                    return e.addEventListener("click", t), () => {
                        e.removeEventListener("click", t)
                    }
                }, [N, E, R]);
                return {
                    fixedHeader: (0, n.jsxs)(n.Fragment, {
                        children: [ce, ne.length > 0 && (0, n.jsxs)(n.Fragment, {
                            children: [(0, n.jsx)(m.Provider, {
                                value: {
                                    currentActivedescendant: `${B}_${D}`,
                                    showFocus: j
                                },
                                children: (0, n.jsx)("div", {
                                    className: f,
                                    children: ne
                                })
                            }), (0, n.jsx)(c.DividerListItem, {
                                role: "separator"
                            })]
                        })]
                    }),
                    contentWrapper: le,
                    content: se,
                    resetSearch: U
                }
            }

            function S(e, t, a) {
                return e.map((e, n) => {
                    const o = t(e, a, n);
                    return o && {
                        element: o,
                        data: e
                    }
                }).filter(e => !!e)
            }
            const b = ({
                isActive: e,
                onFocus: t
            }) => (0, n.jsx)("div", {
                tabIndex: e ? 0 : -1,
                [u.DATA_IS_POPOVER_ITEM_BUTTON]: e ? "true" : void 0,
                "aria-hidden": !0,
                onFocus: t
            });
            var E = a(221734);
            const k = "chunksContainer-sJf4av7h",
                T = "chunk-sJf4av7h",
                A = "scrollHeightCompensation-sJf4av7h",
                C = 24,
                I = 1440;

            function _(e) {
                const {
                    items: t,
                    scrollTop: a,
                    expectedItemHeight: i = C,
                    scrollContainerClientHeight: r = I,
                    scrollRef: l
                } = e, s = (0, o.useMemo)(() => "function" == typeof r ? r() : r, [r]), c = (0, o.useMemo)(() => {
                    const e = Math.ceil(s / i),
                        a = function(e, t) {
                            if (0 === e.length) return [];
                            const a = [
                                []
                            ];
                            return e.forEach(e => {
                                a[a.length - 1].length === t && a.push([]), a[a.length - 1].push(e)
                            }), a
                        }(t, e),
                        n = a.pop() || [],
                        o = a.pop() || [];
                    return a.push([...o, ...n]), a
                }, [i, t, s]), [u, d] = (0, o.useState)(() => c.map(e => ({
                    height: e.length * i,
                    isMeasured: !1
                }))), g = (0, o.useRef)(0), h = (0, o.useRef)([]), m = (0, o.useMemo)(() => {
                    const e = [0];
                    for (let t = 1; t < u.length; t++) e[t] = u[t - 1].height + e[t - 1];
                    return e
                }, [u]), [p, v] = (0, o.useMemo)(() => {
                    const e = a - g.current,
                        t = e + s,
                        [n, o] = function(e, t, a, n, o) {
                            let i, r = 0,
                                l = e.length - 1;
                            for (; r <= l;) {
                                const t = Math.floor(.5 * (l + r)),
                                    o = a[t];
                                if (o <= n && (t === e.length - 1 || a[t + 1] > n)) {
                                    i = t;
                                    break
                                }
                                o <= n ? r = t + 1 : l = t - 1
                            }
                            const s = i ? ? l;
                            let c = 0;
                            for (let e = s; e >= 0 && o <= a[e] + t[e].height; e--) c = e;
                            return [c, s]
                        }(c, u, m, t, e);
                    return [Math.max(n ? ? 0, 1), Math.min(o ? ? 0, c.length - 2)]
                }, [u, c, m, s, a]), f = (0, o.useCallback)((e, t, a) => {
                    const n = a[t].height - e;
                    0 !== t && !a[t - 1].isMeasured && t !== a.length - 1 && a[t + 1].isMeasured && (g.current += n)
                }, []), x = (0, o.useCallback)(e => t => {
                    if (!t) return;
                    const a = t.scrollHeight;
                    d(t => {
                        const n = t.slice();
                        return n[e].isMeasured = !0, f(a, e, n), n[e].height = a, n
                    })
                }, [f]), S = (0, o.useMemo)(() => new Array(c.length).fill(0).map((e, t) => e => {
                    h.current[t] = e, u[t].isMeasured || x(t)(e)
                }), [u, c.length, x]), b = m[c.length - 1] + u[c.length - 1].height, E = (0, o.useMemo)(() => new MutationObserver(() => {
                    Math.abs(g.current) < 1 || (l.current ? .scrollBy(0, -1 * g.current), g.current = 0)
                }), [l]), T = (0, o.useCallback)(e => {
                    E.disconnect(), e && E.observe(e, {
                        attributes: !0
                    })
                }, [E]), _ = (0, o.useMemo)(() => {
                    const e = (e, t) => (0, n.jsx)(N, {
                        reference: S[t],
                        items: e
                    }, t);
                    if (c.length < 2) return c.map(e);
                    const t = c[0],
                        a = c[c.length - 1],
                        o = m[p] - m[1],
                        i = b - (m[v] + u[v].height) - u[c.length - 1].height,
                        r = c.slice(p, v + 1),
                        l = (0, n.jsx)("div", {
                            style: {
                                height: `${o}px`
                            }
                        }, "topStub"),
                        s = (0, n.jsx)("div", {
                            style: {
                                height: `${i}px`
                            }
                        }, "bottomStub");
                    return [e(t, 0), l, ...r.map((t, a) => e(t, p + a)), s, e(a, c.length - 1)]
                }, [c, m, b, u, p, v, S]);
                return (0, o.useMemo)(() => (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)("div", {
                        className: k,
                        ref: T,
                        style: {
                            "--ui-lib-private-virtualizedItems-internalScrollTop": a - g.current
                        },
                        children: _
                    }), (0, n.jsx)("div", {
                        className: A,
                        style: {
                            "--ui-lib-private-virtualizedItems-expectedScrollHeight": `${b}px`
                        }
                    })]
                }), [T, a, _, b])
            }
            const N = o.memo(y);

            function y(e) {
                const {
                    items: t,
                    reference: a
                } = e;
                return (0, n.jsx)("div", {
                    className: T,
                    ref: a,
                    children: t
                })
            }

            function R(e, t) {
                const {
                    expectedItemHeight: a,
                    scrollContainerClientHeight: i,
                    key: r
                } = t || {}, [l, s] = (0, o.useState)(0), c = (0, o.useCallback)(e => {
                    const t = e.target.scrollTop;
                    s(t)
                }, []), u = (0, o.useRef)(null), d = (0, o.useCallback)(e => {
                    e ? (s(e.scrollTop), u.current = e) : s(0)
                }, []);
                return {
                    children: (0, o.useMemo)(() => (0, n.jsx)(_, {
                        items: e,
                        expectedItemHeight: a,
                        scrollContainerClientHeight: i,
                        scrollTop: l,
                        scrollRef: u
                    }, `${e.length}_${a}_${i}_${r}`), [a, e, r, i, l]),
                    onScroll: c,
                    scrollContainerRef: d
                }
            }
            var M = a(217325);
            const w = "virtualItemsOffset-CLy56AOA";
            (0, M.ignoreOnSSR)(function(e) {
                const {
                    children: t,
                    options: a,
                    wrapContent: o,
                    ...i
                } = e, {
                    children: r,
                    onScroll: l,
                    scrollContainerRef: s
                } = R(t, a);
                return (0, n.jsx)(E.PopoverKeyboardNavigator, { ...i,
                    onScroll: l,
                    scrollRef: s,
                    keyDownThrottleMs: 150,
                    children: (0, n.jsx)("div", {
                        className: w,
                        children: o ? o(r) : r
                    })
                })
            });

            function z(e) {
                const {
                    fixedHeader: t,
                    fixedFooter: a,
                    height: o,
                    width: i,
                    anchored: r,
                    onClose: l,
                    virtualizationOptions: s,
                    isOpen: c,
                    items: u,
                    pinnedItems: d,
                    getSearchResults: g,
                    createItem: h,
                    multiselectable: m,
                    isOnlyPopoverItem: p,
                    noOptionsText: v,
                    searchClearButtonAriaLabel: f,
                    noOptionsIcon: S,
                    onItemChange: b,
                    onSearchChange: k,
                    searchPlaceholder: T,
                    refToSearchElement: A,
                    dataQaId: C,
                    isRtl: I,
                    closeOnScrollOutside: _,
                    placementRules: N,
                    closeOnResizeWindow: y,
                    mobilePositionerStretch: M,
                    contentDecorator: w,
                    selectItemOnSpace: z
                } = e, {
                    fixedHeader: L,
                    contentWrapper: B,
                    content: P
                } = x({
                    isOpen: c,
                    items: u,
                    pinnedItems: d,
                    getSearchResults: g,
                    createItem: h,
                    multiselectable: m,
                    isOnlyPopoverItem: p,
                    noOptionsText: v,
                    searchClearButtonAriaLabel: f,
                    noOptionsIcon: S,
                    onItemChange: b,
                    onSearchChange: k,
                    searchPlaceholder: T,
                    refToSearchElement: A,
                    anchorButtonRef: "element" === r.type ? r.at : void 0,
                    selectItemOnSpace: z,
                    keyDownThrottleMs: 150
                }), O = w ? w(P) : P, {
                    onScroll: j,
                    scrollContainerRef: F,
                    children: D
                } = R(O, s);
                return (0, n.jsx)(E.PopoverKeyboardNavigator, {
                    isOpen: c,
                    fixedHeader: (0, n.jsxs)(n.Fragment, {
                        children: [t, L]
                    }),
                    fixedFooter: a,
                    role: "dialog",
                    width: i,
                    height: o,
                    focusFirstItemOnOpen: !1,
                    anchored: r,
                    onClose: l,
                    onScroll: j,
                    scrollRef: F,
                    dataQaId: C,
                    isRtl: I,
                    closeOnScrollOutside: _,
                    placementRules: N,
                    closeOnResizeWindow: y,
                    mobilePositionerStretch: M,
                    repositionDependencies: [P],
                    children: B(D)
                })
            }

            function L(e) {
                const {
                    fixedHeader: t,
                    fixedFooter: a,
                    height: o,
                    width: i,
                    anchored: r,
                    onClose: l,
                    isOpen: s,
                    items: c,
                    pinnedItems: u,
                    getSearchResults: d,
                    createItem: g,
                    multiselectable: h,
                    isOnlyPopoverItem: m,
                    noOptionsText: p,
                    searchClearButtonAriaLabel: v,
                    noOptionsIcon: f,
                    onItemChange: S,
                    onSearchChange: b,
                    searchPlaceholder: k,
                    refToSearchElement: T,
                    dataQaId: A,
                    isRtl: C,
                    closeOnScrollOutside: I,
                    placementRules: _,
                    closeOnResizeWindow: N,
                    mobilePositionerStretch: y,
                    contentDecorator: R,
                    selectItemOnSpace: M
                } = e, {
                    fixedHeader: w,
                    contentWrapper: z,
                    content: L
                } = x({
                    isOpen: s,
                    items: c,
                    pinnedItems: u,
                    getSearchResults: d,
                    createItem: g,
                    multiselectable: h,
                    isOnlyPopoverItem: m,
                    noOptionsText: p,
                    searchClearButtonAriaLabel: v,
                    noOptionsIcon: f,
                    onItemChange: S,
                    onSearchChange: b,
                    searchPlaceholder: k,
                    refToSearchElement: T,
                    anchorButtonRef: "element" === r.type ? r.at : void 0,
                    selectItemOnSpace: M
                }), B = R ? R(L) : L;
                return (0, n.jsx)(E.PopoverKeyboardNavigator, {
                    isOpen: s,
                    fixedHeader: (0, n.jsxs)(n.Fragment, {
                        children: [t, w]
                    }),
                    fixedFooter: a,
                    role: "dialog",
                    width: i,
                    height: o,
                    focusFirstItemOnOpen: !1,
                    anchored: r,
                    onClose: l,
                    dataQaId: A,
                    isRtl: C,
                    closeOnScrollOutside: I,
                    placementRules: _,
                    closeOnResizeWindow: N,
                    mobilePositionerStretch: y,
                    repositionDependencies: [L],
                    children: z(B)
                })
            }
            const B = "popoverExactWidth-pPcbVkp2",
                P = "popoverMaxWidth-pPcbVkp2",
                O = "popoverHeight-pPcbVkp2";

            function j(e) {
                const {
                    items: t,
                    fixedHeader: a,
                    fixedFooter: o,
                    virtualizationOptions: i,
                    refToSearchElement: r,
                    contentDecorator: l,
                    selectItemOnSpace: s,
                    ...c
                } = e, u = i && t.length >= 200, d = {
                    fixedHeader: a,
                    fixedFooter: o,
                    refToSearchElement: r,
                    height: c.height || {
                        by: "class",
                        className: O
                    },
                    width: u ? {
                        by: "class",
                        className: B
                    } : c.width ? ? {
                        by: "class",
                        className: P
                    },
                    items: t,
                    selectItemOnSpace: s,
                    isOnlyPopoverItem: !a && !o
                };
                return u ? (0, n.jsx)(z, { ...c,
                    ...d,
                    virtualizationOptions: i,
                    contentDecorator: l
                }) : (0, n.jsx)(L, { ...c,
                    ...d,
                    contentDecorator: l
                })
            }
        },
        651093(e, t, a) {
            "use strict";
            a.d(t, {
                PopoverHighlightedText: () => r
            });
            var n = a(413274),
                o = (a(779474), a(394197)),
                i = a(721607);

            function r(e) {
                const {
                    textParts: t,
                    selected: a
                } = e;
                return t ? "string" == typeof t ? (0, n.jsx)(n.Fragment, {
                    children: t
                }) : (0, n.jsx)("span", {
                    children: (0, n.jsx)(o.HighlightedText, {
                        hightlightedParts: t,
                        highlightClassname: a ? i.default.highlightedSelected : i.default.highlighted
                    })
                }) : null
            }
        },
        633(e, t, a) {
            "use strict";
            a.d(t, {
                InputPopoverItem: () => c
            });
            var n = a(413274),
                o = (a(779474), a(775428)),
                i = a(813588),
                r = a(356735),
                l = a(380250),
                s = a(197559);

            function c(e) {
                const {
                    autoFocus: t,
                    inputRef: a,
                    value: c,
                    onChange: u,
                    onClick: d,
                    ariaControls: g,
                    onKeyDown: h,
                    placeholder: m,
                    endSlot: p,
                    startSlot: v,
                    ariaLabel: f,
                    ariaLabelledby: x,
                    ariaExpanded: S,
                    id: b,
                    tabIndex: E,
                    role: k,
                    ariaActiveDescendant: T,
                    hideFocusOutline: A,
                    dataQaId: C,
                    onBlur: I,
                    onFocus: _,
                    onMouseDown: N,
                    onMouseUp: y,
                    stretch: R = !0,
                    ...M
                } = e, w = M, {
                    isAnchorPositioner: z
                } = (0, l.usePositionerContext)();
                return (0, n.jsx)("div", {
                    className: s.default.inputWrapper,
                    "data-qa-id": (0, i.dataQaIds)("ui-lib-Input", C),
                    children: (0, n.jsx)(o.Input, {
                        type: "text",
                        disableStretch: !R,
                        disableFocusRing: A,
                        size: z ? o.InputSize.Small : o.InputSize.Medium,
                        value: c,
                        inputRef: a,
                        id: b,
                        tabIndex: E,
                        startSlot: v,
                        endSlot: p,
                        ariaControls: g,
                        ariaLabelledby: x,
                        ariaLabel: f,
                        ariaExpanded: S,
                        placeholder: m,
                        autoFocus: t,
                        onChange: u,
                        containerOnClick: d,
                        inputOnKeyDown: h,
                        autoComplete: "off",
                        ariaAutocomplete: "none",
                        autoCorrect: "off",
                        autoCapitalize: "off",
                        role: k,
                        inputOnBlur: I,
                        inputOnFocus: _,
                        ariaActivedescendant: T,
                        containerOnMouseDown: N,
                        containerOnMouseUp: y,
                        dataAttributes: { ...w,
                            [r.DATA_IS_POPOVER_ITEM_BUTTON]: "true",
                            "data-qa-id": (0, i.dataQaIds)("ui-lib-Input-input", C ? `${C}-input` : void 0)
                        }
                    })
                })
            }
        },
        87515(e, t, a) {
            "use strict";
            a.d(t, {
                NoOptionsPopoverItem: () => r
            });
            var n = a(413274),
                o = (a(779474), a(983065)),
                i = a(530709);

            function r(e) {
                const {
                    text: t,
                    icon: a,
                    role: r,
                    ariaSelected: l,
                    ariaDisabled: s
                } = e;
                return (0, n.jsxs)("div", {
                    role: r,
                    "aria-selected": l,
                    "aria-disabled": s,
                    className: i.default.emptyStateContainer,
                    children: [(0, n.jsx)(o.BlockIcon, {
                        icon: a
                    }), (0, n.jsx)("div", {
                        className: i.default.emptyStateText,
                        children: t
                    })]
                })
            }
        },
        841579(e, t, a) {
            "use strict";
            a.d(t, {
                SearchPopoverItem: () => d
            });
            var n = a(413274),
                o = a(779474),
                i = a(983065),
                r = a(859478),
                l = a(633),
                s = a(251063),
                c = a.n(s),
                u = a(983413);

            function d(e) {
                const t = (0, o.useId)(),
                    {
                        autoFocus: a,
                        inputRef: s,
                        value: d,
                        onChange: g,
                        ariaControls: h,
                        onKeyDown: m,
                        placeholder: p,
                        ariaLabel: v,
                        ariaLabelledby: f,
                        clearButtonAriaLabel: x,
                        id: S = t,
                        ...b
                    } = e,
                    E = d ? (0, n.jsx)(r.EndSlot, {
                        icon: !0,
                        interactive: !0,
                        children: (0, n.jsx)("div", {
                            role: x ? "button" : "none",
                            "aria-label": x,
                            "aria-controls": S,
                            onClick: () => {
                                g ? .("")
                            },
                            children: (0, n.jsx)(i.BlockIcon, {
                                icon: c()
                            })
                        })
                    }) : null;
                return (0, n.jsx)("div", {
                    className: u.default.wrapper,
                    children: (0, n.jsx)(l.InputPopoverItem, {
                        value: d,
                        autoFocus: a,
                        inputRef: s,
                        onChange: e => {
                            g ? .(e.target.value)
                        },
                        onKeyDown: m,
                        ariaControls: h,
                        endSlot: E,
                        ariaLabelledby: f,
                        ariaLabel: v,
                        placeholder: p,
                        stretch: !0,
                        id: S,
                        ...b
                    })
                })
            }
        },
        806197(e, t, a) {
            "use strict";
            a.d(t, {
                useTabsMainHandlers: () => x
            });
            var n = a(779474);
            a(413274), a(914487);
            const o = n.createContext({
                children: {},
                setIsReady: () => {}
            });
            var i = a(297018),
                r = a(814224),
                l = a(94316),
                s = a(696896),
                c = a(732630),
                u = a(669641),
                d = a(809436),
                g = a(661737);
            var h = a(915922),
                m = a(406492),
                p = a(222216),
                v = a(652832),
                f = a(209082);

            function x(e, t, a) {
                const {
                    id: x,
                    items: S,
                    activationType: b,
                    orientation: E = c.TabsOrientation.Horizontal,
                    disabled: k,
                    onActivate: T,
                    isActive: A,
                    overflowBehaviour: C,
                    enableActiveStateStyles: I,
                    tablistLabelId: _,
                    tablistLabel: N,
                    preventDefaultIfKeyboardActionHandled: y,
                    stopPropagationIfKeyboardActionHandled: R,
                    keyboardNavigationLoop: M,
                    defaultKeyboardFocus: w,
                    focusableItemAttributes: z
                } = t, L = (0, u.useMobileTouchState)(), B = function(e) {
                    const t = (0, g.useSafeMatchMedia)(d["media-mf-phone-landscape"], !0),
                        a = (0, u.useMobileTouchState)();
                    return e ? ? (a || !t ? c.TabsOverflowBehaviour.Scroll : c.TabsOverflowBehaviour.Collapse)
                }(C), P = (0, n.useRef)(!1), O = (0, n.useCallback)(e => e.id, []), j = I ? ? !L, F = function() {
                    const {
                        setIsReady: e,
                        children: t
                    } = (0, n.useContext)(o), a = (0, n.useRef)((0, n.useId)());
                    return t[a.current] || (t[a.current] = {
                        isReady: !1
                    }), (0, n.useCallback)(() => {
                        t[a.current].isReady = !0, e(Object.values(t).every(e => e.isReady))
                    }, [t, e])
                }(), {
                    visibleItems: D,
                    hiddenItems: H,
                    containerRefCallback: U,
                    innerContainerRefCallback: K,
                    moreButtonRef: Z,
                    setItemRef: X,
                    itemsMeasurements: V
                } = (0, h.useCollapsible)(S, O, A), G = (0, l.usePrevious)(V.current ? .containerWidth) ? ? 0, W = (0, i.useIsNonFirstRender)(), q = V.current ? .containerWidth ? ? 0;
                let J = !1;
                V.current && W && (J = function(e, t, a, n, o) {
                    if (n !== c.TabsOverflowBehaviour.Collapse) return !0;
                    const i = function(e, t, a) {
                            const n = e.filter(e => t.find(t => t.id === e[0]));
                            return t.length > 0 ? n[0][1] + a : 0
                        }(Array.from(e.widthsMap.entries()), t, o),
                        r = e.moreButtonWidth ? ? 0;
                    let l = function(e, t) {
                        return e.reduce((e, a) => e + (t.get(a.id) ? ? 0), 0)
                    }(a, e.widthsMap);
                    return l += t.length > 0 ? r : 0,
                        function(e, t, a, n) {
                            return 0 !== e ? t - a < e && t - a > n : a < t
                        }(i, e.containerWidth, l, o)
                }(V.current, H, D, B, a.gap ? ? 0) || 0 === q);
                const Q = (0, r.useResizeObserver)(([e]) => {
                        requestAnimationFrame(() => {
                            W && J && e.contentRect.width === G && F()
                        })
                    }),
                    $ = B === c.TabsOverflowBehaviour.Collapse ? D : S,
                    Y = (0, n.useMemo)(() => B === c.TabsOverflowBehaviour.Collapse ? H : [], [B, H]),
                    ee = (0, n.useCallback)(e => Y.includes(e), [Y]),
                    {
                        isOpened: te,
                        open: ae,
                        close: ne,
                        onButtonClick: oe
                    } = (0, p.useDisclosure)({
                        id: x,
                        disabled: k
                    }),
                    {
                        tabsBindings: ie,
                        tablistBinding: re,
                        scrollWrapBinding: le,
                        onActivate: se,
                        onHighlight: ce,
                        isHighlighted: ue
                    } = (0, m.useTabs)({
                        id: x,
                        items: [...$, ...Y],
                        activationType: b,
                        orientation: E,
                        disabled: k,
                        tablistLabelId: _,
                        tablistLabel: N,
                        preventDefaultIfKeyboardActionHandled: y,
                        scrollIntoViewOptions: a.scrollIntoViewOptions,
                        onActivate: T,
                        isActive: A,
                        isCollapsed: ee,
                        isRtl: a.isRtl,
                        isDisclosureOpened: te,
                        isRadioGroup: a.isRadioGroup,
                        stopPropagationIfKeyboardActionHandled: R,
                        keyboardNavigationLoop: M,
                        defaultKeyboardFocus: w,
                        focusableItemAttributes: z
                    }),
                    de = Y.find(ue),
                    ge = (0, n.useCallback)(() => {
                        const e = S.find(A);
                        e && ce(e)
                    }, [ce, A, S]),
                    he = (0, n.useCallback)(() => {
                        ne(), ge(), P.current = !0
                    }, [ne, ge]),
                    me = (0,
                        n.useCallback)(() => {
                        de && (se(de), ce(de, 250))
                    }, [se, ce, de]);
                le.ref = (0, v.useMergedRefs)([Q, le.ref, U]), re.ref = (0, v.useMergedRefs)([re.ref, K]), re.onKeyDown = (0, s.createSafeMulticastEventHandler)((0, f.useKeyboardEventHandler)([(0, f.useKeyboardClose)(te, he), (0, f.useKeyboardActionHandler)([13, 32], me, (0, n.useCallback)(() => Boolean(de), [de]))], y), re.onKeyDown);
                const pe = (0, n.useCallback)(e => {
                        P.current = !0, oe(e)
                    }, [P, oe]),
                    ve = (0, n.useCallback)(e => {
                        e && se(e)
                    }, [se]);
                return (0, n.useEffect)(() => {
                    P.current ? P.current = !1 : de && !te ? ae() : !de && te && ne()
                }, [de, te, ae, ne]), {
                    enableActiveStateStyles: j,
                    moreButtonRef: Z,
                    setItemRef: X,
                    getBindings: e => ie.find(t => t.id === e.id),
                    handleMoreButtonClick: pe,
                    handleCollapsedItemClick: ve,
                    scrollWrapBinding: le,
                    overflowBehaviour: B,
                    tablistBinding: re,
                    visibleTabs: $,
                    hiddenTabs: Y,
                    handleActivate: se,
                    isMobileTouch: L,
                    getItemId: O,
                    isDisclosureOpened: te,
                    isHighlighted: ue,
                    closeDisclosure: ne
                }
            }
        },
        411921(e, t, a) {
            "use strict";
            a.d(t, {
                getLinearKeyboardNavigation: () => s
            });
            var n = a(201181),
                o = a(448907),
                i = a(342126),
                r = a(633965),
                l = a(375349);

            function s(e, t = {}) {
                const {
                    focusNext: a,
                    focusPrev: s,
                    focusFirst: c,
                    focusLast: u
                } = (0, n.getSelectorKeyboardNavigation)(e, t.allowNestedFocusable), d = { ...t.horizontal ? {
                        39: a,
                        37: s
                    } : {
                        40: a,
                        38: s
                    },
                    ...t.handleHomeEnd ? {
                        36: c,
                        35: u
                    } : {}
                };
                return {
                    onFocus: function(a) {
                        const n = a.currentTarget;
                        a.target === n && function(a) {
                            const n = (0, o.getSelectorTreeWalker)(a, e).nextNode();
                            n && (0, i.isHTMLOrSVGElement)(n) && n !== a && n.focus(t.focusOptions)
                        }(n)
                    },
                    onKeyDown: function(e) {
                        const a = (0, r.flipArrowsOnRtl)((0, l.hashFromEvent)(e), t.isRtl),
                            n = e.currentTarget,
                            o = e.target;
                        if (!(o instanceof Node)) return;
                        if (!n.contains(o)) return;
                        const i = d[a];
                        if (i) {
                            e.preventDefault();
                            const a = i ? .(n, t.focusOptions);
                            a && e.stopPropagation()
                        }
                    }
                }
            }
        },
        633965(e, t, a) {
            "use strict";
            a.d(t, {
                flipArrowsOnRtl: () => o
            });
            var n = a(375349);

            function o(e, t) {
                if (!t) return e;
                const a = e & n.Hardcode.KeyCode,
                    o = e & ~n.Hardcode.KeyCode;
                return 37 === a ? 39 + o : 39 === a ? 37 + o : e
            }
        },
        449872(e, t, a) {
            "use strict";

            function n(e) {
                0
            }
            a.d(t, {
                checkNoExtraProps: () => n
            })
        },
        198633(e, t, a) {
            "use strict";
            a.d(t, {
                isAsciiOnly: () => o,
                matchAll: () => r,
                regexpEscape: () => i
            });
            const n = /^[\u0000-\u007f]*$/;

            function o(e) {
                return n.test(e)
            }

            function i(e) {
                return e.replace(/[!-/[-^{-}?]/g, "\\$&")
            }

            function r(e, t) {
                const a = [];
                let n = t.exec(e);
                for (; null !== n;) a.push(n), n = t.exec(e);
                return a
            }
        },
        621832(e, t, a) {
            "use strict";
            a.d(t, {
                IconSlotWrapper: () => s,
                IconSlotWrapperSize: () => l
            });
            var n = a(413274),
                o = (a(779474), a(914487)),
                i = a.n(o);
            const r = {
                iconWrapper: "iconWrapper-NQV2VBnM",
                small: "small-NQV2VBnM",
                medium: "medium-NQV2VBnM"
            };
            var l = function(e) {
                return e.Small = "small", e.Medium = "medium", e
            }({});

            function s(e) {
                const {
                    children: t,
                    size: a = "medium"
                } = e;
                return (0, n.jsx)("div", {
                    className: i()(r.iconWrapper, r[a]),
                    children: t
                })
            }
        },
        251063(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5.53 4.47 4.47 5.53 7.94 9l-3.47 3.47 1.06 1.06L9 10.06l3.47 3.47 1.06-1.06L10.06 9l3.47-3.47-1.06-1.06L9 7.94 5.53 4.47Z"/></svg>'
        },
        576493(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm0-9.04L6.04 5 5 6.04 7.96 9 5 11.96 6.04 13 9 10.04 11.96 13 13 11.96 10.04 9 13 6.04 11.96 5 9 7.96Z"/></svg>'
        },
        412333(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M11.22 5h9.56c.59 0 .96 0 1.25.02.28.03.38.07.43.1a1 1 0 0 1 .43.42c.02.05.06.15.09.43.02.29.02.66.02 1.25v9.56c0 .59 0 .96-.02 1.25-.03.28-.07.38-.1.43a1 1 0 0 1-.42.43c-.05.02-.15.06-.43.09-.29.02-.66.02-1.25.02H20v-7.78c0-1.14 0-1.7-.23-2.14a2 2 0 0 0-.85-.85C18.5 8 17.92 8 16.78 8H9v-.78c0-.59 0-.96.02-1.25.03-.28.07-.38.1-.43a1 1 0 0 1 .42-.43c.05-.02.15-.06.43-.09.29-.02.66-.02 1.25-.02ZM8 8v-.78c0-1.14 0-1.7.23-2.14a2 2 0 0 1 .85-.85C9.5 4 10.08 4 11.22 4h9.56c1.14 0 1.7 0 2.14.23a2 2 0 0 1 .85.85c.23.43.23 1 .23 2.14v9.56c0 1.14 0 1.7-.23 2.14a2 2 0 0 1-.85.85c-.43.23-1 .23-2.14.23H20v.78c0 1.14 0 1.7-.23 2.14a2 2 0 0 1-.85.85c-.43.23-1 .23-2.14.23H7.22c-1.14 0-1.7 0-2.14-.23a2 2 0 0 1-.85-.85C4 22.5 4 21.92 4 20.78v-9.56c0-1.14 0-1.7.23-2.14a2 2 0 0 1 .85-.85C5.5 8 6.08 8 7.22 8H8Zm8.35 5.36-5.15 5-.35.34-.35-.34-2.85-2.76.7-.72 2.5 2.42 4.8-4.66.7.72ZM7.22 9h9.56c.59 0 .96 0 1.25.02.28.03.38.07.43.1a1 1 0 0 1 .43.42c.02.05.06.15.09.43.02.29.02.66.02 1.25v9.56c0 .59 0 .96-.02 1.25-.03.28-.07.38-.1.43a1 1 0 0 1-.42.43c-.05.02-.15.06-.43.09-.29.02-.66.02-1.25.02H7.22c-.59 0-.96 0-1.25-.02a1.14 1.14 0 0 1-.43-.1 1 1 0 0 1-.43-.42 1.14 1.14 0 0 1-.09-.43C5 21.74 5 21.37 5 20.78v-9.56c0-.59 0-.96.02-1.25.03-.28.07-.38.1-.43a1 1 0 0 1 .42-.43c.05-.02.15-.06.43-.09C6.26 9 6.63 9 7.22 9Z"/></svg>'
        },
        786268(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="m14.078 7.827-.99-1.128L9 10.29 4.911 6.7l-.99 1.128L9 12.285z"/></svg>'
        },
        107777(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="m13.33 7.376-4.329 3.788-4.33-3.788.66-.752L9 9.836l3.67-3.212z"/></svg>'
        },
        52671(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M12.182 4a8.18 8.18 0 0 1 6.29 13.412l5.526 5.525-1.06 1.06-5.527-5.525A8.182 8.182 0 1 1 12.181 4m0 1.5a6.681 6.681 0 1 0 0 13.363 6.681 6.681 0 0 0 0-13.363"/></svg>'
        },
        594230(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18"><path fill="currentColor" d="M12.92 1.92 5.85 9l7.07 7.08-.84.84-7.5-7.5L4.15 9l.43-.42 7.5-7.5z"/></svg>'
        },
        255516(e) {
            "use strict";
            e.exports = JSON.parse('{"us":{"title":"USA","screenerName":"america","screenerTimezone":"America/New_York","defaultExchange":"US","exchangesForHotlist":["AMEX","NASDAQ","NYSE","OTC","US"],"exchangesStocks":["NASDAQ","NYSE","NYSE ARCA","OTC"],"group":"North America","marketRoute":"usa/"},"ae":{"title":"United Arab Emirates","screenerName":"uae","screenerTimezone":"Asia/Dubai","defaultExchange":"ADX","exchangesForHotlist":["DFM","ADX"],"exchangesStocks":["DFM","ADX","NASDAQDUBAI"],"group":"Middle East / Africa","marketRoute":"uae/"},"ar":{"title":"Argentina","screenerName":"argentina","screenerTimezone":"America/Argentina/Buenos_Aires","exchangesForHotlist":["BCBA"],"exchangesStocks":["BYMA","BCBA"],"defaultExchange":"BCBA","group":"Mexico and South America","marketRoute":"argentina/"},"at":{"title":"Austria","screenerName":"austria","screenerTimezone":"Europe/Vienna","exchangesForHotlist":["VIE"],"exchangesStocks":["VIE"],"defaultExchange":"VIE","group":"Europe","marketRoute":"austria/"},"au":{"title":"Australia","screenerName":"australia","screenerTimezone":"Australia/Sydney","exchangesStocks":["ASX"],"group":"Asia / Pacific","marketRoute":"australia/"},"bd":{"title":"Bangladesh","screenerName":"bangladesh","screenerTimezone":"Asia/Dhaka","exchangesStocks":["DSEBD"],"exchangesForHotlist":["DSEBD"],"group":"Asia / Pacific","marketRoute":"bangladesh/"},"be":{"title":"Belgium","screenerName":"belgium","screenerTimezone":"Europe/Brussels","exchangesForHotlist":["EURONEXT_BRU"],"exchangesStocks":["EURONEXTBRU"],"defaultExchange":"EURONEXT_BRU","group":"Europe","marketRoute":"belgium/"},"bh":{"title":"Bahrain","screenerName":"bahrain","screenerTimezone":"Asia/Bahrain","exchangesStocks":["BAHRAIN"],"group":"Middle East / Africa","marketRoute":"bahrain/"},"br":{"title":"Brazil","screenerName":"brazil","screenerTimezone":"America/Sao_Paulo","exchangesStocks":["BMFBOVESPA"],"group":"Mexico and South America","marketRoute":"brazil/"},"bg":{"title":"Bulgaria","screenerName":"bulgaria","screenerTimezone":"Europe/Sofia","exchangesStocks":["BSESOF"],"group":"Europe","marketRoute":"bulgaria/"},"ca":{"title":"Canada","screenerName":"canada","screenerTimezone":"America/Toronto","exchangesStocks":["TSX","TSXV","CSE","NEO"],"group":"North America","marketRoute":"canada/"},"ch":{"title":"Switzerland","screenerName":"switzerland","screenerTimezone":"Europe/Zurich","exchangesStocks":["SIX","BX"],"group":"Europe","marketRoute":"switzerland/"},"cl":{"title":"Chile","screenerName":"chile","screenerTimezone":"America/Santiago","exchangesStocks":["BCS"],"group":"Mexico and South America","marketRoute":"chile/"},"cn":{"title":"Mainland China","tvLocale":"zh_CN","screenerName":"china","screenerTimezone":"Asia/Hong_Kong","exchangesForHotlist":["SSE","SZSE"],"exchangesStocks":["SSE","SZSE","SHFE","ZCE","CFFEX"],"group":"Asia / Pacific","marketRoute":"china/"},"co":{"title":"Colombia","screenerName":"colombia","screenerTimezone":"America/Bogota","exchangesStocks":["BVC"],"group":"Mexico and South America","marketRoute":"colombia/"},"hr":{"title":"Croatia","screenerName":"croatia","screenerTimezone":"Europe/Zagreb","exchangesStocks":["ZSE"],"exchangesForHotlist":["ZSE"],"defaultExchange":"ZSE","group":"Europe","marketRoute":"croatia/"},"cy":{"title":"Cyprus","screenerName":"cyprus","screenerTimezone":"Europe/Cyprus","exchangesStocks":["CSECY"],"exchangesForHotlist":["CSECY"],"group":"Europe","marketRoute":"cyprus/"},"cz":{"title":"Czech Republic","screenerName":"czech","screenerTimezone":"Europe/Czech","exchangesStocks":["PSECZ"],"exchangesForHotlist":["PSECZ"],"group":"Europe","marketRoute":"czech/"},"de":{"title":"Germany","tvLocale":"de_DE","screenerName":"germany","screenerTimezone":"Europe/Berlin","defaultExchange":"XETR","exchangesStocks":["FWB","SWB","XETR","DUS","HAM","HAN","MUN","TRADEGATE","LS","LSX","GETTEX"],"exchangesForHotlist":["FWB","SWB","XETR","DUS","HAM","HAN","MUN","TRADEGATE","LS","LSX"],"group":"Europe","marketRoute":"germany/"},"dk":{"title":"Denmark","screenerName":"denmark","screenerTimezone":"Europe/Copenhagen","exchangesStocks":["OMXCOP"],"group":"Europe","marketRoute":"denmark/"},"ee":{"title":"Estonia","screenerName":"estonia","screenerTimezone":"Europe/Tallinn","exchangesStocks":["OMXTSE"],"group":"Europe","marketRoute":"estonia/"},"eg":{"title":"Egypt","screenerName":"egypt","screenerTimezone":"Africa/Cairo","exchangesStocks":["EGX"],"group":"Middle East / Africa","marketRoute":"egypt/"},"es":{"title":"Spain","screenerName":"spain","screenerTimezone":"Europe/Madrid","exchangesStocks":["BME"],"group":"Europe","marketRoute":"spain/"},"eu":{"title":"European Union","screenerName":"euronext","screenerTimezone":"Europe/Paris","exchangesForHotlist":[],"exchangesStocks":["EURONEXT","EURONEXTCOMM"],"group":"Europe"},"fi":{"title":"Finland","screenerName":"finland","screenerTimezone":"Europe/Helsinki","exchangesStocks":["OMXHEX"],"group":"Europe","marketRoute":"finland/"},"fr":{"title":"France","screenerName":"france","screenerTimezone":"Europe/Paris","exchangesForHotlist":["EURONEXT_PAR"],"exchangesStocks":["EURONEXTPAR"],"defaultExchange":"EURONEXT_PAR","group":"Europe","marketRoute":"france/"},"ge":{"title":"Georgia"},"gr":{"title":"Greece","screenerName":"greece","screenerTimezone":"Europe/Athens","exchangesStocks":["ATHEX"],"group":"Europe","marketRoute":"greece/"},"hk":{"title":"Hong Kong, China","screenerName":"hongkong","screenerTimezone":"Asia/Hong_Kong","exchangesStocks":["HKEX"],"group":"Asia / Pacific","marketRoute":"hong-kong/"},"hu":{"title":"Hungary","screenerName":"hungary","screenerTimezone":"Europe/Budapest","exchangesStocks":["BET"],"exchangesForHotlist":["BET"],"defaultExchange":"BET","group":"Europe","marketRoute":"hungary/"},"id":{"title":"Indonesia","screenerName":"indonesia","screenerTimezone":"Asia/Jakarta","exchangesStocks":["IDX"],"group":"Asia / Pacific","marketRoute":"indonesia/"},"ie":{"title":"Ireland","screenerName":"ireland","screenerTimezone":"Europe/Dublin","exchangesStocks":["EURONEXTDUB"],"group":"Europe","marketRoute":"ireland/"},"il":{"title":"Israel","tvLocale":"he_IL","screenerName":"israel","screenerTimezone":"Asia/Jerusalem","exchangesStocks":["TASE"],"group":"Middle East / Africa","marketRoute":"israel/"},"in":{"title":"India","screenerName":"india","screenerTimezone":"Asia/Kolkata","exchangesStocks":["BSE","NSE"],"group":"Asia / Pacific","marketRoute":"india/"},"ir":{"title":"Iran"},"is":{"title":"Iceland","screenerName":"iceland","screenerTimezone":"Atlantic/Reykjavik","exchangesStocks":["OMXICE"],"group":"Europe","marketRoute":"iceland/"},"it":{"title":"Italy","screenerName":"italy","screenerTimezone":"Europe/Rome","exchangesForHotlist":["MIL","EUROTLX"],"exchangesStocks":["MIL","EUROTLX"],"group":"Europe","marketRoute":"italy/"},"jp":{"title":"Japan","tvLocale":"ja","screenerName":"japan","screenerTimezone":"Asia/Tokyo","defaultExchange":"TSE","exchangesForHotlist":["NAG","TSE"],"exchangesStocks":["TSE","NAG","FSE","SAPSE"],"group":"Asia / Pacific","marketRoute":"japan/"},"ke":{"title":"Kenya","screenerName":"kenya","screenerTimezone":"Africa/Nairobi","exchangesStocks":["NSEKE"],"group":"Middle East / Africa","marketRoute":"kenya/"},"kp":{"title":"North Korea"},"kr":{"title":"South Korea","tvLocale":"kr","screenerName":"korea","screenerTimezone":"Asia/Seoul","exchangesStocks":["KRX"],"group":"Asia / Pacific","marketRoute":"korea/"},"kw":{"title":"Kuwait","screenerName":"kuwait","screenerTimezone":"Asia/Kuwait","exchangesStocks":["KSE"],"group":"Middle East / Africa","marketRoute":"kuwait/"},"lk":{"title":"Sri Lanka","screenerName":"srilanka","screenerTimezone":"Asia/Colombo","exchangesStocks":["CSELK"],"group":"Asia / Pacific","marketRoute":"sri-lanka/"},"lt":{"title":"Lithuania","screenerName":"lithuania","screenerTimezone":"Europe/Vilnius","exchangesStocks":["OMXVSE"],"group":"Europe","marketRoute":"lithuania/"},"lv":{"title":"Latvia","screenerName":"latvia","screenerTimezone":"Europe/Riga","exchangesStocks":["OMXRSE"],"group":"Europe","marketRoute":"latvia/"},"lu":{"title":"Luxembourg","screenerName":"luxembourg","screenerTimezone":"Europe/Luxembourg","exchangesStocks":["LUXSE"],"exchangesForHotlist":["LUXSE"],"defaultExchange":"LUXSE","group":"Europe","marketRoute":"luxembourg/"},"mx":{"title":"Mexico","screenerName":"mexico","screenerTimezone":"America/Mexico_City","exchangesStocks":["BMV","BIVA"],"group":"Mexico and South America","marketRoute":"mexico/"},"ma":{"title":"Morocco","screenerName":"morocco","screenerTimezone":"Africa/Morocco","exchangesStocks":["CSEMA"],"exchangesForHotlist":["CSEMA"],"group":"Middle East / Africa","marketRoute":"morocco/"},"my":{"title":"Malaysia","tvLocale":"ms_MY","screenerName":"malaysia","screenerTimezone":"Asia/Singapore","exchangesStocks":["MYX"],"group":"Asia / Pacific","marketRoute":"malaysia/"},"ng":{"title":"Nigeria","screenerName":"nigeria","screenerTimezone":"Africa/Lagos","exchangesStocks":["NSENG"],"group":"Middle East / Africa","marketRoute":"nigeria/"},"nl":{"title":"Netherlands","screenerName":"netherlands","screenerTimezone":"Europe/Amsterdam","exchangesForHotlist":["EURONEXT_AMS"],"exchangesStocks":["EURONEXTAMS"],"defaultExchange":"EURONEXT_AMS","group":"Europe","marketRoute":"netherlands/"},"no":{"title":"Norway","screenerName":"norway","screenerTimezone":"Europe/Oslo","exchangesForHotlist":["OSL"],"exchangesStocks":["EURONEXTOSE"],"defaultExchange":"OSL","group":"Europe","marketRoute":"norway/"},"nz":{"title":"New Zealand","screenerName":"newzealand","screenerTimezone":"Pacific/Auckland","exchangesStocks":["NZX"],"group":"Asia / Pacific","marketRoute":"new-zealand/"},"om":{"title":"Oman","screenerName":"oman","screenerTimezone":"Asia/Muscat","exchangesStocks":["MSX"],"group":"Middle East / Africa","marketRoute":"oman/"},"pe":{"title":"Peru","screenerName":"peru","screenerTimezone":"America/Lima","exchangesStocks":["BVL"],"group":"Mexico and South America","marketRoute":"peru/"},"ph":{"title":"Philippines","screenerName":"philippines","screenerTimezone":"Philippines/Manila","exchangesStocks":["PSE"],"group":"Asia / Pacific","marketRoute":"philippines/"},"pk":{"title":"Pakistan","screenerName":"pakistan","screenerTimezone":"Asia/Karachi","exchangesForHotlist":["PSX"],"exchangesStocks":["PSX"],"defaultExchange":"PSX","group":"Asia / Pacific","marketRoute":"pakistan/"},"pl":{"title":"Poland","screenerName":"poland","screenerTimezone":"Europe/Warsaw","exchangesStocks":["GPW","NEWCONNECT"],"group":"Europe","marketRoute":"poland/"},"pt":{"title":"Portugal","screenerName":"portugal","screenerTimezone":"Europe/Lisbon","exchangesForHotlist":["EURONEXT_LIS"],"exchangesStocks":["EURONEXTLIS"],"defaultExchange":"EURONEXT_LIS","group":"Europe","marketRoute":"portugal/"},"qa":{"title":"Qatar","screenerName":"qatar","screenerTimezone":"Asia/Qatar","exchangesStocks":["QSE"],"group":"Middle East / Africa","marketRoute":"qatar/"},"ro":{"title":"Romania","screenerName":"romania","screenerTimezone":"Europe/Bucharest","exchangesStocks":["BVB"],"exchangesForHotlist":["BVB"],"defaultExchange":"BVB","group":"Europe","marketRoute":"romania/"},"rs":{"title":"Serbia","screenerName":"serbia","screenerTimezone":"Europe/Belgrade","exchangesStocks":["BELEX"],"group":"Europe","marketRoute":"serbia/"},"ru":{"title":"Russia","screenerName":"russia","screenerTimezone":"Europe/Moscow","exchangesStocks":["RUS"],"group":"Europe","marketRoute":"russia/"},"sa":{"title":"Saudi Arabia","tvLocale":"ar_AE","screenerName":"ksa","screenerTimezone":"Asia/Riyadh","exchangesStocks":["TADAWUL"],"group":"Middle East / Africa","marketRoute":"ksa/"},"se":{"title":"Sweden","screenerName":"sweden","screenerTimezone":"Europe/Stockholm","exchangesStocks":["NGM","OMXSTO"],"exchangesForHotlist":["NGM","OMXSTO"],"group":"Europe","marketRoute":"sweden/"},"sg":{"title":"Singapore","screenerName":"singapore","screenerTimezone":"Asia/Singapore","exchangesStocks":["SGX"],"group":"Asia / Pacific","marketRoute":"singapore/"},"sk":{"title":"Slovakia","screenerName":"slovakia","screenerTimezone":"Europe/Bratislava","exchangesStocks":["BSSE"],"group":"Europe","marketRoute":"slovakia/"},"si":{"title":"Slovenia","screenerName":"slovenia","screenerTimezone":"Europe/Ljubljana","exchangesStocks":["LJSE"],"exchangesForHotlist":["LJSE"],"defaultExchange":"LJSE","group":"Europe","marketRoute":"slovenia/"},"th":{"title":"Thailand","tvLocale":"th_TH","screenerName":"thailand","screenerTimezone":"Asia/Bangkok","exchangesStocks":["SET"],"group":"Asia / Pacific","marketRoute":"thailand/"},"tn":{"title":"Tunisia","screenerName":"tunisia","screenerTimezone":"Africa/Tunis","exchangesStocks":["BVMT"],"group":"Middle East / Africa","marketRoute":"tunisia/"},"tr":{"title":"Turkey","screenerName":"turkey","screenerTimezone":"Europe/Istanbul","exchangesStocks":["BIST"],"group":"Europe","marketRoute":"turkey/"},"tw":{"title":"Taiwan, China","tvLocale":"zh_TW","screenerName":"taiwan","screenerTimezone":"Asia/Taipei","exchangesStocks":["TWSE","TPEX"],"group":"Asia / Pacific","marketRoute":"taiwan/"},"gb":{"title":"United Kingdom","screenerName":"uk","screenerTimezone":"Europe/London","defaultExchange":"LSE","exchangesStocks":["LSE","LSIN","AQUIS"],"group":"Europe","marketRoute":"united-kingdom/"},"ve":{"title":"Venezuela","screenerName":"venezuela","screenerTimezone":"America/Caracas","exchangesStocks":["BVCV"],"group":"Mexico and South America","marketRoute":"venezuela/"},"vn":{"title":"Vietnam","tvLocale":"vi_VN","screenerName":"vietnam","screenerTimezone":"Asia/Ho_Chi_Minh","exchangesStocks":["HOSE","HNX","UPCOM"],"group":"Asia / Pacific","marketRoute":"vietnam/"},"za":{"title":"South Africa","screenerName":"rsa","screenerTimezone":"Africa/Johannesburg","exchangesStocks":["JSE"],"group":"Middle East / Africa","marketRoute":"south-africa/"},"ww":{"title":"Worldwide","screenerName":"global","exchangesStocks":[]}}')
        },
        844225(e) {
            "use strict";
            e.exports = JSON.parse('{"en":{"language":"en","language_name":"English","flag":"us","geoip_code":"us","iso":"en","iso_639_3":"eng","global_name":"English","is_only_recommended_tw_autorepost":true},"in":{"language":"en","language_name":"English ‎(India)‎","flag":"in","geoip_code":"in","iso":"en","iso_639_3":"eng","global_name":"Indian"},"de_DE":{"language":"de","language_name":"Deutsch","flag":"de","geoip_code":"de","countries_with_this_language":["at","ch"],"iso":"de","iso_639_3":"deu","global_name":"German","is_in_european_union":true},"fr":{"language":"fr","language_name":"Français","flag":"fr","geoip_code":"fr","iso":"fr","iso_639_3":"fra","global_name":"French","is_in_european_union":true},"ca_ES":{"language":"ca_ES","language_name":"Català","flag":"es","geoip_code":"es","iso":"ca","iso_639_3":"cat","global_name":"Catalan"},"es":{"language":"es","language_name":"Español","flag":"es","geoip_code":"es","countries_with_this_language":["mx","ar","ve","cl","co","pe","uy","py","cr","gt","c","bo","pa","pr"],"iso":"es","iso_639_3":"spa","global_name":"Spanish","is_in_european_union":true},"it":{"language":"it","language_name":"Italiano","flag":"it","geoip_code":"it","iso":"it","iso_639_3":"ita","global_name":"Italian","is_in_european_union":true},"pl":{"language":"pl","language_name":"Polski","flag":"pl","geoip_code":"pl","iso":"pl","iso_639_3":"pol","global_name":"Polish","is_in_european_union":true},"hu_HU":{"language":"hu_HU","language_name":"Magyar","flag":"hu","geoip_code":"hu","iso":"hu","iso_639_3":"hun","global_name":"Hungarian","is_in_european_union":true},"sv_SE":{"language":"sv","language_name":"Svenska","flag":"se","geoip_code":"se","iso":"sv","iso_639_3":"swe","global_name":"Swedish","is_in_european_union":true},"tr":{"language":"tr","language_name":"Türkçe","flag":"tr","geoip_code":"tr","iso":"tr","iso_639_3":"tur","global_name":"Turkish","is_only_recommended_tw_autorepost":true},"ru":{"language":"ru","language_name":"Русский","flag":"ru","geoip_code":"ru","countries_with_this_language":["am","by","kg","kz","md","tj","tm","uz"],"iso":"ru","iso_639_3":"rus","global_name":"Russian","is_only_recommended_tw_autorepost":true},"br":{"language":"pt","language_name":"Português","flag":"br","geoip_code":"br","iso":"pt","iso_639_3":"por","global_name":"Portuguese"},"id":{"language":"id_ID","language_name":"Bahasa Indonesia","flag":"id","geoip_code":"id","iso":"id","iso_639_3":"ind","global_name":"Indonesian"},"ms_MY":{"language":"ms_MY","language_name":"Bahasa Melayu","flag":"my","geoip_code":"my","iso":"ms","iso_639_3":"zlm","global_name":"Malaysian"},"th_TH":{"language":"th","language_name":"ภาษาไทย","flag":"th","geoip_code":"th","iso":"th","iso_639_3":"tha","global_name":"Thai"},"vi_VN":{"language":"vi","language_name":"Tiếng Việt","flag":"vn","geoip_code":"vn","iso":"vi","iso_639_3":"vie","global_name":"Vietnamese"},"ja":{"language":"ja","language_name":"日本語","flag":"jp","geoip_code":"jp","iso":"ja","iso_639_3":"jpn","global_name":"Japanese"},"kr":{"language":"ko","language_name":"한국어","flag":"kr","geoip_code":"kr","iso":"ko","iso_639_3":"kor","global_name":"Korean"},"zh_CN":{"language":"zh","language_name":"简体中文","flag":"cn","geoip_code":"cn","countries_with_this_language":["zh"],"iso":"zh-Hans","iso_639_3":"cmn","global_name":"Chinese"},"zh_TW":{"language":"zh_TW","language_name":"繁體中文","flag":"tw","geoip_code":"tw","countries_with_this_language":["hk"],"iso":"zh-Hant","iso_639_3":"cmn","global_name":"Taiwanese"},"ar_AE":{"language":"ar","language_name":"العربية","flag":"sa","geoip_code":"sa","countries_with_this_language":["ae","bh","dj","dz","eg","er","iq","jo","km","kw","lb","ly","ma","mr","om","qa","sa","sd","so","sy","td","tn","ye"],"dir":"rtl","iso":"ar","iso_639_3":"arb","global_name":"Arabic"},"he_IL":{"language":"he_IL","language_name":"עברית","flag":"il","geoip_code":"il","dir":"rtl","iso":"he","iso_639_3":"heb","global_name":"Israeli"}}')
        }
    }
]);