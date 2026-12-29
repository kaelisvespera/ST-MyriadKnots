import { T as __xT, R as __xR } from "./textTable.js?v=2.0.7-tt-perf.14";
import { d as e, f as t, g as n, i as r, p as i, r as a, t as o } from "./operation-menu-controller-Cu-dqP2t.js?v=2.0.7-tt-perf.14";
import { a as s, i as c, n as l, r as u, t as d } from "./qianchuang-static~index~qianchuang-view-BjvgQjlB.js?v=2.0.7-tt-perf.14";
import { i as f, n as p, r as m, t as h } from "./qianchuang-static~qianchuang-view-DIvqQFgF.js?v=2.0.7-tt-perf.14";
var g = __xT("gQT4jjB9BpyuxG9G3X-zMZzF2i8c9YGlcsqAPiGcjxyf17AEL5IfIDvXd5544rFSRAi6wzEVeIn-pPRPHLdNZxk_"), _ = (e, t) => Object.hasOwn(e, t), v = (e) => Array.isArray(e) && e.length === 2 && e.every((e) => Number.isFinite(e) && e >= 0 && e <= 100), y = (e) => Array.isArray(e) && e.length > 0 && e.every(v), b = (e) => e && [
    __xT("PkF"),
    __xT("P2F"),
    __xT("anF"),
    __xT("4kF")
].every((t) => Number.isFinite(e[t])) && e.x >= 0 && e.y >= 0 && e.w > 0 && e.h > 0 && e.x + e.w <= 100.001 && e.y + e.h <= 100.001, x = (e) => Array.isArray(e) && e.length > 0 && e.every((e) => typeof e == __xT("MJ00jpZ0x3KtWjlG") && e.trim()), S = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function C(e, t) {
    if (t === __xT("ayZEk3aiGUo"))
        return x(e.aliases) && y(e.slots) && Array.isArray(e.groups) && e.groups.length > 0 && e.groups.every((e) => e && b(e.labelBox) && y(e.slots));
    let { regions: n, anchors: r } = e;
    return !!n && !!r && b(n.neutral) && Array.isArray(r.neutral) && r.neutral.every(v) && y(r.all) && [
        1,
        2,
        3,
        4,
        5
    ].every((e) => Array.isArray(n.layouts?.[e]) && n.layouts[e].length === e && Array.isArray(r.layouts?.[e]) && r.layouts[e].length === e && n.layouts[e].every((e) => e && b(e.inset) && Array.isArray(e.contours) && e.contours.length > 0 && e.contours.every((e) => y(e) && e.length >= 3)) && r.layouts[e].every(y));
}
function w(n, r) {
    return n && __xR("0bnl7Io0n9boAbLKZBqOtSu7AIhSaTKZOJVZTp7hyJU1QTZ8kuAgG8", "u").test(n.id) && __xR("bSTejf_99byKx_oG3valMCSFSK829MGlbjqEPwjcIjyW1R1Eu5nUICgXN45446lSyAi9wJhVfgn-psEPhMdnZxi_", "u").test(n.file) && typeof n.label == __xT("MJ00jpZ0x3KtWjlG") && n.label.trim() && Number.isFinite(n.width) && n.width > 0 && Number.isFinite(n.height) && n.height === n.width && __xR("o0JpdAj3dh-jEvFqspC-x2Sofmm4zsANpJnser", "u").test(n.sha256) && (r === __xT("ayZEk3aiGUo") || n.family !== __xT("2eZck36iO6o") && t(n.family) && e(n.layout, n.family));
}
function T(e, t, n) {
    if (!w(e, t))
        return null;
    let r = t === __xT("ayZEk3aiGUo") ? [
        __xT("RxBYGvB_K5ExwDs85ND"),
        __xT("ZQ-2gLlIzL8808"),
        __xT("yJ0ejT70k3KSWfDG")
    ] : [__xT("7jBEGvb_h5ErwD085ND"), __xT("RxB1Gvp_hOErwZY85ND")];
    if (n)
        return [
            __xT("-TZEkiui_Uo"),
            __xT("MJ0GjTO0ATeFW50G"),
            __xT("DQ-agLWIzL8n08"),
            __xT("Jh0CjTE0cyKRWfdG"),
            ...t === __xT("VGBEGvw_e5ESwDG8fND") ? [__xT("yR0ZjT40x3K7WfxG"), __xT("oh0ZjpE0SyKFWfdG")] : []
        ].some((t) => e[t] !== n[t]) || r.some((t) => _(e, t) && !S(e[t], n[t])) ? null : n;
    if (!C(e, t))
        return null;
    let i = [
        __xT("PKQaZr"),
        __xT("UP-TgLYIJw8B08"),
        __xT("-TZEkiui_Uo"),
        __xT("DQ-agLWIzL8n08"),
        __xT("Jh0CjTE0cyKRWfdG"),
        __xT("MJ0GjTO0ATeFW50G"),
        ...r,
        ...t === __xT("VGBEGvw_e5ESwDG8fND") ? [
            __xT("yR0ZjT40x3K7WfxG"),
            __xT("oh0ZjpE0SyKFWfdG"),
            __xT("qp-EPVvsIdQ5YidlnApyqJv2"),
            __xT("oJ0ejTE0cyKVWjrG")
        ] : []
    ];
    return Object.fromEntries(i.filter((t) => _(e, t)).map((t) => [t, structuredClone(e[t])]));
}
function E(e) {
    if (Array.isArray(e))
        return e;
    if (e?.schemaVersion !== 1 || !e.assets || !Array.isArray(e.points) || !Array.isArray(e.contours))
        return [];
    let t = e.contours.map((t) => Array.isArray(t) ? t.map((t) => Number.isInteger(t) ? e.points[t] : null) : null);
    return Object.values(e.assets).flatMap((e) => {
        try {
            let n = {
                ...e.regions,
                layouts: Object.fromEntries(Object.entries(e.regions.layouts).map(([e, n]) => [e, n.map((e) => {
                        let n = e.contours.map((e) => Number.isInteger(e) ? t[e] : null);
                        return {
                            ...e,
                            contours: n,
                            ...e.contour === null ? { contour: n[0] } : {}
                        };
                    })]))
            };
            return n.regions === null && (n.regions = n.layouts[5]), [{
                    ...e,
                    regions: n
                }];
        }
        catch {
            return [];
        }
    });
}
function D(e, t) {
    if (typeof e != __xT("MJ00jpZ0x3KtWjlG") || !__xR("RNDkfl5JHVHVLZrQNXlXHKfA-o6AI2DEHuCvZ1_N6GnkqJrKxmLir_w9e1yR3o-IpUPQ1JVxyU694z36r2JLs6WeW_r", "iu").test(e))
        return !1;
    let n = __xR("XpUE5PqeSY-iqdttLlc3XhaALGBl-Ho3pnopyIDuzyU3UWTOoSnqPr-Y96l8fdzgIV7GYTjcPVGQ1PLGn98V1KncoPyT7j3WP9RT8t6utRq5ygnsxGG", "iu").exec(e)?.[1]?.trim().split(__xR("EJ0WjpC0PeK8WdoG", "u")).map(Number);
    if (!n || n.length !== 4 || !n.every(Number.isFinite) || n[2] <= 0 || n[3] <= 0 || Math.abs(n[2] / n[3] - t.width / t.height) > 1e-6)
        return !1;
    let r = [...e.matchAll(__xR("-BOHCKmSMyxdqU1ydkwk__Igzwz0U2AvASNB7qn1bbKz7nZR9vHz9NDl07CcaBpB6eab-VrsPbztC713BNlKgZ5dlAxtvWffDOD", "giu"))].map((e) => e[1].trim()), i = [...e.matchAll(__xR("O8UzQl0xwnvVV0pg_wxo1MYAr6Bp4TMiDfZnsp2PiLjVVPEwdCuwb_sL43VUWZA-UN6ry-3gVrYQA7VevNdHmN4YTgJG-8yjcox6bu3OdJJ8i-tS8FLPR0", "giu"))].map((e) => (e[1] ?? e[2] ?? e[3]).trim());
    return !__xR("wi-FPV3sIWQUYZ8lugpfqoN2", "iu").test(e) && r.every((e) => __xR("wrw2QHjxI2v-VmpgvtSc1y0AbmBp46qihQZzsVBPeMjRVPPwdHuubqoLxTRDW3N-NgtPyP6gb8zwAVdeGA5jmOfYPNJG-3ajPoSAbnXOeRoZia_SjFLPR0", "iu").test(e)) && i.every((e) => e.startsWith(__xT("knF")));
}
function ee({ genericAssets: e, cityAssets: t, fetchImpl: r = globalThis.fetch, sanitizeSvg: i, baseUrl: a = g, timeoutMs: o = 8e3 } = {}) {
    let s = {
        generic: e,
        city: t
    }, c = {
        generic: { ...e },
        city: { ...t }
    }, l = new Map(), u = new Map(), d;
    async function f(e, t, n) {
        let i = new AbortController(), a;
        try {
            return await Promise.race([Promise.resolve().then(() => r(e, {
                    mode: __xT("ayZck3yiv1o"),
                    credentials: __xT("PyZSkiNiqmo"),
                    referrerPolicy: __xT("oY_bB9lqPuZCWDLLlNXAENFG_-7nX0"),
                    redirect: __xT("8S-JgmYIbM8C08"),
                    cache: n,
                    signal: i.signal
                })).then((e) => {
                    if (!e.ok)
                        throw Error(__xT("tZhTNFz6RWIyzSmTRjWf6UvibNsk10"));
                    return t(e);
                }), new Promise((e, t) => {
                    a = setTimeout(() => {
                        i.abort(), t(Error(__xT("BUz-F0tCmaLeU-Hi16Cpe6N_")));
                    }, o);
                })]);
        }
        finally {
            clearTimeout(a);
        }
    }
    let p = (e) => e === __xT("ayZEk3aiGUo") ? __xT("9tY5PB93pMX6Uz7nJDdPmdoVzk8") : __xT("a8aCuSZANVEq_x0TElY0lmNaQ04v0PqPh40");
    async function m(e) {
        let t = await f(new URL(p(e) + __xT("vNaV2hFK8Y5F9xXxFtCRc3n19LSiCm44"), a).href, (e) => e.json(), __xT("pDl4-Y6sRUKbsEB1PaQvNr")), n = e === __xT("ayZEk3aiGUo") ? t?.cities : E(t);
        if (Array.isArray(n))
            for (let t of n) {
                let n = T(t, e, _(c[e], t?.id) ? c[e][t.id] : null);
                !n || l.has(e + __xT("S_F") + n.id) || (_(s[e], n.id) || (s[e][n.id] = n), l.set(e + __xT("S_F") + n.id, n));
            }
    }
    function h() {
        return d ??= Promise.allSettled([m(__xT("VGBEGvw_e5ESwDG8fND")), m(__xT("ayZEk3aiGUo"))]).then(() => void 0);
    }
    async function v(e, t, r) {
        let o;
        if (_(c[e], t.id))
            try {
                return await r();
            }
            catch (e) {
                o = e;
            }
        await h();
        let s = e + __xT("S_F") + t.id, d = l.get(s);
        if (!d) {
            if (o)
                throw o;
            return r();
        }
        return u.has(s) || u.set(s, (async () => {
            try {
                let t = new URL(p(e) + d.file, a);
                t.searchParams.set(__xT("a_F"), d.sha256);
                let r = await f(t.href, (e) => e.text(), __xT("yY_bBQFq4vZCW8-LhgXEE_xG9c7GX0"));
                if (await n(r) !== d.sha256 || !D(r, d) || typeof i != __xT("RDlM-oasRUK6sEp1svQZNr"))
                    throw Error(__xT("BUz-F0tCmamFV5Sq2xMOe6N_"));
                let o = i(r);
                if (!D(o, d))
                    throw Error(__xT("BUz-F0tCmamFV5Sq2xMOe6N_"));
                return o;
            }
            catch (e) {
                throw o ?? e;
            }
        })()), u.get(s);
    }
    return Object.freeze({
        prepare: h,
        load: v
    });
}
var O = null, te = 0, k = new Set();
function ne(e) {
    return O || (O = ee(e), O.prepare().then(() => {
        te += 1;
        for (let e of k)
            e();
    }), O);
}
function re() {
    return te;
}
function ie(e) {
    return k.add(e), () => k.delete(e);
}
function ae(e, t, n) {
    return O ? O.load(e, t, n) : n();
}
var oe = {
    seoul: {
        id: __xT("ZQ-6gLlIzw8B08"),
        label: __xT("UXFvmr"),
        file: __xT("qp-oPVvsnFQCY8rlBIppqou2"),
        width: 896,
        height: 896,
        sha256: __xT("swt61Tj82_MBSho5YWAF80nvJWnsXVipE0iKCsTddqHoeXmORZgCln024Kh0qvcSwhf7E75lr4HbSIoym4LSxsvltXnAOwsoWh55ILLFl4w_agZh-yU4J1vftLEGiiS8vMs0rOu9RMt7PpgrfGtj3FQ5NHuUOynhQ5Bu6McaUnF"),
        aliases: [
            __xT("UXFvmr"),
            __xT("UXFo50"),
            __xT("slIwPmQFTyO7iY"),
            __xT("slIET6QFR3O7iY"),
            __xT("Y_N1V0"),
            __xT("u7Wcnaq9Qd6cYY"),
            __xT("QQ-6gLlIzw8B08"),
            __xT("RH-l08"),
            __xT("cztl08"),
            __xT("5VK1gt92"),
            __xT("wDn1gt92"),
            __xT("GX1lvX6b"),
            __xT("aolp-oas7UKMsEc1suQGNr"),
            __xT("iLYfPuV3TwctUo4nxodRm5DVV_8")
        ],
        slots: [
            [46.09375, 92.41],
            [26.5625, 29.91],
            [71.763393, 71.21],
            [28.236607, 70.65],
            [71.205357, 35.49],
            [72.879464, 92.97],
            [26.5625, 7.03],
            [24.888393, 91.85],
            [27.120536, 50],
            [94.084821, 67.86],
            [46.651786, 31.58],
            [52.790179, 71.21],
            [77.901786, 53.91],
            [80.691964, 22.1],
            [62.834821, 58.37],
            [14.84375, 41.63],
            [39.955357, 62.83],
            [59.486607, 90.18],
            [84.040179, 40.51],
            [58.928571, 41.07],
            [35.491071, 39.4],
            [61.71875, 26.56],
            [85.15625, 92.41],
            [67.299107, 81.81],
            [13.727679, 67.3],
            [89.620536, 57.81],
            [66.741071, 48.33]
        ],
        groups: [
            {
                labelBox: {
                    x: 2.566964,
                    y: 14.02,
                    w: 24.553572,
                    h: 5
                },
                slots: [[26.5625, 29.91], [26.5625, 7.03]]
            },
            {
                labelBox: {
                    x: 44.419643,
                    y: 10.67,
                    w: 24.553571,
                    h: 5
                },
                slots: [[46.651786, 31.58], [61.71875, 26.56]]
            },
            {
                labelBox: {
                    x: 72.321429,
                    y: 9.55,
                    w: 24.553571,
                    h: 5
                },
                slots: [[80.691964, 22.1]]
            },
            {
                labelBox: {
                    x: .6,
                    y: 50.85,
                    w: 21.498214,
                    h: 5
                },
                slots: [[27.120536, 50], [14.84375, 41.63]]
            },
            {
                labelBox: {
                    x: 37.165179,
                    y: 49.17,
                    w: 24.553571,
                    h: 5
                },
                slots: [
                    [62.834821, 58.37],
                    [39.955357, 62.83],
                    [58.928571, 41.07],
                    [35.491071, 39.4],
                    [66.741071, 48.33]
                ]
            },
            {
                labelBox: {
                    x: 77.901786,
                    y: 45.83,
                    w: 21.498214,
                    h: 5
                },
                slots: [
                    [71.205357, 35.49],
                    [77.901786, 53.91],
                    [84.040179, 40.51],
                    [89.620536, 57.81]
                ]
            },
            {
                labelBox: {
                    x: 5.915179,
                    y: 75.96,
                    w: 24.553571,
                    h: 5
                },
                slots: [
                    [28.236607, 70.65],
                    [24.888393, 91.85],
                    [13.727679, 67.3]
                ]
            },
            {
                labelBox: {
                    x: 39.397321,
                    y: 79.87,
                    w: 24.553572,
                    h: 5
                },
                slots: [
                    [46.09375, 92.41],
                    [52.790179, 71.21],
                    [59.486607, 90.18],
                    [67.299107, 81.81]
                ]
            },
            {
                labelBox: {
                    x: 71.205357,
                    y: 75.96,
                    w: 24.553572,
                    h: 5
                },
                slots: [
                    [71.763393, 71.21],
                    [72.879464, 92.97],
                    [94.084821, 67.86],
                    [85.15625, 92.41]
                ]
            }
        ]
    },
    beijing: {
        id: __xT("RjBEGvB_hEETwD08jND"),
        label: __xT("16UTe0"),
        file: __xT("bY_SBGDq2uZQWDtLlgcyENxGqq7vX0"),
        width: 1e3,
        height: 1e3,
        sha256: __xT("sM6y1td82k1DS0V5YWAx80KvrWIxX7wpEriLCs1dGBHbeXAOMhgvlnj2SbliqvMSeZfREVCloEHcSI8y35LzxseltaIbOwWoXJd9IeiFlEw_agQhseUAJ1NfoMFHiiP8IMPwrGU9YM61PpAr9xtI3FO5N7uDOyphQ5u_6MpaUnF"),
        aliases: [
            __xT("16UTe0"),
            __xT("vKg8xM92"),
            __xT("PjBEGvB_hEETwD08jND"),
            __xT("kh0CjTz0x3KtWjlG"),
            __xT("16CEm0"),
            __xT("vKEBFM92"),
            __xT("m0NTe0"),
            __xT("PjBEGvB_LOETwD08jND"),
            __xT("4sBEGvB_LOETwD08jND")
        ],
        slots: [
            [7, 54.29726],
            [27, 27.79562],
            [74, 29.2991],
            [29, 74.30252],
            [67.5, 73.79762],
            [51.5, 26.79704],
            [29.5, 6.803],
            [89, 76.29968],
            [8, 75.3011],
            [48, 69.2984],
            [92.5, 23.2964],
            [29, 93.80288],
            [7.5, 22.29782],
            [68, 94.29656],
            [14, 38.29754],
            [38.5, 38.29754],
            [61.5, 38.29754],
            [88.5, 39.29612],
            [79.5, 64.79918],
            [63.5, 17.30492],
            [39, 18.3035],
            [18.5, 63.8006],
            [35.5, 61.29854],
            [59.5, 60.29996],
            [40, 84.80444],
            [92.5, 87.29528],
            [77.5, 42.79676],
            [51, 38.80244]
        ],
        groups: [
            {
                labelBox: {
                    x: 8,
                    y: 12.49154,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [27, 27.79562],
                    [29.5, 6.803],
                    [7.5, 22.29782]
                ]
            },
            {
                labelBox: {
                    x: 39.5,
                    y: 2.49452,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [51.5, 26.79704],
                    [63.5, 17.30492],
                    [39, 18.3035]
                ]
            },
            {
                labelBox: {
                    x: 70,
                    y: 12.99644,
                    w: 22,
                    h: 5.61
                },
                slots: [[74, 29.2991], [92.5, 23.2964]]
            },
            {
                labelBox: {
                    x: 16,
                    y: 45.99446,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [7, 54.29726],
                    [14, 38.29754],
                    [18.5, 63.8006]
                ]
            },
            {
                labelBox: {
                    x: 38.5,
                    y: 46.99304,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [38.5, 38.29754],
                    [61.5, 38.29754],
                    [35.5, 61.29854],
                    [59.5, 60.29996],
                    [51, 38.80244]
                ]
            },
            {
                labelBox: {
                    x: 70.5,
                    y: 51.49226,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [88.5, 39.29612],
                    [79.5, 64.79918],
                    [77.5, 42.79676]
                ]
            },
            {
                labelBox: {
                    x: 3,
                    y: 83.4917,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [29, 74.30252],
                    [8, 75.3011],
                    [29, 93.80288]
                ]
            },
            {
                labelBox: {
                    x: 43,
                    y: 79.99106,
                    w: 22,
                    h: 5.61
                },
                slots: [[48, 69.2984], [40, 84.80444]]
            },
            {
                labelBox: {
                    x: 66,
                    y: 81.49454,
                    w: 22,
                    h: 5.61
                },
                slots: [
                    [67.5, 73.79762],
                    [89, 76.29968],
                    [68, 94.29656],
                    [92.5, 87.29528]
                ]
            }
        ]
    },
    shanghai: {
        id: __xT("rlla-oUsTmKzsEt1-XQUNr"),
        label: __xT("JMRSuY"),
        file: __xT("NNaP2lsKw05M9x6xEL86cU_19LSuCmf4"),
        width: 919,
        height: 919,
        sha256: __xT("ELtT1t08X2MKS0o5RFAE80KvrdIcX7_pEY3UCsXdQcHJekuORRgNln02xbheqvMSKRftEV5loEHJSIDyiELxxsml6XIMO3loxRdOILkFC5w_ag5hsewMJ1mfJLE3iiJ8nLP8rGm9zMtRPpXrfxtI3SH5uHBhOybhGOuO6MpahnF"),
        aliases: [
            __xT("JMRSuY"),
            __xT("O3fnoL92"),
            __xT("Wlla-oUsTmKzsEt1-XQUNr"),
            __xT("6vMbzr"),
            __xT("krnl08"),
            __xT("7Ya9uxCAQoFZ_x8TklYnlKUaZr4h0P2P850")
        ],
        slots: [
            [94.069641, 89.77],
            [45.647443, 7.62],
            [41.838955, 87.6],
            [70.674646, 26.66],
            [30.957563, 32.1],
            [23.884657, 69.1],
            [89.173014, 69.1],
            [50.54407, 28.29],
            [22.252448, 90.86],
            [31.501632, 51.14],
            [45.647443, 68.55],
            [89.173014, 31.01],
            [76.115343, 89.77],
            [59.249184, 88.68],
            [63.601741, 59.85],
            [17.899891, 24.48],
            [61.425462, 38.08],
            [39.118607, 20.13],
            [18.443961, 38.63],
            [82.100109, 57.13],
            [19.5321, 56.58],
            [35.31012, 76.17],
            [34.76605, 63.11],
            [41.294886, 37],
            [74.483134, 37],
            [73.394995, 64.2],
            [28.237214, 21.22],
            [57.072905, 69.1],
            [9.194777, 58.76]
        ],
        groups: [
            {
                labelBox: {
                    x: 2.121872,
                    y: 11.65,
                    w: 23.939064,
                    h: 5
                },
                slots: [
                    [30.957563, 32.1],
                    [17.899891, 24.48],
                    [28.237214, 21.22]
                ]
            },
            {
                labelBox: {
                    x: 47.823721,
                    y: 13.28,
                    w: 23.939065,
                    h: 5
                },
                slots: [
                    [45.647443, 7.62],
                    [50.54407, 28.29],
                    [39.118607, 20.13]
                ]
            },
            {
                labelBox: {
                    x: 77.203482,
                    y: 5.66,
                    w: 22.196518,
                    h: 5
                },
                slots: [[70.674646, 26.66], [89.173014, 31.01]]
            },
            {
                labelBox: {
                    x: .6,
                    y: 45.92,
                    w: 22.196518,
                    h: 5
                },
                slots: [
                    [31.501632, 51.14],
                    [18.443961, 38.63],
                    [19.5321, 56.58],
                    [9.194777, 58.76]
                ]
            },
            {
                labelBox: {
                    x: 39.662677,
                    y: 48.1,
                    w: 23.939064,
                    h: 5
                },
                slots: [
                    [63.601741, 59.85],
                    [61.425462, 38.08],
                    [34.76605, 63.11],
                    [41.294886, 37]
                ]
            },
            {
                labelBox: {
                    x: 72.306855,
                    y: 40.48,
                    w: 23.939064,
                    h: 5
                },
                slots: [
                    [82.100109, 57.13],
                    [74.483134, 37],
                    [73.394995, 64.2]
                ]
            },
            {
                labelBox: {
                    x: 2.121872,
                    y: 76.93,
                    w: 23.939064,
                    h: 5
                },
                slots: [[23.884657, 69.1], [22.252448, 90.86]]
            },
            {
                labelBox: {
                    x: 40.206746,
                    y: 76.39,
                    w: 23.939065,
                    h: 5
                },
                slots: [
                    [41.838955, 87.6],
                    [45.647443, 68.55],
                    [59.249184, 88.68],
                    [35.31012, 76.17],
                    [57.072905, 69.1]
                ]
            },
            {
                labelBox: {
                    x: 69.042437,
                    y: 75.85,
                    w: 23.939065,
                    h: 5
                },
                slots: [
                    [94.069641, 89.77],
                    [89.173014, 69.1],
                    [76.115343, 89.77]
                ]
            }
        ]
    },
    guangzhou: {
        id: __xT("Np-VPVTsfdQNYZYl5gpXqJe2"),
        label: __xT("W6pDmY"),
        file: __xT("sYahuxCAQoFZ_S9TEDYflmeauY4q0PtPi40"),
        width: 946,
        height: 946,
        sha256: __xT("Et6o1Tl8AkMmS0x5zdAk80wvo9n2XVKpF03wCs3dG-HMeXaOzhgQlu92xilNqvbSCZftEVRlJ50TSIWym4msxselrXnTO3WoSR5dILkFh5w_agJhPewgJ1efoLEZiiE8QtPCrGU9YMtpP6ArOG6i3Fh5uHuZOyphqOBj6MbaU_F"),
        aliases: [
            __xT("W6pDmY"),
            __xT("lKB6FL92"),
            __xT("B6pDmY"),
            __xT("tKB6FL92"),
            __xT("Up-VPVTsfdQNYZYl5gpXqJe2"),
            __xT("cJ0ZjTR0keK6WjrG"),
            __xT("ZYtl08"),
            __xT("6rbl08"),
            __xT("18J5dAj39J-fEN8qSb8Ex4Qo_1LGz4vNRRIzer")
        ],
        slots: [
            [90.697674, 7.08],
            [89.640592, 91.65],
            [94.926004, 49.37],
            [46.300211, 91.12],
            [26.215645, 27.7],
            [71.67019, 32.98],
            [65.327696, 71.56],
            [25.687104, 73.15],
            [5.073996, 28.22],
            [92.811839, 28.22],
            [25.687104, 7.08],
            [67.44186, 92.71],
            [5.073996, 70.51],
            [29.386892, 53.59],
            [46.300211, 68.39],
            [45.243129, 27.7],
            [93.868922, 64.69],
            [36.257928, 39.85],
            [59.513742, 24],
            [16.701903, 62.05],
            [60.042283, 57.29],
            [82.769556, 41.97],
            [58.985201, 37.21],
            [20.401691, 42.49],
            [35.729387, 18.71],
            [37.315011, 77.38],
            [73.255814, 82.66],
            [36.786469, 62.58],
            [35.200846, 92.71],
            [64.799154, 47.25],
            [79.598309, 8.14],
            [15.116279, 32.98],
            [36.257928, 7.61]
        ],
        groups: [
            {
                labelBox: {
                    x: 8.245243,
                    y: 15.15,
                    w: 23.255814,
                    h: 5
                },
                slots: [
                    [26.215645, 27.7],
                    [5.073996, 28.22],
                    [25.687104, 7.08],
                    [15.116279, 32.98]
                ]
            },
            {
                labelBox: {
                    x: 45.77167,
                    y: 9.87,
                    w: 23.255814,
                    h: 5
                },
                slots: [
                    [45.243129, 27.7],
                    [59.513742, 24],
                    [35.729387, 18.71],
                    [36.257928, 7.61]
                ]
            },
            {
                labelBox: {
                    x: 76.427061,
                    y: 15.15,
                    w: 22.972939,
                    h: 5
                },
                slots: [
                    [90.697674, 7.08],
                    [71.67019, 32.98],
                    [92.811839, 28.22],
                    [79.598309, 8.14]
                ]
            },
            {
                labelBox: {
                    x: .6,
                    y: 46.87,
                    w: 22.972939,
                    h: 5
                },
                slots: [
                    [29.386892, 53.59],
                    [16.701903, 62.05],
                    [20.401691, 42.49]
                ]
            },
            {
                labelBox: {
                    x: 36.786469,
                    y: 46.87,
                    w: 23.255814,
                    h: 5
                },
                slots: [
                    [36.257928, 39.85],
                    [60.042283, 57.29],
                    [58.985201, 37.21],
                    [36.786469, 62.58],
                    [64.799154, 47.25]
                ]
            },
            {
                labelBox: {
                    x: 74.312896,
                    y: 53.74,
                    w: 23.255814,
                    h: 5
                },
                slots: [
                    [94.926004, 49.37],
                    [93.868922, 64.69],
                    [82.769556, 41.97]
                ]
            },
            {
                labelBox: {
                    x: .6,
                    y: 87.56,
                    w: 22.972939,
                    h: 5
                },
                slots: [[25.687104, 73.15], [5.073996, 70.51]]
            },
            {
                labelBox: {
                    x: 44.714588,
                    y: 79.64,
                    w: 23.255814,
                    h: 5
                },
                slots: [
                    [46.300211, 91.12],
                    [65.327696, 71.56],
                    [67.44186, 92.71],
                    [46.300211, 68.39],
                    [37.315011, 77.38],
                    [35.200846, 92.71]
                ]
            },
            {
                labelBox: {
                    x: 70.613108,
                    y: 72.76,
                    w: 23.255814,
                    h: 5
                },
                slots: [[89.640592, 91.65], [73.255814, 82.66]]
            }
        ]
    },
    tokyo: {
        id: __xT("DP-WgLDI1w8j08"),
        label: __xT("YwTTe0"),
        file: __xT("vi-XPVusdFQUY8rlBIppqou2"),
        width: 958,
        height: 958,
        sha256: __xT("kLt61Ts8c_1iShx5YW2-80_vodIFX7bpg03wC41dncHyeXAOYhkIlu824Kheq_pSwhfpE7hlrOHYSIDyL5Lcx4elbaIyOwWoxJ55ILKFe4wOagJh-ywcJbUf7LEQii58QMPZrGm9RttRP6ArOGtd3SO5NCuiOMthGEuv6McaU_F"),
        aliases: [
            __xT("YwTTe0"),
            __xT("2HmTe0"),
            __xT("Gyu8xxpR"),
            __xT("KVA8xxpR"),
            __xT("GP-WgLDI1w8j08"),
            __xT("r7sSf0"),
            __xT("r7sxf0"),
            __xT("r7s1f0"),
            __xT("I6J9-ZPJ"),
            __xT("GP-WgLDIyw8j08"),
            __xT("o0ppBcSYX6STh7IF0OSptfEkr9u7OuihYkFatJejLvd"),
            __xT("wa-HyHjgfY8Rj8"),
            __xT("kas7yBjgZYwhj8")
        ],
        slots: [
            [93.841336, 8.66],
            [5.114823, 89.56],
            [5.114823, 7.1],
            [55.741127, 91.65],
            [45.824635, 7.62],
            [91.753653, 48.85],
            [31.210856, 71.29],
            [70.876827, 27.97],
            [25.469729, 26.41],
            [71.398747, 59.81],
            [26.51357, 92.69],
            [72.964509, 7.1],
            [10.334029, 68.68],
            [51.043841, 27.97],
            [52.087683, 72.86],
            [5.114823, 26.93],
            [94.363257, 29.02],
            [23.903967, 8.66],
            [65.135699, 43.63],
            [37.473904, 36.85],
            [42.17119, 61.38],
            [41.127349, 90.08],
            [81.31524, 38.41],
            [16.597077, 36.85],
            [21.816284, 62.42],
            [27.035491, 40.5],
            [82.881002, 59.81],
            [34.864301, 10.23],
            [60.960334, 31.63],
            [6.680585, 58.77],
            [47.912317, 37.89],
            [5.114823, 37.89],
            [5.114823, 78.6],
            [83.402923, 7.1]
        ],
        groups: [
            {
                labelBox: {
                    x: 1.983299,
                    y: 14.51,
                    w: 22.964509,
                    h: 5
                },
                slots: [
                    [5.114823, 7.1],
                    [25.469729, 26.41],
                    [5.114823, 26.93],
                    [23.903967, 8.66]
                ]
            },
            {
                labelBox: {
                    x: 37.995825,
                    y: 14.51,
                    w: 22.964509,
                    h: 5
                },
                slots: [
                    [45.824635, 7.62],
                    [51.043841, 27.97],
                    [34.864301, 10.23],
                    [60.960334, 31.63]
                ]
            },
            {
                labelBox: {
                    x: 71.398747,
                    y: 16.6,
                    w: 22.96451,
                    h: 5
                },
                slots: [
                    [93.841336, 8.66],
                    [70.876827, 27.97],
                    [72.964509, 7.1],
                    [94.363257, 29.02],
                    [83.402923, 7.1]
                ]
            },
            {
                labelBox: {
                    x: 6.158664,
                    y: 50.01,
                    w: 22.964509,
                    h: 5
                },
                slots: [
                    [16.597077, 36.85],
                    [21.816284, 62.42],
                    [27.035491, 40.5],
                    [6.680585, 58.77],
                    [5.114823, 37.89]
                ]
            },
            {
                labelBox: {
                    x: 37.473904,
                    y: 45.83,
                    w: 22.964509,
                    h: 5
                },
                slots: [
                    [65.135699, 43.63],
                    [37.473904, 36.85],
                    [42.17119, 61.38],
                    [47.912317, 37.89]
                ]
            },
            {
                labelBox: {
                    x: 66.179541,
                    y: 47.4,
                    w: 22.964509,
                    h: 5
                },
                slots: [
                    [91.753653, 48.85],
                    [71.398747, 59.81],
                    [81.31524, 38.41],
                    [82.881002, 59.81]
                ]
            },
            {
                labelBox: {
                    x: 8.246347,
                    y: 77.67,
                    w: 22.964509,
                    h: 5
                },
                slots: [
                    [5.114823, 89.56],
                    [31.210856, 71.29],
                    [26.51357, 92.69],
                    [10.334029, 68.68],
                    [5.114823, 78.6]
                ]
            },
            {
                labelBox: {
                    x: 30.688935,
                    y: 76.1,
                    w: 22.96451,
                    h: 5
                },
                slots: [
                    [55.741127, 91.65],
                    [52.087683, 72.86],
                    [41.127349, 90.08]
                ]
            }
        ]
    },
    [__xT("pDlt-JIsy1K-sEc12uQ8Nr")]: {
        id: __xT("pDlt-JIsy1K-sEc12uQ8Nr"),
        label: __xT("90TsI0"),
        file: __xT("QIar2hoKLY5P9xXxSM8rcU_19LSuCmf4"),
        width: 1e3,
        height: 1e3,
        sha256: __xT("FwtR1TW82kMhShW5VW2V8hwvr9IEXVipE0ilCsyd5-0teXaOzhkjluj2xblCq_kSwJfrEVflJ5HMSIxy3ELXx4elyvIMO3VoXRdNILkF8OUnacCh-TwFJ1NfJtFHiiJ8IMPDrOm9VMt7PpXrjjtj3Ff5BCBKOychQEB56y-a82F"),
        aliases: [
            __xT("90TsI0"),
            __xT("M8WuIY"),
            __xT("oRuNYM92"),
            __xT("qJ0FYL92"),
            __xT("-Dlt-JIsJ6KBsEc12uQ8Nr"),
            __xT("TraZuS5AuDF2_xjTcoY5lKUaZr4h0P2P850"),
            __xT("dUJR-iQJ"),
            __xT("UKwhBgrU"),
            __xT("UK8bugrU"),
            __xT("wb-FPVXsvWQxYZ9lBgpSqoe2"),
            __xT("r0a9uxHAuDFY_xDTgVzmlH3aO84G0snPi50"),
            __xT("xRHNjRE0PTKuWdrG"),
            __xT("oRuNYcW6"),
            __xT("qJ0FYBW6"),
            __xT("ajBEGqb_55ErwZY8BND")
        ],
        slots: [
            [7, 6.80236],
            [9, 90.80336],
            [91.5, 77.30284],
            [91, 41.2981],
            [24, 28.30058],
            [23, 70.80408],
            [75, 59.79844],
            [62.5, 27.30464],
            [32, 51.29774],
            [43, 32.7974],
            [25.5, 6.80236],
            [69.5, 43.30004],
            [92.5, 58.2995],
            [64.5, 78.80178],
            [7, 31.80146],
            [7, 64.79826],
            [55.5, 65.30126],
            [22, 41.8011],
            [71.5, 17.305],
            [41, 67.79614],
            [79.5, 34.79934],
            [7, 78.29878],
            [18, 58.8025],
            [32, 18.30094],
            [90, 27.30464],
            [63, 56.29756],
            [33, 76.79984],
            [46, 57.7965],
            [35.5, 40.7951],
            [84, 66.2972],
            [60, 38.80322],
            [46.5, 22.79776],
            [28.5, 61.29738],
            [65.5, 66.2972],
            [75, 26.29864],
            [35, 6.80236],
            [35.5, 27.30464],
            [13, 38.80322]
        ],
        groups: [
            {
                labelBox: {
                    x: 3.5,
                    y: 15.28294,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [7, 6.80236],
                    [24, 28.30058],
                    [25.5, 6.80236],
                    [7, 31.80146],
                    [32, 18.30094]
                ]
            },
            {
                labelBox: {
                    x: 42.5,
                    y: 9.28718,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [62.5, 27.30464],
                    [43, 32.7974],
                    [46.5, 22.79776],
                    [35, 6.80236],
                    [35.5, 27.30464]
                ]
            },
            {
                labelBox: {
                    x: 69.5,
                    y: 4.28736,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [71.5, 17.305],
                    [90, 27.30464],
                    [75, 26.29864]
                ]
            },
            {
                labelBox: {
                    x: 3,
                    y: 46.28786,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [32, 51.29774],
                    [7, 64.79826],
                    [22, 41.8011],
                    [18, 58.8025],
                    [28.5, 61.29738],
                    [13, 38.80322]
                ]
            },
            {
                labelBox: {
                    x: 42.5,
                    y: 46.7808,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [55.5, 65.30126],
                    [63, 56.29756],
                    [46, 57.7965],
                    [35.5, 40.7951],
                    [60, 38.80322],
                    [65.5, 66.2972]
                ]
            },
            {
                labelBox: {
                    x: 71,
                    y: 47.2838,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [91, 41.2981],
                    [75, 59.79844],
                    [69.5, 43.30004],
                    [92.5, 58.2995],
                    [79.5, 34.79934],
                    [84, 66.2972]
                ]
            },
            {
                labelBox: {
                    x: 13.5,
                    y: 84.28448,
                    w: 22,
                    h: 5.03
                },
                slots: [
                    [9, 90.80336],
                    [23, 70.80408],
                    [7, 78.29878],
                    [33, 76.79984]
                ]
            },
            {
                labelBox: {
                    x: 36,
                    y: 77.28272,
                    w: 22,
                    h: 5.03
                },
                slots: [[64.5, 78.80178], [41, 67.79614]]
            }
        ]
    },
    [__xT("o8_bBQxqgXZZWDtLlgXSE_0G_-7IX0")]: {
        id: __xT("o8_bBQxqgXZZWDtLlgXSE_0G_-7IX0"),
        label: __xT("QlHJysdm"),
        file: __xT("emZr0akl8lMhRH9-zkYQ4MqP9cCaq_yhaGbjPSWD"),
        width: 965,
        height: 965,
        sha256: __xT("PMtr1t98WnMuS0o5Vd2280BvrWn2X7MpFYiKC4addBHYekeOYJk5lu02SKlDqvpSChf7EVClrE0TSBFyZELSx4el6an7O3Wo4J5nIeiFC5wqagfhs3wxJbUfJMFLiU48ntslrGN91ttrP6Xr9j6i3FZ5NzBlOybhqOBd6MiahnF"),
        aliases: [
            __xT("QlHJysdm"),
            __xT("QlHJyPsf"),
            __xT("YY7O6aprmpj"),
            __xT("YY7O6-L-mpj"),
            __xT("x8_bBQxqEaZJWDtLlgXSE_0G_-7IX0"),
            __xT("ViQnZr"),
            __xT("z72l08"),
            __xT("6rrnd8"),
            __xT("30rnd8"),
            __xT("ReDXkZgi56o"),
            __xT("xJsfo7CoBvafJuLk8Zz7jndlHVs2PxVs_YTxxdtNxoqDSYLgPrV")
        ],
        slots: [
            [6.994819, 8.08],
            [93.005181, 90.98],
            [94.041451, 20],
            [38.082902, 90.98],
            [19.430052, 39.17],
            [64.507772, 78.55],
            [68.134715, 29.33],
            [41.709845, 69.74],
            [70.207254, 7.05],
            [42.746114, 30.88],
            [67.098446, 57.31],
            [82.642487, 74.92],
            [94.041451, 38.13],
            [5.958549, 26.74],
            [33.419689, 48.5],
            [53.108808, 88.91],
            [77.46114, 41.24],
            [55.181347, 22.07],
            [62.435233, 43.83],
            [57.253886, 66.11],
            [91.968912, 65.6],
            [19.948187, 7.56],
            [29.792746, 31.4],
            [83.160622, 30.88],
            [40.673575, 57.82],
            [77.46114, 63.01],
            [37.046632, 21.55],
            [7.512953, 38.13],
            [44.300518, 41.24],
            [70.725389, 70.78],
            [57.772021, 31.4],
            [86.787565, 43.83],
            [35.492228, 39.17],
            [47.927461, 63.01]
        ],
        groups: [
            {
                labelBox: {
                    x: 3.367876,
                    y: 15.95,
                    w: 22.797927,
                    h: 5
                },
                slots: [
                    [6.994819, 8.08],
                    [5.958549, 26.74],
                    [19.948187, 7.56],
                    [29.792746, 31.4]
                ]
            },
            {
                labelBox: {
                    x: 36.528497,
                    y: 6.62,
                    w: 22.797928,
                    h: 5
                },
                slots: [
                    [42.746114, 30.88],
                    [55.181347, 22.07],
                    [37.046632, 21.55],
                    [57.772021, 31.4]
                ]
            },
            {
                labelBox: {
                    x: 68.65285,
                    y: 14.91,
                    w: 22.797927,
                    h: 5
                },
                slots: [
                    [94.041451, 20],
                    [68.134715, 29.33],
                    [70.207254, 7.05],
                    [83.160622, 30.88]
                ]
            },
            {
                labelBox: {
                    x: 38.601036,
                    y: 47.55,
                    w: 22.797928,
                    h: 5
                },
                slots: [
                    [67.098446, 57.31],
                    [33.419689, 48.5],
                    [62.435233, 43.83],
                    [57.253886, 66.11],
                    [40.673575, 57.82],
                    [44.300518, 41.24],
                    [35.492228, 39.17],
                    [47.927461, 63.01]
                ]
            },
            {
                labelBox: {
                    x: 74.352332,
                    y: 52.22,
                    w: 22.797927,
                    h: 5
                },
                slots: [
                    [94.041451, 38.13],
                    [77.46114, 41.24],
                    [91.968912, 65.6],
                    [77.46114, 63.01],
                    [86.787565, 43.83]
                ]
            },
            {
                labelBox: {
                    x: 36.528497,
                    y: 76.57,
                    w: 22.797928,
                    h: 5
                },
                slots: [
                    [38.082902, 90.98],
                    [64.507772, 78.55],
                    [41.709845, 69.74],
                    [53.108808, 88.91]
                ]
            },
            {
                labelBox: {
                    x: 74.352332,
                    y: 81.75,
                    w: 22.797927,
                    h: 5
                },
                slots: [
                    [93.005181, 90.98],
                    [82.642487, 74.92],
                    [70.725389, 70.78]
                ]
            }
        ]
    },
    chongqing: {
        id: __xT("_p-EPVvsfdQNYZGl5Apcqou2"),
        label: __xT("luNjm0"),
        file: __xT("PYa9ux4AQoFZ_SoTElYjlLuauY4q0PtPi40"),
        width: 1e3,
        height: 1e3,
        sha256: __xT("FMt61Td8A2MLS0V5YW2s8hivr9IxX7_pg83DC4Xd5-HoeXAOzRgqlnG2xpl_qvkSChf-EVRl6OHcSBFym4LXxsmlbaIbO3VoxRdOIenFC5UjacChPewcJ1UfoLE3iUJ8vtPCrOu91ttTP6TrOs693S55_7u8OyphQ5B56y-aC_F"),
        aliases: [
            __xT("luNjm0"),
            __xT("W21gFM92"),
            __xT("luOxfY"),
            __xT("W2zIbL92"),
            __xT("wp-EPVvsfdQNYZGl5Apcqou2"),
            __xT("2m-l08"),
            __xT("YHpbzr")
        ],
        slots: [
            [8.642, 94.6732],
            [91.399, 87.6046],
            [91.481, 11.7596],
            [39.881, 49.5138],
            [49.888, 93.4181],
            [78.1, 49.4533],
            [10.488, 12.7111],
            [8.505, 53.9259],
            [68.649, 22.6441],
            [40.027, 26.9517],
            [60.042, 71.4665],
            [37.844, 71.4192],
            [16.697, 33.3493],
            [11.095, 74.3298],
            [87.273, 68.513],
            [58.983, 44.5451],
            [86.396, 31.4793],
            [75.064, 94.891],
            [24.237, 55.9026],
            [25.635, 19.0328],
            [54.367, 26.1784],
            [91.46, 50.4114],
            [24.519, 72.9339],
            [73.054, 36.3039],
            [73.046, 68.0719],
            [62.477, 93.1079],
            [79.401, 82.7558],
            [28.4, 35.4844],
            [79.931, 18.5114],
            [47.193, 38.2619],
            [37.623, 15.8505]
        ],
        groups: [
            {
                labelBox: {
                    x: 11.3,
                    y: 25.3,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [10.488, 12.7111],
                    [16.697, 33.3493],
                    [25.635, 19.0328],
                    [28.4, 35.4844]
                ]
            },
            {
                labelBox: {
                    x: 40,
                    y: 16.2,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [40.027, 26.9517],
                    [54.367, 26.1784],
                    [47.193, 38.2619],
                    [37.623, 15.8505]
                ]
            },
            {
                labelBox: {
                    x: 67.3,
                    y: 7.1,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [91.481, 11.7596],
                    [68.649, 22.6441],
                    [86.396, 31.4793],
                    [79.931, 18.5114]
                ]
            },
            {
                labelBox: {
                    x: 14.1,
                    y: 59.6,
                    w: 20,
                    h: 5.5
                },
                slots: [[8.505, 53.9259], [24.237, 55.9026]]
            },
            {
                labelBox: {
                    x: 47.7,
                    y: 54.7,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [39.881, 49.5138],
                    [58.983, 44.5451],
                    [73.054, 36.3039]
                ]
            },
            {
                labelBox: {
                    x: 69.4,
                    y: 60.3,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [78.1, 49.4533],
                    [87.273, 68.513],
                    [91.46, 50.4114],
                    [73.046, 68.0719]
                ]
            },
            {
                labelBox: {
                    x: 16.2,
                    y: 75.7,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [8.642, 94.6732],
                    [37.844, 71.4192],
                    [11.095, 74.3298],
                    [24.519, 72.9339]
                ]
            },
            {
                labelBox: {
                    x: 52.6,
                    y: 82,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [49.888, 93.4181],
                    [75.064, 94.891],
                    [62.477, 93.1079]
                ]
            },
            {
                labelBox: {
                    x: 60.3,
                    y: 73.6,
                    w: 20,
                    h: 5.5
                },
                slots: [
                    [91.399, 87.6046],
                    [60.042, 71.4665],
                    [79.401, 82.7558]
                ]
            }
        ]
    },
    [__xT("Oi-XPVNsB9G8YDoldIpcqou2")]: {
        id: __xT("Oi-XPVNsB9G8YDoldIpcqou2"),
        label: __xT("CuFRu0"),
        file: __xT("-0aquxPAqVEq_xGTFVYjlLuauY4q0PtPi40"),
        width: 994,
        height: 994,
        sha256: __xT("EMtt1tG8XkMLShj5Vd2R8hKv7WIxX7bpg8iBCsgdncH1ekmOVRkIlnl2xKl3qvpSwJfVEVZlrE0TSIYyZ4LExsNlbaIbO3loWR5uILkFCEwQaghhFTwkJbNfowEZii58qLPirOv9zt6zP6TrOj693Fh5_CB0OMchqOBH6ycaUnF"),
        aliases: [
            __xT("CuFRu0"),
            __xT("_JAMKcu4ZszLzChJ_B9"),
            __xT("_JAMKcu43jzLzChJh-9"),
            __xT("Ci-XPVNsB9GQY3oldIpcqou2"),
            __xT("x7pl08"),
            __xT("CuEZur"),
            __xT("RiQHZr"),
            __xT("VeDXkZUi56o"),
            __xT("p0aquxPAqVEU_XGTFVYjlLuaf84c0acPNE0"),
            __xT("E1XakaHRGDHaWpdM8na2WIL9KCYEEFGcvLU7oCLEkalnUFz4GyDkwPsHYPOrxet0aBdOOv9pKmsDmK1ISzdldAQl27xGL89YEfEfB4mt")
        ],
        slots: [
            [78.78169, 8.741],
            [76.255533, 87.087],
            [8.251509, 41.19],
            [56.795775, 47.92],
            [91.714286, 44.133],
            [44.531187, 16.214],
            [49.957746, 73.818],
            [34.774648, 38.345],
            [84.660966, 65.588],
            [71.148893, 29.146],
            [10.573441, 22.577],
            [67.314889, 67.845],
            [91.48994, 28.227],
            [76.306841, 44.794],
            [54.613682, 30.633],
            [31.783702, 11.332],
            [58.631791, 18.159],
            [31.933602, 26.01],
            [70.739437, 56.356],
            [45.828974, 42.688],
            [88.963783, 54.796],
            [47.260563, 57.825],
            [44.607646, 30.246],
            [66.580483, 41.374],
            [69.414487, 77.254],
            [15.432596, 31.852]
        ],
        groups: [
            {
                labelBox: {
                    x: 12.474849,
                    y: 15.492958,
                    w: 20.120724,
                    h: 5.030181
                },
                slots: [
                    [8.251509, 41.19],
                    [10.573441, 22.577],
                    [31.933602, 26.01],
                    [15.432596, 31.852]
                ]
            },
            {
                labelBox: {
                    x: 44.16499,
                    y: 33.098592,
                    w: 20.120724,
                    h: 5.030181
                },
                slots: [
                    [56.795775, 47.92],
                    [54.613682, 30.633],
                    [45.828974, 42.688],
                    [66.580483, 41.374]
                ]
            },
            {
                labelBox: {
                    x: 67.404427,
                    y: 19.71831,
                    w: 20.120724,
                    h: 5.030181
                },
                slots: [[78.78169, 8.741], [71.148893, 29.146]]
            },
            {
                labelBox: {
                    x: 40.643863,
                    y: 59.859155,
                    w: 20.120725,
                    h: 5.030181
                },
                slots: [[49.957746, 73.818], [47.260563, 57.825]]
            },
            {
                labelBox: {
                    x: 62.474849,
                    y: 59.859155,
                    w: 20.120724,
                    h: 5.030181
                },
                slots: [
                    [76.255533, 87.087],
                    [84.660966, 65.588],
                    [67.314889, 67.845],
                    [70.739437, 56.356],
                    [88.963783, 54.796],
                    [69.414487, 77.254]
                ]
            },
            {
                labelBox: {
                    x: 70.221328,
                    y: 33.802817,
                    w: 20.120724,
                    h: 5.030181
                },
                slots: [
                    [91.714286, 44.133],
                    [91.48994, 28.227],
                    [76.306841, 44.794]
                ]
            },
            {
                labelBox: {
                    x: 37.826962,
                    y: 21.830986,
                    w: 16.096579,
                    h: 5.030181
                },
                slots: [[34.774648, 38.345], [44.607646, 30.246]]
            },
            {
                labelBox: {
                    x: 54.024145,
                    y: 10.56338,
                    w: 16.096579,
                    h: 5.030181
                },
                slots: [[58.631791, 18.159]]
            },
            {
                labelBox: {
                    x: 34.305835,
                    y: 9.15493,
                    w: 16.096579,
                    h: 5.030181
                },
                slots: [[44.531187, 16.214], [31.783702, 11.332]]
            }
        ]
    },
    nagoya: {
        id: __xT("oR0ZjTH0SyKoWjGG"),
        label: __xT("9pp9kpx4"),
        file: __xT("9wY5Pul3rMcyUYPnpVdcm5GVtk8"),
        width: 1e3,
        height: 1e3,
        sha256: __xT("Fwtt1tG82k1DShY5zFAF80nvJFIgX7bpsY3UCsad5BHyekeOYJgvlnl2SbhKqvbSKJjMEVRlrE06SIxymELzxselbvntOwxoxZdOILnFC5UjagHhFyw1J1mfowF0iUR8QtsKrG39VL6YP6Xrjstj3Ff5N7BlOyMhG5u_6M-al2F"),
        aliases: [
            __xT("9pp9kpx4"),
            __xT("JwKo-Rwnmpj"),
            __xT("xR0ZjTH0SyKoWjGG"),
            __xT("xY_EBGsqAvZfWDqLZIX_E_DGqc70X0"),
            __xT("HCJWt_Hh"),
            __xT("4CydtQHh")
        ],
        slots: [
            [91.489, 15.583825],
            [16.768, 50.26255],
            [88.098, 63.397425],
            [52.421, 67.8711],
            [51.343, 34.018375],
            [18.411, 19.731525],
            [21.539, 77.8539],
            [88.999, 39.517175],
            [81.152, 87.0756],
            [44.345, 89.38545],
            [66.617, 13.25185],
            [70.11, 39.2384],
            [62.803, 88.342625],
            [36.595, 14.014425],
            [70.232, 68.90655],
            [34.627, 59.23055],
            [33.977, 40.369725],
            [53.465, 52.060575],
            [16.148, 34.955],
            [51.595, 7.6675],
            [72.534, 54.189],
            [19.759, 63.9889],
            [51.923, 20.938075],
            [8.543, 76.52345],
            [79.14, 18.979275]
        ],
        groups: [
            {
                labelBox: {
                    x: 25.3,
                    y: 25.85,
                    w: 20,
                    h: 7.4
                },
                slots: [[18.411, 19.731525], [16.148, 34.955]]
            },
            {
                labelBox: {
                    x: 38.6,
                    y: 10.45,
                    w: 20,
                    h: 7.4
                },
                slots: [
                    [36.595, 14.014425],
                    [51.595, 7.6675],
                    [51.923, 20.938075]
                ]
            },
            {
                labelBox: {
                    x: 65.2,
                    y: .6,
                    w: 20,
                    h: 6.75
                },
                slots: [
                    [91.489, 15.583825],
                    [66.617, 13.25185],
                    [79.14, 18.979275]
                ]
            },
            {
                labelBox: {
                    x: 27.4,
                    y: 46.15,
                    w: 20,
                    h: 7.4
                },
                slots: [
                    [16.768, 50.26255],
                    [21.539, 77.8539],
                    [44.345, 89.38545],
                    [34.627, 59.23055],
                    [33.977, 40.369725],
                    [19.759, 63.9889],
                    [8.543, 76.52345]
                ]
            },
            {
                labelBox: {
                    x: 49.1,
                    y: 42.65,
                    w: 20,
                    h: 7.4
                },
                slots: [
                    [88.098, 63.397425],
                    [52.421, 67.8711],
                    [81.152, 87.0756],
                    [70.11, 39.2384],
                    [62.803, 88.342625],
                    [70.232, 68.90655],
                    [53.465, 52.060575],
                    [72.534, 54.189]
                ]
            },
            {
                labelBox: {
                    x: 52.6,
                    y: 24.45,
                    w: 20,
                    h: 7.4
                },
                slots: [[51.343, 34.018375], [88.999, 39.517175]]
            }
        ]
    }
}, A = (e) => String(e ?? "").normalize(__xT("RTZ3kZUiU1o")).trim().toLocaleLowerCase();
function se(e) {
    let t = [e.displayName, ...e.aliases ?? []].map(A);
    return Object.values(oe).find((e) => e.aliases.some((e) => t.includes(A(e)))) ?? null;
}
function ce(e) {
    if (e.mapLevel === null)
        return [];
    let t = [e.displayName, ...e.aliases ?? []].map(A).filter(Boolean), n = (e.features ?? []).flatMap((e) => [e.source, ...e.source?.references ?? []]).map((e) => A(e?.quote)).filter(Boolean), r = (e) => !e || __xR("rIJYIwUHbn-vSmP5InmdPXSTdY437qNsKkBiOkmqeF2ctqjhxVHMEIlEOFkmPmelFFewVdXUFJwOgH0_p1BKNCg_1NN_uO7v4hfcKOGKQ33gQLTzvv3mm2u_tN38wT0Jw_MYugzMleC5ETktpNZj8-9gxkOvSAQvPdhAAK2I7zdUCm4HM1MKH-6B2IX0kbNjkPKIgn8WB9xZw1emM_0wEtb904g3mybNdXR6UE83dvC6mFDvB9uKreE2OPCkGLq3Dk2Zx8", "u").test(e);
    return Object.values(oe).filter((e) => e.aliases.some((e) => {
        let i = A(e);
        return n.some((e) => e.startsWith(i) && t.some((t) => {
            let n = e.slice(i.length), a = n.indexOf(t);
            return a >= 0 && r(n.slice(0, a).trim()) && r(n.slice(a + t.length).trim());
        }));
    }));
}
function le({ moduleUrl: e = import.meta.url, fetchImpl: t = globalThis.fetch } = {}) {
    let n = new URL(e), r = new URL(n.pathname.includes(__xT("bllJ-JvsRUeEsFi1PXGDNr")) ? __xT("HnYrHck-ViTpSKITZ8Be_dmOjKG3EkgT_dcNKAONrci_votGeQ74wX35FzhNY8") : __xT("GbIz7uj099bSAMBKKBvDtcy7bIhza6bZ_ZR3Tp7hVhwgQRR8AaAzG8"), n), i = new Map();
    return (e) => {
        let n = oe[e];
        if (!n)
            throw Error(__xT("BCOlF_L1mKv_cCX7S4dE3r"));
        return ae(__xT("ayZEk3aiGUo"), n, () => {
            if (!i.has(e)) {
                let a = Promise.resolve().then(() => t(new URL(n.file + __xT("DmJI-8RJ") + n.sha256.slice(0, 16), r).href)).then((e) => {
                    if (!e.ok)
                        throw Error(__xT("GJeN9MRHunuyzSmTRjWf6UvibNsk10"));
                    return e.text();
                }).catch((t) => {
                    throw i.delete(e), t;
                });
                i.set(e, a);
            }
            return i.get(e);
        });
    };
}
function ue(e, t) {
    let n = oe[e], r = new Set(), i = 0;
    return t.map((e) => {
        let t = e.entityId ? n.groups[i++] : null, a = t?.slots ?? n.slots, o = [...new Map([...a, ...n.slots].filter((e) => !r.has(e.join(__xT("FkF")))).map((e) => [e.join(__xT("FkF")), e])).values()].slice(0, e.siteIds.length);
        for (let e of o)
            r.add(e.join(__xT("FkF")));
        let s = e.siteIds.map((e, t) => {
            let r = o[t] ?? n.slots[t % n.slots.length];
            return {
                id: e,
                x: r[0],
                y: r[1]
            };
        });
        return {
            ...e,
            labelBox: t?.labelBox ?? null,
            points: s,
            contours: [],
            contour: null
        };
    });
}
var j = (e) => String(e ?? "").normalize(__xT("RTZ3kZUiU1o")).trim().toLocaleLowerCase(), de = new Set([
    __xT("xLpb00"),
    __xT("xLVH08"),
    __xT("yFbUdtmZ_B5XKI5lAcj"),
    __xT("OQ--gLGIbt8m08"),
    __xT("DYtb00"),
    __xT("DYrH08"),
    __xT("6KQOZr"),
    __xT("u6J--iZJ"),
    __xT("r8avuxzA_DFi_xrT2DYzlmmaQ0490s-PU40"),
    __xT("0JM5Vw659vKVgWzd8UYpA7QUVxyLxxudLYHuIaEH2P0M9O_7VVUKI5Ej0Vs44zFp"),
    __xT("fuLb00"),
    __xT("La0H08"),
    __xT("yfOjuujsO90"),
    __xT("_Q-WgmYIJw8m08"),
    __xT("kr_bBQVqsaZGW8_LBgXbENFG_-79X0"),
    __xT("uHdTj8"),
    __xT("_f-TgmFIow8f08")
].map(j)), fe = new Set([__xT("CuFRu0"), __xT("Ci-XPVNsB9GQY3oldIpcqou2")].map(j));
function pe(e) {
    if (Object.hasOwn(e, __xT("pVlp-J3sa6KMsF_1aXQiNr")) && [
        null,
        __xT("ayZEk3aiGUo"),
        __xT("RGBMGqc_lEEkwZY8ngD"),
        __xT("ZQ-VgLlIYL8e08")
    ].includes(e.mapLevel))
        return e.mapLevel;
    if ([__xT("AyZEk3ai_Uo"), __xT("TVlW-JesV1KVsEp1svQ5Nr")].includes(e.mapRole))
        return null;
    let t = [e.displayName, ...e.aliases ?? []].map(j);
    return se(e) || t.some((e) => fe.has(e)) ? __xT("ayZEk3aiGUo") : t.some((e) => de.has(e)) ? __xT("RGBMGqc_lEEkwZY8ngD") : null;
}
function me(e, t) {
    let n = new Map(Array.from(t, (e) => [e, e]));
    return (t) => {
        let r = new Set();
        for (; t && !n.has(t.entityId) && !r.has(t.entityId);)
            r.add(t.entityId), t = e.get(t.parentEntityId);
        let i = n.get(t?.entityId) ?? null;
        for (let e of r)
            n.set(e, i);
        return i;
    };
}
function he(e) {
    let t = e.places ?? [], n = new Map(t.map((e) => [e.entityId, e])), r = new Set(e.mapRootIds ?? []), i = new Map(t.map((e) => [e.entityId, pe(e)])), a = [], o = new Set();
    function s(e) {
        if (!(o.has(e) || !n.has(e))) {
            o.add(e), a.push(e);
            for (let t of n.get(e).childEntityIds ?? [])
                s(t);
        }
    }
    for (let e of r)
        s(e);
    for (let e of t)
        n.has(e.parentEntityId) || s(e.entityId);
    for (let e of t)
        s(e.entityId);
    let c = new Map(), l = new Set(), u = (e, t, n) => c.set(e.entityId, {
        id: e.entityId,
        rootPlaceId: e.entityId,
        cityId: t === __xT("ayZEk3aiGUo") ? e.entityId : null,
        label: e.displayName,
        assetId: t === __xT("ayZEk3aiGUo") ? se(e)?.id ?? null : null,
        mapAssetId: e.mapAssetId ?? null,
        kind: t,
        rootMapRole: n,
        placeIds: [],
        entryIds: [],
        parentSheetId: null
    });
    for (let e of a) {
        let t = n.get(e), a = i.get(e), o = (t.childEntityIds ?? []).map((e) => n.get(e)).filter(Boolean), s = !n.has(t.parentEntityId), c = o.some((e) => e.mapRole !== __xT("TVlW-JesV1KVsEp1svQ5Nr")), d = o.some((e) => i.get(e.entityId) || [__xT("a3Z6kiAiNUo"), __xT("AyZEk3ai_Uo")].includes(e.mapRole) || !e.mapRole && e.childEntityIds?.length);
        a && o.length ? u(t, a, c ? __xT("a3Z6kiAiNUo") : __xT("AyZEk3ai_Uo")) : !a && t.mapRole !== __xT("TVlW-JesV1KVsEp1svQ5Nr") && (o.length && (s && c && (t.mapRole === __xT("a3Z6kiAiNUo") || !t.mapRole && d) || !s && t.mapLevel !== null && c && (t.mapStyle || o.some((e) => i.get(e.entityId) === __xT("RGBMGqc_lEEkwZY8ngD")))) ? u(t, __xT("2eZ6kiAi_Uo"), c ? __xT("a3Z6kiAiNUo") : __xT("AyZEk3ai_Uo")) : s && (o.length || t.mapRole !== __xT("a3Z6kiAiNUo") && r.has(e) && t.mapRootEntityId === e) && l.add(e));
    }
    let d = l.size ? {
        id: __xT("o8_bBGxq4XZ9W8-LHgXzENrG_-7IX0"),
        label: __xT("fHq_R1i0uKW"),
        kind: __xT("ZQ-agmWIJw8808"),
        rootIds: [...l],
        placeIds: [],
        entryIds: [],
        parentSheetId: null
    } : null;
    d && c.set(d.id, d);
    let f = new Map(), p = new Set(), m = me(n, [...c.keys(), ...l]);
    for (let e of a) {
        let t = m(n.get(e)), r = l.has(t) ? d : c.get(t);
        f.set(e, r?.id ?? null), r ? r.placeIds.push(e) : p.add(e);
    }
    for (let e of c.values())
        if (e.rootPlaceId) {
            let t = f.get(n.get(e.rootPlaceId).parentEntityId);
            t && t !== e.id && (e.parentSheetId = t, c.get(t).entryIds.push(e.rootPlaceId));
        }
    if (d) {
        let e = new Set(d.placeIds.flatMap((e) => ce(n.get(e))).map((e) => e.id));
        l.size === 1 && e.size === 1 && (d.assetId = [...e][0]);
    }
    for (let e of c.values())
        if (e.kind === __xT("2eZ6kiAi_Uo")) {
            let t = new Set(e.placeIds.flatMap((e) => ce(n.get(e))).map((e) => e.id));
            t.size === 1 && (e.assetId = [...t][0]);
        }
    let h = e.userPosition, g = f.get(h?.placeEntityId), _ = [...c.values()], v = _[0]?.id ?? null;
    if (h?.isCurrent === !0 && g) {
        let e = _.findIndex((e) => e.id === g);
        e > 0 && _.unshift(..._.splice(e, 1));
    }
    return {
        sheets: _,
        placeSheets: f,
        outside: p,
        byId: n,
        order: a,
        defaultSheetId: g ?? v
    };
}
function ge(e, t, n) {
    let { sheets: r, byId: i, outside: a, order: o } = t, s = r.find((e) => e.id === n), c = new Set(s?.entryIds ?? []), l = new Set(s ? [...s.placeIds, ...c] : a), u = o.filter((e) => l.has(e)).map((e) => {
        let t = i.get(e), n = c.has(e);
        return {
            ...t,
            parentEntityId: l.has(t.parentEntityId) ? t.parentEntityId : null,
            childEntityIds: (t.childEntityIds ?? []).filter((e) => l.has(e)),
            ...n || (pe(t) || t.mapRole === __xT("a3Z6kiAiNUo")) && !t.childEntityIds?.length ? { mapRole: __xT("AyZEk3ai_Uo") } : {}
        };
    }), d = s?.rootIds ?? (s ? [s.rootPlaceId] : []);
    if (s?.kind === __xT("ZQ-agmWIJw8808"))
        for (let e of u)
            e.parentEntityId || (e.mapRole = __xT("AyZEk3ai_Uo"));
    else if (s) {
        let e = u.find((e) => e.entityId === s.rootPlaceId);
        e.mapRole = s.rootMapRole;
    }
    return {
        ...e,
        places: u,
        mapRootIds: d,
        mapEntryIds: [...c],
        outsideRootIds: s ? [] : u.filter((e) => !e.parentEntityId).map((e) => e.entityId)
    };
}
function _e(e) {
    let t = e.places ?? [], n = new Map(t.map((e) => [e.entityId, e]));
    return (e.unassignedPlaceIds ?? []).filter((e) => {
        let t = n.get(e);
        return t && !n.has(t.parentEntityId) && !t.childEntityIds?.length && t.mapRootEntityId !== e && ![__xT("ayZEk3aiGUo"), __xT("ZQ-VgLlIYL8e08")].includes(t.mapLevel) && pe(t) !== __xT("RGBMGqc_lEEkwZY8ngD");
    });
}
function ve(e, t) {
    let n = e.places ?? [], r = new Map(n.map((e) => [e.entityId, e])), i = (e.mapRootIds ?? []).filter((e) => r.has(e)), a = (e) => e && !e.directoryOnly && e.mapRole !== __xT("TVlW-JesV1KVsEp1svQ5Nr"), o = n.some((e) => !e.directoryOnly && [__xT("a3Z6kiAiNUo"), __xT("AyZEk3ai_Uo")].includes(e.mapRole)), s = (e) => e && !e.directoryOnly && e.mapRole === __xT("a3Z6kiAiNUo"), c = (e) => e && (s(e) || !e.mapRole && (e.childEntityIds ?? []).some((e) => s(r.get(e)))), l = t;
    if (l && !a(r.get(l)) && (l = void 0), l === void 0) {
        let e = i.length === 1 ? r.get(i[0]) : null;
        for (l = o && c(e) ? e.entityId : null; l;) {
            let e = r.get(l).childEntityIds ?? [];
            if (e.length !== 1 || !s(r.get(e[0])) || !r.get(e[0]).childEntityIds?.length)
                break;
            l = e[0];
        }
    }
    let u = r.get(l), d = u ? u.childEntityIds ?? [] : i, f = [], p = new Set(e.mapEntryIds ?? []), m = (e) => p.size ? (r.get(e)?.childEntityIds ?? []).flatMap((e) => p.has(e) ? [e] : m(e)) : [], h = (e) => {
        let t = r.get(e);
        return a(t) ? c(t) ? (t.childEntityIds ?? []).flatMap(h) : [e, ...m(e)] : m(e);
    };
    if (!o)
        f.push({
            entityId: null,
            siteIds: d.filter((e) => a(r.get(e)))
        });
    else if (u?.mapRole === __xT("AyZEk3ai_Uo"))
        f.push({
            entityId: null,
            siteIds: [l, ...m(l)]
        });
    else {
        let e = [];
        for (let t of d) {
            let n = r.get(t);
            if (!a(n)) {
                e.push(...m(t));
                continue;
            }
            c(n) ? f.push({
                entityId: t,
                siteIds: h(t)
            }) : e.push(...h(t));
        }
        e.length && f.push({
            entityId: u?.mapRole === __xT("a3Z6kiAiNUo") && !f.length ? l : null,
            siteIds: e
        });
    }
    let g = [...new Set(f.flatMap((e) => e.siteIds))], _ = [], v = u;
    for (; v;)
        _.unshift(v.entityId), v = r.get(v.parentEntityId);
    return {
        scopeId: l,
        groups: f,
        pinIds: g,
        treeRootIds: (u?.mapRole === __xT("AyZEk3ai_Uo") ? [l] : d).filter((e) => r.has(e)),
        trail: _
    };
}
var M = new Map(), ye = new Map();
for (let e of s) {
    let t = JSON.stringify(f[e]);
    M.has(t) || M.set(t, e), ye.set(e, M.get(t));
}
var N = (e) => ye.get(c(e)) ?? null, be = (e) => String(e).replaceAll(__xT("g_F"), __xT("0f-TgLjIYLC908")).replaceAll(__xT("k_F"), __xT("TR0hjp50SyKEW5oG")).replaceAll(__xT("xkF"), __xT("cTZxk3aij1o")), xe = (e) => `${__xT("sQ838Jtl24CdzT3bIH_b2DYp1lFiX5nSzHptBR3ZOeJsfxoinBMWtqKHGwUUZzgTc9YEwGNUSJ4lhulk588waI3TmFXXsgk7_eDDf9HE0sA9XWJiLRWvzN-y9OMfePvJs0zR8A40BvlhhOk2TDfKPbzidFVsq0rJG30TfUiNjC-_Ba-kpwR2ecXmiZr3FuClVSuSrua54QyDdidiurhg7S7htgwo720T_jl2ESBrdtdcfhlvyKQiPu5VaGBCguQKJaApRPfh1otX41uPmA-eTKTqKCaXvl718Wj_Vxd6WnVkrvX7UHsknvWtWFsgySZCKytu5kq4bcYPAAxYrb7ISCecGC-frgQ7y6wZyX7Mbw2EuTYy630wV-Zv49VhqG9z")}${f[c(e) ?? __xT("xZ0ZjpQ01eKVWjrG")].map(([e, t]) => `${__xT("xkF")}${e}${__xT("kkF")}${Object.entries(t).map(([e, t]) => `${e}${__xT("FKGWZr")}${be(t)}${__xT("k_F")}`).join(__xT("kkF"))}${__xT("xpGoZr")}`).join("")}${__xT("rhH_jpC0kTKAW5rG")}`, P = (e) => String(e ?? "").normalize(__xT("RTZ3kZUiU1o")).toLocaleLowerCase(__xT("if--gKjIxM8P08")).trim(), Se = (e) => String(e ?? "").replace(__xR("j1JB-CSJ", "gu"), __xT("kkF")).trim(), Ce = 24;
function we(e, { rootIds: t = [], unassignedIds: n = [] } = {}) {
    let r = new Map(e.map((e) => [e.entityId, e])), i = new Map(), a = new Map(), o = new Map(), s = new Map(), c = e.map((e) => {
        let t = r.has(e.parentEntityId) ? e.parentEntityId : null, n = i.get(t) ?? [];
        n.push(e.entityId), i.set(t, n);
        let c = [], l = new Set([e.entityId]), u = t;
        for (; u && r.has(u) && !l.has(u);) {
            l.add(u);
            let e = r.get(u);
            c.push(e.displayName), u = e.parentEntityId;
        }
        c.reverse();
        let d = c.map(P), f = JSON.stringify([...d, P(e.displayName)]), p = o.get(f) ?? [];
        p.push(e.entityId), o.set(f, p);
        let m = (c.length > 3 ? [
            c[0],
            __xT("gOF"),
            ...c.slice(-2)
        ] : c).join(__xT("w1ow-CCJ")), h = JSON.stringify([P(m), P(e.displayName)]);
        s.set(h, (s.get(h) ?? 0) + 1);
        let g = {
            place: e,
            path: c,
            pathNames: d,
            short: m,
            shortKey: h,
            name: P(e.displayName),
            aliases: (e.aliases ?? []).map(P).filter(Boolean)
        };
        return a.set(e.entityId, g), g;
    }), l = new Map(t.map((e, t) => [e, t])), u = new Map(n.map((e, t) => [e, t])), d = (e) => l.get(e) ?? (u.has(e) ? t.length + 1 + u.get(e) : t.length);
    i.get(null)?.sort((e, t) => d(e) - d(t));
    let f = new Map();
    for (let e of o.values()) {
        if (e.length < 2)
            continue;
        let t = new Map();
        for (let n of e) {
            let e = r.get(n), a = i.get(n) ?? [], o = e.features?.find((e) => Se(e.text))?.text || (e.aliases ?? []).find((t) => P(t) !== P(e.displayName)) || a.slice(0, 2).map((e) => r.get(e).displayName).join(__xT("MWF")), s = [`${a.length}${__xT("XeDgWzwO2Jj")}`, Se(o).slice(0, 28)].filter(Boolean).join(__xT("w1yn-CCJ")), c = t.get(s) ?? [];
            c.push(n), t.set(s, c);
        }
        for (let [e, n] of t)
            n.forEach((t, r) => {
                f.set(t, n.length === 1 ? e : `${e}${__xT("ooKz-Y3sXpZEBpUPx4Y_Nr")}${r + 1}${__xT("ciGuLY")}`);
            });
    }
    let p = (e) => {
        let t = a.get(e);
        if (!t)
            return {
                name: "",
                path: "",
                short: "",
                hint: ""
            };
        let { place: n, path: r } = t, i = r.join(__xT("w1ow-CCJ")), o = s.get(t.shortKey) > 1 ? i : t.short;
        return {
            name: n.displayName,
            path: i,
            short: o,
            hint: f.get(e) ?? ""
        };
    }, m = (e, t) => t(e.place.entityId);
    function h(e, t) {
        let n = P(e).split(__xR("ZLYoPBD3YMX0PfJntV5yInYVYk8", "u")).filter(Boolean);
        if (!n.length)
            return [];
        let r = [];
        for (let e of c) {
            if (!m(e, t))
                continue;
            let i = 0, a = 0, o = 0;
            n.every((t) => e.name.includes(t) ? (i++, e.name === t && a++, !0) : e.aliases.some((e) => e.includes(t)) ? (o++, !0) : e.pathNames.some((e) => e.includes(t))) && r.push({
                id: e.place.entityId,
                own: i,
                exact: a,
                alias: o
            });
        }
        return r.sort((e, t) => t.exact - e.exact || t.own - e.own || t.alias - e.alias), r.map((e) => e.id);
    }
    function g(e, t) {
        let n = a.get(e);
        if (!n)
            return [];
        let r = [n.name, ...n.aliases], i = [];
        for (let e of c) {
            if (!m(e, t))
                continue;
            let a = e.name === n.name, o = r.includes(e.name) || e.aliases.some((e) => r.includes(e)), s = Math.min(n.name.length, e.name.length) >= 2 && (n.name.includes(e.name) || e.name.includes(n.name)), c = 0;
            for (; n.pathNames.at(-1 - c) && n.pathNames.at(-1 - c) === e.pathNames.at(-1 - c);)
                c++;
            (a || o || s || c && e.name.slice(0, 2) === n.name.slice(0, 2)) && i.push({
                id: e.place.entityId,
                similarity: a ? 3 : o ? 2 : 1,
                suffix: c
            });
        }
        return i.sort((e, t) => t.similarity - e.similarity || t.suffix - e.suffix), i.slice(0, 5).map((e) => e.id);
    }
    return {
        byId: r,
        children: i,
        label: p,
        search: h,
        suggest: g
    };
}
function Te({ index: e, documentRef: t, eligible: n, value: r, selected: i = null, allowTop: a = !1, suggestions: o = null, collapsed: s = !1, label: c = __xT("oqiEt1c0sZo"), onChange: l = () => { } }) {
    let u = (e, n = "", r = "") => {
        let i = t.createElement(e);
        return i.className = n, i.textContent = r, i;
    }, d = (e, t, n) => {
        let r = u(__xT("bR0Hjpf0keK6WjrG"), e, t);
        return r.type = __xT("bR0Hjpf0keK6WjrG"), r.addEventListener(__xT("CQ-2gLGIoM8d08"), n), r;
    }, f = u(__xT("m1JZ-D5J"), __xT("S8pEBcEY26SEhRgFnOS7tjSkbWuXOBMhMkF4tJyjLud")), p = u(__xT("m1JZ-D5J"), __xT("UdGeKTAOFLE4pto9WDgp-qkNEyBVMP6GT96mgh2NzE0DEfLDpEBYlUlSk1G")), m = u(__xT("wS-4gmFIzw8i08"), __xT("OKdt9VqkGFu7S07cAurltpiA35JNmhWQQERL_yjENpKZAyf8pFAFwkiLAkG7n_JqYeOntCF4vxlNsxx_OYxXrcw-XnnQaPRxherN9Fz4yi02umzC9cnZEGLKw88"));
    m.type = __xT("MJ0CjTO0gTKaWjFG"), m.placeholder = __xT("lJ7I19PmKlNuvolO-CONNrg4_us"), m.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), m.placeholder), m.addEventListener(__xT("pGBEGqB_eOErwZV8uID"), (e) => {
        e.key === __xT("9S-4gmWIJw8C08") && !e.isComposing && e.keyCode !== 229 && (e.preventDefault?.(), e.stopPropagation?.());
    });
    let h = u(__xT("m1JZ-D5J"), __xT("UdGeKTAOFLE4pto9WDgp-qkNEyBVMP6GT96mgh2NzE0DEfwDVOBzlUrSxmG")), g = u(__xT("m1JZ-D5J"), __xT("PnSbtEgOxpayrcGqnFehVz8Mqe6Xu3KWFBtPBUKkTqV4KESc2xnVxjgU")), _ = u(__xT("m1JZ-D5J"), __xT("UdGeKTAOFLE4pto9WDgp-qkNEyBVMP6GT96mgh2NzE0DEfwDVOBzlUrSxmG")), v = u(__xT("m1JZ-D5J"), __xT("n4hudOvnhev5B3xcTjNkGaq6kciguZSIv2IHM6L5BL5xxBRlMX6Nluju639L5FGUhDqI_YbIgnl")), y = d(__xT("woCrG7fU8DHt-rLNUFijlV3aNmTYSrfITWq2RNy_ix8Cwp-fcAt2ioC7k0945ZKPKfX_rTIeT5-t_Faql9NgITX2EnRzYQagmApgd65fDP3j314QkTollNhD5pCoWKThy7M9psV3555Dac3gxh8"), __xT("yHRYn0"), () => {
        m.value = "", x = 0, D(), m.focus?.({ preventScroll: !0 });
    });
    v.append(m, y), p.append(v, h, g, _);
    let b = null, x = 0, S = o !== null, C = new Set();
    for (let [t, r] of e.byId)
        if (n(t)) {
            let n = new Set([t]), i = r.parentEntityId;
            for (; e.byId.has(i) && !n.has(i) && !C.has(i);)
                n.add(i), C.add(i), i = e.byId.get(i).parentEntityId;
        }
    let w = (t) => {
        if (t === "")
            return __xT("hANDt-zLBxdce4QriJW");
        let n = e.label(t);
        return n.name ? [
            n.name,
            n.short,
            n.hint
        ].filter(Boolean).join(__xT("w1yn-CCJ")) : c;
    }, T = s ? d(__xT("x5qd1OHCBAyVHJICiy5gFz-iAN3nCJEN1A4BAlNXKPB4eKeoyrRCMleJz28DwbIr-8jksV7LXWkwvx4H_FICVDrjkwbNZsyM4PqQhUeKp_XzGY"), w(r), () => {
        p.hidden = !p.hidden, T.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), String(!p.hidden)), p.hidden || m.focus?.({ preventScroll: !0 });
    }) : null;
    T && (T.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), c), T.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("8f-TgLdIYM8e08")), p.hidden = !0, f.append(T)), f.append(p);
    let E = (e) => {
        e !== "" && !n(e) || (i ? i.has(e) ? i.delete(e) : i.add(e) : (r = e, T && (T.textContent = w(e), p.hidden = !0, T.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("8f-TgLdIYM8e08")))), l(e), D());
    };
    function D() {
        h.replaceChildren(), g.replaceChildren(), _.replaceChildren();
        let t = !!P(m.value), s = S && !t;
        if (s ? h.append(d(__xT("5ZMmVwI5vaK-gWzd0mYeA74Ubxy3xx3dm00KIaEH4P0M9_w7VlUBI5zjmVs44Ysp"), __xT("xMyxayxCGBeSSzSs"), () => {
            S = !1, x = 0, D();
        })) : !t && b && h.append(d(__xT("5ZMmVwI5vaK-gWzd0mYeA74Ubxy3xx3dm00KIaEH4P0M9_w7VlUBI5zjmVs44Ysp"), __xT("O3jxxEjn"), () => {
            let t = e.byId.get(b)?.parentEntityId;
            b = e.byId.has(t) ? t : null, x = 0, D();
        }), u(__xT("AyZrkigiO6o"), "", e.label(b).name)), i?.size && h.append(u(__xT("AyZrkigiO6o"), "", `${__xT("pi0JnCCJ")}${i.size}${__xT("ciGuLY")}`)), a && !t && !b) {
            let e = d(__xT("6TFSkjVIGoFgVPBegbGbgm9b2pD6qeD1ruBoaneSIB485K0xxxPF6v_ufdi01DJjXMhTHOhQALhaZaoXNIuB0zCqxpNzZHXCfw0EE7PYo69"), __xT("hANDt-zLBxdce4QriJW"), () => E(""));
            e.setAttribute(__xT("NMY5PBd3twX6UzznoDdrm58Vt_8"), ""), e.setAttribute(__xT("vgab2ljK8YdE9SmxSM8aci-19LSQCmH4"), String(r === "")), g.append(e);
        }
        let c = t ? e.search(m.value, n) : s ? o : (e.children.get(b) ?? []).filter((e) => n(e) || C.has(e)), l = x * Ce;
        for (let a of c.slice(l, l + Ce)) {
            let o = u(__xT("m1JZ-D5J"), __xT("nKna7I90n9bXA1MKeBvLtXa7bAhsa6iZqRRuTtHhVhU1QV48Av24G8")), c = e.label(a), l = n(a), f = u(__xT("AyZrkigiO6o"), __xT("UdGeKTAOFLE4pto9WDgp-qkNEyBVMP6GT96mgh2NzE0DEjMDpEBxlUlSk1G"));
            f.append(u(__xT("MJ00jpZ0SyKtWjlG"), "", c.name));
            let p = c.hint || (s ? `${e.children.get(a)?.length ?? 0}${__xT("XeDgWzwO2Jj")}` : "");
            if ((c.short || p) && f.append(u(__xT("ZQ-AgLxIbL8B08"), "", [c.short, p].filter(Boolean).join(__xT("w1yn-CCJ")))), c.path && (f.title = [c.path, c.name].join(__xT("w1ow-CCJ"))), i && l) {
                let e = u(__xT("UP-TgLYIJw8B08"), __xT("QEqjR6IBjZmNrNwucQpMBtezeN9XSTe3ZKsLpEt_I4Pz51aeuJYqSYhYj3NWSHpP6hl")), t = u(__xT("wS-4gmFIzw8i08"));
                t.type = __xT("Vlla-omsRUKSsEn1svQLNr"), t.checked = i.has(a), t.setAttribute(__xT("F0p4BXHYF6xVhReF55S2tjOkRFBtOuihYnFttJajeXd"), a), t.addEventListener(__xT("bJ0GjTO0STKAWjjG"), () => E(a)), e.append(t, f), o.append(e);
            }
            else if (!i && l) {
                let e = d(__xT("6TFSkjVIGoFgVPBegbGbgm9b2pD6qeD1ruBoaneSIB485K0xxxPF6v_ufdi01DJjXMhTHOhQALhaZaoXNIuB0zCqxpNzZHXCfw0EE7PYo69"), "", () => E(a));
                e.setAttribute(__xT("NMY5PBd3twX6UzznoDdrm58Vt_8"), a), e.setAttribute(__xT("vgab2ljK8YdE9SmxSM8aci-19LSQCmH4"), String(r === a)), e.append(f), o.append(e);
            }
            else
                o.append(f);
            if (!t && !s && C.has(a)) {
                let e = d(__xT("OKdy9rpkvduTS0Jc4vrOtT-A35JUmhGQGERq_brE5KelAbh8TW2FwgML4nGanNHqtTOqtDd49shUsSj__rxxrXB-snILaszxKern9FC4JKHoue7C9-nZEQLKZY8"), __xT("SOF"), () => {
                    b = a, x = 0, D();
                });
                e.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), `${__xT("V72mbY")}${c.name}${__xT("gJsbxEjn")}`), o.append(e);
            }
            g.append(o);
        }
        if (c.length || g.append(u(__xT("-kF"), __xT("5JM3Vwa5uuKYgWhd0mYNA7HUTsyvxFadL00nIaEHafHc9_n7oVUKIdhjeosX4Y9p"), s ? __xT("Le-GCM4rjCUNsTQ-VFaEWqF8_Zy54nKbIP-IIr") : __xT("D6JByHMcak0UzGmROEGE3r"))), c.length > Ce) {
            let e = d(__xT("5ZMmVwI5vaK-gWzd0mYeA74Ubxy3xx3dm00KIaEH4P0M9_w7VlUBI5zjmVs44Ysp"), __xT("O3jxxoKP"), () => {
                x--, D(), g.scrollTop = 0;
            }), t = d(__xT("5ZMmVwI5vaK-gWzd0mYeA74Ubxy3xx3dm00KIaEH4P0M9_w7VlUBI5zjmVs44Ysp"), __xT("OejxxoKP"), () => {
                x++, D(), g.scrollTop = 0;
            });
            e.disabled = x === 0, t.disabled = l + Ce >= c.length, _.append(e, u(__xT("AyZrkigiO6o"), "", `${l + 1}${__xT("b5F")}${Math.min(l + Ce, c.length)}${__xT("w1ow-CCJ")}${c.length}`), t);
        }
    }
    return m.addEventListener(__xT("wS-4gmFIzw8i08"), () => {
        x = 0, D(), g.scrollTop = 0;
    }), D(), {
        node: f,
        search: m
    };
}
var F = {
    ...m,
    modern: {
        layouts: {
            1: [[
                    [57.65, 74.95],
                    [8.85, 40.25],
                    [5.45, 85.55],
                    [92.25, 34.55],
                    [48.45, 35.25],
                    [96.45, 92.85],
                    [31.85, 78.25],
                    [91.65, 5.25],
                    [83.35, 63.75],
                    [66.35, 96.75],
                    [70.85, 39.55],
                    [7.65, 62.85],
                    [30.65, 57.05],
                    [28.55, 35.65],
                    [49.85, 54.75],
                    [29.25, 94.55],
                    [74.75, 79.75],
                    [47.25, 96.45],
                    [67.25, 58.15],
                    [85.75, 48.85],
                    [92.65, 19.85],
                    [83.35, 92.85],
                    [18.55, 77.25],
                    [42.75, 84.95],
                    [16.85, 93.45],
                    [54.05, 85.25],
                    [44.85, 68.85],
                    [19.15, 56.05],
                    [38.85, 45.75],
                    [54.95, 64.85],
                    [58.85, 39.75],
                    [81.25, 37.05],
                    [95.25, 60.45],
                    [7.65, 73.65],
                    [68.85, 68.85],
                    [5.25, 52.05],
                    [30.45, 67.65],
                    [96.45, 46.05],
                    [19.65, 46.05],
                    [64.05, 85.65]
                ]],
            2: [[
                    [57.65, 74.95],
                    [8.85, 40.25],
                    [5.45, 85.55],
                    [48.05, 30.95],
                    [96.45, 92.85],
                    [31.85, 78.25],
                    [31.55, 53.25],
                    [66.35, 96.75],
                    [7.65, 62.85],
                    [29.25, 94.55],
                    [30.25, 35.25],
                    [47.25, 96.45],
                    [47.15, 50.55],
                    [81.05, 90.25],
                    [18.55, 77.25],
                    [42.75, 84.95],
                    [43.95, 64.45],
                    [19.75, 52.15],
                    [16.85, 93.45],
                    [54.05, 85.25],
                    [68.75, 83.15],
                    [19.65, 65.25]
                ], [
                    [78.45, 40.05],
                    [80.85, 73.65],
                    [54.55, 60.55],
                    [58.45, 25.85],
                    [61.75, 42.85],
                    [94.85, 35.15],
                    [96.45, 53.25],
                    [70.65, 58.15],
                    [75.05, 25.25],
                    [83.25, 62.05],
                    [89.95, 24.85],
                    [82.05, 50.85]
                ]],
            3: [
                [
                    [8.85, 40.25],
                    [5.45, 85.55],
                    [48.05, 30.95],
                    [40.05, 62.05],
                    [7.65, 62.85],
                    [29.15, 30.05],
                    [4.75, 24.55],
                    [32.55, 45.45],
                    [23.55, 60.55],
                    [47.45, 45.55],
                    [17.65, 26.85],
                    [19.25, 42.55],
                    [19.65, 71.25],
                    [7.65, 73.65],
                    [5.25, 52.05]
                ],
                [
                    [78.45, 40.05],
                    [80.85, 73.65],
                    [54.55, 60.55],
                    [58.45, 25.85],
                    [61.75, 42.85],
                    [94.85, 35.15],
                    [96.45, 53.25],
                    [70.65, 58.15],
                    [75.05, 25.25],
                    [83.25, 62.05],
                    [89.95, 24.85],
                    [82.05, 50.85]
                ],
                [
                    [57.65, 74.95],
                    [14.25, 96.85],
                    [96.45, 92.85],
                    [66.35, 96.75],
                    [35.35, 95.15],
                    [35.25, 74.85],
                    [81.05, 90.25],
                    [50.85, 91.65],
                    [17.25, 84.45],
                    [46.05, 74.85],
                    [24.45, 95.25]
                ]
            ],
            4: [
                [
                    [4.75, 24.55],
                    [45.55, 27.95],
                    [24.55, 19.95],
                    [4.05, 42.45],
                    [39.25, 13.45],
                    [23.85, 31.45],
                    [12.35, 13.25],
                    [35.35, 23.95]
                ],
                [
                    [16.25, 66.65],
                    [47.95, 45.55],
                    [19.25, 42.55],
                    [5.45, 85.55],
                    [40.05, 62.05],
                    [34.65, 43.55],
                    [2.85, 65.25],
                    [28.25, 60.55]
                ],
                [
                    [78.45, 40.05],
                    [80.85, 73.65],
                    [54.55, 60.55],
                    [55.75, 26.85],
                    [73.85, 56.75],
                    [94.85, 35.15],
                    [96.45, 53.25],
                    [75.05, 25.25],
                    [63.45, 42.05],
                    [89.95, 24.85],
                    [85.65, 50.85],
                    [84.45, 61.65]
                ],
                [
                    [57.65, 74.95],
                    [14.25, 96.85],
                    [96.45, 92.85],
                    [66.35, 96.75],
                    [35.35, 95.15],
                    [35.25, 74.85],
                    [81.05, 90.25],
                    [50.85, 91.65],
                    [17.25, 84.45],
                    [46.05, 74.85],
                    [24.45, 95.25]
                ]
            ],
            5: [
                [
                    [4.75, 24.55],
                    [43.55, 30.25],
                    [24.55, 19.95],
                    [42.85, 13.55],
                    [4.05, 42.45],
                    [23.85, 31.45],
                    [12.35, 13.25]
                ],
                [
                    [55.15, 21.35],
                    [93.75, 20.05],
                    [74.15, 22.95],
                    [91.65, 37.65],
                    [75.75, 10.65],
                    [67.65, 35.25],
                    [56.55, 10.65]
                ],
                [
                    [16.25, 66.65],
                    [47.95, 45.55],
                    [19.25, 42.55],
                    [5.45, 85.55],
                    [40.05, 62.05],
                    [34.65, 43.55],
                    [2.85, 65.25],
                    [28.25, 60.55]
                ],
                [
                    [69.95, 53.15],
                    [96.45, 53.25],
                    [80.85, 73.65],
                    [55.65, 35.25],
                    [54.55, 60.55],
                    [83.25, 53.25],
                    [69.35, 64.65]
                ],
                [
                    [57.65, 74.95],
                    [14.25, 96.85],
                    [96.45, 92.85],
                    [66.35, 96.75],
                    [35.35, 95.15],
                    [35.25, 74.85],
                    [81.05, 90.25],
                    [50.85, 91.65]
                ]
            ]
        },
        neutral: [[95.3, 70.565], [95.3, 82.535]],
        all: [
            [57.65, 74.95],
            [18.55, 5.25],
            [16.25, 66.65],
            [59.75, 5.75],
            [94.85, 70.25],
            [94.85, 35.15],
            [58.85, 39.75],
            [23.55, 36.55],
            [17.15, 97.15],
            [94.15, 96.35],
            [86.35, 8.95],
            [66.35, 96.75],
            [4.75, 24.55],
            [36.95, 63.05],
            [44.75, 95.85],
            [39.25, 13.45],
            [75.75, 63.85],
            [78.45, 40.05],
            [57.85, 57.65],
            [31.85, 78.25],
            [41.45, 31.65],
            [8.85, 40.25],
            [64.15, 23.15],
            [74.75, 79.75],
            [24.55, 19.95],
            [93.95, 54.55],
            [5.25, 5.25],
            [5.95, 82.15],
            [7.85, 53.35],
            [38.85, 45.75],
            [29.25, 94.55],
            [78.55, 26.05],
            [87.75, 83.15],
            [23.05, 52.25],
            [73.15, 7.85],
            [93.15, 22.35],
            [42.75, 84.95]
        ]
    },
    town: {
        layouts: {
            1: [[
                    [54.8305, 24.537],
                    [20.4237, 68.4259],
                    [16.0169, 26.5741],
                    [87.2034, 47.3148],
                    [48.5593, 64.9074],
                    [81.1017, 17.1296],
                    [19.0678, 96.3889],
                    [35.5085, 33.6111],
                    [68.2203, 47.8704],
                    [9.7458, 47.5],
                    [35.8475, 16.0185],
                    [27.7119, 50.6481],
                    [69.4068, 32.6852],
                    [2.7966, 67.5],
                    [51.9492, 39.1667],
                    [85, 32.3148],
                    [94.8305, 62.1296],
                    [34.4915, 74.3519],
                    [68.0508, 16.7593],
                    [21.2712, 82.8704],
                    [96.3559, 16.3889],
                    [67.7119, 61.5741],
                    [22.7966, 38.4259],
                    [41.1017, 52.5]
                ]],
            2: [[
                    [54.8305, 24.537],
                    [87.2034, 47.3148],
                    [21.6102, 20.0926],
                    [81.1017, 17.1296],
                    [59.2373, 54.537],
                    [25, 41.2037],
                    [38.7288, 20.0926],
                    [69.4068, 32.6852],
                    [51.9492, 39.1667],
                    [85, 32.3148],
                    [94.8305, 62.1296],
                    [72.6271, 58.2407],
                    [68.0508, 16.7593],
                    [73.3051, 45.0926]
                ], [
                    [20.4237, 68.4259],
                    [5, 34.9074],
                    [48.5593, 64.9074],
                    [19.0678, 96.3889],
                    [40.4237, 42.6852],
                    [2.7966, 67.5],
                    [34.4915, 74.3519],
                    [35.8475, 59.3519],
                    [21.2712, 82.8704],
                    [14.1525, 46.0185],
                    [10.9322, 80.8333]
                ]],
            3: [
                [
                    [45.1695, 20.6481],
                    [87.2034, 13.0556],
                    [93.8136, 53.0556],
                    [15, 22.8704],
                    [66.3559, 15.2778],
                    [25, 41.2037],
                    [30.4237, 17.3148],
                    [92.2881, 31.9444],
                    [51.4407, 34.1667],
                    [27.8814, 29.3519]
                ],
                [
                    [68.2203, 47.8704],
                    [65.8475, 29.7222],
                    [56.8644, 46.5741],
                    [67.7119, 61.5741],
                    [80.0847, 34.1667],
                    [78.2203, 48.7963]
                ],
                [
                    [20.4237, 68.4259],
                    [5, 34.9074],
                    [48.5593, 64.9074],
                    [19.0678, 96.3889],
                    [40.4237, 42.6852],
                    [2.7966, 67.5],
                    [34.4915, 74.3519],
                    [35.8475, 59.3519],
                    [21.2712, 82.8704],
                    [14.1525, 46.0185]
                ]
            ],
            4: [
                [
                    [45.1695, 20.6481],
                    [87.2034, 13.0556],
                    [93.8136, 53.0556],
                    [15, 22.8704],
                    [66.3559, 15.2778],
                    [30.4237, 17.3148],
                    [31.2712, 37.8704],
                    [92.2881, 31.9444],
                    [48.2203, 33.9815]
                ],
                [
                    [68.2203, 47.8704],
                    [65.8475, 29.7222],
                    [56.8644, 46.5741],
                    [67.7119, 61.5741],
                    [80.0847, 34.1667],
                    [78.2203, 48.7963]
                ],
                [
                    [20.4237, 68.4259],
                    [5, 34.9074],
                    [19.0678, 96.3889],
                    [2.7966, 67.5],
                    [18.0508, 46.0185],
                    [21.2712, 82.8704],
                    [32.7966, 60.6481],
                    [31.6102, 82.6852],
                    [10.9322, 80.8333]
                ],
                [[45, 63.6111], [38.2203, 49.7222]]
            ],
            5: [
                [
                    [45.1695, 20.6481],
                    [87.2034, 13.0556],
                    [93.8136, 53.0556],
                    [15, 22.8704],
                    [66.3559, 15.2778],
                    [30.4237, 17.3148],
                    [31.2712, 37.8704],
                    [92.2881, 31.9444]
                ],
                [[71.9492, 40.0926], [59.9153, 39.1667]],
                [
                    [20.4237, 68.4259],
                    [5, 34.9074],
                    [19.0678, 96.3889],
                    [2.7966, 67.5],
                    [18.0508, 46.0185],
                    [21.2712, 82.8704],
                    [32.7966, 60.6481],
                    [31.6102, 82.6852]
                ],
                [[62.9661, 51.0185]],
                [[45, 63.6111], [38.2203, 49.7222]]
            ]
        },
        neutral: [[48.2796, 88.8889], [90.8729, 88.8889]],
        all: [
            [48.5593, 44.1667],
            [94.8305, 62.1296],
            [39.9153, 92.6852],
            [5.1695, 48.9815],
            [90.5932, 11.2037],
            [47.5424, 2.3148],
            [21.1017, 16.0185],
            [66.5254, 73.9815],
            [71.9492, 40.0926],
            [15.339, 73.6111],
            [44.322, 68.4259],
            [68.7288, 7.6852],
            [28.3898, 43.7963],
            [95, 42.3148],
            [39.7458, 22.5],
            [54.8305, 24.537],
            [85.8475, 80.2778],
            [70.9322, 23.9815],
            [66.8644, 57.6852],
            [29.9153, 64.537],
            [10.7627, 33.0556]
        ]
    },
    palace: {
        layouts: {
            1: [[
                    [49.95, 65.85],
                    [17.25, 50.95],
                    [82.45, 77.45],
                    [87.25, 43.95],
                    [49.95, 36.45],
                    [17.25, 82.05],
                    [49.95, 89.25],
                    [68.25, 50.95],
                    [32.45, 66.75],
                    [31.75, 50.55],
                    [67.45, 66.75],
                    [86.85, 59.25],
                    [70.05, 36.45],
                    [18.45, 36.45],
                    [18.45, 66.45],
                    [79.65, 91.65],
                    [72.45, 77.95],
                    [50.85, 48.45],
                    [29.25, 79.65],
                    [29.25, 36.45]
                ]],
            2: [[
                    [49.95, 42.85],
                    [17.25, 50.95],
                    [82.75, 49.45],
                    [24.25, 25.75],
                    [76.45, 24.85],
                    [49.95, 26.65],
                    [31.75, 50.55],
                    [68.25, 50.95],
                    [63.75, 29.85],
                    [36.25, 30.45],
                    [47.25, 55.65],
                    [18.45, 38.85],
                    [76.05, 37.65],
                    [86.85, 37.65]
                ], [
                    [49.95, 89.25],
                    [82.45, 77.45],
                    [17.75, 76.95],
                    [66.45, 77.25],
                    [31.65, 74.85],
                    [79.65, 91.65],
                    [22.05, 90.45]
                ]],
            3: [
                [
                    [49.95, 26.65],
                    [17.25, 50.95],
                    [82.75, 49.45],
                    [24.25, 25.75],
                    [78.45, 20.85],
                    [77.25, 35.25],
                    [18.45, 38.85],
                    [49.65, 14.85],
                    [29.25, 36.45]
                ],
                [
                    [49.95, 42.85],
                    [64.05, 24.45],
                    [35.25, 24.45],
                    [65.25, 50.85],
                    [36.45, 48.45],
                    [50.85, 55.65]
                ],
                [
                    [49.95, 89.25],
                    [82.45, 77.45],
                    [17.75, 76.95],
                    [66.45, 77.25],
                    [31.65, 74.85],
                    [79.65, 91.65],
                    [22.05, 90.45]
                ]
            ],
            4: [
                [
                    [49.95, 26.65],
                    [82.75, 49.45],
                    [19.75, 31.15],
                    [78.45, 20.85],
                    [77.25, 35.25],
                    [49.65, 14.85],
                    [24.45, 19.65],
                    [30.45, 35.25]
                ],
                [[17.25, 50.95], [28.25, 49.75]],
                [
                    [49.95, 42.85],
                    [64.05, 24.45],
                    [35.25, 24.45],
                    [65.25, 50.85],
                    [47.25, 55.65]
                ],
                [
                    [49.95, 89.25],
                    [82.45, 77.45],
                    [17.75, 76.95],
                    [66.45, 77.25],
                    [31.65, 74.85],
                    [79.65, 91.65],
                    [22.05, 90.45]
                ]
            ],
            5: [
                [
                    [49.95, 26.65],
                    [81.45, 30.95],
                    [19.75, 31.15],
                    [86.85, 56.85],
                    [87.25, 43.95],
                    [76.05, 18.45],
                    [49.65, 14.85],
                    [24.45, 19.65]
                ],
                [[17.25, 50.95], [28.25, 49.75]],
                [
                    [49.95, 42.85],
                    [64.05, 24.45],
                    [35.25, 24.45],
                    [65.25, 50.85],
                    [47.25, 55.65]
                ],
                [[75.95, 52.75]],
                [
                    [49.95, 89.25],
                    [82.45, 77.45],
                    [17.75, 76.95],
                    [66.45, 77.25],
                    [31.65, 74.85],
                    [79.65, 91.65],
                    [22.05, 90.45]
                ]
            ]
        },
        neutral: [[5, 15], [5, 85]],
        all: [
            [49.95, 65.85],
            [49.95, 26.65],
            [87.25, 43.95],
            [17.25, 50.95],
            [82.45, 77.45],
            [49.95, 94.65],
            [22.45, 84.35],
            [24.25, 25.75],
            [76.45, 24.85],
            [49.95, 42.85],
            [68.25, 50.95],
            [22.45, 69.35],
            [31.75, 50.55],
            [67.45, 66.75],
            [63.75, 29.85],
            [36.25, 30.45],
            [77.45, 67.45],
            [72.45, 77.95],
            [32.45, 66.75]
        ]
    }
};
F.town = d[__xT("e1Zt0-pl8lM8RHG-JkY34b_P_cCMqqXhAxbDPSVD")].anchors;
var Ee = (e, t, n, r) => ({
    x: e,
    y: t,
    w: n,
    h: r
}), De = (e) => Ee(e.x, e.y, e.w, Math.min(e.h * .55, Math.max(5, e.h * .32)));
function I(e, t, n) {
    let r = Math.min(e.length, Math.max(1, Math.round(Math.sqrt(e.length * t.w * n / t.h)))), i = Math.ceil(e.length / r);
    return e.map((e, n) => ({
        id: e,
        x: t.x + t.w * (n % r + .5) / r,
        y: t.y + t.h * (Math.floor(n / r) + .5) / i
    }));
}
function L(e, t, n) {
    let r = I(e, t, n);
    if (e.length === 2) {
        let e = t.w * n > t.h ? __xT("PkF") : __xT("P2F"), i = e === __xT("PkF") ? t.w : t.h;
        r.forEach((n, r) => {
            n[e] = t[e] + i * (r ? .85 : .15);
        });
    }
    return r;
}
var R = (e, t, n) => e.length <= t.length ? e.map((e, n) => ({
    id: e,
    x: t[n][0],
    y: t[n][1]
})) : n();
function Oe(e) {
    let t = String(e?.displayName ?? "").normalize(__xT("RTZ3kZUiU1o")).toLocaleLowerCase();
    if (!__xR("90YmfCUsvZ1JhB0c748ZfVFl3GvvX7Hn_0iOT0pKAeN8vY", "u").test(t) && __xR("gbS5YUoMFKN2hOKUxqvbrjRptxEn9inkdrCdbnOA-hRsitFCQzLF-WNJR5SBrWzNXV57zP2PSplBKhPP-btaxxbgYMKkAlHjyPiNc33L78a7gEOnMOgvGdfkzb3QnexAnp1YE0", "u").test(t) || __xR("ul_Ofa1m6G8C_O_lusbzH8LFndnMpln-UrFQRP5xOdVMihtK9HDLwGBlwXF66K7-c210Q2SYKD9p0r5_nYpoKNTYdQ2H8HTVv180rs4q7Cp2ILEW3EPF8ee7BeGX8tUXxLFZBzA0I6Zd6zUtpIuCOElQPR3l3AVuN4l0uH14XAoiM_Ab4BmX5bDwEX7Ehx1jU1RPquDAFFsoRjvzsHQqIbF3voVpA-ga18r7oHRQNzoPOh4cRyv7Syvk-skbOoL9MHXgA8fgvsmi0y6-Aq9lVrksIC9", "u").test(t))
        return __xT("VDlM-o1sT6K1sEp1suQGNr");
    for (let [e, n] of [
        [__xT("NtYOPBj36wcxUzEnYVdRmd0V728"), __xR("jv6YFk002HwQdMMK5qvmtXa7rAh4a6pZ_RRCT6Qh6JwXQRO8Ta2xG8", "u")],
        [__xT("1h0CjTR0STKVWfDG"), __xR("JiNnUX7YjZdI9VgFl5SrtfEkRWurOB-hz_FztyUjKud", "u")],
        [__xT("MJ0_jTC0XyKWWf8G"), __xR("vOL-UJRcUSKVMCvj20lwUOmBb2YSXjp0zSVDMgZye0TxNKlwEMqJwWTonjZeeYmh59Gjkr", "u")],
        [__xT("_wY5PBD37McAUzEnoVdPmdoV7n8"), __xR("sYTGxn008cefbMMK5qvmtX17VAh-a6qZvhRCTtQhrJwMQRC8Ta2xG8", "u")],
        [__xT("VDlp-JNsV1KosEK1saQiNr"), __xR("4VojQaKljDMeRHW-Y_Yn4MkPOBCxqqXh4sbTPSxD", "u")],
        [__xT("_K-RPVmsfWQ9YZdl5Ap1qJv2"), __xR("Iujnqf9InL-8MG-earnDP1jbbbD7qmF11XupaI1SjcWv5exxgxPx6NMuOdi91ZEjXwhrHQQQ4LhTZ-WXNgue0YfqAbNbZ01CjtHEE67Yb69", "u")]
    ])
        if (n.test(t))
            return e;
    return __xR("b3LEdJ0xbQuF1mpgM2myTUESYUu3f4ahwdJsspv6MnfLz97wbdVLiqf_cTVEJw-FNg6l24M6z0zWARYeQA5OmOEYPgoH-UujSDSPbI3OeRJBi2_S8FmTR0", "u").test(t) ? __xT("L6JU-DJJ") : __xT("yJ0ejT70k3KtWjdG");
}
function z(e, t, n, r, i, a, o = []) {
    if (!n)
        return R(e, t, a);
    let s = (e) => o.every((t) => e[0] < t.x || e[0] > t.x + t.w || e[1] < t.y || e[1] > t.y + t.h), c = (e) => i.length ? Math.min(...i.map((t) => Math.max(Math.abs(e[0] - t[0]), Math.abs(e[1] - t[1])))) : 100, l = new Map(), u = (e) => e === __xT("yJ0ejT70k3KtWjdG") ? 2 : +(e === __xT("VDlM-o1sT6K1sEp1suQGNr")), d = e.map((e, t) => ({
        id: e,
        index: t,
        use: Oe(r?.get(e))
    })).sort((e, t) => u(e.use) - u(t.use) || e.index - t.index);
    for (let { id: e, use: t } of d) {
        let r = [...n.ground, ...n.outdoorBackup], a = t === __xT("VDlM-o1sT6K1sEp1suQGNr") ? [
            n.building,
            n.nearBuilding,
            r,
            n.backup
        ] : t === __xT("yJ0ejT70k3KtWjdG") ? [r] : [n.sports[t] ?? [], r], o = (e) => !i.some((t) => e[0] === t[0] && e[1] === t[1]), u;
        for (let e of a) {
            let t = e.filter((e) => s(e) && o(e));
            if (t.length) {
                u = t.find((e) => c(e) >= 9.3) ?? t.sort((e, t) => c(t) - c(e))[0];
                break;
            }
        }
        u ??= a.flat().find(s), l.set(e, {
            id: e,
            x: u[0],
            y: u[1]
        }), i.push(u);
    }
    return e.map((e) => l.get(e));
}
function ke(e, t, n = null) {
    let r = d[e]?.regions ?? h[e] ?? h.modern, i = d[e] ? d[e].width / d[e].height : 1, a = t.filter((e) => e.entityId), o = Math.min(5, a.length), s = d[e]?.anchors ?? F[e] ?? F.modern, c = d[e]?.family === __xT("bJ0ZjT40geKFWfDG") ? s.placements : null, l = [], u = a.length > 0 && a.every((e) => !e.siteIds.length) && t.some((e) => !e.entityId && e.siteIds.length), f = t.filter((e) => !e.entityId).reduce((e, t) => e + t.siteIds.length, 0), p = o > 0 && f > s.neutral.length, m = p ? Math.min(5, o + 1) : o, g = (r.layouts[m] ?? []).map((e, t) => ({
        ...e,
        slots: s.layouts[m][t],
        placement: c?.layouts?.[m]?.[t]
    })).sort((e, t) => t.inset.w * t.inset.h - e.inset.w * e.inset.h), _ = p ? g.shift() : null;
    if (_) {
        let e = [...g].sort((e, t) => t.slots.length - e.slots.length || t.inset.w * t.inset.h - e.inset.w * e.inset.h), t = [];
        a.slice(0, g.length).map((e, t) => ({
            group: e,
            index: t
        })).sort((e, t) => t.group.siteIds.length - e.group.siteIds.length).forEach(({ index: n }) => {
            t[n] = e.shift();
        }), g = t;
    }
    let v = u ? g.map((e) => De(e.inset)) : [], y = t.filter((e) => !e.entityId || a.indexOf(e) >= g.length).flatMap((e) => e.siteIds), b = u ? Ee(12, 12, 76, 76) : _?.inset ?? (o ? r.neutral : Ee(12, 12, 76, 76)), x = u ? s.all.filter(([e, t]) => v.every((n) => e < n.x || e > n.x + n.w || t < n.y || t > n.y + n.h)) : _?.slots ?? (o ? s.neutral : s.all), S = u || !o ? c?.all : _?.placement ?? c?.neutral, C = c ? null : new Map(R(y, x, () => L(y, b, i)).map((e) => [e.id, e])), w = 0, T = t.map((e) => {
        if (!e.entityId || w >= g.length)
            return {
                ...e,
                contour: null,
                contours: [],
                inset: b,
                labelBox: null,
                points: C ? e.siteIds.map((e) => C.get(e)) : []
            };
        let { contours: t, inset: r, slots: a, placement: o } = g[w++], s = De(r), c = s.h, d = c + (r.h - c) * .15, f = Ee(r.x, r.y + d, r.w, r.h - d);
        return {
            ...e,
            contour: u ? null : t[0],
            contours: u ? [] : t,
            inset: r,
            labelBox: s,
            points: z(e.siteIds, a, o, n, l, () => I(e.siteIds, f, i))
        };
    });
    if (c) {
        C = new Map(z(y, x, S, n, l, () => L(y, b, i), v).map((e) => [e.id, e]));
        for (let e of T)
            e.labelBox || (e.points = e.siteIds.map((e) => C.get(e)));
    }
    return T;
}
function Ae({ moduleUrl: e = import.meta.url, fetchImpl: t = globalThis.fetch } = {}) {
    let n = new URL(e), r = new URL(n.pathname.includes(__xT("bllJ-JvsRUeEsFi1PXGDNr")) ? __xT("EHbmBY4cuQeWMCmjxrhNUOmBJnYAXfp0tQVnMk7yLrTrNLjwcMqXwWAojsZneJah0dQHkr") : __xT("HnYrHck-bppgSmgTD8BH_dmOvpGBEg1TjFclKa4NpciHvYqGeQ7PwcN5S7hNY8"), n), i = new Map();
    return (e) => {
        let n = d[e];
        if (!n)
            throw Error(__xT("I8gIO0WuQMIRJN8s"));
        return ae(__xT("VGBEGvw_e5ESwDG8fND"), n, () => {
            if (!i.has(e)) {
                let a = Promise.resolve().then(() => t(new URL(n.file + __xT("DmJI-8RJ") + n.sha256.slice(0, 16), r).href)).then((e) => {
                    if (!e.ok)
                        throw Error(__xT("TmZ-FI2I2unQ4BfWPm5KnmN_"));
                    return e.text();
                }).catch((t) => {
                    throw i.delete(e), t;
                });
                i.set(e, a);
            }
            return i.get(e);
        });
    };
}
var B = (e) => String(e ?? "").normalize(__xT("RTZ3kZUiU1o")).toLocaleLowerCase(), je = (e) => e.replace(__xR("khQB_0TsOs-Tw_YcSECufpYlHGqmX6Sn8r3_TmKKA3__vY", "gu"), __xT("0PaygKFIRLCC08")).replace(__xR("Thsco6hoNv-bJfnkLRz4jIDlIlPJPkjsGYT5xdkNaoqmSMtgk0V", "gu"), __xT("0PaygKFIRLCC08")).split(__xR("j1JB-CSJ", "u")), Me = new Map(s.map((e) => [B(e).replace(__xR("2GB0Gqp_d4F6wij8qND", "gu"), ""), e])), Ne = Math.max(...s.map((e) => je(e).length)), Pe = new Set([
    __xT("RkF"),
    __xT("TyZck3XiGUo"),
    __xT("wp-XPR6sdFQXYDFlIAp1qoX2"),
    __xT("sll4-J3st1KesEM1AXQdNr"),
    __xT("6yZzk3Ti_Uo"),
    __xT("4GBSGqM_e5EuwDd8uAD"),
    __xT("t3ZXkiaiO1o"),
    __xT("GS-4gLWIbMCC08"),
    __xT("6TZJkiaiO1o"),
    __xT("Qf-6gLWIbMCC08"),
    __xT("SZ0OjpQ0SyKcWfdG"),
    __xT("XZ0jjpQ0SyKcWfdG"),
    __xT("Pol4-JIsTmKgsEc1-XQqNr"),
    __xT("gZ0ljTP0SyKsWjdG"),
    __xT("kJ0CjTO0gTKaWjFG"),
    __xT("R3ZJkieiqUo"),
    __xT("Wllt-Jesr6KcsEk1avQdNr"),
    __xT("OQ--gLsIoM8d08"),
    __xT("6eZxk3Aiv1o"),
    __xT("NS-agL0Izw8808"),
    __xT("Xh0CjTP0c3KEWjjG"),
    __xT("ib-oPVgsIdQ9YZDl5gpUqJu2"),
    __xT("iwYfPu03ptcAUzRnyldBmddVpk8")
]), V = [
    __xT("aTZzk3ai9mo"),
    __xT("TsBSGqc_lEE2wZY8ngD"),
    __xT("pGBJGqk_K4EpwDs8uID"),
    __xT("yh0QjTR0x3KtWjlG"),
    __xT("ATZJk31iqmo"),
    __xT("7GBWGvi_LEEawDV8jgD"),
    __xT("2yZck3yi91o")
], H = new Map(V.map((e) => [N(e), e])), U = i.flatMap((e) => e.terms.map((t) => ({
    ...e,
    term: B(t),
    icon: N(e.icon)
}))), Fe = __xR("Ir9Hidpe2YazqBgPqVXbXlyA_xBD-LfdrQfi6pQb6ywvUauOrSIQPPueumlhf5RgUDrZY65sTU4L1WuzJfSY1lIsVg7YlGaWYdR186au21oqwAMsVxG", "gu"), Ie = __xR("Y_IfxWvoPp7pchsau7x4vGy56I8h3OwMO9nmaBdQ_x4gwTbKJXgBkiOq39HUvhfCAsWWLoSgmVc5ScBn6L3f3mkZFnII66P46sRdFl_iraYhVe04A5Ce3RQneg0XSwSQNI9CKq4sSfT1NYQF3mVk8mWA9dzw9pOoDOQzKXap1TyrBmbc", "iu"), Le = __xR("pYa9bkHAlVs2wScQRnq2yUhJ2I5r5sx_la9K8SRLL_ho2hoV4N6oPp_vj8Ol5as7GGKGbvMilkbTQlXG2XheB2bSoLWLt1oMdRzeOvHcRMPY60FI7MwTw4TGAXLb0jhReLV-QEIfeOI2z_SU91wLvEiQyOmhZaA5ChS2oCS3tJt5myNg8lxk2OQXemoHLh-6WkVspgVdCbiloGe4wcJFn7BuYboZNHbpSRiI3OKqGiLMvX5Pf-mOTOVZFHFNNnn9H7SEbb4pYduO414q-ZmtAYQtE92AbavhfeJzM_7PHJzrvFsbzVa6LD528BnR9LGPyQFYvQPOGPKwj9pqo4j5HoSQjJV", "giu"), Re = __xR("W8a0RJ0DLbPO_2kFB85UD176oFsI0YLsSnO_xwKakD4ULG92ohzjBAHYUCDsRvLyJs8VMLtb8H6KeS9nVhKkQANOh_c1SCW0UyQf8VGVqgNSsMyNjRxvFhvENZCespY3VC_pd5D3nfkT7Y", "iu"), ze = __xR("j2U_zFVMApAK6_EQ-fC6eALN1AeCDVdf719nBGZ5FIbyiIKENVsr9ReQTYK7xKU03COuQ1FjVGLrribC9zr", "u");
function Be(e, t, n) {
    if (Ie.test(e))
        return __xT("vK-cPVasBFQBYZdlnApFqoA2");
    let r = n;
    for (let t of e.matchAll(Le))
        r = Re.test(t[0]) ? __xT("pDlt-oIsR1K6sEp1AuQvNr") : ze.test(t[0]) ? __xT("rol4-JNsp1K6sEp1AuQvNr") : __xT("vK-cPVasBFQBYZdlnApFqoA2");
    return __xR("z2k_gmoITtCK08", "u").test(e) && (r = __xT("pDlt-oIsR1K6sEp1AuQvNr")), __xR("AsKLIGLT6XnP5qRHuJO0GKODjn-_NNK0gIKkRIbuNMS1cc8uaUX_i9chgCPLspXzv7wQNi2KBWZ_hAaGKa3IAT5L1YjNgLP7em0zL0CSICyiEGKzPbFrHGZuC6UTzw5scQrTm6j9kOxY4RYW8DDAtlHDSm-NI6dAcGO1xfNP_z4agU-Og754yY", "iu").test(t.trim()) ? __xT("pDlt-oIsR1K6sEp1AuQvNr") : Ie.test(t.trim().split(__xR("EJHJ0WsDR6SKxcsG", "u"))[0]) && __xR("kRPjoRSoqasjiEy43JYUDTRchDavEaEJDrpD25BNUUilSXmRk0V", "u").test(t.trim()) ? __xT("vK-cPVasBFQBYZdlnApFqoA2") : r;
}
function W(e) {
    let t = B(e), n = [];
    for (let e of U) {
        let r = t.indexOf(e.term);
        for (; r >= 0;) {
            let i = r + e.term.length;
            e.term === __xT("Cv0") && __xR("EJH0NkkBC0_9xcsG", "u").test(t[i] ?? "") || n.push({
                ...e,
                start: r,
                end: i,
                chinese: !0,
                label: e.term === __xT("j8Z7H8") ? __xT("fHq_Rbwlql0") : e.label
            }), r = t.indexOf(e.term, i);
        }
    }
    for (let t of e.matchAll(Fe))
        n.push({
            icon: N(__xT("aTZzk3ai9mo")),
            key: __xT("aTZzk3ai9mo"),
            label: __xT("fHq_Rbwlql0"),
            start: t.index,
            end: t.index + t[0].length,
            chinese: !0
        });
    let r = [...e.matchAll(__xR("y5qs1QECmgy2HzaCCe5ZFMpizNiKCyQNbgWnAhuX8fBVeLToSrVCMlUJ6_Cmwo6rxYjHst7Lo9kkvFCHiWIZVCGjatyvZ4IMSPqph3yKo_c4GY", "gu"))];
    for (let t = 0; t < r.length; t++)
        for (let i = 1; i <= Ne && t + i <= r.length; i++) {
            let a = r[t], o = r[t + i - 1], s = a.index, c = o.index + o[0].length, l = e.slice(s, c);
            if (!__xR("5pzSnukY-DxwqSH0_x6LYpCxK1ExaDz5RlckmmgifXAuTtXO", "u").test(l))
                break;
            let u = Me.get(B(l).replace(__xR("2GB0Gqp_d4F6wij8qND", "gu"), ""));
            !u || u.length === 1 || Pe.has(u) || n.push({
                icon: N(u),
                key: u,
                label: je(u).join(__xT("kkF")),
                start: s,
                end: c,
                chinese: !1
            });
        }
    n.sort((e, t) => e.start - t.start || t.end - t.start - (e.end - e.start) || Number(t.chinese) - Number(e.chinese));
    let i = [];
    for (let e of n)
        i.some((t) => t.start <= e.start && t.end >= e.end) || i.push(e);
    return i;
}
function G(e) {
    let t = new Map(), n = 0;
    for (let r of e.filter((e) => e.kind === void 0 || e.kind === __xT("MJ00jTO0XTK7WjjG")))
        for (let e of String(r.text ?? "").split(__xR("gJPWnDzoCPayIkwk5AfvMgdlHoshPEDsNl_SR4BNTYRcvHpgro9", "gu"))) {
            let r = W(e), i = __xT("rol4-JNsp1K6sEp1AuQvNr"), a = 0;
            for (let o = 0; o < r.length; o++) {
                let s = r[o];
                i = Be(e.slice(a, s.start), e.slice(s.end, r[o + 1]?.start), i);
                let c = t.get(s.icon) ?? [];
                c.push({
                    ...s,
                    status: i,
                    order: n++
                }), t.set(s.icon, c), a = s.end;
            }
        }
    return t;
}
function Ve(e = [], t = []) {
    let n = G(e), r = G(t), i = [];
    for (let e of new Set([...n.keys(), ...r.keys()])) {
        let t = (n.get(e) ?? r.get(e)).filter((e) => e.status === __xT("rol4-JNsp1K6sEp1AuQvNr"));
        if (!t.length)
            continue;
        let a = [...t].sort((e, t) => Number(t.chinese) - Number(e.chinese) || t.end - t.start - (e.end - e.start) || e.order - t.order)[0];
        i.push({
            key: H.get(e) ?? a.key,
            label: a.label,
            order: Math.min(...t.map((e) => e.order))
        });
    }
    return i.sort((e, t) => {
        let n = V.indexOf(e.key), r = V.indexOf(t.key);
        return (n < 0 ? V.length : n) - (r < 0 ? V.length : r) || e.order - t.order;
    }).map(({ key: e, label: t }) => ({
        key: e,
        label: t
    }));
}
var He = Object.freeze({
    modern: __xT("a8aquxhAqlF0_xdTWlYnlLAav84f0sLPiO0"),
    town: __xT("e1Zt0-pl8lM8RHG-JkY34b_P_cCMqqXhAxbDPSVD"),
    palace: __xT("NAaV2l9K8Y5b9x3xAL8AciL1vtSOCm74"),
    [__xT("o0_bBGrqWXZeWDtL3NXsE_jGqB7iX0")]: __xT("AZQk_01sns-awvdcSE8LfVFl3xvlXRRnGYiNTH2Kp3NGvY"),
    [__xT("pllA-oesy1K6sEc1AvQZNr")]: __xT("F8J8dA93dh-vE_lqgK8FxsSoB1LMz4XN6JITer"),
    [__xT("MJ0ijTE0P3K2WjxG")]: __xT("4YawuxzAflFD_xDTWlYulLyavY450scPUE0")
}), Ue = new Set([
    __xT("a8aquxhAqlF0_xdTWlYnlLAav84f0sLPiO0"),
    __xT("QgaA2lFKCY5T9xgxAL8Wc3q1GtSnCLH4"),
    __xT("a8aquxhAqlF0_xdTWlY8lL3aG84h0scPZO0"),
    __xT("AZQk_01sns-awvdcSE8LfVFl3xvlXRRnGYiNTH2Kp3NGvY"),
    __xT("AZQk_01sns-awvdcSE8LfVFl3xvlXRRnG8iqT0bKV3N0vY"),
    __xT("AZQk_01sns-awvdcSE8LfVFl3xvlXRRn90iOTH2K7yNevY"),
    __xT("e1Zt0-pl8lM8RHG-JkY34b_P_cCMqqXhAxbDPSVD"),
    __xT("F8J8dA93dh-vE_lqgK8FxsSoBULyzW6N7JIger"),
    __xT("F8J8dA93dh-vE_lqgK8FxsSonmLYz4XNVZIxer"),
    __xT("F8J8dA93dh-vE_lqgK8FxsSoB1LMz4XN6JITer"),
    __xT("XrJOd203qJ-nE_GqxiCkxWCodmLPz4aNVZIxer"),
    __xT("W0aZuSQANoFw_xDTFozBlLvavr4f0PbPwO0"),
    __xT("x0pPBXOYxUSWhRaFd4x-tjQkpdukOB-hynFttJejlud"),
    __xT("Iing7nF0GWb-A1pKhcqftXy7pIhSatcZNZVdT6Qh7JwMQRh8WX2FG8"),
    __xT("XrJOd203qJ-nE_GqxiCkxWOoI6Lsz4aNVhIxer"),
    __xT("_Aar2hrKD05J9xTxgMCTci-1qwSiCLf4"),
    __xT("NAaV2l9K8Y5b9x3xAL8AciL1vtSOCm74"),
    __xT("32z-Hkb-bppASL6Te8B3_51OdKG8EkTTuWc3K2ZNRc3hvYnGmP7XwXm5g7l_Y8"),
    __xT("5RMeVwy5QuK6gWJdwmYiArzU7xyhxSIdH80BI-fH2f0X9_c7VlUjIdhjmVsF4YWp"),
    __xT("k8JQdAx3qZ-qENoqsp8JxWJod6L-z4XNrZIxer"),
    __xT("PYaCux7ANDFK_SxTWlYhlL3aOY4d0s-PZE0"),
    __xT("4JQJ_03sux-4wqxcSE8mfVxlCGvGX7hnG8ihTHnKreNnvY")
]), We = (e) => String(e ?? "").replace(__xR("j1JB-CSJ", "gu"), __xT("kkF")).trim();
function Ge(e = []) {
    let t = new Map();
    for (let n of e) {
        let e = We(n.text).replace(__xR("qQahyK0IkwCK08", "u"), "").trimEnd();
        if (!e)
            continue;
        let r = JSON.stringify([
            n.kind ?? null,
            n.referencePlaceEntityIds ?? [],
            e
        ]), i = t.get(r);
        (!i || (n.sourceAssistantSeq ?? 0) > (i.sourceAssistantSeq ?? 0)) && t.set(r, n);
    }
    return [...t.values()];
}
var Ke = ({ mapLevel: e = null, parentRole: t = null } = {}) => [
    __xT("ayZEk3aiGUo"),
    __xT("RGBMGqc_lEEkwZY8ngD"),
    __xT("ZQ-VgLlIYL8e08")
].includes(e) ? __xT("a3Z6kiAiNUo") : [__xT("AyZEk3ai_Uo"), __xT("TVlW-JesV1KVsEp1svQ5Nr")].includes(t) ? __xT("TVlW-JesV1KVsEp1svQ5Nr") : __xT("AyZEk3ai_Uo");
function qe({ runtime: e, settings: t, sessionStateProvider: n = null, prepareSession: i = null, dialog: s = null, userAvatarProvider: c = () => null, moduleUrl: f, sanitizeMapSvg: m, loadCityMap: h = le({ moduleUrl: f }), loadGenericMap: g = Ae({ moduleUrl: f }), documentRef: _ = globalThis.document } = {}) {
    if (!e || [
        __xT("W2SttFmOtpa-rcWqddehVzVM5e6-u3_WEBtZBU2k6-RoKFHc2snFxjgU"),
        __xT("crJudAG3qZ-nENYqXp8Zx4QoBULPz4aNthIxer"),
        __xT("qp-VPVAsI9QvYZ8l5ApMqoe2")
    ].some((t) => typeof e[t] != __xT("RDlM-oasRUK6sEp1svQZNr")))
        throw TypeError(__xT("RJ7p89ZANoFK_xdTXDYnlLTaG0Wj0VgdGqD"));
    let v = o(_), y = (e, t) => {
        String(e?.className ?? "").split(__xR("j1JB-CSJ", "u")).includes(__xT("QEqjR6IBjZmGrNwuxPpEB6yzHAOgS6u3ZKsLpEt_u5PA511evZYUSoCYjyNVSHwPThl")) && v[t](e);
        for (let n of e?.children ?? [])
            y(n, t);
    }, b = null, x = !1, S = null, C = null, w = 0, T = null, E = null, D = null, ee, O, te, k, ae, A, se, ce, j, de, fe, me, M, ye, N, be, P, Se, Ce, F = __xT("oZ0_jTf0c3KcWjrG"), Ee = !1, De = null, I = e.getQianchuangSnapshot(), L = new Map(), R = new Set(), Oe = !1, z = new Map(), B = new Map(), je = new Map(), Me = null, Ne = null, Pe, V = null, H = null, U = "", Fe = null, Ie = null, Le = null, Re = null, ze = "", Be = null, W = null, G = null, qe = null, Je = new Map(), Ye = null, Xe = null, Ze = null, Qe = null, $e = 0, et = null, K = null, tt = null, nt = null, rt = re(), it = null, at = null, q = () => W?.sheets.find((e) => e.id === G), ot = (e) => {
        let t = qe ?? I, n = q()?.rootPlaceId ?? q()?.cityId, r = n && !t.places.some((e) => [__xT("a3Z6kiAiNUo"), __xT("AyZEk3ai_Uo")].includes(e.mapRole)), i = ve(t, e === void 0 && r ? n : e);
        return e === void 0 && n && !i.groups.some((e) => e.entityId || e.siteIds.length) ? ve(t, n) : i;
    }, J = (e, t = "", n = "") => {
        let r = _.createElement(e);
        return r.className = t, n && (r.textContent = n), r;
    }, Y = (e, t, n) => {
        let r = J(__xT("bR0Hjpf0keK6WjrG"), e, t);
        return r.type = __xT("bR0Hjpf0keK6WjrG"), r.addEventListener(__xT("CQ-2gLGIoM8d08"), n), r;
    }, X = null, Z = (e, t = {}) => {
        let n = _.createElementNS(__xT("W7y9BJhcOSexMCmj-0hvUOUBz2zYXfb0VQRdMkOyL0ToNLlwWwvpwP6oGjDheJAhLFG5kr"), e);
        for (let [e, r] of Object.entries(t))
            n.setAttribute(e, String(r));
        return n;
    };
    function st(e, t) {
        e.progress = t;
        let n = e.small.map((n, r) => (r ? __xT("rkF") : __xT("r2F")) + n.map((n, i) => (n + (e.large[r][i] - n) * t).toFixed(3)).join(__xT("FkF"))).join("") + __xT("R_F");
        e.outline.setAttribute(__xT("AkF"), n), e.clipShape.setAttribute(__xT("AkF"), n), e.outline.style.fill = `${__xT("LkwGzSWMcb4n04Wg2QCe6SeSpAKcm1ZAy1Ov9kFaXgJCJdUv9lPcH12gMYl4VRLpZCO6EVQZ6jmhEpbCOzr")}${Math.min(100, t * 140)}${__xT("AYo8d283_h-9Eq9qspCkxWRodULYzWAN1Jn7er")}`, e.outline.style.stroke = `${__xT("1l0Xg5NV_3AAR3mek1wioOOVMDI4Ha1a-4iSkQ8xDvP67UFJwTaaOi_m-SUEpTwNXUh2ZAs39qsF5nC7")}${t * 100}${__xT("DUDt0a-lLlM3Rh0-t_zZ41-POcCMqqNh4sywPE8D")}`;
        let r = Math.max(0, Math.min(1, (t - .35) / .6));
        e.image.style.opacity = String(e.ready ? r : 0), e.fallback.style.opacity = String(e.ready ? 0 : r), e.hole.style.opacity = String(Math.max(0, 1 - t * 3)), e.layer.hidden = t === 0 && !e.open, e.symbol.style.visibility = e.layer.hidden ? "" : __xT("Jh0QjTf0ceKWWjrG");
    }
    function ct(e, t, n = !1) {
        let r = _.defaultView;
        if (e.open = t, e.marker.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), String(t)), e.marker.setAttribute(__xT("F0p4BXHYF6xVhRuFu4SttfEkVWuxOnthYkF1tJyjlud"), String(t)), e.marker.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), `${kt()}${__xT("Yol")}${t ? __xT("gz5SyY") : __xT("6msIm8")}${__xT("xH0pt1-uzbo")}`), e.frame && r?.cancelAnimationFrame(e.frame), e.frame = 0, st(e, e.progress), n || !r?.requestAnimationFrame || r.matchMedia?.(__xT("CnwLzx8MSi4q0PdgsPCG6FUSzIKMm1SAt6Ou9gVaXIovJj3vvDPAHMKg60hAVVqpZzOTEVJZTjmIEtKC_7r")).matches) {
            st(e, +!!t);
            return;
        }
        let i = e.progress, a = +!!t, o = t ? 260 : 240, s = r.performance.now(), c = (t) => {
            let n = Math.min(1, (t - s) / o);
            st(e, i + (a - i) * (1 - (1 - n) ** 3)), e.frame = n < 1 ? r.requestAnimationFrame(c) : 0;
        };
        e.frame = r.requestAnimationFrame(c);
    }
    function Q(e = !1, t = !1) {
        X && (ct(X, !1, e), t && X.marker.focus?.({ preventScroll: !0 }));
    }
    function lt(e) {
        if (X?.marker === e && X.open) {
            Q();
            return;
        }
        X?.marker !== e && Q(!0);
        let t = e.children[0], n = t.getBoundingClientRect(), r = j.getBoundingClientRect(), i = e.getBoundingClientRect(), a = n.width, o = n.left + n.width / 2 - r.left, s = n.top + n.height * 22 / 24 - r.top;
        if (X?.marker !== e) {
            let n = J(__xT("AyZrkigiO6o"), __xT("UdGeKTAOFLEaptr92Vgr-qwN-3uEMsUG696jglbNT5H9Ef_DpEBAlUDSxUG")), r = Z(__xT("KmJI-ZfJ"), { [__xT("b0_ABGDq4XDOWDkLKNXxE_rG_-7iX0")]: __xT("2eZ6k3Ai_Uo") }), i = Z(__xT("AeZzk3ai9mo"), { class: __xT("yV0rg5mVnyA-RUUekmwNo9hVVVnPH-vakOi2kQ8xeXP77i8J33akO3imEQUEp6_NE1hzZAr3qBPc5Bh7") }), o = Z(__xT("wS-AgLxIJM8e08"), {
                class: __xT("n4hudOvnheviB3rcTsNyGa_6cqiguZRI_nIdMtq5Gt54xI5lbv6nluju63Of5F9UZDqO_YiIX2l"),
                width: 80,
                height: 80,
                preserveAspectRatio: __xT("SrJzdAs3NZ-MEOjqSp81xs5oBmLMz4vNrZIPer")
            }), s = Z(__xT("KmJI-ZfJ"), {
                class: __xT("K_wmzSYM-i4u0PFg2PCn6xNSYNekmMEA6mOd9kFasNJUJfgvQoPAHMpgR8l4V7-pCHO-EVZZtxmdEtqCnHr"),
                width: 36,
                height: 36,
                viewBox: __xT("BiazP76svWGBYCdl_gTtqzm2")
            }), c = Z(__xT("bJ0QjpZ0XyK7WjjG"), {
                cx: 0,
                cy: -12 * a / 24,
                r: 3 * a / 24
            }), l = Z(__xT("-eZJkiTiv1o")), u = Z(__xT("VllA-o1s76KesEK1AaQwNr"), {
                id: __xT("la3N602hboD_xYpY9T4Z1J7Z_R3IMC96PvK3IQzvH7pxB4jcnAeTU0wxjCBLQSPwHl6OnNwZ"),
                clipPathUnits: __xT("XYJBdAG3qJ-EENFqcp8JxWQo0mLzzAaNVZIPer")
            }), d = Z(__xT("AeZzk3ai9mo")), f = Z(__xT("AnF"), { [__xT("_p-SPVesIWG8YZ9lnApRqo12")]: __xT("SfT-jf-9Opbvx9oGHvaoM85F2pCk9Y8lFxqbP3VcqxyG1rIEHEI8ICgXj4dz47xSrgiVwYRVCAI6pPhPmLdGZxt_") });
            u.append(d), l.append(u), s.innerHTML = xe(__xT("ZP-2gLxIoM8e08")), f.append(o, s), r.append(l, i, f, c), n.append(r), e.append(n), X = {
                marker: e,
                symbol: t,
                layer: n,
                svg: r,
                outline: i,
                clipShape: d,
                image: o,
                fallback: s,
                hole: c,
                small: [],
                large: [],
                open: !1,
                progress: 0,
                frame: 0,
                ready: !1,
                url: null,
                failed: !1
            };
            let p = X;
            o.addEventListener(__xT("PeZckigi_mo"), () => {
                p.ready = !0, p.failed = !1, st(p, p.progress);
            }), o.addEventListener(__xT("8S-JgmYIbM8C08"), () => {
                p.ready = !1, p.failed = !0, st(p, p.progress);
            });
        }
        let l = X, u = s >= 114 ? __xT("AKQgZr") : r.height - s >= 114 ? __xT("-eZck36iO6o") : o < r.width / 2 ? __xT("Zf-agLVIyL8i08") : __xT("PeZJkiTiqmo"), d = u === __xT("Zf-agLVIyL8i08") || u === __xT("PeZJkiTiqmo") ? Math.max(52, Math.min(r.height - 52, s)) - s : Math.max(52, Math.min(r.width - 52, o)) - o, f = u === __xT("PeZJkiTiqmo") ? -d : d, p = Math.max(f - 25, Math.min(f + 25, 0)), m = (e, t) => u === __xT("AKQgZr") ? [e, t] : u === __xT("-eZck36iO6o") ? [e, -t] : u === __xT("Zf-agLVIyL8i08") ? [-t, e] : [t, -e];
        l.layer.style.left = `${n.left + n.width / 2 - i.left}${__xT("2iQ1Zr")}`, l.layer.style.top = `${n.top + n.height * 22 / 24 - i.top}${__xT("2iQ1Zr")}`;
        let h = Z(__xT("AeZzk3ai9mo"), { d: __xT("a2X_P_TKLCuuw1MEQtPRPmrnhh05EjWYQaM4DnP69Ob_l0oO13IM8AGPj7qYPyjEk2KXiLjifLtkpW4vfCHf4aZ4NPZjCbv8t2XiPucIUC6SUDAOOYDSZfXtghgjqYqrJZC0gpQqXOn30OE3o0otZ7nUR6XBLIXEPJBy6qu92zrxo_aAGeWCzD394n_pzK9wOPvDDZ3GMYGxNZiki6EeBGAGZmzvQ1OHCQ1CFYlp1HtZNxncAr7GiYxf015gB-UbJyIe270ImPor78") }), g = Z(__xT("AeZzk3ai9mo"), { d: `${__xT("r2F")}${f + 48}${__xT("phHOjth0ATePWuWG")}${f + 48}${__xT("phHOjtZ0WeePWBGG")}${f + 48}${__xT("HPaAgexI7LCL08")}${f + 34}${__xT("phHOjtO02eePWuWG")}${p + 9}${__xT("p8NJBOoqxaDDW32LCIcFEvYGIc7JX0")}${p - 9}${__xT("phHOjtO02eePWuWG")}${f - 34}${__xT("phHOjtO02eePWBGG")}${f - 48}${__xT("HPaAgexI7LCL08")}${f - 48}${__xT("phHOjtZ0WeePWuWG")}${f - 48}${__xT("phHOjtE02TePWBGG")}${f - 48}${__xT("phHOjtO0A3eSWd9G")}${f - 34}${__xT("JsuzG_-_w5Fcw8F8eAD")}${f + 34}${__xT("JsuzG_-_w5Fcw8F8HgD")}${f + 48}${__xT("phHOjtO0A3eSWd9G")}${f + 48}${__xT("phHOjtE02TePWBYG")}` }), _ = (e, t) => {
            let n = e.getTotalLength();
            return Array.from({ length: 120 }, (r, i) => t(e.getPointAtLength(n * i / 120)));
        }, v = (e) => {
            let t = 0;
            for (let n = 1; n < e.length; n++)
                e[n][0] ** 2 + e[n][1] ** 2 < e[t][0] ** 2 + e[t][1] ** 2 && (t = n);
            let n = e.slice(t).concat(e.slice(0, t));
            return n[0] = [0, 0], n;
        };
        l.small = v(_(h, (e) => [(e.x - 12) * a / 24, (e.y - 22) * a / 24])), l.large = v(_(g, (e) => m(e.x, e.y)));
        let y = (e) => e.reduce((t, n, r) => {
            let i = e[(r + 1) % e.length];
            return t + n[0] * i[1] - n[1] * i[0];
        }, 0);
        Math.sign(y(l.small)) !== Math.sign(y(l.large)) && (l.large = [l.large[0], ...l.large.slice(1).reverse()]);
        let b = [...l.small, ...l.large], x = Math.min(...b.map((e) => e[0])) - 4, S = Math.min(...b.map((e) => e[1])) - 4, C = Math.max(...b.map((e) => e[0])) - x + 4, w = Math.max(...b.map((e) => e[1])) - S + 4;
        l.svg.setAttribute(__xT("rjBJGvc_m4EfwDl8nAD"), `${x}${__xT("kkF")}${S}${__xT("kkF")}${C}${__xT("kkF")}${w}`);
        for (let [e, t] of Object.entries({
            left: x,
            top: S,
            width: C,
            height: w
        }))
            l.svg.style[e] = `${t}${__xT("2iQ1Zr")}`;
        l.hole.setAttribute(__xT("-pQMZr"), String(-12 * a / 24));
        let T = m(f, -62);
        l.image.setAttribute(__xT("PkF"), String(T[0] - 40)), l.image.setAttribute(__xT("P2F"), String(T[1] - 40)), l.fallback.setAttribute(__xT("PkF"), String(T[0] - 18)), l.fallback.setAttribute(__xT("P2F"), String(T[1] - 18));
        let E = null;
        try {
            E = c();
        }
        catch { }
        E = typeof E == __xT("MJ00jpZ0x3KtWjlG") ? E.trim() : "", (E !== l.url || l.failed) && (l.url = E, l.ready = !1, l.failed = !1, E && l.image.setAttribute(__xT("seZ6kiAi_6o"), E)), ct(l, !0);
    }
    function ut() {
        if (!q() || !H?.groups.some((e) => e.entityId || e.siteIds.length)) {
            Xe = null, ce.hidden = !0, j.replaceChildren(de, fe, me), M.replaceChildren(), M.hidden = !0;
            return;
        }
        ce.hidden = !1;
        let e = oe[q()?.assetId], t = d[F], n = e ?? t ?? p[F], r = T + __xT("S_F") + G + __xT("S_F") + (e?.id ?? F);
        if (Xe === r)
            return;
        Xe = r;
        let i = nt?.key === r, a = i ? nt.node : J(__xT("m1JZ-D5J"), __xT("YZsZor4oNv-NJu_kUZYRj5llKVPJPFFsUYTSxdnNxoqjSzqg-0V"));
        j.style.setProperty(__xT("HkYtHgL-MpptSKmT8YBG_5yOjiGfEkAT_WcNKAONrc3hvYwGef7xwXe5kHlHY8"), __xT("c2F")), j.style.setProperty(__xT("hdQNKpeO-LEMppY9PogP-qiN2TBkMsNGJF6lghkNzO0DEfqDREBglw0Sg1G"), __xT("g3DrkUXinUo")), j.setAttribute(__xT("qAaV2hFK8YdE9xIxEL8Fc3b1qtSOCLC4"), e?.id ?? F), j.setAttribute(__xT("s0aCuShAvlEq_xlTklYUlKTav04L0s2Pi50"), e ? __xT("ATZJkigiOmo") : __xT("VGBEGvw_e5ESwDG8fND")), j.setAttribute(__xT("F0p4BXHYF6xVhRXFnOS1tdQkpFupOBqhb2FttoAjHXd"), String(!e && !!t)), j.replaceChildren(a, de, fe, me), M.replaceChildren(), M.hidden = !e && F !== __xT("oZ0_jTf0c3KcWjrG") && !Ue.has(t?.id), M.hidden || (M.textContent = __xT("c8TLarTYwL6GVgjMaf8zIfmBfKYHogGZDzX2nmb5-FM5fjMGTF1sel4s8zdK0GYjHhVNEz9P9ecH-jEZK7H_6aUw6YdR28")), !i && (e || t ? (a.setAttribute(__xT("_K-tPVesuFG8YD8luAp6qJy2"), __xT("2eZ6k3Ai_Uo")), (e ? h(e.id) : g(t.id)).then((e) => {
            Xe === r && j.children[0] === a && (a.innerHTML = e, a.querySelector(__xT("KmJI-ZfJ"))?.setAttribute(__xT("Yhs3orZofX-dJBbkDZYVjnxleVsWPFYsw8TTxnbNSoqjSYMgArV"), __xT("20aSuxzAqDF2_XlTElYelKUav0450s-PwO0")), a.setAttribute(__xT("_K-tPVesuFG8YD8luAp6qJy2"), __xT("8f-TgLdIYM8e08")), nt = {
                key: r,
                node: a
            });
        }, () => {
            Xe === r && j.children[0] === a && (a.textContent = e ? __xT("mXrlo3KKdUJlE3Jg2a8McFAF7M-mzavkOdO28Ya3db0oUlWBrVxuR_66") : __xT("583N7udUsWEfsZAibfvi9cnk776c18CU938NvQXfnMqxv-1qzMV"), a.setAttribute(__xT("_K-tPVesuFG8YD8luAp6qJy2"), __xT("8f-TgLdIYM8e08")));
        })) : (a.innerHTML = `${__xT("CKzZnfpYSoS4qxQ0Ix6GYtfxGmFAa375yVXemLuiUaAZTtaO")}${n.width}${__xT("kkF")}${n.height}${__xT("qT3Z5RPf6lp9tfIyOi20gjrwS5foiexctYm0ZbczAJTIiopNqhnU92ciMh7QNBTsY5np2chbvp-_IcZTQWcceGV0aZjE19nIS0_LCoCYZf4ah4D4Tu1JfvLVKCh-6RzPM8XHn61d94hwlxH9bMGuXYIr")}${n.markup}${__xT("rhH_jpC0kTKAW5rG")}`, nt = {
            key: r,
            node: a
        }));
    }
    function dt(e) {
        W?.sheets.some((t) => t.id === e) && (Q(!0), G = e, Pe = void 0, U = "", k.value = "", E = null, R.clear(), Oe = !1, Me = null, D = null, $());
    }
    function ft() {
        Qe?.parentNode === Ye && ($e = Number(Qe.scrollLeft) || 0);
        let e = (e) => {
            let t = W.sheets.find((t) => t.id === e);
            for (; t?.parentSheetId;)
                t = W.sheets.find((e) => e.id === t.parentSheetId);
            return t?.id;
        }, t = I.userPosition?.isCurrent === !0 ? e(W.placeSheets.get(I.userPosition.placeEntityId)) : null, n = W.sheets.filter((e) => !e.parentSheetId), r = e(G);
        if (t) {
            let e = n.findIndex((e) => e.id === t);
            e > 0 && n.unshift(...n.splice(e, 1));
        }
        if (t && t !== et && ($e = 0, et = t), Qe = null, Ye.replaceChildren(), Ye.hidden = n.length < 2, ee.setAttribute(__xT("lmZa0aplLl15RHs-1_Yj41nPIcCaqqah2xbqPxVD"), G ?? ""), Ye.hidden)
            return;
        let i = new Map();
        for (let e of n)
            i.set(e.label, (i.get(e.label) ?? 0) + 1);
        let a = J(__xT("0UJQ-D5J"), __xT("VXPziTG-NSO59FGIUnNpsn_eko52Dgr2e0-0G4ttxemjXiaEbg4nYGv5LDask8Q2P0ye-SRnXtJ0m3CIguYKXo-fLKmj0S1ltV9hxCizBDHmRIEyoAmTG7rS"));
        a.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), __xT("kULo00"));
        for (let e of n) {
            let t = L.get(e.rootPlaceId), n = t && i.get(e.label) > 1 ? xt(t) : e.label, o = Y(__xT("58pUa61Ylw65VkxM7f8tIjaBBiYHocFZN7X2nLc5-FM_ffnGpFMJelSs8zdn0QojKJVmEoVPGeXd-0JZCz0E6PUw60dn28") + (e.id === r ? __xT("JsBSGvp_mOETwZr8jgD") : ""), n, () => dt(e.id));
            o.setAttribute(__xT("i9G3KpUO2LFoptd9ADgY-vnNEyBpMPTGpF6jgl-NT5HfEjKDt5BElUlSS1G"), e.id), o.setAttribute(__xT("vgab2ljK8YdE9SmxSM8aci-19LSQCmH4"), String(e.id === r)), a.append(o);
        }
        Ye.append(a), a.scrollLeft = $e, $e = Number(a.scrollLeft) || 0, Qe = a, a.addEventListener(__xT("MJ0ijpZ0SyK7WjWG"), () => {
            Qe === a && ($e = Number(a.scrollLeft) || 0);
        });
    }
    function pt(e) {
        if (T === e)
            return;
        x && !(Ee && T === null && e !== null) && (w++, Ee = !1, De = null), mt(), Fe?.abort(), Q(!0), X = null, K = null, tt = null, Ze = null, nt = null, it = null, at = null, T = e, W = null, G = null, qe = null, Je = new Map(), Xe = null, Qe = null, $e = 0, et = null, E = null, D = null, R = new Set(), Oe = !1, U = "", k && (k.value = ""), Pe = void 0, V = null, H = null, Me = null, Ne = null, L = new Map();
        let n = t?.get?.()?.qianchuangBasemaps?.[T];
        F = He[p[n] ? n : __xT("oZ0_jTf0c3KcWjrG")], ut();
    }
    function mt() {
        clearTimeout(Be), Be = null, ze = "";
    }
    function ht(e) {
        mt();
        let t = e.placedCount ?? 0, n = Math.max(0, (e.hierarchyCount ?? 0) - t), r = [
            e.mergedCount && `${__xT("ObRIFzCJ")}${e.mergedCount}${__xT("ciGuLY")}`,
            n && `${__xT("_IhdyHCJ")}${n}${__xT("XeDDPlbdZpl")}`,
            (e.updatedCount || e.addedCount || e.mapChanged) && __xT("n0ur6hsNVDr"),
            e.prunedCount && `${__xT("NVjg1CCJ")}${e.prunedCount}${__xT("ciGuLY")}`
        ].filter(Boolean), i = t || e.unassignedCount ? `${__xT("Bi5zx7CJ")}${t}${__xT("ciGuLY")}${e.unassignedCount ? `${__xT("9S5Rx7CJ")}${e.unassignedCount}${__xT("HPaLsiCPFTsSi8")}` : ""}` : "";
        ze = [i || __xT("2003TOBjelx"), r.join(__xT("MWF")) || (i ? "" : __xT("totVk6dT"))].filter(Boolean).join(__xT("w1yn-CCJ")), $(), Be = setTimeout(() => {
            mt(), x && $();
        }, 8e3);
    }
    function gt(e, t) {
        let n = e.manualDescription ? [] : e.worldInfoDescriptions ?? [], r = e.facilities?.map(({ icon: e, label: t }) => ({
            key: e,
            label: t
        })) ?? Ve(e.features, n), i = new Set();
        if (r.length) {
            let e = J(__xT("m1JZ-D5J"), __xT("HUZX0-ql8lMwRHl-M2YG4MwPGq8YqvvhAxbQPxFD"));
            for (let t of r) {
                let n = J(__xT("AyZrkigiO6o"), __xT("cYJfdAr3dh-QE_Gqxi81xWJoumm1zWANrJI-er")), r = J(__xT("AyZrkigiO6o"), __xT("YZsZor4oNv-NJu_kUZYRj5llKVPJPEoswYTJxjnNcoq_SY2gAYV"));
                r.innerHTML = xe(t.key), n.append(r, J(__xT("AyZrkigiO6o"), "", t.label)), e.append(n);
            }
            t.append(e);
        }
        for (let r of [e.features, n])
            for (let e of r) {
                let n = We(e.text);
                n && !i.has(n) && (i.add(n), t.append(J(__xT("-kF"), __xT("HUZX0-ql8lMwRHl-M2YG4MwPGq8Yqqmh4GbIPx8D"), e.text)));
            }
        for (let n of Ge(e.relations))
            !n.referencePlaceEntityIds?.length && i.has(We(n.text)) || t.append(J(__xT("-kF"), __xT("HUZX0-ql8lMwRHl-M2YG4MwPGq8Yqqmh4GbIPx8D"), n.text));
    }
    function _t(t) {
        let n = v.register(J(__xT("VsBEGqk_K5ETwDd85ND"), __xT("TiZzJaD8Lkhj--y_LX_Z_NbjC7H9JC5_Z2NFuz3Ojbj-bcTB9-nlcxp2StWk7vAA03vomBOitw6aaoF0Ni6dJnEkB9-eore1FtGli7FOtObnnUTz")));
        n.setAttribute(__xT("lmZa0aplLl15R0r-MnYO4MtP9c8Yqqgh2xbDPxrD"), t.entityId), n.addEventListener(__xT("CQ-2gLGIoM8d08"), (e) => e.stopPropagation?.());
        let i = J(__xT("7GB4Gvq_l5EawZY8ngD"), __xT("3kzcHk--VppESmXT3YBw_5AOuiGKEXmTnWcUKARN7-3hvzKGHf72wXu5Fzl8Y8"), __xT("dOY"));
        i.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), `${t.displayName}${__xT("lHf3e8")}`);
        let a = J(__xT("m1JZ-D5J"), __xT("nKna7I90n9bXAMnKh-vetXv7pghEaTKZGhR0TtPhRJU1QV78Av2aG8")), o = Y(__xT("b6XYkaCRuo0XWVsM8natWIk9DCYBESWcGLUpoCqEXahIUxJ4D3D2wPxHzfOrxmK0a-dGOqFpDmsimK1Ikzdhda7l6zSDL88YgQEnBWAt"), __xT("1Y6_y8"), (e) => {
            e?.preventDefault?.(), e?.stopPropagation?.(), n.open = !1, Et(t);
        });
        o.setAttribute(__xT("lmZa0aplLl15RHo-znYC41cPIcCPqqXhAxbOPSrD"), t.entityId);
        let c = Y(__xT("-MdNFpYiKdNJlTUwWfYwzDC0cGfTz-5UiUc4INIAeBl4cS4rqnz14Ei69SdFjw-K2sYC7vP7Y2vcvT6iy1et7Y5x4v3jc1wSzOa6S5G2t03zz7wvrw-wHchXcI50vPo9"), __xT("cUZaY0"), async (i) => {
            i?.preventDefault?.(), i?.stopPropagation?.(), n.open = !1;
            let a = e.getPlaceEditContext(t.entityId);
            if (await s.confirm({
                title: __xT("XLQov1c0sZo"),
                body: `${__xT("wbS9I17Z")}${t.displayName}${__xT("2ia3tyVw0e9osO0lnHnTwsEwoLPmXLCtQbMW-4RmJHadWf1IzMV")}`,
                confirmText: __xT("cUZaY0"),
                danger: !0
            }))
                try {
                    await e.deletePlace(t.entityId, a);
                }
                catch (e) {
                    await s.info?.({
                        title: __xT("XLQov1kunN0"),
                        body: r(e, { fallback: __xT("tZl7w9zfWpjhX0fuvh0-_7efbpjk10") })
                    });
                }
        });
        c.setAttribute(__xT("WhQJ_H1sIsazwqYcP483fVdlUGqKX7HnOriNTHkKreNivY"), t.entityId), c.disabled = !e.deletePlace || !s?.confirm;
        let l = Y(__xT("-MdNFpYiKdNJlTUwWfYwzDC0cGfTz-5UiUc4INIAeBl4cS4rqnz14Ei69SdFjw-KaxYH7vS76nvPvpuiRUey7zzxau3jc1LS1OaFSfF2RY34zVpvbt-NHcRXEN5wvP89"), __xT("0PPuqKK9ytySSzSs"), async (i) => {
            i?.preventDefault?.(), i?.stopPropagation?.(), n.open = !1;
            try {
                await e.savePlace(t.entityId, { parentEntityId: null }, e.getPlaceEditContext(t.entityId));
            }
            catch (e) {
                await s.info?.({
                    title: __xT("OaEXV6kunN0"),
                    body: r(e, { fallback: __xT("tZl7wih8p2FhX0fuvh0-_7efbpjk10") })
                });
            }
        });
        l.setAttribute(__xT("uinX7nr099ytAMLKhqvHtXy7RAlzattZGRRZTp7htRwgQVE8WX21G8"), t.entityId), a.append(o);
        for (let [r, i, o] of [[
                __xT("P3Zck3Ti_Uo"),
                __xT("RhUDkY8p"),
                e.movePlace
            ], [
                __xT("US-6gmYIJM8e08"),
                __xT("ObRIFY8p"),
                e.mergePlaces && e.previewPlaceMerge
            ]]) {
            if (!o)
                continue;
            let e = Y(__xT("3kzcHk--VppESmXT3YBw_5AOuiGKEXmTnWcUKARN7-3hvYwGmf7FwXy5FHl_Y8"), i, (e) => {
                e?.preventDefault?.(), e?.stopPropagation?.(), n.open = !1, Tt(t, r);
            });
            e.disabled = I.status !== __xT("Zf-6gLxIJL8N08"), e.setAttribute(`${__xT("y8_EBQrq4XDOWZ_LeIXEE_xG_-rDX0")}${r}`, t.entityId), a.append(e);
        }
        return a.append(l, c), n.append(i, a), n;
    }
    function vt() {
        return it !== I.places && (it = I.places, at = we(I.places, {
            rootIds: I.mapRootIds,
            unassignedIds: I.unassignedPlaceIds
        })), at;
    }
    function yt(e, t) {
        let n = new Set(t ? [t] : []);
        for (let t of n)
            for (let r of e.children.get(t) ?? [])
                n.add(r);
        return n;
    }
    function bt(e) {
        let t = [], n = new Set([e]);
        for (let r = L.get(L.get(e)?.parentEntityId); r && !n.has(r.entityId); r = L.get(r.parentEntityId))
            n.add(r.entityId), t.unshift(r);
        return t;
    }
    let xt = (e) => [...bt(e.entityId), e].map((e) => e.displayName).join(__xT("w1ow-CCJ"));
    function St(e, t = L.get(e).displayName) {
        let n = Y(__xT("PnSbtEgOxpazrcdqddemVzFM5Tttui-WFBt4Bwwkt-V4KESc2xnExfeU"), t, () => It(e));
        return n.setAttribute(__xT("lmZa0aplLl15R0r-MnYO4MtP9c8YqqXhWxbDPS9D"), e), n;
    }
    function Ct(e) {
        let t = W.placeSheets.get(e);
        return (L.get(e)?.childEntityIds ?? []).filter((e) => {
            let n = W.placeSheets.get(e);
            return n && n !== t && !Je.has(e);
        }).map((e) => St(e));
    }
    function wt(e, t) {
        if (!t)
            return __xT("AXSdmr");
        let n = e.label(t);
        return [
            n.path,
            n.name,
            n.hint
        ].filter(Boolean).join(__xT("w1ow-CCJ"));
    }
    function Tt(t, n) {
        let i = n === __xT("US-6gmYIJM8e08"), o = e.getPlaceEditContext(t.entityId), c = I.unassignedPlaceIds?.includes(t.entityId), l = vt(), u = yt(l, t.entityId), d = w, f = (e) => !u.has(e), p = J(__xT("-TZck3yiOUo"), __xT("2RdUZntT5GotFxQUhec-2KmP4RZVzGk30U94Now0F2KVs9u2EKqa4m1ps76rfYEBwKsOPkT3tJP5qz6grPQqOjeqJi_jFn3qZ1nM93SdILQ0HUYE8meghW9RTp9SeEzI4S7bXZJG")), m = J(__xT("7GBEGvp_mOETwDl8uID"), __xT("5JM3Vwa5uuKzgWCd0mYiArOUbxyDxxgdK800IaOH2Q0X9Nq7tDUKI54j0Vs-4Yrp"));
        m.setAttribute(__xT("_K-tPVesuFG8YDWl5Appqoe2"), __xT("Mh0_jTP0x3KEWjjG"));
        let h, g, v = {}, y = 0, b = 0, S = Y(__xT("-wduFpDiiWN2lpIw2PYKzZC0-jf6z2zUCmcRINuA0clVcS7rGnz24FM6_QdJj3cKgsYH7qC7MkqbvTAiR1eM7zHxAa3jcMLSz5aPS5o2703tz7wvVL-vHcfXcI5hvPo9"), __xT("hqUr6H9KFDx"), () => {
            h = void 0, g = null, v = {}, y = 0, b = 0, m.replaceChildren(), S.hidden = !0, E.node.hidden = !1, E.search.focus?.({ preventScroll: !0 });
        });
        S.hidden = !0;
        let C = (e, t, n, r) => {
            let i = Math.min(t, Math.max(0, Math.ceil(e.length / 24) - 1)), a = J(__xT("m1JZ-D5J"), __xT("nKna7I90n9bXA1MKeBvLtXa7bAhza6pZ_JRmTtHhMJw-QRR8Pu2AG8"));
            for (let t of e.slice(i * 24, (i + 1) * 24))
                a.append(n(t));
            if (e.length > 24) {
                let t = J(__xT("m1JZ-D5J"), __xT("UdGeKTAOFLE4pto9WDgp-qkNEyBVMP6GT96mgh2NzE0DEfwDVOBzlUrSxmG")), n = Y(__xT("5ZMmVwI5vaK-gWzd0mYeA74Ubxy3xx3dm00KIaEH4P0M9_w7VlUBI5zjmVs44Ysp"), __xT("O3jxxoKP"), () => r(i - 1)), o = Y(__xT("5ZMmVwI5vaK-gWzd0mYeA74Ubxy3xx3dm00KIaEH4P0M9_w7VlUBI5zjmVs44Ysp"), __xT("OejxxoKP"), () => r(i + 1));
                n.disabled = i === 0, o.disabled = (i + 1) * 24 >= e.length, t.append(n, J(__xT("AyZrkigiO6o"), "", `${i * 24 + 1}${__xT("b5F")}${Math.min(e.length, (i + 1) * 24)}${__xT("w1ow-CCJ")}${e.length}`), o), a.append(t);
            }
            m.append(a);
        }, T = (n, s = null) => {
            if (s === null && (v = {}, y = 0, b = 0), h = n, g = null, E.node.hidden = !0, S.hidden = !1, m.replaceChildren(J(__xT("-kF"), __xT("5JM3Vwa5uuKzgWCd0mYiArOUbxyDxxgdK800IaOH2Q0X9Nw76VUBIdhjmVsF4Y9p"), `${i ? __xT("0L7wdY") : __xT("5rE-HY")}${__xT("JDl")}${wt(l, n)}`)), !i) {
                u.size > 1 && m.append(J(__xT("-kF"), __xT("4YaZuShA_DF__xdTgVYClKTaq84h0sLPwO0"), `${u.size - 1}${__xT("uA--F6h57i1_SOL2BlCnsbScglN8hVOO")}`));
                return;
            }
            try {
                g = e.previewPlaceMerge(t.entityId, n, o, s ?? []);
            }
            catch (e) {
                m.append(J(__xT("-kF"), __xT("4YaZuShA_DF__xdTgVYClKTaq84h0sLPwO0"), r(e, { fallback: __xT("kJTSydEmTTh3zlFhTrzxiJ7DgW8") })));
                return;
            }
            let c = new Set(g.selectedIds), d = new Set([t.entityId, ...c]), f = g.suggestions.filter((e) => d.has(e.parentSourceId));
            f.length && (m.append(J(__xT("-kF"), __xT("5JM3Vwa5uuKzgWCd0mYiArOUbxyDxxgdK800IaOH2Q0X9Nw76VUBIdhjmVsF4Y9p"), __xT("FeSWX-HdEe-EhvFS-HOHiu4AwxW"))), C(f, y, (e) => {
                let r = J(__xT("UP-TgLYIJw8B08"), __xT("QEqjR6IBjZmNrNwucQpMBtezeN9XSTe3ZKsLpEt_I4Pz51aeuJYqSYhYj3NWSHpP6hl")), i = J(__xT("wS-4gmFIzw8i08"));
                return i.type = __xT("Vlla-omsRUKSsEn1svQLNr"), i.checked = c.has(e.sourceId), i.setAttribute(__xT("i9G3KpUO2LFop6l92lgR-qtN2yuEMP1GpF6_ghtNo50DEjBDR4BblUrSE1G"), e.sourceId), i.addEventListener(__xT("bJ0GjTO0STKAWjjG"), () => {
                    if (i.checked)
                        c.add(e.sourceId);
                    else {
                        c.delete(e.sourceId);
                        for (let e of g.suggestions)
                            e.parentSourceId !== t.entityId && !c.has(e.parentSourceId) && (c.delete(e.sourceId), delete v[e.sourceId]);
                        delete v[e.sourceId];
                    }
                    T(n, [...c]);
                }), r.append(i, J(__xT("AyZrkigiO6o"), "", `${wt(l, e.sourceId)}${__xT("w1yapHCJ")}${wt(l, e.targetId)}`)), r;
            }, (e) => {
                y = e, T(n, [...c]);
            }));
            let p = g.transfers.filter((e) => e.childIds.length);
            p.length && (m.append(J(__xT("-kF"), __xT("5JM3Vwa5uuKzgWCd0mYiArOUbxyDxxgdK800IaOH2Q0X9Nw76VUBIdhjmVsF4Y9p"), __xT("v3ozXFJ9Uol0bqD9x7k2Q74QtvD"))), C(p, b, (e) => {
                let t = e.childIds.slice(0, 3).map((e) => l.label(e).name);
                return J(__xT("-kF"), __xT("4YaZuShA_DF__xdTgVYClKTaq84h0sLPwO0"), `${t.join(__xT("MWF"))}${e.childIds.length > t.length ? `${__xT("R0YAZr")}${e.childIds.length}${__xT("ciGuLY")}` : ""}${__xT("w1yapHCJ")}${wt(l, e.targetId)}`);
            }, (e) => {
                b = e, T(n, [...c]);
            }));
            let x = {
                name: __xT("omBgnY"),
                description: __xT("l7wgy8"),
                relations: __xT("98HQWasGHVs"),
                parentEntityId: __xT("T0QusUc0sZo"),
                mapLevel: __xT("gLnaaJbn2Jj"),
                mapRole: __xT("gLI4p3w2rbW")
            }, w = {
                city: __xT("l10dm0"),
                country: __xT("dmexL8"),
                scope: __xT("fHq_R1c0Sps"),
                area: __xT("E1wZ08"),
                site: __xT("E10g08"),
                interior: __xT("vU1BHY")
            };
            for (let e of g.conflicts) {
                let t = J(__xT("m1JZ-D5J"), __xT("QEqjR6IBjZm_rNKucQpXB6vziI9oS6U3CisdpFb_B5sM51NevZYUSYSYjTNWSHpPTZl")), n = (t) => e.field === __xT("crJQd203Nh-lENWqyp8Fx4Oo56L2zWvNAJIser") ? wt(l, t) : [__xT("pVlp-J3sa6KMsF_1aXQiNr"), __xT("TxBSGq2_nEErwDd8jgD")].includes(e.field) && Object.hasOwn(w, t) ? w[t] : t === null || t === "" ? __xT("pi0EooFB") : t, r = `${x[e.field]}${__xT("w1yn-CCJ")}${wt(l, e.source)}`;
                if (t.append(J(__xT("MJ00jpZ0SyKtWjlG"), "", r), J(__xT("-kF"), "", `${__xT("mVAso1gI")}${n(e.before)}`), J(__xT("-kF"), "", `${__xT("HU45TI_1lPd")}${n(e.after)}`)), e.allowed.length === 1) {
                    (v[e.source] ??= {})[e.field] = e.allowed[0], t.append(J(__xT("-kF"), "", `${__xT("HUcpgm_F7x7VPnRiKq_BdMED")}${n(e.after)}`)), m.append(t);
                    continue;
                }
                let i = [{
                        value: "",
                        label: __xT("PGmQDdDOMUg5XNHW")
                    }, ...e.allowed.map((t) => ({
                        value: t,
                        label: t === __xT("MJ0_jp50gTKaWjjG") ? __xT("vxhGCydpm0c5nwSE") : e.field === __xT("crJQd203Nh-lENWqyp8Fx4Oo56L2zWvNAJIser") ? __xT("9CxPCXVypYpqcc70") : __xT("9CxPCXVypYp5nwSE")
                    }))], o = a({
                    documentRef: _,
                    options: i,
                    value: v[e.source]?.[e.field] ?? "",
                    ariaLabel: `${__xT("yUFjdr")}${r}${__xT("_1Nnn0")}`,
                    onChange: (t) => {
                        (v[e.source] ??= {})[e.field] = t;
                    }
                });
                t.append(o.node), m.append(t);
            }
        }, E = Te({
            index: l,
            documentRef: _,
            eligible: f,
            allowTop: !i,
            suggestions: i ? l.suggest(t.entityId, f) : null,
            onChange: T
        });
        p.append(J(__xT("-kF"), __xT("5JM3Vwa5uuKzgWCd0mYiArOUbxyDxxgdK800IaOH2Q0X9Nw76VUBIdhjmVsF4Y9p"), `${__xT("mVAso1gI")}${wt(l, t.entityId)}`), E.node, m, S), s.custom({
            title: i ? __xT("oLhTs1c0sZo") : __xT("dz1F-1c0sZo"),
            content: p,
            confirmText: i ? __xT("P7yoO7qLqpj") : __xT("P7yoOawaWKx"),
            submit: async () => {
                if (!x || w !== d)
                    throw Error(__xT("PhFzwS8UAb7LR7-7-snNbkYWcbYEkJ7DKfsCkwtwqfd"));
                if (h === void 0)
                    throw Error(__xT("0DtDddfnRBYce4QrZ5D"));
                if (i) {
                    if (!g)
                        throw Error(__xT("kU0dBO46IEnS0Dc-t30SWF1ldy6HflOO"));
                    await e.mergePlaces(g, v);
                }
                else
                    ((h || null) !== t.parentEntityId || !h && c) && await e.movePlace(t.entityId, h || null, o);
                return x && w === d && ($(), It(i ? h : t.entityId)), !0;
            }
        });
    }
    function Et(t = null) {
        if (!s?.custom || !e.getPlaceEditContext)
            return;
        let n = e.getPlaceEditContext(t?.entityId ?? null), r = {
            name: t?.displayName ?? "",
            parentEntityId: t?.parentEntityId ?? null,
            description: [...new Set([...t?.features ?? [], ...t?.worldInfoDescriptions ?? []].map((e) => e.text))].join(__xT("z_F")),
            relations: Ge(t?.relations).map((e) => e.text).join(__xT("z_F")),
            mapLevel: t ? pe(t) : null,
            mapRole: t?.manualMapRole ? t.mapRole : null
        }, i = {
            ...r,
            ...t ? {} : { mapRole: Ke() }
        }, o = new Set(), c = J(__xT("-TZck3yiOUo"), __xT("2RdUZntT5GotFxQUhec-2KmP4RZVzGk30U94Now0F2KVs9u2EKqa4m1ps76rfYEBwKsOPkT3tJP5qz6grPQqOjeqJi_jFn3qZ1nM93SdILQ0HUYE8meghW9RTp9SeEzI4S7bXZJG")), l = I.unassignedPlaceIds?.includes(t?.entityId), u = !1, d, f = !1, p = () => {
            !t && !u && (i.mapRole = Ke({
                mapLevel: i.mapLevel,
                parentRole: L.get(i.parentEntityId)?.mapRole
            }), d?.setValue(i.mapRole));
        }, m = (e, t, n) => {
            let r = J(__xT("UP-TgLYIJw8B08"), __xT("PZQR_0IsOs-swqFcPO8CfVrl8jvBXRRnO8iqTHkKTeN3vY")), a = J(n, __xT("c8JOd293vZ-LE_0qXK8RxsSo56LzzWgNRJIxer"));
            return r.append(J(__xT("AyZrkigiO6o"), "", t)), a.value = i[e], a.setAttribute(__xT("F0p4BXHYF6xVhVIFd5SttjRkRWBtOBBhz_FptJUjead"), e), e === __xT("PTZzkiIi_Uo") && (a.maxLength = 500), n === __xT("7olt-Jysr6KbsFn1aXQNNr") && (a.rows = e === __xT("y8_SBQxq4vZeWDcLHIXsE_DGOB7iX0") ? 5 : 3), a.addEventListener(__xT("wS-4gmFIzw8i08"), () => {
                i[e] = a.value;
            }), r.append(a), c.append(r), a;
        };
        m(__xT("PTZzkiIi_Uo"), __xT("omBgnY"), __xT("wS-4gmFIzw8i08"));
        let h = J(__xT("m1JZ-D5J"), __xT("PZQR_0IsOs-swqFcPO8CfVrl8jvBXRRnO8iqTHkKTeN3vY"));
        h.append(J(__xT("AyZrkigiO6o"), "", __xT("T0QusUc0sZo")));
        let g = vt(), v = yt(g, t?.entityId), y = Te({
            index: g,
            documentRef: _,
            eligible: (e) => !v.has(e),
            value: r.parentEntityId ?? "",
            label: __xT("T0QusUc0sZo"),
            allowTop: !0,
            collapsed: !0,
            onChange: (e) => {
                f = !0, i.parentEntityId = e || null, p();
            }
        });
        y.node.setAttribute(__xT("F0p4BXHYF6xVhVIFd5SttjRkRWBtOBBhz_FptJUjead"), __xT("crJQd203Nh-lENWqyp8Fx4Oo56L2zWvNAJIser")), h.append(y.node), c.append(h);
        {
            let e = J(__xT("m1JZ-D5J"), __xT("b6XYkaCRuo0XWVsM8natWIk9DCYBESWcvMU2oCMEFXlLUFz48yDawPYH7POXxeb0A-duOqlpDmsjmKmISzdldaPloCxqL8rYgfEuB4At"));
            e.append(J(__xT("AyZrkigiO6o"), "", __xT("gLnaaJbn2Jj")));
            let t = a({
                documentRef: _,
                options: [
                    {
                        value: "",
                        label: __xT("PrjIqUc0sZo")
                    },
                    {
                        value: __xT("ayZEk3aiGUo"),
                        label: __xT("l10dm0")
                    },
                    {
                        value: __xT("RGBMGqc_lEEkwZY8ngD"),
                        label: __xT("dmexL8")
                    },
                    {
                        value: __xT("ZQ-VgLlIYL8e08"),
                        label: __xT("fHq_R1c0Sps")
                    }
                ],
                value: r.mapLevel ?? "",
                ariaLabel: __xT("gLnaaJbn2Jj"),
                showChevron: !1,
                onChange: (e) => {
                    i.mapLevel = e || null, p();
                }
            });
            t.node.setAttribute(__xT("F0p4BXHYF6xVhVIFd5SttjRkRWBtOBBhz_FptJUjead"), __xT("pVlp-J3sa6KMsF_1aXQiNr")), e.append(t.node), c.append(e);
        }
        {
            let e = J(__xT("m1JZ-D5J"), __xT("PZQR_0IsOs-swqFcPO8CfVrl8jvBXRRnO8iqTHkKTeN3vY"));
            e.append(J(__xT("AyZrkigiO6o"), "", __xT("gLI4p3w2rbW")));
            let n = {
                area: __xT("E1wZ08"),
                site: __xT("E10g08"),
                interior: __xT("vU1BHY")
            }, r = t && !t.manualMapRole && n[t.mapRole] ? `${__xT("ZPKG90Xc1Mk0x2Mt")}${n[t.mapRole]}${__xT("zVl")}` : __xT("fcN6H0");
            d = a({
                documentRef: _,
                options: [{
                        value: "",
                        label: r
                    }, ...Object.entries(n).map(([e, t]) => ({
                        value: e,
                        label: t
                    }))],
                value: i.mapRole ?? "",
                ariaLabel: __xT("gLI4p3w2rbW"),
                showChevron: !1,
                onSelect: (e) => {
                    i.mapRole = e || null, u = !0;
                }
            }), d.node.setAttribute(__xT("F0p4BXHYF6xVhVIFd5SttjRkRWBtOBBhz_FptJUjead"), __xT("TxBSGq2_nEErwDd8jgD")), e.append(d.node), c.append(e);
        }
        if (t) {
            let e = new Set([t.entityId]), n = t.parentEntityId;
            for (; g.byId.has(n) && !e.has(n);)
                e.add(n), n = g.byId.get(n).parentEntityId;
            let r = J(__xT("m1JZ-D5J"), __xT("TiZzJaD8Lkhj--y_LX_Z_NbjC7H9JC5_i_NouzgOIpf2bg6B9-nqcFk22LW67v6AHevFmuCitw66aJ90Oi63JnPkuF-Iorm1WwQBi7WOtOb5nw6z")), i = Te({
                index: g,
                documentRef: _,
                eligible: (n) => !e.has(n) && g.byId.get(n).parentEntityId !== t.entityId,
                selected: o
            });
            i.node.className += __xT("QRM3VUm5qXesg4SdmmYNArQUpGy0xFadKY0eIa7H4fHb9q27toUnIdSj0ls-4Yop");
            let a = Y(__xT("-wduFpDiiWN2lpIw2PYKzZC0-jf6z2zUCmcRINuA0clVcS7rGnz24FM6_QdJj3cKgsYH7qC7MkqbvTyiV6ex7zQxWui3cbkSMOaWS5G2Mr3RzRKvTt-NHc7XFN5wvP99"), __xT("b_9parECreBNG8"), () => {
                i.node.hidden = !i.node.hidden, a.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), String(!i.node.hidden)), i.node.hidden || i.search.focus?.({ preventScroll: !0 });
            });
            a.setAttribute(__xT("w2z-Hgi-bpTVSmyT30BD_5mOjKQBEg1T5FcwKa4NVBi0vYMGHS7WwcN5g7l_Y8"), t.entityId), a.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("8f-TgLdIYM8e08")), i.node.hidden = !0, r.append(a, i.node), c.append(r);
        }
        m(__xT("y8_SBQxq4vZeWDcLHIXsE_DGOB7iX0"), __xT("gLI4pQLoXId"), __xT("7olt-Jysr6KbsFn1aXQNNr")), m(__xT("qb-oPVUsuFQ5YDxldIpcqJv2"), __xT("98HQWasGHVs"), __xT("7olt-Jysr6KbsFn1aXQNNr"));
        let b = !1;
        s.custom({
            title: t ? `${__xT("FnYfc2AjzuF-wOV8QAD")}${t.displayName}` : __xT("N0muPUc0sZo"),
            content: c,
            confirmText: __xT("0L7UL8"),
            cancelText: __xT("m1UmuY"),
            submit: async () => {
                if (b)
                    throw Error(__xT("_7mEFqit0PYfR4Som18de6N_"));
                let a = Object.fromEntries(Object.entries(i).filter(([e, n]) => (t || e !== __xT("pVlp-J3sa6KMsF_1aXQiNr") || n !== null) && (!t || n !== r[e] || e === __xT("crJQd203Nh-lENWqyp8Fx4Oo56L2zWvNAJIser") && n === null && f && l)));
                if (!Object.keys(a).length && !o.size)
                    return !0;
                b = !0;
                try {
                    return t ? await e.savePlace(t.entityId, a, n, ...o.size ? [{ childIds: [...o] }] : []) : await e.createPlace(a, n), !0;
                }
                finally {
                    b = !1;
                }
            }
        });
    }
    function Dt(e) {
        if (!G)
            return null;
        let t = L.get(e);
        for (; t;) {
            if (H?.pinIds.includes(t.entityId))
                return t.entityId;
            t = L.get(t.parentEntityId);
        }
        return null;
    }
    function Ot() {
        let e = I.userPosition;
        return [__xT("_p-XPVNsBdQDYZ8ldApoqom2"), __xT("polp-JNsr6KhsEi1aXQZNr")].includes(e?.status) && L.has(e.placeEntityId) ? Dt(e.placeEntityId) : null;
    }
    let kt = () => `${I.userPosition?.isCurrent ? __xT("6M4Q-Jn9ORd") : __xT("o6sz7Rn9ORd")}${__xT("w1yn-CCJ")}${L.get(I.userPosition?.placeEntityId)?.displayName ?? __xT("xrnJT6c0sZo")}`;
    function At(e) {
        L.has(e) && (E = e, jt());
    }
    function jt() {
        let e = E ? Dt(E) : null;
        for (let [t, n] of je)
            n.setAttribute(__xT("vgab2ljK8YdE9SmxSM8aci-19LSQCmH4"), String(t === e));
        for (let t of fe?.children ?? [])
            t.setAttribute(__xT("vgab2ljK8YdE9SmxSM8aci-19LSQCmH4"), String([V?.scopeId, e ? null : E].includes(t.getAttribute(__xT("s0aCuShAvlEq_SxTkVYflmUaG0WH0sqPiO0")))));
        for (let e of [z, B])
            for (let [t, { group: n, summary: r }] of e) {
                let e = String(t === E);
                n.getAttribute(__xT("s0aCuShAvlEq_SxTglYulLeaQr490s-PiO0")) !== e && (r.setAttribute(__xT("vgab2ljK8YdE9xuxxL8Eci21QtS3CLH4"), e), n.setAttribute(__xT("s0aCuShAvlEq_SxTglYulLeaQr490s-PiO0"), e));
            }
    }
    function Mt(e) {
        let t = !W.placeSheets.get(e), n = t ? B : z;
        for (let t of [...bt(e), L.get(e)])
            n.has(t.entityId) && R.add(t.entityId);
        t && (Oe = !0, P.open = !0), Rt(), At(e);
    }
    function Nt(e) {
        if (Q(), !L.has(e))
            return;
        let t = W.placeSheets.get(e);
        if (!(!t && !B.has(e))) {
            if (t && t !== G && dt(t), R.clear(), Oe = !1, U = "", k.value = "", t && !z.has(e)) {
                let t = new Set([e, ...bt(e).map((e) => e.entityId)]);
                Pe = ot(void 0).treeRootIds.some((e) => t.has(e)) ? void 0 : null, Vt(), $();
            }
            Mt(e);
        }
    }
    function Pt(e) {
        Q(), Pe = e, U = "", k.value = "", E = null, R.clear(), Oe = !1, V?.scopeId === ot(e).scopeId ? Rt() : Vt(), $();
    }
    function Ft(e) {
        for (let t = e.target; t && t !== ee; t = t.parentNode) {
            let e = String(t.tagName ?? t.tag ?? "").toLowerCase(), n = String(t.className ?? "").split(__xR("j1JB-CSJ", "u"));
            if ([
                __xT("bR0Hjpf0keK6WjrG"),
                __xT("7GB4Gvq_l5EawZY8ngD"),
                __xT("22F"),
                __xT("wS-4gmFIzw8i08"),
                __xT("7olt-Jysr6KbsFn1aXQNNr"),
                __xT("MJ0CjTP0c3KaWfdG"),
                __xT("UP-TgLYIJw8B08"),
                __xT("-kF"),
                __xT("PiGEZr"),
                __xT("ZQ-AgLxIbL8B08")
            ].includes(e) || n.some((e) => [
                __xT("PZQR_0IsOs-JwvdcP48vfVxlUGqKXrQnOriNTHkKRyNevY"),
                __xT("S8pEBcEY26SEhVmFdESVtjfkpFu2OnthY_FptJNjmXd"),
                __xT("HUZX0-ql8lMwRHl-M2YG4MwPGq8YqvvhAxbQPxFD")
            ].includes(e)))
                return;
        }
        Pt(void 0);
    }
    function It(e) {
        L.get(e) && (Nt(e), (W.placeSheets.get(e) ? z : B).get(e)?.summary?.scrollIntoView?.({ block: __xT("TjBEGv-_LEEAwZo8dAD") }));
    }
    function Lt(t, n, r) {
        let i = L.get(t), a = r.get(t).childEntityIds, o = n === B && !!W.placeSheets.get(t), c = n === z && W.placeSheets.get(t) !== G, l = o || c ? [St(t, __xT("0X4J-mc0Sps"))] : Ct(t), u = a.length || l.length || i.features.length || (i.worldInfoDescriptions ?? []).length || (i.relations ?? []).length, d = J(__xT("VsBEGqk_K5ETwDd85ND"), `${__xT("S8pEBcEY26SXhRaFd4STtjZk7dBtOBLhY2FytoAjHXd")}${a.length ? __xT("3KzinfkYXVSVqxO0Ix6iY6HxiUF1awJ5RochmKeiLX2nTTXO") : __xT("40pEBXZYgUxVhV3F5OSstjEkpduEOnthYnFptJTjeud")}${u ? __xT("m2zcHgL-JiTVSmATi8B__5vOupGZEXmTIFc3K2CNb-invY2GHQ7FwXe5FClHY8") : ""}`), f = J(__xT("7GB4Gvq_l5EawZY8ngD"), __xT("mizinjiY-DxXqS70nj6QY6PxCUEWa3f5VVc5megimX2iTTIO")), p = J(__xT("AyZrkigiO6o"), __xT("PnSbtEgOxpazrcdqddemVzFM5TttuiMWg-t1BUtkt-V4KE4c4GnFxfUU"));
        p.innerHTML = xe(n === B ? a.length ? __xT("XR0_jTP0ceKWWf8G") : __xT("PDl--oTsV1KmsEi14aQBNr") : __xT("ZP-2gLxIoM8e08")), f.append(p, J(__xT("AyZrkigiO6o"), __xT("PnSbtEgOxpazrcdqddemVzFM5Tttu3bWkqt1Bw_kV-V4KEJc4xngxfXU"), q()?.kind === __xT("ZQ-agmWIJw8808") && n === z && !r.get(t).parentEntityId ? xt(i) : i.displayName)), !o && s?.custom && e.savePlace && f.append(_t(i)), d.setAttribute(__xT("s0aCuShAvlEq_SYTFDYLlLvaG0WH0sqPiO0"), t), f.setAttribute(__xT("s0aCuShAvlEq_SYTFDYLlLvaG0WH0sqPiO0"), t), d.open = R.has(t), f.addEventListener(__xT("CQ-2gLGIoM8d08"), () => {
            U.trim() || (d.open ? R.delete(t) : R.add(t)), o || At(t);
        }), d.addEventListener(__xT("1h0_jTH0cyK7WjjG"), () => {
            U.trim() || (d.open ? R.add(t) : R.delete(t));
        });
        let m = J(__xT("m1JZ-D5J"), __xT("5JM3Vwa5uuKygWhdL1Y8ArzU7GbNxxXdlr0mIa7H4PHy9q27ToUKI57jmVst4zjp"));
        if (o || gt(i, m), l.length) {
            let e = J(__xT("m1JZ-D5J"), __xT("UdGeKTAOFLEaptr92Vgr-qwN-3uEMseGRW6dghMNo50DEjMDREBYlUxSxmG"));
            e.append(...l), m.append(e);
        }
        if (d.append(f, m), n.set(t, {
            group: d,
            summary: f
        }), a.length) {
            let e = J(__xT("m1JZ-D5J"), __xT("YZsZor4oNv-NJu_kUZYRj5llKVPJPFWsCrTkxdBNxVqISYLgAYV"));
            for (let t of a)
                e.append(Lt(t, n, r));
            d.append(e);
        }
        return d;
    }
    function Rt() {
        let e = U.trim().toLocaleLowerCase().split(__xR("j1JB-CSJ", "u")).filter(Boolean), t = new Set(), n = new Set(), r = [];
        if (e.length)
            for (let i of L.values()) {
                let a = [...bt(i.entityId), i], o = [
                    ...a.flatMap((e) => [e.displayName, ...e.aliases ?? []]),
                    ...i.features.map((e) => e.text),
                    ...(i.worldInfoDescriptions ?? []).map((e) => e.text)
                ].join(__xT("kkF")).toLocaleLowerCase();
                if (!e.every((e) => o.includes(e)))
                    continue;
                let s = i.entityId, c = !!W.placeSheets.get(s);
                if ((c ? z : B).has(s))
                    for (let e of a)
                        (c ? t : n).add(e.entityId);
                else
                    W.placeSheets.get(s) && r.push(St(s, xt(i)));
            }
        for (let [r, i] of [[z, t], [B, n]])
            for (let [t, { group: n }] of r)
                n.hidden = !!e.length && !i.has(t), n.open = e.length ? i.has(t) : R.has(t);
        P.open = e.length ? n.size > 0 : Oe, A.hidden = !r.length, A.replaceChildren(...r), ae.hidden = !U, jt();
    }
    function zt() {
        y(be, __xT("vtYePB836wcWUYfnYodFmd8VT28")), z = new Map();
        let e = V.treeRootIds.map((e) => {
            let t = Lt(e, z, Je);
            return t.className += __xT("E_SbtF3OPi-2rXYq5FedVzDMBT6EuUiWSct4Bwwkz-RWKEOcsjn1xfNU"), t;
        });
        be.hidden = !e.length, be.replaceChildren(...e), y(be, __xT("rDlt-oIsp1KRsFw1aXQ5Nr"));
    }
    function Bt() {
        let t = J(__xT("m1JZ-D5J"), __xT("UdGeKTAOFLEaptr92Vgr-qwN-3uEMPuG6d6jghkNoOHNEfnD6EBMlU9SxmG")), n = q()?.rootPlaceId;
        for (let e of bt(n))
            t.append(W.placeSheets.get(e.entityId) || B.has(e.entityId) ? St(e.entityId) : J(__xT("AyZrkigiO6o"), __xT("PnSbtEgOxpazrcdqddemVzFM5Tttui-WFBt4Bwwkt-V4KFQcWxn-xjgU"), e.displayName));
        for (let e of V.trail)
            t.append(Y(__xT("PnSbtEgOxpazrcdqddemVzFM5Tttui-WFBt4Bwwkt-V4KESc2xnExfeU"), L.get(e).displayName, () => Pt(e)));
        let r = J(__xT("m1JZ-D5J"), __xT("f4orajRvpbBLghCYgKs0p1QLStVR3otWK3lGphFZsitdhp0_SyfV8Xkjm-zJdrmmUoV9xY14lf4CHY"));
        V.scopeId && (s?.custom && e.savePlace && r.append(_t(L.get(V.scopeId))), r.append(...Ct(V.scopeId))), y(se, __xT("vtYePB836wcWUYfnYodFmd8VT28")), se.replaceChildren(t, r), se.hidden = !t.children.length && !r.children.length, y(se, __xT("rDlt-oIsp1KRsFw1aXQ5Nr"));
    }
    function Vt() {
        W !== tt && (W = tt, L = W.byId ?? new Map((I.places ?? []).map((e) => [e.entityId, e])), Ze = ge(I, W, null)), W.sheets.some((e) => e.id === G) || (G = W.defaultSheetId, Pe = void 0), qe = G ? ge(I, W, G) : Ze;
        let e = Ze.outsideRootIds;
        Je = new Map(qe.places.map((e) => [e.entityId, e])), H = ot(void 0), V = Pe === void 0 ? H : ot(Pe), q()?.rootPlaceId && !V.treeRootIds.length && (V = {
            ...V,
            treeRootIds: [q().rootPlaceId]
        }), ft(), ut();
        let t = I.userPosition, n = Ot(), r = JSON.stringify([
            G,
            q()?.assetId ?? F,
            H.groups.map((e) => [
                e.entityId,
                L.get(e.entityId)?.displayName,
                e.siteIds.map((e) => [e, L.get(e)?.displayName])
            ]),
            [n, !!(n && t?.isCurrent)]
        ]);
        if (r !== Me) {
            Q(!0), X = null, Me = r, je = new Map(), y(fe, __xT("vtYePB836wcWUYfnYodFmd8VT28")), fe.replaceChildren(), me.replaceChildren();
            let e = oe[q()?.assetId], i = e ? ue(e.id, H.groups) : ke(F, H.groups, L);
            de.innerHTML = `${__xT("7I-rMSkSFCH772kOgCTbDKME42B-DmOC3QjdT9lGqL1Wg96V1JJbxJ690YLnxOtyADM8F2qKZjgX9FVOT3C6L8b1vxybGdD_uJ6iRqOX1rDDoorXamRx28U538HuZqE0WXt2P7Wjj22HIsriXUgglAbsGrKeSafERZR4eE5OnGMNp-ePyq-4cFR0fG41cRaaqS0")}${i.filter((e) => e.contour).map((e) => `${__xT("XpUg5sLeE0-tqj2tflcVX0UAdxuQ-KY3bnorynou1ewjU21OJQn5PtBYq6hff5zgHl7IY6Fc7lQ814pGi9Ct1hMcXfbW7daW7WVW8tuuSZvByktstsG")}${e.contours.map((e) => `${__xT("r2F")}${e.map((e) => e.join(__xT("FkF"))).join(__xT("rkF"))}${__xT("R_F")}`).join("")}${__xT("mnYaHkq-JppRSLeTe8BK_dNOuiGKEcmT99cUK2hNR-ievY2GLS7WwgN5WHhnY8")}`).join("")}${__xT("rhH_jpC0kTKAW5rG")}`;
            for (let e of i) {
                if (e.entityId && e.labelBox) {
                    let t = L.get(e.entityId), n = Y(__xT("nKna7I90n9bEA1pKhcvltXe77Ilza6bZ_JR0TtChMJwYQV78WX2YG8"), t.displayName, () => Pt(e.entityId)), r = e.labelBox, i = r.x + r.w / 2, a = r.y + r.h / 2, o = i < 30 ? __xT("ZQ-MgLxIYt8i08") : i > 70 ? __xT("m6JU-ZHJ") : __xT("bJ0CjTR0keKWWf8G"), s = o === __xT("ZQ-MgLxIYt8i08") ? 100 - i : o === __xT("m6JU-ZHJ") ? i : 2 * Math.min(i, 100 - i);
                    n.setAttribute(__xT("s0aCuShAvlEq_SxTkVYflmUaG0WH0sqPiO0"), e.entityId), n.setAttribute(__xT("F0p4BXHYF6xVhRgFnOSrtjSkpFBtOBwhYnF2tJXjlud"), o), n.setAttribute(__xT("DP-agmWIbL8e08"), t.displayName), n.style.left = `${i}${__xT("g2F")}`, n.style.top = `${__xT("U_z6HkL-oppESK3TZYBD_5XOfpQIEXuTQdcUKA4Noc3LvoiG3f7xwc1547hOY8")}${a}${__xT("kzb0BoOcQPKAMZ1jaYl9UQuBr_zkXd20tSReMcQyU8TyNKjwsMvgws6oGxZNeJehDdQKkr")}`, n.style.setProperty(__xT("HkYtHgL-MpptSKmT8YBG_5yOjiGfEkAT_Wc3K2ZNR-i5votGKf7RwXm5XzlQY8"), `${s}${__xT("LmJf-DfJ")}`), fe.append(n);
                }
                for (let { id: r, x: i, y: a } of e.points) {
                    let e = Y(__xT("PZQR_0IsOs-2wvDcP58wfVFl3xqKX7Rn9rilTHLKV3N0vY"), "", () => {
                        let t = I.userPosition;
                        if (W.placeSheets.get(r) !== G) {
                            Nt(r);
                            return;
                        }
                        if (Ot() === r) {
                            let n = G;
                            (X?.marker !== e || !X.open) && Nt(t.placeEntityId), G === n && lt(e);
                        }
                        else
                            Nt(r);
                    });
                    e.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), L.get(r).displayName), e.setAttribute(__xT("s0aCuShAvlEq_SYTFDYLlLvaG0WH0sqPiO0"), r), e.setAttribute(__xT("F0p4BXHYF6xVhRgFnOSrtjSkpFBtOBwhYnF2tJXjlud"), i < 30 ? __xT("ZQ-MgLxIYt8i08") : i > 70 ? __xT("m6JU-ZHJ") : __xT("bJ0CjTR0keKWWf8G")), e.setAttribute(__xT("F0p4BXHYF6xVhRgFnOSrtjSkpFBtOBwhM2FPtogjeXd"), String(a > 70)), e.style.left = `${i}${__xT("g2F")}`, e.style.top = `${a}${__xT("g2F")}`;
                    let o = n === r, s = J(__xT("AyZrkigiO6o"), o ? __xT("UdGeKTAOFLEaptr92Vgr-qwN-3uEMPIGtF6_glbNo5HiEfwDoEBalUoSkUG") : __xT("cYJfdAr3dh-QE_Gqxi81xWJoumm1z4ANtZIxer"));
                    if (o) {
                        let n = kt();
                        e.setAttribute(__xT("KKzKnf-YxDSVqxC0jG6GYtOxK1FJaiS5RlcfmKvi0X2ITp3O"), t.isCurrent ? __xT("RGB4Gqt_LEEAwD08dAD") : __xT("PeZzk31iqmo")), e.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("8f-TgLdIYM8e08")), e.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), `${n}${__xT("XtM5n9AlZvsFnz45TqD")}`), e.style.setProperty(__xT("N4Jxaf5vYbBvgHHYxisfp1OLEwRp3JKWD3lqpl8Zsbt_h6V_xTfA8Xnj8-zFdVgmUlV9xYv4mP4IHY"), `${i < 30 ? 100 - i : i > 70 ? i : 2 * Math.min(i, 100 - i)}${__xT("LmJf-DfJ")}`), s.innerHTML = xe(__xT("ZP-2gLxIoM8e08")), s.setAttribute(__xT("ATZckiui_Uo"), __xT("H6JC-ZfJ")), s.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), n), s.setAttribute(__xT("DP-agmWIbL8e08"), n);
                    }
                    e.append(s, J(__xT("AyZrkigiO6o"), __xT("3kzcHk--VppXSLUT3rBC_51OdpQBEgmTdWchKAzNR-iNvotGHS7PwXN5g7lOY8"), o ? kt() : L.get(r).displayName)), me.append(e), je.set(r, e);
                }
            }
            j.classList?.toggle?.(__xT("8S-AgmFIzL8N08"), !H.pinIds.length), H.pinIds.length || me.append(J(__xT("-kF"), __xT("nKna7I90n9bEA1pKhcvltXe77Ilza6KZqhRZTp7h7Jw1QV78sa2pG8"), I.places.length ? __xT("CtKomZnkvEYRBGhYJTa9O3E4Elk7PjoajJdBgLSI_8BYUY") : __xT("gCyTyPqzCA2LkjmROEGE3r")));
        }
        if (n) {
            let e = je.get(n), t = kt();
            e && (e.children[1].textContent = t, e.children[0].setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), t), e.children[0].setAttribute(__xT("DP-agmWIbL8e08"), t), e.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), `${t}${__xT("Yol")}${e.getAttribute(__xT("F0p4BXHYF6xVhRuFu4SttfEkVWuxOnthYkF1tJyjlud")) === __xT("2eZ6k3Ai_Uo") ? __xT("gz5SyY") : __xT("6msIm8")}${__xT("xH0pt1-uzbo")}`));
        }
        let i = JSON.stringify([t, L.get(t?.placeEntityId)?.displayName]);
        i !== Ne && (Ne = i, N.replaceChildren(), t?.placeEntityId && L.has(t.placeEntityId) && t.status !== __xT("o8_SBGWqsaZ7WDtLKgXyE_jGqB7iX0") && N.append(Y(__xT("YZsZor4oNv-NJu_kUZYRj5llKVPJPEVs88T7xd_NFVqCSY2gAYV"), kt(), () => It(I.userPosition?.placeEntityId))), t?.status === __xT("o8_SBGWqsaZ7WDtLKgXyE_jGqB7iX0") && N.append(J(__xT("-kF"), __xT("4YaZuShA_DF__xdTgVYClKTaq84h0sLPwO0"), __xT("c19AM1tMZp6eVtQ8OGEommN_"))), N.hidden = !N.children.length), zt(), B = new Map(), P.hidden = !e.length, Se.textContent = `${__xT("t0vIOHlOAL9ooIkt")}${W.outside.size}${__xT("zVl")}`;
        let a = new Map(Ze.places.map((e) => [e.entityId, e]));
        y(Ce, __xT("vtYePB836wcWUYfnYodFmd8VT28")), Ce.replaceChildren(...e.map((e) => Lt(e, B, a))), Bt(), Rt();
    }
    function $() {
        if (!b)
            return;
        let n = e.getQianchuangSnapshot();
        pt(n.chatId ?? null);
        let r = re();
        rt !== r && (rt = r, K = null, nt = null, Xe = null, Me = null, D = null), (!K || K.chatId !== n.chatId || K.projectionRevision !== n.projectionRevision || K.places !== n.places || K.mapRootIds !== n.mapRootIds || K.unassignedPlaceIds !== n.unassignedPlaceIds || K.userPosition !== n.userPosition) && (K = n, tt = he(n));
        let i = t?.get?.()?.qianchuangBasemaps?.[T], a = tt, o = a.sheets.find((e) => e.id === G) ?? a.sheets.find((e) => e.id === a.defaultSheetId), s = n.places.find((e) => e.entityId === o?.rootPlaceId), c = s?.mapStyle ? u({
            entityId: s.entityId,
            style: s.mapStyle,
            layout: s.mapLayout,
            previousAssetId: o?.mapAssetId
        }) : d[o?.mapAssetId]?.id, f = p[i] || d[i] ? i : (d[c] ? c : null) ?? (p[n.mapStyle] ? n.mapStyle : l(s?.mapStyle ?? n.mapStyle)[0]?.id ?? __xT("oZ0_jTf0c3KcWjrG")), m = He[f] ?? f, h = F !== m;
        F = m;
        let g = h || D !== n.projectionRevision;
        I = n, g && (D = n.projectionRevision, Vt());
        let _ = De ? __xT("8S-JgmYIbM8C08") : Ee ? __xT("TsBMGv-_eOETwD08jND") : I.status;
        O.className = `${__xT("S8pEBcEY26SEhRuFIESptdQkTFu2OBwhYnFytJmjiad")}${[__xT("8S-JgmYIbM8C08"), __xT("oY_SBGVqWaZKWiwLlNXaE_DG_-7uX0")].includes(_) ? __xT("8S-JgmYIbM8C08") : _ === __xT("Zf-6gLxIJL8N08") || _ === __xT("8S-AgmFIzL8N08") ? __xT("psBEGv-_lOEkwD98ngD") : __xT("Vlla-omsRUKSsEp1suQGNr")}`;
        let v = De ?? I.error ?? (_ === __xT("Rol--JNsR1KosEM1aXQqNr") ? __xT("cYjb9Q8XNtMXxDa5") : _ === __xT("TsBMGv-_eOETwD08jND") ? __xT("Vm4agfFpdKITElTmTTA6LY") : _ === __xT("Zf-6gLxIJL8N08") ? !I.syncing && ze || `${I.places.length}${__xT("uA-HSC48Tbdo9zvx4w89WV3rlnMjlTC4")}${V?.pinIds.length ?? 0}${__xT("XeDDPmi0uKW")}` : _ === __xT("8S-AgmFIzL8N08") ? __xT("CGbqCjbGrHqsYaEsw__uD4UY8NMHNthAvtAdpJuKloQa-a8wHOtMkECsKH6f3CO5EGYdELvZp9l") : __xT("kRpZ_XNqkkYacGNTCB77RO6CV4ok10"));
        O.textContent = v;
    }
    function Ht(t) {
        typeof m == __xT("RDlM-oasRUK6sEp1svQZNr") && ne({
            genericAssets: d,
            cityAssets: oe,
            sanitizeSvg: m
        }), Q(!0), X = null, v.deactivate(), b = t, ee = J(__xT("7GBEGvp_mOETwDl8uID"), __xT("HUZX0-ql8lMwRHl-M2YG4MwPGq8YqvuhAxbQPSrD")), O = J(__xT("m1JZ-D5J"), __xT("HUZX0-ql8lMDRHV-zkYQ4b_P_-CFqqIh4sbuPSDD")), te = J(__xT("m1JZ-D5J"), __xT("mizinjiY-DxXqS70nj6QY6PxCUEWa3C56lcnmeXimu2lTTTO")), se = J(__xT("m1JZ-D5J"), __xT("PnSbtEgOxpazrcdqddemVzFM5Tttu3_WF-tYBUbktBRRKFQc2xnFxfUU"));
        let n = J(__xT("m1JZ-D5J"), __xT("mizinjiY-Dx7qS70jG6fY6Px8mFxawJ5RlcHmeIieu2eTpuO"));
        k = J(__xT("wS-4gmFIzw8i08"), __xT("bmXVk-4R9V0pWRGMUnayWu29ZHYlEFGcNLUyoZpEcal3UxO4KyDbwPxHyfOgxek0aqdDO_VpL6shmKUIxzdmdaSloCx8L8xYcQEiBWAt")), k.type = __xT("MJ0CjTO0gTKaWjFG"), k.value = U, k.placeholder = __xT("lJ7I1_OHZDXuvgDW8jJNNAfFwxW"), k.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), k.placeholder), ae = Y(__xT("x5qd1OHCBAyVHJICiy5gFz-iAN3nCJEN1A4BAlNXKPB4eKeoyrRCMleJb28CwymrArjzs7QLxFgivS4H99IZVDrjWMbeZ4IM2fq3hUuKT_XzGY"), __xT("yHRaY0"), () => {
            Pt(void 0), k.focus?.({ preventScroll: !0 });
        }), ae.hidden = !U, k.addEventListener(__xT("wS-4gmFIzw8i08"), () => {
            U = k.value, E = null, R.clear();
            let e = H?.scopeId;
            V?.scopeId === e ? Rt() : (Pe = void 0, Vt(), $());
        }), n.append(k, ae), N = J(__xT("m1JZ-D5J"), __xT("5JM3Vwa5uuKygWhdL1Y8ArzU7GbNxSudLY0nI-fHEQHt9_t7tlUnI57j0VsR4zlp"));
        let i = J(__xT("m1JZ-D5J"), __xT("azyQBoScuPKzMZNjc8hfU91Bz2zMXfk0MQV5MkZyK0T1NeYw-tqywWaofjZLeoNhhFGQkr"));
        if (te.append(N, i), ee.addEventListener(__xT("CQ-2gLGIoM8d08"), Ft), ee.addEventListener(__xT("pGBEGqB_eOErwZV8uID"), (e) => {
            e.key === __xT("XZ0KjTC0X3KSWjjG") && X?.open && (e.preventDefault?.(), e.stopPropagation?.(), Q(!1, !0));
        }), e.organizePlaces && s?.confirm) {
            let t = () => {
                for (let [e, t] of [[__xT("OtYePux3TLcTUYPnbldRm5sVt_8"), Re], [__xT("pllo-oIsR1KFsEp14uQvNr"), Le]])
                    if (t) {
                        let n = e === __xT("OtYePux3TLcTUYPnbldRm5sVt_8") ? __xT("GpcbEmdT") : __xT("ACdjdr");
                        t.textContent = Fe && Ie === e ? `${__xT("m1UmuY")}${n}` : n, t.disabled = !!(Fe && Ie !== e);
                    }
            }, n = (n) => async () => {
                if (Fe) {
                    Ie === n && Fe.abort();
                    return;
                }
                mt(), $();
                let i = T, a = w, o = n === __xT("OtYePux3TLcTUYPnbldRm5sVt_8") ? __xT("GpcbEmdT") : __xT("ACdjdr"), c = new AbortController();
                Fe = c, Ie = n, t();
                try {
                    let t = n === __xT("OtYePux3TLcTUYPnbldRm5sVt_8") ? __xT("FhLl9njIvEXEaIwJLSk310pEjcqncJTWqnSRiTIeGQz7nAFO9YeSIJc_45XqRm6L0UDaZTvaBzjEylFlh3TEqlAeLm6KvPYQld0qCPCcnh06U23vn3DDp1l5XLhpIT3trBOhUXvtsvdnw40jOgGxBgZGX8NOacMvI5uoC6X17uoktr") : __xT("zjqp5ENSFdSprKod5y4qxLlBlQo9lzXKOsYkjY45vSyeY0mTArI_D7N7CqYn6WjD674fLiKfOKLZ2C9kOM5Fn_gn7N2CH-ztLQEpHOIvuV90btZQqmguyY8DHAIwrGS8z4meT1IQpCb6JIz5iDMVqpCE5ePlrXRj1KeV7Y2X23fbB-q0EkyrYlXsRZDtE-nr_OwiDjjy29yvEqbsf9HwcYzM1M5igNHbU90_zeDZ8Xn4IaBVDYrrX2kHGG1thHnuuYoG-rzbop8UgR45");
                    if (!await s.confirm({
                        title: `${o}${__xT("kUmM5r")}`,
                        body: t,
                        confirmText: o,
                        cancelText: __xT("m1UmuY")
                    }) || c.signal.aborted)
                        return;
                    let r = await e.organizePlaces({
                        mode: n,
                        signal: c.signal,
                        ...n === __xT("pllo-oIsR1KFsEp14uQvNr") ? { unassignedPlaceIdsFor: _e } : {}
                    });
                    n === __xT("pllo-oIsR1KFsEp14uQvNr") && [__xT("ZQ-TgmrIJw8K08"), __xT("vK-cPVasjWQGYDrlIIpoqom2")].includes(r?.status) && x && w === a && !c.signal.aborted && e.getQianchuangSnapshot().chatId === i && ht(r), r?.status === __xT("7GBbGvB_LOEcwDs8jAD") && await s.info?.({
                        title: `${o}${__xT("kUmM5r")}`,
                        body: r.reason === __xT("QIaA20GKZ85k9SIxgw8-c321qLSiCmS4") ? __xT("RY7OB6pSxoHpzR4sia57veJzUWRnRposkhNvkCAre7LYUY") : r.reason === __xT("9b-XPr3sIWQCYDGlnIpoqJv2") ? __xT("H8BAYcLRKdOaaOYPOJtYbhjhUkbJYop_fhhMvlW9bWjh0MmqltW_GMKKyx0qXKoi") : __xT("mQLu_V8DZh-2YFRnJ7bd82vSgY7Ksmbkouxo4yvHa3cu_yJhw-OwQC71rCG")
                    });
                }
                catch (e) {
                    e?.name !== __xT("wtYIPuV3ptckU1SnYVdXmdFVT28") && await s.info?.({
                        title: `${o}${__xT("kmF-yY")}`,
                        body: r(e, { fallback: `${__xT("kUmM5r")}${o}${__xT("BTZfu924GyMnz-ja87XCCk7CgW8")}` })
                    });
                }
                finally {
                    Fe === c && (Fe = null, Ie = null), t();
                }
            };
            Re = Y(__xT("OKdy9rpkvduTS0Jc4vrOtT-A35JUmhGQGERq_brE5KelAbh8TW2FwgML4nGanNHqtTOqtDd49shUsS8_NYxMrXw-a2nOa4hxKere9FO4ziH-umCC9qnjEGcKi08"), __xT("GpcbEmdT"), n(__xT("OtYePux3TLcTUYPnbldRm5sVt_8"))), Re.setAttribute(__xT("W_SptFmO-p-2rXsqdWeKVzdMfettu3KWkqt-BwLkr-RRKESc2xnPxfXU"), ""), Re.setAttribute(__xT("DP-agmWIbL8e08"), __xT("SxVywkrUUDrBoHJP4rm7fQgnoLXXAG2AUrBO-FNAa3cVAcT7wamiQrmYeVd")), Le = Y(__xT("9YUTQlxxqkq6VLKgqMSs1yoAVmux46biLfZEsV-PlLfOV4QwOzBGb_GLFyROWi3-fgtyyPTgorYOAVVe_I5KmOZYAAom-iyjaVSEbIaOKRJfi2-SO9m7R0"), __xT("ACdjdr"), n(__xT("pllo-oIsR1KFsEp14uQvNr"))), Le.setAttribute(__xT("Jhsho7Co5va0JBckUJYrj5olLlPJPF9si0TJxdkNXlqCSzcgW0V"), ""), Le.setAttribute(__xT("DP-agmWIbL8e08"), __xT("wv5zN-nlzhV41v7Wm7y1keTKh1MjRQwkNa_RhJ4UE8xbrsgszu1-UlEM5hV")), i.append(Re, Le), t();
        }
        if (s?.custom && e.createPlace) {
            let e = Y(__xT("bmXVkaJRvD0rWRoMw2abWnk9lHYnEE8cNwU2oC_EFvhKUxS4i3D1ws9H1POPxKi0gcdGOvDph1PfmeIIgHdBdaflVzxuLDYYkfEeB4At"), __xT("_CIDLr"), () => Et());
            e.setAttribute(__xT("WhQJ_H1sIsazwqYcP483fVdlUGqKX7QnG8iwTH2KreNivY"), ""), i.append(e);
        }
        j = J(__xT("m1JZ-D5J"), __xT("cYJfdAr3dh-QE_Gqxi81xWJoumm1z4uNrJIFer")), de = J(__xT("m1JZ-D5J"), __xT("mizinjiY-DxXqS70nj6QY6PxCUEWa355rVcLmeAiHv2nTT6O")), fe = J(__xT("m1JZ-D5J"), __xT("S8pEBcEY26SXhRaFd4STtjZk7dBtOBwhb2FptJTjLvd")), me = J(__xT("m1JZ-D5J"), __xT("PZQR_0IsOs-2wvDcP58wfVFl3xqKXrCn_0iqTHiKreNHvY")), M = J(__xT("ZQ-AgLxIbL8B08"), __xT("nKna7I90n9bEA1pKhcvltXe77Ilza6cZGRRZT6zhVhwyQRS82a2AG8")), ye = J(__xT("m1JZ-D5J"), __xT("YZsZor4oNv-NJu_kUZYRj5llKVPJPFWs88Txx5-Nxoq3SzKgPrV")), Me = null, Ne = null, Xe = null, be = J(__xT("7GBEGvp_mOETwDl8uID"), __xT("3kzcHk--VppXSLUT3rBC_51OdpQBEg1TddcLKAEN7qifvotGeS7rwX35kHl8Y8")), P = J(__xT("VsBEGqk_K5ETwDd85ND"), __xT("PnSbtEgOxpazrcdqddemVzFM5TttuibWkqtpBwqkTBRPKECcAjn1xfgU")), Se = J(__xT("7GB4Gvq_l5EawZY8ngD"), __xT("f4orajRvpbBLghCYgKs0p1QLStVR3JBWlTlnpl8Z4it0hTj_xefa8Xwjm-zpd7NmDVVGxYI4Lf4_HY")), Ce = J(__xT("m1JZ-D5J"), __xT("nKna7I90n9bEA1pKhcvltXe77Ilza6tZQhRiTtHhrZw2QRQ8Pu2pG8")), Se.addEventListener(__xT("CQ-2gLGIoM8d08"), () => {
            Oe = !P.open;
        }), P.addEventListener(__xT("1h0_jTH0cyK7WjjG"), () => {
            Oe = P.open;
        }), P.append(Se, Ce), ye.append(be, P), ce = J(__xT("m1JZ-D5J"), __xT("nKna7I90n9bEA1pKhcvltXe77Ilza6KZqhRZTp7h7ZwPQRQ8sX2aG8"));
        let a = J(__xT("m1JZ-D5J"), __xT("3kzcHk--VppXSLUT3rBC_51OdpQBEgmTdWcKKa4N7qiHvYLGKf7xwXa5cClHY8"));
        a.append(j), ce.append(a, M), A = J(__xT("7GBEGvp_mOETwDl8uID"), __xT("QEqjR6IBjZmGrNwuxPpEB6yzHAOgStX38isKpEt_u4Py5y6eOhYOSz4YIyNPS0kPpRl")), A.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), __xT("HH7XugMMYfzYtt4r_QCm0_tj")), A.hidden = !0, Ye = J(__xT("m1JZ-D5J"), __xT("nKna7I90n9bEA1pKhcvltXe77IlzatcZQZR0TtHhRRU1QV48Av24G8")), ee.append(O, n, A, te, Ye, ce, se, ye), b.replaceChildren(ee), D = null, $();
    }
    async function Ut() {
        if (x)
            return $(), { status: I.status };
        x = !0, y(ee, __xT("rDlt-oIsp1KRsFw1aXQ5Nr")), v.activate();
        let t = ++w;
        S = e.subscribe(() => {
            x && $();
        }), C = ie(() => {
            x && (D = null, K = null, nt = null, Xe = null, Me = null, $());
        }), Ee = !0, De = null, $();
        try {
            let r = n?.();
            if (r?.status === __xT("8S-JgmYIbM8C08"))
                throw r.error;
            if ([__xT("s3Zokiui_Uo"), __xT("qi-tPVysIWQGYZ8l5Apcqou2")].includes(r?.status) && i) {
                let e = await i();
                if (!x || t !== w)
                    return { status: __xT("ZQ-MgLxIbL8e08") };
                if (e?.status !== __xT("Zf-6gLxIJL8N08"))
                    return e;
            }
            if (!x || t !== w)
                return { status: __xT("ZQ-MgLxIbL8e08") };
            if (!I.chatId && !n)
                return { status: __xT("8S-AgmFIzL8N08") };
            let a = await e.prepareCurrent({ preferCached: !0 });
            return !x || t !== w ? { status: __xT("ZQ-MgLxIbL8e08") } : ($(), a);
        }
        catch (e) {
            return x && t === w && (De = r(e, { fallback: __xT("CKIyGPR5SmVTxWEI8fTP1gHToIGCrT8uHJz-BnxV") })), { status: __xT("8S-JgmYIbM8C08") };
        }
        finally {
            x && t === w && (Ee = !1, $());
        }
    }
    function Wt() {
        mt(), Q(!0), Qe && ($e = Number(Qe.scrollLeft) || 0), Qe = null, v.deactivate(), x = !1, w++, S?.(), S = null, C?.(), C = null;
    }
    return Object.freeze({
        mount: Ht,
        activate: Ut,
        deactivate: Wt,
        locate: It
    });
}
export { qe as createQianchuangView };
