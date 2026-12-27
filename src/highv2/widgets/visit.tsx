import { Btn, Col, Page, Row, T, Timer } from "../kit";
import { useBoard } from "../store";
import { seq, useGroups } from "./projects-ui";

/** 발표에서 묻는 네 질문 */
export const CARDS = ["어떻게 확인했나요?", "왜 이것을 골랐나요?", "무엇이 남았나요?", "언제 다시 볼 건가요?"];
const len = (s: number) => `${Math.floor(s / 60)}분${s % 60 ? ` ${s % 60}초` : ""}`;

/** 16차시. 모든 모둠이 한꺼번에: 두 명은 남아서 말하고 두 명은 옆 모둠에 가서 묻는다. 두 판 하고 역할을 바꾼다 */
export function Visit({ talk }: { talk: number }) {
  const [n, setN] = useGroups();
  const [r, setR] = useBoard("round", 1);
  const go = (g: number) => (r === 1 ? (g % n) + 1 : ((g + n - 2) % n) + 1);
  const L = ["두 명은 남아서 말한다. 두 명은 옆 모둠으로 간다.", "남은 사람: 처음 문장, 고친 문장, 까닭, 남은 것", "간 사람: 질문 두 개를 묻고, 들은 답 하나를 적는다.", "돌아와서 역할을 바꾼다. 이번에는 반대쪽 모둠으로."];
  return (
    <Page title="찾아가서 묻는다" fixed={<Row gap={14} align="center">{[1, 2].map((k) => <Btn key={k} on={r === k} onClick={() => setR(k)}>{k === 1 ? "첫째 판" : "둘째 판"}</Btn>)}</Row>}>
      <Row gap={44} style={{ flex: 1, minHeight: 0 }}>
        <Col gap={22} style={{ justifyContent: "center" }}>
          {L.map((x, i) => <div key={x} style={{ display: "flex", gap: 24, alignItems: "center", fontSize: 44, fontWeight: 700, lineHeight: 1.3 }}><b className="hv-num">{i + 1}</b>{x}</div>)}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 12 }}>{CARDS.map((q) => <p key={q} style={{ background: "#ffe27a", border: "3px solid #1d2b24", borderRadius: 8, padding: "20px 28px", fontSize: 44, fontWeight: 700 }}>{q}</p>)}</div>
        </Col>
        <div style={{ width: 560, flex: "none", alignSelf: "center" }}><Timer key={r} id={`visit${r}-${talk}`} sec={talk + 180} mark={180} size={170} label={r === 1 ? "첫째 판" : "둘째 판"} cues={[{ left: talk + 180, text: `말하기 ${len(talk)}` }, { left: 180, text: "묻고 답하기 3분" }, { left: 0, text: r === 1 ? "돌아와서 역할을 바꾼다" : "자기 자리로 돌아온다" }]} /></div>
      </Row>
      <Row gap={14} align="center">
        <T size={36} b style={{ whiteSpace: "nowrap" }}>가는 길</T>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: `repeat(${n},1fr)`, gap: 10 }}>{seq(n).map((g) => <span key={g} aria-label={`${g}모둠은 ${go(g)}모둠으로`} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "14px 0", textAlign: "center", fontSize: 38, fontWeight: 700, whiteSpace: "nowrap" }}>{g} → {go(g)}</span>)}</div>
        <Btn onClick={() => setN(n - 1)} disabled={n <= 2} aria-label="모둠 하나 줄이기" style={{ width: 84, padding: 0 }}>−1</Btn><Btn onClick={() => setN(n + 1)} disabled={n >= 8} aria-label="모둠 하나 늘리기" style={{ width: 84, padding: 0 }}>+1</Btn>
      </Row>
    </Page>
  );
}
