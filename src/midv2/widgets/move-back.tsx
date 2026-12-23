import { useEffect } from "react";
import { Btn, Memo, Page, Row, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { useCarry } from "../../highv2/widgets/carry";
import { Sure } from "../../highv2/widgets/bits567";

/* 8차시 반티 카드 옮기고 되돌리기. 6, 7, 8장이 같은 상태를 쓴다. 짜임은 고등과 같다 */
export const RULES = [["왜 하나", "반티 색 고르기"], ["꼭 지킬 것", "한 벌 만 원까지"], ["안 할 것", "검정은 안 함"], ["어디까지 하면 끝", "후보 세 개 정하기"]];
const BINS = ["부탁한 것", "따로 적어 둘 것", "이번엔 뺄 것"];
type Id = "color" | "num" | "size" | "song" | "shop" | "pose" | "coat" | "letter";
const CARDS: { id: Id; t: string; rec: string; why: string; more: string }[] = [
  { id: "color", t: "반티 색 후보 세 개", rec: "1번이다.", why: "부탁한 그대로다.", more: "그대로. 부탁한 것은 바뀌지 않았다." },
  { id: "num", t: "등번호 정하기", rec: "정해 두지 않았다.", why: "색을 정한 뒤에 할 일이다(2). 부탁하지 않았고 돈이 더 들 수 있다(3).", more: "돈 때문에 3번에 뒀다면 2번으로 옮길 수 있다. 다른 까닭이었다면 그대로다." },
  { id: "size", t: "치수 조사표", rec: "정해 두지 않았다.", why: "반티를 살 때 꼭 필요하다(2). 색을 고르는 데는 필요 없다(3).", more: "그대로. 돈과 상관이 없다." },
  { id: "song", t: "응원가 가사", rec: "3번이다.", why: "반티 색을 고르는 일과 상관이 없다.", more: "그대로 3번. 돈과 상관이 없다." },
  { id: "shop", t: "반티 가게 비교표", rec: "정해 두지 않았다.", why: "만 원까지인지 알려면 필요하다(1). 색을 정한 뒤에 봐도 된다(2).", more: "1번으로 옮기자는 말이 나올 수 있다. 만 오천 원까지로 가게를 다시 봐야 한다." },
  { id: "pose", t: "단체 사진 포즈", rec: "3번이다.", why: "반티 색을 고르는 일과 상관이 없다.", more: "그대로 3번. 돈과 상관이 없다." },
  { id: "coat", t: "비 오는 날 대비 겉옷", rec: "정해 두지 않았다.", why: "비가 오면 필요하니 적어 둔다(2). 부탁하지 않았고 만 원을 넘을 수 있다(3).", more: "돈 때문에 3번에 뒀다면 2번으로 옮길 수 있다. 부탁하지 않아서 뺐다면 그대로다." },
  { id: "letter", t: "후원 편지", rec: "3번이다.", why: "색을 고르는 일이 아니다. 만 원 안에서 사기로 했으니 돈을 부탁할 까닭도 없다.", more: "그대로 3번. 쓸 돈이 늘어서 부탁할 까닭이 더 줄었다." },
];
type At = Partial<Record<string, number>>;
interface Core { at: At; n: Record<string, number>; why: Record<string, number[]> }
interface St extends Core { hist: Core[]; /** 만 오천 원으로 바뀌기 전의 사본. 있으면 지금은 만 오천 원까지 */ old: Core | null }
const ZERO: St = { at: {}, n: {}, why: {}, hist: [], old: null };
const useMove = () => useBoard<St>("moveback", ZERO, true);

/** 도현의 네 줄을 작게 고정해 두는 띠 */
export function RuleStrip({ rich, blink, wide }: { rich?: boolean; blink?: boolean; /** 본문 폭에 꽉 차게 */ wide?: boolean }) {
  return <div style={{ display: "flex", gap: 10, flex: "none" }}>{RULES.map(([k, v], i) => {
    const hot = i === 1 && rich;
    return <div key={k} className={hot && blink ? "mb-blink" : undefined} style={{ flex: wide ? 1 : undefined, background: hot ? "#ffe27a" : "#fff", border: `3px solid ${hot ? "#1d2b24" : "#bccdc3"}`, borderRadius: 8, padding: "6px 16px", textAlign: "center", lineHeight: 1.3 }}><p style={{ fontSize: 28, color: "#41574b" }}>{k}</p><p style={{ fontSize: 32, fontWeight: 700, whiteSpace: "nowrap" }}>{hot ? "만 오천 원까지" : v}</p></div>;
  })}<style>{"@keyframes mbk{50%{background:#fff}} .mb-blink{animation:mbk .5s 5}"}</style></div>;
}
const Tag = ({ i, two }: { i: number; two?: boolean }) => <i style={{ fontStyle: "normal", fontSize: 28, lineHeight: 1.2, fontWeight: 700, color: "#c93a22", border: "3px solid #c93a22", borderRadius: 6, padding: "1px 8px", whiteSpace: "nowrap", background: "#fff" }}>{RULES[i][0]}{two && " 두 번"}</i>;
/** 까닭 표시. 같은 줄을 두 번 댔으면 하나로 묶는다 */
const Tags = ({ why = [] }: { why?: number[] }) => <>{[...new Set(why)].map((w) => <Tag key={w} i={w} two={why.filter((x) => x === w).length > 1} />)}</>;

function Board({ rich }: { rich: boolean }) {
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
    if ((s.n[c] ?? 0) >= 2) { setSel(null); setSay(rich ? "한 카드는 두 번까지만 되돌린다." : "7번 장에서 이야기해요"); return; }
    setAsk({ c, to }); setSel(c);
  };
  const reason = (i: number) => {
    if (!ask) return; const { c, to } = ask;
    set((p) => ({ ...p, at: { ...p.at, [c]: to }, n: { ...p.n, [c]: (p.n[c] ?? 0) + 1 }, why: { ...p.why, [c]: [...(p.why[c] ?? []), i] }, hist: keep(p) }));
    setSay(`${CARDS.find((x) => x.id === c)!.t}: ${to}번으로 되돌렸다. 까닭은 “${RULES[i][0]}”.`); setAsk(null); setSel(null);
  };
  const undo = () => { set((p) => { const h = [...p.hist], l = h.pop(); return l ? { ...p, ...l, hist: h } : p; }); setAsk(null); setSel(null); setSay("방금 옮긴 것을 취소했다."); };
  const carry = useCarry((c) => { if (!ask) setSel(sel === c ? null : c); }, (c, b) => { if (!ask && b !== "0") move(c, +b); });
  const rest = CARDS.filter((c) => !s.at[c.id]), done = !rest.length;
  const cur = CARDS.find((c) => c.id === sel);
  // crowd: 한 칸에 일곱 장 넘게 몰리면 줄 이름 대신 되돌린 횟수만 적는다
  const card = (c: (typeof CARDS)[number], dense?: boolean, crowd?: boolean) => {
    const moved = rich && s.old && s.old.at[c.id] && s.old.at[c.id] !== s.at[c.id];
    return <button key={c.id} type="button" aria-pressed={sel === c.id} className={"hv-card" + (sel === c.id ? " sel" : "")} {...carry(c.id)} style={{ fontSize: dense ? 30 : done ? 42 : 34, minHeight: done && !dense ? 96 : dense ? 66 : 76, padding: dense ? "4px 10px" : "10px 20px", gap: dense ? 4 : 8, flexWrap: dense ? "wrap" : "nowrap", alignContent: "center", ...(moved ? { borderWidth: 7, borderColor: "#c93a22" } : {}) }}><span style={{ flex: dense ? "1 1 100%" : 1, lineHeight: 1.2 }}>{c.t}</span>{crowd ? !ask && !!s.n[c.id] && <b style={{ fontSize: 28, lineHeight: 1.2, color: "#c93a22" }}>되돌림 {s.n[c.id]}번</b> : !(dense && ask) && <Tags why={s.why[c.id]} />}</button>;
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
      <p style={{ fontSize: 38, fontWeight: 700, marginBottom: 14 }}>{cur?.t}: {ask.to}번으로 되돌리는 까닭은 어느 줄인가?</p>
      <div style={{ display: "flex", gap: 14 }}>{RULES.map(([k], i) => <Btn key={k} kind="fill" onClick={() => reason(i)} style={{ flex: 1, minHeight: 92, fontSize: 38, padding: "10px 12px" }}>{k}</Btn>)}<Btn onClick={() => { setAsk(null); setSel(null); }} style={{ minHeight: 92 }}>그대로 두기</Btn></div>
    </div> : <>
      {!done && <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>{rest.map((c) => card(c))}</div>}
      <div style={{ display: "flex", gap: 16, alignItems: "center", minHeight: 96 }}>
        <Btn disabled={!s.hist.length} onClick={undo}>방금 것 취소</Btn>
        <Btn disabled={!done} on={exp && done} onClick={() => setExp(!exp)}>{exp && done ? "해설 가리기" : "해설"}</Btn>
        <p style={{ flex: 1, fontSize: 34, lineHeight: 1.35, fontWeight: 500 }} aria-live="polite">{exp && done ? (cur ? <><b>{cur.t}</b>. {rich ? cur.more : `${cur.rec} ${cur.why}`}</> : "카드를 누르면 해설이 나온다.") : sel ? "넣을 칸을 누른다." : say || "카드를 누르고 칸을 누른다. 끌어도 된다."}</p>
        {!rich && <Sure label="처음부터" ask="정말 모두 비우기" disabled={rest.length === CARDS.length} onYes={() => { set(ZERO); setSay(""); setExp(false); setSel(null); }} />}
      </div>
    </>}
  </>;
}
/** 6장 */
export function MoveBoard() {
  const [s, set] = useMove();
  return <Page title={<span style={{ fontSize: 56 }}>옮기고 되돌리기</span>} fixed={<RuleStrip rich={!!s.old} />}>
    {s.old ? <Row align="center" gap={30} style={{ flex: 1, justifyContent: "center" }}><p style={{ fontSize: 44, fontWeight: 700 }}>지금은 만 오천 원까지다.</p><Btn big onClick={() => set((p) => ({ ...ZERO, ...p.old!, hist: [] }))}>만 원 때로 돌아가기</Btn></Row> : <Board rich={false} />}
  </Page>;
}
/** 7장. 가장 많이 되돌린 카드 두 장 */
const TIE: Id[] = ["shop", "coat", "num", "size", "color", "song", "pose", "letter"];
export function SplitCards() {
  const [s] = useMove(); const c = s.old ?? s;
  const two = [...TIE].sort((a, b) => (c.n[b] ?? 0) - (c.n[a] ?? 0) || TIE.indexOf(a) - TIE.indexOf(b)).slice(0, 2);
  return <Page title="우리 반이 갈린 카드">
    <p style={{ fontSize: 52, fontWeight: 700 }}>무엇을 더 알면 정할 수 있을까?</p>
    <Row gap={32} style={{ flex: 1 }}>
      {two.map((id) => { const k = CARDS.find((x) => x.id === id)!; return <div key={id} style={{ flex: 1, minWidth: 0, background: "#fff", border: "5px solid #1d2b24", borderRadius: 8, padding: "18px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 50, whiteSpace: "nowrap", fontWeight: 700, lineHeight: 1.25 }}>{k.t}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", minHeight: 48, fontSize: 32 }}><span style={{ whiteSpace: "nowrap" }}>{c.at[id] ? `지금 ${c.at[id]}번 칸` : "아직 놓지 않음"}{c.n[id] ? `, ${c.n[id]}번 되돌림` : ", 되돌린 적 없음"}</span><Tags why={c.why[id]} /></div>
        <Memo id={`${id}a`} label="한쪽 까닭" h={132} size={38} /><Memo id={`${id}b`} label="다른 쪽 까닭" h={132} size={38} />
      </div>; })}
      <div style={{ width: 640, flex: "none", whiteSpace: "nowrap", alignSelf: "center" }}><Timer id="split" sec={60} size={130} label="짝과 1분" /></div>
    </Row>
  </Page>;
}
/** 8장 */
export function RichBoard() {
  const [s, set] = useMove();
  const [side, setSide] = useBoard("side", false);
  const [blink, setBlink] = useBoard("blink", false);
  useEffect(() => { if (!blink) return; const t = setTimeout(() => setBlink(false), 2600); return () => clearTimeout(t); }, [blink, setBlink]);
  const raise = () => { set((p) => ({ at: p.at, n: {}, why: {}, hist: [], old: { at: p.at, n: p.n, why: p.why } })); setBlink(true); };
  const back = () => { set((p) => (p.old ? { ...p.old, hist: [], old: null } : p)); setSide(false); };
  const mini = (at: At, title: string, mark: boolean) => <section style={{ flex: 1, minWidth: 0, background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
    <h3 style={{ fontSize: 42, fontWeight: 700, textAlign: "center" }}>{title}</h3>
    {BINS.map((b, i) => <div key={b} style={{ flex: 1, background: "#eaf1ec", borderRadius: 6, padding: "12px 16px" }}><p style={{ fontSize: 34, fontWeight: 700, marginBottom: 8 }}>{i + 1} {b}</p><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{CARDS.filter((c) => at[c.id] === i + 1).map((c) => { const m = mark && s.old?.at[c.id] !== at[c.id]; return <span key={c.id} style={{ fontSize: 30, lineHeight: 1.25, padding: "5px 12px", borderRadius: 6, background: "#fff", fontWeight: m ? 700 : 500, border: m ? "6px solid #c93a22" : "2px solid #5d7568" }}>{c.t}{m && " (옮김)"}</span>; })}</div></div>)}
  </section>;
  const rich = !!s.old;
  return <Page title={<span style={{ fontSize: rich ? 46 : 56, lineHeight: 1.2, display: "block" }}>{rich ? <>만 오천 원까지로<br />바뀌었다</> : "한 줄이 바뀌었다"}</span>} fixed={<RuleStrip rich={rich} blink={blink} />}>
    {!rich ? <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 60 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}><b style={{ fontSize: 170, lineHeight: 1 }}>만 원</b><b style={{ fontSize: 60 }}>에서</b><b style={{ fontSize: 170, lineHeight: 1, color: "var(--unit)" }}>?</b></div>
      <Btn big kind="fill" onClick={raise}>얼마로 바뀌었는지 열기</Btn>
      <p style={{ fontSize: 40 }}>카드는 우리 반이 놓은 자리에 그대로 있다.</p>
    </div> : side ? <Row gap={30} style={{ flex: 1, minHeight: 0 }}>{mini(s.old!.at, "만 원일 때", false)}{mini(s.at, "만 오천 원일 때", true)}</Row> : <Board rich />}
    {rich && <div style={{ display: "flex", gap: 16, alignItems: "center" }}><p style={{ flex: 1, fontSize: 40, fontWeight: 700 }}>움직일 카드가 있을까?</p><Btn on={side} onClick={() => setSide(!side)}>{side ? "카드 옮기기로 돌아가기" : "바뀌기 전과 나란히"}</Btn><Btn onClick={back}>만 원으로</Btn></div>}
  </Page>;
}
