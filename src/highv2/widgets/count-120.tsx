import { useEffect } from "react";
import { Btn } from "../kit";
import { useBoard } from "../store";
/* 10차시 전용 활동 "120명 세기". 1~78번이 남긴 적 있는 사람, 그 가운데 1~39번이 맛과 메뉴 */
const ALL = 120, LEFT = 78, TASTE = 39;
interface St { stage: 0 | 1 | 2; base: 0 | 78 | 120; saw78: boolean; saw120: boolean; more: boolean; /** 세어 나간 사람 수 */ k: number; /** 드러난 사람 수(차례로 켜지는 움직임) */ lit: number }
const INIT: St = { stage: 0, base: 0, saw78: false, saw120: false, more: false, k: 0, lit: 0 };
const WHY = [{ to: 39, n: 39, t: "맛과 메뉴", p: "c-taste" }, { to: 62, n: 23, t: "양이 많아서", p: "c-much" }, { to: 72, n: 10, t: "시간이 모자라서", p: "c-time" }, { to: 78, n: 6, t: "기타", p: "c-etc" }];
export function Count120() {
  const [s, set] = useBoard<St>("count", INIT);
  const goal = s.stage === 1 ? LEFT : s.stage === 2 ? TASTE : 0;
  useEffect(() => { if (s.lit >= goal) return; const t = setTimeout(() => set((p) => ({ ...p, lit: Math.min(goal, p.lit + 3) })), 45); return () => clearTimeout(t); }, [s.lit, goal, set]);
  const pool = s.base === 120 ? ALL : s.base === 78 ? LEFT : s.stage === 2 ? TASTE : s.stage === 1 ? LEFT : ALL;
  const count = (n: number) => set((p) => ({ ...p, k: Math.max(0, Math.min(pool, n)) }));
  const line = Math.min(pool, (Math.floor(s.k / 12) + 1) * 12);
  const read = s.more ? null : s.base === 78 ? ["78명 중 39명", "50%"] : s.base === 120 ? ["120명 중 39명", "32.5%"] : s.stage === 2 ? ["맛과 메뉴를 고른 사람", `${s.lit}명`] : s.stage === 1 ? ["남긴 적 있는 사람", `${s.lit}명`] : ["설문에 답한 사람", "120명"];
  const W = 1130, H = 636, cw = 86, ch = 60, TOP = 18;
  return <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 30 }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="사람 그림 120명. 가로 12명, 세로 10줄" style={{ flex: "none", background: "#fff", borderRadius: 8 }}>
      <defs>
        <pattern id="c-taste" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#74459f" /><rect width="4" height="14" fill="#c9a9e6" /></pattern>
        <pattern id="c-much" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff" /><circle cx="6" cy="6" r="4" fill="#1f66a8" /></pattern>
        <pattern id="c-time" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#ffe27a" /><rect width="10" height="4" fill="#1d2b24" /></pattern>
        <pattern id="c-etc" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#c93a22" /></pattern>
      </defs>
      {Array.from({ length: ALL }, (_, i) => {
        const n = i + 1, x = (i % 12) * cw + 6, y = Math.floor(i / 12) * ch + TOP, cx = x + cw / 2, dim = s.base === 78 && n > LEFT;
        const out = (s.stage === 2 || (s.stage === 1 && n <= s.lit)) && n <= LEFT;
        const why = WHY.find((w) => n <= w.to);
        const fill = s.more && why ? `url(#${why.p})` : s.stage === 2 && n <= s.lit && n <= TASTE ? "url(#c-taste)" : "#b9cbd8";
        return <g key={n} role="button" aria-label={`${n}번째 사람까지 세기`} onClick={() => count(s.k === n ? n - 1 : n)} style={{ cursor: "pointer", opacity: dim ? 0.14 : 1 }}>
          <rect x={x + 2} y={y + 2} width={cw - 4} height={ch - 4} rx={8} fill={n <= s.k ? "#ffe27a" : "transparent"} stroke={out ? "#1d2b24" : "transparent"} strokeWidth={5} />
          <g fill={fill} stroke="#1d2b24" strokeWidth={1.5}><circle cx={cx} cy={y + 17} r={10} /><path d={`M${cx - 20} ${y + ch - 7} v-8 a20 20 0 0 1 40 0 v8 z`} /></g>
        </g>;
      })}
      <rect x={W - 88} y={TOP} width={76} height={600} rx={8} fill="#e6efe9" />{s.k === 0 && <text x={W - 50} fontSize={30} fontWeight={700} textAnchor="middle" fill="#41574b"><tspan x={W - 50} y={300}>센</tspan><tspan x={W - 50} y={338}>수</tspan></text>}
      {Array.from({ length: 10 }, (_, r) => { const end = Math.min(s.k, (r + 1) * 12); return s.k > r * 12 && <text key={r} x={W - 50} y={r * ch + TOP + ch / 2 + 13} fontSize={38} fontWeight={700} textAnchor="middle" fill="#1d2b24">{end}</text>; })}
    </svg>
    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 12, justifyContent: "space-between" }}>
      <div style={{ flex: 1, background: "#1d2b24", color: "#fff", borderRadius: 8, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", padding: "6px 16px" }} aria-live="polite">{read ? <><p style={{ fontSize: 44, fontWeight: 700 }}>{read[0]}</p><p style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.1, color: "#ffe27a", fontVariantNumeric: "tabular-nums" }}>{read[1]}</p></>
        : WHY.map((w) => <p key={w.t} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, lineHeight: 1.22, fontWeight: 700 }}><svg width={44} height={32} aria-hidden><rect width={44} height={36} fill={`url(#${w.p})`} stroke="#fff" strokeWidth={3} /></svg><span style={{ flex: 1, textAlign: "left" }}>{w.t}</span><span style={{ color: "#ffe27a" }}>{w.n}명</span></p>)}</div>
      <Btn on={s.stage >= 1} onClick={() => set((p) => ({ ...INIT, stage: 1, saw78: p.saw78, saw120: p.saw120 }))}>남긴 적 있는 사람</Btn>
      <Btn disabled={s.stage < 1} on={s.stage >= 2} onClick={() => set((p) => ({ ...p, stage: 2, base: 0, more: false, k: 0, lit: 0 }))}>맛과 메뉴를 고른 사람</Btn>
      <div style={{ display: "flex", gap: 12 }}><Btn disabled={s.stage < 2} on={s.base === 78 && !s.more} onClick={() => set((p) => ({ ...p, base: 78, saw78: true, more: false, k: 0, lit: TASTE }))} style={{ flex: 1, padding: "10px 8px" }}>78명 중에서</Btn><Btn disabled={s.stage < 2} on={s.base === 120 && !s.more} onClick={() => set((p) => ({ ...p, base: 120, saw120: true, more: false, k: 0, lit: TASTE }))} style={{ flex: 1, padding: "10px 8px" }}>120명 중에서</Btn></div>
      <div style={{ display: "flex", gap: 12 }}><Btn disabled={s.stage < 2 || !s.saw78 || !s.saw120} on={s.more} onClick={() => set((p) => ({ ...p, more: !p.more, k: 0 }))} style={{ flex: 1.5, padding: "10px 8px" }}>다른 까닭 보기</Btn><Btn onClick={() => set(INIT)} style={{ flex: 1, padding: "10px 8px" }}>되돌리기</Btn></div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", background: "#dce8e0", borderRadius: 8, padding: 10 }}><b style={{ flex: 1, fontSize: 36, textAlign: "center", whiteSpace: "nowrap" }}>{s.k}명 셈</b><Btn disabled={!s.k} onClick={() => count(s.k - 1)} style={{ padding: "10px 16px" }}>−1</Btn><Btn disabled={s.k >= pool} onClick={() => count(s.k + 1)} style={{ padding: "10px 16px" }}>한 명</Btn><Btn disabled={s.k >= pool} onClick={() => count(line)} style={{ padding: "10px 16px" }}>한 줄</Btn></div>
    </div>
  </div>;
}
