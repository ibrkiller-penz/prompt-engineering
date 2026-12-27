import type { ReactNode } from "react";
import { TOPICS, useTopics, type Topic } from "../groups";
import { Btn, Col, Hi, Page, Row, Step, T, Timer } from "../kit";
import { useBoard } from "../store";
import { PROJECTS } from "./projects";
import { Mark, seq, Side, TC, TopicTabs, useGroups } from "./projects-ui";
// 14차시 전용 활동: 네 역할 AI 역할극

export const ROLES = [
  { id: "ask", name: "부탁하는 사람", do: "네 줄을 읽는다", c: "#1f66a8" },
  { id: "ai", name: "AI", do: "되말하고, 접힌 답을 읽는다", c: "#74459f" },
  { id: "chk", name: "확인하는 사람", do: "네 가지 질문을 묻는다", c: "#a34a12" },
  { id: "wr", name: "적는 사람", do: "찾은 것을 적고 칠판에 쓴다", c: "#1b7355" },
];
function Icon({ id, s }: { id: string; s: number }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg width={s} height={s} viewBox="0 0 100 100" aria-hidden>{
    id === "ask" ? <g {...p}><path d="M12 18h76v50H46L28 86V68H12z" /><path d="M28 36h44M28 51h28" /></g>
    : id === "ai" ? <g {...p}><path d="M20 10h60v80H20z" /><path d="M20 58h60" strokeDasharray="9 11" /><path d="M34 27h32M34 41h32M50 68v14M42 75l8 8 8-8" /></g>
    : id === "chk" ? <g {...p}><circle cx="42" cy="42" r="28" /><path d="M63 63l25 25M32 42l8 9 14-17" /></g>
    : <g {...p}><path d="M16 84l5-20 46-46 15 15-46 46zM57 28l15 15M50 88h38" /></g>}</svg>;
}
/** 네 역할 카드. 하나씩 드러난다 */
export function RoleCards() {
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }}>{ROLES.map((r, i) => (
    <Step key={r.id} n={i + 1} style={{ background: "#fff", border: `4px solid ${r.c}`, borderRadius: 12, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: r.c, color: "#fff", height: 330, display: "grid", placeItems: "center" }}><Icon id={r.id} s={200} /></div>
      <div style={{ padding: "36px 26px", textAlign: "center" }}><p style={{ fontSize: 50, fontWeight: 700, marginBottom: 24 }}>{r.name}</p><p style={{ fontSize: 42, lineHeight: 1.45, wordBreak: "keep-all" }}>{r.do}</p></div>
    </Step>))}</div>;
}
/** 지금 누가 움직이는지 보이는 띠 */
export function RoleBar({ now, say }: { now: string[]; say?: Record<string, string> }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>{ROLES.map((r) => { const on = now.includes(r.id); return (
    <div key={r.id} style={{ display: "flex", gap: 16, alignItems: "center", height: 96, borderRadius: 10, padding: "0 20px", background: on ? r.c : "#dce8e0", color: on ? "#fff" : "#41574b" }}><Icon id={r.id} s={54} /><span style={{ lineHeight: 1.25 }}><b style={{ display: "block", fontSize: 34 }}>{r.name}</b>{say?.[r.id] && <span style={{ fontSize: 28 }}>{say[r.id]}</span>}</span></div>); })}</div>;
}

/** 6장. 되말하기 한 바퀴. 누르면 차례가 넘어가고, 다르면 다시 처음으로 돈다. AI 역은 옆 모둠에서 온다 */
export function Echo() {
  const [at, setAt] = useBoard("at", 0);
  const [round, setRound] = useBoard("round", 1);
  const [ok, setOk] = useBoard("ok", false);
  const box = (i: number, who: string, c: string, body: ReactNode) => { const on = at === i && !ok; return (
    <button type="button" aria-current={on} onClick={() => { setAt(i); setOk(false); }} style={{ width: "100%", textAlign: "left", display: "flex", gap: 26, alignItems: "center", minHeight: on ? 210 : 136, padding: "14px 30px", borderRadius: 12, border: `5px solid ${on ? c : "#bccdc3"}`, background: on ? "#fff" : "#e3ece6", color: on ? undefined : "#41574b", transition: "min-height .2s" }}>
      <b style={{ flex: "none", width: 260, fontSize: on ? 42 : 34, color: c }}>{who}</b><span style={{ fontSize: on ? 54 : 40, fontWeight: on ? 700 : 500, lineHeight: 1.35 }}>{body}</span>
    </button>); };
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={20} style={{ justifyContent: "space-between" }}>
      <Col gap={18} flex="none">
        {box(0, "부탁하는 사람", "#1f66a8", "네 줄을 읽는다")}
        {box(1, "AI", "#74459f", <>“내가 알아들은 건 <span className="hv-blank" style={{ width: 200 }} aria-label="빈칸" />야. 맞아?”</>)}
        {box(2, "모둠", "#1b7355", "다르면 네 줄의 말을 고친다")}
      </Col>
      <div style={{ minHeight: 170, display: "flex", flexDirection: "column", gap: 18, justifyContent: "flex-end" }}>
        {ok ? <p style={{ fontSize: 46, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "20px 30px" }}>한 번 더 묻는다. “안 할 것이 뭐야?”</p> : <p style={{ fontSize: 36 }}>{round > 1 ? `${round}번째 되말하기. 고친 네 줄을 다시 읽는다.` : at === 1 ? "네 줄을 그대로 읽지 않는다. “알겠어”는 쓸 수 없다." : "AI 역만 옆 모둠으로 간다. 처음 듣는 네 줄을 되말하고 돌아온다."}</p>}
        <Row gap={20}>
          {ok ? <Btn big onClick={() => { setOk(false); setAt(0); setRound(1); }}>처음부터 다시</Btn>
            : at < 2 ? <Btn big kind="fill" onClick={() => setAt(at + 1)}>{at === 0 ? "읽었다" : "되말했다"}</Btn>
            : <><Btn big onClick={() => { setAt(0); setRound(round + 1); }}>다르다. 고친다</Btn><Btn big onClick={() => setOk(true)}>맞다</Btn></>}
        </Row>
      </div>
    </Col>
    <Side><Timer id="echo" sec={180} size={230} cues={[{ left: 60, text: "고친 말에 밑줄" }, { left: 10, text: "AI 역은 돌아간다" }]} /></Side>
  </Row>;
}

/** 7장. 접힌 종이. 모두 펴기 전에는 답이 화면에 없다 */
export function Unfold() {
  const [open, setOpen] = useBoard("open", false);
  const [t, setT] = useBoard<Topic | null>("t", null);
  const [n, setN] = useBoard<number | null>("n", null);
  return <Page title={open ? "이제 모두 펴세요" : "AI 역만 아래쪽을 펴세요"} sample={open}>
    <RoleBar now={open ? ["ask", "ai", "chk", "wr"] : ["ai"]} say={open ? { ask: "편다", ai: "편다", chk: "편다", wr: "편다" } : { ask: "듣는다", ai: "혼자 펴고 읽는다", chk: "듣는다", wr: "듣는다" }} />
    {!open ? <Row gap={70} align="center" style={{ flex: 1 }}>
      <div aria-hidden style={{ width: 520, flex: "none" }}>
        <div style={{ height: 330, background: "#fff", border: "4px solid #1d2b24", borderBottom: 0, padding: "34px 40px", display: "flex", flexDirection: "column", gap: 30 }}>{[80, 100, 100, 65, 100].map((w, i) => <i key={i} style={{ height: 12, width: `${w}%`, background: "#cfdcd4" }} />)}</div>
        <div style={{ height: 92, background: "#17402f", color: "#fff", clipPath: "polygon(0 0,100% 0,94% 100%,6% 100%)", display: "grid", placeItems: "center", fontSize: 36, fontWeight: 700 }}>접힌 채로 둔다</div>
      </div>
      <Col gap={44}><T size={58} b>한 문장씩 천천히 읽는다.</T><T size={58} b>다 읽으면 모두 편다.</T><div><Btn big kind="fill" onClick={() => setOpen(true)}>모두 펴기</Btn></div></Col>
    </Row> : <>
      <TopicTabs value={t} onPick={(x) => { setT(x); setN(null); }} />
      {t ? <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "20px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <h3 style={{ fontSize: 34, fontWeight: 700, color: TC[t], padding: "0 18px" }}>{t}. {PROJECTS[t].name} <span style={{ color: "#41574b", fontWeight: 500, fontSize: 30, marginLeft: 20 }}>수업용으로 만든 AI 답</span></h3>
        {PROJECTS[t].ai.map((s, i) => <button key={i} type="button" aria-pressed={n === i} onClick={() => setN(n === i ? null : i)} style={{ display: "flex", gap: 22, alignItems: "center", textAlign: "left", minHeight: 74, padding: "4px 18px", borderRadius: 8, fontSize: 42, fontWeight: n === i ? 700 : 500, lineHeight: 1.3, background: n === i ? "#ffe27a" : undefined }}><b className="hv-num">{i + 1}</b>{s}</button>)}
      </div> : <Row gap={40} align="center" style={{ flex: 1 }}><Col gap={36}><T size={58} b>우리가 넣어 달라고 한 것이 있나?</T><T size={44}>주제를 누르면 그 주제의 답이 칠판에 나온다. 문장을 누르면 표시된다.</T><div><Btn onClick={() => setOpen(false)}>다시 접기</Btn></div></Col></Row>}
    </>}
  </Page>;
}

/** 10장. 모둠이 찾은 것. 칸을 누르고 문장 번호나 낱말을 적는다. 다른 모둠이 보탠 말은 파랑과 + 로 다르게 남는다 */
const COLS = ["빠짐", "덧붙음", "확인 필요"];
type Entry = { t: string; add: boolean };
export function Collect() {
  const [n] = useGroups(); const [tp, setTp] = useTopics();
  const [data, setData] = useBoard<Record<string, Entry[]>>("found", {});
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const [txt, setTxt] = useBoard("txt", "");
  const [add, setAdd] = useBoard("add", false);
  const [hot, setHot] = useBoard<Topic | null>("hot", null);
  const [g, c] = sel ? sel.split(":").map(Number) : [0, 0];
  const put = (t: string) => { const v = t.trim(); if (!sel || !v) return; setData((p) => ({ ...p, [sel]: [...(p[sel] ?? []), { t: v, add }] })); setTxt(""); };
  const undo = () => sel && setData((p) => ({ ...p, [sel]: (p[sel] ?? []).slice(0, -1) }));
  const rowH = Math.min(116, Math.floor(590 / n) - 6);
  return <>
    <div style={{ flex: 1, minHeight: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: "250px repeat(3,1fr)", gap: 6 }}>
        <span />{COLS.map((x) => <b key={x} style={{ fontSize: 36, textAlign: "center", lineHeight: "46px" }}>{x}</b>)}
        {seq(n).map((k) => { const dim = hot && tp[k] !== hot; return [
          <button key={"g" + k} type="button" aria-label={`${k}모둠 ${tp[k] ?? "주제 없음"}`} aria-pressed={!!hot && tp[k] === hot} onClick={() => { const t = tp[k]; if (t) { setHot(hot === t ? null : t); setSel(null); } else setSel(`${k}:9`); }} style={{ height: rowH, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 34, fontWeight: 700, background: hot && !dim ? "#ffe27a" : "#d4e3da", borderRadius: 6 }}>{k}모둠 <Mark t={tp[k]} size={28} /></button>,
          ...COLS.map((_, j) => { const id = `${k}:${j}`, es = data[id] ?? [], on = sel === id; return (
            <button key={id} type="button" aria-label={`${k}모둠 ${COLS[j]} ${es.map((e) => e.t).join(", ")}`} aria-pressed={on} onClick={() => { setSel(on ? null : id); setTxt(""); setAdd(false); }} style={{ height: rowH, minWidth: 0, overflow: "hidden", background: on ? "#fff0b8" : "#fff", border: `${on ? 5 : 2}px solid ${on ? "#1d2b24" : "#bccdc3"}`, borderRadius: 6, padding: "0 16px", fontSize: es.map((e) => e.t).join("").length > 14 ? 28 : 34, fontWeight: 700, textAlign: "left", opacity: dim ? .35 : 1, whiteSpace: "nowrap" }}>{es.map((e, i) => <span key={i} style={{ marginRight: 18, color: e.add ? "#1f66a8" : undefined, textDecoration: e.add ? "underline" : undefined }}>{e.add ? "+ " : ""}{e.t}</span>)}</button>); }),
        ]; })}
      </div>
    </div>
    <div style={{ display: "flex", gap: 12, alignItems: "center", height: 80, fontSize: 32 }}>
      {!sel ? <p>칸을 누르고 낱말 하나를 적는다. 펜으로 바로 써도 된다. 모둠을 누르면 같은 주제끼리 보인다.</p>
        : c === 9 ? <><span style={{ marginRight: 12 }}>{g}모둠의 주제</span>{TOPICS.map((t) => <Btn key={t} onClick={() => { setTp((p) => ({ ...p, [g]: t })); setSel(null); }}>{t}. {PROJECTS[t].short}</Btn>)}</>
        : <>{seq(5).map((i) => <Btn key={i} onClick={() => put(`${i}번`)} style={{ padding: "0 12px", minWidth: 84 }}>{i}번</Btn>)}
          <input value={txt} onChange={(e) => setTxt(e.target.value.slice(0, 12))} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) put(txt); }} placeholder="낱말" aria-label={`${g}모둠 ${COLS[c]}에 쓸 낱말`} style={{ flex: 1, minWidth: 0, height: 76, fontSize: 36, padding: "0 20px", background: "#fff", border: "3px solid #1d2b24", borderRadius: 10 }} />
          <Btn kind="fill" onClick={() => put(txt)} disabled={!txt.trim()}>적기</Btn>
          <Btn on={add} onClick={() => setAdd(!add)} style={{ padding: "0 18px" }}>{add ? "+ 다른 모둠이 보탬" : "우리 모둠이 적음"}</Btn>
          <Btn onClick={undo} disabled={!data[sel]?.length} style={{ padding: "0 18px" }}>하나 지우기</Btn></>}
    </div>
  </>;
}

/** 9장. 찾는 동안 띄워 두는 점검표 모양과 타이머 */
export function Search() {
  const [n] = useGroups(); const [tp] = useTopics();
  const used = [...new Set(seq(n).map((g) => tp[g]).filter((x): x is Topic => !!x))];
  return <><Row gap={44} style={{ flex: 1 }}>
    <Col gap={26}>
      <T size={46} b><Hi>문장 번호나 낱말</Hi>을 쓰고, <Hi>어느 칸</Hi>인지 쓰고, <Hi>까닭</Hi>을 쓴다.</T>
      <table className="hv-table" style={{ fontSize: 40, flex: "none" }}><colgroup><col style={{ width: "27%" }} /><col style={{ width: "29%" }} /><col /></colgroup><thead><tr><th>어디</th><th>문장 번호나 낱말</th><th>까닭</th></tr></thead><tbody>{COLS.map((x) => <tr key={x} style={{ height: 124 }}><td><b>{x}</b></td><td /><td /></tr>)}</tbody></table>
      {used.length > 0 && <Row gap={14} align="center"><T size={32}>지금 보는 주제</T>{used.map((t) => <span key={t} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 32, fontWeight: 700, marginRight: 14 }}><Mark t={t} size={28} />{PROJECTS[t].short}</span>)}</Row>}
    </Col>
    <Side><Timer id="find" sec={600} size={170} cues={[{ left: 599, text: "1분은 혼자 밑줄을 친다" }, { left: 540, text: "이제 모둠에서 모은다" }, { left: 300, text: "카드의 ‘꼭 넣을 것’을 하나씩 짚어 보세요" }, { left: 120, text: "단정하게 말한 문장을 찾아보세요" }]} /></Side>
  </Row><RoleBar now={["chk", "wr"]} say={{ ask: "네 줄을 짚는다", ai: "문장을 읽어 준다", chk: "네 질문을 묻는다", wr: "찾은 것을 적는다" }} /></>;
}
