// 초등 v2 그림 도구. 선과 색은 scripts/art-highv2/draw.mjs 를 따르고, 사람은 관절(어깨, 팔꿈치, 손)로 그린다.
// 손과 발은 "어디에 닿을지"를 그림 좌표로 적으면 팔꿈치와 무릎이 알아서 굽는다.
export const L = "#6b4a35", SKIN = "#fbdcc0", SHADE = "#8a5a3c";
let W = 4, uid = 0;
const n1 = (v) => Math.round(v * 10) / 10;
export const P = (d, f = "none", w = W, x = "") => `<path d="${d}" fill="${f}" stroke="${w ? L : "none"}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
export const N = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
export const T = (d, c, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
export const R = (x, y, w, h, f, r = 6, sw = W, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${sw ? L : "none"}" stroke-width="${sw}" ${e}/>`;
export const E = (x, y, a, b, f, sw = W, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${sw ? L : "none"}" stroke-width="${sw}" ${e}/>`;
export const G = (t, s) => `<g transform="${t}">${s}</g>`;
export const at = (x, y, a, s, k = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${k})`, s);
export const lines = (x, y, w, n, gap, c = "#cfc6b8", h = 7) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${n1(w * [1, .86, .94, .7, .9, .6][i % 6])}" height="${h}" rx="${h / 2}" fill="${c}"/>`).join("");
export const clip = (d, s) => { const id = "c" + ++uid; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`; };
export const shadow = (x, y, a, b = 14, o = .16) => E(x, y, a, b, SHADE, 0, `opacity="${o}"`);

/** 여러 조각을 한 덩어리로 보이게 그린다. {d,w}는 굵은 선, {d}는 면 */
const merge = (items, c) => items.map((i) => `<path d="${i.d}" fill="${i.w ? "none" : L}" stroke="${L}" stroke-width="${(i.w || 0) + W * 2}" stroke-linecap="round" stroke-linejoin="round"/>`).join("") + items.map((i) => `<path d="${i.d}" fill="${i.w ? "none" : c}" stroke="${i.w ? c : "none"}" stroke-width="${i.w || 0}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const pt = (p) => `${n1(p[0])} ${n1(p[1])}`;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const dir = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
const rot = (p, a) => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
export const warn = [];
const joint = (S, H, a, b, bend, tag) => {
  const D = Math.hypot(H[0] - S[0], H[1] - S[1]); let k = 1;
  if (D > a + b) { k = (D + .5) / (a + b); if (k > 1.08 && tag) warn.push(`${tag} 팔다리가 ${k.toFixed(2)}배로 늘어남`); }
  a *= k; b *= k; const t = (a * a - b * b + D * D) / (2 * D || 1), h = Math.sqrt(Math.max(0, a * a - t * t)), u = dir(S, H);
  return [S[0] + u[0] * t - u[1] * h * bend, S[1] + u[1] * t + u[0] * h * bend];
};
const bent = (S, J, H) => `M${pt(S)}L${pt(mix(S, J, .72))}Q${pt(J)} ${pt(mix(J, H, .28))}L${pt(H)}`;
const tube = (A, B, wa, wb) => { const u = dir(A, B), v = [-u[1], u[0]]; return `M${pt([A[0] + v[0] * wa / 2, A[1] + v[1] * wa / 2])}L${pt([B[0] + v[0] * wb / 2, B[1] + v[1] * wb / 2])}Q${pt([B[0] + u[0] * 5, B[1] + u[1] * 5])} ${pt([B[0] - v[0] * wb / 2, B[1] - v[1] * wb / 2])}L${pt([A[0] - v[0] * wa / 2, A[1] - v[1] * wa / 2])}Z`; };

/** 손. kind: fist 쥔 손, flat 편 손(옆), open 다섯 손가락, 숫자 1~4 편 손가락 수, point 가리키기. th: 엄지가 있는 쪽 */
const handParts = (p, a, kind, th) => {
  const w = (x, y) => { const q = rot([x, y * th], a); return [p[0] + q[0], p[1] + q[1]]; };
  const dot = (x, y, s) => ({ d: `M${pt(w(x, y))}L${pt(w(x + .1, y))}`, w: s }), seg = (x, y, x2, y2, s) => ({ d: `M${pt(w(x, y))}L${pt(w(x2, y2))}`, w: s });
  const ln = (x, y, x2, y2) => T(`M${pt(w(x, y))}L${pt(w(x2, y2))}`, L, W * .75);
  if (kind === "fist") return [[dot(0, 0, 32)], ln(15, -7, 5, -8) + ln(17, 0, 7, 0) + ln(15, 7, 5, 8)];
  if (kind === "flat") return [[seg(-2, -1, 18, -2, 23), seg(0, 6, 10, 16, 10)], ln(29, -6, 18, -6) + ln(30, 0, 18, 0)];
  const fin = [[4, 10, 18, 41], [6, 3, 7, 46], [6, -4, -5, 43], [3, -10, -17, 36]];
  if (kind === "open") return [[dot(0, 0, 29), ...fin.map(([x, y, , r], i) => { const g = [20, 7, -7, -21][i] * Math.PI / 180; return seg(x, y, x + r * .82 * Math.cos(g), y + r * .82 * Math.sin(g), 9.5); }), seg(0, 8, 13, 27, 10.5)], ""];
  const n = kind === "point" ? 1 : kind;
  return [[dot(0, 0, 31), ...fin.slice(0, n).map(([x, y], i) => { const g = (n === 1 ? [3] : n === 2 ? [15, -9] : [18, 3, -12, -24])[i] * Math.PI / 180; return seg(x, y * .9, x + 34 * Math.cos(g), y * .9 + 34 * Math.sin(g), 10); })], fin.slice(n).map(([, y]) => ln(15 - Math.abs(y) * .3, y, 6, y)).join("") + (n < 4 ? T(`M${pt(w(3, 11))}Q${pt(w(10, 4))} ${pt(w(3, -4))}`, L, W * .75) : "")];
};

const HAIR = { sky: "#3d363b", doyun: "#8f5f40" };
/** 머리. t: 고개 돌림(-1~1), d: 고개 숙임(-1~1), eye: open|shut|down|wide|half */
const head = ({ hair = "short", color = "#4a3a34", t = 0, d = 0, look = t * 4, lookY = d * 4, eye = "open", mouth = "smile", brow = 0, browTilt = 0, view, glasses, swing = 0, tie = "#e9705a", blush = 1 }) => {
  const s = t * 19, y = d * 13, q = (v) => n1(v + s * .75), c = color, hl = (dd) => T(dd, "#fff", 6, 'opacity=".22"');
  const ear = (x) => E(x, 12 + y * .4, 11, 15, SKIN) + T(`M${x - 3} ${8 + y * .4}q6 3 1 9`, L, 2.4);
  const tail = (k) => at(k * 74 - t * 8, 26, swing * k, P(`M0 -4C${34 * k} -6 ${46 * k} 44 ${20 * k} 92C${12 * k} 84 ${8 * k} 78 ${2 * k} 82C${-14 * k} 52 ${-12 * k} 20 0 -4Z`, c) + T(`M${10 * k} 20Q${24 * k} 44 ${16 * k} 68`, "#fff", 5, 'opacity=".2"') + E(2 * k, 0, 11, 9, tie));
  const pony = P("M36 -72C92 -92 116 -30 92 34C86 20 78 22 72 30C74 -8 66 -40 36 -56Z", c) + E(48, -68, 12, 11, tie);
  if (view === "back") {
    const cap = P("M-72 10C-88 -64 -54 -102 0 -102C54 -102 88 -64 72 10C68 44 48 66 0 68C-48 66 -68 44 -72 10Z", c) + hl("M-44 -62Q0 -92 44 -62");
    return ear(-73) + ear(73) + (hair === "bob" ? P("M-80 0C-96 -110 96 -110 80 0C90 40 88 74 74 88C40 98 -40 98 -74 88C-88 74 -90 40 -80 0Z", c) + hl("M-44 -58Q0 -88 44 -58") : cap + (hair === "pony" ? P("M-14 -34C-46 10 -34 74 0 116C34 74 46 10 14 -34Z", c) + E(0, -34, 17, 12, tie) : hair === "tails" ? tail(-1) + tail(1) + T("M0 -96V60", "#fff", 3, 'opacity=".35"') : T("M-26 40l6 22M0 44v22M26 40l-6 22", L, 3, 'opacity=".5"')));
  }
  const back = hair === "bob" ? P("M-80 -10C-96 -116 96 -116 80 -10C92 34 90 66 76 86C44 96 -44 96 -76 86C-90 66 -92 34 -80 -10Z", c) : hair === "tails" ? P("M-66 -20C-88 6 -86 36 -70 42L-50 30ZM66 -20C88 6 86 36 70 42L50 30Z", c) : hair === "pony" ? G(t > 0 ? "scale(-1 1)" : "", pony) : hair === "curly" ? [[-70, -20], [-62, -62], [62, -62], [70, -20], [-76, 14], [76, 14]].map(([a, b]) => E(a, b, 26, 26, c)).join("") : "";
  const face = P(`M-68 -8C-74 44 ${-42 + t * 4} 75 ${t * 5} 75C${42 + t * 4} 75 74 44 68 -8C66 -92 -66 -92 -68 -8Z`, SKIN);
  const far = (k) => Math.abs(t) > .5 && k * t > 0;
  const tops = {
    tails: `M-73 14C-90 -62 -54 -102 0 -102C54 -102 90 -62 73 14C71 -8 67 -22 61 -30C${q(44)} -26 ${q(18)} -36 ${q(3)} -60C${q(-12)} -36 ${q(-42)} -26 -61 -30C-67 -22 -71 -8 -73 14Z`,
    doyun: `M-72 4C-90 -60 -60 -103 -8 -103C-2 -120 14 -126 26 -118C18 -114 16 -108 18 -102C62 -98 90 -58 72 4C68 -14 65 -26 60 -36C${q(52)} -30 ${q(44)} -34 ${q(38)} -48C${q(30)} -32 ${q(14)} -30 ${q(4)} -46C${q(-6)} -30 ${q(-26)} -28 ${q(-34)} -44C${q(-42)} -30 -54 -28 -60 -34C-66 -22 -69 -10 -72 4Z`,
    bob: `M-74 24C-92 -66 -54 -104 0 -104C54 -104 92 -66 74 24C70 0 68 -16 63 -26C${q(30)} -34 ${q(-30)} -34 -63 -26C-68 -16 -70 0 -74 24Z`,
    pony: `M-72 6C-88 -62 -54 -102 0 -102C54 -102 88 -62 72 6C68 -14 64 -28 56 -40C${q(24)} -34 ${q(-14)} -40 ${q(-30)} -62C-42 -40 -56 -28 -62 -22C-68 -12 -70 -4 -72 6Z`,
    short: `M-72 4C-92 -58 -62 -104 -4 -104C58 -106 90 -62 72 4C66 -16 62 -30 54 -44C${q(30)} -36 ${q(12)} -42 ${q(2)} -56C${q(-14)} -40 ${q(-38)} -34 -56 -40C-64 -26 -68 -12 -72 4Z`,
    curly: `M-72 -4C-104 -30 -84 -74 -58 -76C-58 -108 -16 -116 0 -98C16 -116 58 -108 58 -76C84 -74 104 -30 72 -4C70 -20 62 -30 52 -32C44 -20 26 -24 18 -34C8 -22 -10 -22 -18 -34C-26 -24 -44 -20 -52 -32C-62 -30 -70 -20 -72 -4Z`,
  };
  const ex = (k) => s + k * 28 * (far(k) ? .86 : 1), ry = 10 + y, gap = (k) => `M${n1(ex(k) - 13)} ${n1(-15 + y - brow + browTilt * k)}Q${n1(ex(k))} ${n1(-21 + y - brow)} ${n1(ex(k) + 13)} ${n1(-15 + y - brow - browTilt * k)}`;
  const one = (k) => {
    const x = ex(k), e = eye === "wide" ? 1.18 : 1;
    if (eye === "shut") return T(`M${n1(x - 11)} ${ry + 1}Q${n1(x)} ${ry - 10} ${n1(x + 11)} ${ry + 1}`, L, 4.5);
    if (eye === "down") return T(`M${n1(x - 11)} ${ry - 1}Q${n1(x)} ${ry + 8} ${n1(x + 11)} ${ry - 1}`, L, 4.5);
    return E(n1(x + look), n1(ry + lookY), 8.6 * e, (eye === "half" ? 8 : 12) * e, "#37282b", 0) + E(n1(x + look + 3), n1(ry + lookY - 5 * e + (eye === "half" ? 3 : 0)), 3, 3.6, "#fff", 0) + E(n1(x + look - 3), n1(ry + lookY + 5), 1.6, 1.8, "#fff", 0, 'opacity=".7"') + (eye === "half" ? T(`M${n1(x - 13)} ${ry - 7}H${n1(x + 13)}`, L, 4.5) : "");
  };
  const mx = s * 1.05, my = 42 + y * .8, M = {
    smile: T(`M${mx - 13} ${my - 3}Q${mx} ${my + 9} ${mx + 13} ${my - 3}`, L, 4), small: T(`M${mx - 7} ${my}Q${mx} ${my + 5} ${mx + 7} ${my}`, L, 4),
    grin: P(`M${mx - 20} ${my - 7}Q${mx} ${my - 2} ${mx + 20} ${my - 7}Q${mx + 17} ${my + 18} ${mx} ${my + 18}Q${mx - 17} ${my + 18} ${mx - 20} ${my - 7}Z`, "#c4594f", 3.5) + N(`M${mx - 10} ${my + 14}Q${mx} ${my + 4} ${mx + 10} ${my + 14}Q${mx} ${my + 19} ${mx - 10} ${my + 14}Z`, "#f29a8d"),
    talk: P(`M${mx - 12} ${my - 5}Q${mx} ${my - 8} ${mx + 12} ${my - 5}Q${mx + 9} ${my + 11} ${mx} ${my + 11}Q${mx - 9} ${my + 11} ${mx - 12} ${my - 5}Z`, "#c4594f", 3.5),
    oh: E(n1(mx), n1(my + 2), 7.5, 9.5, "#c4594f", 3.5), flat: T(`M${mx - 11} ${my + 1}H${mx + 11}`, L, 4), slant: T(`M${mx - 11} ${my + 4}Q${mx} ${my - 2} ${mx + 12} ${my - 1}`, L, 4),
    wavy: T(`M${mx - 15} ${my + 3}Q${mx - 9} ${my - 6} ${mx - 3} ${my + 1}T${mx + 8} ${my + 1}T${mx + 16} ${my - 1}`, L, 4), frown: T(`M${mx - 11} ${my + 5}Q${mx} ${my - 6} ${mx + 11} ${my + 5}`, L, 4),
  };
  return back + (hair === "tails" ? tail(-1) + tail(1) : "") + (far(-1) || hair === "bob" ? "" : ear(-71 + Math.max(0, t) * 6)) + (far(1) || hair === "bob" ? "" : ear(71 + Math.min(0, t) * 6)) + face
    + [-1, 1].map((k) => E(n1(Math.max(-50, Math.min(50, ex(k) + k * 15 * (far(k) ? .5 : 1)))), 34 + y * .9, far(k) ? 9 : 13, 8, "#f49d8b", 0, `opacity="${.55 * blush}"`)).join("") + one(-1) + one(1) + [-1, 1].map((k) => T(gap(k), hair === "doyun" ? "#7a4f34" : L, 4)).join("") + T(`M${n1(s * 1.15 - 2)} ${n1(24 + y)}q5 4 0 7`, L, 3) + M[mouth]
    + P(tops[hair], c) + hl(`M-46 -66Q-20 -90 14 -88`)
    + (glasses ? `<g fill="#fff" fill-opacity=".25" stroke="#4a5b66" stroke-width="4.5"><circle cx="${ex(-1)}" cy="${ry}" r="21"/><circle cx="${ex(1)}" cy="${ry}" r="21"/><path d="M${ex(-1) + 21} ${ry - 2}H${ex(1) - 21}"/></g>` : "");
};

export const SKY = { hair: "tails", color: HAIR.sky, top: "#ffd866", bottom: "overall", bc: "#7ea4d3", shoe: "#e9705a" };
export const DOYUN = { hair: "doyun", color: HAIR.doyun, top: "#fffdf4", stripe: "#6fbf95", bottom: "shorts", bc: "#a98f72", shoe: "#5d9bc4" };
const TOR = "M-46 6C-52 -50 -60 -96 -62 -124C-62 -146 -42 -156 -18 -160Q0 -152 18 -160C42 -156 62 -146 62 -124C60 -96 52 -50 46 6Q0 14 -46 6Z";
/**
 * 사람. x,y 는 엉덩이 자리, s 는 크기. L/R 은 화면에서 왼쪽/오른쪽 손.
 * L:{to:[x,y], hand, a:손끝 방향(도), th, flip:팔꿈치를 반대로}, legs:{L:[x,y],R:[x,y],bl,br} (발목 자리)
 * 돌려주는 값: body(다리+몸+머리), L, R(팔), all
 */
export const kid = (who, o) => {
  const s = o.s || 1, keep = W; W = 4.2 / s; const lean = o.lean || 0, g = (c) => G(`translate(${o.x} ${o.y}) scale(${s})`, c), loc = (p) => [(p[0] - o.x) / s, (p[1] - o.y) / s];
  const tag = `${o.tag || who.hair}`; let legs = "";
  const skirt = who.bottom === "skirt", bare = who.bottom === "shorts" || skirt;
  if (o.legs) {
    const mk = (k, p, b, f) => {
      const S = [k * 24, 0], F = loc(p), J = joint(S, F, 92, 92, b, tag + " 다리"), sh = G(`translate(${pt(F)}) scale(${f} 1) rotate(${o.legs.tip || 0})`, P("M-17 -12C-21 4 -21 16 -14 18H30C42 18 40 2 24 -3C16 -6 12 -12 11 -16Z", "#fffdf8") + N("M-17 10H37V16H-15Z", who.shoe || "#8fb7cf") + T("M12 -6L20 2", L, 3));
      const leg = bare ? merge([{ d: bent(S, J, F), w: 25 }], SKIN) + P(tube(mix(J, F, .72), [F[0], F[1] - 4], 25, 23), "#fff", W) : "";
      return { S, F, J, sh, leg };
    };
    const a = mk(-1, o.legs.L, o.legs.bl ?? 1, o.legs.fl || -1), b = mk(1, o.legs.R, o.legs.br ?? -1, o.legs.fr || 1), pel = { d: "M-20 -8L20 -8", w: 44 };
    if (bare) legs = a.leg + a.sh + b.leg + b.sh + (skirt ? P("M-44 -26C-52 10 -62 40 -68 60Q0 78 68 60C62 40 52 10 44 -26Z", who.bc) + T("M-24 0L-32 64M0 4V70M24 0L32 64", L, W * .7) : merge([{ d: tube(a.S, mix(a.S, a.J, .82), 46, 48) }, { d: tube(b.S, mix(b.S, b.J, .82), 46, 48) }, pel], who.bc) + (o.legs.sit ? "" : T("M0 8V24", L, W * .8)));
    else legs = a.sh + b.sh + merge([{ d: bent(a.S, a.J, mix(a.J, a.F, .92)), w: 34 }, { d: bent(b.S, b.J, mix(b.J, b.F, .92)), w: 34 }, pel], who.bc) + [a, b].map((q) => P(tube(mix(q.J, q.F, .82), mix(q.J, q.F, .98), 38, 39), who.bottom === "overall" ? "#b7cfe9" : who.bc)).join("") + (o.legs.sit ? "" : T("M0 8V30", L, W * .8));
  }
  const stripes = who.stripe ? clip(TOR, Array.from({ length: 6 }, (_, i) => N(`M-70 ${-138 + i * 27}Q0 ${-126 + i * 27} 70 ${-138 + i * 27}v12Q0 ${-114 + i * 27} -70 ${-126 + i * 27}Z`, who.stripe)).join("")) : "";
  const t = o.t || 0, sx = t * 8;
  let torso = P("M-15 -176V-150Q0 -138 15 -150V-176Z", SKIN) + P(TOR, who.top, 0) + stripes + clip(TOR, N("M-70 20V-140C-52 -90 -44 -40 -40 20Z", SHADE, .1)) + P(TOR) + P("M-20 -160Q0 -134 20 -160", SKIN) + N("M-14 -166Q0 -150 14 -166V-158Q0 -142 -14 -158Z", SHADE, .22);
  if (who.bottom === "overall" && !o.back) torso += clip(TOR, P(`M-70 -40C-50 -40 ${-40 + sx} -52 ${-36 + sx} -92H${36 + sx}C${40 + sx} -52 50 -40 70 -40V20H-70Z`, who.bc) + P(`M${-34 + sx} -86L-46 -170M${34 + sx} -86L46 -170`, "none", 17 + W * 2) + T(`M${-34 + sx} -86L-46 -170M${34 + sx} -86L46 -170`, who.bc, 17)) + E(-31 + sx, -82, 6, 6, "#ffe9a6", W * .8) + E(31 + sx, -82, 6, 6, "#ffe9a6", W * .8) + P(`M${-19 + sx} -62H${19 + sx}V-42Q${sx} -28 ${-19 + sx} -42Z`, "#a9c5e6", W * .8);
  if (who.collar) torso += P("M-22 -160L0 -132L-26 -134ZM22 -160L0 -132L26 -134Z", "#fff");
  if (who.apron) torso += T("M0 -130V8", L, W * .8);
  const hs = who.hs || .9, H = rot([o.hx || 0, -224 + (o.d || 0) * 6], lean), hd = G(`translate(${pt(H)}) rotate(${(o.tilt || 0) + lean * .5}) scale(${hs})`, (() => { const k = W; W = 4.2 / s / hs; const r = head({ ...who, ...o, t: o.t || 0 }); W = k; return r; })());
  const arm = (k, A) => {
    if (!A) return "";
    const S = rot([k * 51, -134], lean), F = loc(A.to), best = [1, -1].map((b) => [b, joint(S, F, 78, 76, b, "")]).sort((p, q) => (q[1][0] * k * .6 + q[1][1]) - (p[1][0] * k * .6 + p[1][1]))[0][0], J = joint(S, F, 78, 76, best * (A.flip ? -1 : 1), tag + (k < 0 ? " 왼팔" : " 오른팔")), u = dir(J, F), a = A.a ?? Math.atan2(u[1], u[0]) * 180 / Math.PI;
    const [parts, det] = handParts(F, a, A.hand || "fist", A.th ?? (k < 0 ? 1 : -1));
    const E1 = mix(S, J, who.long ? .98 : .62), sl = who.long ? merge([{ d: bent(S, J, mix(J, F, .74)), w: 34 }], who.top) : merge([{ d: `M${pt(S)}l.1 0`, w: 38 }, { d: tube(S, E1, 38, 44) }], who.top) + (who.stripe ? [.3, .75].map((q) => T((() => { const c = mix(S, E1, q), e = dir(S, J), w = 19 + q * 2.5; return `M${pt([c[0] - e[1] * w, c[1] + e[0] * w])}L${pt([c[0] + e[1] * w, c[1] - e[0] * w])}`; })(), who.stripe, 10, 'style="stroke-linecap:butt"')).join("") : "");
    return g(merge([{ d: bent(S, J, F), w: 23 }, ...parts], SKIN) + det + sl);
  };
  const r = { legs: g(legs), torso: g(G(`rotate(${lean})`, torso)), head: g(hd), L: arm(-1, o.L), R: arm(1, o.R), H: [o.x + H[0] * s, o.y + H[1] * s] };
  r.body = r.legs + r.torso + r.head; r.all = r.body + r.L + r.R; W = keep; return r;
};

/* 장소와 물건 */
export const win = (x, y, w, h, o = {}) => clip(`M${x} ${y}h${w}v${h}h-${w}Z`, R(x, y, w, h, "#d6eef7", 0, 0) + E(x + w * .3, y + h * .24, 58, 18, "#fff", 0) + E(x + w * .4, y + h * .19, 34, 18, "#fff", 0) + E(x + w * .78, y + h * .36, 46, 14, "#fff", 0) + E(x + w * .1, y + h * .8, w * .3, h * .3, "#b9dcae", 0) + E(x + w * .86, y + h * .84, w * .36, h * .36, "#c7e3b4", 0) + (o.yard ? N(`M${x} ${y + h * .8}h${w}v${h}h-${w}Z`, "#f0dcb2") : "") + N(`M${x + w * .1} ${y + h}L${x + w * .44} ${y}h${w * .12}L${x + w * .22} ${y + h}Z`, "#fff", .28)) + R(x, y, w, h, "none", 3, 5) + P(`M${x + w / 2} ${y}v${h}`, "none", 9) + T(`M${x + w / 2} ${y + 3}v${h - 6}`, "#fff3dc", 4) + R(x - 12, y + h - 3, w + 24, 15, "#f7e7ca", 4);
export const room = (o = {}) => { const f = o.floor ?? 600; return R(0, 0, 1200, f, o.wall || "#fdf1dc", 0, 0) + (o.dado === false ? "" : R(0, f - 150, 1200, 150, o.dado || "#d5eadf", 0, 0) + R(0, f - 156, 1200, 10, "#f0c8a2", 0, 0)) + R(0, f, 1200, 800 - f, o.fc || "#f3dcb6", 0, 0) + [...Array(13)].map((_, i) => T(`M${600 + (i - 6) * 105} ${f}L${600 + (i - 6) * 210} 800`, "#e4c593", 3)).join("") + T(`M0 ${f + (800 - f) * .38}H1200`, "#e4c593", 3) + R(0, f - 14, 1200, 14, o.base || "#e2b98d", 0, 0) + T(`M0 ${f}H1200`, L, 4); };
export const sun = (x, y, w = 180, len = 420) => N(`M${x} ${y}h${w}l-${len * .55} ${len}h-${w * 1.25}Z`, "#fff7d2", .5);
export const clock = (x, y, r = 40) => E(x, y, r, r, "#fff", 5) + [0, 90, 180, 270].map((a) => T(`M${x} ${y - r + 8}v6`, L, 3, `transform="rotate(${a} ${x} ${y})"`)).join("") + T(`M${x} ${y}V${y - r * .52}M${x} ${y}L${x + r * .4} ${y + r * .14}`, L, 4) + E(x, y, 3, 3, L, 0);
export const board = (x, y, w, h) => R(x, y, w, h, "#d8ab7b", 6) + R(x + 13, y + 13, w - 26, h - 26, "#5f9c86", 3, 3) + N(`M${x + 40} ${y + h - 14}L${x + 180} ${y + 14}h70L${x + 110} ${y + h - 14}Z`, "#fff", .08) + R(x + 24, y + h - 5, w - 48, 13, "#f0d2a4", 3) + R(x + w * .7, y + h - 13, 46, 13, "#8d7a9c", 3, 3) + R(x + w * .6, y + h - 10, 22, 7, "#fff", 3, 2) + R(x + w * .55, y + h - 10, 18, 7, "#ffe08a", 3, 2);
export const notice = (x, y, w, h) => R(x, y, w, h, "#d8ab7b", 6) + R(x + 12, y + 12, w - 24, h - 24, "#f8e9cc", 2, 3) + (() => { const c = ["#fff", "#ffe9a6", "#cfe6f5", "#f7c9b2", "#d8ecc9", "#fff"], n = Math.floor((w - 40) / 78), m = Math.floor((h - 36) / 88); let r = "", k = 0; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = x + 24 + i * (w - 40) / n, b = y + 24 + j * (h - 36) / m, q = [-3, 2, -1, 3, -2][k % 5]; r += G(`rotate(${q} ${a + 30} ${b + 36})`, R(a, b, 58, 70, c[k % 6], 2, 3) + (k % 3 === 1 ? E(a + 29, b + 34, 14, 14, "#f2a58c", 0) + N(`M${a + 10} ${b + 60}l16 -18l12 10l8 -6l6 14Z`, "#a9d3a2") : lines(a + 10, b + 22, 38, 4, 11, "#d5cbbb", 5)) + E(a + 29, b + 7, 4.5, 4.5, "#e5735a", 0)); k++; } return r; })();
const BK = ["#f2a58c", "#a8d8ea", "#ffe08a", "#a9d3a2", "#c9b6dd", "#f7c9b2", "#8fb7cf", "#f6d9a8", "#9fd3bf"];
/** 책꽂이 한 줄. gaps: [[시작, 끝]] 은 비운다 */
export const books = (x, y, w, h, seed = 1, gaps = []) => { let r = "", c = x, i = seed; while (c < x + w - 16) { const bw = 20 + (i * 7) % 17, bh = h * (.72 + ((i * 13) % 10) / 45), g = gaps.find(([a, b]) => c + bw > a && c < b); if (g) { c = Math.max(c + 1, g[1]); i++; continue; } if (c + bw > x + w) break; r += R(c, n1(y + h - bh), bw, n1(bh), BK[(i * 4 + seed) % 9], 3, 3.2) + R(c + 4, n1(y + h - bh * .82), bw - 8, 6, "#fff", 1, 0, 'opacity=".75"') + R(c + 4, n1(y + h - bh * .24), bw - 8, 5, "#fff", 1, 0, 'opacity=".55"'); c += bw; i++; } return r; };
export const shelf = (x, y, w, rows, rh, seed = 1, gaps = {}) => R(x, y, w, rows * rh + 16, "#e0b27e", 6, 5) + Array.from({ length: rows }, (_, i) => R(x + 14, y + 14 + i * rh, w - 28, rh - 14, "#c99a68", 2, 3) + N(`M${x + 16} ${y + 16 + i * rh}h${w - 32}v14h-${w - 32}Z`, "#8a5a3c", .22) + books(x + 20, y + 16 + i * rh, w - 40, rh - 18, seed + i * 3, gaps[i] || [])).join("");
export const desk = (x, y, w, o = {}) => { const h = o.h || 26, bot = o.bot || 790, d = o.d || 46; return shadow(x + w / 2, bot + 2, w * .52, 14) + R(x + 34, y + d, 20, bot - y - d, "#a7b4b6", 3) + R(x + w - 54, y + d, 20, bot - y - d, "#a7b4b6", 3) + (o.panel ? R(x + 20, y + d + h - 4, w - 40, bot - y - d - h, "#dcae78", 4) : "") + P(`M${x + 30} ${y}H${x + w - 30}L${x + w} ${y + d}H${x}Z`, o.c || "#f5d3a1") + N(`M${x + 50} ${y + 8}H${x + w * .5}l-20 10H${x + 38}Z`, "#fff", .35) + R(x, y + d - 2, w, h, "#e0b27e", 5); };
export const plant = (x, y, k = 1) => at(x, y, 0, P("M0 -40C-6 -80 -40 -92 -54 -84C-48 -60 -26 -44 0 -40C-6 -96 6 -124 20 -130C34 -104 24 -64 0 -40C20 -78 48 -82 58 -72C48 -52 24 -42 0 -40Z", "#a9d3a2") + P("M-28 -44H28L20 0H-20Z", "#f2a58c") + R(-33, -52, 66, 14, "#f7bfa4", 4), k);
export const sweat = (x, y, a = 0, k = 1) => at(x, y, a, P("M0 -16C12 0 12 12 0 13C-12 12 -12 0 0 -16Z", "#bfe4f5", 3), k);
export const pencil = (x, y, a, k = 1, c = "#ffc95c") => at(x, y, a, P("M-9 -26H9V-120H-9Z", c) + T("M0 -30V-116", "#fff", 4, 'opacity=".5"') + P("M-9 -26H9L0 0Z", "#fbe3c4") + P("M-3.6 -10H3.6L0 0Z", "#4a3a34", 2) + R(-9, -132, 18, 12, "#c9d3d6", 1) + R(-9, -148, 18, 17, "#f2a08c", 5), k);
export const cookie = (x, y, r = 24, f = .55) => E(x, y + 5, r, r * f, "#c98f57") + E(x, y, r, r * f, "#e8b877") + [[-.45, -.1], [.1, -.4], [.4, .15], [-.1, .4]].map(([a, b]) => E(n1(x + a * r), n1(y + b * r * f), r * .13, r * .1, "#7a4a30", 0)).join("");
export const pop = (x, y, n, r1, r2, a0 = 0, a1 = 360, c = "#f0a24f") => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - (a1 - a0 === 360 ? 0 : 1))) * Math.PI / 180; return T(`M${n1(x + Math.cos(a) * r1)} ${n1(y + Math.sin(a) * r1)}L${n1(x + Math.cos(a) * r2)} ${n1(y + Math.sin(a) * r2)}`, c, 5); }).join("");
