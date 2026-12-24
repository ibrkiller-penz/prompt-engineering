import { TOPICS, type Topic } from "../../highv2/groups";
import { Big } from "../widgets/BigSheet";
import { Gap, Q, STable, Sheet } from "../../highv2/sheet";
import { CIRC, LABELS, PROJECTS } from "../widgets/projects";

function Card({ t }: { t: Topic }) {
  const c = PROJECTS[t].card;
  return <section className="hs-case" style={{ padding: "2mm 4mm", fontSize: "11.5pt", lineHeight: 1.5 }}><p><b>자료 카드. {c.title}</b> &nbsp;<span className="hs-tag">수업용으로 만든 자료</span></p><p>{c.note}</p>
    {c.tables.map((x, i) => <div key={i} style={{ margin: "1mm 0" }}><STable h={6} head={x.head} rows={x.rows} /></div>)}{c.more?.map((m) => <p key={m}>{m}</p>)}</section>;
}
const Fill = () => <span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} />;
export default function S15() {
  return <>{TOPICS.map((t) => { const p = PROJECTS[t]; return (
    <Sheet key={t} n={15} title="고쳐서 끝내기" ask="더 고칠까, 여기서 끝낼까?" code={`${t}. ${p.name}`}><Big tight>
      <p style={{ marginTop: "-7.9mm", textAlign: "right" }}><Gap w={12} />모둠</p>
      <Card t={t} />
      <Q n={1} title="자료와 맞춰 보기"><p>확인할 문장 <Gap w={10} />번 &nbsp; □ 확인함 &nbsp; □ 내용이 다름 &nbsp; □ 찾지 못함</p></Q>
      <Q n={2} title="고치기. 바뀐 문장만 다시 쓰세요"><STable h={12.6} widths={["40%", "16%", "44%"]} head={["받은 글", "동그라미", "고친 문장"]} rows={[...p.ai.map((s, i) => [<span key={i} style={{ fontSize: "10pt" }}>{i + 1}. {s}</span>, <span key="o" style={{ fontSize: "9.5pt", whiteSpace: "nowrap" }}>둔다/고친다/뺀다</span>, ""]), [<b key="n">빠진 것을 넣은 문장</b>, "", ""]]} /></Q>
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "5mm" }}>
        <Q n={3} title="정한 것 네 줄"><STable h={10.5} widths={["42%", "58%"]} rows={[["① 정한 것", ""], ["② 까닭", ""], ["③ 고르지 않은 것", ""], ["④ 다시 볼 때", <span key="w" style={{ display: "block", textAlign: "right" }}>하면</span>]]} /></Q>
        <Q n={4} title="도움받은 곳 밝히기"><STable h={10.5} widths={["34%", "66%"]} rows={[["AI를 어디에 사용했나", "처음 네 문장"], ["AI가 한 일", "처음 글을 썼다(역할극)"], [<span key="u" style={{ display: "block", height: "15mm" }}>우리가 한 일</span>, ""]]} /></Q>
      </div>
      <p style={{ marginTop: "-2mm" }}>②의 이름표: {LABELS.join(" / ")}</p>
      <Q n={5} title="끝내기 네 질문"><div style={{ lineHeight: 2 }}><p>{CIRC[0]} 처음에 하려던 것: {p.name} &nbsp; {CIRC[1]} 정한 데까지 ( 했다 / 아직이다 )</p><p style={{ display: "flex" }}>{CIRC[2]} 남은 것:<Fill />&nbsp; {CIRC[3]} 다시 볼 때:<Fill /></p></div></Q>
      <Q n={6} title="나가기 전 한 줄 (혼자)"><p style={{ display: "flex", marginTop: "2mm" }}>오늘 우리는 <Gap w={34} />을(를) ( 고쳤다 / 넣었다 / 뺐다 ). 까닭은<Fill /></p></Q>
    </Big></Sheet>); })}</>;
}
