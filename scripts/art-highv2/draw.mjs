// 캔바에서 아직 받지 못한 고등 v2 그림을 SVG로 그려 PNG로 뽑는다. 캔바 그림을 받으면 public/img/high-v2 의 같은 이름 파일만 바꾸면 된다.
// node scripts/art-highv2/draw.mjs <png를 둘 폴더>
import { chromium } from "playwright-core";
import fs from "node:fs";
const out = process.argv[2]; const L = "#6b4a35";
const P = (d, f = "none", w = 4, x = "") => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const N = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
const R = (x, y, w, h, f, r = 8, sw = 4, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${sw ? L : "none"}" stroke-width="${sw}" ${e}/>`;
const E = (x, y, a, b, f, sw = 4) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${sw ? L : "none"}" stroke-width="${sw}"/>`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const lines = (x, y, w, n, gap, c = "#c9bfae") => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w * [1, .86, .94, .7, .9, .6][i % 6]}" height="7" rx="3.5" fill="${c}"/>`).join("");
const SKIN = "#fbdcc0", SH = "#f2c3a0";
/** 얼굴. 원점은 얼굴 가운데. look: 눈동자 치우침 */
const face = ({ hair = "#2f2a2a", kind = "short", look = 0, mouth = "smile", brow = 0, glasses }) => {
  const back = kind === "bob" ? P("M-82 -20C-94 -112 94 -112 82 -20C92 30 92 66 74 84C40 98 -40 98 -74 84C-92 66 -92 30 -82 -20Z", hair) : kind === "long" ? P("M-80 -20C-92 -112 92 -112 80 -20C96 60 98 150 78 190C40 204 -40 204 -78 190C-98 150 -96 60 -80 -20Z", hair) : "";
  const top = kind === "short" ? P("M-72 4C-92 -58 -62 -104 -4 -104C58 -106 90 -62 72 4C66 -16 62 -30 54 -42C30 -34 12 -40 2 -54C-14 -38 -40 -34 -56 -40C-64 -26 -68 -12 -72 4Z", hair) : P("M-70 14C-86 -60 -52 -100 0 -100C52 -100 86 -60 70 14C64 -10 58 -26 46 -40C22 -30 -8 -34 -22 -48C-34 -34 -58 -22 -70 14Z", hair);
  const m = mouth === "smile" ? P("M-15 40Q0 54 15 40", "none", 4) : mouth === "talk" ? P("M-13 38Q0 34 13 38Q10 58 0 58Q-10 58 -13 38Z", "#c8665a", 3) : P("M-12 47Q-5 40 1 46T13 45", "none", 4);
  const eye = (x) => E(x + look, 8, 7.5, 11, "#33262a", 0) + E(x + look + 2.5, 4, 2.6, 3.2, "#fff", 0) + P(`M${x - 13} ${-14 - brow}Q${x} ${-20 - brow} ${x + 13} ${-14 - brow}`, "none", 4);
  return back + (kind === "short" ? P("M-66 6C-70 -80 70 -80 66 6Z", SKIN, 0) : "") + E(-70, 12, 11, 16, SKIN) + E(70, 12, 11, 16, SKIN) + P("M-68 0C-70 54 -34 84 0 84C34 84 70 54 68 0C66 -92 -66 -92 -68 0Z", SKIN) + E(-42, 32, 13, 8, "#f6b3a0", 0) + E(42, 32, 13, 8, "#f6b3a0", 0) + eye(-28) + eye(28) + P(`M${look / 2 - 2} 20q5 5 -1 7`, "none", 3) + m + top + (glasses ? `<g fill="none" stroke="#4a5b66" stroke-width="5"><circle cx="${-28 + look / 2}" cy="8" r="22"/><circle cx="${28 + look / 2}" cy="8" r="22"/><path d="M${-6 + look / 2} 6h12"/></g>` : "");
};
/** 굵은 선으로 만든 팔(윤곽선을 두 번 그어 낸다) */
const limb = (d, c, w) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hand = (x, y, a = 0) => G(`translate(${x} ${y}) rotate(${a})`, P("M-20 -14C-24 6 -18 22 2 22C22 22 26 4 20 -12C8 -20 -8 -20 -20 -14Z", SKIN));
const point = (x, y, a = 0) => G(`translate(${x} ${y}) rotate(${a})`, limb("M10 -4L52 -8", SKIN, 13) + P("M-20 -16C-26 6 -18 20 2 20C20 20 22 4 18 -14C6 -20 -10 -22 -20 -16Z", SKIN) + P("M4 6q8 2 12 -3", "none", 3));
const win = (x, y, w, h, field) => R(x, y, w, h, "#d6eef7", 4, 5) + `<clipPath id="w${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#w${x})">` + E(x + w * .3, y + h * .25, 60, 22, "#fff", 0) + E(x + w * .75, y + h * .17, 50, 18, "#fff", 0) + E(x + w * .12, y + h * .72, 90, 70, "#b9dcae", 0) + E(x + w * .9, y + h * .74, 100, 80, "#c7e3b4", 0) + (field ? N(`M${x} ${y + h * .72}h${w}v${h}h-${w}Z`, "#efd9ab") + `<ellipse cx="${x + w / 2}" cy="${y + h * .88}" rx="${w * .4}" ry="${h * .08}" fill="none" stroke="#fff" stroke-width="6"/>` + P(`M${x + w * .58} ${y + h * .76}v-46h74v46`, "none", 5) : "") + "</g>" + P(`M${x + w / 2} ${y}v${h}`, "none", 9) + R(x - 14, y + h - 4, w + 28, 18, "#f5e4c6", 4);

const S = {};
/* 갈림길에서 종이와 풍선을 잔뜩 안아 앞이 안 보이는 학생 */
S["too-many-leaflets"] = () => {
  const sign = (x, f1, dir) => R(x - 8, 300, 16, 210, "#d8ab7b", 4) + (dir < 0 ? P(`M${x + 70} 292h-120l-34 34l34 34h120Z`, f1) : P(`M${x - 70} 292h120l34 34l-34 34h-120Z`, f1));
  const paper = (x, y, a, f, w = 120, h = 86, fold = true) => G(`translate(${x} ${y}) rotate(${a})`, R(-w / 2, -h / 2, w, h, f, 5) + (fold ? P(`M${-w / 6} ${-h / 2}v${h}M${w / 6} ${-h / 2}v${h}`, "none", 2.5) : `<path d="M${w / 5} ${-h / 2}v${h}" stroke="${L}" stroke-width="3" stroke-dasharray="7 7"/>`));
  return R(0, 0, 1200, 800, "#d9effa", 0, 0) + E(220, 130, 120, 36, "#fff", 0) + E(300, 110, 80, 34, "#fff", 0) + E(960, 170, 130, 34, "#fff", 0) + E(890, 150, 70, 30, "#fff", 0)
    + N("M0 470C200 400 420 420 600 450C800 415 1000 400 1200 460V800H0Z", "#cfe8bd") + E(110, 420, 100, 90, "#a9d3a2") + E(1100, 415, 110, 95, "#b8dbab") + E(1010, 440, 60, 52, "#a9d3a2") + R(300, 372, 120, 86, "#fbe3c4", 3) + P("M288 374L360 318L432 374Z", "#f2a58c") + R(344, 404, 32, 54, "#b8ddd0", 2)
    + P("M390 800C450 660 380 560 60 498L150 474C420 520 560 560 600 590C650 560 800 510 1050 470L1140 492C840 556 760 660 810 800Z", "#f6e3bd")
    + sign(200, "#ffe08a", -1) + sign(1000, "#f7bfa4", 1)
    + P("M694 250C716 330 700 420 672 470", "none", 3) + P("M770 180C770 300 730 400 684 474", "none", 3) + P("M694 252C636 236 628 118 694 112C760 118 752 236 694 252Z", "#f7bfa4") + P("M772 184C718 168 712 58 772 52C832 58 826 168 772 184Z", "#a8d8ea") + E(676, 156, 8, 15, "#fff", 0) + E(754, 94, 8, 15, "#fff", 0)
    + E(600, 770, 150, 18, "#d9c08f", 0) + P("M536 590L528 752H588L598 640L608 752H668L662 590Z", "#8f949c") + P("M520 750h70v22h-86c0 -14 8 -20 16 -22Z", "#fff") + P("M676 750h-70v22h86c0 -14 -8 -20 -16 -22Z", "#fff")
    + P("M520 440C510 500 518 560 524 606H676C684 556 690 500 680 440C650 414 550 414 520 440Z", "#fff")
    + G("translate(600 330)", face({ kind: "short", mouth: "wavy", brow: 6 }))
    + paper(560, 384, -14, "#ffe9a6", 150, 104) + paper(650, 380, 12, "#bfe3d3", 150, 104) + paper(520, 446, 8, "#f7c9b2", 150, 100) + paper(606, 440, -6, "#cfe6f5", 160, 110) + paper(690, 456, -16, "#fff3cf", 130, 92, false) + paper(560, 510, 12, "#d8ecc9", 150, 96) + paper(650, 516, -8, "#f7bfa4", 150, 92)
    + limb("M528 462C484 520 500 566 566 560", "#fff", 40) + limb("M672 462C716 520 700 566 634 560", "#fff", 40) + hand(584, 556, 80) + hand(618, 562, -80)
    + paper(404, 566, -28, "#cfe6f5", 100, 70) + paper(812, 610, 24, "#ffe9a6", 100, 70) + paper(438, 700, 14, "#f7c9b2", 96, 66, false) + paper(780, 724, -12, "#bfe3d3", 100, 66)
    + P("M430 500q-16 20 -4 34M792 536q16 20 4 34", "none", 3);
};
/* 급식실 식탁에 마주 앉아 서로 다른 곳을 가리키는 두 학생 */
S["two-at-table"] = () => {
  const body = (x, c, s) => G(`translate(${x} 0) scale(${s} 1)`, P("M-92 640C-98 520 -88 452 -50 428C-20 410 34 410 60 430C92 456 96 540 92 640Z", "#fff") + P("M-62 640C-64 540 -56 470 -34 424L4 470L40 424C62 470 66 540 66 640Z", c) + P("M-34 422L4 468L40 422", "#fff") );
  const tray = (x) => P(`M${x - 96} 618h192l-16 34h-160Z`, "#dfe6e8") + E(x - 44, 622, 34, 10, "#fff") + E(x + 34, 622, 40, 11, "#f7dfae");
  return R(0, 0, 1200, 800, "#fdf1dc", 0, 0) + R(0, 470, 1200, 330, "#d6eadf", 0, 0) + R(0, 462, 1200, 14, "#f2c9a4", 0, 0)
    + win(50, 90, 330, 310, true)
    + R(840, 96, 310, 270, "#e2b98d", 8, 6) + R(858, 114, 274, 234, "#f7e6c8", 4, 3) + [[882, 136, -3, "#fff"], [980, 132, 2, "#ffe9a6"], [1058, 146, -2, "#cfe6f5"], [890, 246, 3, "#f7c9b2"], [990, 238, -2, "#fff"], [1064, 252, 3, "#d8ecc9"]].map(([x, y, a, f]) => R(x, y, 66, 84, f, 3, 3, `transform="rotate(${a} ${x + 33} ${y + 42})"`) + E(x + 33, y + 8, 5, 5, "#e5735a", 0)).join("")
    + body(420, "#5b6b8c", 1) + body(780, "#5b6b8c", -1)
    + G("translate(424 330) rotate(3)", face({ kind: "long", hair: "#5a3b2b", look: 9, mouth: "talk" })) + G("translate(776 330) rotate(-3)", face({ kind: "short", look: -9, glasses: true }))
    + limb("M350 482C300 500 270 470 246 420", "#fff", 40) + G("translate(238 400) scale(-1 1)", point(0, 0, -38))
    + limb("M850 482C900 500 930 470 954 420", "#fff", 40) + point(962, 400, -38)
    + limb("M474 520C500 580 520 600 548 606", "#fff", 38) + limb("M726 520C700 580 680 600 652 606", "#fff", 38)
    + tray(400) + tray(800) + hand(562, 612, 70) + hand(638, 612, -70)
    + P("M150 650H1050L1084 696H116Z", "#f3cf9c") + R(116, 694, 968, 26, "#dcae78", 4) + R(220, 720, 26, 80, "#9aa9ab", 2) + R(954, 720, 26, 80, "#9aa9ab", 2);
};
/* 이름 쓸 줄만 빈 보고서 표지와 멈춘 펜 */
S["name-line"] = () => {
  const cover = G("translate(560 408) rotate(-5)", R(-236, -300, 472, 610, "#d9c7a3", 8, 0, 'transform="translate(14 16)" opacity=".55"') + R(-236, -300, 472, 610, "#fffdf6", 8, 5) + R(-236, -300, 40, 610, "#9fd3bf", 8, 4) + R(-140, -216, 320, 150, "#eef6f1", 10, 3) + R(-108, -178, 256, 20, "#cfe0d6", 10, 0) + R(-72, -130, 184, 16, "#dbe8e0", 8, 0) + E(20, 40, 52, 52, "#ffe9a6", 3) + P("M-6 44q26 26 52 0", "none", 4) + P("M20 6v62", "none", 3) + R(-60, 206, 230, 6, L, 3, 0) + R(-118, 188, 44, 16, "#cfe0d6", 8, 0));
  const pen = G("translate(700 560) rotate(38)", R(-14, -250, 28, 200, "#f2a58c", 12) + R(-14, -120, 28, 34, "#fff3cf", 2) + P("M-14 -50H14L4 -8H-4Z", "#fbdcc0") + P("M-4 -9H4L0 4Z", "#3b3030", 2) + R(12, -238, 8, 78, "#c96f57", 4, 3));
  const armS = limb("M1130 830C1050 730 960 640 850 540", "#a9d8c2", 112) + P("M812 556C834 530 858 512 886 502", "none", 5);
  const hd = P("M722 470C716 440 742 424 770 440C812 452 862 486 878 522C876 560 838 590 806 586C770 580 736 556 720 530C704 512 706 486 722 470Z", SKIN, 5) + P("M724 474C746 470 776 486 790 504M716 502C740 500 764 514 776 530M722 530C742 528 758 538 766 550", "none", 4) + P("M770 440C744 452 730 470 722 492", "none", 4);
  return R(0, 0, 1200, 800, "#f0cd9e", 0, 0) + [90, 250, 420, 600, 760].map((y) => `<path d="M0 ${y}q300 -14 600 0t600 -6" fill="none" stroke="#e2b984" stroke-width="5"/>`).join("") + N("M0 0H420L0 420Z", "#fff6de", .5)
    + G("translate(170 250) rotate(-12)", R(-190, -150, 380, 262, "#8ea2ab", 18, 5) + R(-176, -138, 352, 238, "#a9bac1", 14, 0) + E(0, -20, 22, 22, "#c5d2d7", 3))
    + G("translate(180 610) rotate(8)", R(-140, -110, 280, 240, "#fff", 4, 4) + lines(-112, -78, 220, 8, 24) + R(-116, -35, 200, 18, "#ffe27a", 4, 0, 'opacity=".75"') + P("M-120 44C-126 24 60 20 66 44C68 66 -118 68 -120 44Z", "none", 5, 'style="stroke:#e5735a"'))
    + G("translate(262 660) rotate(-9)", R(-130, -90, 260, 210, "#fff", 4, 4) + lines(-104, -60, 208, 7, 24) + R(-108, 7, 150, 18, "#bfe3d3", 4, 0, 'opacity=".8"'))
    + cover + armS + pen + hd + G("translate(1060 170)", E(6, 12, 92, 92, "#d9b27d", 0) + E(0, 0, 92, 92, "#fff") + E(0, 0, 68, 68, "#b98058", 4) + E(-18, -16, 22, 12, "#cf9b74", 0) + P("M88 -30C136 -34 136 36 86 30", "none", 14) );
};
/* 저녁 책상에서 여섯 줄 메모를 다시 읽는 지민 */
S["memo-restart"] = () => {
  const book = (y, w, f, x = 0) => R(150 + x, y, w, 40, f, 6) + R(158 + x, y + 8, w - 30, 24, "#fffaf0", 3, 2);
  return R(0, 0, 1200, 800, "#f6e2cf", 0, 0) + R(0, 560, 1200, 240, "#ecd0b4", 0, 0)
    + R(120, 70, 340, 330, "#8fa9cf", 4, 5) + `<clipPath id="ev"><rect x="122" y="72" width="336" height="326"/></clipPath><g clip-path="url(#ev)">` + N("M120 250H460V400H120Z", "#f4b998") + N("M120 210H460V262H120Z", "#d9b1bd") + N("M120 330h60v-50h70v30h60v-60h60v70h90v90H120Z", "#7187a8") + [[196, 300], [220, 300], [330, 270], [350, 296]].map(([x, y]) => R(x, y, 10, 14, "#ffe9a6", 1, 0)).join("") + E(392, 126, 24, 24, "#fff3cf", 0) + "</g>" + P("M290 70v330M120 232h340", "none", 8) + R(104, 396, 372, 18, "#f5e4c6", 4)
    + P("M96 50C150 170 130 320 84 430H54V50Z", "#bfe3d3") + P("M484 50C430 170 450 320 496 430H526V50Z", "#bfe3d3") + R(40, 38, 500, 16, "#d8ab7b", 8)
    + R(870, 120, 270, 18, "#dcae78", 3) + R(900, 40, 32, 80, "#f2a58c", 3) + R(934, 28, 38, 92, "#a8d8ea", 3) + R(974, 48, 30, 72, "#ffe08a", 3) + R(1040, 74, 60, 46, "#fff", 8) + P("M1052 74C1040 40 1064 30 1070 60C1078 24 1104 36 1090 74Z", "#a9d3a2")
    + N("M960 330L720 640H1200V360Z", "#fff3c4", .55)
    + P("M560 640C552 500 562 430 622 402C660 386 760 386 796 402C858 430 866 500 858 640Z", "#a9d8c2") + P("M660 396L708 470L756 396C740 386 676 386 660 396Z", "#fff") + P("M708 470V640", "none", 4) + E(720, 520, 6, 6, "#fff", 3) + E(720, 580, 6, 6, "#fff", 3)
    + G("translate(708 292) rotate(-6)", face({ kind: "bob", hair: "#4a3328", look: -7, mouth: "smile" }))
    + P("M60 640H1140L1190 706H10Z", "#e9bd86") + R(10, 704, 1180, 96, "#d6a56c", 0, 5)
    + book(610, 250, "#f7bfa4") + book(570, 228, "#a8d8ea", 14) + book(530, 240, "#ffe08a", 2)
    + limb("M592 478C540 560 530 600 566 622", "#a9d8c2", 54) + limb("M826 478C888 556 890 604 838 626", "#a9d8c2", 54)
    + G("translate(566 560) rotate(-10)", R(-74, -84, 148, 156, "#fff6cf", 4) + Array.from({ length: 6 }, (_, i) => R(-54, -62 + i * 21, [104, 88, 100, 74, 96, 64][i], 8, "#c5ab78", 4, 0)).join("")) + hand(590, 628, 20)
    + R(700, 646, 180, 40, "#fff", 3, 4, 'transform="skewX(-20) translate(240 0)"') + G("translate(792 640) rotate(-38)", R(-8, -92, 16, 92, "#f2a58c", 6) + P("M-8 0H8L0 24Z", "#fbdcc0")) + hand(816, 618, -20)
    + P("M1020 636V520L950 420", "none", 12) + P("M890 440C890 380 960 350 1000 384L926 470Z", "#f7bfa4") + E(908, 456, 18, 12, "#fff3c4", 3) + E(1020, 646, 66, 16, "#9fb7bd");
};
const b = await chromium.launch({ channel: "msedge" }); const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
fs.mkdirSync(out, { recursive: true });
for (const [id, f] of Object.entries(S)) { await p.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${f()}</svg>`); await p.screenshot({ path: `${out}/${id}.png` }); }
await b.close();
