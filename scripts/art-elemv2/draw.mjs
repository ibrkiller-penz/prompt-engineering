// 초등 v2 그림 15장을 SVG로 그려 PNG로 뽑는다. 캔바 그림을 받으면 public/img/elem-v2 의 같은 이름 파일만 바꾸면 된다.
// node scripts/art-elemv2/draw.mjs <png를 둘 폴더> [그림 이름 ...]
import { chromium } from "playwright-core";
import fs from "node:fs";
import { SKIN, SHADE, L, P, N, T, R, E, G, at, lines, clip, shadow, warn, SKY, DOYUN, kid, win, room, sun, clock, board, notice, shelf, desk, plant, sweat, pencil, cookie, pop } from "./kit.mjs";
const [out, ...only] = process.argv.slice(2);
const TEACHER = { hair: "bob", color: "#6b4a3c", top: "#a9d8c2", bottom: "pants", bc: "#8f949c", long: true, collar: true, hs: .8 };
const MINJI = { hair: "bob", color: "#5a4238", top: "#f7b9a4", bottom: "skirt", bc: "#8fa9cf", shoe: "#a9d3a2" };
const JUN = { hair: "short", color: "#443a3a", top: "#9fcbe8", bottom: "pants", bc: "#8b8f9a", shoe: "#ffc95c", glasses: true };
const NARI = { hair: "pony", color: "#a5704a", top: "#c9b6dd", bottom: "shorts", bc: "#6f87ab", shoe: "#f2a58c", tie: "#ffd866" };
const BORAM = { hair: "curly", color: "#5b4436", top: "#f4a58a", bottom: "pants", bc: "#7f9a86", shoe: "#8fb7cf" };
const S = {};

/* 선생님 컴퓨터 화면을 보며 만세를 부르는 하늘. 선생님은 만세를 안 부른다 */
S["sky-news"] = () => {
  const sky = kid(SKY, { x: 300, y: 498, s: 1.12, lean: -4, t: .75, mouth: "grin", eye: "shut", brow: 6, swing: -26, L: { to: [160, 196], hand: "open", a: -112 }, R: { to: [446, 190], hand: "open", a: -66 }, legs: { L: [232, 664], R: [356, 676], bl: 1, br: -1 } });
  const tea = kid(TEACHER, { x: 1010, y: 560, s: 1.16, t: -.7, look: -5, mouth: "flat", eye: "half", brow: 2, tilt: 3, L: { to: [986, 388], hand: "fist", a: -70 }, R: { to: [1040, 556], hand: "flat", a: 180 } });
  return room({ floor: 610 }) + board(400, 70, 560, 250) + win(40, 80, 230, 250) + clock(1090, 110, 42) + sun(60, 340, 170, 440)
    + shadow(296, 716, 116, 16, .2) + sky.legs + sky.torso + sky.L + sky.R + sky.head + pop(160, 190, 5, 62, 84, 190, 300) + pop(446, 184, 5, 62, 84, 240, 350)
    + tea.torso + tea.head + tea.L
    + desk(560, 560, 600, { d: 52, panel: true, bot: 780 }) + tea.R
    + E(734, 578, 66, 11, "#dfe6e8") + P("M704 576L698 510H770L764 576Q734 582 704 576Z", "#c9d3d6")
    + G("translate(732 420) skewY(3)", R(-160, -122, 320, 230, "#6f7b84", 14, 5) + R(-146, -108, 292, 202, "#fff", 6, 3) + R(-124, -90, 180, 20, "#a8c4d8", 8, 0) + lines(-124, -54, 150, 6, 22) + R(44, -54, 84, 66, "#ffe9a6", 5, 3) + N("M50 6l22 -30l18 18l12 -10l20 22Z", "#a9d3a2") + E(108, -38, 8, 8, "#f2a58c", 0) + lines(44, 30, 84, 3, 20))
    + R(842, 578, 62, 14, "#f7f2e6", 7, 3) + P("M1096 548h44v34q-22 10 -44 0Z", "#f2a58c") + P("M1140 556c20 -2 20 22 0 20", "none", 5);
};
/* 한 줄로 서서 공을 넘기는 아이들 */
S["word-train"] = () => {
  const gy = 706, k = (w, x, o) => kid(w, { x, y: 538, s: .92, legs: { L: [x - 32, gy], R: [x + 32, gy] }, ...o });
  const a = k(SKY, 126, { t: .8, mouth: "grin", eye: "shut", lean: 3, L: { to: [84, 512], a: 80, hand: "flat" }, R: { to: [234, 452], hand: "open", a: -10, th: -1 } });
  const b = k(JUN, 352, { t: .8, lean: 4, mouth: "smile", L: { to: [440, 450], a: -30, hand: "fist" }, R: { to: [474, 496], a: -4, hand: "flat", th: -1 } });
  const c = k(DOYUN, 640, { t: -.8, lean: 3, mouth: "talk", eye: "wide", brow: 5, L: { to: [540, 486], a: 196, hand: "flat", th: 1 }, R: { to: [738, 342], a: -72, hand: "open" } });
  const d = k(MINJI, 862, { t: -.7, mouth: "smile", lean: -3, L: { to: [776, 458], a: 190, hand: "open", th: 1 }, R: { to: [908, 516], a: 130, hand: "flat" } });
  const e = k(BORAM, 1064, { t: -.5, mouth: "wavy", eye: "shut", brow: 6, lean: 6, L: { to: [992, 336], a: -84, hand: "open" }, R: { to: [1128, 336], a: -96, hand: "open" } });
  return room({ floor: 616 }) + win(60, 70, 300, 260) + win(420, 70, 300, 260) + notice(790, 70, 340, 236) + sun(90, 340, 220, 460) + sun(460, 340, 220, 460)
    + [126, 352, 640, 862, 1064].map((x) => shadow(x, 724, 84, 14, .18)).join("") + a.all + e.legs + e.torso + e.L + e.R + e.head + d.all + b.body + c.body + b.R + c.R
    + E(490, 440, 54, 54, "#ffc95c", 5) + T("M444 420Q490 452 536 418M452 474Q490 440 528 474", "#fff", 8) + E(474, 408, 13, 9, "#fff", 0, 'opacity=".6"') + b.L + c.L + pop(490, 440, 5, 68, 88, 236, 304);
};
/* 책꽂이 앞에서 까치발을 든 도윤. 발판은 바로 뒤에 있다 */
S["find-book"] = () => {
  const d = kid(DOYUN, { x: 560, y: 520, s: 1.12, lean: 5, t: .75, d: -.7, look: 5, lookY: -6, mouth: "wavy", eye: "wide", brow: 5, L: { to: [506, 488], a: 40, hand: "fist" }, R: { to: [706, 236], a: -58, hand: "open", th: -1 }, legs: { L: [536, 688], R: [596, 690], bl: .4, br: -.4, fl: 1, tip: 24 } });
  return room({ floor: 640, wall: "#fbeed8", dado: false }) + win(60, 90, 300, 300) + sun(90, 404, 230, 380) + shelf(660, 40, 500, 4, 158, 2) + shadow(910, 690, 270, 14)
    + R(760, 66, 40, 130, "#f8b7c4", 3, 4) + N("M762 96h36v10h-36Z", "#ffe08a") + N("M762 106h36v10h-36Z", "#a9d3a2") + N("M762 116h36v10h-36Z", "#a8d8ea") + P("M768 164v-20l7 7h10l7 -7v20q-12 9 -24 0Z", "#fff", 2.6)
    + pop(780, 60, 5, 14, 34, 200, 340)
    + shadow(580, 716, 100, 13, .2) + d.legs + d.torso + d.L + d.head + d.R + sweat(484, 196, -24) + T("M520 716q-10 -4 -14 -14M622 716q10 -4 14 -14", L, 4)
    + G("translate(60 6)", shadow(250, 740, 150, 14) + P("M150 632H350L364 652H136Z", "#ffe08a") + R(136, 650, 228, 18, "#f0c765", 4) + P("M158 668H186L176 738H146ZM342 668H314L324 738H354Z", "#f0c765") + R(172, 694, 156, 14, "#f0c765", 4));
};
/* 콩이 옆에서 바닥까지 늘어진 소개 카드를 든 도윤 */
S["long-card"] = () => {
  const d = kid(DOYUN, { x: 420, y: 500, s: 1.12, t: .35, d: .5, mouth: "oh", eye: "wide", brow: 7, L: { to: [348, 392], a: -30, hand: "fist" }, R: { to: [500, 392], a: 210, hand: "fist" }, legs: { L: [350, 676], R: [492, 676] } });
  const card = "M340 372H508V640C508 700 560 704 640 704H900C960 704 960 760 900 760H560C420 760 340 740 340 640Z";
  const dog = at(860, 640, 0, P("M92 20C140 0 150 -44 128 -60C122 -40 110 -20 84 -14Z", "#e9bd86") + P("M-60 60C-70 -10 -44 -70 0 -84C60 -80 104 -20 96 60Z", "#e9bd86") + P("M-30 58C-44 10 -30 -40 -6 -52C20 -30 22 20 14 58Z", "#fff6e2", 0) + P("M-46 62v-40M4 62v-40", "none") + E(-40, 62, 26, 13, "#fff6e2") + E(12, 62, 26, 13, "#fff6e2") + P("M60 60C40 10 100 0 104 44Q106 62 90 64H56Z", "#e9bd86")
    + G("translate(-14 -130) rotate(-8)", P("M-60 -34C-60 -70 60 -70 62 -30C70 20 40 56 0 56C-44 56 -70 20 -60 -34Z", "#e9bd86") + N("M-10 -60C-18 -20 -20 0 -40 20C-30 50 30 50 40 20C18 0 18 -30 12 -60Z", "#fff6e2") + P("M-52 -52C-96 -58 -104 0 -84 26C-66 20 -54 -8 -44 -36Z", "#b9824f") + P("M54 -50C100 -56 106 2 88 28C70 22 58 -6 46 -34Z", "#b9824f") + E(-26, -6, 7.5, 10, "#37282b", 0) + E(28, -6, 7.5, 10, "#37282b", 0) + E(-28, -10, 2.6, 3, "#fff", 0) + E(26, -10, 2.6, 3, "#fff", 0) + E(0, 14, 12, 8.5, "#4a3a34", 0) + T("M0 22v8M-14 28Q-6 38 0 30Q6 38 14 28", L, 4) + T("M-36 -26q8 -7 16 -4M22 -30q8 -3 16 4", L, 4)));
  return room({ floor: 600, wall: "#fdf0dd", dado: false, base: "#fff" }) + win(70, 80, 210, 250) + sun(90, 344, 160, 420)
    + R(640, 90, 130, 104, "#d8ab7b", 4) + R(652, 102, 106, 80, "#d6eef7", 2, 3) + E(704, 150, 26, 22, "#e9bd86", 3) + E(684, 140, 8, 15, "#b9824f", 3) + E(724, 140, 8, 15, "#b9824f", 3) + E(704, 156, 5, 4, "#4a3a34", 0) + R(810, 120, 92, 74, "#d8ab7b", 4) + R(821, 131, 70, 52, "#ffe9a6", 2, 3) + E(856, 158, 14, 14, "#f2a58c", 0)
    + P("M610 380C610 330 640 316 680 316H1090C1130 316 1160 330 1160 380V600H610Z", "#9fd3bf") + P("M640 460H1130V560H640Z", "#b9e2d1") + P("M885 330V556", "none", 4) + P("M580 440C580 410 640 410 640 440V596H580ZM1130 440C1130 410 1190 410 1190 440V596H1130Z", "#8ec7b1") + G("rotate(12 1050 430)", R(1010, 382, 96, 92, "#ffe08a", 16)) + R(620, 594, 24, 22, "#a9794e", 3) + R(1120, 594, 24, 22, "#a9794e", 3)
    + E(700, 726, 520, 56, "#f9d9c6", 0) + E(700, 726, 490, 46, "#fbe6d8", 0)
    + shadow(420, 694, 110, 14, .2) + d.body
    + G("translate(6 10)", N("M340 640C352 740 420 768 516 764C640 752 800 768 936 752L896 704H560Z", "#8a5a3c", .14))
    + P("M346 366H502Q508 366 508 372V636C508 690 530 706 564 704C664 690 780 712 900 704L936 752C800 768 640 752 516 764C420 768 340 740 340 640V372Q340 366 346 366Z", "#fffaf0") + `<radialGradient id="fold" cx="440" cy="702" r="150" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d9b06f" stop-opacity=".42"/><stop offset="1" stop-color="#d9b06f" stop-opacity="0"/></radialGradient>` + clip("M342 560H506V640C508 690 530 706 564 704L640 698V760L516 762C420 766 342 738 342 640Z", N("M340 560H560L620 770H340Z", "url(#fold)")) + lines(574, 716, 250, 1, 1) + lines(556, 737, 290, 1, 1) + E(424, 408, 24, 21, "#e9bd86", 3) + E(403, 402, 7, 14, "#b9824f", 3) + E(445, 402, 7, 14, "#b9824f", 3) + E(416, 406, 2.5, 3, "#37282b", 0) + E(432, 406, 2.5, 3, "#37282b", 0) + E(424, 415, 5, 4, "#4a3a34", 0) + lines(362, 446, 124, 9, 21)
    + d.L + d.R + shadow(870, 706, 120, 10, .2) + dog + E(1080, 716, 60, 14, "#8fb7cf") + P("M1026 716L1036 744H1124L1134 716Z", "#a8d8ea") + E(1080, 714, 48, 9, "#c98f57", 3);
};
/* 과자 앞에서 손가락 두 개와 열 개를 편 두 아이 */
S["cookies"] = () => {
  const a = kid(SKY, { x: 340, y: 610, s: 1.3, t: .55, look: 5, mouth: "talk", brow: 3, tilt: 4, L: { to: [212, 540], a: 40, hand: "flat" }, R: { to: [470, 384], a: -84, hand: 2, th: -1 } });
  const b = kid(DOYUN, { x: 860, y: 610, s: 1.3, t: -.45, look: -5, mouth: "grin", eye: "wide", brow: 6, tilt: -4, L: { to: [704, 384], a: -104, hand: "open", th: 1 }, R: { to: [1016, 384], a: -76, hand: "open", th: -1 } });
  return room({ floor: 660 }) + win(70, 60, 300, 270) + notice(830, 56, 300, 236) + board(440, 70, 330, 200) + sun(100, 340, 220, 340)
    + a.torso + a.head + b.torso + b.head + desk(110, 560, 980, { d: 90, h: 34, bot: 830 }) + a.L + a.R + b.L + b.R
    + shadow(600, 632, 170, 18, .2) + E(600, 616, 160, 34, "#fff", 5) + E(600, 611, 122, 22, "#eaf3f5", 3)
    + [[520, 604], [570, 612], [625, 612], [680, 604], [545, 584], [600, 590], [654, 584], [574, 566], [628, 566], [600, 546]].map(([x, y]) => cookie(x, y, 31)).join("");
};
/* 간식 앞에서 손을 뻗다 멈칫한 네 아이. 한 명은 우유를 밀어낸다 */
S["snack-group"] = () => {
  const y = 560, a = kid(DOYUN, { x: 196, y, t: .7, look: 6, mouth: "oh", eye: "wide", brow: 6, L: { to: [150, 556], a: 60, hand: "flat" }, R: { to: [302, 506], a: 24, hand: "open", th: -1 } });
  const b = kid(SKY, { x: 474, y, t: .2, look: -5, mouth: "wavy", eye: "wide", brow: 6, L: { to: [398, 402], a: -80, hand: "flat", th: 1 }, R: { to: [552, 402], a: -100, hand: "flat", th: -1 } });
  const c = kid(JUN, { x: 736, y, t: -.2, look: 5, mouth: "flat", eye: "wide", brow: 5, L: { to: [664, 500], a: 140, hand: "open" }, R: { to: [822, 414], a: -76, hand: "open" } });
  const d = kid(NARI, { x: 1006, y, t: -.3, tilt: 7, look: 3, mouth: "frown", eye: "shut", brow: 2, browTilt: 4, L: { to: [914, 548], a: 186, hand: "open", th: 1 }, R: { to: [1056, 470], a: 215, hand: "flat", th: 1 } });
  return room({ floor: 650 }) + win(50, 60, 290, 240) + board(430, 50, 400, 210) + notice(910, 40, 214, 230) + sun(80, 314, 220, 340)
    + [a, b, c, d].map((k) => k.torso + k.head).join("") + desk(60, 530, 1080, { d: 96, h: 32, bot: 830 })
    + G("translate(-76 0)", shadow(420, 600, 100, 14, .2) + E(420, 588, 92, 24, "#fff") + [[366, 580], [418, 584], [470, 580], [392, 564], [444, 564]].map(([x, y]) => cookie(x, y, 27)).join(""))
    + shadow(612, 604, 74, 12, .2) + P("M556 598C540 560 560 536 556 506L574 512L590 504L608 512L626 504L644 512L660 506C656 536 676 560 662 598Q608 612 556 598Z", "#f7bfa4") + E(608, 556, 30, 26, "#fff6e2", 3) + E(604, 556, 15, 11, "#f0b45c", 3, 'transform="rotate(-20 604 556)"')
    + G("translate(26 0)", shadow(820, 602, 50, 11, .2) + P("M786 504L800 474H838L852 504V600H786Z", "#fff") + P("M786 504H852M800 474V462H838V474", "none") + N("M788 536H850V598H788Z", "#a8d8ea") + E(819, 564, 17, 17, "#fff", 0) + N("M819 552C828 564 830 568 830 572A11 11 0 0 1 808 572C808 568 810 564 819 552Z", "#a8d8ea"))
    + shadow(716, 602, 34, 8, .2) + E(716, 584, 29, 25, "#f0826c") + P("M716 560q2 -12 10 -16", "none") + P("M720 556q16 -14 26 -4q-10 12 -26 4Z", "#a9d3a2", 3)
    + a.L + a.R + b.L + b.R + c.L + c.R + d.L + d.R + sweat(116, 288, 20) + sweat(568, 286, -20) + sweat(650, 286, 20);
};
/* 등지고 앉아 그림을 말하고 받아 그리는 두 아이 */
S["back-draw"] = () => {
  const chair = (x, f) => G(`translate(${x} 0) scale(${f} 1)`, R(46, 402, 14, 176, "#d8ab7b", 4) + R(40, 396, 24, 78, "#f0c998", 6)), seat = (x, f) => G(`translate(${x} 0) scale(${f} 1)`, R(40, 560, 14, 156, "#a7b4b6", 3) + R(-74, 560, 14, 156, "#a7b4b6", 3) + R(-84, 552, 146, 20, "#f0c998", 6));
  const a = kid(SKY, { x: 466, y: 532, s: 1.04, t: -.75, mouth: "talk", brow: 4, L: { to: [300, 376], a: 196, hand: "point", th: -1 }, R: { to: [440, 470], a: 180, hand: "fist" }, legs: { L: [330, 690], R: [392, 700], bl: -1, br: -1, fl: -1, fr: -1, sit: 1 } });
  const b = kid(DOYUN, { x: 734, y: 532, s: 1.04, t: .7, d: .7, mouth: "slant", brow: 3, tilt: 3, L: { to: [790, 482], a: 0, hand: "fist" }, R: { to: [872, 432], a: 200, hand: "fist", th: 1 }, legs: { L: [806, 700], R: [868, 690], bl: 1, br: 1, fl: 1, fr: 1, sit: 1 } });
  const pic = (bad) => bad ? P("M-46 40V-2H8V40Z", "none", 5) + P("M14 -10L40 -48L62 -6Z", "none", 5) + E(-26, -34, 17, 14, "none", 5) + P("M30 14L58 40", "none", 5) : P("M-34 40V-6H34V40Z", "#ffe9a6", 5) + P("M-46 -6L0 -46L46 -6Z", "#f2a58c", 5) + E(0, 17, 12, 12, "#a8d8ea", 5) + P("M-58 40H58", "none", 5);
  return room({ floor: 610 }) + board(330, 60, 540, 240) + win(40, 70, 220, 250) + notice(930, 60, 230, 220) + sun(60, 334, 160, 440)
    + shadow(440, 722, 150, 14, .2) + shadow(760, 722, 150, 14, .2)
    + chair(476, 1) + chair(724, -1) + seat(476, 1) + seat(724, -1) + a.torso + a.legs + a.R + b.torso + b.legs
    + a.head + G("translate(362 486) rotate(-8)", R(-78, -66, 156, 132, "#fff", 6, 5) + pic(0)) + a.L
    + b.head + b.L + G("translate(850 486) rotate(10)", R(-80, -62, 160, 128, "#c98f57", 6, 5) + R(-70, -52, 140, 112, "#fff", 3, 3) + pic(1)) + pencil(886, 462, 26, .62) + b.R
    + pop(262, 366, 3, 14, 34, 150, 226);
};
/* 지우개 하나 빌려 달랬는데 학용품이 쌓인 책상 */
S["eraser-pile"] = () => {
  const a = kid(SKY, { x: 392, y: 590, s: 1.14, t: .5, look: 5, mouth: "wavy", eye: "wide", brow: 8, tilt: -4, L: { to: [250, 432], a: -80, hand: "fist" }, R: { to: [470, 590], a: 60, hand: "flat" } });
  const b = kid(DOYUN, { x: 990, y: 508, s: 1.12, t: -.65, lean: -3, mouth: "grin", eye: "shut", brow: 5, L: { to: [884, 462], a: 30, hand: "fist" }, R: { to: [1046, 466], a: 160, hand: "fist" }, legs: { L: [946, 706], R: [1036, 706], bl: 1, br: -1, fl: -1, fr: -1 } });
  const bk = (x, y, w, h, c, r = 0) => G(`rotate(${r} ${x + w / 2} ${y + h})`, R(x, y, w, h, c, 5) + R(x + w - 14, y + 6, 14, h - 12, "#fffaf0", 1, 3) + R(x + 16, y + 6, 8, h - 12, "#fff", 1, 0, 'opacity=".6"'));
  return room({ floor: 620 }) + win(50, 70, 260, 250) + board(400, 60, 480, 230) + notice(940, 60, 220, 220) + sun(70, 334, 190, 440)
    + shadow(980, 726, 110, 14, .2) + b.legs + b.torso + b.head
    + G("translate(964 436)", G("rotate(-16 -52 0)", R(-64, -86, 22, 100, "#ffe08a", 3) + [0, 1, 2, 3, 4].map((i) => T(`M-62 ${-76 + i * 13}h8`, L, 2.4)).join("")) + G("rotate(14 56 0)", R(44, -74, 24, 90, "#c9b6dd", 11) + E(56, -68, 11, 6, "#efe6f6", 3)) + P("M-30 -8C-30 -72 40 -72 40 -8", "none", 5) + E(5, -24, 29, 29, "#a8d8ea") + N("M-18 -34q12 -16 24 -8q-4 14 -16 16ZM6 -14q14 -10 24 -4q-6 16 -18 14Z", "#a9d3a2") + P("M-84 -4H84L74 70H-74Z", "#e2b98d", 5) + P("M-84 -4H84L82 14H-82Z", "#f0cfa4") + E(0, 42, 13, 13, "#f2a58c", 3)) + b.L + b.R
    + a.torso + a.head + desk(90, 560, 700, { d: 76, h: 30, bot: 780 })
    + shadow(600, 616, 180, 16, .22)
    + bk(490, 574, 230, 40, "#8fb7cf") + bk(506, 536, 206, 38, "#f2a58c", 1) + bk(494, 500, 200, 36, "#a9d3a2", -1) + bk(520, 462, 176, 38, "#ffe08a", 2)
    + G("translate(566 462) rotate(-3)", pencil(-20, -128, 172, .62, "#a9d3a2") + pencil(2, -140, 180, .62) + pencil(24, -122, 190, .62, "#f2a08c") + P("M-30 0L-34 -62H34L30 0Z", "#c9b6dd") + T("M-31 -20H31", "#fff", 5))
    + G("translate(650 464) rotate(4)", P("M-30 0C-34 -22 -30 -44 0 -44C30 -44 34 -22 30 0Z", "#f7bfa4") + R(-22, -58, 44, 16, "#fff3cf", 5))
    + P("M724 612L772 540L786 612Z", "#ffe9a6") + P("M744 602L766 568L772 602Z", "#fdf1dc", 3)
    + R(150, 596, 66, 22, "#c9b6dd", 8) + G("translate(330 606) rotate(-8)", R(-44, -10, 88, 18, "#fff3cf", 3) + [...Array(8)].map((_, i) => T(`M${-36 + i * 10} -9v7`, L, 2.4)).join(""))
    + a.R + G("translate(246 408) rotate(-14)", R(-28, -20, 56, 32, "#fff", 6) + P("M-10 -20H22Q28 -20 28 -14V6Q28 12 22 12H-10Z", "#8fb7cf")) + a.L + pop(240, 398, 5, 50, 70, 190, 305) + sweat(484, 250, -20) + T("M850 372H812M846 402H796M850 432H812", "#f0a24f", 5);
};
/* 책꽂이의 빈 자리를 보는 하늘. 거미가 먼저 와 있다 */
S["no-book"] = () => {
  const a = kid(SKY, { x: 290, y: 812, s: 1.5, t: .75, look: 6, lookY: -5, mouth: "oh", eye: "wide", brow: 6, tilt: 4, L: { to: [252, 722], a: -30, hand: "fist" }, R: { to: [462, 440], a: -42, hand: "point", th: -1 } });
  return room({ floor: 720, wall: "#fbeed8", dado: false }) + win(40, 60, 260, 330) + sun(60, 404, 200, 320) + shelf(520, -40, 720, 4, 236, 3, { 1: [[690, 850]] })
    + T("M692 212L748 274M692 268Q732 258 744 212M692 244Q718 238 722 212M692 226Q704 224 706 212", "#fff", 3.5) + T("M790 206V292", "#fff", 3) + G("translate(790 306)", T("M-12 -4L-28 -14M-13 3L-30 5M-10 9L-24 20M12 -4L28 -14M13 3L30 5M10 9L24 20", L, 3.4) + E(0, 2, 15, 14, "#8d7a9c") + E(-5, 0, 3, 4, "#fff", 0) + E(5, 0, 3, 4, "#fff", 0) + E(-4, 1, 1.6, 2, "#37282b", 0) + E(4, 1, 1.6, 2, "#37282b", 0))
    + a.torso + a.head + G("translate(268 690) rotate(-10)", R(-56, -74, 112, 96, "#fff6cf", 4, 5) + lines(-40, -54, 80, 4, 17, "#c5ab78")) + a.L + a.R;
};
/* 복도에서 종이판을 들고 묻는 하늘. 한 명은 놀러 달려간다 */
S["count-kids"] = () => {
  const gy = 706, a = kid(SKY, { x: 300, y: 516, s: 1.06, t: .7, mouth: "talk", brow: 4, L: { to: [282, 440], a: -20, hand: "fist" }, R: { to: [424, 424], a: 205, hand: "fist", th: 1 }, legs: { L: [264, gy], R: [340, gy] } });
  const b = kid(MINJI, { x: 590, y: 520, s: 1.02, t: -.5, look: 2, lookY: -5, mouth: "slant", brow: 5, tilt: -5, L: { to: [508, 274], a: -40, hand: "fist" }, R: { to: [600, 440], a: 180, hand: "fist" }, legs: { L: [554, gy], R: [626, gy] } });
  const c = kid(DOYUN, { x: 916, y: 506, s: 1.04, lean: 12, t: .7, mouth: "grin", brow: 5, tilt: -4, L: { to: [812, 432], a: 200, hand: "flat" }, R: { to: [1046, 404], a: -40, hand: "open", th: -1 }, legs: { L: [796, 616], R: [1010, 690], bl: -1, br: -1, fl: 1, fr: 1, tip: -4 } });
  return room({ floor: 610, dado: "#d5eadf" }) + win(40, 80, 280, 250, { yard: 1 }) + win(380, 80, 280, 250, { yard: 1 }) + sun(70, 344, 210, 440) + sun(410, 344, 210, 440)
    + R(738, 100, 190, 510, "#e9bd86", 4, 5) + R(766, 136, 134, 150, "#d6eef7", 4) + N("M780 284L830 138h30L810 284Z", "#fff", .4) + E(908, 370, 8, 8, "#fff3cf") + R(714, 84, 238, 18, "#d8ab7b", 4) + R(1000, 120, 170, 150, "#d8ab7b", 5) + R(1012, 132, 146, 126, "#f8e9cc", 2, 3) + E(1085, 188, 30, 30, "#f2a58c", 0) + N("M1014 256l44 -46l30 26l24 -18l44 38Z", "#a9d3a2")
    + shadow(300, 726, 100, 14, .2) + shadow(590, 726, 94, 14, .2) + shadow(900, 730, 130, 14, .2)
    + c.L + c.legs + c.torso + c.head + c.R + E(1108, 610, 40, 40, "#ffc95c", 5) + T("M1070 604Q1108 586 1146 604M1100 571Q1122 606 1104 649", L, 3.5) + T("M1070 520Q1096 530 1106 556", "#f0a24f", 5, 'stroke-dasharray="3 13"') + T("M752 470H700M742 520H676M756 570H706", "#f0a24f", 5)
    + b.legs + b.torso + b.head + b.R + b.L
    + a.legs + a.torso + a.head + G("translate(344 440) rotate(-8)", R(-62, -62, 124, 148, "#c98f57", 6, 5) + R(-52, -48, 104, 124, "#fff", 2, 3) + R(-20, -72, 40, 18, "#c9d3d6", 4) + [0, 1, 2, 3].map((i) => R(-42, -34 + i * 26, 30, 8, "#cfc6b8", 4, 0) + [...Array([4, 2, 3, 1][i])].map((_, j) => E(0 + j * 13, -30 + i * 26, 5, 5, ["#f2a58c", "#8fb7cf", "#a9d3a2", "#ffc95c"][i], 0)).join("")).join("")) + a.L + pencil(394, 462, 38, .82) + a.R;
};
/* 서로 다른 것을 말하면서 똑같이 고개를 끄덕이는 두 아이 */
S["yes-yes"] = () => {
  const o = { y: 640, s: 1.24, d: .9, eye: "shut", mouth: "grin", brow: 4 };
  const a = kid(SKY, { ...o, x: 380, t: .45, tilt: 8, swing: -10, L: { to: [330, 582], a: 20, hand: "fist" }, R: { to: [466, 460], a: -90, hand: "fist" } });
  const b = kid(DOYUN, { ...o, x: 820, t: -.45, tilt: -8, L: { to: [734, 460], a: -90, hand: "fist" }, R: { to: [870, 582], a: 160, hand: "fist" } });
  const nod = (x, y, k) => T(`M${x} ${y}q${26 * k} 26 ${10 * k} 62M${x + 26 * k} ${y - 6}q${30 * k} 34 ${10 * k} 80`, "#f0a24f", 5);
  const bub = (x, y, k, c) => G(k < 0 ? `translate(${2 * x} 0) scale(-1 1)` : "", P(`M${x - 118} ${y}C${x - 118} ${y - 92} ${x + 118} ${y - 92} ${x + 118} ${y}C${x + 118} ${y + 62} ${x + 60} ${y + 72} ${x + 30} ${y + 72}L${x + 6} ${y + 102}L${x - 6} ${y + 74}C${x - 70} ${y + 72} ${x - 118} ${y + 56} ${x - 118} ${y}Z`, c));
  return room({ floor: 660 }) + win(470, 60, 260, 240) + board(-120, 60, 330, 230) + notice(990, 60, 240, 220) + sun(490, 314, 200, 340)
    + a.torso + a.L + a.head + b.torso + b.R + b.head + a.R + b.L
    + bub(300, 112, 1, "#fffdf6") + G("translate(300 108)", E(0, 0, 32, 32, "#ffc95c") + pop(0, 0, 8, 42, 58, 0, 360, "#f0a24f")) + bub(900, 112, -1, "#fffdf6") + G("translate(900 104)", [0, 60, 120].map((r) => G(`rotate(${r})`, T("M0 -50V50M-13 -40L0 -28L13 -40M-13 40L0 28L13 40", "#6fa9cc", 7))).join(""))
    + desk(130, 600, 940, { d: 74, h: 32, bot: 840 })
    + shadow(600, 652, 70, 12, .22) + G("translate(600 646)", P("M-44 0C-52 -40 -36 -66 -4 -66C40 -66 52 -40 48 0Z", "#fff3cf") + P("M46 -40q26 -14 22 -34", "none", 6) + P("M-26 0v-18M22 0v-18", "none") + G("translate(-22 -78) rotate(14)", P("M-34 -8C-34 -40 32 -40 32 -8C34 20 14 30 -4 30C-24 30 -36 14 -34 -8Z", "#fff3cf") + P("M-28 -24C-52 -24 -52 8 -40 18C-30 10 -28 -4 -24 -14ZM26 -24C50 -24 50 8 40 18C30 10 26 -4 22 -14Z", "#e9bd86") + T("M-18 -4q6 6 11 0M6 -4q6 6 11 0", L, 4) + E(-1, 10, 7, 5, "#4a3a34", 0) + T("M-8 18q7 6 14 0", L, 3.4)) + R(-34, -50, 40, 9, "#e9705a", 4, 3)) + T("M536 540q-14 16 -6 38M664 540q14 16 6 38", "#f0a24f", 5) + nod(246, 290, -1) + nod(958, 290, 1);
};
/* 이름 칸 앞에서 멈춘 연필 */
S["robot-name"] = () => {
  const a = kid(SKY, { x: 560, y: 560, s: 1.36, t: .2, d: .5, look: 5, lookY: 5, mouth: "slant", brow: 5, tilt: 7, L: { to: [420, 562], a: 100, hand: "flat", th: -1 }, R: { to: [742, 522], a: 130, hand: "fist", th: 1 } });
  return room({ floor: 640 }) + win(60, 60, 270, 270) + board(690, 60, 450, 230) + sun(80, 344, 200, 320)
    + a.torso + a.head
    + P("M70 500H1130L1290 840H-90Z", "#f5d3a1") + N("M110 512H520L470 540H90Z", "#fff", .35) + T("M20 610H200M930 690H1220M900 540H1000", "#e4bd84", 5)
    + N("M352 556H850L930 790H296Z", "#8a5a3c", .2) + P("M346 540H838L916 772H282Z", "#fffdf6", 5)
    + P("M452 562H610L606 586H448Z", "#a8c4d8", 0) + P("M640 556H806L822 604H648Z", "#fff6cf", 5) + [0, 1, 2, 3, 4].map((i) => N(`M${374 - i * 9} ${612 + i * 28}H${[560, 540, 556, 520, 548][i]}l-1 9H${371 - i * 9}Z`, "#cfc6b8")).join("") + P("M622 634H834L866 738H628Z", "#d6eef7", 3.5) + N("M630 736L690 668L744 712L780 690L862 736Z", "#a9d3a2") + E(796, 664, 14, 11, "#f2a58c", 0)
    + G("translate(1010 590)", shadow(6, 28, 130, 16, .2) + P("M-100 -20H92L122 24H-126Z", "#a9bac1") + P("M-126 24H122V36H-126Z", "#8ea2ab") + E(0, 0, 15, 7, "#d7e1e5", 3)) + G("translate(180 660) rotate(-12)", shadow(4, 20, 50, 10, .2) + R(-46, -22, 92, 42, "#fff", 8) + P("M-10 -22H38Q46 -22 46 -14V12Q46 20 38 20H-10Z", "#8fb7cf")) + [[232, 640], [246, 670], [220, 690]].map(([x, y]) => E(x, y, 5, 3, "#b9a9a0", 0)).join("")
    + E(712, 584, 16, 5, SHADE, 0, 'opacity=".3"') + pencil(716, 566, 30, 1.1) + a.R + a.L + sweat(672, 206, -24, 1.1) + T("M676 556l-18 -6M680 536l-14 -12", "#f0a24f", 5);
};
/* 작은 실내화 주머니에 큰 신발을 넣으려 애쓰는 도윤 */
S["small-bag"] = () => {
  const a = kid(DOYUN, { x: 488, y: 590, s: 1.26, t: .5, d: .4, lean: 5, look: 4, mouth: "wavy", eye: "shut", brow: -2, browTilt: -5, L: { to: [566, 566], a: 10, hand: "fist" }, R: { to: [672, 344], a: 40, hand: "flat", th: 1 } });
  const cub = (x, y) => R(x, y, 120, 92, "#c99a68", 3) + N(`M${x + 2} ${y + 2}h116v14h-116Z`, "#8a5a3c", .22), sh = (x, y, c) => at(x, y, 0, P("M-40 0V-24Q-38 -34 -26 -34H-14Q-2 -32 6 -22Q34 -20 40 -6V0Z", "#fff") + N("M-38 -7H38V-2H-38Z", c) + P("M-34 -32Q-22 -22 -8 -30Z", c, 2.6), .9);
  return room({ floor: 660, wall: "#fbeed8", dado: false }) + win(40, 70, 230, 280) + sun(60, 364, 170, 340)
    + R(700, 60, 460, 422, "#e0b27e", 6, 5) + [0, 1, 2].map((c) => [0, 1, 2, 3].map((r) => cub(724 + c * 142, 80 + r * 100)).join("")).join("")
    + [[0, 0, "#f2a58c"], [1, 0, "#8fb7cf"], [2, 0, "#a9d3a2"], [0, 1, "#ffc95c"], [2, 1, "#c9b6dd"], [1, 2, "#a9d3a2"], [2, 3, "#f2a58c"], [1, 3, "#8fb7cf"]].map(([c, r, f]) => sh(764 + c * 142, 170 + r * 100, f) + sh(792 + c * 142, 170 + r * 100, f)).join("")
    + a.torso + a.head + desk(180, 590, 860, { d: 66, h: 30, bot: 850, c: "#f5d3a1" })
    + shadow(660, 634, 120, 14, .22)
    + G("translate(664 508) rotate(14)", P("M-62 40C-66 -20 -60 -60 -66 -128C-70 -164 -40 -170 -20 -160C4 -150 34 -160 48 -150C70 -130 60 -90 66 -40C70 0 70 30 62 44Z", "#fffdf6", 5) + P("M-66 -128C-70 -164 -40 -170 -20 -160C4 -150 34 -160 48 -150C40 -134 -30 -126 -66 -128Z", "#8fb7cf", 4) + P("M-88 44C-74 -10 -78 -70 -66 -128L-56 -128C-56 -60 -50 0 -52 44Z", "#5d9bc4") + T("M-20 -96L44 -104M-18 -70L48 -78M-16 -44L52 -52M-20 -96L48 -78M-18 -70L52 -52", L, 4))
    + P("M752 520C800 520 812 560 806 600C804 650 830 676 822 700C812 724 786 706 790 676C796 640 786 600 750 552", "none", 9) + P("M752 520C800 520 812 560 806 600C804 650 830 676 822 700C812 724 786 706 790 676C796 640 786 600 750 552", "none", 3, 'style="stroke:#f2a58c"')
    + P("M566 500C574 530 556 566 552 596C550 624 562 636 584 636H738C760 636 770 624 768 596C764 566 748 530 756 500C730 512 700 504 660 510C620 504 592 512 566 500Z", "#ffe08a", 5) + P("M558 488C590 502 620 492 660 500C700 492 732 502 762 488C770 500 766 514 756 520C730 530 700 522 660 530C620 522 592 530 566 520C554 512 552 500 558 488Z", "#f7bfa4", 5) + T("M600 530L596 552M640 532L638 562M690 532L692 556M728 530L732 550", L, 3) + [0, 72, 144, 216, 288].map((r) => E(652, 584, 9, 9, "#fff", 3, `transform="rotate(${r} 652 596)"`)).join("") + E(652, 596, 7, 7, "#f2a58c", 3) + R(704, 576, 32, 30, "#a8d8ea", 3, 3, 'stroke-dasharray="6 5" transform="rotate(8 720 591)"') + T("M572 623H750", "#fff", 3, 'stroke-dasharray="8 7"')
    + a.L + a.R + sweat(388, 262, 20) + sweat(604, 236, -26);
};
/* 현장체험학습에서 돌아와 배낭 옆에서 쪽지를 읽는 하늘 */
S["note-back"] = () => {
  const a = kid(SKY, { x: 610, y: 600, s: 1.32, t: -.2, d: .4, look: -4, lookY: 5, mouth: "smile", brow: 5, tilt: -5, L: { to: [462, 484], a: -10, hand: "fist" }, R: { to: [742, 420], a: -80, hand: "point" } });
  return room({ floor: 660 }) + board(-60, 60, 340, 230) + win(420, 60, 330, 260) + notice(860, 60, 280, 236) + sun(450, 334, 240, 330)
    + a.torso + a.head + G("translate(650 226) rotate(22)", P("M0 0C-22 -16 -18 -44 6 -54C26 -36 24 -12 0 0Z", "#a9d3a2") + T("M0 6L5 -40", L, 3))
    + desk(120, 580, 960, { d: 80, h: 32, bot: 840 })
    + shadow(260, 634, 140, 16, .22) + G("translate(260 0)", P("M-96 420C-122 440 -122 590 -100 616H-70V420Z", "#e58f76") + P("M96 420C122 440 122 590 100 616H70V420Z", "#e58f76") + P("M-30 356C-30 318 30 318 30 356", "none", 9) + P("M-92 620C-104 520 -100 400 -76 370C-50 344 50 344 76 370C100 400 104 520 92 620Q0 636 -92 620Z", "#f2a58c", 5) + P("M-84 404C-60 440 60 440 84 404C92 440 92 456 90 470C50 500 -50 500 -90 470C-92 456 -92 440 -84 404Z", "#f7bfa4") + R(-14, 470, 28, 34, "#ffe9a6", 5) + P("M-62 530H62V604Q0 614 -62 604Z", "#f7bfa4") + T("M-54 544H54", L, 3))
    + G("translate(262 352) rotate(-7)", P("M-116 0C-110 -22 -60 -26 0 -26C60 -26 110 -22 116 0C80 16 -80 16 -116 0Z", "#fff3cf") + P("M-62 -14C-62 -78 62 -78 62 -14C30 -4 -30 -4 -62 -14Z", "#fff3cf") + P("M-63 -26C-30 -14 30 -14 63 -26L62 -10C30 0 -30 0 -62 -10Z", "#6fbf95", 3))
    + G("translate(-22 0)", shadow(424, 632, 36, 8, .2) + R(406, 500, 36, 24, "#5d9bc4", 5) + R(398, 520, 52, 110, "#a8d8ea", 12) + R(399, 560, 50, 26, "#fff", 0, 3))
    + shadow(880, 634, 130, 12, .2) + P("M770 628L786 598H974L990 628Z", "#fff") + N("M806 606h60l-3 6h-60ZM804 616h54l-2 5h-54ZM890 606h60l2 6h-62ZM890 616h50l2 5h-52Z", "#cfc6b8") + P("M880 598V628", "none", 3) + pencil(1010, 634, -72, .8)
    + a.L + G("translate(518 484) rotate(-7)", R(-60, -78, 124, 112, "#fff3a8", 4, 5) + lines(-36, -56, 84, 4, 21, "#c5ab78"))+ P("M446 500C442 488 454 482 464 484L480 486C490 490 488 502 478 502L460 506Z", SKIN) + a.R + pop(748, 352, 5, 22, 42, 240, 370);
};
/* 신문을 들고 질문을 받는 하늘. 마이크는 연필이다 */
S["asked-kid"] = () => {
  const a = kid(SKY, { x: 400, y: 500, s: 1.12, t: .55, mouth: "talk", brow: 5, L: { to: [304, 424], a: -10, hand: "fist" }, R: { to: [484, 420], a: 200, hand: "fist", th: 1 }, legs: { L: [362, 700], R: [438, 700] } });
  const b = kid(NARI, { x: 696, y: 530, s: .98, t: -.75, lean: -5, mouth: "oh", eye: "wide", brow: 6, L: { to: [566, 366], a: 210, hand: "fist", th: -1 }, R: { to: [734, 500], a: 100, hand: "flat" }, legs: { L: [664, 706], R: [732, 706], fl: -1, fr: -1 } });
  const w = (who, x, o) => kid(who, { x, y: 850, s: 1.06, view: "back", back: 1, ...o });
  const c = w(JUN, 160, { L: { to: [84, 850] }, R: { to: [236, 850] } }), d = w(MINJI, 960, { L: { to: [884, 850] }, R: { to: [1070, 560], a: -84, hand: "open", th: 1 } }), e = w(DOYUN, 570, { y: 930, L: { to: [494, 930] }, R: { to: [646, 930] } });
  const news = R(-86, -58, 172, 132, "#fffdf6", 3, 5) + R(-72, -46, 144, 20, "#a8c4d8", 4, 0) + R(-72, -16, 64, 52, "#ffe9a6", 2, 3) + N("M-70 34l20 -26l16 14l10 -8l14 20Z", "#a9d3a2") + lines(6, -14, 66, 5, 14, "#cfc6b8", 6) + lines(-72, 48, 140, 2, 12, "#cfc6b8", 6) + T("M0 -20V70", "#d9cfbf", 0);
  return room({ floor: 620 }) + board(230, 60, 640, 270) + win(30, 80, 150, 240) + notice(930, 70, 230, 230)
    + shadow(400, 720, 110, 14, .2) + shadow(696, 724, 96, 14, .2)
    + a.legs + a.torso + a.head + G("translate(394 424) rotate(-3)", news) + a.L + a.R
    + b.legs + b.torso + b.head + pencil(604, 396, -52, 1.1) + b.R + b.L
    + [c, d, e].map((k) => k.torso + k.L + k.R + k.head).join("");
};
const b = await chromium.launch({ channel: "msedge" }); const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
fs.mkdirSync(out, { recursive: true });
for (const [id, f] of Object.entries(S)) {
  if (only.length && !only.includes(id)) continue;
  warn.length = 0; const svg = f(); if (warn.length) console.log(id, warn.join(", "));
  await p.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${svg}</svg>`); await p.screenshot({ path: `${out}/${id}.png` });
}
await b.close();
