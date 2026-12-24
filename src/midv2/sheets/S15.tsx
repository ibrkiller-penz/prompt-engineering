import { TOPICS, type Topic } from "../../highv2/groups";
import { Gap, Q, STable, Sheet } from "../../highv2/sheet";
import { CIRC, DECISION, FIVE_Q, PROJECTS } from "../widgets/projects";

function Card({ t }: { t: Topic }) {
  const c = PROJECTS[t].card;
  return <section className="hs-case" style={{ padding: "2mm 4mm" }}><p><b>자료 카드. {c.title}</b> &nbsp;<span className="hs-tag">수업용으로 만든 자료</span></p><p>{c.note}</p>
    {c.tables.map((x, i) => <div key={i} style={{ margin: "1mm 0" }}><STable h={5} head={x.head} rows={x.rows} /></div>)}{c.more?.map((m) => <p key={m} style={{ fontSize: "9.3pt", lineHeight: 1.35 }}>{m}</p>)}</section>;
}
const Who = () => <span style={{ fontWeight: 500, fontSize: "9.5pt" }}> &nbsp;맡은 사람: <Gap w={22} /></span>;

export default function S15() {
  return <>{TOPICS.map((t) => (
    <Sheet key={t} n={15} title="다시 시작해서 끝내기" ask="더 고칠까, 여기서 끝낼까?" code={`${t}. ${PROJECTS[t].name}`}>
      <p style={{ marginTop: "-7.9mm", textAlign: "right" }}><Gap w={12} />모둠</p>
      <Card t={t} />
      <Q n={1} title="확인하기"><p>문장 <Gap w={9} />번은 자료 카드와 맞춰 보니 &nbsp;□ 확인함 &nbsp;□ 내용이 다름 &nbsp;□ 찾지 못함</p><p style={{ display: "flex", marginTop: "1.5mm" }}>까닭:<span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} /></p></Q>
      <Q n={2} title={<>고친 다섯 문장<Who /></>}>{[1, 2, 3, 4, 5].map((i) => <p key={i} style={{ height: { 가: "6.8mm", 나: "8mm", 다: "8.2mm", 라: "7mm" }[t], display: "flex", alignItems: "flex-end", borderBottom: ".25mm solid #888" }}><b>{i}</b></p>)}</Q>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4mm" }}>
        <Q n={3} title={<>결정 다섯 줄<Who /></>}><STable h={9.4} widths={["40%", "60%"]} rows={DECISION.map((d, i) => [`${CIRC[i]} ${d === "고른 까닭과 이름표" ? "까닭과 이름표" : d}`, ""])} /></Q>
        <Q n={4} title={<>사용 표시문<Who /></>}><table className="hs-t"><colgroup><col style={{ width: "36%" }} /><col /></colgroup><tbody>{[["쓴 도구", "수업용 AI 답(역할극)", 9.4], ["쓴 곳", "", 9.4], ["AI가 한 일", "", 9.4], ["우리가 확인하고 고친 일", "", 18.8]].map(([a, b, h]) => <tr key={a} style={{ height: `${h}mm` }}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></Q>
      </div>
      <Q n={5} title={<>마무리 다섯 질문<Who /></>}><STable h={14} widths={["20%", "20%", "20%", "20%", "20%"]} head={FIVE_Q.map((q, i) => `${CIRC[i]} ${q.s}`)} rows={[["", "", "", "", ""]]} /><p style={{ marginTop: "1.5mm" }}>지금 상태에 동그라미: &nbsp;검토본 &nbsp;/ &nbsp;확정본</p></Q>
      <Q n={6} title="나가기 전 한 줄 (혼자)"><p style={{ display: "flex" }}>처음 받은 글에서 바꾼 문장 하나는 <Gap w={9} />번이다. 까닭은<span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} /></p><p style={{ display: "flex", marginTop: "3.5mm" }}>다음 시간의 나에게:<span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} /></p></Q>
    </Sheet>))}</>;
}
