import type { ReactNode } from "react";
import { TOPICS, type Topic } from "../../highv2/groups";
import { Btn, Col, Hi, Memo, Row, T, Timer } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import { DECISION, SEOYUN_AFTER, SEOYUN_BEFORE, LABELS, PROJECTS, SIX_LINES } from "./projects";
import { CardView, Hands, Mark, Side, StageBoard, TC, TopicStrip, useTimer } from "./projects-ui";
// 15차시 화면들

/** 2장. 30초 말하고 막힌 곳을 센다 */
export function Recall({ pic }: { pic: ReactNode }) {
  const [on, setOn] = useBoard("on", false); const { done } = useTimer("rc", 30); const show = on || done;
  return <Row gap={44} style={{ flex: 1 }}>
    <Side><div style={{ display: "grid", justifyItems: "start" }}>{pic}</div><Timer id="rc" sec={30} size={200} /></Side>
    {show ? <Col style={{ justifyContent: "center" }}><Hands id="stuck" dir="col" options={["막힌 곳이 없다", "한두 곳", "세 곳 넘게"]} size={48} /></Col>
      : <Col gap={44} style={{ justifyContent: "center" }}><T size={62} b>활동지 없이 30초 동안 말한다.</T><T size={62} b>막히는 곳을 손가락으로 센다.</T><div><Btn big onClick={() => setOn(true)}>막힌 곳 세기</Btn></div></Col>}
  </Row>;
}
/** 3장. 곤란했던 줄에 점 찍기 */
export function Dots() {
  const [log, setLog] = useBoard<number[]>("dots", []);
  const rows = [...SIX_LINES.map((l) => l.h), "괜찮았다"];
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={10}>
      {rows.map((h, i) => { const k = log.filter((x) => x === i).length; return <button key={h} type="button" aria-label={`${h} 점 ${k}개`} onClick={() => setLog((p) => [...p, i])} style={{ flex: 1, display: "flex", alignItems: "center", gap: 18, textAlign: "left", borderRadius: 8, border: "2px solid #bccdc3", background: i === 6 ? "#dcefe4" : "#fff", padding: "0 22px" }}>
        <span style={{ width: 430, flex: "none", display: "flex", gap: 14, alignItems: "center", fontSize: 36, fontWeight: 700, lineHeight: 1.2 }}>{i < 6 && <b className="hv-num">{i + 1}</b>}{h}</span>
        <span style={{ flex: 1, display: "flex", gap: 8, flexWrap: "wrap" }}>{Array.from({ length: k }, (_, j) => <i key={j} style={{ width: k > 10 ? 28 : 44, height: k > 10 ? 28 : 44, borderRadius: "50%", background: i === 6 ? "#1b7355" : "#c93a22" }} />)}</span>
        <output style={{ fontSize: 40, fontWeight: 700 }}>{k || ""}</output></button>; })}
      <Row gap={24} align="center"><Btn disabled={!log.length} onClick={() => setLog((p) => p.slice(0, -1))}>마지막 점 지우기</Btn><T size={32}>줄을 누르면 점이 하나 찍힌다.</T></Row>
    </Col>
    <Side><T size={52} b style={{ textWrap: "balance" }}>읽어도 모르겠던 줄은?</T><T size={38} style={{ textWrap: "balance" }}>한 줄씩 돌아가며 소리 내어 읽는다. 그다음 모둠마다 한 명이 점을 찍는다.</T><Timer id="rd" sec={60} size={150} /></Side>
  </Row>;
}
/** 고친 문장의 끝. 두 줄로 갈라지지 않게 묶는다 */
const TAIL = "분실물함에 가 봤다.";
/** 4장. 문장을 자료에 대어 보기 */
export function CheckOne() {
  const fixed = useStep() >= 1;
  return <>
    <Row gap={30}>
      <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "22px 32px", minHeight: 320 }}><b style={{ fontSize: 32, color: "var(--unit)" }}>문장</b><p style={{ fontSize: fixed ? 34 : 44, fontWeight: 700, lineHeight: 1.4, textDecoration: fixed ? "line-through" : undefined, color: fixed ? "#5b6e64" : undefined }}>{SEOYUN_BEFORE}</p>{fixed && <p style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.4, marginTop: 10 }}><Hi>{SEOYUN_AFTER.slice(0, -TAIL.length)}<span style={{ whiteSpace: "nowrap" }}>{TAIL}</span></Hi></p>}</div>
      <div style={{ flex: 1, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "22px 32px" }}><b style={{ fontSize: 32, color: "var(--unit)" }}>자료</b><p style={{ fontSize: 44, lineHeight: 1.5 }}>설문에 답한 2학년 100명 가운데<br />잃어버린 적이 있다: 60명<br />60명 가운데 분실물함에<br />가 봤다: 24명, 안 가 봤다: 36명</p></div>
    </Row>
    <div style={{ marginTop: "auto" }}><Hands id="ck" size={46} options={["확인함", "내용이 다름", "찾지 못함"]} answer={1} why="60명 가운데 24명만 가 봤다. ‘대부분’이 아니라 절반도 안 된다." /></div>
  </>;
}
/** 5장. 고치기 회의 */
export function Meeting() {
  const [tab, setTab] = useBoard<Topic | "표" | "주제">("tab", "표");
  const R: [string, string][] = [["확인 필요", "자료 카드와 맞춰 본다"], ["빠짐", "넣는다"], ["덧붙음", "빼거나 따로 적는다"]];
  return <Row gap={36} style={{ flex: 1, minHeight: 0 }}>
    <div style={{ width: 620, flex: "none", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14, overflowWrap: "normal" }}>
      {R.map(([a, b]) => <div key={a} style={{ display: "grid", gridTemplateColumns: "190px 1fr", background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, overflow: "hidden", minHeight: 80, alignItems: "center", fontSize: 36 }}><b style={{ background: "#d4e3da", alignSelf: "stretch", display: "grid", placeItems: "center" }}>{a}</b><span style={{ padding: "0 20px", fontWeight: 500 }}>{b}</span></div>)}
      <p style={{ fontSize: 42, fontWeight: 700 }}>다섯 문장으로 끝낸다</p>
      <Timer id="meet" sec={600} size={140} cues={[{ left: 300, text: "두 사람씩 자리를 바꾼다" }]} />
    </div>
    <Col gap={16} style={{ minHeight: 0 }}>
      <Row gap={10}><Btn on={tab === "표"} onClick={() => setTab("표")} style={{ padding: "0 20px" }}>진행 표</Btn><span style={{ flex: 1, textAlign: "right", fontSize: 32, alignSelf: "center" }}>자료 카드</span>{TOPICS.map((t) => <Btn key={t} on={tab === t} onClick={() => setTab(tab === t ? "표" : t)} style={{ padding: "0 12px" }}><Mark t={t} size={32} /></Btn>)}<Btn on={tab === "주제"} onClick={() => setTab(tab === "주제" ? "표" : "주제")} style={{ padding: "0 20px" }}>모둠 주제</Btn></Row>
      {tab === "표" ? <StageBoard /> : tab === "주제" ? <TopicStrip cols={3} /> : <CardView t={tab} size={tab === "라" ? 34 : 42} />}
    </Col>
  </Row>;
}
/** 6장. 가장 큰 결정 */
export function Biggest() {
  const { done } = useTimer("big", 20); const on = useStep() >= 1 || done;
  return <><Row gap={44} style={{ flex: 1 }}>
    <Col gap={36} style={{ justifyContent: "center" }}><T size={62} b><Hi>바꾸면 다른 문장도 바뀌는 것</Hi>을</T><T size={62} b>하나만 고른다.</T><T size={40}>손가락으로 동시에 문장 하나를 짚는다.<br />갈리면 한마디씩 듣고 바로 정한다.</T></Col>
    <Side><Timer id="big" sec={20} size={170} /></Side></Row>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>{TOPICS.map((t) => <div key={t} style={{ height: 190, borderRadius: 10, background: on ? "#fff" : "#17402f", border: `4px solid ${on ? TC[t] : "#17402f"}`, color: on ? undefined : "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 40, fontWeight: 700, textAlign: "center", padding: 10, lineHeight: 1.25 }}><Mark t={t} size={34} />{on ? PROJECTS[t].big : "보기"}</div>)}</div></>;
}
/** 7장. 결정 다섯 줄 */
export function FiveLines() {
  const [tag, setTag] = useBoard("tag", false);
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={14}>{DECISION.map((h, i) => <div key={h} style={{ flex: i === 1 && tag ? 2 : 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, background: "#fff", border: "2px solid #bccdc3", borderLeft: `16px solid ${i < 2 ? "#1f66a8" : "#a34a12"}`, borderRadius: 6, padding: "0 30px" }}>
      <div style={{ display: "flex", gap: 24, alignItems: "center", fontSize: 48, fontWeight: 700 }}><b className="hv-num">{i + 1}</b><span style={{ flex: 1 }}>{h}</span>{(i === 0 || i === 2) && <span style={{ fontSize: 30, fontWeight: 700, color: i ? "#a34a12" : "#1f66a8" }}>{i ? "③④⑤는 다른 두 사람이 쓴다" : "①②는 두 사람이 쓴다"}</span>}{i === 1 && <Btn on={tag} onClick={() => setTag(!tag)}>{tag ? "이름표 가리기" : "이름표 보기"}</Btn>}</div>
      {i === 1 && tag && <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>{LABELS.map((l) => <span key={l} style={{ background: "#fff6d0", border: "3px solid #8a5a34", borderRadius: "6px 28px 28px 6px", padding: "8px 16px", fontSize: 34, fontWeight: 700 }}>{l}</span>)}</div>}
    </div>)}</Col>
    <Side><Timer id="dec" sec={330} size={220} /></Side>
  </Row>;
}
/** 8장. 사용 표시문 네 칸 */
export function Notice() {
  const step = useStep(); const { done } = useTimer("nt", 180); const [open, setOpen] = useBoard<number[]>("open", []);
  const R = ["쓴 도구", "쓴 곳", "AI가 한 일", "우리가 확인하고 고친 일"];
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={14}>{R.map((h, i) => { const on = open.includes(i); return <div key={h} style={{ flex: i === 3 ? 2.1 : i ? 1.2 : 1, display: "grid", gridTemplateColumns: "330px 1fr", border: "3px solid #1d2b24", borderRadius: 6, overflow: "hidden", background: "#fff", minHeight: 0 }}>
      <b style={{ background: "#d4e3da", display: "flex", alignItems: "center", padding: "0 24px", fontSize: 38, lineHeight: 1.3 }}>{h}</b>
      {i === 0 ? <span style={{ display: "flex", alignItems: "center", padding: "0 28px", fontSize: 42, fontWeight: 700 }}>수업용 AI 답(역할극)</span>
        : on ? <Memo id={`n${i}`} h={i === 3 ? 262 : 146} size={40} /> : <button type="button" onClick={() => setOpen((p) => [...p, i])} style={{ textAlign: "left", padding: "0 28px", fontSize: 34, color: "#41574b" }}>{i === 3 ? "이 칸이 가장 길어야 한다. 누르면 쓸 수 있다" : "누르면 쓸 수 있다"}</button>}
    </div>; })}</Col>
    {step >= 1 || done ? <div style={{ width: 640, flex: "none", display: "flex", flexDirection: "column", justifyContent: "center", gap: 28 }}><T size={48} b style={{ textWrap: "balance" }}>넷째 칸에 <span style={{ whiteSpace: "nowrap" }}>‘확인했다’만</span> 쓰면 될까?</T><Hands id="nt" dir="col" options={["된다", "안 된다"]} answer={1} why="무엇을 무엇과 맞춰 봤는지 쓴다." /></div>
      : <Side><Timer id="nt" sec={180} size={220} /></Side>}
  </Row>;
}
