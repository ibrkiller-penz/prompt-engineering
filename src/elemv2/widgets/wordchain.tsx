import { useState, type CSSProperties, type ReactNode } from "react";
import { Btn, Flap, Page, Row, useFlap } from "../../highv2/kit";
import { useBoard, useSaved } from "../../highv2/store";

/* 2차시 낱말 잇기. 한 사람이 한 어절씩 말하면 교사가 받아 적는다. 띄어쓰기를 하면 낱말 조각이 되어 사슬에 붙는다. */
export const START1 = ["오늘", "점심에는"];
export const START2 = ["우리", "반", "생일잔치", "안내입니다."];
const READY = "수요일 3교시에 우리 교실에서 합니다. 준비물은 선물과 풍선입니다. 모두 함께 축하해 주세요.".split(" ");
/** 2회전 안내문. 시작 말(START2) 다음에 붙은 어절만 담는다. 반별로 남는다 */
export const useNotice = () => useSaved<string[]>("L02:notice", []);

/** 칸에 들어가는 가장 큰 글자 크기 */
function fit(words: string[], w: number, h: number, sizes: number[], pad = 74, line = 56) {
  for (const s of sizes) {
    let rows = 1, x = 0;
    for (const t of words) { const ww = [...t].reduce((a, c) => a + (/[가-힣]/.test(c) ? 0.95 : 0.6), 0) * s + pad; if (x + ww > w) { rows++; x = 0; } x += ww; }
    if (rows * (s * 1.35 + line) <= h) return s;
  }
  return sizes[sizes.length - 1];
}

function Chain({ start, words, w, h, slot }: { start: string[]; words: string[]; w: number; h: number; slot?: boolean }) {
  const all = [...start, ...words];
  const size = fit(slot ? [...all, "다음 한 마디"] : all, w, h, [84, 74, 66, 58, 50, 44, 38, 33, 29]);
  const box: CSSProperties = { fontSize: size, lineHeight: 1.35, fontWeight: 700, padding: "8px 20px", borderRadius: 10, whiteSpace: "nowrap", border: "4px solid #1d2b24" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", rowGap: 22, alignItems: "center", alignContent: "flex-start" }}>
      {all.map((t, i) => {
        const given = i < start.length, last = !given && i === all.length - 1;
        return <span key={i} style={{ display: "flex", alignItems: "center" }}>
          {i > 0 && <i aria-hidden style={{ width: 24, height: 10, background: "#1d2b24", flex: "none" }} />}
          <span style={{ ...box, background: given ? "#17402f" : last && slot ? "#ffe27a" : "#fff", color: given ? "#fff" : "#1d2b24" }}>{t}</span>
        </span>;
      })}
      {slot && <span style={{ display: "flex", alignItems: "center" }}><i aria-hidden style={{ width: 24, height: 10, background: "#8fa398" }} /><span style={{ ...box, border: "4px dashed #5d7568", color: "#41574b", fontWeight: 500 }}>다음 한 마디</span></span>}
    </div>
  );
}

/** 띄어쓰기나 엔터를 치면 어절이 하나씩 넘어간다 */
function Typer({ onWords, label = "들은 말" }: { onWords: (w: string[]) => void; label?: string }) {
  const [t, setT] = useState("");
  const send = (s: string) => { const a = s.split(/\s+/).filter(Boolean).map((x) => x.slice(0, 14)); if (a.length) onWords(a); setT(""); };
  return (
    <div style={{ display: "flex", gap: 16, flex: 1 }}>
      <input value={t} aria-label={label} placeholder="들은 말을 쓰고 띄어쓰기" autoComplete="off" spellCheck={false}
        onChange={(e) => { const v = e.target.value; if (/\s$/.test(v) || /\S\s+\S/.test(v)) send(v); else setT(v.trimStart()); }}
        onKeyUp={(e) => { if (e.key === "Enter") send(e.currentTarget.value); }}
        style={{ flex: 1, minWidth: 0, height: 96, fontSize: 48, padding: "0 28px", background: "#fff", border: "4px solid #1d2b24", borderRadius: 10, userSelect: "text", WebkitUserSelect: "text" }} />
      <Btn kind="fill" disabled={!t} onClick={() => send(t)} style={{ minHeight: 96, fontSize: 40 }}>붙이기</Btn>
    </div>
  );
}

type R1 = { done: string[][]; cur: string[] };
const R0: R1 = { done: [], cur: [] };
export const useRound1 = () => useBoard<R1>("round1", R0, true);
const dot = (w: string[]) => w.map((x, i) => (i === w.length - 1 && !/[.!?]$/.test(x) ? x + "." : x));

/** 1회전. 같은 시작으로 두 문장까지 잇는다 */
export function Round1() {
  const [s, setS] = useRound1();
  const [past, setPast] = useBoard<R1[]>("round1past", [], true);
  const go = (n: R1) => { setPast((p) => [...p.slice(-60), s]); setS(n); };
  const full = s.done.length >= 2;
  return (
    <>
      {s.done.map((w, i) => <Row key={i} gap={24} align="center"><b className="hv-num" style={{ fontSize: 40 }}>{i + 1}</b><div style={{ flex: 1, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 30px", fontSize: full ? fit([...START1, ...w], 1560, 230, [58, 50, 44, 38, 32], 16, 24) : fit([...START1, ...w], 1560, 130, [46, 40, 34, 30], 14, 14), fontWeight: 700, lineHeight: 1.45 }}>{[...START1, ...w].join(" ")}<span style={{ fontSize: 30, fontWeight: 500, marginLeft: 24 }}>{w.length}명이 이었다</span></div></Row>)}
      <div style={{ flex: 1, minHeight: 0 }}>
        {full ? <p style={{ fontSize: 48, fontWeight: 700, paddingTop: 20 }}>시작은 같았다. 끝은 달라졌나?</p> : <Chain start={START1} words={s.cur} slot w={1740} h={s.done.length ? 380 : 540} />}
      </div>
      <Row gap={16} align="center">
        {!full && <Typer onWords={(w) => go({ ...s, cur: [...s.cur, ...w] })} />}
        {!full && <Btn onClick={() => go({ done: [...s.done, dot(s.cur)], cur: [] })} disabled={!s.cur.length} style={{ minHeight: 96, fontSize: 40 }}>문장 끝</Btn>}
        <Btn onClick={() => { const p = past[past.length - 1]; if (p) { setS(p); setPast(past.slice(0, -1)); } }} disabled={!past.length} style={{ minHeight: 96 }}>되돌리기</Btn>
        <Btn onClick={() => go(R0)} disabled={!s.cur.length && !s.done.length} style={{ minHeight: 96 }}>처음부터</Btn>
      </Row>
    </>
  );
}

const NEED = ["언제", "어디서", "준비물"];
/** 2회전. 언제, 어디서, 준비물이 나오면 불을 켠다. 셋이 켜지면 완성할 수 있다 */
export function Round2() {
  const [words, setWords] = useNotice();
  const [past, setPast] = useBoard<string[][]>("round2past", [], true);
  const [on, setOn] = useBoard<boolean[]>("lamp", [false, false, false], true);
  const [end, setEnd] = useBoard("round2end", false, true);
  const go = (n: string[]) => { setPast((p) => [...p.slice(-60), words]); setWords(n); };
  const ready = on.every(Boolean) && words.length > 0;
  const last = words[words.length - 1];
  if (end && words.length) return (
    <>
      <div style={{ flex: 1, display: "flex", alignItems: "center", background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "30px 64px" }}>
        <p style={{ fontSize: fit([...START2, ...words], 1600, 560, [76, 66, 58, 50, 42, 36, 30], 22, 40), fontWeight: 700, lineHeight: 1.6 }}>{[...START2, ...words].join(" ")}</p>
      </div>
      <Row align="center" gap={30}><Btn onClick={() => setEnd(false)}>다시 이어 쓰기</Btn><span style={{ fontSize: 40, fontWeight: 700 }}>모두 함께 소리 내어 읽는다. {words.length}마디를 이었다.</span></Row>
    </>
  );
  return (
    <>
      <Row gap={20} align="center">
        <span style={{ fontSize: 34, fontWeight: 700 }}>꼭 들어가야 할 것</span>
        {NEED.map((t, i) => <button key={t} type="button" aria-pressed={on[i]} onClick={() => setOn(on.map((x, j) => (j === i ? !x : x)))} style={{ flex: 1, minHeight: 104, borderRadius: 10, border: `5px ${on[i] ? "solid #1d2b24" : "dashed #5d7568"}`, background: on[i] ? "#ffe27a" : "#dce8e0", display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontSize: 46, fontWeight: 700 }}>
          <svg width={48} height={48} aria-hidden><circle cx={24} cy={24} r={18} fill={on[i] ? "#c93a22" : "none"} stroke="#1d2b24" strokeWidth={4} /></svg>{t}<span style={{ fontSize: 30, fontWeight: 500 }}>{on[i] ? "나왔다" : "아직"}</span></button>)}
      </Row>
      <div style={{ flex: 1, minHeight: 0 }}><Chain start={START2} words={words} slot w={1740} h={430} /></div>
      <Row gap={14} align="center">
        <Typer onWords={(w) => go([...words, ...w])} />
        <Btn disabled={!last || /[.!?]$/.test(last)} onClick={() => go(dot(words))} style={{ minHeight: 96 }}>마침표</Btn>
        <Btn disabled={!past.length} onClick={() => { const p = past[past.length - 1]; if (p) { setWords(p); setPast(past.slice(0, -1)); } }} style={{ minHeight: 96 }}>되돌리기</Btn>
        <Btn disabled={!words.length} onClick={() => { go([]); setOn([false, false, false]); }} style={{ minHeight: 96 }}>처음부터</Btn>
        <Btn kind="red" disabled={!ready} onClick={() => { go(dot(words)); setEnd(true); }} style={{ minHeight: 96, fontSize: 40 }}>완성</Btn>
      </Row>
    </>
  );
}

const Empty = ({ card }: { /** 8장. 펜으로 받아 적은 반도 안내 카드는 열 수 있게 한다 */ card?: boolean }) => {
  const [, setWords] = useNotice();
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 40 }}>
    <p style={{ fontSize: 48, fontWeight: 700 }}>아직 자판으로 적은 안내문이 없다.</p>
    {card ? <p style={{ fontSize: 48 }}>펜으로 적었으면 오른쪽 안내 카드를 열고,<br />6장에 적은 말과 말로 견준다.</p> : <><p style={{ fontSize: 48 }}>펜으로 적었으면 6장으로 돌아가 펜으로 동그라미를 친다.<br />아니면 여기에 적거나 준비된 안내문을 쓴다.</p>
    <Row><Typer onWords={(w) => setWords((p) => [...p, ...w])} /></Row></>}
    <div><Btn big onClick={() => setWords(READY)}>준비된 안내문 쓰기</Btn></div>
  </div>;
};
const key = (i: number, w: string) => `${i}:${w}`;
const useRing = () => useBoard<Record<string, boolean>>("ring", {}, true);
const whyOf = (w: string, given: boolean): ReactNode => given ? "처음에 주어진 말이다. 우리가 채운 말이 아니다."
  : /^(모두|함께|축하해|많은|참여|참석|바랍니다|부탁|관심|감사|늦지|않게|모여|주세요|즐거운|안전하게)/.test(w) ? "의견이 갈리는 말이다. 안내문에 자주 나오는 인사말이다."
  : "아무도 알려 주지 않았다. 그럴듯해서 우리가 채운 말이다.";

/** 안내문에서 우리가 채운 말에 동그라미를 친다 */
export function Guessed() {
  const [words] = useNotice();
  const [ring, setRing] = useRing();
  const [last, setLast] = useBoard<number | null>("ringlast", null);
  const [exp, setExp] = useBoard("ringexp", false);
  if (!words.length) return <Empty />;
  const all = [...START2, ...words], n = all.filter((w, i) => ring[key(i, w)]).length;
  const size = fit(all, 1640, 430, [66, 58, 50, 44, 38, 32], 44, 38);
  return (
    <>
      <div style={{ flex: 1, minHeight: 0, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "28px 44px", display: "flex", flexWrap: "wrap", alignContent: "center", gap: "10px 4px" }}>
        {all.map((w, i) => { const r = ring[key(i, w)], given = i < START2.length; return (
          <button key={i} type="button" aria-pressed={!!r} onClick={() => { setRing((p) => ({ ...p, [key(i, w)]: !p[key(i, w)] })); setLast(i); }}
            style={{ fontSize: size, fontWeight: 700, lineHeight: 1.3, padding: "8px 14px", minHeight: 64, borderRadius: 60, border: `7px solid ${r ? "#c93a22" : "transparent"}`, background: exp && !given ? "#ffe27a" : "transparent", borderBottom: r ? undefined : exp && given ? "7px solid #1f66a8" : "7px solid transparent" }}>{w}</button>); })}
      </div>
      <div className="hv-why">
        <Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn>
        <p>{exp ? (last !== null && all[last] ? <><b>{all[last]}</b>{whyOf(all[last], last < START2.length)}</> : "노란 말은 우리가 채웠다. 파란 밑줄은 처음에 주어진 말이다.") : "채운 말을 누르면 동그라미가 쳐진다. 다시 누르면 지워진다."}</p>
        <span style={{ fontSize: 44, fontWeight: 700, flex: "none" }}>동그라미 {n}개</span>
      </div>
    </>
  );
}

/* ───────── 안내 카드 카드 ───────── */
type Card = { date: string; place: string; kind: string; real: boolean };
const CARD: Card = { date: "금요일 5교시", place: "우리 교실", kind: "축하 편지", real: false };
export const useCard = () => useBoard<Card>("card", CARD, true);
const F: ["date" | "place" | "kind", string][] = [["date", "언제"], ["place", "어디서"], ["kind", "준비물"]];
export function CardView({ size = 44 }: { size?: number }) {
  const [c] = useCard();
  return <div style={{ textAlign: "left", width: "100%" }}><p style={{ fontSize: Math.max(30, size * 0.8), fontWeight: 700, marginBottom: 14 }}>{c.real ? "우리 반 진짜 안내" : "진짜 안내 카드"}</p>{F.map(([k, l]) => <p key={k} style={{ fontSize: size, lineHeight: 1.6, display: "flex", gap: 24 }}><b style={{ flex: "none" }}>{l}</b><span>{c[k]}</span></p>)}</div>;
}
type Mark = "same" | "diff";
/** 안내문과 진짜 안내 카드를 나란히 놓고 낱말마다 같음과 다름을 붙인다 */
export function NoticeCheck() {
  const [card, setCard] = useCard();
  const [words] = useNotice();
  const [ring] = useRing();
  const [mark, setMark] = useBoard<Record<string, Mark | undefined>>("mark", {});
  const [sel, setSel] = useBoard<number | null>("marksel", null);
  const [edit, setEdit] = useBoard("cardedit", false);
  const [open] = useFlap("card");
  const all = [...START2, ...words];
  const cnt = (m: Mark) => all.filter((w, i) => mark[key(i, w)] === m).length;
  const put = (m: Mark) => { if (sel === null) return; const k = key(sel, all[sel]); setMark((p) => ({ ...p, [k]: p[k] === m ? undefined : m })); setSel(null); };
  const size = fit(all, 900, 400, [54, 48, 44, 40, 36, 32, 29], 40, 26);
  return (
    <Page title="진짜 안내 카드를 열어 보니" sample={!card.real} fixed={card.real ? <span style={{ fontSize: 30, fontWeight: 700, padding: "8px 20px", background: "#dcefe4" }}>우리 반 진짜 안내</span> : undefined}>
      {!words.length ? <Row gap={36} style={{ flex: 1, minHeight: 0 }}><div style={{ flex: "0 0 980px", display: "flex" }}><Empty card /></div><Flap id="card" label="진짜 안내 카드" size={60} style={{ flex: 1 }}><CardView size={46} /></Flap></Row> : <>
        <Row gap={36} style={{ flex: 1, minHeight: 0 }}>
          <div style={{ flex: "0 0 980px", background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "22px 30px", display: "flex", flexDirection: "column", gap: 18 }}>
            <p style={{ fontSize: 34, fontWeight: 700, color: "var(--unit)" }}>우리 반 안내문</p>
            <div style={{ flex: 1, display: "flex", flexWrap: "wrap", alignContent: "flex-start", gap: "8px 2px" }}>
              {all.map((w, i) => { const given = i < START2.length, m = mark[key(i, w)]; return (
                <button key={i} type="button" disabled={given} aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)} style={{ opacity: 1, fontSize: size, fontWeight: 700, lineHeight: 1.3, minHeight: 64, padding: "2px 10px", borderRadius: 8, border: `5px ${m === "diff" ? "dashed" : "solid"} ${sel === i ? "#1d2b24" : m === "same" ? "#1b7355" : m === "diff" ? "#c93a22" : "transparent"}`, background: sel === i ? "#ffe27a" : m === "same" ? "#dcefe4" : m === "diff" ? "#ffe9e3" : "transparent", textDecoration: ring[key(i, w)] && !m ? "underline 6px #c93a22" : undefined, textUnderlineOffset: 8 }}>
                  {w}{m && <span style={{ fontSize: 28, marginLeft: 8, color: m === "same" ? "#1b7355" : "#c93a22" }}>{m === "same" ? "같음" : "다름"}</span>}</button>); })}
            </div>
            <Row gap={16} align="center"><Btn disabled={sel === null} onClick={() => put("same")} style={{ minHeight: 92, fontSize: 42, flex: 1, borderColor: "#1b7355" }}>같음</Btn><Btn disabled={sel === null} onClick={() => put("diff")} style={{ minHeight: 92, fontSize: 42, flex: 1, borderColor: "#c93a22", borderStyle: "dashed" }}>다름</Btn><span style={{ fontSize: 30, flex: 1.1 }}>{sel === null ? "말을 먼저 누른다" : `“${all[sel]}” 안내 카드와 견준다`}</span></Row>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
            {edit ? <div style={{ flex: 1, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: 28, display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>{F.map(([k, l]) => <label key={k} style={{ fontSize: 34, fontWeight: 700 }}>{l}<input value={card[k]} onChange={(e) => setCard({ ...card, [k]: e.target.value.slice(0, 30), real: true })} style={{ display: "block", width: "100%", height: 80, fontSize: 40, padding: "0 20px", background: "#fff", border: "3px solid #1d2b24", borderRadius: 8, userSelect: "text", WebkitUserSelect: "text" }} /></label>)}</div>
              : <Flap id="card" label="진짜 안내 카드" size={60} style={{ flex: 1 }}><CardView size={46} /></Flap>}
            <Row gap={14}><Btn on={edit} onClick={() => setEdit(!edit)}>{edit ? "다 썼다" : "우리 반 안내로 바꾸기"}</Btn>{card.real && <Btn onClick={() => { setCard(CARD); setEdit(false); }}>예시로 되돌리기</Btn>}</Row>
          </div>
        </Row>
        <p style={{ fontSize: 50, fontWeight: 700, minHeight: 76 }}>{open || cnt("same") + cnt("diff") > 0 ? <>맞은 것 <b style={{ color: "#1b7355", fontSize: 68 }}>{cnt("same")}</b>개, 다른 것 <b style={{ color: "#c93a22", fontSize: 68 }}>{cnt("diff")}</b>개</> : "안내 카드를 열고, 채운 말을 하나씩 견준다."}</p>
      </>}
    </Page>
  );
}
