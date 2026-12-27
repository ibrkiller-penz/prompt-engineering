import type { ReactNode } from "react";
import { TOPICS, useTopics, type Topic } from "../../highv2/groups";
import { Btn, Col, Flap, Page, Row, Sort, Step, T, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { FOUR_LINES, GAPS, MEMO, PROJECTS } from "./projects";
import { Mark, seq, Side, TC, TopicTabs, useGroups, usePeek, useTimer } from "./projects-ui";
// 14차시 전용 활동: 네 역할 AI 역할극

export const ROLES = [
  { id: "ask", name: "부탁하는 사람", do: "네 칸을 읽는다", c: "#1f66a8" },
  { id: "ai", name: "AI 역할", do: "봉투 속 글을 읽는다", c: "#74459f" },
  { id: "chk", name: "살피는 사람", do: "이상한 곳을 찾는다", c: "#a34a12" },
  { id: "wr", name: "적는 사람", do: "종이에 적고, 칠판에 옮긴다", c: "#1b7355" },
];
function Icon({ id, s }: { id: string; s: number }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg width={s} height={s} viewBox="0 0 100 100" aria-hidden>{
    id === "ask" ? <g {...p}><path d="M12 18h76v50H46L28 86V68H12z" /><path d="M28 36h44M28 51h28" /></g>
    : id === "ai" ? <g {...p}><path d="M10 28h80v54H10z" /><path d="M10 30l40 32 40-32" /></g>
    : id === "chk" ? <g {...p}><circle cx="42" cy="42" r="28" /><path d="M63 63l25 25M32 42l8 9 14-17" /></g>
    : <g {...p}><path d="M16 84l5-20 46-46 15 15-46 46zM57 28l15 15M50 88h38" /></g>}</svg>;
}
/** 3장. 네 역할 카드. 하나씩 드러난다 */
export function RoleCards() {
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }}>{ROLES.map((r, i) => (
    <Step key={r.id} n={i + 1} style={{ background: "#fff", border: `4px solid ${r.c}`, borderRadius: 12, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: r.c, color: "#fff", height: 340, display: "grid", placeItems: "center" }}><Icon id={r.id} s={210} /></div>
      <div style={{ flex: 1, padding: "20px 22px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}><p style={{ fontSize: 54, fontWeight: 700 }}>{r.name}</p><p style={{ fontSize: 48, lineHeight: 1.4, wordBreak: "keep-all", textWrap: "balance" }}>{r.do}</p></div>
    </Step>))}</div>;
}
/** 지금 누가 움직이는지 보이는 띠 */
function RoleBar({ now, say }: { now: string[]; say: Record<string, string> }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>{ROLES.map((r) => { const on = now.includes(r.id); return (
    <div key={r.id} style={{ display: "flex", gap: 16, alignItems: "center", height: 112, borderRadius: 10, padding: "0 18px", background: on ? r.c : "#dce8e0", color: on ? "#fff" : "#41574b" }}><Icon id={r.id} s={56} /><span style={{ lineHeight: 1.25, whiteSpace: "nowrap" }}><b style={{ display: "block", fontSize: 38 }}>{r.name}</b><span style={{ fontSize: 34 }}>{say[r.id]}</span></span></div>); })}</div>;
}
/** 4장. 주제 카드를 열어 보고 네 칸을 쓴다. 도윤이의 보기는 30초만 보인다 */
export function FourLines() {
  const [n] = useGroups(); const [tp] = useTopics(); const [t, setT] = useBoard<Topic | null>("t", null);
  const k = usePeek("doyun", 30); const p = t && PROJECTS[t];
  const gs = t ? seq(n).filter((g) => tp[g] === t) : [];
  const box = (h: string, v: ReactNode, bg: string) => <div style={{ flex: 1, background: bg, borderRadius: 8, padding: "18px 26px" }}><b style={{ fontSize: 36 }}>{h}</b><p style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.35 }}>{v}</p></div>;
  return <>
    <TopicTabs value={t} onPick={setT} />
    <Row gap={44} style={{ flex: 1, minHeight: 0 }}>
      <Col gap={18}>
        {p && t ? <div style={{ flex: 1, background: "#fff", border: `6px solid ${TC[t]}`, borderRadius: 10, padding: 20, display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ padding: "4px 14px" }}><b style={{ fontSize: 40, color: TC[t] }}>{p.name}{gs.length > 0 && ` (${gs.join(", ")}모둠)`}</b><p style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.4, marginTop: 10, textWrap: "balance" }}>{p.situation}</p></div>
          <div style={{ display: "flex", gap: 16, marginTop: "auto" }}>{box("꼭 넣을 것", p.must.map((m, i) => <span key={m} style={{ display: "block" }}>{i + 1}. {m}</span>), "#dcefe4")}{box("안 할 것", p.not, "#fff6d0")}</div>
        </div>
          : <table className="hv-table" style={{ fontSize: 48, flex: 1 }}><colgroup><col style={{ width: 440 }} /><col /></colgroup><tbody>{FOUR_LINES.map((l) => <tr key={l.h} style={{ height: 134 }}><th style={{ padding: "6px 24px" }}>{l.h}</th><td style={{ padding: "6px 24px", lineHeight: 1.25, background: k.on ? "#fff6d0" : "#fff" }}>{k.on ? l.ex : l.q}</td></tr>)}</tbody></table>}
        <Row gap={24} align="center" style={{ minHeight: 80 }}>{t ? <><Btn onClick={() => setT(null)}>네 칸 보기</Btn><T size={36}>종이의 카드와 같다.</T></> : <><Btn on={k.on} onClick={k.toggle}>{k.on ? `보기 가리기 (${k.left})` : "도윤이의 보기"}</Btn><T size={36}>{k.on ? "6차시 간식 부탁이다." : "주제를 누르면 카드가 열린다."}</T></>}</Row>
      </Col>
      <Side w={600}><Timer id="four" sec={300} size={190} cues={[{ left: 300, text: "카드부터 읽는다" }, { left: 240, text: "네 칸을 쓴다" }]} /></Side>
    </Row></>;
}
/** 5장. 되말하기 한 바퀴. 누르면 차례가 넘어가고, 다르면 다시 처음으로 돈다 */
export function Echo() {
  const [at, setAt] = useBoard("at", 0); const [ok, setOk] = useBoard("ok", false);
  const box = (i: number, who: string, c: string, body: ReactNode) => { const on = at === i && !ok; return (
    <button type="button" aria-current={on} onClick={() => { setAt(i); setOk(false); }} style={{ width: "100%", textAlign: "left", display: "flex", gap: 20, alignItems: "center", minHeight: on ? 200 : 150, padding: "14px 28px", borderRadius: 12, border: `5px solid ${on ? c : "#bccdc3"}`, background: on ? "#fff" : "#e3ece6", color: on ? undefined : "#41574b", transition: "min-height .2s" }}>
      <b style={{ flex: "none", width: 270, fontSize: 40, color: c }}>{who}</b><span style={{ fontSize: on ? 56 : 48, fontWeight: on ? 700 : 500, lineHeight: 1.3 }}>{body}</span>
    </button>); };
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={20} style={{ justifyContent: "space-between" }}>
      <Col gap={18} flex="none">
        {box(0, "부탁하는 사람", "#1f66a8", "네 칸을 읽는다")}
        {box(1, "AI 역할", "#74459f", <>“내가 알아들은 건 <span className="hv-blank" style={{ width: 170 }} aria-label="빈칸" />야. 맞아?”</>)}
        {box(2, "모두", "#1b7355", "다르면 네 칸을 고친다")}
      </Col>
      <Row gap={20} align="center" style={{ minHeight: 110 }}>
        {ok ? <><p style={{ fontSize: 50, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "14px 28px" }}>잘 통했다. 봉투를 기다린다.</p><Btn onClick={() => { setOk(false); setAt(0); }}>처음부터</Btn></>
          : at < 2 ? <Btn big kind="fill" onClick={() => setAt(at + 1)}>{at === 0 ? "읽었다" : "되말했다"}</Btn>
          : <><Btn big onClick={() => setAt(0)}>다르다. 고친다</Btn><Btn big onClick={() => setOk(true)}>맞다</Btn></>}
      </Row>
    </Col>
    <Side w={600}><Timer id="echo" sec={120} size={210} /></Side>
  </Row>;
}
/** 6장. 봉투. 열기 전에는 받은 글이 화면에 없다 */
export function Envelope() {
  const [open, setOpen] = useBoard("open", false); const [t, setT] = useBoard<Topic | null>("t", null); const [n, setN] = useBoard<number | null>("n", null);
  return <Page title={open ? "봉투 속 글을 모두 본다" : "AI 역할만 봉투를 연다"} sample={open}>
    <RoleBar now={open ? ["ask", "ai", "chk", "wr"] : ["ai"]} say={open ? { ask: "함께 본다", ai: "함께 본다", chk: "함께 본다", wr: "함께 본다" } : { ask: "듣는다", ai: "천천히 읽는다", chk: "듣는다", wr: "듣는다" }} />
    {!open ? <Row gap={90} align="center" style={{ flex: 1 }}>
      <svg width="620" height="440" viewBox="0 0 620 440" aria-hidden style={{ flex: "none" }}><rect x="90" y="16" width="440" height="260" fill="#fff" stroke="#1d2b24" strokeWidth="6" /><g stroke="#cfdcd4" strokeWidth="14"><path d="M130 66h330M130 112h360M130 158h290" /></g><path d="M20 160v256h580V160L310 330z" fill="#ffe27a" stroke="#1d2b24" strokeWidth="6" strokeLinejoin="round" /><path d="M20 416l210-134M600 416L390 282" stroke="#1d2b24" strokeWidth="6" /></svg>
      <Col gap={44}><T size={64} b>한 문장씩 천천히 읽는다.</T><T size={52}>나머지는 귀로만 듣는다.</T><div><Btn big kind="fill" onClick={() => setOpen(true)}>모두 함께 보기</Btn></div></Col>
    </Row> : <>
      <TopicTabs value={t} onPick={(x) => { setT(x); setN(null); }} />
      {t ? <div style={{ flex: 1, background: "#fff", border: `5px solid ${TC[t]}`, borderRadius: 8, padding: "20px 28px", display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}>
        {PROJECTS[t].ai.map((s, i) => <button key={i} type="button" aria-pressed={n === i} onClick={() => setN(n === i ? null : i)} style={{ display: "flex", gap: 24, alignItems: "center", textAlign: "left", minHeight: 96, padding: "4px 18px", borderRadius: 8, fontSize: 54, fontWeight: n === i ? 700 : 500, lineHeight: 1.3, background: n === i ? "#ffe27a" : undefined }}><b className="hv-num">{i + 1}</b>{s}</button>)}
      </div> : <Row align="center" style={{ flex: 1 }}><Col gap={36}><T size={64} b>부탁한 것이 다 들어 있나?</T><T size={48}>주제를 누르면 받은 글이 나온다.</T><div><Btn onClick={() => setOpen(false)}>봉투 닫기</Btn></div></Col></Row>}
    </>}
  </Page>;
}
/** 7장. 세 칸 연습 */
export function Practice() {
  return <><T size={48}>도윤이는 “간식만 정해 줘” 하고 부탁했다.<br />받은 글의 이 말은 어느 칸일까?</T>
    <Sort id="pr" size={48} binH={330} cards={[{ id: "a", text: "과자의 역사를 알아본다", bin: "2", why: "부탁하지 않은 것. 도윤이는 간식만 정해 달라고 했다." }, { id: "b", text: "젤리는 한 봉지에 천 원이다", bin: "3", why: "확인할 것. 가게에서 값을 봐야 안다." }]} bins={[{ id: "1", label: GAPS[0], hint: "부탁했는데 없다" }, { id: "2", label: GAPS[1], hint: "안 시켰는데 있다" }, { id: "3", label: GAPS[2], hint: "맞는지 아직 모른다" }]} /></>;
}
/** 8장. 찾는 동안 띄워 두는 찾는 법과 타이머 */
export function Search() {
  const H = ["‘꼭 넣을 것’을 하나씩 짚는다", "‘안 할 것’이 들어왔나 본다", "“정말 그럴까?” 싶은 문장"];
  return <><Row gap={44} style={{ flex: 1 }}>
    <Col gap={18}>{GAPS.map((g, i) => <div key={g} style={{ flex: 1, background: "#fff", border: "3px solid #bccdc3", borderRadius: 10, padding: "0 32px", display: "flex", alignItems: "center", gap: 28 }}><b className="hv-num" style={{ fontSize: 52 }}>{i + 1}</b><span><b style={{ display: "block", fontSize: 56, lineHeight: 1.3 }}>{g}</b><span style={{ fontSize: 48 }}>{H[i]}</span></span></div>)}</Col>
    <Side w={600}><Timer id="find" sec={360} size={180} cues={[{ left: 359, text: "1분은 혼자 찾는다" }, { left: 300, text: "이제 모둠이 모은다" }, { left: 60, text: "빈칸이 있어도 괜찮다" }]} /></Side>
  </Row><RoleBar now={["ask", "ai", "chk", "wr"]} say={{ ask: "카드를 짚는다", ai: "다시 읽어 준다", chk: "칸을 고른다", wr: "먼저 적고 보여 준다" }} /></>;
}
/** 9장. 모둠이 찾은 것. 칸을 누르고 문장 번호나 낱말을 적는다 */
export function Collect() {
  const [n] = useGroups(); const [tp, setTp] = useTopics();
  const [data, setData] = useBoard<Record<string, string[]>>("found", {});
  const [sel, setSel] = useBoard<string | null>("sel", null); const [txt, setTxt] = useBoard("txt", "");
  const [g, c] = sel ? sel.split(":").map(Number) : [0, 0];
  const put = (v: string) => { if (!sel || !v.trim()) return; setData((p) => ({ ...p, [sel]: [...(p[sel] ?? []), v.trim()] })); setTxt(""); };
  const rowH = Math.min(116, Math.floor(610 / n) - 6);
  return <>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "260px repeat(3,1fr)", gap: 6, alignContent: "start" }}>
      <span />{GAPS.map((x) => <b key={x} style={{ fontSize: 44, textAlign: "center", lineHeight: "60px" }}>{x}</b>)}
      {seq(n).map((k) => [
        <button key={"g" + k} type="button" aria-label={`${k}모둠 ${tp[k] ?? "주제 없음"}`} onClick={() => setSel(sel === `${k}:9` ? null : `${k}:9`)} style={{ height: rowH, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 38, fontWeight: 700, background: "#d4e3da", borderRadius: 6 }}>{k}모둠 <Mark t={tp[k]} size={30} /></button>,
        ...GAPS.map((h, j) => { const id = `${k}:${j}`, v = (data[id] ?? []).join(", "), on = sel === id; return (
          <button key={id} type="button" aria-label={`${k}모둠 ${h} ${v}`} aria-pressed={on} onClick={() => { setSel(on ? null : id); setTxt(""); }} style={{ height: rowH, minWidth: 0, overflow: "hidden", background: on ? "#fff0b8" : "#fff", border: `${on ? 5 : 2}px solid ${on ? "#1d2b24" : "#bccdc3"}`, borderRadius: 6, padding: "0 18px", fontSize: v.length > 11 ? 32 : 42, fontWeight: 700, textAlign: "left", whiteSpace: "nowrap" }}>{v}</button>); }),
      ])}
    </div>
    <div style={{ display: "flex", gap: 14, alignItems: "center", height: 80, fontSize: 38 }}>
      {!sel ? <p>칸을 누르고 문장 번호나 낱말을 적는다.</p>
        : c === 9 ? <><span style={{ marginRight: 12 }}>{g}모둠의 주제</span>{TOPICS.map((t) => <Btn key={t} onClick={() => { setTp((p) => ({ ...p, [g]: t })); setSel(null); }}>{t}. {PROJECTS[t].short}</Btn>)}</>
        : <>{seq(4).map((i) => <Btn key={i} onClick={() => put(`${i}번`)} style={{ padding: "0 14px", minWidth: 100 }}>{i}번</Btn>)}
          <input value={txt} onChange={(e) => setTxt(e.target.value.slice(0, 12))} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) put(txt); }} placeholder="낱말" aria-label={`${g}모둠 ${GAPS[c]}에 쓸 낱말`} style={{ flex: 1, minWidth: 0, height: 76, fontSize: 40, padding: "0 20px", background: "#fff", border: "3px solid #1d2b24", borderRadius: 10 }} />
          <Btn kind="fill" onClick={() => put(txt)} disabled={!txt.trim()}>적기</Btn><Btn onClick={() => setData((p) => ({ ...p, [sel]: (p[sel] ?? []).slice(0, -1) }))} disabled={!data[sel]?.length}>하나 지우기</Btn></>}
    </div></>;
}
/** 10장. 답 맞춰 보기. ‘확인할 것’은 문장만 열리고 맞는지는 말하지 않는다 */
export function Later() {
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "290px 1fr 1.05fr 1.05fr", gap: 14, alignContent: "space-between" }}>
    {["", ...GAPS].map((h) => <b key={h} style={{ fontSize: 44, textAlign: "center" }}>{h}</b>)}
    {TOPICS.map((t) => { const p = PROJECTS[t]; return [
      <span key={t} style={{ display: "flex", gap: 14, alignItems: "center", fontWeight: 700, fontSize: 42 }}><Mark t={t} size={36} />{p.short}</span>,
      ...[p.miss, `${p.extraNo}번. ${p.extra}`, `${p.doubtNo}번. ${p.doubt}`].map((x, i) => <Flap key={t + i} id={`l${t}${i}`} label="열기" size={44} style={{ height: 136, padding: "6px 12px", textAlign: "center" }}><span style={{ display: "block", wordBreak: "keep-all", textWrap: "balance", lineHeight: 1.25 }}>{x}{i === 2 && "?"}</span></Flap>)]; })}
  </div>;
}
/** 12장. 하늘이의 쪽지를 보고 지운 뒤 자기 것을 쓴다 */
export function MemoFour() {
  const [mine, setMine] = useBoard("mine", false); const [open, setOpen] = useBoard("open", false); const tm = useTimer("memo", 180);
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={16}>
      {MEMO.map((l, i) => <div key={l.h} style={{ display: "grid", gridTemplateColumns: "440px 1fr", gap: 14, flex: 1 }}>
        <div style={{ background: "#d4e3da", borderRadius: 6, padding: "0 24px", display: "flex", gap: 18, alignItems: "center", fontSize: 48, fontWeight: 700 }}><b className="hv-num">{i + 1}</b>{l.h}</div>
        <div style={{ background: !mine && open ? "#fff6d0" : "#fff", border: "2px solid #bccdc3", borderRadius: 6, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 48, lineHeight: 1.3 }}>{mine ? i === 3 && <span style={{ color: "#41574b" }}>다음 화면에서 쓴다</span> : open && l.ex}</div>
      </div>)}
      <Row gap={20} align="center" style={{ minHeight: 84 }}>{mine ? <><Btn onClick={() => { setMine(false); tm.reset(); }}>하늘이의 쪽지 다시 보기</Btn><T size={40}>낱말로 써도 된다.</T></>
        : <><Btn on={open} onClick={() => setOpen(!open)}>{open ? "가리기" : "하늘이의 쪽지 보기"}</Btn><Btn kind="fill" onClick={() => { setMine(true); tm.start(); }}>지우고 내 쪽지 쓰기</Btn></>}</Row>
    </Col>
    <Side w={600}><Timer id="memo" sec={180} size={200} label="내 쪽지 쓰기" /></Side>
  </Row>;
}
