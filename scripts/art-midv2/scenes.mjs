// 장면 15장. docs/mid-v2/설계도.md 의 '그림' 절 순서
import { P, N, S1, R, O, G, at, C, grad, lines, poly, shadow, bg, tube, bend, thumb, wrap, person, shoeSide, win, room, beam, board, desk, bgDesk, paper, bottle, umbrella, pcase, phone, laptop, cup, book, SKIN, SK2, NAVY, NAVY2, WH, WH2, GREY, GREY2 } from "./kit.mjs";
export const S = {};
const PIN = (x, y, c = "#ef8a72") => O(x, y, 5, 5, c, 0);
/** 게시판과 빈 종이 */
const notice = (x, y, w, h) => bg(() => R(x, y, w, h, "#e6bf92", 5, 5) + R(x + 12, y + 12, w - 24, h - 24, "#f8e7c9", 3, 0) + [[.1, .14, -3, "#fff"], [.4, .1, 2, "#ffeeb0"], [.7, .15, -2, "#d5eaf5"], [.12, .56, 3, "#fbd3c0"], [.42, .54, -2, "#fff"], [.71, .56, 2, "#d9efdf"]].map(([a, b, r, f]) => at(x + w * a, y + h * b, r, R(0, 0, w * .2, h * .32, f, 2, 2) + lines(w * .03, h * .09, w * .14, 3, h * .07, "#d8cfc0", 4) + PIN(w * .1, 5))).join(""));
const plant = (x, y, s = 1) => G(`translate(${x} ${y}) scale(${s})`, C("M0 -40C-50 -60 -60 -110 -40 -140C-10 -120 0 -90 0 -40Z", "#a9d3a2", "") + C("M0 -40C50 -60 66 -100 50 -134C16 -120 4 -90 0 -40Z", "#bfe0b1", "") + C("M0 -40C-14 -90 -10 -140 6 -166C24 -130 18 -80 0 -40Z", "#97c795", "") + C("M-34 -44H34L26 0H-26Z", "#f2b79b", N("M-40 -44h80v12h-80Z", "#fff", .4)));
const chairBack = (x, y, w, h = 90) => R(x + 10, y + h - 20, 11, 200, "#a9b1b8", 3) + R(x + w - 21, y + h - 20, 11, 200, "#a9b1b8", 3) + C(`M${x} ${y + 14}Q${x} ${y} ${x + 16} ${y}H${x + w - 16}Q${x + w} ${y} ${x + w} ${y + 14}V${y + h}Q${x + w / 2} ${y + h + 12} ${x} ${y + h}Z`, "#e8b67e", S1(`M${x + 20} ${y + 26}H${x + w - 40}M${x + 34} ${y + 54}H${x + w - 20}`, "#d79f64", 3));
const drops = (a, c = "#a5dcf2") => a.map(([x, y, r, s = 1]) => G(`translate(${x} ${y}) rotate(${r}) scale(${s})`, C("M0 -16C10 -2 12 4 12 9A12 12 0 0 1 -12 9C-12 4 -10 -2 0 -16Z", c, O(-4, 8, 3, 5, "#fff", 0), 3))).join("");
const tee = (x, y, a, c, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, C("M-30 -60Q0 -40 30 -60L82 -34L66 12L44 4V80Q0 90 -44 80V4L-66 12L-82 -34Z", c, N("M20 -70L50 -60V90H24Q34 10 20 -70Z", "#7a5a3c", .1) + S1("M-32 -58Q0 -34 32 -58", "#fff", 6, .8)));

/* 1. 교실에서 노트북을 보며 활짝 웃는 서윤. 접어 둔 안내 종이는 보지 않는다 */
S["seoyun-first"] = () => {
  const p = person({ x: 432, y: 402, s: 1.4, who: "seoyun", t: .75, v: .35, tilt: 4, mouth: "big", brow: 3, arms: [{ to: [524, 688], ha: 12 }, { to: [622, 656], ha: 16 }] });
  return room() + win(560, 96, 520, 270, { n: 3 }) + notice(60, 110, 250, 200) + bgDesk(40, 480, 200) + bgDesk(620, 470, 210) + bgDesk(930, 480, 220) + beam("M640 370L1060 370L820 800H260Z", .3)
    + chairBack(298, 560, 270, 90) + p.hairBack + p.torso + p.head
    + desk(70, 610, 1060, 124) + shadow(240, 716, 60, 9) + at(222, 688, -8, C(poly([[-72, -20], [56, -28], [76, 14], [-60, 24]]), "#f9c3a4", N("M-80 0L80 -8V30H-80Z", "#fff", .25)) + P("M-66 2L66 -8", "none", 2.6) + S1("M-48 -10L40 -16", "#e9a07e", 4))
    + laptop(716, 728, 1.24, lines(34, 44, 140, 6, 19, "#c3cedb", 7) + R(34, 24, 74, 9, "#9fb3c8", 4, 0)) + shadow(1050, 712, 36, 7) + cup(1046, 710, "#f4fbfd", 1.05) + p.arm(0) + p.arm(1);
};

/* 2. 체험학습 날 버스 앞. 안내 종이를 보고 어리둥절한 학생들 */
S["bus-notice"] = () => {
  const [g, sky] = grad("#c5e7f6", "#f1f9f6");
  const w = (x, a = 118) => R(x, 168, a, 128, "#d9f0f7", 14) + N(`M${x + 14} 170h38l-44 122v-108q0 -10 6 -14Z`, "#fff", .6);
  const wheel = (x) => O(x, 640, 58, 58, "#6a6e7a") + O(x, 640, 30, 30, "#dfe5ea") + O(x, 640, 9, 9, "#a9b1b8");
  const y = 322, s = .78, f = (o) => person({ y, s, ...o });
  const A = f({ x: 150, who: "short", t: .8, lower: "pants", bagpack: "#a9d6c3", mouth: "wavy", worry: 3, arms: [{ to: [112, 500], hand: "rest", ha: 80 }, { to: [212, 236], hand: "rest", ha: -122 }] });
  const B = f({ x: 366, who: "pony", t: .9, lower: "skirt", bagpack: "#f9c3a4", mouth: "talk", arms: [{ to: [320, 500], ha: 84 }, { to: [488, 410], hand: "point", ha: 4 }] });
  const D = f({ x: 596, who: "seoyun", t: 0, v: .8, lower: "skirt", bagpack: "#ffdf8a", mouth: "wavy", worry: 3, arms: [{ to: [538, 452], hand: "flat", ha: -20, k: .9 }, { to: [654, 452], hand: "flat", ha: 200, f: -1, k: .9 }] });
  const E = f({ x: 822, who: "dohyun", t: -.85, lower: "pants", bagpack: "#a8cfe6", mouth: "o", brow: 5, arms: [{ to: [702, 408], hand: "open", ha: -160, f: -1 }, { to: [866, 500], ha: 96, f: -1 }] });
  const F = f({ x: 1050, who: "glass", t: -.6, lower: "pants", bagpack: "#d9c3e6", mouth: "flat", worry: 3, arms: [{ to: [1012, 420], hand: "fist", ha: -70, k: .8 }, { to: [1104, 498], ha: 92, f: -1 }] });
  return g + R(0, 0, 1200, 800, sky, 0, 0) + bg(() => O(150, 80, 90, 24, "#fff", 0) + O(220, 64, 60, 24, "#fff", 0) + O(60, 400, 130, 120, "#bfe0b1") + O(1180, 380, 120, 140, "#b3d9a9"))
    + R(0, 590, 1200, 60, "#c9cdd1", 0, 0) + R(0, 646, 1200, 160, "#f3e2c3", 0, 0) + R(-5, 640, 1210, 15, "#e2cda6", 0, 3) + S1("M200 656L150 800M480 656L450 800M760 656L770 800M1030 656L1080 800M0 716H1200", "#e2cda6", 3)
    + C("M60 170Q62 92 136 88H1090Q1140 92 1142 150V600Q1142 622 1118 622H84Q60 622 60 598Z", "#ffe29a", N("M40 430H1160V640H40Z", "#9fd3bf") + N("M40 418H1160V434H40Z", "#fff") + N("M40 580H1160V640H40Z", "#7a5a3c", .14) + N("M60 90H1160V112H60Z", "#fff", .5))
    + w(92) + w(228) + w(364) + w(500) + w(636) + w(772) + R(920, 156, 106, 440, "#bcd7df", 10) + P("M973 156V596", "none", 3) + N("M932 170h28l-28 90ZM982 170h28l-28 90Z", "#fff", .7) + R(1046, 168, 84, 150, "#d9f0f7", 14) + O(1118, 540, 13, 16, "#fff7cf") + O(86, 540, 13, 16, "#f4a28c") + wheel(262) + wheel(830)
    + [150, 366, 596, 822, 1050].map((x) => shadow(x, 764, 74, 12)).join("")
    + A.all() + B.all() + E.pack + E.legs + E.torso + E.head + E.arm(1) + F.all() + D.pack + D.legs + D.torso + D.head + D.arm(0) + D.arm(1) + paper(596, 448, 0, 116, 146, { n: 6, title: 1 }) + thumb(536, 454, -8, .8) + thumb(656, 454, 188, .8) + B.arm(1) + E.arm(0)
    + G("translate(866 520)", P("M-12 4Q0 -34 12 4", "none", 4) + C("M-34 2H34L28 54H-28Z", "#f7bfa4", N("M-40 2h80v12h-80Z", "#fff", .4)));
};

/* 3. 비 오는 날 분실물 선반 앞. 우산은 바로 옆에 있는데 모두 휴대폰만 누른다 */
S["lost-umbrella"] = () => {
  const y = 330, s = .8, f = (x, who, o = {}) => { const h = [x + 74, y + 104]; const p = person({ x, y, s, who, t: 1, v: .9, eyes: "low", lower: who === "pony" || who === "seoyun" ? "skirt" : "pants", mouth: "flat", brow: 4, ...o, arms: [{ to: [x + 34, y + 134], hand: "point", ha: -40, k: .82, hs: 1 }, { to: [x + 74, y + 128], hand: "flat", ha: -50, k: .84, f: -1 }] }); return shadow(x, y + 458, 70, 11) + p.legs + p.hairBack + p.torso + p.head + p.arm(1) + phone(x + 86, y + 96, 14, .86) + thumb(x + 72, y + 116, -30, .75) + p.arm(0); };
  const sh = (yy) => R(836, yy, 316, 15, "#dfae70", 3);
  return room({ fl: 650, wa: 440 }) + win(90, 90, 330, 270, { rain: 1, curtain: 0 }) + win(500, 90, 270, 270, { rain: 1, curtain: 0 })
    + shadow(995, 742, 180, 14) + R(826, 130, 336, 606, "#f7e2bd", 8, 5) + R(842, 146, 304, 580, "#efd2a3", 4, 0) + N("M842 146h304v18h-304Z", "#7a5a3c", .14)
    + bottle(890, 262, "#a8d8ea", 1) + bottle(938, 262, "#f7bfa4", 1) + bottle(986, 262, "#bfe3c4", 1) + pcase(1080, 247, 0, "#d9c3e6", 106) + sh(262)
    + C("M866 396Q866 366 890 366H962Q984 366 984 396Q984 412 962 412H890Q866 412 866 396Z", "#8fb4d9", S1("M880 384H972M880 398H972", "#fff", 4, .8)) + C("M874 364Q874 338 894 338H956Q976 338 976 364Z", "#f3f6fb", S1("M886 352H964", "#cdd6e4", 4)) + pcase(1074, 398, 0, "#f9c3a4", 110) + pcase(1068, 354, -4, "#a9d6c3", 96) + sh(412)
    + umbrella(894, 526, 176, "#8fb4d9", .98) + umbrella(1098, 530, 185, "#a9d6c3", .98) + umbrella(994, 506, 180, "#ffd34d", 1.17) + R(842, 640, 304, 74, "#e6bf92", 5) + S1("M860 662H1128M860 688H1128", "#d3a26b", 4)
    + S1("M952 456l-18 -14M944 492h-22M1038 456l18 -14M1046 492h22", "#e8912a", 6)
    + f(120, "pony", { mouth: "wavy" }) + f(312, "short", { hs: 1.04 }) + f(504, "glass", { mouth: "sad" }) + f(696, "seoyun", { mouth: "wavy", worry: 3 });
};

/* 4. 끝없이 긴 대본을 든 도현 */
S["long-clip"] = () => {
  const p = person({ x: 372, y: 318, s: 1.18, who: "dohyun", t: .25, v: .6, eyes: "wide", look: 1, mouth: "o", brow: 8, lower: "pants", arms: [{ to: [276, 506], hand: "flat", ha: 0 }, { to: [472, 506], hand: "flat", ha: 180, f: -1 }] });
  const q = (a, b, c, d, n = 14) => Array.from({ length: n }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]); });
  const path = [...q([374, 424], [374, 510], [360, 560], [420, 640]), ...q([420, 640], [480, 712], [560, 730], [640, 700]), ...q([640, 700], [710, 670], [750, 670], [810, 705]), ...q([810, 705], [870, 740], [930, 730], [990, 700]), ...q([990, 700], [1060, 665], [1130, 690], [1260, 730])];
  const strip = path.map((c, i) => { if (i % 3 !== 1 || i < 2) return ""; const a = path[i - 1], b = path[i + 1] ?? c, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], w = 48 - (i > 14 ? 8 : 0), e = [.9, .5, .75, .2][i % 4]; return S1(`M${c[0] + n[0] * w} ${c[1] + n[1] * w}L${c[0] - n[0] * w * e} ${c[1] - n[1] * w * e}`, "#cfc8bd", 7); }).join("");
  const flags = ["#f7bfa4", "#ffe08a", "#a9d6c3", "#a8d8ea", "#d9c3e6"];
  return room({ fl: 610, wa: 420 }) + board(560, 120, 560, 250) + bg(() => S1("M" + Array.from({ length: 61 }, (_, i) => `${i * 20} ${64 + 22 * Math.sin(i * 20 / 200 * 1.57 + .3)}`).join("L"), "#b7967a", 3) + Array.from({ length: 14 }, (_, i) => { const x = 40 + i * 84, y = 60 + 22 * Math.sin(x / 200 * 1.57 + .3) + 4; return at(x, y, 0, P("M-24 0H24L0 48Z", flags[i % 5])); }).join("")) + win(60, 130, 210, 230, { curtain: 0 })
    + shadow(960, 640, 90, 10) + S1("M956 470L900 636M956 470L1016 636M956 470V628", "#6b4a35", 13) + S1("M956 470L900 636M956 470L1016 636M956 470V628", "#8c94a3", 7) + R(884, 366, 142, 96, "#5d6679", 12) + C("M884 388L836 372V456L884 440Z", "#79839a", "") + O(836, 414, 10, 42, "#bfe6f5") + R(912, 340, 78, 26, "#79839a", 6) + O(1000, 392, 7, 7, "#ef8a72", 0) + R(906, 392, 66, 44, "#bfe6f5", 5)
    + shadow(560, 770, 420, 16, .12) + p.legs + p.torso + p.head + p.arm(0) + p.arm(1)
    + tube(path, 178, 100, "#fffdf5", "#ece2cf", { cap: false, side: 1 }) + strip + thumb(280, 508, 0, 1.15) + thumb(468, 508, 180, 1.15)
    + drops([[480, 150, 24, 1]]);
};

/* 5. 떡볶이가 매워 물을 찾는 도현 */
S["spicy-bowl"] = () => {
  const p = person({ x: 560, y: 392, s: 1.42, who: "dohyun", t: .2, tilt: 3, eyes: "squint", mouth: "hot", hot: 1, brow: -2, worry: 4, arms: [{ to: [392, 372], hand: "open", ha: -58, f: 1, hs: 1.1 }, { to: [826, 634], hand: "none", ha: 0 }] });
  const menu = (x, w, c) => bg(() => R(x, 70, w, 170, c, 8) + R(x + w * .28, 92, w * .44, 13, "#b9a48c", 6, 0) + lines(x + 24, 126, w * .46, 4, 25, "#d3c4ad", 8) + [0, 1, 2, 3].map((k) => R(x + w - 60, 126 + k * 25, 36, 8, "#e5aa8f", 4, 0)).join(""));
  const cake = (x, y, a, c = "#fbe3d0") => at(x, y, a, C("M-36 -10H34Q44 0 34 10H-36Q-46 0 -36 -10Z", "#e9573f", S1("M-30 -4H26", "#ff9a7f", 5, .9)));
  return room({ fl: 620, wa: 400, wall: ["#fff1dc", "#fde3c8"], low: "#f7cdb5", floor: "#efd3ad" }) + menu(70, 250, "#fffaf0") + menu(400, 250, "#fff6d8") + win(790, 90, 300, 230, { curtain: 0 })
    + bg(() => R(-10, 10, 1220, 22, "#d9b48a", 0) + Array.from({ length: 16 }, (_, i) => P(`M${i * 78 - 20} 0h78v34q-39 28 -78 0Z`, i % 2 ? "#fff" : "#f3a08a")).join("") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => S1(`M${i * 130} 408V612`, "#eab99f", 2.4)).join("") + S1("M0 474H1200M0 542H1200", "#eab99f", 2.4))
    + bg(() => R(880, 470, 330, 160, "#e6bf92", 4) + R(860, 452, 350, 20, "#f0d2a5", 4) + P("M930 400H1090L1078 452H942Z", "#aeb7bf") + O(1010, 400, 82, 14, "#e9705a") + S1("M970 376q-14 -20 0 -38t0 -36M1016 370q-14 -20 0 -38t0 -36M1060 376q-14 -20 0 -38", "#fff", 7, .9))
    + p.torso + p.head + p.arm(0)
    + C("M40 640H1160L1230 810H-30Z", "#f0c48a", N("M40 640H520L330 810H-30Z", "#fff", .2) + S1("M120 676H430M700 780H1100M860 668H1080", "#e0ae70", 3)) + S1("M40 640H1160", "#6b4a35", 3.4)
    + shadow(560, 752, 180, 16) + C("M398 672Q410 768 500 768H620Q710 768 722 672Z", "#fffaf0", N("M650 660H740V780H600Q660 750 650 660Z", "#e4d6c2") + S1("M418 706Q560 736 702 706", "#f3a08a", 7)) + O(560, 672, 162, 34, "#fffaf0") + O(560, 672, 144, 27, "#d9432f") + cake(470, 668, 14) + cake(540, 658, -16) + cake(612, 672, 10) + cake(556, 684, -4) + cake(652, 662, -24) + C("M484 684L520 676L528 692L496 698Z", "#f5dfa9", "", 2.6) + C("M590 654L622 650L618 664Z", "#f5dfa9", "", 2.6) + [[510, 660], [580, 670], [636, 684], [450, 680]].map(([a, b]) => O(a, b, 4, 3, "#8cc48a", 0)).join("")
    + shadow(236, 762, 110, 9) + cup(190, 756, "#eef8fb", 1.15, 0) + G("translate(262 744) rotate(-84)", cup(0, 0, "#eef8fb", 1.1, 0)) + drops([[356, 744, 90, .7]])
    + shadow(852, 716, 50, 8) + cup(852, 712, "#eef8fb", 1.35) + p.arm(1) + wrap(824, 662, 0, 1.38)
    + shadow(1010, 740, 70, 10) + C("M954 600L944 716Q946 740 970 740H1052Q1076 740 1076 716L1066 600Z", "#eaf6fa", N("M930 640H1090V760H930Z", "#a8dcf0", .85) + S1("M968 620L962 706", "#fff", 8, .8)) + O(1010, 600, 56, 11, "#f7fcfd") + P("M1068 620C1120 616 1122 700 1074 700", "none", 11) + `<path d="M1068 620C1120 616 1122 700 1074 700" fill="none" stroke="#eaf6fa" stroke-width="5"/>`
    + drops([[432, 222, -20, 1.1], [706, 240, 16, 1.1], [722, 300, 20, .8]]) + S1("M340 296q-16 -12 -14 -32M356 262q-10 -12 -6 -28", "#8f6b4f", 4.5);
};

/* 6. 과학관 식탁에 모였는데 도시락이 없는 모둠 여섯 명 */
S["lunch-group"] = () => {
  const y = 390, s = .84, f = (o) => person({ y, s, ...o });
  const a = f({ x: 315, who: "pony", t: .5, mouth: "sad", worry: 4, arms: [{ to: [282, 560], k: .85, ha: 40 }, { to: [352, 560], k: .85, ha: 140, f: -1 }] });
  const b = f({ x: 505, who: "dohyun", t: .1, mouth: "wavy", brow: 4, worry: 4, eyes: "open", arms: [{ to: [434, 268], hand: "rest", ha: -62 }, { to: [560, 556], hand: "flat", ha: 170, f: -1, k: .85 }] });
  const c = f({ x: 695, who: "seoyun", t: -.3, mouth: "wavy", worry: 4, arms: [{ to: [690, 506], hand: "rest", ha: 8, k: .84 }, { to: [722, 566], ha: 150, f: -1, k: .85 }] });
  const d = f({ x: 890, who: "glass", t: -.2, v: 1, eyes: "low", mouth: "flat", worry: 4, arms: [{ to: [842, 524], hand: "flat", ha: 20, k: .8 }, { to: [938, 524], hand: "flat", ha: 160, f: -1, k: .8 }] });
  const e = f({ x: 122, who: "crop", t: .95, mouth: "sad", worry: 4, arms: [{ to: [110, 566], ha: 20, k: .85 }, { to: [172, 566], ha: 150, f: -1, k: .85 }] });
  const g = f({ x: 1080, who: "long", t: -.95, mouth: "o", brow: 3, arms: [{ to: [1030, 566], ha: 30, k: .85 }, { to: [1092, 566], ha: 150, f: -1, k: .85 }] });
  const planet = (x, l, r, c1, ring) => bg(() => S1(`M${x} 0V${l - r}`, "#b7967a", 3) + O(x, l, r, r, c1) + N(`M${x} ${l - r}A${r} ${r} 0 0 1 ${x} ${l + r}A${r * 1.4} ${r * 1.4} 0 0 0 ${x} ${l - r}Z`, "#7a5a3c", .12) + (ring ? `<path d="M${x - r * .9} ${l + 6}C${x - r * 2.2} ${l + 26} ${x + r * 2} ${l + 10} ${x + r * .92} ${l - 14}" fill="none" stroke="#b7967a" stroke-width="10" stroke-linecap="round"/><path d="M${x - r * .9} ${l + 6}C${x - r * 2.2} ${l + 26} ${x + r * 2} ${l + 10} ${x + r * .92} ${l - 14}" fill="none" stroke="#ffe9b0" stroke-width="6" stroke-linecap="round"/>` : S1(`M${x - r * .7} ${l - r * .2}q${r * .5} ${r * .2} ${r} 0`, "#fff", 5, .6)));
  return room({ fl: 610, wa: 470, wall: ["#e9f3f8", "#fdf3df"], low: "#d5e3ea", floor: "#ecdcc0" })
    + G("translate(6 -128)", bg(() => R(40, 150, 220, 300, "#d6eaf3", 10) + P("M150 180C190 220 196 300 184 372H116C104 300 110 220 150 180Z", "#fff") + N("M150 180C190 220 196 300 184 372H158C170 300 170 230 150 180Z", "#dfe6ee") + O(150, 266, 19, 19, "#a8d8ea") + P("M116 326L88 386L120 372ZM184 326L212 386L180 372Z", "#f3a08a") + P("M134 374h32l-6 22h-20Z", "#c7ced4") + N("M136 398h28l-14 36Z", "#ffd97a") + ""))
    + G("translate(16 -146)", bg(() => R(930, 170, 220, 280, "#fdf6e6", 8) + O(1040, 280, 74, 74, "#cfe5f5") + P("M984 262q30 -30 50 -8t-14 40q-30 6 -36 -32ZM1060 280q30 -8 46 10q-10 40 -36 36q-16 -20 -10 -46Z", "#bfe0b1", 2.4) + lines(966, 376, 150, 3, 20, "#d8cfc0", 7)))
    + planet(350, 110, 40, "#f9c3a4") + planet(520, 66, 26, "#a8d8ea") + planet(700, 104, 44, "#ffe08a", 1) + planet(868, 70, 28, "#bfe3c4")
    + [[122, 0], [315, 1], [505, 0], [695, 1], [890, 0], [1080, 1]].map(([x, k]) => sitFront(x, y, s, k ? "skirt" : "pants")).join("")
    + [e, a, b, c, d, g].map((p) => p.hairBack + p.torso + p.head).join("") + b.arm(0) + c.arm(0)
    + shadow(600, 776, 460, 16) + R(206, 650, 22, 136, "#c99a68", 3) + R(974, 650, 22, 136, "#c99a68", 3) + C("M60 560H1140L1190 650H10Z", "#f2cd97", N("M60 560H430L340 650H10Z", "#fff", .22) + S1("M260 584H560M620 622H960", "#e0b27a", 3)) + R(6, 650, 1188, 20, "#dfae70", 4)
    + a.arm(0) + a.arm(1) + c.arm(1) + b.arm(1) + paper(600, 594, 0, 120, 58, { n: 3 }) + thumb(560, 578, 150, .8)
    + shadow(890, 618, 56, 7) + d.arm(0) + d.arm(1) + C("M848 524Q890 540 934 524L944 612Q890 624 838 612Z", "#a9d6c3", N("M830 580H950V630H830Z", "#7a5a3c", .14)) + O(891, 525, 43, 9, "#7f9f92") + thumb(842, 536, 20, .85) + thumb(940, 536, 160, .85)
    + shadow(800, 640, 22, 5) + bottle(800, 636, "#bfe3f3", .9)
    + e.arm(0) + e.arm(1) + g.arm(0) + g.arm(1);
};

/** 옆으로 앉은 다리와 의자. d: 바라보는 쪽 */
const sitSide = (x, y, s, d, kind) => {
  const hip = [x + d * 4, y + 236 * s], far = tube(bend([hip[0], hip[1] + 6], [x + d * 176 * s, y + 246 * s], [x + d * 186 * s, y + 424 * s], .25), (kind === "skirt" ? 56 : 64) * s, (kind === "skirt" ? 28 : 44) * s, kind === "skirt" ? SKIN : GREY2, null);
  const near = tube(bend(hip, [x + d * 158 * s, y + 252 * s], [x + d * 154 * s, y + 440 * s], .25), (kind === "skirt" ? 58 : 70) * s, (kind === "skirt" ? 30 : 48) * s, kind === "skirt" ? SKIN : GREY, kind === "skirt" ? SK2 : GREY2, { side: d > 0 ? 1 : -1 });
  const sock = (a, b) => tube([[a, b - 78 * s], [a, b - 40 * s], [a, b]], 33 * s, 29 * s, "#56648a", null, { cap: false });
  return (kind === "skirt" ? far + sock(x + d * 186 * s, y + 424 * s) : far) + shoeSide(x + d * 186 * s, y + 432 * s, d) + near + (kind === "skirt" ? sock(x + d * 154 * s, y + 440 * s) : "") + shoeSide(x + d * 154 * s, y + 448 * s, d)
    + (kind === "skirt" ? C(`M${x - d * 58 * s} ${y + 222 * s}H${x + d * 56 * s}C${x + d * 90 * s} ${y + 206 * s} ${x + d * 130 * s} ${y + 210 * s} ${x + d * 142 * s} ${y + 224 * s}L${x + d * 134 * s} ${y + 296 * s}Q${x + d * 30 * s} ${y + 306 * s} ${x - d * 62 * s} ${y + 286 * s}Z`, GREY, S1(`M${x + d * 10 * s} ${y + 232 * s}L${x + d * 60 * s} ${y + 296 * s}M${x + d * 50 * s} ${y + 222 * s}L${x + d * 100 * s} ${y + 294 * s}M${x - d * 26 * s} ${y + 232 * s}L${x - d * 6 * s} ${y + 294 * s}`, GREY2, 3)) : "");
};
const chairSide = (x, y, d) => R(d > 0 ? x - 66 : x + 54, y, 12, 178, "#a9b1b8", 3) + R(d > 0 ? x + 88 : x - 100, y, 12, 178, "#a9b1b8", 3) + S1(`M${x - d * 60} ${y + 120}H${x + d * 94}`, "#6b4a35", 12) + S1(`M${x - d * 60} ${y + 120}H${x + d * 94}`, "#a9b1b8", 6) + R(d > 0 ? x - 76 : x + 64, y - 176, 12, 190, "#a9b1b8", 3) + R(d > 0 ? x - 86 : x + 66, y - 190, 20, 96, "#e8b67e", 8) + R(d > 0 ? x - 82 : x - 112, y - 4, 194, 17, "#e8b67e", 7);
const shapes = (k = 0) => R(-46, 2, 48, 44, "#a8d8ea", 2, 3) + P("M-50 2L-22 -36L6 2Z", "#f7bfa4", 3) + O(34 + k, -22 + k, 15, 15, "#ffe08a", 3);

/* 7. 등지고 앉아 한 사람은 말하고 한 사람은 그린다 */
S["back-to-back"] = () => {
  const s = .98, y = 322, gx = 446, bx = 754;
  const a = person({ x: gx, y, s, who: "pony", t: -.95, mouth: "talk", brow: 3, tw: -.9, arms: [{ to: [292, 346], hand: "open", ha: -118, f: -1 }, { to: [342, 512], hand: "flat", ha: 196, f: -1 }] });
  const b = person({ x: bx, y, s, who: "glass", t: .95, v: 1.1, eyes: "low", mouth: "flat", tw: .9, arms: [{ to: [806, 466], hand: "pen", ha: 6 }, { to: [962, 494], hand: "flat", ha: 150, f: -1 }] });
  return room({ fl: 610, wa: 420 }) + win(90, 90, 380, 260, { n: 2 }) + win(730, 90, 380, 260, { n: 2 }) + bgDesk(20, 470, 190) + bgDesk(500, 462, 200) + bgDesk(990, 470, 190) + beam("M740 350H1090L900 800H420Z", .28)
    + shadow(gx - 60, 772, 210, 14) + shadow(bx + 60, 772, 210, 14) + chairSide(gx, 588, -1) + chairSide(bx, 588, 1)
    + sitSide(gx, y, s, -1, "skirt") + a.torso + a.head + sitSide(bx, y, s, 1, "pants") + b.torso + b.head
    + a.arm(1) + at(290, 500, -8, R(-66, -58, 132, 112, "#fffdf7", 5) + shapes()) + thumb(352, 512, 184, .95) + a.arm(0)
    + b.arm(1) + at(888, 524, -8, R(-86, -14, 172, 14, "#c99a68", 3) + C(poly([[-80, -14], [78, -14], [104, -74], [-46, -74]]), "#fffdf7", "") + G("translate(26 -42) scale(.62 .42)", shapes(16))) + thumb(972, 496, 196, .9) + b.arm(0)
    + S1("M224 282q-22 -8 -30 -28M210 318q-24 2 -40 -10M250 256q-10 -18 -6 -36", "#f3b13c", 5.5);
};

/* 8. 색 후보 세 개만 물었는데 상자와 종이에 파묻힌 도현 */
S["shirt-box"] = () => {
  const p = person({ x: 600, y: 452, s: 1.3, who: "dohyun", t: 0, tilt: -5, eyes: "wide", mouth: "wavy", brow: 6, worry: 5, arms: [{ to: [420, 380], hand: "open", ha: -122, f: -1 }, { to: [784, 372], hand: "open", ha: -58 }] });
  const box = (x, y, w, h, c = "#e6bf92", d = 34) => C(poly([[x, y], [x + w, y], [x + w - d, y - d], [x + d, y - d]]), "#b98f62", "") + C(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, c, N(`M${x + w * .7} ${y}H${x + w}V${y + h}H${x + w * .78}Z`, "#7a5a3c", .1) + R(x + w / 2 - 16, y, 32, h, "#f3d9ae", 0, 0));
  const flap = (x, y, w, q) => P(q < 0 ? poly([[x, y], [x - 44, y + 34], [x - 24, y + 62], [x + 6, y + 26]]) : poly([[x + w, y], [x + w + 44, y + 34], [x + w + 24, y + 62], [x + w - 6, y + 26]]), "#f0d0a4");
  const fold = (x, y, w, c) => C(`M${x} ${y}Q${x} ${y - 28} ${x + 18} ${y - 28}H${x + w - 18}Q${x + w} ${y - 28} ${x + w} ${y}Z`, c, S1(`M${x + 18} ${y - 12}H${x + w - 18}`, "#fff", 4, .7));
  return room() + win(70, 90, 270, 260, { curtain: 0 }) + board(430, 96, 700, 260) + bgDesk(20, 480, 190) + bgDesk(990, 480, 190)
    + box(860, 420, 230, 180) + box(120, 440, 230, 180) + p.torso + p.head
    + box(300, 560, 260, 230, "#edc99b") + fold(338, 552, 150, "#a9d6c3") + box(640, 570, 270, 230, "#e6bf92")
    + p.arm(0) + p.arm(1)
    + paper(520, 566, -16, 130, 150, { f: "#fff6cf", n: 5 }) + paper(650, 556, 10, 140, 156, { n: 5, title: 1 }) + paper(586, 640, -4, 150, 170, { f: "#e6f3fa", n: 6 })
    + G("translate(0 0)", [[250, 640, "#9fd3bf"], [440, 660, "#ffd97a"], [770, 650, "#f7a98f"]].map(([x, yy, c], i) => box(x - 120, yy, 250, 190, ["#f0cfa1", "#e6bf92", "#f0cfa1"][i], 28) + flap(x - 120, yy, 250, -1) + flap(x - 120, yy, 250, 1) + tee(x + 4, yy - 20, [-8, 4, 8][i], c, .92) + C(`M${x - 120} ${yy + 34}H${x + 130}V${yy + 200}H${x - 120}Z`, ["#f0cfa1", "#e6bf92", "#f0cfa1"][i], R(x - 11, yy + 30, 32, 180, "#f8e4c2", 0, 0))).join(""))
    + box(480, 716, 240, 110, "#edc99b", 22) + paper(1010, 690, 14, 140, 170, { f: "#fbe0d2", n: 6 }) + paper(1090, 730, -10, 130, 150, { n: 5 }) + paper(960, 752, -20, 130, 120, { f: "#e2f2e6", n: 4 }) + paper(90, 744, 12, 130, 150, { f: "#fff6cf", n: 5 })
    + paper(604, 232, -9, 118, 84, { n: 3 })
    + paper(300, 250, -22, 96, 116, { n: 4 }) + paper(930, 236, 18, 96, 116, { f: "#fff6cf", n: 4 }) + S1("M246 200q-14 14 -10 32M984 180q16 10 16 30M340 330q12 8 24 2", "#8f6b4f", 4);
};

/* 9. 도서관. 찾는 자료가 있어야 할 자리가 비었다 */
S["empty-shelf"] = () => {
  const p = person({ x: 322, y: 366, s: 1.24, who: "seoyun", t: .85, tilt: 3, mouth: "o", brow: 6, lower: "skirt", arms: [{ to: [300, 566], hand: "flat", ha: -20, k: .85 }, { to: [570, 356], hand: "point", ha: -8 }] });
  const cs = ["#f7bfa4", "#a8d8ea", "#ffe08a", "#a9d6c3", "#d9c3e6", "#f3a08a", "#8fb4d9", "#fbeac2"];
  const row = (y, h, gap, sd) => { let x = 548, o = "", i = sd; while (x < 1128) { const w = 26 + (i * 7) % 17, hh = h - 14 - (i * 13) % 34; if (gap && x > gap[0] && x < gap[1]) { x = gap[1]; continue; } if (x + w > 1136) break; o += R(x, y + h - hh, w, hh, cs[(i * 5 + sd) % 8], 3, 2.8) + R(x + 5, y + h - hh + 14, w - 10, 9, "#fff", 2, 0, 'opacity=".75"') + R(x + 5, y + h - 26, w - 10, 6, "#fff", 2, 0, 'opacity=".55"'); x += w + 1; i++; } return o; };
  const X = 528, W = 628;
  return room({ fl: 690, wa: 460, low: "#dcebd9" }) + win(80, 90, 330, 300, { n: 2 }) + bg(() => R(0, 560, 200, 18, "#f0cf9e", 4) + R(20, 578, 14, 130, "#c99a68", 2) + book(30, 534, 120, 26, "#f7bfa4") + book(40, 508, 110, 26, "#a8d8ea")) + beam("M130 390H400L470 800H60Z", .3)
    + shadow(845, 772, 340, 14) + R(X, 40, W, 730, "#e0b27a", 8, 5) + R(X + 16, 58, W - 32, 694, "#c08f5c", 4, 0)
    + [66, 236, 406, 576].map((y, i) => N(`M${X + 16} ${y - 8}h${W - 32}v24h-${W - 32}Z`, "#7a5a3c", .22) + row(y, 154, i === 1 ? [690, 950] : null, i * 3 + 1) + R(X + 8, y + 154, W - 16, 17, "#eec48f", 3)).join("")
    + N("M702 246H948V390H702Z", "#fff3c4", .5) + `<rect x="712" y="256" width="226" height="126" rx="8" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="16 13" stroke-linecap="round"/>`
    + p.legs + p.torso + p.head + p.arm(0) + paper(352, 552, -8, 104, 124, { f: "#fff6cf", n: 5 }) + thumb(304, 566, -14, 1.1) + p.arm(1)
    + S1("M452 176l22 -20M470 214l28 -8M424 150l10 -28", "#f3b13c", 6);
};

/* 10. 분실물 상자의 물건을 하나씩 세는 서윤 */
S["lost-box"] = () => {
  const p = person({ x: 372, y: 372, s: 1.34, who: "seoyun", t: .6, v: .9, eyes: "open", mouth: "smile", arms: [{ to: [322, 640], hand: "pen", ha: 124 }, { to: [560, 556], hand: "point", ha: 34 }] });
  const bud = (x, y) => C(`M${x - 40} ${y}Q${x - 40} ${y - 44} ${x} ${y - 44}Q${x + 40} ${y - 44} ${x + 40} ${y}Q${x + 40} ${y + 12} ${x} ${y + 12}Q${x - 40} ${y + 12} ${x - 40} ${y}Z`, "#fffdf8", N(`M${x - 50} ${y - 12}h100v30h-100Z`, "#dfe3ee")) + S1(`M${x - 38} ${y - 20}H${x + 38}`, "#6b4a35", 2.6) + O(x, y - 12, 4, 4, "#a9d6c3", 0);
  return room({ wa: 420 }) + notice(80, 90, 260, 210) + win(560, 86, 480, 260, { n: 3 }) + bg(() => R(1090, 250, 120, 420, "#cfe0ea", 5) + P("M1150 250V670", "none") + O(1140, 450, 4, 10, "#8c94a3", 0) + O(1160, 450, 4, 10, "#8c94a3", 0)) + beam("M580 346H1010L800 640H380Z", .26)
    + p.torso + p.head
    + G("translate(0 0)", umbrella(872, 400, 170, "#8fb4d9", 1.4) + umbrella(966, 380, 184, "#ffd34d", 1.5) + umbrella(1050, 420, 196, "#f3a08a", 1.3)) 
    + C("M20 590H1180L1240 810H-40Z", "#f2c98f", N("M20 590H460L280 810H-40Z", "#fff", .2) + S1("M80 620H260M420 790H780M640 610H760", "#e0ae70", 3))
    + shadow(960, 748, 190, 16) + C("M800 520H1112L1096 744H818Z", "#e6bf92", N("M1030 520H1112L1096 744H1010Z", "#7a5a3c", .12) + R(930, 520, 40, 230, "#f3d9ae", 0, 0)) + P("M800 520L752 572L786 588L804 556Z", "#f0d0a4") + P("M1112 520L1160 572L1126 588L1110 556Z", "#f0d0a4") + C("M836 520Q850 486 892 494Q930 470 960 496Q1010 476 1040 500Q1070 494 1080 520Z", "#f3f6fb", N("M930 480Q1000 470 1100 530H940Z", "#8fb4d9"))
    + shadow(656, 670, 110, 9) + bottle(602, 672, "#a8d8ea", 1.05) + bottle(656, 672, "#bfe3c4", 1.05) + bottle(710, 672, "#f7bfa4", 1.05)
    + shadow(560, 752, 200, 9) + pcase(486, 734, -3, "#d9c3e6", 124, 1.02) + pcase(618, 738, 3, "#ffd97a", 120, 1.02) + bud(738, 738)
    + at(236, 704, -7, R(-104, -66, 208, 136, "#fffdf7", 5) + R(-104, -66, 208, 20, "#a9d6c3", 5) + [0, 1, 2].map((i) => O(-80, -24 + i * 30, 7, 7, ["#a8d8ea", "#d9c3e6", "#ffd97a"][i], 0) + R(-62, -28 + i * 30, [92, 70, 40][i], 8, "#c9c2b6", 4, 0)).join(""))
    + p.arm(0) + p.arm(1);
};

/** 앞을 보고 앉은 다리 */
const sitFront = (x, y, s, kind) => G(`translate(${x} ${y}) scale(${s})`, kind === "skirt"
  ? [-1, 1].map((q) => P(`M${q * 28 - 16} 296L${q * 27 - 13} 440H${q * 27 + 13}L${q * 28 + 16} 296Z`, SKIN) + C(`M${q * 28 - 15} 366L${q * 27 - 14} 442H${q * 27 + 14}L${q * 28 + 15} 366Z`, "#56648a", "")).join("") + C("M-60 224H60Q84 250 86 306Q0 330 -86 306Q-84 250 -60 224Z", GREY, S1("M-34 236L-52 312M-10 238L-16 318M14 238L18 318M38 236L54 312", GREY2, 3))
  : [-1, 1].map((q) => C(`M${q * 32 - 27} 290L${q * 32 - 22} 440H${q * 32 + 22}L${q * 32 + 27} 290Z`, GREY, N(`M${q * 32 + 6} 280h40v170h-40Z`, GREY2, .7)) + C(`M${q * 32 - 32} 236Q${q * 32} 214 ${q * 32 + 32} 236V296Q${q * 32} 322 ${q * 32 - 32} 296Z`, GREY, N(`M${q * 32 - 40} 284q40 26 80 0v40h-80Z`, GREY2, .6))).join(""))
  + [-1, 1].map((q) => G(`translate(${x + q * 30 * s} ${y + 452 * s}) scale(${s})`, C("M-18 -10H18Q22 6 22 18H-22Q-22 6 -18 -10Z", "#fffdf8", N("M-40 8h80v14h-80Z", "#c9d3df")))).join("");

/* 11. 벤치에서 서로 다른 생각을 말하는 두 학생 */
S["two-on-bench"] = () => {
  const [g, sky] = grad("#bfe3f5", "#f6fbf3"), s = .92, y = 346;
  const a = person({ x: 372, y, s, who: "pony", t: .9, mouth: "talk", brow: 2, tw: .6, arms: [{ to: [330, 550], ha: 30, k: .85 }, { to: [506, 420], hand: "open", ha: -24 }] });
  const b = person({ x: 828, y, s, who: "glass", t: -.9, mouth: "smile", tw: -.6, arms: [{ to: [694, 424], hand: "open", ha: 204, f: -1 }, { to: [868, 552], ha: 150, f: -1, k: .85 }] });
  const bub = (x, y2, d, c) => C(`M${x - 118} ${y2}Q${x - 118} ${y2 - 74} ${x} ${y2 - 74}Q${x + 118} ${y2 - 74} ${x + 118} ${y2}Q${x + 118} ${y2 + 70} ${x + 10} ${y2 + 74}L${x - d * 62} ${y2 + 112}L${x - d * 48} ${y2 + 66}Q${x - 118} ${y2 + 50} ${x - 118} ${y2}Z`, c, "");
  const tree = (x, y2, k, c) => bg(() => R(x - 13, y2, 26, 190 * k, "#d3a878", 5) + O(x, y2 - 40 * k, 96 * k, 100 * k, c) + O(x - 60 * k, y2 + 6 * k, 58 * k, 54 * k, c, 0) + O(x + 60 * k, y2 + 6 * k, 58 * k, 54 * k, c, 0) + O(x - 24 * k, y2 - 66 * k, 34 * k, 26 * k, "#fff", 0, 'opacity=".25"'));
  return g + R(0, 0, 1200, 800, sky, 0, 0) + bg(() => R(330, 220, 560, 300, "#fdeccd", 3) + R(316, 206, 588, 20, "#e6a68c", 3) + R(560, 150, 100, 60, "#fdeccd", 3) + P("M548 152L610 112L672 152Z", "#e6a68c") + O(610, 180, 17, 17, "#fff") + S1("M610 180v-10M610 180h7", "#b7967a", 3) + [0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((i) => R(356 + i * 88, 250 + r * 96, 62, 60, "#cfe8f2", 3)).join("")).join(""))
    + bg(() => N("M0 500Q300 460 620 492T1200 480V800H0Z", "#d3eac0") + N("M0 640Q400 610 1200 640V800H0Z", "#f3e2bd")) + tree(130, 330, 1.1, "#bfe0b1") + tree(1090, 320, 1.15, "#b3d9a9")
    + shadow(600, 772, 420, 14)
    + [428, 468, 508].map((yy) => R(206, yy, 788, 27, "#e3b57e", 6)).join("") + R(236, 416, 18, 340, "#8c94a3", 4) + R(946, 416, 18, 340, "#8c94a3", 4) + R(190, 568, 820, 26, "#eec48f", 6) + R(190, 592, 820, 13, "#c99a68", 4)
    + sitFront(372, y, s, "skirt") + a.torso + a.head + sitFront(828, y, s, "pants") + b.torso + b.head + a.arm(0) + a.arm(1) + b.arm(0) + b.arm(1)
    + G("translate(484 100) scale(.88) translate(-446 -124)", bub(446, 124, 1, "#fff6d6")) + G("translate(716 100) scale(-.88 .88) translate(-446 -124)", bub(446, 124, 1, "#e4f3fa"))
    + G("translate(484 99) scale(.92)", O(0, 0, 44, 44, "#fff") + P("M0 -17L16 -5L10 14H-10L-16 -5Z", "#5d6679", 2.6) + P("M0 -17V-43M16 -5L41 -14M10 14L25 36M-10 14L-25 36M-16 -5L-41 -14", "none", 3))
    + G("translate(716 101) scale(.92)", P("M0 -26C-20 -42 -46 -40 -62 -32V30C-46 22 -20 22 0 36C20 22 46 22 62 30V-32C46 -40 20 -42 0 -26Z", "#fffdf7") + P("M0 -26V36", "none", 3) + S1("M-48 -16q18 -6 36 4M-48 0q18 -6 36 4M14 -12q18 -10 36 -4M14 4q18 -10 36 -4", "#cfc8bd", 5))
    + G("translate(600 568)", R(-52, -22, 104, 22, "#f7bfa4", 4) + R(-44, -40, 92, 18, "#a9d6c3", 4));
};

/* 12. 이름 칸 앞에서 멈춘 펜 */
S["name-card"] = () => {
  const o = 7, st = (d, w, f = SKIN) => `<path d="${d}" fill="none" stroke="#6b4a35" stroke-width="${w + o}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const card = G("translate(500 400) rotate(-4)", R(-330, -316, 660, 640, "#a9825a", 12, 0, 'opacity=".25" transform="translate(12 16)"') + R(-330, -316, 660, 640, "#fffdf7", 10, 4) + N("M-330 -306q0 -10 10 -10h640q10 0 10 10v62h-660Z", "#a9d6c3") + P("M-330 -244H330", "none", 3) + R(-120, -290, 240, 20, "#fffdf7", 10, 0)
    + [0, 1, 2].map((i) => O(-272, -186 + i * 66, 14, 14, ["#a8d8ea", "#ffe08a", "#d9c3e6"][i], 3) + R(-238, -198 + i * 66, [430, 360, 400][i], 11, "#d5cdc0", 5, 0) + R(-238, -176 + i * 66, [300, 220, 260][i], 11, "#e3dcd0", 5, 0)).join("")
    + R(-290, 60, 580, 170, "#fff3e6", 14, 4, 'stroke-dasharray="18 13"') + R(-260, 92, 84, 15, "#f0b093", 7, 0) + S1("M-250 192H250", "#6b4a35", 4));
  const pen = G("translate(584 572) rotate(43)", C("M-15 -330Q-15 -346 0 -346Q15 -346 15 -330V-58H-15Z", "#f2a58c", N("M3 -350H20V-50H3Z", "#c96f57", .35) + R(-20, -118, 40, 26, "#fff3cf", 0, 0)) + P("M-15 -58H15L5 -10H-5Z", "#fbe6cf") + P("M-5 -10H5L0 4Z", "#3b3030", 2) + R(12, -326, 9, 92, "#d98068", 4, 3));
  const sleeve = tube([[1290, 900], [1180, 810], [1080, 736], [996, 674]], 250, 178, WH, WH2, { side: 1, cap: false }) + at(984, 664, 37, R(-24, -96, 54, 192, WH, 14, 4) + O(6, 62, 7, 7, "#d5dbe8", 3)) + S1("M1090 690q30 34 24 74M1170 730q20 40 6 84", "#cfd5e3", 5);
  const hand = st("M842 604Q776 648 722 640Q706 634 712 620", 42) + st("M838 580Q760 606 700 586", 42)
    + `<path d="M976 738C900 742 826 700 806 640C790 580 806 500 850 480C900 466 960 510 1010 590Z" fill="${SKIN}" stroke="#6b4a35" stroke-width="4" stroke-linejoin="round"/>` + N("M976 736C900 740 830 700 808 644C860 690 920 700 990 690Z", SK2, .8);
  const front = st("M868 512Q790 452 736 470Q700 490 670 520", 40) + N("M850 482C890 470 950 510 990 570L900 620L836 560Z", SKIN) + S1("M752 474q-8 12 -4 24M690 506q-6 -2 -10 2", "#d99f80", 3.4) + st("M846 646Q780 610 742 566Q716 540 688 538", 42) + N("M838 610L880 590L900 690L850 676Z", SKIN) + S1("M764 584q12 -4 20 -14", "#d99f80", 3.4) + S1("M690 528q-6 8 0 18", "#e8b799", 3);
  return R(0, 0, 1200, 800, "#f3cf9c", 0, 0) + [70, 210, 370, 520, 690].map((y, i) => S1(`M0 ${y}q300 ${i % 2 ? 16 : -14} 600 0t600 -6`, "#e5b981", 4)).join("") + N("M0 0H460L0 520Z", "#fff6de", .45)
    + card + G("translate(1030 190)", O(8, 14, 104, 104, "#a9825a", 0, 'opacity=".25"') + O(0, 0, 104, 104, "#fffdf8") + O(0, 0, 80, 80, "#bfe6f5", 3) + O(-22, -26, 26, 12, "#fff", 0, 'opacity=".8"'))
    + G("translate(74 640) rotate(-12)", R(-120, -80, 220, 210, "#fff6cf", 5) + lines(-90, -46, 160, 6, 26, "#e0d3a6", 8)) + G("translate(60 190) rotate(14)", R(-60, -110, 112, 220, "#8fb4d9", 14) + S1("M-40 -84V84", "#fff", 7, .7) + R(24, -40, 20, 40, "#fff3cf", 5))
    + shadow(700, 640, 130, 24, .16) + hand + pen + front + sleeve;
};

/* 13. 작은 필통과 높이 쌓인 새 책 */
S["small-pencase"] = () => {
  const pen = (x, y, a, c, h, k = 0) => at(x, y, a, k === 2 ? R(-15, -h, 30, h + 40, "#d9f0f7", 3) + Array.from({ length: Math.floor(h / 18) }, (_, i) => S1(`M-13 ${-h + 14 + i * 18}h${i % 3 ? 7 : 13}`, "#8fa9b8", 2.4)).join("") : k === 1 ? R(-13, -h, 26, h + 40, "#fffdf8", 9) + R(-13, -h, 26, 46, c, 9) + S1(`M9 ${-h + 8}v44`, "#6b4a35", 3) : R(-10, -h, 20, h + 40, c, 2) + S1(`M0 ${-h + 4}V20`, "#fff", 4, .5) + P(`M-10 ${-h}H10L0 ${-h - 28}Z`, "#fbe6cf") + P(`M-3.5 ${-h - 19}H3.5L0 ${-h - 28}Z`, "#4d4040", 2));
  const bk = (x, y, w, h, c, a = 0) => at(x + w / 2, y + h / 2, a, G(`translate(${-w / 2} ${-h / 2})`, C(`M14 0H${w}V${h}H14Q0 ${h} 0 ${h / 2}Q0 0 14 0Z`, c, N(`M0 ${h * .7}H${w}V${h}H0Z`, "#7a5a3c", .12)) + R(w - 44, 7, 44, h - 14, "#fffaf0", 0, 2.6) + S1(`M${w - 40} ${h * .38}H${w - 4}M${w - 40} ${h * .62}H${w - 4}`, "#ddd0bb", 2) + R(40, h / 2 - 7, w * .3, 14, "#fff", 7, 0, 'opacity=".7"') + R(w * .62, 0, 16, h, "#fff", 0, 0, 'opacity=".4"')));
  return room({ fl: 600, wa: 410 }) + win(70, 80, 400, 260, { n: 2 }) + board(640, 90, 620, 240) + bgDesk(30, 470, 210) + bgDesk(970, 470, 200)
    + bg(() => R(330, 430, 14, 200, "#c3c8cb", 2) + R(520, 430, 14, 200, "#c3c8cb", 2) + R(316, 372, 232, 82, "#edc48e", 12) + P("M392 380Q432 350 472 380", "none", 8) + P("M356 470Q356 384 432 384Q508 384 508 470V560H356Z", "#c8dcef") + P("M376 500H488V560H376Z", "#d9e8f5") + S1("M376 520H488", "#b7967a", 3))
    + C("M-20 590H1220V810H-20Z", "#f2c98f", N("M-20 590H420L260 810H-20Z", "#fff", .22) + S1("M60 622H330M480 786H1000M1040 640H1180M20 770H200", "#e0ae70", 3.4)) + S1("M-20 590H1220", "#6b4a35", 3.4)
    + shadow(830, 744, 240, 18) + bk(636, 676, 390, 68, "#8fb4d9") + bk(656, 610, 372, 66, "#f7bfa4") + bk(628, 552, 384, 58, "#a9d6c3") + bk(662, 488, 362, 64, "#ffd97a") + bk(640, 434, 366, 54, "#d9c3e6") + bk(668, 366, 344, 68, "#f3a08a") + bk(646, 312, 350, 54, "#a8d8ea") + bk(664, 236, 340, 62, "#fbeac2", -5)
    + shadow(352, 742, 170, 14) + pen(300, 600, -22, "#ffd34d", 96) + pen(338, 596, -8, "#f3a08a", 124, 1) + pen(372, 596, 4, "", 176, 2) + pen(404, 596, 15, "#8fb4d9", 112) + pen(428, 604, 28, "#a9d6c3", 92, 1)
    + C("M222 640C218 594 260 586 352 588C444 586 486 594 482 640L490 704C490 738 460 742 352 742C244 742 214 738 214 704Z", "#9fd3bf", N("M200 690C300 716 410 716 500 690V760H200Z", "#7a5a3c", .13) + S1("M244 632Q240 676 244 706", "#fff", 9, .55) + S1("M300 742q-6 -20 6 -34M420 742q4 -20 -8 -34", "#7fb8a2", 4)) + S1("M232 618Q352 596 472 618", "#6b4a35", 13) + S1("M232 618Q352 596 472 618", "#fff3cf", 7) + `<path d="M232 618Q352 596 472 618" fill="none" stroke="#6b4a35" stroke-width="7" stroke-dasharray="2.5 7"/>`
    + P("M470 618l22 16", "none", 5) + G("translate(502 650) rotate(14)", C("M0 0C-40 -30 -44 16 0 6C44 16 40 -30 0 0Z", "#f3a08a", "") + P("M-4 6L-18 44M4 6L18 44", "none", 6) + O(0, 2, 9, 9, "#f9c3a4"))
    + S1("M196 566l-26 -14M184 606h-28M224 530l-16 -24", "#f3b13c", 6);
};

/* 14. 여행을 다녀와 메모를 읽고 다시 시작하는 서윤 */
S["memo-back"] = () => {
  const p = person({ x: 690, y: 382, s: 1.3, who: "seoyun", t: -.6, v: 1, look: -2.5, tilt: -5, mouth: "smile", brow: 3, arms: [{ to: [502, 592], hand: "flat", ha: 14, k: .95, bend: 1 }, { to: [812, 628], hand: "pen", pen: "#8fb4d9", ha: 140, f: -1 }] });
  const hat = G("translate(222 330) rotate(-7)", O(0, 0, 122, 24, "#fbe7b4") + C("M-66 -4C-64 -76 64 -76 66 -4Q0 14 -66 -4Z", "#fbe7b4", N("M-80 -26H80V20H-80Z", "#f3a08a") + S1("M-40 -44Q0 -62 40 -44", "#e9cf8c", 4)));
  return room({ fl: 650, wa: 660, wall: ["#fdf0e0", "#fbe3cd"], low: "#fbe3cd", floor: "#edcfa4" }) + win(400, 80, 340, 270, { n: 2, night: 1 })
    + bg(() => R(880, 250, 250, 16, "#dcb383", 3) + R(900, 166, 30, 84, "#f7bfa4", 3) + R(932, 152, 34, 98, "#a8d8ea", 3) + R(968, 172, 28, 78, "#ffe08a", 3) + R(998, 160, 32, 90, "#a9d6c3", 3) + R(910, 70, 96, 66, "#fff", 4) + P("M918 128L944 96L962 116L976 102L998 128Z", "#bfe0b1", 2) + O(986, 88, 7, 7, "#ffd97a", 0)) + bg(() => plant(1086, 250, .6))
    + shadow(222, 776, 150, 14) + P("M160 380V312H284V380", "none", 9) + O(120, 764, 17, 17, "#6a6e7a") + O(322, 764, 17, 17, "#6a6e7a") + C("M84 404Q84 376 112 376H332Q360 376 360 404V728Q360 756 332 756H112Q84 756 84 728Z", "#a9d6c3", N("M280 370H370V760H300Q310 560 280 370Z", "#7a5a3c", .1) + S1("M132 400V732M178 400V732M266 400V732M312 400V732", "#8fc4ae", 7)) + R(196, 366, 52, 20, "#fff3cf", 5) + hat + P("M250 388q26 26 20 54", "none", 4) + at(272, 470, 8, R(-24, -30, 48, 62, "#fff3cf", 6) + lines(-15, -8, 30, 3, 13, "#d9b48a", 5) + O(0, -20, 4, 4, "#6b4a35", 0)) + O(150, 660, 27, 27, "#ffd97a", 3) + at(310, 640, -10, P("M0 -26L8 -8L28 -6L13 7L18 26L0 16L-18 26L-13 7L-28 -6L-8 -8Z", "#f7bfa4", 3))
    + p.torso + p.head
    + desk(420, 632, 770, 96, { leg: 100 }) + shadow(1030, 700, 120, 9) + R(920, 676, 212, 17, "#b9c2cc", 7) + R(926, 662, 200, 15, "#ced6de", 7) + at(1026, 640, -3, C("M-78 -14H78V20H-78Z", "#f7bfa4", N("M-80 8H80V24H-80Z", "#7a5a3c", .12)) + R(44, -8, 34, 22, "#fffaf0", 0, 2))
    + at(730, 704, -4, C(poly([[-86, -26], [82, -26], [98, 18], [-100, 18]]), "#fffdf7", "") + S1("M-70 -12H20M-74 2H-10", "#cfc8bd", 6))
    + p.arm(0) + at(566, 546, -6, R(-62, -80, 124, 158, "#fff1b8", 5) + [100, 84, 96, 70, 92, 60].map((w, i) => R(-48, -58 + i * 22, w * .92, 8, "#cbb27a", 4, 0)).join("")) + thumb(504, 592, -2, 1.15)
    + p.arm(1);
};

/* 15. 발표하는 서윤과 손을 들어 묻는 친구 */
S["asked"] = () => {
  const p = person({ x: 392, y: 262, s: .86, who: "seoyun", t: .55, mouth: "talk", brow: 2, lower: "skirt", arms: [{ to: [352, 396], hand: "flat", ha: -10, k: .85 }, { to: [500, 330], hand: "open", ha: -24 }] });
  const back = (x, y, s, who, arms) => person({ x, y, s, who, back: 1, arms });
  const d = back(884, 566, 1.12, "dohyun", [{ to: [806, 830], hand: "none" }, { to: [1002, 386], hand: "open", ha: -84 }]), a = back(196, 606, 1.12, "pony", [{ to: [122, 880], hand: "none" }, { to: [270, 880], hand: "none" }]), b = back(560, 620, 1.1, "short", [{ to: [488, 890], hand: "none" }, { to: [632, 890], hand: "none" }]);
  const bar = (x, h, c) => R(x, 276 - h, 44, h, c, 3, 3);
  return room({ fl: 620, wa: 440 }) + board(210, 70, 900, 300) + win(-60, 90, 190, 270, { curtain: 0 }) + R(610, 96, 330, 236, "#fffdf7", 5, 4) + R(640, 116, 150, 13, "#c9c2b6", 6, 0) + S1("M644 278H908", "#6b4a35", 4) + bar(664, 118, "#a8d8ea") + bar(724, 88, "#d9c3e6") + bar(784, 78, "#a9d6c3") + bar(844, 60, "#ffd97a") + R(660, 296, 220, 9, "#ddd6ca", 4, 0)
    + shadow(392, 750, 90, 12) + p.legs + p.torso + p.head + p.arm(0) + paper(374, 384, -5, 84, 104, { n: 5 }) + thumb(352, 398, -8, .85) + p.arm(1)
    + d.torso + d.arm(0) + d.arm(1) + d.head + a.torso + a.arm(0) + a.arm(1) + a.head + b.torso + b.arm(0) + b.arm(1) + b.head
    + chairBack(92, 700, 208, 80) + chairBack(456, 712, 208, 80) + chairBack(780, 694, 208, 80)
    + S1("M1040 300l20 -22M1056 340h30M1010 280l4 -30", "#f3b13c", 6);
};
