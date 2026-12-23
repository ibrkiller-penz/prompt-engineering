// 중등 v2 삽화 도우미. 고등판(scripts/art-highv2/draw.mjs)의 갈색 윤곽선과 파스텔 색을 잇고, 사람을 더 자연스럽게 그린다.
// 사람 좌표: 목 아래(0,0), 어깨 y=30, 조끼 끝 y=236, 발 y=560. 팔은 손이 갈 곳만 주면 팔꿈치를 계산한다.
let L = "#6b4a35", LW = 3.4, uid = 0;
/** 배경은 옅고 가는 선으로 */
export const bg = (f) => { const a = L, b = LW; L = "#b7967a"; LW = 2.4; const r = f(); L = a; LW = b; return r; };
export const P = (d, f = "none", w = LW, x = "") => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
export const N = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
export const S1 = (d, c, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
export const R = (x, y, w, h, f, r = 6, sw = LW, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${sw ? L : "none"}" stroke-width="${sw}" ${e}/>`;
export const O = (x, y, a, b, f, sw = LW, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${sw ? L : "none"}" stroke-width="${sw}" ${e}/>`;
export const G = (t, s) => `<g transform="${t}">${s}</g>`;
export const at = (x, y, a, s) => G(`translate(${x} ${y}) rotate(${a})`, s);
/** 색을 칠한 뒤 안쪽에만 그늘을 넣고 윤곽선을 긋는다 */
export const C = (d, f, inner, w = LW) => { const i = "c" + ++uid; return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${f}"/><g clip-path="url(#${i})">${inner}</g>` + P(d, "none", w); };
export const grad = (c1, c2, x2 = 0, y2 = 1) => { const i = "g" + ++uid; return [`<linearGradient id="${i}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`, `url(#${i})`]; };
/** 글자 대신 쓰는 회색 줄 */
export const lines = (x, y, w, n, gap, c = "#cfc8bd", h = 6) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w * [1, .86, .94, .62, .9, .7][i % 6]}" height="${h}" rx="${h / 2}" fill="${c}"/>`).join("");
export const poly = (a) => "M" + a.map((p) => p.map((v) => +v.toFixed(1)).join(" ")).join("L") + "Z";
export const shadow = (x, y, a, b = 12, o = .18) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#7a5a3c" opacity="${o}"/>`;

export const SKIN = "#fcdfc6", SK2 = "#f3c5a6", NAVY = "#4c5d88", NAVY2 = "#3e4d73", WH = "#fffdf8", WH2 = "#dfe3ee", GREY = "#8f95a3", GREY2 = "#7b8190";

/* ---------- 팔다리 ---------- */
const bend = (s, e, h, k = .42) => { const a = [], L2 = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], p = L2(e, s, k), q = L2(e, h, k); for (let i = 0; i <= 8; i++) a.push(L2(s, p, i / 8)); for (let i = 1; i <= 10; i++) { const t = i / 10; a.push(L2(L2(p, e, t), L2(e, q, t), t)); } for (let i = 1; i <= 8; i++) a.push(L2(q, h, i / 8)); return a; };
/** 가운데 선을 따라 굵기가 변하는 모양. from~to 는 길이 비율 */
export const tube = (pts, w1, w2, fill, shade, { from = 0, to = 1, side = 1, cap = true } = {}) => {
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const T = len.at(-1);
  const q = pts.map((p, i) => ({ p, u: len[i] / T, i })).filter((o) => o.u >= from - .001 && o.u <= to + .03);
  const nor = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const off = (k) => q.map((o) => { const n = nor(o.i), w = (w1 + (w2 - w1) * o.u) / 2 * k; return [o.p[0] + n[0] * w, o.p[1] + n[1] * w]; });
  const a = off(1), b = off(-1).reverse(), r = w1 / 2, f = (p) => p.map((v) => +v.toFixed(1)).join(" ");
  const d = "M" + a.map(f).join("L") + "L" + b.map(f).join("L") + (cap ? `A${r} ${r} 0 0 0 ${f(a[0])}Z` : "Z");
  return C(d, fill, shade ? N("M" + off(side).map(f).join("L") + "L" + off(side * .35).reverse().map(f).join("L") + "Z", shade) : "");
};
/* ---------- 손: 손목이 (0,0), 손끝이 +x, 엄지는 위(-y) ---------- */
const uni = (a, f = SKIN) => a.map(([d, w]) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/>`).join("") + a.map(([d, w]) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const fin = (d) => S1(d, L, 2.2, .75);
export const HANDS = {
  open: () => uni([["M-4 0L20 0", 27], ["M22 -9L46 -17", 9], ["M26 -3L54 -6", 9.5], ["M26 4L52 6", 9], ["M22 10L43 17", 8.5], ["M8 -8L22 -28", 10]]),
  rest: () => uni([["M-4 0L18 0", 26], ["M20 -9Q36 -10 44 -1", 9], ["M22 -2Q40 -2 48 7", 9.5], ["M20 5Q36 6 43 14", 9], ["M8 -9L24 -20", 9.5]]) + fin("M27 -5q8 0 14 5M26 3q8 1 13 6"),
  flat: () => uni([["M-4 0L18 0", 26], ["M20 -9L42 -9", 9], ["M22 -3L48 -3", 9.5], ["M22 4L46 4", 9.5], ["M20 10L38 10", 9]]) + fin("M26 -6h14M27 .5h16M26 7h12"),
  point: () => uni([["M-4 0L18 1", 27], ["M18 -8L55 -11", 10], ["M20 2L30 2", 12], ["M18 9L26 9", 11]]) + uni([["M6 -4Q18 -12 30 0", 9]]) + fin("M23 6h9"),
  fist: () => uni([["M-4 0L20 0", 30]]) + fin("M22 -10q12 0 12 2M20 -3h14M20 5h13") + uni([["M8 -12Q22 -14 27 -2", 9]]),
  pen: (c = "#f2a58c") => uni([["M-4 2L18 4", 27], ["M20 13Q32 15 37 9", 11], ["M20 5Q34 7 42 6", 11]]) + S1("M-32 -24L52 5", L, 11) + S1("M-32 -24L52 5", c, 5.5) + P("M52 1.5L66 10L50 9Z", "#fbe6cf", 2.4) + S1("M64 9.4L66 10", "#3b3030", 3.4) + uni([["M14 -9Q34 -15 47 -2", 9.5]]) + uni([["M8 0Q24 3 41 6", 9.5]]),
  none: () => "",
};
/** 종이나 물건 앞으로 나온 엄지 */
export const thumb = (x, y, a, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, uni([["M0 0L20 0", 12]]) + S1("M19 -2q5 1 4 4", "#e0a688", 2));
/** 물건을 감싼 네 손가락(물건 위에 얹는다). 손가락은 +x 쪽으로 */
export const wrap = (x, y, a, s = 1, f = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * f})`, uni([["M-2 -12L-2 14", 18]]) + [15, 5, -5, -15].map((v, i) => uni([[`M2 ${v}L${[22, 27, 29, 26][i]} ${v}`, 9.5]])).join("") + N("M-8 -14h14v32h-14Z", SKIN));

/* ---------- 얼굴과 머리 ---------- */
const HAIR = { seoyun: ["#3a343d", "#5d5563"], dohyun: ["#8a5a3c", "#ab7a55"], pony: ["#4a3530", "#6e5247"], short: ["#3b3638", "#5b5456"], long: ["#5b4034", "#7f5e4c"], glass: ["#40383a", "#625759"], crop: ["#59463c", "#7a6455"] };
const curls = [[-60, -14, 19], [-66, -36, 20], [-54, -62, 22], [-32, -82, 22], [-6, -90, 23], [22, -88, 22], [46, -72, 22], [62, -48, 21], [64, -22, 18]];
const curlF = [[-46, -40, 19], [-24, -48, 20], [2, -46, 20], [26, -50, 19], [46, -40, 17]];
const blob = (a, f) => a.map(([x, y, r]) => O(x, y, r + LW * .5, r + LW * .5, L, 0)).join("") + a.map(([x, y, r]) => O(x, y, r - LW * .5, r - LW * .5, f, 0)).join("");
const smile = { dohyun: 1, short: 1, glass: 1, crop: 1 };
/** who: 머리 모양. t: 옆으로 돌린 정도(-1.2~1.2), v: 숙인 정도(-1~1), eyes, mouth, brow, hot: 얼굴이 달아오름 */
export const head = (o) => { const { who = "seoyun", t = 0, v = 0, eyes = "open", mouth = "smile", brow = 0, worry = 0, hot = 0, look = 0, back = 0 } = o;
  const [h1, h2] = HAIR[who], boy = smile[who], fx = t * 17, fy = v * 9, far = Math.min(1, 1 - Math.abs(t) * .28);
  const shine = (d) => S1(d, h2, 6, .8);
  if (back) {
    if (who === "dohyun") return O(-60, 10, 10, 14, SKIN) + O(60, 10, 10, 14, SKIN) + blob([...curls, ...curlF, [-46, 0, 26], [-20, 6, 28], [10, 6, 28], [42, 0, 26], [-34, 30, 20], [-8, 36, 20], [20, 34, 20], [40, 24, 17], [0, -56, 40], [0, -26, 44], [-34, -30, 30], [34, -30, 30]], h1) + S1("M-40 -50q12 -14 24 0M4 -60q14 -12 24 2M-20 -14q12 -12 22 0M24 -14q10 -10 20 0M-30 16q12 -10 20 2", h2, 4, .8);
    if (who === "pony") return O(-60, 10, 10, 14, SKIN) + O(60, 10, 10, 14, SKIN) + C("M-66 6C-84 -112 84 -112 66 6C62 48 30 56 0 56C-30 56 -62 48 -66 6Z", h1, shine("M-44 -46Q0 -78 44 -46")) + C("M-16 -34C-40 0 -34 90 -8 128C22 100 40 20 16 -34Z", h1, shine("M-6 0Q-12 40 -4 84")) + R(-18, -44, 36, 15, "#f2a58c", 7);
    if (who === "long") return C("M-70 -10C-86 -112 86 -112 70 -10C78 50 84 110 72 150Q0 172 -72 150C-84 110 -78 50 -70 -10Z", h1, shine("M-46 -44Q0 -74 46 -44") + S1("M-30 40V150M4 50V156M36 40V150", h2, 3, .5));
    if (who === "seoyun") return C("M-72 -10C-86 -112 86 -112 72 -10C82 30 82 52 72 66Q0 84 -72 66C-82 52 -82 30 -72 -10Z", h1, shine("M-46 -44Q0 -74 46 -44"));
    return O(-60, 10, 10, 14, SKIN) + O(60, 10, 10, 14, SKIN) + C("M-64 10C-84 -112 84 -112 64 10C60 44 40 52 0 54C-40 52 -60 44 -64 10Z", h1, shine("M-44 -46Q0 -78 44 -46"));
  }
  const b = who === "seoyun" ? C(`M-74 -20C-86 -114 86 -114 74 -20C84 20 86 46 74 66Q56 74 40 70L-40 70Q-56 74 -74 66C-86 46 -84 20 -74 -20Z`, h1, N("M-60 0H60V90H-60Z", "#2a252d", .55))
    : who === "long" ? C("M-72 -20C-84 -112 84 -112 72 -20C82 40 88 110 78 150Q50 162 36 150L-36 150Q-54 162 -78 150C-88 110 -82 40 -72 -20Z", h1, N("M-56 0H56V170H-56Z", "#3d2a22", .5))
    : who === "pony" ? G(`scale(${t < 0 ? 1 : -1} 1) translate(${Math.abs(t) * 58} -34)`, C("M-6 -20C40 -30 62 14 54 66C52 90 40 108 26 118C28 84 10 44 -14 22Z", h1, S1("M14 -4Q42 24 38 74", h2, 5, .8))): "";
  const ear = (sx) => sx * t > .3 ? "" : O(sx * 61 - t * 12, 12 + fy * .5, 10, 14, SKIN) + S1(`M${sx * 61 - t * 12 - 3} 7q6 3 2 11`, "#dfa587", 2.4);
  const cr = blob([[-50 + t * 4, -10, 20], [50 + t * 4, -10, 20], [0, -30, 58]], h1);
  const f = "M-60 -20C-63 18 -54 48 " + `${-24 + t * 9} 66Q${t * 13} 82 ${24 + t * 9} 66C54 48 63 18 60 -20C58 -96 -58 -96 -60 -20Z`;
  const red = hot ? R(-80, -90, 160, 190, "#f0785f", 0, 0, 'opacity=".26"') + O(fx, 40 + fy, 56, 32, "#f0785f", 0, 'opacity=".25"') : "";
  const face = C(f, SKIN, red + O(-36 + fx, 34 + fy, 13, 8, hot ? "#ee6f58" : "#f7ae9b", 0, 'opacity=".75"') + O(36 + fx, 34 + fy, 13, 8, hot ? "#ee6f58" : "#f7ae9b", 0, 'opacity=".75"') + (boy ? "" : N("M-70 -60H70V-14Q0 -26 -70 -14Z", SK2, .7)));
  const eye = (sx) => {
    const x = sx * 27 + fx, y = 8 + fy, k = sx * t > 0 ? far : 1, dk = "#33262b", e = eyes;
    const g = e === "happy" ? S1("M-11 4Q0 -11 11 4", dk, 4.4) : e === "down" ? S1("M-11 -1Q0 9 11 -1", dk, 4.4) + S1(sx < 0 ? "M-10 1l-4 4" : "M10 1l4 4", dk, 2.6) : e === "low" ? O(look, 4, 8.4, 8.6, dk, 0) + O(look, 8, 5, 4, "#7a5648", 0) + O(look + 3, 1, 2.6, 2.6, "#fff", 0) + S1("M-12 -2Q0 -9 12 -2", dk, 4.4) + (boy ? "" : S1(sx < 0 ? "M-12 -2l-4 -2" : "M12 -2l4 -2", dk, 3)) : e === "squint" ? S1(sx < 0 ? "M-9 -7L8 1L-9 9" : "M9 -7L-8 1L9 9", dk, 4.4)
      : (e === "wide" ? O(0, 0, 13, 15, "#fff", 2.2) + O(look, 0, 7, 9, dk, 0) + O(look + 2.5, -3.5, 2.6, 3, "#fff", 0) : O(look, 1, 8.6, 12, dk, 0) + O(look, 6, 5.4, 5.4, "#7a5648", 0) + O(look + 3, -4, 3.1, 3.8, "#fff", 0) + S1("M-11 -6Q0 -17 12 -6", dk, 4) + (boy ? "" : S1(sx < 0 ? "M-11 -6l-4 -3" : "M12 -6l4 -3", dk, 3)));
    return G(`translate(${x} ${y}) scale(${k} 1)`, g) + S1(`M${x - 12 * k} ${-17 + fy - brow - sx * -worry * 0 + (sx < 0 ? worry : -worry)}Q${x} ${-23 + fy - brow} ${x + 12 * k} ${-17 + fy - brow + (sx < 0 ? -worry : worry)}`, h1 === "#3a343d" ? "#4a4048" : h1, 4);
  };
  const mx = fx * 1.08, my = 43 + fy;
  const mm = { smile: S1(`M${mx - 12} ${my}Q${mx} ${my + 11} ${mx + 12} ${my}`, L, 3.6), big: C(`M${mx - 17} ${my - 5}Q${mx} ${my - 1} ${mx + 17} ${my - 5}Q${mx + 14} ${my + 18} ${mx} ${my + 18}Q${mx - 14} ${my + 18} ${mx - 17} ${my - 5}Z`, "#b94f4a", N(`M${mx - 20} ${my - 8}h40v8q-20 5 -40 0Z`, "#fff") + O(mx, my + 17, 10, 7, "#f08f86", 0), 3), talk: C(`M${mx - 10} ${my - 2}Q${mx} ${my - 5} ${mx + 10} ${my - 2}Q${mx + 7} ${my + 13} ${mx} ${my + 13}Q${mx - 7} ${my + 13} ${mx - 10} ${my - 2}Z`, "#b94f4a", O(mx, my + 13, 7, 5, "#f08f86", 0), 3), o: O(mx, my + 5, 7, 9, "#b94f4a", 3), wavy: S1(`M${mx - 13} ${my + 5}q6 -8 12 -2t13 -2`, L, 3.6), flat: S1(`M${mx - 8} ${my + 3}h16`, L, 3.6), sad: S1(`M${mx - 10} ${my + 7}Q${mx} ${my - 3} ${mx + 10} ${my + 7}`, L, 3.6), hot: C(`M${mx - 17} ${my - 4}Q${mx} ${my - 10} ${mx + 17} ${my - 4}Q${mx + 16} ${my + 20} ${mx} ${my + 20}Q${mx - 16} ${my + 20} ${mx - 17} ${my - 4}Z`, "#a8403e", "", 3) + P(`M${mx - 9} ${my + 10}Q${mx} ${my + 4} ${mx + 9} ${my + 10}V${my + 21}Q${mx} ${my + 34} ${mx - 9} ${my + 21}Z`, "#f28f86", 2.6) };
  const nose = S1(`M${fx * 1.25 - (t < 0 ? -2 : 2)} ${23 + fy}q${t < 0 ? -4 : 4} 4 ${t < 0 ? 1 : -1} 6`, "#cf9273", 3);
  const s = t * 9, by = v * 6;
  const bang = `M${-66} 4C-80 -52 -54 -96 0 -97C54 -96 80 -52 66 4C62 -10 58 -22 ${52 + s} ${-34 + by}Q${46 + s} ${-20 + by} ${35 + s} ${-13 + by}Q${36 + s} ${-26 + by} ${31 + s} ${-36 + by}Q${20 + s} ${-18 + by} ${3 + s} ${-13 + by}Q${7 + s} ${-26 + by} ${4 + s} ${-37 + by}Q${-10 + s} ${-18 + by} ${-29 + s} ${-12 + by}Q${-25 + s} ${-26 + by} ${-27 + s} ${-36 + by}Q${-40 + s} ${-24 + by} ${-51 + s} ${-14 + by}Q-60 -8 -66 4Z`;
  let top;
  if (who === "seoyun" || who === "long") {
    const len = who === "long" ? 96 : 58, lock = (q) => C(`M${q * 66} -24C${q * 78} 8 ${q * 78} ${len - 24} ${q * 66} ${len}C${q * 56} ${len - 18} ${q * 50} 26 ${q * 53 + s * .6} -20Z`, h1, "");
    top = lock(-1) + lock(1) + C(bang, h1, shine(`M${-44 + s} -58Q${s} -84 ${44 + s} -58`)) + (who === "seoyun" ? at(44 + s * 1.2 - (t > .5 ? 86 : 0), -40, t > .5 ? -58 : 58, R(-17, -5.5, 34, 11, "#ffd34d", 5.5, 3)) : "");
  } else if (who === "pony") top = C(bang.replace("M-66 4", "M-64 0"), h1, shine(`M${-44 + s} -58Q${s} -84 ${44 + s} -58`));
  else if (who === "dohyun") top = blob([...curls, ...curlF.map(([x, y, r]) => [x + s, y + by, r]), [0, -62, 40], [-32, -58, 26], [32, -58, 26]], h1) + S1(`M${-50 + s} -44q10 -14 22 -2M${-16 + s} -52q12 -14 24 0M${18 + s} -54q12 -12 22 2M-34 -78q12 -10 22 0M12 -82q14 -8 24 4`, h2, 4.4, .85);
  else {
    const part = who === "crop" ? -1 : 1;
    top = G(`scale(${part} 1)`, C(`M-63 6C-82 -50 -58 -102 2 -102C60 -102 82 -50 63 6C60 -8 58 -20 52 -34C44 -26 30 -26 20 -32C22 -26 20 -20 16 -17C2 -22 -12 -28 -20 -40C-30 -28 -42 -24 -52 -22C-58 -14 -60 -6 -63 6Z`, h1, shine("M-42 -62Q0 -88 42 -64")));
  }
  const gl = who === "glass" ? `<g fill="#fff" fill-opacity=".25" stroke="#4d5a68" stroke-width="4"><rect x="${-27 + fx - 19 * (t < 0 ? far : 1)}" y="${-8 + fy}" width="${38 * (t < 0 ? far : 1)}" height="32" rx="13"/><rect x="${27 + fx - 19 * (t > 0 ? far : 1)}" y="${-8 + fy}" width="${38 * (t > 0 ? far : 1)}" height="32" rx="13"/><path d="M${-7 + fx} ${5 + fy}h14" fill="none"/></g>` : "";
  if (o.part === 'back') return who === 'long' ? b : ''; return (who === 'long' ? '' : b) + (boy || who === "pony" ? cr : "") + ear(-1) + ear(1) + face + nose + mm[mouth] + eye(-1) + eye(1) + gl + top;
};

/* ---------- 몸 ---------- */
const ROLLED = { dohyun: 1 };
/** 사람. x,y 는 목 아래 자리. arms[i].to 는 화면 좌표. lower: skirt|pants|null */
export const person = (o) => {
  const { x, y, s = 1, r = 0, who, t = 0, tilt = 0, tw = t * .5, lower = null, back = 0, bagpack } = o, a = r * Math.PI / 180;
  const loc = ([px, py]) => { const dx = (px - x) / s, dy = (py - y) / s; return [dx * Math.cos(a) + dy * Math.sin(a), -dx * Math.sin(a) + dy * Math.cos(a)]; };
  const g = (q) => G(`translate(${x} ${y}) rotate(${r}) scale(${s})`, q), m = tw * 12, vest = o.vest ?? NAVY;
  const legs = lower === "pants" ? C("M-60 226L-58 300L-52 540H-10L0 320L10 540H52L58 300L60 226Z", GREY, N("M-60 220H60V262Q0 280 -60 262ZM-16 300L-12 560H-26L-24 300ZM40 240L36 560H60V240Z", GREY2, .7)) + shoe(-31, 548, t) + shoe(31, 548, t)
    : lower === "skirt" ? [-1, 1].map((q) => P(`M${q * 28 - 15} 330L${q * 28 - 12} 545H${q * 28 + 12}L${q * 28 + 15} 330Z`, SKIN) + C(`M${q * 28 - 13.5} 452L${q * 28 - 13} 548H${q * 28 + 13}L${q * 28 + 13.5} 452Z`, "#56648a", "")).join("") + shoe(-29, 548, t) + shoe(29, 548, t) + C("M-58 224H58L84 362Q0 378 -84 362Z", GREY, N("M-60 220H60V250Q0 266 -60 250Z", GREY2, .8) + S1("M-40 240L-56 366M-14 240L-20 372M14 240L20 372M40 240L56 366", GREY2, 3)) : "";
  const neck = C("M-18 -34V6Q0 24 18 6V-34Z", SKIN, N("M-20 -36H20V-14Q0 2 -20 -14Z", SK2));
  const shirt = P("M-22 -4C-44 6 -66 10 -76 30L-64 100L-60 238H60L64 100L76 30C66 10 44 6 22 -4Q0 16 -22 -4Z", WH);
  const hem = `M-60 236Q0 246 60 236`;
  const vs = back ? "M-26 2L-58 14C-52 40 -56 70 -63 94L-60 236Q0 246 60 236L63 94C56 70 52 40 58 14L26 2Q0 10 -26 2Z" : `M-28 2L-58 14C-52 40 -56 70 -63 94L-60 236Q0 246 60 236L63 94C56 70 52 40 58 14L28 2L${m} 92Z`;
  const vestS = C(vs, vest, N("M-70 60C-50 120 -50 180 -56 250H-74V60ZM74 60C38 110 34 190 40 250H74Z", NAVY2, .75) + S1("M-62 222Q0 233 62 222", "#dfe7f5", 4) + (back ? "" : S1(`M-34 2L${m} 104L34 2`, "#dfe7f5", 4)) + S1("M-30 150q10 14 26 16M34 160q-8 10 -18 12", NAVY2, 3));
  const collar = back ? P("M-25 -8Q0 8 25 -8L30 8Q0 24 -30 8Z", WH) : P(`M-20 -12L-34 6L-17 38L${m} 16Z`, WH) + P(`M20 -12L34 6L17 38L${m} 16Z`, WH);
  const btn = back ? "" : S1(`M${m} 18V84`, "#c9cdd8", 2.4) + O(m, 42, 2.6, 2.6, "#b9bfcc", 0) + O(m, 64, 2.6, 2.6, "#b9bfcc", 0);
  const strap = bagpack ? P("M-58 14C-46 60 -46 100 -60 140L-46 146C-32 100 -32 50 -42 8Z", bagpack) + P("M58 14C46 60 46 100 60 140L46 146C32 100 32 50 42 8Z", bagpack) : "";
  const hs = o.hs ?? 1.04, hx = (o.hx ?? 0) + t * 5, hy = -88 + (o.hy ?? 0) + (o.v > 0 ? o.v * 6 : 0);
  const api = {
    pack: bagpack ? g(C("M-86 30Q-90 10 -60 6H60Q90 10 86 30L90 190Q88 214 60 214H-60Q-88 214 -90 190Z", bagpack, N("M-100 150H100V220H-100Z", "#7a5a3c", .15))) : "",
    legs: g(legs), torso: g(neck + shirt + btn + vestS + collar + strap),
    hairBack: back ? '' : g(G(`translate(${hx} ${hy}) rotate(${tilt} 0 60) scale(${hs})`, head({ ...o, part: 'back' }))),
    head: g(G(`translate(${hx} ${hy}) rotate(${tilt} 0 60) scale(${hs})`, head(o))),
    arm: (i) => {
      const q = o.arms[i]; if (!q) return ""; const sx = i ? 1 : -1, S = [sx * 64, 42], H = loc(q.to), k = q.k ?? 1; let l1 = 108 * k, l2 = 100 * k;
      const dx = H[0] - S[0], dy = H[1] - S[1], D = Math.hypot(dx, dy); if (D > l1 + l2 - 1) { if (D > (l1 + l2) * 1.03) console.log("팔이 짧다", o.who, i, (D / (l1 + l2)).toFixed(2)); const f = D / (l1 + l2 - 1) * 1.002; l1 *= f; l2 *= f; }
      if (D < Math.abs(l1 - l2) + 6) l2 = l1 = Math.max(D * .8, 60);
      const A = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D)))), b = Math.atan2(dy, dx) + A * (q.bend ?? (sx * dx > 40 || dy < -10 ? sx : -sx)), E = [S[0] + l1 * Math.cos(b), S[1] + l1 * Math.sin(b)];
      const kk = !ROLLED[who] && D < .8 * (l1 + l2) ? .66 : .42; let pts = bend(S, E, H, kk), cross = E[0] * sx < 80, ang = Math.atan2(H[1] - E[1], H[0] - E[0]) * 180 / Math.PI, ha = q.ha != null ? q.ha - r : ang, w = q.w ?? 1, side = q.side ?? (Math.cos(b) > 0 ? 1 : -1);
      let seam = "";
      if (!q.behind && !cross) { // 조끼 어깨끈이 소매 위로 오게. 팔이 조끼 옆선에서 벗어나는 데까지만 긋는다
        const c = []; let out = 0; for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t, X = u ** 3 * 58 + 3 * u * u * t * 52 + 3 * u * t * t * 56 + t ** 3 * 62, Y = u ** 3 * 14 + 3 * u * u * t * 40 + 3 * u * t * t * 70 + t ** 3 * 92; if (Y > 38 && Math.min(...pts.map((p) => Math.hypot(p[0] * sx - X, p[1] - Y))) > 25 * w) { out = 1; break; } c.push([X, Y]); }
        if (!out) cross = true; else seam = G(`scale(${sx} 1)`, N(poly([[30, 7], ...c, [36, c.at(-1)[1]]]), vest) + P("M" + c.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L"), "none") + (bagpack ? P("M58 14C46 60 46 100 60 140L46 146C32 100 32 50 42 8Z", bagpack) : ""));
      }
      if (cross) { S[0] = sx * 70; S[1] = 45; pts = bend(S, E, H, kk); }
      const dir = Math.atan2(H[1] - E[1], H[0] - E[0]);
      const hd = G(`translate(${H[0]} ${H[1]}) rotate(${ha}) scale(${q.hs ?? 1.08} ${(q.hs ?? 1.08) * (q.f ?? 1)})`, HANDS[q.hand ?? "rest"](q.pen));
      const cuffAt = (u, W) => { const n = Math.min(pts.length - 2, Math.round(u * (pts.length - 1))), p = pts[n], z = pts[n + 1], an = Math.atan2(z[1] - p[1], z[0] - p[0]) * 180 / Math.PI; return at(p[0], p[1], an, R(-7, -W / 2, 15, W, WH, 4)); };
      const roll = ROLLED[who];
      const armS = roll ? tube(pts, 34 * w, 23 * w, SKIN, SK2, { side }) + hd + (q.noSleeve ? "" : tube(pts, 49 * w, 42 * w, WH, WH2, { to: .55, side }) + cuffAt(.57, 50 * w))
        : (q.hand === 'pen' ? '' : hd) + tube(pts, 49 * w, 33 * w, WH, WH2, { side }) + at(H[0] - Math.cos(dir) * 5, H[1] - Math.sin(dir) * 5, ang, R(-8, -18 * w, 14, 36 * w, WH, 4)) + (q.hand === 'pen' ? hd : '');
      return g(armS + (q.seam === 0 || back ? "" : seam));
    },
  };
  /** 보통 차례: 가방, 다리, 몸, 얼굴, 팔 */
  api.all = (mid = "") => api.pack + (o.arms?.[0]?.behind ? api.arm(0) : "") + (o.arms?.[1]?.behind ? api.arm(1) : "") + api.legs + api.hairBack + api.torso + api.head + mid + (o.arms && !o.arms[0]?.behind ? api.arm(0) : "") + (o.arms && !o.arms[1]?.behind ? api.arm(1) : "");
  return api;
};
const shoe = (x, y, t = 0) => C(`M${x - 17 + t * 2} ${y - 6}H${x + 17 + t * 2}Q${x + 20 + t * 12} ${y + 8} ${x + 20 + t * 14} ${y + 18}H${x - 20 + t * 14}Q${x - 20 + t * 12} ${y + 8} ${x - 17 + t * 2} ${y - 6}Z`, "#fffdf8", N(`M${x - 40} ${y + 11}h90v12h-90Z`, "#c9d3df"));
export const shoeSide = (x, y, d = 1) => G(`translate(${x} ${y}) scale(${d} 1)`, C("M-16 -10H14Q22 4 44 8Q50 14 48 22H-18Z", "#fffdf8", N("M-30 14H60V30H-30Z", "#c9d3df")));
export { bend };

/* ---------- 물건과 배경 ---------- */
export const win = (x, y, w, h, { rain, curtain = 1, n = 2, night } = {}) => {
  const [g1, u1] = rain ? grad("#b9cbd8", "#d9e4ea") : night ? grad("#f3c7a6", "#fbe6c4") : grad("#bfe3f5", "#eef8fb"), i = "w" + ++uid;
  return bg(() => g1 + R(x, y, w, h, u1, 3) + `<clipPath id="${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${i})">` + (rain ? "" : O(x + w * .3, y + h * .22, w * .16, 15, "#fff", 0) + O(x + w * .38, y + h * .18, w * .1, 15, "#fff", 0) + O(x + w * .78, y + h * .3, w * .14, 12, "#fff", 0))
    + R(x + w * .5, y + h * .52, w * .6, h * .5, rain ? "#cfd3cf" : "#f7e6cf", 0, 0) + [0, 1, 2, 3].map((k) => R(x + w * (.56 + k * .11), y + h * .6, w * .06, h * .1, "#d5e6ea", 1, 0)).join("")
    + O(x + w * .1, y + h * .85, w * .24, h * .32, rain ? "#a9c2a8" : "#bfe0b1", 0) + O(x + w * .36, y + h * .95, w * .2, h * .24, rain ? "#b5caae" : "#cde8bb", 0) + O(x + w * .92, y + h * .95, w * .16, h * .3, rain ? "#a9c2a8" : "#bfe0b1", 0)
    + (rain ? Array.from({ length: 26 }, (_, k) => S1(`M${x + (k * 67) % w} ${y + (k * 43) % h}l-7 24`, "#fff", 2.6, .8)).join("") : N(`M${x} ${y}h${w * .3}L${x} ${y + h * .8}Z`, "#fff", .25)) + "</g>"
    + Array.from({ length: n - 1 }, (_, k) => R(x + w * (k + 1) / n - 5, y, 10, h, "#fbf0dc", 0)).join("") + R(x - 5, y - 7, w + 10, 11, "#fbf0dc", 3) + R(x - 14, y + h - 3, w + 28, 15, "#f7e2c0", 3)
    + (curtain ? [0, 1].map((k) => G(`translate(${k ? x + w + 16 : x - 16} ${y - 18}) scale(${k ? -1 : 1} 1)`, C(`M0 0H${w * .17 + 14}C${w * .17 + 10} ${h * .5} ${w * .1} ${h * .8} ${w * .1 + 8} ${h + 40}H0Z`, "#fdf3d6", S1(`M${w * .06} 0V${h + 40}M${w * .12 + 4} 0Q${w * .12} ${h * .5} ${w * .08} ${h + 40}`, "#eddcb0", 4)))).join("") + R(x - 34, y - 26, w + 68, 11, "#d9b48a", 5) : ""));
};
/** 벽, 허리띠 벽, 바닥 */
export const room = ({ fl = 640, wa = 430, wall = ["#fff6e3", "#fdebcf"], low = "#cfe5d6", floor = "#f3d9ae" } = {}) => bg(() => { const [g, u] = grad(...wall), [g2, u2] = grad(floor, "#eac793"); return g + R(0, 0, 1200, 800, u, 0, 0) + R(0, wa, 1200, fl - wa, low, 0, 0) + R(-5, wa - 8, 1210, 12, "#e9c79d", 0) + g2 + R(0, fl, 1200, 800 - fl, u2, 0, 0) + R(-5, fl - 10, 1210, 14, "#dcb98d", 0) + [[-900, 50], [-560, 210], [-260, 370], [60, 540], [380, 690], [700, 850], [1000, 1010], [1400, 1150]].map(([a, b]) => S1(`M${b} ${fl + 4}L${a + (b - 600) * .2 + 200} 800`, "#dfba85", 2.4)).join("") + S1(`M0 ${fl + 58}H1200M0 ${fl + 124}H1200`, "#dfba85", 2.2, .7); });
export const beam = (d, o = .35) => N(d, "#fff7cf", o);
export const board = (x, y, w, h, s = "") => bg(() => { const [g, u] = grad("#6d9a83", "#5a8871", 1, 1); return g + R(x, y, w, h, u, 4, 0) + s + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="#c99a68" stroke-width="13"/>` + R(x - 6, y + h + 2, w + 12, 13, "#dcb383", 3) + R(x + w * .7, y + h - 5, 34, 8, "#fff", 3, 0) + R(x + w * .78, y + h - 5, 26, 8, "#ffe08a", 3, 0); });
/** 학생 책상(앞에서 봄). y 는 윗면 뒤쪽 */
export const desk = (x, y, w, d = 60, { leg = 200, c = "#f2c98f" } = {}) => { const k = d * .45; return R(x + 34, y + d + 14, 13, leg, "#a9b1b8", 3) + R(x + w - 47, y + d + 14, 13, leg, "#a9b1b8", 3) + C(`M${x + 20} ${y + d + 14}H${x + w - 20}V${y + d + 60}H${x + 20}Z`, "#b9c0c6", N(`M${x} ${y + d + 10}h${w}v14h-${w}Z`, "#7a5a3c", .25)) + C(poly([[x + k, y], [x + w - k, y], [x + w, y + d], [x, y + d]]), c, S1(`M${x + w * .1} ${y + d * .35}H${x + w * .5}M${x + w * .3} ${y + d * .72}H${x + w * .86}`, "#e3b276", 2.6) + N(`M${x + k} ${y}h${w * .35}l${-k * 1.4} ${d}H${x}Z`, "#fff", .22)) + R(x - 2, y + d, w + 4, 17, "#dfae70", 4); };
export const bgDesk = (x, y, w) => bg(() => R(x + 12, y + 26, 8, 100, "#c3c8cb", 2) + R(x + w - 20, y + 26, 8, 100, "#c3c8cb", 2) + P(poly([[x + 14, y], [x + w - 14, y], [x + w, y + 22], [x, y + 22]]), "#f6d9ab") + R(x, y + 22, w, 10, "#e9c08a", 2) + R(x + w * .3, y - 34, w * .4, 28, "#edc48e", 6) + S1(`M${x + w * .36} ${y - 8}v8M${x + w * .64} ${y - 8}v8`, "#b7967a", 5));
export const paper = (x, y, a, w, h, { f = "#fffdf7", n = 4, c, title } = {}) => at(x, y, a, R(-w / 2, -h / 2, w, h, f, 4) + (title ? R(-w * .26, -h / 2 + 12, w * .52, 9, "#bdb5a8", 4, 0) : "") + (n ? lines(-w * .38, -h / 2 + (title ? 34 : 18), w * .76, n, (h - (title ? 46 : 28)) / n, c) : ""));
export const bottle = (x, y, c = "#a8d8ea", s = 1) => G(`translate(${x} ${y}) scale(${s})`, C("M-15 0V-52Q-15 -64 -9 -68H9Q15 -64 15 -52V0Q0 5 -15 0Z", c, N("M-11 -58h6V-4h-6Z", "#fff", .6)) + R(-10, -82, 20, 15, "#fff6e6", 4));
export const umbrella = (x, y, a, c, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, S1("M0 -150V-176", L, 7) + C("M-5 -160Q-20 -70 -13 0Q0 8 13 0Q20 -70 5 -160Z", c, N("M2 -160Q16 -70 10 8H20V-160Z", "#7a5a3c", .18) + S1("M-2 -150Q-8 -70 -4 0", "#fff", 3, .5)) + R(-14, -52, 28, 9, "#fff6e6", 3, 2.6) + `<path d="M0 4V34Q0 50 14 50Q26 50 26 38" fill="none" stroke="${L}" stroke-width="11" stroke-linecap="round"/><path d="M0 4V34Q0 50 14 50Q26 50 26 38" fill="none" stroke="#d9a66e" stroke-width="5" stroke-linecap="round"/>`);
export const pcase = (x, y, a, c, w = 110, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, C(`M${-w / 2} -20Q${-w / 2} -30 ${-w / 2 + 14} -30H${w / 2 - 14}Q${w / 2} -30 ${w / 2} -20V4Q${w / 2} 14 ${w / 2 - 12} 14H${-w / 2 + 12}Q${-w / 2} 14 ${-w / 2} 4Z`, c, N(`M${-w} 2H${w}V30H${-w}Z`, "#7a5a3c", .14)) + S1(`M${-w / 2 + 12} -18H${w / 2 - 12}`, "#fff", 4, .9) + R(w / 2 - 20, -22, 14, 8, "#fff3cf", 3, 2.4));
export const phone = (x, y, a, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, R(-19, -36, 38, 72, "#4d5668", 8) + R(-14.5, -30, 29, 58, "#bfe6f5", 4, 0) + R(-9, -20, 18, 6, "#fff", 3, 0) + R(-9, -8, 18, 14, "#fff", 3, 0));
/** 비스듬히 놓인 노트북. (x,y)는 화면 아래 왼쪽 */
export const laptop = (x, y, s = 1, body = "") => G(`translate(${x} ${y}) scale(${s})`, shadow(-20, 6, 210, 18, .16) + C("M0 0L212 -44L30 -78L-176 -34Z", "#c3cad3", N("M-6 -8L170 -44L40 -66L-130 -30Z", "#98a2af") + S1("M-90 -40L70 -18M-50 -50L110 -27M-10 -58L150 -35", "#dfe4ea", 3)) + P("M-176 -34L0 0V8L-176 -26ZM0 0L212 -44V-36L0 8Z", "#a7b0bb") + P("M0 -4L212 -48L262 -246Q263 -254 254 -252L54 -210Q48 -208 46 -202Z", "#8d97a5") + G("matrix(1 -.208 .235 -1 0 0)", R(13, 14, 186, 172, "#f6fbff", 3, 0) + body));
export const cup = (x, y, c = "#fff", s = 1, wt = 1) => G(`translate(${x} ${y}) scale(${s})`, C("M-24 -62L-19 0Q0 6 19 0L24 -62Z", c, wt ? N("M-26 -40H26V10H-26Z", "#a8dcf0", .8) : "") + O(0, -62, 24, 7, wt ? "#eaf7fc" : c) + S1("M-14 -46L-11 -10", "#fff", 4, .8));
export const book = (x, y, w, h, f, dir = 1) => R(x, y, w, h, f, 5) + R(x + (dir > 0 ? 12 : 4), y + 6, w - 16, h - 12, "#fffaf0", 3, 2.2) + S1(`M${x + 20} ${y + h / 2}H${x + w - 16}`, "#e2d6c2", 2) + (dir > 0 ? R(x, y, 24, h, f, 5) : R(x + w - 24, y, 24, h, f, 5));
