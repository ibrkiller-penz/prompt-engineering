import { useRef, type PointerEvent as RPE } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { AxisPlot } from "../../highv2/widgets/axis-chart";
/* 10차시 "그래프 내리기". 동화 26권과 역사 18권. 시작 눈금을 10에서 0까지 내린다. 두 장이 상태를 함께 쓰지 않는다 */
const A = 26, B = 18, S = 10, TOP = 30, BARS = [{ label: "동화", v: A }, { label: "역사", v: B }];
export const CutChart = ({ w = 900, h = 640 }: { w?: number; h?: number }) => <AxisPlot bars={BARS} start={S} top={TOP} w={w} h={h} unit="권" />;
export function PullChart() {
  const [at, setAt] = useBoard("at", S);
  const [say, setSay] = useBoard("say", false);
  const box = useRef<HTMLDivElement>(null), drag = useRef(false);
  const to = (v: number) => setAt(Math.max(0, Math.min(S, Math.round(v))));
  const H = 740, K = 110, T = H - 148;
  const pull = (e: RPE) => { const r = box.current!.getBoundingClientRect(), m = (r.height * K) / 2 / (T + K); to(S * (1 - (e.clientY - r.top - m) / (r.height - m * 2))); };
  const y = T * (1 - at / S);
  return <div style={{ display: "flex", gap: 30, height: H }}>
    <div style={{ width: 130, flex: "none", paddingTop: 64 - K / 2 }}><div ref={box} role="slider" tabIndex={0} aria-label="시작 눈금" aria-valuemin={0} aria-valuemax={S} aria-valuenow={at} aria-orientation="vertical"
      onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); pull(e); }} onPointerMove={(e) => drag.current && pull(e)} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}
      onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); to(at - 1); } if (e.key === "ArrowUp") { e.preventDefault(); to(at + 1); } }} style={{ position: "relative", height: T + K, touchAction: "none", cursor: "grab" }}>
      <i style={{ position: "absolute", left: 56, top: K / 2, bottom: K / 2, width: 18, borderRadius: 9, background: "#bccdc3" }} />
      <b style={{ position: "absolute", left: 0, top: y, width: 130, height: K, borderRadius: 12, background: "#1d2b24", color: "#fff", display: "grid", placeItems: "center", fontSize: 38, lineHeight: 1.15, textAlign: "center" }}>{at ? <span>▼<br />끌기</span> : "다 내림"}</b>
    </div></div>
    <AxisPlot bars={BARS} start={at} top={TOP} w={980} h={H} show={at === 0} mark unit="권" />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, justifyContent: "space-between" }}>
      <p style={{ fontSize: 50, fontWeight: 700 }}>시작하는 수 <b style={{ fontSize: 100, lineHeight: 1 }}>{at}</b></p>
      <Btn big kind="fill" disabled={!at} onClick={() => to(at - 1)}>한 칸 내리기</Btn>
      <Btn big disabled={!at} onClick={() => to(0)}>끝까지 내리기</Btn>
      <div style={{ flex: 1, background: at ? "#fff" : "#ffe27a", border: "3px solid #bccdc3", borderRadius: 10, display: "grid", placeItems: "center", textAlign: "center", padding: 16 }}>{at ? <button type="button" onClick={() => setSay(!say)} style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.4, width: "100%", height: "100%" }}>{say ? (at === S ? <>막대 높이가<br />두 배로 보인다</> : <>두 막대가<br />점점 비슷해진다</>) : <>막대가 어떻게<br />보이나?</>}</button> : <p style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.4 }}>두 배가 아니다.<br />8권 더 많다.</p>}</div>
      <Btn onClick={() => { setAt(S); setSay(false); }}>처음으로</Btn>
    </div>
  </div>;
}
