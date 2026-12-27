import { useEffect } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
/* 10차시 전용 활동 "100명 세기". 1~60번이 물건을 잃어버린 적 있는 사람, 그 가운데 1~36번이 분실물함에 안 가 본 사람, 그 가운데 1~18번이 어디 있는지 몰랐던 사람 */
const ALL = 100, LOST = 60, NOGO = 36, DUNNO = 18;
interface St { stage: 0 | 1 | 2 | 3; base: 0 | 36 | 100; saw36: boolean; saw100: boolean; more: boolean; /** 세어 나간 사람 수 */ k: number; /** 드러난 사람 수(차례로 켜지는 움직임) */ lit: number }
const INIT: St = { stage: 0, base: 0, saw36: false, saw100: false, more: false, k: 0, lit: 0 };
const GOAL = [0, LOST, NOGO, DUNNO];
const WHY = [{ to: 18, n: 18, t: "어디 있는지 몰라서", p: "m-dunno" }, { to: 27, n: 9, t: "새로 사면 돼서", p: "m-buy" }, { to: 33, n: 6, t: "귀찮아서", p: "m-lazy" }, { to: 36, n: 3, t: "기타", p: "m-etc" }];
export function Count100() {
  const [s, set] = useBoard<St>("count", INIT);
  const goal = GOAL[s.stage];
  useEffect(() => { if (s.lit >= goal) return; const t = setTimeout(() => set((p) => ({ ...p, lit: Math.min(goal, p.lit + 2) })), 45); return () => clearTimeout(t); }, [s.lit, goal, set]);
  const pool = s.base || (s.stage ? goal : ALL);
  const count = (n: number) => set((p) => ({ ...p, k: Math.max(0, Math.min(pool, n)) }));
  const line = Math.min(pool, (Math.floor(s.k / 10) + 1) * 10);
  const to = (stage: 1 | 2 | 3) => set((p) => ({ ...p, stage, base: 0, more: false, k: 0, lit: 0 }));
  const look = (base: 36 | 100) => set((p) => ({ ...p, base, saw36: p.saw36 || base === 36, saw100: p.saw100 || base === 100, more: false, k: 0, lit: DUNNO }));
  const read = s.more ? null : s.base === 36 ? ["36명 중 18명", "50%"] : s.base === 100 ? ["100명 중 18명", "18%"] : s.stage === 3 ? ["어디 있는지 몰랐던 사람", `${s.lit}명`] : s.stage === 2 ? ["분실물함에 안 가 본 사람", `${s.lit}명`] : s.stage === 1 ? ["잃어버린 적 있는 사람", `${s.lit}명`] : ["설문에 답한 사람", "100명"];
  const W = 1090, H = 696, cw = 98, ch = (H - 40) / 10, x0 = (W - cw * 10) / 2, y0 = 20;
  const half = { flex: 1, padding: "10px 8px" } as const;
  return <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 30 }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="사람 그림 100명. 가로 10명, 세로 10줄" style={{ flex: "none", background: "#fff", borderRadius: 8 }}>
      <defs>
        <pattern id="m-dunno" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#74459f" /><rect width="4" height="14" fill="#c9a9e6" /></pattern>
        <pattern id="m-buy" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff" /><circle cx="6" cy="6" r="4" fill="#1f66a8" /></pattern>
        <pattern id="m-lazy" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#ffe27a" /><rect width="10" height="4" fill="#1d2b24" /></pattern>
        <pattern id="m-etc" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#c93a22" /></pattern>
      </defs>
      {Array.from({ length: ALL }, (_, i) => {
        const n = i + 1, x = x0 + (i % 10) * cw, y = y0 + Math.floor(i / 10) * ch, cx = x + cw / 2;
        const dim = s.base === 36 && n > NOGO;
        // 테두리는 잃어버린 사람, 옅은 바탕은 안 가 본 사람, 무늬는 몰랐던 사람
        const out = n <= LOST && (s.stage > 1 || (s.stage === 1 && n <= s.lit));
        const nogo = n <= NOGO && (s.stage > 2 || (s.stage === 2 && n <= s.lit));
        const why = WHY.find((w) => n <= w.to);
        const fill = s.more && why ? `url(#${why.p})` : s.stage === 3 && n <= s.lit && n <= DUNNO ? "url(#m-dunno)" : "#b9cbd8";
        return <g key={n} role="button" aria-label={`${n}번째 사람까지 세기`} onClick={() => count(s.k === n ? n - 1 : n)} style={{ cursor: "pointer", opacity: dim ? 0.14 : 1 }}>
          <rect x={x + 3} y={y + 2} width={cw - 6} height={ch - 4} rx={8} fill={n <= s.k ? "#ffe27a" : nogo ? "#d9c9ea" : "transparent"} stroke={out ? "#1d2b24" : "transparent"} strokeWidth={5} />
          <g fill={fill} stroke="#1d2b24" strokeWidth={1.5}><circle cx={cx} cy={y + 17} r={10} /><path d={`M${cx - 20} ${y + ch - 7} v-8 a20 20 0 0 1 40 0 v8 z`} /></g>
        </g>;
      })}
      {Array.from({ length: 10 }, (_, r) => { const end = Math.min(s.k, (r + 1) * 10); return s.k > r * 10 && <text key={r} x={W - 27} y={y0 + r * ch + ch / 2 + 11} fontSize={30} fontWeight={700} textAnchor="middle" fill="#1d2b24">{end}</text>; })}
    </svg>
    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10, justifyContent: "space-between" }}>
      <div style={{ flex: 1, background: "#1d2b24", color: "#fff", borderRadius: 8, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", padding: "4px 16px" }} aria-live="polite">{read ? <><p style={{ fontSize: 38, fontWeight: 700 }}>{read[0]}</p><p style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.1, color: "#ffe27a", fontVariantNumeric: "tabular-nums" }}>{read[1]}</p></>
        : WHY.map((w) => <p key={w.t} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, lineHeight: 1.18, fontWeight: 700 }}><svg width={40} height={26} aria-hidden><rect width={40} height={26} fill={`url(#${w.p})`} stroke="#fff" strokeWidth={3} /></svg><span style={{ flex: 1, textAlign: "left" }}>{w.t}</span><span style={{ color: "#ffe27a" }}>{w.n}명</span></p>)}</div>
      <Btn on={s.stage >= 1} onClick={() => to(1)}>1 잃어버린 적 있는 사람</Btn>
      <Btn disabled={s.stage < 1} on={s.stage >= 2} onClick={() => to(2)}>2 분실물함에 안 가 본 사람</Btn>
      <Btn disabled={s.stage < 2} on={s.stage >= 3} onClick={() => to(3)}>3 어디 있는지 몰랐던 사람</Btn>
      <div style={{ display: "flex", gap: 12 }}><Btn disabled={s.stage < 3} on={s.base === 36 && !s.more} onClick={() => look(36)} style={half}>36명 중에서</Btn><Btn disabled={s.stage < 3} on={s.base === 100 && !s.more} onClick={() => look(100)} style={half}>100명 중에서</Btn></div>
      <div style={{ display: "flex", gap: 12 }}><Btn disabled={s.stage < 3 || !s.saw36 || !s.saw100} on={s.more} onClick={() => set((p) => ({ ...p, more: !p.more, k: 0 }))} style={{ ...half, flex: 1.5 }}>다른 까닭 보기</Btn><Btn onClick={() => set(INIT)} style={half}>되돌리기</Btn></div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", background: "#dce8e0", borderRadius: 8, padding: 8 }}><b style={{ flex: 1, fontSize: 36, textAlign: "center", whiteSpace: "nowrap" }}>{s.k}명 셈</b><Btn disabled={!s.k} onClick={() => count(s.k - 1)} style={{ padding: "10px 16px" }}>−1</Btn><Btn disabled={s.k >= pool} onClick={() => count(s.k + 1)} style={{ padding: "10px 16px" }}>한 명</Btn><Btn disabled={s.k >= pool} onClick={() => count(line)} style={{ padding: "10px 16px" }}>한 줄</Btn></div>
    </div>
  </div>;
}
