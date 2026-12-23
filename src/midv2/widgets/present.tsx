import { useEffect, type ReactNode } from "react";
import { TOPICS, useStages, useTopics, type Topic } from "../../highv2/groups";
import { Btn, Col, Memo, Page, Row, T, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { PROJECTS } from "./projects";
import { Mark, seq, useGroups, useTimer } from "./projects-ui";
// 16차시 전용 활동: 질문받는 발표. 5장과 6장이 같은 칸을 함께 쓴다(shared).

export const CARDS = ["어떻게 확인했나요?", "왜 이것을 골랐나요?", "무엇이 남았나요?", "언제 다시 볼 건가요?"];
/** order: 뒤집힌 카드 네 장의 자리. drawn: 뽑은 자리들. 마지막이 지금 질문이다. own 은 지금 질문이 들은 사람의 질문인지 */
type P = { first?: number; order: number[]; drawn: number[]; own: boolean; /** 들은 사람의 질문을 받은 적이 있다 */ owned?: boolean; done: boolean };
const shuffle = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const NEW: P = { order: [], drawn: [], own: false, done: false };
export const usePresent = () => useBoard<Record<number, P>>("present", {}, true);
/** 모둠이 받은 질문. 7장이 읽는다 */
export const questionsOf = (p?: P) => (p ? [...p.drawn.map((i) => CARDS[p.order[i]]), ...(p.owned ? ["들은 사람의 질문"] : [])] : []);

export function Present({ later }: { later?: boolean }) {
  const [n, setN] = useGroups(); const [tp, setTp] = useTopics(); const [st, setSt] = useStages();
  const [all, setAll] = usePresent();
  const [g, setG] = useBoard<number | null>("g", null);
  const [extra, setExtra] = useBoard("extra", false);
  const talk = n >= 8 ? 60 : 90;
  const done = seq(n).filter((k) => all[k]?.done).length;
  const side = <div style={{ width: 150, flex: "none", display: "flex", flexDirection: "column", gap: 10 }}>{seq(n).map((k) => { const d = all[k]?.done; return <button key={k} type="button" aria-pressed={g === k} aria-label={`${k}모둠${d ? " 발표함" : ""}`} onClick={() => { setG(g === k ? null : k); setExtra(false); }} style={{ flex: 1, maxHeight: 118, borderRadius: 10, border: `4px solid ${g === k ? "#1d2b24" : d ? "#a5c9b4" : "#5d7568"}`, background: g === k ? "#ffe27a" : d ? "#dcefe4" : "#fff", fontSize: 38, fontWeight: 700, lineHeight: 1.15, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}><span>{k}{d && <small style={{ display: "block", fontSize: 28 }}>마침</small>}</span><Mark t={tp[k]} size={28} /></button>; })}</div>;
  const count = later ? <b style={{ fontSize: 34 }}>{n - done > 0 ? `남은 모둠 ${n - done}` : "모두 발표했다"}</b> : <b style={{ fontSize: 34 }}>발표한 모둠 {done}</b>;

  if (!g) return <Page title="질문받는 발표" fixed={count}><Row gap={36} style={{ flex: 1, minHeight: 0 }}>{side}
    {extra ? <Pairs onAsk={() => setExtra(false)} /> : <Col gap={40} style={{ justifyContent: "center" }}>
      <T size={66} b>모둠 번호를 누르면 시작한다.</T>
      <div style={{ display: "grid", gridTemplateColumns: `${talk}fr 60fr`, gap: 10, fontSize: 44, fontWeight: 700, textAlign: "center", maxWidth: 1400 }}><span style={{ background: "#1b7355", color: "#fff", padding: "26px 0", borderRadius: 8 }}>말하기 {talk === 90 ? "1분 30초" : "1분"}</span><span style={{ background: "#ffe27a", padding: "26px 0", borderRadius: 8 }}>질문 1분</span></div>
      <T size={40}>듣는 사람은 활동지에 궁금한 것을 하나 적는다. 다음 모둠은 칠판 옆에 미리 선다.</T>
      <Row gap={18} align="center"><T size={34}>모둠 수 {n}</T><Btn onClick={() => setN(n - 1)} disabled={n <= 1}>−1</Btn><Btn onClick={() => setN(n + 1)} disabled={n >= 8}>+1</Btn>{later && <Btn onClick={() => setExtra(true)} style={{ marginLeft: 60 }}>시간이 남으면</Btn>}</Row>
    </Col>}</Row></Page>;
  return <Stage key={g} g={g} talk={talk} side={side} count={count} t={tp[g]} setT={(t) => setTp((p) => ({ ...p, [g]: t }))} stage={st[g]} setStage={(s) => setSt((p) => ({ ...p, [g]: s }))} p={{ ...NEW, ...all[g] }} up={(x) => setAll((a) => ({ ...a, [g]: { ...NEW, ...a[g], ...x } }))} close={() => setG(null)} />;
}

function Stage({ g, talk, side, count, t, setT, stage, setStage, p, up, close }: { g: number; talk: number; side: ReactNode; count: ReactNode; t?: Topic; setT: (t?: Topic) => void; stage?: string; setStage: (s: "검토본" | "확정본") => void; p: P; up: (x: Partial<P>) => void; close: () => void }) {
  // 카드는 모둠마다 처음 열 때 섞는다
  useEffect(() => { if (!p.order.length) up({ order: shuffle() }); }, [p.order.length]); // eslint-disable-line
  const say = useTimer(`say${g}-${talk}`, talk); const ans = useTimer(`ans${g}`, 60);
  const asked = p.drawn.length > 0 || p.own; const now = p.own ? null : p.drawn[p.drawn.length - 1];
  const draw = (i: number) => { if (p.drawn.includes(i)) return; up({ drawn: [...p.drawn, i], own: false }); if (say.running) say.reset(); ans.start(); };
  const undo = () => { if (p.own) up({ own: false, owned: false }); else up({ drawn: p.drawn.slice(0, -1) }); ans.reset(); };
  const ai = t ? PROJECTS[t].ai : [];
  const box = { flex: 1, minWidth: 0, background: "#fff", borderRadius: 8, padding: "14px 24px", display: "flex", flexDirection: "column", gap: 10 } as const;
  return <Page title={<span style={{ fontSize: 56 }}>{g}모둠, {t ? PROJECTS[t].name : "주제를 고른다"}</span>} fixed={<Row gap={12} align="center">{(["검토본", "확정본"] as const).map((s) => <Btn key={s} on={stage === s} onClick={() => setStage(s)} style={{ padding: "0 20px" }}>{s}</Btn>)}<span style={{ marginLeft: 16 }}>{count}</span></Row>}>
    <Row gap={30} style={{ flex: 1, minHeight: 0 }}>{side}
      <Col gap={20} style={{ minHeight: 0 }}>
        <Row gap={20} style={{ height: 330 }}>
          <div style={{ ...box, border: "3px solid #bccdc3" }}>
            <Row gap={10} align="center"><b style={{ fontSize: 34, flex: 1 }}>처음 문장</b>{t ? <>{ai.map((_, i) => <Btn key={i} on={p.first === i} onClick={() => up({ first: p.first === i ? undefined : i })} style={{ width: 74, padding: 0 }}>{i + 1}</Btn>)}<Btn onClick={() => { setT(undefined); up({ first: undefined }); }} style={{ padding: "0 14px", fontSize: 28 }}>주제</Btn></> : null}</Row>
            {!t ? <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "auto 0" }}>{TOPICS.map((k) => <Btn key={k} onClick={() => setT(k)} style={{ fontSize: 34, minHeight: 90 }}>{k}. {PROJECTS[k].short}</Btn>)}</div>
              : <p style={{ margin: "auto 0", fontSize: p.first === undefined ? 36 : 46, fontWeight: p.first === undefined ? 500 : 700, lineHeight: 1.4 }}>{p.first === undefined ? "별표를 친 문장의 번호를 누른다." : ai[p.first]}</p>}
          </div>
          <div style={{ ...box, border: "5px solid #1b7355" }}><b style={{ fontSize: 34, lineHeight: "50px" }}>고친 문장</b><Memo id={`fix${g}`} shared h={228} size={42} /></div>
        </Row>
        <Row gap={24} style={{ flex: 1, minHeight: 0 }}>
          <div style={{ width: 590, flex: "none", overflowWrap: "normal" }}>{asked ? <Timer key={`ans${g}`} id={`ans${g}`} sec={60} size={130} label="답하기" /> : <Timer key={`say${g}-${talk}`} id={`say${g}-${talk}`} sec={talk} size={130} label="말하기" />}</div>
          <Col gap={14} style={{ minHeight: 0 }}>
            <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 14 }}>
              {p.own && <div style={{ flex: 3, background: "#ffe27a", border: "5px solid #1d2b24", borderRadius: 12, display: "grid", placeItems: "center", textAlign: "center", fontSize: 48, fontWeight: 700, padding: 16 }}>들은 사람의 질문</div>}
              {p.order.map((q, i) => { const open = p.drawn.includes(i), big = now === i; return (
                <button key={i} type="button" aria-label={open ? CARDS[q] : `질문 카드 ${i + 1}`} disabled={open && !big} onClick={() => draw(i)} style={{ flex: big ? 3.6 : open ? 1.9 : 1, minWidth: 0, overflowWrap: "normal", opacity: 1, borderRadius: 12, border: `5px solid ${open ? "#1d2b24" : "#0f2c20"}`, background: big ? "#ffe27a" : open ? "#fff6d0" : "#17402f", color: open ? "#1d2b24" : "#fff", display: "grid", placeItems: "center", textAlign: "center", padding: 10, fontSize: big ? 56 : open ? 28 : 84, fontWeight: 700, lineHeight: 1.3, transition: "flex .25s" }}>{open ? CARDS[q] : "?"}</button>); })}
            </div>
            <Row gap={12} align="center" style={{ minHeight: 78 }}>
              {asked ? <><Btn onClick={undo} style={{ padding: "0 18px" }}>되돌리기</Btn><T size={28} style={{ flex: 1 }}>{p.drawn.length < 4 ? "다른 카드를 누르면 질문 하나 더" : ""}</T></> : <><Btn onClick={() => { up({ own: true, owned: true }); if (say.running) say.reset(); ans.start(); }} style={{ padding: "0 18px" }}>들은 사람의 질문으로</Btn><span style={{ flex: 1 }} /></>}
              {p.done ? <Btn onClick={() => up({ done: false })} style={{ padding: "0 18px" }}>마침 되돌리기</Btn> : <Btn kind="fill" onClick={() => { up({ done: true }); close(); }} disabled={!asked}>마침</Btn>}
            </Row>
          </Col>
        </Row>
      </Col>
    </Row>
  </Page>;
}

/** 시간이 남을 때. 같은 주제 모둠의 고친 문장을 나란히 놓는다 */
function Pairs({ onAsk }: { onAsk: () => void }) {
  const [n] = useGroups(); const [tp] = useTopics(); const [t, setT] = useBoard<Topic | null>("pt", null);
  const same = TOPICS.filter((k) => seq(n).filter((g) => tp[g] === k).length > 1);
  const gs = t ? seq(n).filter((g) => tp[g] === t) : [];
  return <Col gap={24}>
    <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "20px 30px", display: "flex", gap: 24, alignItems: "center", fontSize: 42, fontWeight: 700 }}><b className="hv-num">1</b><span style={{ flex: 1 }}>모둠마다 못 뽑은 질문 하나를 더 받는다</span><Btn onClick={onAsk}>모둠 고르기</Btn></div>
    <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "20px 30px", flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "center", fontSize: 42, fontWeight: 700 }}><b className="hv-num">2</b><span style={{ flex: 1 }}>같은 주제인데 까닭은 어떻게 다를까</span>{same.map((k) => <Btn key={k} on={t === k} onClick={() => setT(t === k ? null : k)} style={{ padding: "0 14px" }}><Mark t={k} size={32} /></Btn>)}</div>
      {!same.length ? <T size={36}>같은 주제를 고른 모둠이 없다.</T> : !gs.length ? <T size={36}>주제를 누르면 고친 문장이 나란히 나온다.</T>
        : <div style={{ flex: 1, display: "grid", gap: 16, gridTemplateColumns: `repeat(${gs.length > 4 ? Math.ceil(gs.length / 2) : gs.length > 2 ? 2 : gs.length},1fr)` }}>{gs.map((g) => <Fixed key={g} g={g} small={gs.length > 2} />)}</div>}
    </div>
  </Col>;
}
function Fixed({ g, small }: { g: number; small: boolean }) {
  const [v] = useBoard(`memo:fix${g}`, "", true);
  return <div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 24px", minWidth: 0, overflow: "hidden" }}><b style={{ fontSize: 32 }}>{g}모둠</b><p style={{ fontSize: small ? 34 : 44, lineHeight: 1.4, fontWeight: 500 }}>{v || "칠판에 적은 문장이 없다. 활동지를 읽는다."}</p></div>;
}
