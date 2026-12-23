import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
/* 10차시 "80명 세기". 세로로 8명씩 10줄. 앞 6줄(48명)이 지난주에 안 간 사람, 그 가운데 앞 3줄(24명)이 놀 시간이 모자란 사람 */
const NO = 48, PLAY = 24, ALL = 80;
export function Count80() {
  const [s, set] = useBoard("s", 0); // 0 모두, 1 안 간, 2 놀 시간, 3 48명만, 4 80명 다
  const [half, setHalf] = useBoard("half", false);
  const W = 1130, H = 700, cw = 110, ch = H / 8;
  const go = (k: number) => { set(k); setHalf(false); };
  const lim = s === 3 ? NO : ALL;
  const read = [["대답한 5학년", "80명"], ["안 갔다", "48명"], ["놀 시간이 모자라서", "24명"], ["48명 중에", "24명"], ["80명 중에", "24명"]][s];
  return <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 32 }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="사람 그림 80명. 8명씩 열 줄" style={{ flex: "none", background: "#fff", borderRadius: 8 }}>
      <defs><pattern id="e-play" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#74459f" /><rect width="4" height="14" fill="#d9c2f0" /></pattern></defs>
      {Array.from({ length: ALL }, (_, i) => { const c = Math.floor(i / 8), r = i % 8, x = c * cw + 15, y = r * ch, cx = x + cw / 2, no = i < NO, pl = i < PLAY; return (
        <g key={i} opacity={i < lim ? 1 : 0.1} style={{ transition: "opacity .3s" }}>
          <rect x={x + 5} y={y + 4} width={cw - 10} height={ch - 8} rx={10} fill={s >= 1 && no ? "#ffe9a0" : "transparent"} stroke={s >= 1 && no ? "#1d2b24" : "transparent"} strokeWidth={4} />
          <g fill={s >= 2 && pl ? "url(#e-play)" : "#a9bfce"} stroke="#1d2b24" strokeWidth={2}><circle cx={cx} cy={y + 27} r={14} /><path d={`M${cx - 26} ${y + ch - 10} v-8 a26 24 0 0 1 52 0 v8 z`} /></g>
        </g>); })}
      {half && <line x1={15 + cw * (lim / 16)} x2={15 + cw * (lim / 16)} y1={0} y2={H} stroke="#c93a22" strokeWidth={12} strokeDasharray="26 14" />}
    </svg>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
      <div aria-live="polite" style={{ flex: 1, background: "#1d2b24", color: "#fff", borderRadius: 10, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}><p style={{ fontSize: 50, fontWeight: 700 }}>{read[0]}</p><p style={{ fontSize: 108, fontWeight: 700, lineHeight: 1.15, color: "#ffe27a" }}>{read[1]}</p>{half && <p style={{ fontSize: 48, fontWeight: 700 }}>{s === 3 ? "딱 절반이다" : "절반(40명)이 안 된다"}</p>}</div>
      <Btn big on={s === 1} onClick={() => go(1)}>1 안 간 사람</Btn>
      <Btn big disabled={s < 1} on={s === 2} onClick={() => go(2)}>2 놀 시간이 모자란 사람</Btn>
      <div style={{ display: "flex", gap: 14 }}><Btn big disabled={s < 2} on={s === 3} onClick={() => go(3)} style={{ flex: 1, padding: "10px 4px" }}>48명만</Btn><Btn big disabled={s < 2} on={s === 4} onClick={() => go(4)} style={{ flex: 1, padding: "10px 4px" }}>80명 다</Btn></div>
      <div style={{ display: "flex", gap: 14 }}><Btn disabled={s < 3} on={half} onClick={() => setHalf(!half)} style={{ flex: 1.4 }}>절반 금 긋기</Btn><Btn onClick={() => go(0)} style={{ flex: 1 }}>처음으로</Btn></div>
    </div>
  </div>;
}
