import { TOPICS } from "../../highv2/groups";
import { Big } from "../widgets/BigSheet";
import { Gap, Q, STable, Sheet } from "../../highv2/sheet";
import { CIRC, GAPS, MEMO, PROJECTS } from "../widgets/projects";
// 주제별 네 판과, 봉투에 넣을 AI 글 한 쪽(네 조각으로 자른다)
const T1 = "부탁하고 받아 보기", ASK = "우리가 바란 것과 어디가 다를까?";
export default function S14() {
  return <>{TOPICS.map((t) => { const p = PROJECTS[t]; return (
    <Sheet key={t} n={14} title={T1} ask={ASK} code={`${t}. ${p.name}`}><Big tight>
      <p style={{ marginTop: "-1mm" }}><Gap w={12} />모둠 &nbsp; 내 역할에 동그라미: &nbsp;부탁하는 사람 / AI 역할 / 살피는 사람 / 적는 사람</p>
      <section className="hs-case" style={{ fontSize: "12.5pt", lineHeight: 1.6 }}><p>{p.situation}</p><p><b>꼭 넣을 것</b> &nbsp;1. {p.must[0]} &nbsp; 2. {p.must[1]}</p><p><b>안 할 것</b> &nbsp;{p.not}</p></section>
      <Q n={1} title="부탁하기 전 네 줄"><STable h={13} widths={["28%", "72%"]} rows={[["왜 하나", <span key="a" style={{ display: "block", textAlign: "right" }}>를 도우려고</span>], ["꼭 지킬 것", <>1.<Gap w={48} /> &nbsp; 2.<Gap w={48} /></>], ["안 할 것", ""], ["어디까지 하면 끝", <>꼭 지킬 것 <Gap w={12} />가지가 다 들어간 네 문장</>]]} /></Q>
      <Q n={2} title="받은 글에서 어긋난 곳 찾기"><STable h={16} widths={["30%", "70%"]} head={["어디가", "문장 번호나 낱말"]} rows={GAPS.map((g) => [g, ""])} /></Q>
      <Q n={3} title="다음 주의 나에게 쓰는 쪽지 (혼자)"><STable h={15.5} widths={["30%", "70%"]} rows={MEMO.map((l, i) => [`${CIRC[i]} ${l.h}`, ""])} /></Q>
    </Big></Sheet>); })}
    <Sheet n={14} title="봉투에 넣을 글" ask={ASK} code="교사용"><Big tight>
      <p style={{ marginTop: "-1mm" }}>점선을 따라 잘라, 모둠의 주제에 맞는 조각을 사람 수만큼 봉투에 넣는다. 네 명이면 이 쪽을 네 번 뽑는다.</p>
      <div style={{ display: "grid", gap: "5mm" }}>{TOPICS.map((t) => <section key={t} style={{ border: ".5mm dashed #111", padding: "4mm 7mm", height: "50mm", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <p><b>{t}. {PROJECTS[t].name}</b> &nbsp;<span className="hs-tag">수업용으로 만든 AI 글</span></p>{PROJECTS[t].ai.map((s, i) => <p key={s} style={{ fontSize: "14pt" }}><b>{i + 1}</b>&nbsp; {s}</p>)}</section>)}</div>
    </Big></Sheet></>;
}
