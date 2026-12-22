import { useRef, type PointerEvent as RPE } from "react";
import { Btn } from "../kit";
import { useBoard } from "../store";

export interface AxisBar { label: string; v: number }
/** 막대그래프 그림만. 세로축은 start 에서 top 까지다. mark 를 켜면 맨 아래 눈금을 크게 짚어 준다. show 는 막대 위 숫자 */
export function AxisPlot({ bars, start, top, w, h, show, mark, unit = "kg" }: { bars: AxisBar[]; start: number; top: number; w: number; h: number; show?: boolean; mark?: boolean; unit?: string }) {
  const L = 120, T = 64, B = 84, ph = h - T - B, pw = w - L - 10, span = top - start;
  const y = (v: number) => T + (ph * (top - v)) / span;
  const thin = span <= 16 ? 1 : 5, big = span <= 6 ? 1 : 5;
  const ticks = Array.from({ length: span + 1 }, (_, i) => start + i);
  const slot = pw / bars.length, bw = Math.min(210, slot * 0.56);
  const px = 40 * Math.min(1, h / 460);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`세로 눈금이 ${start}${unit}에서 ${top}${unit}까지인 막대그래프. ${bars.map((b) => b.label).join(", ")}`} style={{ display: "block", flex: "none" }}>
      <rect x={L} y={T} width={pw} height={ph} fill="#fff" />
      <text x={L - 20} y={T - px * 0.85} fontSize={px * 0.75} textAnchor="end" fill="#41574b">{unit}</text>
      {ticks.map((t) => {
        const lab = t === start || (t % big === 0 && y(start) - y(t) > px * 1.15);
        if (!lab && t % thin) return null;
        return <g key={t}><line x1={L} x2={L + pw} y1={y(t)} y2={y(t)} stroke="#bccdc3" strokeWidth={lab ? 3 : 1.5} />
          {lab && !(mark && t === start) && <text x={L - 20} y={y(t) + px * 0.35} fontSize={px} textAnchor="end" fill="#1d2b24">{t}</text>}</g>;
      })}
      {bars.map((b, i) => { const x = L + slot * (i + 0.5), top0 = Math.min(y(start), y(b.v)); return (
        <g key={b.label}>
          <rect x={x - bw / 2} width={bw} fill="var(--unit)" style={{ y: `${top0}px`, height: `${y(start) - top0}px`, transition: "y .3s, height .3s" }} />
          {show && <text x={x} fontSize={px * 1.35} fontWeight={700} textAnchor="middle" fill="#1d2b24" style={{ transform: `translateY(${top0 - px * 0.5}px)`, transition: "transform .3s" }}>{b.v}{unit}</text>}
          <text x={x} y={h - B + px * 1.4} fontSize={px * 1.15} fontWeight={700} textAnchor="middle" fill="#1d2b24">{b.label}</text>
        </g>); })}
      <line x1={L} x2={L + pw} y1={y(start)} y2={y(start)} stroke="#1d2b24" strokeWidth={6} />
      {mark && <g><rect x={8} y={y(start) - 36} width={L - 20} height={72} rx={8} fill="#ffe27a" stroke="#1d2b24" strokeWidth={4} /><text x={8 + (L - 20) / 2} y={y(start) + 17} fontSize={48} fontWeight={700} textAnchor="middle" fill="#1d2b24">{start}</text></g>}
    </svg>
  );
}

/**
 * 눈금 내리기. 손잡이를 끌거나 단추를 눌러 시작 눈금을 start 에서 0 까지 내린다.
 * fire, wood 는 왼쪽과 오른쪽 막대의 값(11차시는 화요일과 목요일). 다른 요일이면 labels 를 준다.
 * week 를 주면 0까지 내린 뒤 [다섯 요일 모두 보기]가 켜진다. 상태는 useBoard 라서 장을 넘겨도 남는다.
 */
export function AxisChart({ fire, wood, start, top, w, h, labels = ["화", "목"], week, weekTop = 35, id = "axis" }: { fire: number; wood: number; start: number; top: number; w: number; h: number; labels?: [string, string]; week?: AxisBar[]; weekTop?: number; id?: string }) {
  const [st, set] = useBoard<{ at: number | null; show: boolean; all: boolean }>(`axis:${id}`, { at: null, show: false, all: false });
  const at = st.at ?? start;
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const to = (v: number) => { const n = Math.max(0, Math.min(start, Math.round(v))); set((p) => ({ ...p, at: n, show: p.show || n === 0 })); };
  const pull = (e: RPE) => { const r = track.current!.getBoundingClientRect(), m = r.height * (KN / 2 / TH); to(start * (1 - (e.clientY - r.top - m) / (r.height - m * 2))); };
  const KN = 96, TH = h - 64 - 84 + KN, SW = 128, PW = 500;
  const ratio = (s: number) => (wood > s ? ((fire - s) / (wood - s)).toFixed(1) : "?");
  const all = st.all && !!week;
  return (
    <div style={{ width: w, height: h, display: "flex", gap: 24 }}>
      <div style={{ width: SW, flex: "none", paddingTop: 64 - KN / 2 }}>
        <div ref={track} role="slider" tabIndex={0} aria-label="시작 눈금" aria-valuemin={0} aria-valuemax={start} aria-valuenow={at} aria-orientation="vertical"
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); pull(e); }} onPointerMove={(e) => drag.current && pull(e)} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); to(at - 1); } if (e.key === "ArrowUp") { e.preventDefault(); to(at + 1); } }}
          style={{ position: "relative", height: TH, touchAction: "none", cursor: "grab" }}>
          <i style={{ position: "absolute", left: SW / 2 - 9, top: KN / 2, bottom: KN / 2, width: 18, borderRadius: 9, background: "#bccdc3" }} />
          <i style={{ position: "absolute", left: SW / 2 - 9, top: KN / 2, height: (TH - KN) * (1 - at / start), width: 18, borderRadius: 9, background: "#1d2b24" }} />
          <b style={{ position: "absolute", left: 0, top: (TH - KN) * (1 - at / start), width: SW, height: KN, borderRadius: 12, background: "#1d2b24", color: "#fff", display: "grid", placeItems: "center", fontSize: 32, lineHeight: 1.1, textAlign: "center" }}>{at === 0 ? <span>끝까지<br />내림</span> : <span>▼<br />끌기</span>}</b>
        </div>
      </div>
      <AxisPlot bars={all ? week! : [{ label: labels[0], v: fire }, { label: labels[1], v: wood }]} start={at} top={all ? weekTop : top} w={w - SW - PW - 48} h={h} show={st.show} mark />
      <div style={{ width: PW, flex: "none", display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", fontSize: 40, fontWeight: 700 }}><span>시작 눈금</span><b style={{ fontSize: 92, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{at}kg</b></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Btn kind="fill" disabled={at === 0} onClick={() => to(at - 1)} style={{ minHeight: 108, fontSize: 38, padding: "10px 6px", whiteSpace: "nowrap" }}>−1 내리기</Btn>
          <Btn disabled={at === start} onClick={() => to(at + 1)} style={{ minHeight: 108, fontSize: 38, padding: "10px 6px", whiteSpace: "nowrap" }}>+1 올리기</Btn>
        </div>
        <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "8px 24px", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
          {all ? <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.5 }}>다섯 요일의 무게<br />눈금 {at}kg에서 {weekTop}kg</p> : <>
            <p style={{ fontSize: 34 }}>보이는 막대 길이의 비<br />{labels[0]} ÷ {labels[1]}</p>
            <p style={{ fontSize: 116, fontWeight: 700, lineHeight: 1.1, color: "var(--unit)", fontVariantNumeric: "tabular-nums" }}>{ratio(at)}배</p>
            {at !== start && <p style={{ fontSize: 32 }}>눈금 {start}에서 볼 때는 {ratio(start)}배</p>}
          </>}
        </div>
        {st.show && <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.35, background: "#ffe27a", borderRadius: 8, padding: "14px 20px", textAlign: "center" }}>{fire}kg과 {wood}kg, 차이 {Math.abs(fire - wood)}kg</p>}
        <div style={{ display: "flex", gap: 14 }}>
          <Btn onClick={() => set({ at: null, show: false, all: false })} style={{ padding: "14px 6px", flex: 1, whiteSpace: "nowrap" }}>되돌리기</Btn>
          {week && <Btn disabled={!st.show} on={all} onClick={() => set((p) => ({ ...p, all: !p.all }))} style={{ padding: "14px 14px", flex: "none", fontSize: 32, whiteSpace: "nowrap" }}>{all ? "두 요일만 보기" : "다섯 요일 모두 보기"}</Btn>}
        </div>
      </div>
    </div>
  );
}
