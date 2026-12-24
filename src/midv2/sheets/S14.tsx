import { TOPICS } from "../../highv2/groups";
import { Gap, Q, STable, Sheet } from "../../highv2/sheet";
import { CIRC, FOUR_LINES, PROJECTS, SIX_LINES } from "../widgets/projects";
// 주제별 네 판. 접는 선은 종이 아래에서 55mm 위에 온다(아래 여백 12mm + 접히는 칸 43mm)
export default function S14() {
  return <>{TOPICS.map((t) => { const p = PROJECTS[t]; return (
    <Sheet key={t} n={14} title="부탁하고 받아 보기" ask="우리가 바란 것과 어디가 다를까?" code={`${t}. ${p.name}`}>
      <p style={{ marginTop: "-1.5mm" }}><Gap w={12} />모둠 &nbsp; 맡은 역할: 부탁 / AI / 확인 / 적기</p>
      <section className="hs-case" style={{ padding: "1.5mm 4mm" }}><p><b>상황</b> {p.situation}</p><p><b>꼭 넣을 것</b> {p.must} &nbsp; <b>안 할 것</b> {p.not} &nbsp; <b>길이</b> 다섯 문장</p></section>
      <Q n={1} title="부탁하기 전 네 줄 (모둠이 함께, 각자 적기)"><STable h={20} widths={["25%", "25%", "25%", "25%"]} head={FOUR_LINES.map((l) => l.h)} rows={[["", "", "", <div key="e" style={{ height: "18mm" }}>다섯 문장,</div>]]} /><p style={{ marginTop: "3mm", display: "flex" }}>되말하기를 듣고 고친 말:<span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} /></p></Q>
      <Q n={2} title="어긋난 곳 찾기"><STable h={11.5} widths={["18%", "26%", "56%"]} head={["어디", "문장 번호나 낱말", "까닭"]} rows={[["빠짐", "", ""], ["덧붙음", "", ""], ["확인 필요", "", ""]]} /></Q>
      <Q n={3} title="다시 시작 여섯 줄 (혼자)"><STable h={10.4} widths={["30%", "70%"]} rows={SIX_LINES.map((l, i) => [<span key={l.h}>{CIRC[i]} {l.h}{i === 3 && <small> (확인 못 한 것)</small>}{i === 4 && <small> (고르지 못한 것)</small>}</span>, ""])} /></Q>
      <section style={{ marginTop: "auto", height: "43mm", flex: "none", borderTop: ".4mm dashed #111", position: "relative", paddingTop: "4mm" }}>
        <span style={{ position: "absolute", top: "-2.6mm", left: "50%", transform: "translateX(-50%)", background: "#fff", padding: "0 3mm", fontSize: "8.5pt" }}>접는 선 (AI 역만 먼저 펴세요)</span>
        <p><b>AI 답</b> &nbsp;<span className="hs-tag">수업용으로 만든 것</span></p>
        {p.ai.map((s, i) => <p key={i} style={{ fontSize: "11pt", lineHeight: 1.55 }}><b>{i + 1}</b>&nbsp; {s}</p>)}
      </section>
    </Sheet>); })}</>;
}
