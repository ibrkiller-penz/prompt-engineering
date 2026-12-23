import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { REFS } from "../lessons/L01";
import { useCarry } from "../../highv2/widgets/carry";
import { MiniCount } from "../../highv2/widgets/mini-count";

/* 9차시 전용 활동 "자료 다섯 개 열기". 6장의 짐작, 7~9장의 결과를 같은 차시 안에서 함께 쓴다 */
export const KIND = ["확인함", "내용이 다름", "찾지 못함"];
export const DO = ["쓴다", "고친다", "뺀다"];
const [TITLE4, BOOK4] = REFS[2].split(", ");
type W = [string, string];
type Part = string | W;
interface Item { short: string; claim: Part[]; who: string; ok: string; bad: string; from: ReactNode; src: Part[][]; ans: number; why: string; /** 10장 해설 */ how: string; act: number }
const HERALD = "실제 기사: 헤럴드경제(2026년 3월 28일). 서울교통공사 집계";
export const ITEMS: Item[] = [
  { short: "16만 건 넘음", who: "1모둠", ok: "같다", bad: "다르다", claim: [["2025년", "when"], " ", ["서울교통공사", "where"], "에 들어온 ", ["지하철 유실물", "what"], "은 ", ["16만 건이 넘는다", "much"], "."],
    from: HERALD, src: [[["2025년", "when"]], [["서울교통공사", "where"], "에 들어온"], [["지하철 유실물", "what"]], [["167,738건", "much"]]], ans: 0, why: "해(2025년), 곳(서울교통공사), 물건(지하철 유실물), 수가 모두 맞는다.",
    act: 0, how: "어디에서 본 자료인지 함께 적는다." },
  { short: "전국 1위 지갑", who: "2모둠", ok: "같다", bad: "다르다", claim: [["2025년", "when"], " ", ["전국 지하철", "where"], "에서 가장 많이 나온 ", ["유실물", "what"], "은 ", ["지갑", "much"], "이다."],
    from: "같은 기사", src: [[["2025년", "when"], " ", ["서울교통공사", "where"], "에 들어온 ", ["유실물", "what"]], [["지갑 36,387건", "much"]], ["의류 27,226건"], ["가방 20,662건"], ["휴대전화 19,966건"]], ans: 1, why: "지갑이 가장 많은 것은 맞고 곳이 다르다. “전국”이 아니라 서울교통공사가 센 수다.",
    act: 1, how: "“2025년 서울교통공사에 들어온 지하철 유실물 가운데 가장 많은 것은 지갑이다.”" },
  { short: "해마다 높아졌다", who: "3모둠", ok: "같다", bad: "다르다", claim: [["서울 지하철", "where"], " ", ["유실물을 주인에게 바로 돌려준 비율", "what"], "은 ", ["해마다 높아졌다", "much"], "."],
    from: "실제 기사: 서울신문(2026년 10월 16일). 서울교통공사 집계", src: [[["서울 지하철", "where"], ", ", ["주인에게 바로 돌려준 비율", "what"]], ["2021년 ", ["65.6%", "much"], ", 2022년 ", ["63%", "much"]], ["2023년 ", ["60%", "much"], ", 2024년 ", ["56.9%", "much"]], ["2025년 ", ["51.5%", "much"]]], ans: 1, why: "“높아졌다”가 다르다. 다섯 해 내내 낮아졌다.",
    act: 1, how: "“서울 지하철 유실물을 주인에게 바로 돌려준 비율은 2021년 65.6%에서 2025년 51.5%로 낮아졌다.” 빼도 된다." },
  { short: "연구", who: "4모둠", ok: "나온다", bad: "안 나온다", claim: ["분실물과 책임감이 관계있다는 연구가 있다. ", [TITLE4, "title"], ", ", [BOOK4, "book"]],
    from: "검색 화면", src: [[["제목", "title"], "으로도, ", ["학술지 이름", "book"], "으로도 나오지 않음"]], ans: 2, why: "이름과 호수가 있어도 나오지 않았다.",
    act: 2, how: "생각이 갈리는 카드다. “더 찾아본다”도 좋은 답이다. 다만 찾을 때까지는 발표에 쓰지 않는다." },
  { short: "전문가의 말", who: "5모둠", ok: "있다", bad: "없다", claim: [["한 생활 전문가", "name"], "는 “물건마다 이름표를 붙여야 한다”고 ", ["말했다", "when"], "."],
    from: "찾아볼 단서", src: [[["이름 없음", "name"]], [["날짜 없음", "when"]], [["말한 자리 없음", "when"]], ["찾을 단서가 없다."]], ans: 2, why: "누가 언제 말했는지 없어서 찾기를 시작할 수 없다.",
    act: 2, how: "우리 학교에서 분실물을 맡은 선생님께 직접 여쭙는 방법도 있다. 이름을 써도 되는지 묻고 날짜를 적는다." },
];
const text = (p: Part[]) => p.map((x) => (typeof x === "string" ? x : x[0])).join("");
export const CLAIMS = ITEMS.map((x, i) => (i === 3 ? `분실물과 책임감이 관계있다는 연구가 있다. (${REFS[2]})` : text(x.claim)));
type Rec<T> = Record<number, T | undefined>;
export const useBets = () => useBoard<Rec<number>>("bets", {}, true);
const useRes = () => useBoard<Rec<number>>("res", {}, true);
const useSeen = () => useBoard<Rec<boolean>>("seen", {}, true);

/** 6장. 모둠마다 짐작을 건다 */
export function Bets() {
  const [bet, setBet] = useBets();
  return <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 18 }}>{ITEMS.map((x, i) => <section key={i} style={{ background: "#fff", border: `4px solid ${bet[i] === undefined ? "#bccdc3" : "#1d2b24"}`, borderRadius: 8, padding: "14px 14px 16px", display: "flex", flexDirection: "column", textAlign: "center", gap: 8 }}>
    <p style={{ fontSize: 36, fontWeight: 700 }}>{x.who}, {i + 1}번</p>
    <p style={{ fontSize: 34, lineHeight: 1.3 }}>{x.short}</p>
    <p style={{ flex: 1, display: "grid", placeItems: "center", fontSize: bet[i] === undefined ? 36 : 44, fontWeight: 700, lineHeight: 1.2, color: bet[i] === undefined ? "#5b6e64" : "var(--unit)" }}><span>{bet[i] === undefined ? "짐작은?" : <><b style={{ fontSize: 84, display: "block", lineHeight: 1 }}>{bet[i]! + 1}</b>{KIND[bet[i]!]}</>}</span></p>
    <div style={{ display: "flex", gap: 8 }}>{KIND.map((k, j) => <Btn key={k} on={bet[i] === j} onClick={() => setBet((p) => ({ ...p, [i]: p[i] === j ? undefined : j }))} style={{ flex: 1, padding: 0, fontSize: 44 }}>{j + 1}</Btn>)}</div>
  </section>)}</div>;
}

function Lie() {
  const [v, setV] = useBoard("lie", [0, 0]); const [show, setShow] = useBoard("lieans", false);
  return <>
    <p style={{ fontSize: 48, fontWeight: 700, background: "#17402f", color: "#fff", borderRadius: 8, padding: "18px 30px" }}>1차시에 서윤이 찾지 못한 두 개가 이것이다.</p>
    <p style={{ fontSize: 60, fontWeight: 700 }}>4번은 거짓이라고 써도 될까?</p>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>{["써도 된다", "쓰면 안 된다"].map((t, i) => <div key={t} style={{ background: "#fff", borderRadius: 8, border: show && i ? "9px solid #1b7355" : "3px solid #bccdc3", display: "flex", flexDirection: "column", justifyContent: "center", gap: 20, textAlign: "center", fontSize: 54, fontWeight: 700 }}>{t}<MiniCount label={t} value={v[i]} onChange={(n) => setV((p) => p.map((x, j) => (j === i ? n : x)))} /></div>)}</div>
    <div style={{ display: "flex", gap: 24, alignItems: "center", minHeight: 100 }}><Btn on={show} onClick={() => setShow(!show)}>{show ? "해설 가리기" : "해설 보기"}</Btn>{show && <p style={{ flex: 1, fontSize: 36, lineHeight: 1.35 }}>“거짓”이라고 쓰지 않는다. 우리가 한 일은 찾아본 것까지다. 발표에 쓰지 않으면 된다.</p>}</div>
  </>;
}
/** 7~9장. ids 는 이 장에서 여는 번호(0부터). hands 를 켜면 다 연 뒤에 손들기가 나온다 */
export function OpenSources({ ids, hands }: { ids: number[]; hands?: boolean }) {
  const [bet] = useBets(); const [res, setRes] = useRes(); const [seen, setSeen] = useSeen();
  const [cur, setCur] = useBoard("cur", ids[0]);
  const [mark, setMark] = useBoard<Record<string, 1 | 2 | undefined>>("mark", {});
  const [word, setWord] = useBoard<string | null>("word", null);
  const [exp, setExp] = useBoard<Rec<boolean>>("exp", {});
  const all = ids.every((i) => seen[i]);
  const x = ITEMS[cur], open = !!seen[cur];
  const go = (i: number) => { setCur(i); setWord(null); };
  const reset = () => { setSeen((p) => ({ ...p, [cur]: false })); setRes((p) => ({ ...p, [cur]: undefined })); setExp((p) => ({ ...p, [cur]: false })); setMark((p) => Object.fromEntries(Object.entries(p).filter(([k]) => !k.startsWith(cur + ":")))); setWord(null); };
  const strip = <div style={{ display: "grid", gridTemplateColumns: `repeat(5,1fr)${hands ? " 1fr" : ""}`, gap: 12, flex: "none" }}>{ITEMS.map((y, i) => {
    const mine = ids.includes(i), on = cur === i;
    const inner = <><b style={{ fontSize: 40, whiteSpace: "nowrap" }}>{i + 1}번{on && mine && <span aria-hidden> ▼</span>}</b><span style={{ fontSize: 32, lineHeight: 1.25, whiteSpace: "nowrap" }}>짐작 {bet[i] === undefined ? "없음" : bet[i]! + 1}<br />결과 {res[i] === undefined ? (seen[i] ? "고르는 중" : "덮임") : res[i]! + 1}</span></>;
    const st = { display: "flex", gap: 14, alignItems: "center", justifyContent: "center", textAlign: "left" as const, minHeight: 96, padding: "6px 8px", borderRadius: 8, border: `4px solid ${on && mine ? "#1d2b24" : "#bccdc3"}`, background: on && mine ? "#ffe27a" : "#fff", color: mine ? "#1d2b24" : "#5b6e64" };
    return mine && ids.length > 1 ? <button key={i} type="button" aria-pressed={on} aria-label={`${i + 1}번 ${y.short}`} onClick={() => go(i)} style={st}>{inner}</button> : <div key={i} style={st}>{inner}</div>;
  })}{hands && <button type="button" disabled={!all} aria-pressed={cur === 9} onClick={() => go(9)} style={{ minHeight: 96, borderRadius: 8, border: "4px solid #1d2b24", background: cur === 9 ? "#ffe27a" : "#fff", fontSize: 34, fontWeight: 700 }}>손들기</button>}</div>;
  const box: CSSProperties = { flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 18 };
  if (cur === 9) return <div style={box}>{strip}<Lie /></div>;
  const wk = word && `${cur}:${word}`;
  const words = Object.fromEntries(x.claim.filter((p): p is W => typeof p !== "string").map(([t, k]) => [k, t]));
  const set = (v: 1 | 2) => wk && setMark((p) => ({ ...p, [wk]: p[wk] === v ? undefined : v }));
  return <div style={box}>{strip}
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "820px minmax(0,1fr)", gap: 28 }}>
      <section style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "14px 32px", display: "flex", flexDirection: "column", gap: 10 }}>
        <p style={{ fontSize: 32, fontWeight: 700, color: "var(--unit)" }}>AI가 쓴 말 {cur + 1}번</p>
        <p style={{ fontSize: cur === 3 ? 38 : 46, lineHeight: 1.62, fontWeight: 500, flex: 1 }}>{x.claim.map((p, i) => {
          if (typeof p === "string") return <Fragment key={i}>{p}</Fragment>;
          const m = mark[`${cur}:${p[1]}`], on = word === p[1];
          return <span key={i} role="button" tabIndex={open ? 0 : -1} aria-pressed={on} aria-disabled={!open} onClick={() => open && setWord(on ? null : p[1])} onKeyDown={(e) => { if (e.key === "Enter" && open) setWord(on ? null : p[1]); }} style={{ cursor: open ? "pointer" : "default", fontWeight: 700, padding: "8px 6px", margin: "0 -6px", borderRadius: 30, WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone", background: on ? "#ffe27a" : "transparent", border: `5px ${m === 2 ? "solid #c93a22" : m === 1 ? "solid #1b7355" : open ? "dotted #92a69b" : "solid transparent"}` }}>{p[0]}{m === 1 && "\u00a0○"}{m === 2 && "\u00a0✕"}</span>;
        })}</p>
        <div style={{ display: "flex", gap: 14, alignItems: "center", minHeight: 76, fontSize: 34 }}>{word ? <><b style={{ flex: 1, lineHeight: 1.25 }}>{words[word].length > 12 ? "이 이름은" : words[word]}</b><Btn on={mark[wk!] === 1} onClick={() => set(1)}>○ {x.ok}</Btn><Btn on={mark[wk!] === 2} onClick={() => set(2)}>✕ {x.bad}</Btn></> : open ? "낱말을 누르면 자료의 같은 자리가 밝아진다." : `결과를 짐작한 ${x.who}이 나와서 연다.`}</div>
      </section>
      {!open ? <button type="button" onClick={() => setSeen((p) => ({ ...p, [cur]: true }))} style={{ background: "#17402f", color: "#fff", borderRadius: 8, fontWeight: 700, fontSize: 76, lineHeight: 1.4 }}>자료 열기<span style={{ display: "block", fontSize: 38, fontWeight: 500, color: "#c4dacd" }}>{x.who}의 짐작: {bet[cur] === undefined ? "아직 없음" : KIND[bet[cur]!]}</span></button>
        : <section style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 32px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "center", fontSize: 30, fontWeight: 700 }}><span>{x.from}</span>{x.ans === 2 && <span className="hv-sample">수업용으로 만든 예시</span>}</div>
          {cur === 3 && <><p style={{ background: "#fff", border: "4px solid #1d2b24", borderRadius: 40, padding: "8px 28px", fontSize: 34 }}>{TITLE4.replace(/[「」]/g, "")}</p><p style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.2 }}>검색 결과 0건</p></>}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>{x.src.map((l, i) => <p key={i} style={{ fontSize: cur === 3 ? 40 : 48, lineHeight: 1.36, fontWeight: 500 }}>{l.map((p, j) => typeof p === "string" ? <Fragment key={j}>{p}</Fragment> : <span key={j} style={word === p[1] ? { background: "#1d2b24", color: "#ffe27a", borderRadius: 8, padding: "0 12px", fontWeight: 700 } : { fontWeight: 700 }}>{p[0]}</span>)}</p>)}</div>
        </section>}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr) auto auto", gap: 14 }}>{KIND.map((k, j) => <Btn key={k} disabled={!open} on={res[cur] === j} onClick={() => setRes((p) => ({ ...p, [cur]: p[cur] === j ? undefined : j }))} style={{ minHeight: 96, fontSize: 42 }}>{j + 1} {k}</Btn>)}<Btn disabled={res[cur] === undefined} on={!!exp[cur]} onClick={() => setExp((p) => ({ ...p, [cur]: !p[cur] }))}>{exp[cur] ? "해설 가리기" : "해설 보기"}</Btn><Btn disabled={!open} onClick={reset}>덮고 다시</Btn></div>
    <p style={{ fontSize: 36, lineHeight: 1.35, minHeight: 98, fontWeight: 500 }} aria-live="polite">{exp[cur] ? <><b>{KIND[x.ans]}.</b> {x.why}{res[cur] !== x.ans && " 고른 칸과 다르다. 다시 골라도 된다."}</> : !open ? "" : res[cur] === undefined ? (cur === 0 ? "네 가지를 맞춰 본다. 언제, 어디, 무엇, 얼마." : "읽고 나서 세 칸 가운데 하나를 고른다.") : bet[cur] === undefined ? "" : bet[cur] === res[cur] ? "짐작과 결과가 같다." : `짐작은 ${KIND[bet[cur]!]}, 결과는 ${KIND[res[cur]!]}.`}</p>
  </div>;
}

/** 10장. 다섯 주장을 세 칸에 모으고 처리를 정한다 */
export function Gather() {
  const [bet] = useBets();
  const [at, setAt] = useBoard<Rec<number>>("at", {});
  const [act, setAct] = useBoard<Rec<number>>("act", {});
  const [sel, setSel] = useBoard<number | null>("sel", null);
  const [exp, setExp] = useBoard("exp", false);
  const put = (i: number, b: number) => { setAt((p) => ({ ...p, [i]: b })); setSel(i); };
  const carry = useCarry((c) => setSel(sel === +c ? null : +c), (c, b) => put(+c, +b));
  const rest = ITEMS.map((_, i) => i).filter((i) => at[i] === undefined);
  const card = (i: number, small?: boolean, tight?: boolean) => <button key={i} type="button" aria-pressed={sel === i} className={"hv-card" + (sel === i ? " sel" : "")} {...carry(String(i))} style={{ flex: at[i] === undefined ? 1 : undefined, fontSize: small ? 35 : 38, minHeight: tight ? 70 : small ? 80 : 104, padding: tight ? "2px 18px" : "8px 18px", gap: 12 }}><b className="hv-num">{i + 1}</b><span style={{ flex: 1, lineHeight: 1.2, fontWeight: 700 }}>{ITEMS[i].short}{bet[i] !== undefined && !small && <em style={{ display: "block", fontStyle: "normal", fontWeight: 500, fontSize: 28 }}>짐작 {KIND[bet[i]!]}</em>}</span>{act[i] !== undefined && <i style={{ fontStyle: "normal", fontSize: 40, fontWeight: 700, color: "#c93a22", border: "5px solid #c93a22", borderRadius: 8, padding: tight ? "0 12px" : "2px 12px", lineHeight: tight ? 1.2 : undefined, transform: "rotate(-4deg)", background: "#fff" }}>{DO[act[i]!]}</i>}</button>;
  const ready = sel !== null && at[sel] !== undefined;
  return <>
    {!!rest.length && <div style={{ display: "flex", gap: 14 }}>{rest.map((i) => card(i, true))}</div>}
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{KIND.map((k, b) => <div key={k} role="button" tabIndex={0} data-drop={b} aria-label={k} onClick={() => sel !== null && at[sel] !== b && put(sel, b)} onKeyDown={(e) => { if (e.key === "Enter" && e.target === e.currentTarget && sel !== null) put(sel, b); }} style={{ background: "#dce8e0", border: sel !== null ? "4px dashed #1d2b24" : "4px solid #bccdc3", borderRadius: 8, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 8 }}><h4 style={{ fontSize: 44, fontWeight: 700, textAlign: "center", lineHeight: 1.3 }}>{k}</h4>{(() => { const inn = ITEMS.map((_, i) => i).filter((i) => at[i] === b); return inn.map((i) => card(i, inn.length > 2, inn.length > 4)); })()}</div>)}</div>
    <div style={{ display: "flex", gap: 14, alignItems: "center" }}><b style={{ fontSize: 38, width: 420, lineHeight: 1.25 }}>{sel === null ? "카드를 누른다" : `${sel + 1}번 ${ITEMS[sel].short}`}</b>{DO.map((d, j) => <Btn key={d} disabled={!ready} on={ready && act[sel!] === j} onClick={() => setAct((p) => ({ ...p, [sel!]: p[sel!] === j ? undefined : j }))} style={{ flex: 1, minHeight: 96, fontSize: 44 }}>{j + 1} {d}</Btn>)}<Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn><Btn onClick={() => { setAt({}); setAct({}); setSel(null); setExp(false); }}>처음부터</Btn></div>
    <p style={{ fontSize: 34, lineHeight: 1.4, minHeight: 96 }} aria-live="polite">{exp ? (sel === null ? "카드를 누르면 해설이 나온다." : <><b>{KIND[ITEMS[sel].ans]}, {DO[ITEMS[sel].act]}.</b> {ITEMS[sel].how}</>) : sel === null ? "끌어서 칸에 놓아도 된다." : ready ? "손가락 1, 2, 3을 들고 많은 쪽을 누른다. 다른 칸을 누르면 옮겨진다." : "넣을 칸을 누른다."}</p>
  </>;
}
