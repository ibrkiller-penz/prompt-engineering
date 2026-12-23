import { useRef, type PointerEvent as RPE } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { AxisPlot, type AxisBar } from "../../highv2/widgets/axis-chart";

/**
 * 눈금 내리기. 손잡이를 끌거나 단추를 눌러 시작 눈금을 start 에서 0 까지 내린다.
 * fire, wood 는 왼쪽과 오른쪽 막대의 값(개), labels 는 막대 이름. ask 를 켜면 비율을 덮어 두고, 막대를 재어 본 뒤 누른다.
 * week 를 주면 0까지 내린 뒤 [다섯 가지 모두 보기]가 켜진다. 상태는 useBoard 라서 장을 넘겨도 남는다.
 */
export function AxisChart({ fire, wood, start, top, w, h, labels, week, weekTop = 30, id = "axis", ask }: { fire: number; wood: number; start: number; top: number; w: number; h: number; labels: [string, string]; week?: AxisBar[]; weekTop?: number; id?: string; ask?: boolean }) {
  const [st, set] = useBoard<{ at: number | null; show: boolean; all: boolean }>(`axis:${id}`, { at: null, show: false, all: false });
  const [seen, setSeen] = useBoard(`axisq:${id}`, false);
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
      <AxisPlot bars={all ? week! : [{ label: labels[0], v: fire }, { label: labels[1], v: wood }]} start={at} top={all ? weekTop : top} w={w - SW - PW - 48} h={h} show={st.show} mark unit="개" />
      <div style={{ width: PW, flex: "none", display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", fontSize: 40, fontWeight: 700 }}><span>시작 눈금</span><b style={{ fontSize: 92, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{at}개</b></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Btn kind="fill" disabled={at === 0} onClick={() => to(at - 1)} style={{ minHeight: 108, fontSize: 38, padding: "10px 6px", whiteSpace: "nowrap" }}>−1 내리기</Btn>
          <Btn disabled={at === start} onClick={() => to(at + 1)} style={{ minHeight: 108, fontSize: 38, padding: "10px 6px", whiteSpace: "nowrap" }}>+1 올리기</Btn>
        </div>
        <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "8px 24px", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
          {ask && !seen ? <button type="button" onClick={() => setSeen(true)} style={{ flex: 1, fontSize: 44, fontWeight: 700, lineHeight: 1.45 }}>막대 높이를 재 보자.<br />몇 배로 보이나?<span style={{ display: "block", fontSize: 32, fontWeight: 500, color: "#41574b" }}>재고 나서 누른다</span></button> : all ? <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.5 }}>지난달 분실물함<br />눈금 {at}개에서 {weekTop}개</p> : <>
            <p style={{ fontSize: 34 }}>보이는 막대 길이의 비<br />{labels[0]} ÷ {labels[1]}</p>
            <p style={{ fontSize: 116, fontWeight: 700, lineHeight: 1.1, color: "var(--unit)", fontVariantNumeric: "tabular-nums" }}>{ratio(at)}배</p>
            {at !== start && <p style={{ fontSize: 32 }}>눈금 {start}에서 볼 때는 {ratio(start)}배</p>}
          </>}
        </div>
        {st.show && <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.35, background: "#ffe27a", borderRadius: 8, padding: "14px 20px", textAlign: "center" }}>{fire}개와 {wood}개, 차이 {Math.abs(fire - wood)}개</p>}
        <div style={{ display: "flex", gap: 14 }}>
          <Btn onClick={() => { set({ at: null, show: false, all: false }); setSeen(false); }} style={{ padding: "14px 6px", flex: 1, whiteSpace: "nowrap" }}>되돌리기</Btn>
          {week && <Btn disabled={!st.show} on={all} onClick={() => set((p) => ({ ...p, all: !p.all }))} style={{ padding: "14px 14px", flex: "none", fontSize: 32, whiteSpace: "nowrap" }}>{all ? "두 가지만 보기" : "다섯 가지 모두 보기"}</Btn>}
        </div>
      </div>
    </div>
  );
}
