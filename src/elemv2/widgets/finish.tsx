import type { ReactNode } from "react";
import { TOPICS, type Topic } from "../../highv2/groups";
import { Btn, Col, Hi, Memo, Row, T, Timer } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import { DECISION, LABELS, MEMO, PROJECTS, SKY_AFTER, SKY_BEFORE } from "./projects";
import { CardView, Hands, Mark, Side, StageBoard, TopicStrip, useTimer } from "./projects-ui";
// 15차시 화면들

/** 2장. 30초 말하고 얼마나 생각났는지 센다 */
export function Recall({ pic }: { pic: ReactNode }) {
  const [on, setOn] = useBoard("on", false); const { done } = useTimer("rc", 30);
  return <Row gap={50} style={{ flex: 1 }}>
    <Side w={620}>{pic}<Timer id="rc" sec={30} size={150} /></Side>
    {on || done ? <Col style={{ justifyContent: "center" }}><Hands id="stuck" dir="col" options={["다 생각났다", "조금 잊었다", "많이 잊었다"]} size={54} /></Col>
      : <Col gap={48} style={{ justifyContent: "center" }}><T size={66} b>종이 없이 30초 동안 말한다.</T><T size={54}>무엇을 만들고 있었나?<br />무엇이 남았나?</T><div><Btn big onClick={() => setOn(true)}>손 들기</Btn></div></Col>}
  </Row>;
}
/** 3장. 알기 어려웠던 줄에 점 찍기 */
export function Dots() {
  const [log, setLog] = useBoard<number[]>("dots", []);
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={14}>
      {[...MEMO.map((l) => l.h), "다 알아들었다"].map((h, i) => { const k = log.filter((x) => x === i).length; return <button key={h} type="button" aria-label={`${h} 점 ${k}개`} onClick={() => setLog((p) => [...p, i])} style={{ flex: 1, display: "flex", alignItems: "center", gap: 18, textAlign: "left", borderRadius: 8, border: "2px solid #bccdc3", background: i === 4 ? "#dcefe4" : "#fff", padding: "0 24px" }}>
        <span style={{ width: 440, flex: "none", display: "flex", gap: 18, alignItems: "center", fontSize: 48, fontWeight: 700 }}>{i < 4 && <b className="hv-num">{i + 1}</b>}{h}</span>
        <span style={{ flex: 1, display: "flex", gap: 10, flexWrap: "wrap" }}>{Array.from({ length: Math.min(k, 8) }, (_, j) => <i key={j} style={{ width: 48, height: 48, borderRadius: "50%", background: i === 4 ? "#1b7355" : "#c93a22" }} />)}</span></button>; })}
      <Row gap={24} align="center"><Btn disabled={!log.length} onClick={() => setLog((p) => p.slice(0, -1))}>마지막 점 지우기</Btn><T size={36}>줄을 누르면 점이 찍힌다.</T></Row>
    </Col>
    <Side w={600}><T size={54} b>돌아가며 한 줄씩 읽는다.</T><T size={48}>알기 어려운 줄에 점을 찍는다.</T><Timer id="rd" sec={60} size={150} /></Side>
  </Row>;
}
/** 4장. 문장을 자료에 대어 보기 */
export function CheckOne() {
  const fixed = useStep() >= 1;
  return <>
    <Row gap={30}>
      <div style={{ flex: 1.15, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "20px 34px", minHeight: 330 }}><b style={{ fontSize: 38, color: "var(--unit)" }}>AI가 쓴 문장</b><p style={{ fontSize: fixed ? 42 : 56, fontWeight: 700, lineHeight: 1.4, textDecoration: fixed ? "line-through" : undefined, color: fixed ? "#5b6e64" : undefined, textWrap: "balance" }}>{SKY_BEFORE}</p>{fixed && <p style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.4, marginTop: 14 }}><Hi>{SKY_AFTER}</Hi></p>}</div>
      <div style={{ flex: 1, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "20px 34px" }}><b style={{ fontSize: 38, color: "var(--unit)" }}>하늘이의 자료</b><p style={{ fontSize: 50, lineHeight: 1.5 }}>5학년 80명에게 물었다.<br />지난주에 도서관에<br /><b>갔다 32명, 안 갔다 48명</b></p></div>
    </Row>
    <div style={{ marginTop: "auto" }}><Hands id="ck" size={50} options={["확인함", "내용이 다름", "찾지 못함"]} answer={1} why="안 간 사람이 더 많다. ‘거의 다’가 아니다." /></div>
  </>;
}
/** 5장. 고치기 회의 */
export function Meeting() {
  const [tab, setTab] = useBoard<Topic | "표" | "주제">("tab", "표");
  const R: [string, string][] = [["확인할 것", "자료와 맞춰 본다"], ["빠진 것", "넣는다"], ["부탁하지 않은 것", "뺀다"]];
  return <Row gap={36} style={{ flex: 1, minHeight: 0 }}>
    <div style={{ width: 560, flex: "none", display: "flex", flexDirection: "column", gap: 16 }}>
      {R.map(([a, b], i) => <div key={a} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "flex", gap: 20, alignItems: "center", padding: "6px 22px", fontSize: 48 }}><b className="hv-num">{i + 1}</b><span style={{ lineHeight: 1.3 }}><span style={{ display: "block", fontSize: 40 }}>{a}</span><b style={{ fontSize: 50 }}>{b}</b></span></div>)}
      <Timer id="meet" sec={540} size={140} cues={[{ left: 270, text: "쓰는 사람을 바꾼다" }]} />
    </div>
    <Col gap={16} style={{ minHeight: 0 }}>
      <Row gap={12}><Btn on={tab === "표"} onClick={() => setTab("표")} style={{ padding: "0 20px" }}>진행 표</Btn><span style={{ flex: 1, textAlign: "right", fontSize: 38, alignSelf: "center" }}>자료</span>{TOPICS.map((t) => <Btn key={t} on={tab === t} onClick={() => setTab(tab === t ? "표" : t)} style={{ padding: "0 12px" }}><Mark t={t} size={34} /></Btn>)}<Btn on={tab === "주제"} onClick={() => setTab(tab === "주제" ? "표" : "주제")} style={{ padding: "0 18px" }}>모둠 주제</Btn></Row>
      {tab === "표" ? <StageBoard /> : tab === "주제" ? <TopicStrip cols={3} /> : <CardView t={tab} />}
    </Col>
  </Row>;
}
/** 6장. 정한 것 네 줄 */
export function Lines4() {
  const [tag, setTag] = useBoard("tag", false); const [big, setBig] = useBoard("big", false);
  const box = { background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 8, padding: "10px 20px", fontSize: 42, fontWeight: 700 } as const;
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={16}>
      {DECISION.map((h, i) => <div key={h} style={{ flex: 1, display: "flex", gap: 24, alignItems: "center", background: "#fff", border: "2px solid #bccdc3", borderLeft: `16px solid ${i < 2 ? "#1f66a8" : "#a34a12"}`, borderRadius: 6, padding: "0 30px", fontSize: 56, fontWeight: 700 }}><b className="hv-num">{i + 1}</b><span style={{ flex: 1 }}>{h}</span>{i % 2 === 0 && <span style={{ fontSize: 38, color: i ? "#a34a12" : "#1f66a8" }}>{i ? "③④는 다른 두 사람이 쓴다" : "①②는 두 사람이 쓴다"}</span>}</div>)}
      <div style={{ minHeight: 150, display: "flex", flexDirection: "column", gap: 12, justifyContent: "flex-end" }}>
        {big && <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>{TOPICS.map((t) => <span key={t} style={box}>{t}. {PROJECTS[t].big}</span>)}</div>}
        {tag && <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>{LABELS.map((l) => <span key={l} style={box}>{l}</span>)}</div>}
        <Row gap={16}><Btn on={big} onClick={() => { setBig(!big); setTag(false); }}>①의 보기</Btn><Btn on={tag} onClick={() => { setTag(!tag); setBig(false); }}>이름표 보기</Btn></Row>
      </div>
    </Col>
    <Side w={600}><Timer id="dec" sec={270} size={210} /></Side>
  </Row>;
}
/** 7장. 밝히는 글 세 칸 */
export function Notice() {
  const [open, setOpen] = useBoard("open", false);
  const R: [string, string][] = [["AI를 어디에 사용했나", "우리 모둠 글의 처음 네 문장"], ["AI가 한 일", "처음 글을 썼다 (AI 역할극)"], ["우리가 한 일", ""]];
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={16}>{R.map(([h, v], i) => <div key={h} style={{ flex: i === 2 ? 2 : 1, display: "grid", gridTemplateColumns: "380px 1fr", border: "3px solid #1d2b24", borderRadius: 6, overflow: "hidden", background: "#fff" }}>
      <b style={{ background: "#d4e3da", display: "flex", alignItems: "center", padding: "0 26px", fontSize: 50 }}>{h}</b>
      {i < 2 ? <span style={{ display: "flex", alignItems: "center", padding: "0 30px", fontSize: 48, fontWeight: 500 }}>{v}</span>
        : open ? <Memo id="n" h={300} size={48} /> : <button type="button" onClick={() => setOpen(true)} style={{ textAlign: "left", padding: "0 30px", fontSize: 52, fontWeight: 700, lineHeight: 1.4 }}>무엇을 고쳤나?<br />무엇을 빼고 넣었나?</button>}
    </div>)}</Col>
    <Side w={600}><Timer id="nt" sec={150} size={210} /></Side>
  </Row>;
}
