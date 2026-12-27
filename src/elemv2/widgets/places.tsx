import { Btn, Col, Row, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";

/* 12차시 세 자리 회의. 아이들이 교실의 세 자리로 걸어가고, 칠판에는 자리마다 사람 수를 적는다 */
export const PLACES = [["괜찮다", "창가"], ["밝히면 괜찮다", "교실 뒤"], ["안 된다", "복도 쪽"]];
export const PROMISE = ["글감, 자료, 물어볼 말은 AI와 찾고 다듬고 밝힌다.", "기사는 내가 쓴다."];

export function PromiseBar({ now }: { /** 상황이 바뀌었을 때의 말 */ now?: string }) {
  return <div style={{ background: now ? "#ffe27a" : "#17402f", color: now ? "#1d2b24" : "#fff", border: now ? "4px solid #1d2b24" : "4px solid #17402f", borderRadius: 8, padding: "12px 28px", display: "flex", gap: 40, fontSize: 48, fontWeight: 700, lineHeight: 1.3, justifyContent: "center" }}>{now ? <span>{now}</span> : PROMISE.map((t, i) => <span key={t} style={{ whiteSpace: "nowrap", fontSize: 44 }}>{i + 1}. {t}</span>)}</div>;
}
/** 자리마다 간 사람 수. 처음과 이야기 뒤를 따로 적는다 */
export function Walk({ id, text, answer, why, now }: { id: string; text: string; /** 0, 1, 2. null 이면 갈리는 이야기 */ answer: number | null; why: string; now?: string }) {
  const [v, setV] = useBoard<number[][]>(`walk:${id}`, [[0, 0, 0], [0, 0, 0]]);
  const [r, setR] = useBoard<0 | 1>("round", 0);
  const [show, setShow] = useBoard("why", false);
  const put = (i: number, n: number) => setV((p) => p.map((row, k) => (k === r ? row.map((x, j) => (j === i ? n : x)) : row)));
  return <>
    <PromiseBar now={now} />
    <Row gap={30} style={{ flex: 1, minHeight: 0 }}>
      <Col gap={20} flex="0 0 740px">
        <div style={{ flex: show ? "none" : 1, display: "flex", alignItems: "center", background: "#fff", border: "2px solid var(--rule)", borderTop: "14px solid var(--unit)", borderRadius: 6, padding: "20px 32px", fontSize: show ? 42 : 49, fontWeight: 600, lineHeight: 1.4 }}><p style={{ whiteSpace: "pre-line" }}>{text}</p></div>
        {show ? <div style={{ flex: 1, background: "#fff6d0", border: "5px solid #1b7355", borderRadius: 8, padding: "18px 28px" }}><b style={{ display: "block", fontSize: 50, lineHeight: 1.35 }}>{answer === null ? "생각이 갈리는 이야기" : PLACES[answer][0]}</b><p style={{ fontSize: 46, lineHeight: 1.4, textWrap: "balance" }}>{why}</p></div>
          : r === 1 && <Timer id={`${id}t`} sec={60} size={88} />}
        <Row gap={16}>{r === 0 && !show && <Btn style={{ flex: 1, fontSize: 40 }} onClick={() => setR(1)}>다시 걷기</Btn>}<Btn on={show} style={{ flex: 1, fontSize: 40 }} onClick={() => setShow(!show)}>{show ? "해설 가리기" : "해설 보기"}</Btn></Row>
      </Col>
      <Col gap={16}>
        <Row gap={16} align="center">{["처음", "이야기 뒤"].map((t, k) => <Btn key={t} on={r === k} style={{ fontSize: 40 }} onClick={() => setR(k as 0 | 1)}>{t}</Btn>)}<p style={{ fontSize: 40 }}>자리마다 몇 명?</p></Row>
        <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>{PLACES.map(([t, where], i) => <section key={t} style={{ background: "#fff", border: `${show && answer === i ? 8 : 3}px solid ${show && answer === i ? "#1b7355" : "#bccdc3"}`, borderRadius: 10, padding: "18px 8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", textAlign: "center" }}>
          <div><p style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap", letterSpacing: "-.03em" }}>{t}</p><p style={{ fontSize: 40 }}>{where}</p></div>
          <p style={{ fontSize: 34, minHeight: 50 }}>{r === 1 ? `처음 ${v[0][i]}명` : ""}</p>
          <output style={{ fontSize: 150, fontWeight: 700, lineHeight: 1, color: "var(--unit)" }}>{v[r][i]}</output>
          <div style={{ display: "flex", gap: 10 }}>{[-1, 1, 5].map((d) => <button key={d} type="button" aria-label={`${t} ${d > 0 ? "더하기" : "빼기"} ${Math.abs(d)}`} onClick={() => put(i, Math.max(0, v[r][i] + d))} style={{ width: 86, height: 88, fontSize: 40, fontWeight: 700, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff" }}>{d > 0 ? `+${d}` : "−1"}</button>)}</div>
        </section>)}</div>
      </Col>
    </Row>
  </>;
}
