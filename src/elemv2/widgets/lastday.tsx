import { REFS, TALK } from "../lessons/L01";
import { Bars, Btn, Col, Hi, Page, Pic, Row, Step, T, Timer } from "../../highv2/kit";
import { useBoard, useSaved } from "../../highv2/store";
import { SKY_AFTER, SKY_BEFORE } from "./projects";
import { CARDS, questionsOf, usePresent } from "./present";
import { Hands, Side, seq, useGroups } from "./projects-ui";
import { TOOLS } from "../tools";
// 16차시 화면들
export const OPT = ["그대로 낸다", "고쳐서 낸다", "안 낸다"];
const Z = [0, 0, 0];
const useV = (k: 1 | 2 | 3) => useSaved<number[]>(`L01:v${k}`, Z);
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);

/** 2장. 1차시의 기사와 오늘 투표 */
export function Again() {
  return <Page title="이대로 내도 될까?" sample fixed={<Pic src="sky-news" alt="선생님 컴퓨터 화면 옆에서 두 손을 든 하늘" w={150} />}>
    <Row gap={34} style={{ flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "18px 30px", fontSize: 42, lineHeight: 1.35, fontWeight: 500, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 8 }}>
        {TALK.map((t, i) => <p key={t} style={i ? undefined : { fontSize: 54, fontWeight: 700 }}>{t}</p>)}
        <div style={{ borderTop: "3px solid #bccdc3", paddingTop: 10 }}>{REFS.map((t, i) => <p key={t} style={{ fontSize: 36 }}>자료 {i + 1}. {t}</p>)}</div>
      </div>
      <div style={{ width: 560, flex: "none", display: "flex", flexDirection: "column", justifyContent: "center" }}><Hands id="today" dir="col" options={OPT} size={52} /></div>
    </Row></Page>;
}
/** 3장. 두 번의 막대. 1차시 수가 없으면 넣는 판이 먼저 나온다 */
export function TwoBars() {
  const [a, sa] = useV(1); const [b, sb] = useV(2); const [c, sc] = useV(3);
  const [today] = useBoard<number[]>("vote:today", Z, true);
  const [edit, setEdit] = useBoard<boolean | null>("edit", null); const [three, setThree] = useBoard("three", false);
  const rows: [string, number[], (v: number[]) => void][] = [["처음", a, sa], ["둘째", b, sb], ["마지막", c, sc]];
  if (edit ?? !sum(a)) return <Col gap={26} style={{ justifyContent: "center" }}>
    <T size={46}>1차시에 적어 둔 수를 넣는다. 처음 줄만 넣어도 된다.</T>
    <div style={{ display: "grid", gridTemplateColumns: "210px repeat(3,1fr)", gap: 16, alignItems: "center" }}><span />{OPT.map((o) => <b key={o} style={{ fontSize: 46, textAlign: "center" }}>{o}</b>)}
      {rows.map(([l, v, set]) => [<b key={l} style={{ fontSize: 46 }}>{l}</b>, ...OPT.map((o, i) => { const go = (d: number) => { setEdit(true); set(OPT.map((_, j) => Math.max(0, (v[j] ?? 0) + (i === j ? d : 0)))); }; const s = { padding: 0, width: 88 }; return <div key={l + o} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "14px 16px", display: "flex", gap: 10, alignItems: "center" }}><output aria-label={`${l} ${o}`} style={{ flex: 1, fontSize: 64, fontWeight: 700, lineHeight: 1, textAlign: "center" }}>{v[i] ?? 0}</output><Btn style={s} onClick={() => go(-1)}>−1</Btn><Btn style={s} onClick={() => go(1)}>+1</Btn><Btn style={s} onClick={() => go(5)}>+5</Btn></div>; })])}</div>
    <div><Btn big kind="fill" onClick={() => setEdit(false)}>막대로 보기</Btn></div></Col>;
  const pale = "#a9bcb1";
  return <><Bars h={440} labels={["그대로", "고쳐서", "안 낸다"]} sets={[{ name: "첫날 처음", v: a, color: "#1f66a8" }, ...(three ? [{ name: "첫날 둘째", v: b, color: pale }, { name: "첫날 마지막", v: c, color: pale }] : []), { name: "오늘", v: today }]} />
    <p style={{ fontSize: 60, fontWeight: 700, textAlign: "center" }}><Hi>까닭은 어떻게 달라졌나?</Hi></p>
    <Row gap={18} align="center" style={{ marginTop: "auto" }}><Btn on={three} onClick={() => setThree(!three)}>{three ? "두 번만 보기" : "첫날 세 번 다 보기"}</Btn><Btn onClick={() => setEdit(true)}>첫날 수 고치기</Btn></Row></>;
}
/** 4장. 발표 네 문장. 하늘이의 보기를 켜면 줄마다 내용이 나온다 */
export function How() {
  const [ex, setEx] = useBoard("ex", false);
  const L: [string, string][] = [["처음에는 이랬다", SKY_BEFORE], ["이렇게 고쳤다", SKY_AFTER], ["왜냐하면", "세어 보니 안 간 사람이 더 많았다."], ["아직 남은 것은", "다른 학년에게는 안 물었다."]];
  return <><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>{L.map(([h, t], i) => <Step key={h} n={i + 1} style={{ flex: 1, display: "grid", gridTemplateColumns: ex ? "520px 1fr" : "1fr", gap: 14 }}>
    <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "flex", gap: 26, alignItems: "center", padding: "0 30px", fontSize: ex ? 50 : 66, fontWeight: 700 }}><b className="hv-num">{i + 1}</b>{h}</div>
    {ex && <div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, display: "flex", alignItems: "center", padding: "0 30px", fontSize: 48, lineHeight: 1.35, fontWeight: 500 }}>{t}</div>}
  </Step>)}</div><Row gap={24} align="center"><Btn on={ex} onClick={() => setEx(!ex)}>{ex ? "보기 가리기" : "하늘이의 보기"}</Btn>{ex && <span className="hv-sample">수업용으로 만든 예시</span>}</Row></>;
}
/** 7장. 받은 질문 하나를 다시 답한다 */
export function Redo() {
  const [n] = useGroups(); const [all] = usePresent();
  const got = seq(n).map((g) => [g, questionsOf(all[g])] as const).filter(([, q]) => q.length);
  const two = got.length > 4;
  return <Row gap={44} style={{ flex: 1 }}><Col gap={30} style={{ justifyContent: "center" }}>
    <T size={58} b>우리가 받은 질문에 <Hi>내 답</Hi>을 쓴다.</T><T size={48}>말하지 않은 사람도 쓴다.</T>
    <div style={{ display: "grid", gridTemplateColumns: two || !got.length ? "1fr 1fr" : "1fr", gap: 14 }}>{got.length ? got.map(([g, q]) => <p key={g} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "12px 20px", fontSize: two ? 36 : 48, lineHeight: 1.3 }}><b>{g}모둠</b> {q[q.length - 1]}</p>)
      : CARDS.map((q) => <p key={q} style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "28px 26px", fontSize: 48, fontWeight: 700 }}>{q}</p>)}</div>
  </Col><Side w={600}><Timer id="redo" sec={150} size={210} /></Side></Row>;
}
/** 9장. 단원별 활동과 1~15 눈금 */
export function LookBack() {
  const U = [["멈추기", 1, "#c93a22"], ["맞추기", 5, "#1f66a8"], ["따지기", 9, "#74459f"], ["남기기", 13, "#1b7355"]] as const;
  const [log, setLog] = useBoard<number[]>("dots", []);
  return <><Row gap={36}><Col gap={14}>{U.map(([a, b, c], i) => <Step key={a} n={i + 1} style={{ display: "grid", gridTemplateColumns: "220px 1fr", background: "#fff", borderRadius: 6, border: `3px solid ${c}`, minHeight: 104, overflow: "hidden" }}><b style={{ background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 48 }}>{a}</b><span style={{ alignSelf: "center", padding: "8px 22px", fontSize: 36, lineHeight: 1.25, display: "flex", flexWrap: "wrap", gap: "0 28px" }}>{TOOLS.slice(b - 1, b + 3).map(([, t], k) => <span key={t} style={{ whiteSpace: "nowrap" }}><b style={{ color: c }}>{b + k}</b> {t}</span>)}</span></Step>)}</Col><Side w={600}><Timer id="look" sec={120} size={180} /></Side></Row>
    <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(15,1fr)", gap: 6, height: 210 }}>{seq(15).map((k) => { const m = log.filter((x) => x === k).length; return <button key={k} type="button" aria-label={`${k}차시 점 ${m}개`} onClick={() => setLog((p) => [...p, k])} style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", background: "#fff", borderRadius: 6, overflow: "hidden" }}><span style={{ flex: 1, display: "flex", flexWrap: "wrap-reverse", alignContent: "flex-start", justifyContent: "center", gap: 5, padding: 6 }}>{Array.from({ length: Math.min(m, 9) }, (_, i) => <i key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: "#c93a22" }} />)}</span><b style={{ width: "100%", background: U[Math.floor((k - 1) / 4)][2], color: "#fff", fontSize: 40, lineHeight: "62px" }}>{k}</b></button>; })}</div>
    <Row gap={20} align="center"><Btn disabled={!log.length} onClick={() => setLog((p) => p.slice(0, -1))}>마지막 점 지우기</Btn><T size={38}>고른 차시 위에 점을 찍는다.</T></Row></>;
}
/** 10장. 내 약속 두 줄 */
export function Rules() {
  const [h, setH] = useBoard("h", 0);
  const H = ["언제 할지 넣어 본다.", "보기: 숫자가 나오면 누구에게 물었는지 본다."];
  return <Row gap={44} style={{ flex: 1 }}><Col gap={24} style={{ justifyContent: "space-between" }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr", gap: 14 }}>{["선생님과 함께 쓴다", "이름, 주소, 사진은 넣지 않는다", "도움받은 곳을 말한다", "내가 설명할 수 있는 것만 낸다"].map((x) => <p key={x} style={{ background: "#dcefe4", border: "2px solid #a5c9b4", borderRadius: 6, padding: "14px 22px", fontSize: 40, fontWeight: 700, whiteSpace: "nowrap" }}>{x}</p>)}</div>
    <div style={{ background: "#fff", border: "4px solid #1d2b24", borderRadius: 8, padding: "20px 36px 34px" }}><p style={{ fontSize: 56, fontWeight: 700 }}>여기에 <Hi>내 약속 두 줄</Hi>을 더한다</p>{[1, 2].map((i) => <p key={i} style={{ height: 104, borderBottom: "3px solid #bccdc3", fontSize: 50, fontWeight: 500, display: "flex", gap: 26, alignItems: "flex-end", paddingBottom: 8 }}><b>{i}</b><span><u style={{ display: "inline-block", width: 330 }} />때, 나는</span></p>)}</div>
    <Row gap={24} align="center" style={{ minHeight: 100 }}><Btn on={h > 0} onClick={() => setH((h + 1) % 3)}>{h === 0 ? "도움말" : h === 1 ? "하나 더" : "가리기"}</Btn>{h > 0 && <T size={46} b>{H[h - 1]}</T>}</Row>
  </Col><Side w={600}><Timer id="rule" sec={300} size={200} /></Side></Row>;
}
/** 11장. 읽어 주기 */
export function ReadOut() {
  const [k, setK] = useBoard("k", 0);
  return <Row gap={44} style={{ flex: 1 }}><Col gap={56} style={{ justifyContent: "center" }}>
    <T size={66} b>짝에게 <Hi>한 줄</Hi>을 읽어 준다.</T><T size={54}>짝은 묻는다. “언제 할 거야?”</T>
    <div><T size={48} style={{ marginBottom: 20 }}>네 명이 일어나서 읽는다.</T><Row gap={22}>{seq(4).map((i) => <button key={i} type="button" aria-label={`${i}번째 읽음`} aria-pressed={k >= i} onClick={() => setK(k === i ? i - 1 : i)} style={{ width: 136, height: 136, borderRadius: "50%", border: "5px solid #1b7355", background: k >= i ? "#1b7355" : "#fff", color: k >= i ? "#fff" : "#1b7355", fontSize: 56, fontWeight: 700 }}>{i}</button>)}</Row></div>
  </Col><Side w={600}><Timer id="pair" sec={60} size={210} label="짝과 읽기" /></Side></Row>;
}
