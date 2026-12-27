import { Btn, Memo, Page, Row, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { useCarry } from "../../highv2/widgets/carry";
import { Sure } from "../../highv2/widgets/bits567";

/* 8차시 신문 이름 카드 옮기고 되돌리기. 6, 7장이 같은 상태를 쓴다. 짜임은 고등과 같고 카드를 여섯 장으로 줄였다 */
export const RULES = [["부탁한 것", "신문 이름 짓기"], ["꼭 지킬 것", "여섯 글자까지"], ["어디까지 하면 끝", "이름 세 개면 끝"]];
/** 되돌릴 때 고르는 까닭 */
const WHYS = ["부탁한 것이다", "나중에 쓸 수 있다", "부탁하지 않았다"];
const BINS = ["부탁한 것", "나중에 볼 것", "이번엔 뺄 것"];
type Id = "name" | "comic" | "badge" | "puzzle" | "sell" | "letter";
const CARDS: { id: Id; t: string; rec: string; why: string }[] = [
  { id: "name", t: "이름 세 개", rec: "1번이다.", why: "부탁한 그대로다." },
  { id: "comic", t: "신문에 넣을 만화", rec: "생각이 갈린다.", why: "나중에 신문에 넣을 수 있다(2). 부탁하지 않았다(3)." },
  { id: "badge", t: "기자 이름표", rec: "생각이 갈린다.", why: "친구에게 물으러 갈 때 쓸 수 있다(2). 부탁하지 않았다(3)." },
  { id: "puzzle", t: "낱말 퍼즐", rec: "생각이 갈린다.", why: "빈 자리에 넣을 수 있다(2). 부탁하지 않았다(3)." },
  { id: "sell", t: "신문 파는 방법", rec: "3번이다.", why: "우리 반 신문은 파는 것이 아니다." },
  { id: "letter", t: "교장 선생님께 보낼 편지", rec: "3번이다.", why: "이름 짓기와 상관이 없다." },
];
type At = Partial<Record<string, number>>;
interface Core { at: At; n: Record<string, number>; why: Record<string, number[]> }
interface St extends Core { hist: Core[] }
const ZERO: St = { at: {}, n: {}, why: {}, hist: [] };
const useMove = () => useBoard<St>("moveback", ZERO, true);

/** 하늘이 정해 둔 것을 작게 고정해 두는 띠 */
export function RuleStrip({ wide }: { /** 본문 폭에 꽉 차게 */ wide?: boolean }) {
  return <div style={{ display: "flex", gap: 12, flex: "none" }}>{RULES.map(([k, v]) => <div key={k} style={{ flex: wide ? 1 : undefined, background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: wide ? "10px 20px" : "6px 18px", textAlign: "center", lineHeight: 1.3 }}><p style={{ fontSize: wide ? 36 : 30, color: "#41574b" }}>{k}</p><p style={{ fontSize: wide ? 50 : 38, fontWeight: 700, whiteSpace: "nowrap" }}>{v}</p></div>)}</div>;
}
const Tag = ({ i, two }: { i: number; two?: boolean }) => <i style={{ fontStyle: "normal", fontSize: 28, lineHeight: 1.2, fontWeight: 700, color: "#c93a22", border: "3px solid #c93a22", borderRadius: 6, padding: "1px 8px", whiteSpace: "nowrap", background: "#fff" }}>{WHYS[i]}{two && " 두 번"}</i>;
/** 까닭 표시. 같은 줄을 두 번 댔으면 하나로 묶는다 */
const Tags = ({ why = [] }: { why?: number[] }) => <>{[...new Set(why)].map((w) => <Tag key={w} i={w} two={why.filter((x) => x === w).length > 1} />)}</>;

function Board() {
  const [s, set] = useMove();
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const [ask, setAsk] = useBoard<{ c: string; to: number } | null>("ask", null);
  const [exp, setExp] = useBoard("exp", false);
  const [say, setSay] = useBoard<string>("say", "");
  const keep = (p: St): Core[] => [...p.hist.slice(-29), { at: p.at, n: p.n, why: p.why }];
  const move = (c: string, to: number) => {
    const from = s.at[c];
    if (from === to) return setSel(null);
    const name = CARDS.find((x) => x.id === c)!.t;
    if (!from) { set((p) => ({ ...p, at: { ...p.at, [c]: to }, hist: keep(p) })); setSel(null); setSay(`${name}: ${to}번 칸에 놓았다.`); return; }
    if ((s.n[c] ?? 0) >= 2) { setSel(null); setSay("다음 장에서 이야기한다."); return; }
    setAsk({ c, to }); setSel(c);
  };
  const reason = (i: number) => {
    if (!ask) return; const { c, to } = ask;
    set((p) => ({ ...p, at: { ...p.at, [c]: to }, n: { ...p.n, [c]: (p.n[c] ?? 0) + 1 }, why: { ...p.why, [c]: [...(p.why[c] ?? []), i] }, hist: keep(p) }));
    setSay(`${CARDS.find((x) => x.id === c)!.t}: ${to}번으로 되돌렸다. 까닭은 “${WHYS[i]}”.`); setAsk(null); setSel(null);
  };
  const undo = () => { set((p) => { const h = [...p.hist], l = h.pop(); return l ? { ...p, ...l, hist: h } : p; }); setAsk(null); setSel(null); setSay("방금 옮긴 것을 취소했다."); };
  const carry = useCarry((c) => { if (!ask) setSel(sel === c ? null : c); }, (c, b) => { if (!ask && b !== "0") move(c, +b); });
  const rest = CARDS.filter((c) => !s.at[c.id]), done = !rest.length;
  const cur = CARDS.find((c) => c.id === sel);
  // crowd: 한 칸에 일곱 장 넘게 몰리면 줄 이름 대신 되돌린 횟수만 적는다
  const card = (c: (typeof CARDS)[number], dense?: boolean, crowd?: boolean) => {
    return <button key={c.id} type="button" aria-pressed={sel === c.id} className={"hv-card" + (sel === c.id ? " sel" : "")} {...carry(c.id)} style={{ fontSize: dense ? 36 : 44, minHeight: dense ? 72 : 88, padding: dense ? "4px 10px" : "10px 20px", gap: dense ? 4 : 8, flexWrap: dense ? "wrap" : "nowrap", alignContent: "center" }}><span style={{ flex: dense ? "1 1 100%" : 1, lineHeight: 1.2 }}>{c.t}</span>{crowd ? !ask && !!s.n[c.id] && <b style={{ fontSize: 28, lineHeight: 1.2, color: "#c93a22" }}>되돌림 {s.n[c.id]}번</b> : !(dense && ask) && <Tags why={s.why[c.id]} />}</button>;
  };
  return <>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
      {BINS.map((b, i) => { const k = i + 1, inn = CARDS.filter((c) => s.at[c.id] === k), dense = inn.length > 4, to = ask?.to === k; return (
        <div key={b} role="button" tabIndex={0} data-drop={k} aria-label={`${k} ${b}`} onClick={() => sel && !ask && move(sel, k)} onKeyDown={(e) => { if (e.key === "Enter" && e.target === e.currentTarget && sel && !ask) move(sel, k); }}
          style={{ background: to ? "#ffe27a" : "#dce8e0", border: sel && !ask ? "4px dashed #1d2b24" : "4px solid #bccdc3", borderRadius: 8, padding: "10px 14px 14px", cursor: sel ? "pointer" : "default", minWidth: 0 }}>
          <h4 style={{ fontSize: 42, fontWeight: 700, display: "flex", gap: 14, alignItems: "center", justifyContent: "center", marginBottom: 10, lineHeight: 1.3 }}><b className="hv-num">{k}</b>{b}</h4>
          <div style={{ display: "grid", gridTemplateColumns: dense ? "1fr 1fr" : "1fr", gap: dense ? 6 : 10 }}>{inn.map((c) => card(c, dense, inn.length > 6))}</div>
        </div>); })}
    </div>
    {ask ? <div style={{ background: "#fff6d0", border: "4px solid #1d2b24", borderRadius: 8, padding: "16px 22px" }}>
      <p style={{ fontSize: 46, fontWeight: 700, marginBottom: 14 }}>{cur?.t}: {ask.to}번으로 옮기는 까닭은?</p>
      <div style={{ display: "flex", gap: 14 }}>{WHYS.map((k, i) => <Btn key={k} kind="fill" onClick={() => reason(i)} style={{ flex: 1, minHeight: 96, fontSize: 44, padding: "10px 12px" }}>{WHYS[i]}</Btn>)}<Btn onClick={() => { setAsk(null); setSel(null); }} style={{ minHeight: 92 }}>그대로 두기</Btn></div>
    </div> : <>
      {!done && <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>{rest.map((c) => card(c))}</div>}
      <div style={{ display: "flex", gap: 16, alignItems: "center", minHeight: 96 }}>
        <Btn disabled={!s.hist.length} onClick={undo}>방금 것 취소</Btn>
        <Btn disabled={!done} on={exp && done} onClick={() => setExp(!exp)}>{exp && done ? "해설 가리기" : "해설"}</Btn>
        <p style={{ flex: 1, fontSize: 42, lineHeight: 1.3, fontWeight: 500 }} aria-live="polite">{exp && done ? (cur ? <><b>{cur.t}</b>. {cur.rec} {cur.why}</> : "카드를 누르면 해설이 나온다.") : sel ? "넣을 칸을 누른다." : say || "카드를 누르고 칸을 누른다. 끌어도 된다."}</p>
        <Sure label="처음부터" ask="정말 모두 비우기" disabled={rest.length === CARDS.length} onYes={() => { set(ZERO); setSay(""); setExp(false); setSel(null); }} />
      </div>
    </>}
  </>;
}
/** 6장 */
export function MoveBoard() { return <Page title={<span style={{ fontSize: 60 }}>어느 칸에 놓을까?</span>} fixed={<RuleStrip />}><Board /></Page>; }
/** 7장. 가장 많이 되돌린 카드 두 장 */
const TIE: Id[] = ["puzzle", "comic", "badge", "name", "sell", "letter"];
export function SplitCards() {
  const [c] = useMove();
  const two = [...TIE].sort((a, b) => (c.n[b] ?? 0) - (c.n[a] ?? 0) || TIE.indexOf(a) - TIE.indexOf(b)).slice(0, 2);
  return <Page title="생각이 갈린 카드">
    <p style={{ fontSize: 56, fontWeight: 700 }}>하늘이에게 무엇을 물어보면 정할 수 있을까?</p>
    <Row gap={32} style={{ flex: 1 }}>
      {two.map((id) => { const k = CARDS.find((x) => x.id === id)!; return <div key={id} style={{ flex: 1, minWidth: 0, background: "#fff", border: "5px solid #1d2b24", borderRadius: 8, padding: "20px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
        <p style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.25, textWrap: "balance" }}>{k.t}</p>
        <p style={{ fontSize: 40 }}>{c.at[id] ? `지금 ${c.at[id]}번 칸` : "아직 놓지 않음"}{c.n[id] ? `, 되돌림 ${c.n[id]}번` : ""}</p>
        <Memo id={`${id}q`} label="물어볼 말" h={330} size={48} />
      </div>; })}
      <div style={{ width: 600, flex: "none", whiteSpace: "nowrap", alignSelf: "center" }}><Timer id="split" sec={60} size={130} label="짝과 1분" /></div>
    </Row>
  </Page>;
}
