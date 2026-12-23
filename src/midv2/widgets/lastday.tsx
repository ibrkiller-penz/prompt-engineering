import { REFS, TALK, TALKH } from "../lessons/L01";
import { Bars, Btn, Col, Hi, Page, Pic, Row, Step, T, Timer } from "../../highv2/kit";
import { useBoard, useSaved } from "../../highv2/store";
import { SEOYUN_AFTER, SEOYUN_BEFORE } from "./projects";
import { CARDS, questionsOf, usePresent } from "./present";
import { Hands, Side, seq, useGroups, usePeek } from "./projects-ui";
// 16차시 화면들
export const OPT = ["그대로 낸다", "고쳐서 낸다", "안 낸다"];
const Z = [0, 0, 0];
const useV = (k: 1 | 2 | 3) => useSaved<number[]>(`L01:v${k}`, Z);
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);

/** 2장. 1차시의 발표문 전문과 오늘 투표 */
export function Again() {
  return <Page title="이대로 내도 될까?" sample fixed={<Pic src="seoyun-first" alt="교실에서 노트북 화면을 보며 활짝 웃는 서윤" w={138} />}>
    <Row gap={34} style={{ flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "16px 30px", fontSize: 36, lineHeight: 1.4, fontWeight: 500, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <p style={{ color: "#41574b" }}>부탁: “분실물 발표문 써 줘.”</p>
        {TALK.map((t, i) => <p key={t} style={{ display: "flex", gap: 18 }}><b style={{ flex: "none", width: 172 }}>{TALKH[i]}</b><span>{t}</span></p>)}
        <div><b>자료</b>{REFS.map((t, i) => <p key={t} style={{ fontSize: 32 }}>{i + 1}. {t}</p>)}</div>
      </div>
      <div style={{ width: 580, flex: "none", display: "flex", flexDirection: "column", justifyContent: "center" }}><Hands id="today" dir="col" options={OPT} size={48} /></div>
    </Row></Page>;
}
/** 3장. 두 번의 막대. 1차시 수가 없으면 넣는 판이 먼저 나온다 */
export function TwoBars() {
  const [a, sa] = useV(1); const [b, sb] = useV(2); const [c, sc] = useV(3);
  const [heads] = useSaved("L01:heads", "");
  const [today] = useBoard<number[]>("vote:today", Z, true);
  const empty = !sum(a);
  const [edit, setEdit] = useBoard<boolean | null>("edit", null); const [three, setThree] = useBoard("three", false);
  const on = edit ?? empty;
  // 막대 높이를 모두 같은 눈금으로 맞춘다
  const rows: [string, number[], (v: number[]) => void][] = [["처음", a, sa], ["단서 하나를 본 뒤", b, sb], ["마지막", c, sc]];
  if (on) return <Col gap={24} style={{ justifyContent: "center" }}>
    <T size={40}>{empty ? "저장된 1차시의 수가 없다. " : ""}1차시 활동지나 종이에 옮겨 둔 수를 넣는다. 처음 줄만 넣어도 된다.</T>
    <div style={{ display: "grid", gridTemplateColumns: "330px repeat(3,1fr)", gap: 14, alignItems: "center" }}><span />{OPT.map((o) => <b key={o} style={{ fontSize: 38, textAlign: "center" }}>{o}</b>)}
      {rows.map(([l, v, set]) => [<b key={l} style={{ fontSize: 38 }}>{l}</b>, ...OPT.map((o, i) => { const go = (d: number) => { setEdit(true); set(OPT.map((_, j) => Math.max(0, (v[j] ?? 0) + (i === j ? d : 0)))); }; const s = { padding: 0, width: 84 }; return <div key={l + o} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "14px 16px", display: "flex", gap: 10, alignItems: "center" }}><output aria-label={`${l} ${o}`} style={{ flex: 1, fontSize: 60, fontWeight: 700, lineHeight: 1, textAlign: "center" }}>{v[i] ?? 0}</output><Btn style={s} onClick={() => go(-1)}>−1</Btn><Btn style={s} onClick={() => go(1)}>+1</Btn><Btn style={s} onClick={() => go(5)}>+5</Btn></div>; })])}</div>
    <div><Btn big kind="fill" onClick={() => setEdit(false)}>막대로 보기</Btn></div></Col>;
  const pale = "#a9bcb1";
  return <><Bars h={430} labels={["그대로", "고쳐서", "안 낸다"]} sets={[{ name: three ? "1차시 처음" : "1차시, 첫 번째 투표", v: a, color: "#1f66a8" }, ...(three ? [{ name: "단서 하나 뒤", v: b, color: pale }, { name: "마지막", v: c, color: pale }] : []), { name: "오늘", v: today }]} />
    <p style={{ fontSize: 58, fontWeight: 700, textAlign: "center" }}><Hi>까닭은 어떻게 달라졌나?</Hi></p>
    <Row gap={18} align="center" style={{ marginTop: "auto" }}><Btn on={three} onClick={() => setThree(!three)}>{three ? "두 번만 보기" : "세 번 다 보기"}</Btn><Btn onClick={() => setEdit(true)}>1차시 수 고치기</Btn><T size={32}>손든 수: 1차시 {sum(a)}명{heads ? `(출석 ${heads}명)` : ""}, 오늘 {sum(today)}명</T></Row></>;
}
/** 4장. 발표 네 줄. 서윤의 보기를 켜면 줄마다 내용이 나온다 */
export function How() {
  const [ex, setEx] = useBoard("ex", false);
  const L: [string, string][] = [["처음 문장은 이것이었다", SEOYUN_BEFORE], ["이렇게 고쳤다", SEOYUN_AFTER], ["까닭은 이것이다", "설문 답을 다시 세어 보니 ‘대부분’이 아니었다."], ["아직 남은 것은 이것이다", "1학년과 3학년에게는 묻지 않았다."]];
  return <><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>{L.map(([h, t], i) => <Step key={h} n={i + 1} style={{ flex: i === 1 && ex ? 1.35 : 1, display: "grid", gridTemplateColumns: ex ? "600px 1fr" : "1fr", gap: 14 }}>
    <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "flex", gap: 26, alignItems: "center", padding: "0 30px", fontSize: ex ? 40 : 60, fontWeight: 700 }}><b className="hv-num">{i + 1}</b>{h}</div>
    {ex && <div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, display: "flex", alignItems: "center", padding: "0 30px", fontSize: 40, lineHeight: 1.35, fontWeight: 500 }}>{t}</div>}
  </Step>)}</div><Row gap={24} align="center"><Btn on={ex} onClick={() => setEx(!ex)}>{ex ? "보기 가리기" : "서윤의 보기"}</Btn>{ex && <span className="hv-sample">수업용으로 만든 예시</span>}</Row></>;
}
/** 7장. 받은 질문 하나를 다시 답한다 */
export function Redo() {
  const [n] = useGroups(); const [all] = usePresent();
  const got = seq(n).map((g) => [g, questionsOf(all[g])] as const).filter(([, q]) => q.length);
  return <Row gap={44} style={{ flex: 1 }}><Col gap={28} style={{ justifyContent: "center" }}>
    <T size={54} b>우리 모둠이 받은 질문 하나를 골라<br /><Hi>내 답</Hi>을 쓴다.</T><T size={44}>말하지 않은 사람도 쓴다.</T>
    {got.length === 0 && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>{CARDS.map((q) => <p key={q} style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "26px 28px", fontSize: 42, fontWeight: 700 }}>{q}</p>)}</div>}
    {got.length > 0 && <div style={{ display: "grid", gridTemplateColumns: got.length > 4 ? "1fr 1fr" : "1fr", gap: 12 }}>{got.map(([g, q]) => <p key={g} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "10px 20px", fontSize: got.length > 4 ? 30 : 36, lineHeight: 1.35 }}><b>{g}모둠</b> {q.join(" ")}</p>)}</div>}
  </Col><Side><Timer id="redo" sec={180} size={220} /></Side></Row>;
}
/** 9장. 단원별 도구와 1~15 눈금 */
export function LookBack() {
  const U = [["멈추기", "세 번 투표, 우리 반이 AI, 분실물 앱, 1분 대본", "#c93a22"], ["맞추기", "조금 맵게, 스무고개, 등지고 그리기, 반티 카드", "#1f66a8"], ["따지기", "자료 열기, 100명 세기, 멈춤 연극, 모의 심의", "#74459f"], ["남기기", "이유의 이름표, 역할극, 고치기 회의와 종", "#1b7355"]];
  const [log, setLog] = useBoard<number[]>("dots", []);
  return <><Row gap={36}><Col gap={12}><T size={38}>1차시부터 넘겨 본다. 한 장을 고른다.</T>{U.map(([a, b, c], i) => <Step key={a} n={i + 1} style={{ display: "grid", gridTemplateColumns: "180px 1fr", background: "#fff", borderRadius: 6, border: `3px solid ${c}`, minHeight: 82, overflow: "hidden" }}><b style={{ background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 36 }}>{a}</b><span style={{ alignSelf: "center", padding: "0 22px", fontSize: 34, lineHeight: 1.3 }}>{b}</span></Step>)}</Col><Side><Timer id="look" sec={120} size={170} /></Side></Row>
    <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(15,1fr)", gap: 6, height: 210 }}>{seq(15).map((k) => { const m = log.filter((x) => x === k).length; return <button key={k} type="button" aria-label={`${k}차시 점 ${m}개`} onClick={() => setLog((p) => [...p, k])} style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", background: "#fff", borderRadius: 6, overflow: "hidden" }}><span style={{ flex: 1, display: "flex", flexWrap: "wrap-reverse", alignContent: "flex-start", justifyContent: "center", gap: 5, padding: 6 }}>{Array.from({ length: Math.min(m, 9) }, (_, i) => <i key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: "#c93a22" }} />)}</span><b style={{ width: "100%", background: U[Math.floor((k - 1) / 4)][2], color: "#fff", fontSize: 34, lineHeight: "58px" }}>{k}{m > 9 && <small style={{ fontSize: 28 }}> ({m})</small>}</b></button>; })}</div>
    <Row gap={20} align="center"><Btn disabled={!log.length} onClick={() => setLog((p) => p.slice(0, -1))}>마지막 점 지우기</Btn><T size={32}>차시 번호를 말하면 그 위에 점을 찍는다.</T></Row></>;
}
/** 10장. 나의 원칙 세 줄 */
export function Rules() {
  const [h, setH] = useBoard("h", 0); const k = usePeek("ex", 60);
  const H = ["언제 하는지를 넣어 보세요.", "15차시까지 해 본 것 가운데 또 쓸 것을 고르세요."];
  return <Row gap={44} style={{ flex: 1 }}><Col gap={24} style={{ justifyContent: "space-between" }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>{["허락된 곳에서만 쓴다", "개인정보를 넣지 않는다", "쓴 곳을 밝힌다", "낸 것은 내가 설명한다"].map((x) => <p key={x} style={{ background: "#dcefe4", border: "2px solid #a5c9b4", borderRadius: 6, padding: "11px 24px", fontSize: 40, fontWeight: 700 }}>{x}</p>)}</div>
    <div style={{ background: "#fff", border: "4px solid #1d2b24", borderRadius: 8, padding: "20px 34px" }}><p style={{ fontSize: 50, fontWeight: 700 }}>여기에 더해 <Hi>내가 지킬 세 줄</Hi>을 쓴다</p>{[1, 2, 3].map((i) => <p key={i} style={{ height: 66, borderBottom: "3px solid #bccdc3", fontSize: 38, fontWeight: 700, display: "flex", alignItems: "flex-end", paddingBottom: 6 }}>{i}</p>)}</div>
    <Col gap={14} flex="none" style={{ minHeight: 176 }}><Row gap={16}><Btn on={h > 0} onClick={() => setH((h + 1) % 3)}>{h === 0 ? "쓰기 도움" : h === 1 ? "도움 하나 더" : "도움 가리기"}</Btn><Btn on={k.on} onClick={k.toggle}>{k.on ? `보기 가리기 (${k.left})` : "보기 한 줄"}</Btn></Row>
      {(h > 0 || k.on) && <p style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 24px", fontSize: 38, fontWeight: 700 }}>{k.on ? "AI가 자료 이름을 주면 내가 먼저 열어 본다." : H[h - 1]}</p>}</Col>
  </Col><Side><Timer id="rule" sec={360} size={220} /></Side></Row>;
}
/** 11장. 읽어 주기 */
export function ReadOut() {
  const [k, setK] = useBoard("k", 0);
  return <Row gap={44} style={{ flex: 1 }}><Col gap={50} style={{ justifyContent: "center" }}>
    <T size={62} b>세 줄 가운데 <Hi>가장 자주 쓸 것 같은 한 줄</Hi>.</T>
    <T size={44}>짝의 한 줄을 듣고 한 번만 묻는다. “언제 쓸 거야?”</T>
    <div><T size={36} style={{ marginBottom: 16 }}>이어서 네 명이 자리에서 읽는다.</T><Row gap={18}>{seq(4).map((i) => <button key={i} type="button" aria-label={`${i}번째 읽음`} aria-pressed={k >= i} onClick={() => setK(k === i ? i - 1 : i)} style={{ width: 130, height: 130, borderRadius: "50%", border: "5px solid #1b7355", background: k >= i ? "#1b7355" : "#fff", color: k >= i ? "#fff" : "#1b7355", fontSize: 52, fontWeight: 700 }}>{i}</button>)}</Row></div>
  </Col><Side><Timer id="pair" sec={60} size={220} label="짝과 읽기" /></Side></Row>;
}
