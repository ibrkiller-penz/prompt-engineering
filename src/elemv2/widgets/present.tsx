import { useEffect, type ReactNode } from "react";
import { TOPICS, useStages, useTopics, type Stage, type Topic } from "../../highv2/groups";
import { Btn, Col, Memo, Page, Row, T, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { PROJECTS } from "./projects";
import { Mark, STAGE_NAME, seq, useGroups, useTimer } from "./projects-ui";
// 16차시 전용 활동: 질문받는 발표. 5장과 6장이 같은 칸을 함께 쓴다(shared).

export const CARDS = ["어떻게 알았어요?", "왜 그렇게 정했어요?", "무엇이 남았어요?", "언제 다시 볼 거예요?"];
/** 말하기와 답하기 시간(초). 여섯 모둠까지 1분씩, 일곱이나 여덟이면 40초씩. 자리 바꾸는 20초를 더해도 여덟 모둠이 14분에 끝난다 */
export const secOf = (n: number) => (n >= 7 ? 40 : 60);
type P = { first?: number; order: number[]; drawn: number[]; done: boolean };
const shuffle = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const NEW: P = { order: [], drawn: [], done: false };
export const usePresent = () => useBoard<Record<number, P>>("present", {}, true);
/** 모둠이 받은 질문. 7장이 읽는다 */
export const questionsOf = (p?: P) => (p ? p.drawn.map((i) => CARDS[p.order[i]]) : []);

export function Present({ later }: { later?: boolean }) {
  const [n, setN] = useGroups(); const [tp, setTp] = useTopics(); const [st, setSt] = useStages();
  const [all, setAll] = usePresent(); const [g, setG] = useBoard<number | null>("g", null);
  const sec = secOf(n); const left = n - seq(n).filter((k) => all[k]?.done).length; const name = sec === 60 ? "1분" : "40초";
  const side = <div style={{ width: 156, flex: "none", display: "flex", flexDirection: "column", gap: 10 }}>{seq(n).map((k) => { const d = all[k]?.done; return <button key={k} type="button" aria-pressed={g === k} aria-label={`${k}모둠${d ? " 발표함" : ""}`} onClick={() => setG(g === k ? null : k)} style={{ flex: 1, maxHeight: 118, borderRadius: 10, border: `4px solid ${g === k ? "#1d2b24" : d ? "#a5c9b4" : "#5d7568"}`, background: g === k ? "#ffe27a" : d ? "#dcefe4" : "#fff", fontSize: 42, fontWeight: 700, lineHeight: 1.1, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}><span>{k}{d && <small style={{ display: "block", fontSize: 28 }}>했다</small>}</span><Mark t={tp[k]} size={28} /></button>; })}</div>;
  const count = <b style={{ fontSize: 38 }}>{left > 0 ? `남은 모둠 ${left}` : "모두 발표했다"}</b>;
  if (!g) return <Page title={later && left === 0 ? "모두 잘 듣고 잘 물었다" : "질문받는 발표"} fixed={count}><Row gap={44} style={{ flex: 1, minHeight: 0 }}>{side}
    <Col gap={46} style={{ justifyContent: "center" }}>
      <T size={68} b>모둠 번호를 누르면 시작한다.</T>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 54, fontWeight: 700, textAlign: "center", maxWidth: 1300 }}><span style={{ background: "#1b7355", color: "#fff", padding: "26px 0", borderRadius: 8 }}>말하기 {name}</span><span style={{ background: "#ffe27a", padding: "26px 0", borderRadius: 8 }}>질문 {name}</span></div>
      <T size={48}>듣는 사람은 활동지 2번의 묻고 싶은 질문 밑에 모둠 번호를 쓴다.</T>
      <Row gap={18} align="center"><T size={38}>모둠 수 {n}</T><Btn onClick={() => setN(n - 1)} disabled={n <= 1}>−1</Btn><Btn onClick={() => setN(n + 1)} disabled={n >= 8}>+1</Btn></Row>
    </Col></Row></Page>;
  return <Stand key={g} g={g} sec={sec} side={side} count={count} t={tp[g]} setT={(t) => setTp((p) => ({ ...p, [g]: t }))} stage={st[g]} setStage={(s) => setSt((p) => ({ ...p, [g]: s }))} p={{ ...NEW, ...all[g] }} up={(x) => setAll((a) => ({ ...a, [g]: { ...NEW, ...a[g], ...x } }))} close={() => setG(null)} />;
}
function Stand({ g, sec, side, count, t, setT, stage, setStage, p, up, close }: { g: number; sec: number; side: ReactNode; count: ReactNode; t?: Topic; setT: (t?: Topic) => void; stage?: Stage; setStage: (s: Stage) => void; p: P; up: (x: Partial<P>) => void; close: () => void }) {
  // 카드는 모둠마다 처음 열 때 섞는다
  useEffect(() => { if (!p.order.length) up({ order: shuffle() }); }, [p.order.length]); // eslint-disable-line
  const say = useTimer(`say${g}-${sec}`, sec); const ans = useTimer(`ans${g}-${sec}`, sec);
  const asked = p.drawn.length > 0; const now = p.drawn[p.drawn.length - 1];
  const draw = (i: number) => { if (p.drawn.includes(i)) return; up({ drawn: [...p.drawn, i] }); if (say.running) say.reset(); ans.start(); };
  const ai = t ? PROJECTS[t].ai : []; const box = { flex: 1, minWidth: 0, background: "#fff", borderRadius: 8, padding: "14px 26px", display: "flex", flexDirection: "column", gap: 10 } as const;
  return <Page title={<span style={{ fontSize: 56 }}>{g}모둠{t ? `, ${PROJECTS[t].name}` : ""}</span>} fixed={<Row gap={12} align="center">{(["검토본", "확정본"] as const).map((s) => <Btn key={s} on={stage === s} onClick={() => setStage(s)} style={{ padding: "0 20px" }}>{STAGE_NAME[s]}</Btn>)}<span style={{ marginLeft: 16, whiteSpace: "nowrap" }}>{count}</span></Row>}>
    <Row gap={30} style={{ flex: 1, minHeight: 0 }}>{side}
      <Col gap={20} style={{ minHeight: 0 }}>
        <Row gap={20} style={{ height: 330 }}>
          <div style={{ ...box, border: "3px solid #bccdc3" }}>
            <Row gap={10} align="center"><b style={{ fontSize: 40, flex: 1 }}>처음 문장</b>{t && <>{ai.map((_, i) => <Btn key={i} on={p.first === i} onClick={() => up({ first: p.first === i ? undefined : i })} style={{ width: 80, padding: 0 }}>{i + 1}</Btn>)}<Btn onClick={() => { setT(undefined); up({ first: undefined }); }} style={{ padding: "0 14px", fontSize: 32 }}>주제</Btn></>}</Row>
            {!t ? <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "auto 0" }}>{TOPICS.map((k) => <Btn key={k} onClick={() => setT(k)} style={{ fontSize: 40, minHeight: 90 }}>{k}. {PROJECTS[k].short}</Btn>)}</div>
              : <p style={{ margin: "auto 0", fontSize: p.first === undefined ? 42 : 52, fontWeight: p.first === undefined ? 500 : 700, lineHeight: 1.35, textWrap: "balance" }}>{p.first === undefined ? "별표 친 문장의 번호를 누른다." : ai[p.first]}</p>}
          </div>
          <div style={{ ...box, border: "5px solid #1b7355" }}><b style={{ fontSize: 40, lineHeight: "54px" }}>고친 문장</b><Memo id={`fix${g}`} shared h={224} size={48} /></div>
        </Row>
        <Row gap={24} style={{ flex: 1, minHeight: 0 }}>
          <div style={{ width: 590, flex: "none", overflowWrap: "normal" }}>{asked ? <Timer key="a" id={`ans${g}-${sec}`} sec={sec} size={130} label="답하기" /> : <Timer key="s" id={`say${g}-${sec}`} sec={sec} size={130} label="말하기" />}</div>
          <Col gap={14} style={{ minHeight: 0 }}>
            <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 14 }}>
              {p.order.map((q, i) => { const open = p.drawn.includes(i), big = now === i; return (
                <button key={i} type="button" aria-label={open ? CARDS[q] : `질문 카드 ${i + 1}`} disabled={open && !big} onClick={() => draw(i)} style={{ flex: big ? 4 : open ? 1.7 : 1, minWidth: 0, overflowWrap: "normal", wordBreak: "keep-all", opacity: 1, borderRadius: 12, border: `5px solid ${open ? "#1d2b24" : "#0f2c20"}`, background: big ? "#ffe27a" : open ? "#fff6d0" : "#17402f", color: open ? "#1d2b24" : "#fff", display: "grid", placeItems: "center", textAlign: "center", padding: 10, fontSize: big ? 58 : open ? 30 : 90, fontWeight: 700, lineHeight: 1.3, transition: "flex .25s" }}>{open ? CARDS[q] : "?"}</button>); })}
            </div>
            <Row gap={12} align="center" style={{ minHeight: 78 }}>
              {asked ? <Btn onClick={() => { up({ drawn: p.drawn.slice(0, -1) }); ans.reset(); }} style={{ padding: "0 18px" }}>되돌리기</Btn> : <T size={36}>다 들은 뒤 한 장을 뽑는다.</T>}<span style={{ flex: 1 }} />
              {p.done ? <Btn onClick={() => up({ done: false })}>발표 전으로</Btn> : <Btn kind="fill" onClick={() => { up({ done: true }); close(); }} disabled={!asked}>발표 끝</Btn>}
            </Row>
          </Col>
        </Row>
      </Col>
    </Row></Page>;
}
