import { Fragment } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { MiniCount } from "../../highv2/widgets/mini-count";
import { REFS } from "../lessons/L01";
/* 9차시 "맞혀 보고 자료 열기". 5장의 짐작과 6~9장의 결과를 같은 차시 안에서 함께 쓴다 */
export const KIND = ["확인함", "내용이 다름", "찾지 못함"];
export const MEAN = ["같은 말이 있다", "자료와 말이 다르다", "자료가 안 나온다"];
export const DO = ["쓴다", "고친다", "뺀다"];
/** 몸짓 표시. 동그라미, 한 손 들기, 엇갈린 팔 */
export function Pose({ i, w = 110, c = "#1d2b24" }: { i: number; w?: number; c?: string }) {
  const arm = ["M50 62 C10 50 20 12 50 12 C80 12 90 50 50 62", "M50 62 L78 14 M50 62 L28 88", "M30 76 L72 34 M70 76 L28 34"][i];
  return <svg width={w} height={w * 1.2} viewBox="0 0 100 120" aria-hidden style={{ flex: "none" }}><path d="M50 58 V112" stroke={c} strokeWidth={12} strokeLinecap="round" /><circle cx={50} cy={38} r={14} fill={c} /><path d={arm} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /></svg>;
}
type W = [string, string];
type Part = string | W;
interface Item { short: string; claim: Part[]; from: string; sample?: boolean; src: Part[][]; ans: number; why: string }
const [NAME4, BOOK4] = REFS[1].split(", ");
export const ITEMS: Item[] = [
  { short: "31권 반쯤 읽었다", claim: [["2025년", "when"], "에 ", ["학생", "who"], "이 일 년 동안 읽은 책은 평균 ", ["31권 반쯤", "much"], "이다."],
    from: "실제 뉴스(2026년 3월 6일)", src: [[["2025년", "when"], " 조사"], [["학생", "who"], "이 일 년에 읽은 책"], ["평균 ", ["31.5권", "much"]]], ans: 0, why: "해도, 사람도, 수도 같다." },
  { short: "초등학생은", claim: [["초등학생", "who"], "은 일 년에 ", ["31권 반쯤", "much"], " 읽는다."],
    from: "실제 뉴스와 조사 설명", src: [["물어본 사람은"], [["초등 4학년부터 고등학생까지", "who"]], ["평균 ", ["31.5권", "much"]]], ans: 1, why: "수는 같고 사람이 다르다. 나이가 더 많은 학생도 들어 있다." },
  { short: "2023년보다 늘었다", claim: ["학생이 읽은 책은 ", ["2023년", "when"], "보다 ", ["늘었다", "much"], "."],
    from: "실제 뉴스 두 개", src: [[["2023년", "when"], " 평균 ", ["36권", "much"]], ["2025년 평균 ", ["31.5권", "much"]]], ans: 1, why: "늘지 않고 줄었다." },
  { short: "연구 책 이름", claim: ["도서관과 어린이의 꿈을 다룬 글이 있다. ", [NAME4, "name"], ", ", [BOOK4, "book"]],
    from: "도서관 검색", sample: true, src: [[["글 이름", "name"], "으로 찾음: 0개"], [["책 이름", "book"], "으로 찾음: 0개"]], ans: 2, why: "이름은 멋진데 찾아도 나오지 않았다." },
];
/** 누르는 낱말 바로 뒤에 붙은 조사나 점. 같은 줄에 두려고 낱말과 한 덩어리로 그린다 */
const tail = (p?: Part) => (typeof p === "string" ? p.match(/^\S*/)![0] : "");
const txt = (p: Part[]) => p.map((x) => (typeof x === "string" ? x : x[0])).join("");
export const CLAIMS = ITEMS.map((x) => txt(x.claim));
type Rec<T> = Record<number, T | undefined>;
export const useBets = () => useBoard<Rec<number>>("bets", {}, true);
export const useRes = () => useBoard<Rec<number>>("res", {}, true);
const useSeen = () => useBoard<Rec<boolean>>("seen", {}, true);

/** 5장. 몸으로 맞힌 것 가운데 가장 많은 쪽을 누른다 */
export function Bets() {
  const [bet, setBet] = useBets();
  return <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 18 }}>
    <div style={{ display: "grid", gridTemplateColumns: "530px repeat(3,1fr)", gap: 18 }}><p style={{ fontSize: 48, fontWeight: 700, alignSelf: "center" }}>몸으로 맞힌다</p>{KIND.map((k, i) => <div key={k} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}><Pose i={i} c="#ffe27a" w={92} /><p style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.25, whiteSpace: "nowrap" }}>{k}<span style={{ display: "block", fontSize: 32, fontWeight: 500 }}>{MEAN[i]}</span></p></div>)}</div>
    {ITEMS.map((x, i) => <div key={i} style={{ flex: 1, display: "grid", gridTemplateColumns: "530px repeat(3,1fr)", gap: 18 }}>
      <p style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 48, fontWeight: 700 }}><b className="hv-num">{i + 1}</b>{x.short}</p>
      {KIND.map((k, j) => <Btn key={k} on={bet[i] === j} onClick={() => setBet((p) => ({ ...p, [i]: p[i] === j ? undefined : j }))} style={{ fontSize: 44, padding: 0 }}>{k}</Btn>)}
    </div>)}
  </div>;
}

/** 6~9장. 말 하나와 자료 하나를 나란히 놓고 같은 자리를 맞춰 본다 */
export function OpenOne({ i }: { i: number }) {
  const x = ITEMS[i];
  const [bet] = useBets(); const [res, setRes] = useRes(); const [seen, setSeen] = useSeen();
  const [word, setWord] = useBoard<string | null>("word", null);
  const [show, setShow] = useBoard("show", false);
  const open = !!seen[i], r = res[i];
  return <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 22 }}>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
      <section style={{ background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: "22px 36px", display: "flex", flexDirection: "column", gap: 10 }}>
        <p style={{ fontSize: 40, fontWeight: 700, color: "var(--unit)" }}>AI가 찾아 준 말 {i + 1}</p>
        <p style={{ flex: 1, fontSize: i === 3 ? 50 : 62, fontWeight: 500, lineHeight: 1.6 }}>{x.claim.map((p, k) => typeof p === "string" ? <Fragment key={k}>{k ? p.slice(tail(p).length) : p}</Fragment> :
          <span key={k} style={{ whiteSpace: "nowrap" }}><button type="button" disabled={!open} aria-pressed={word === p[1]} onClick={() => setWord(word === p[1] ? null : p[1])} style={{ opacity: 1, display: "inline", font: "inherit", fontWeight: 700, color: "inherit", textAlign: "left", padding: "2px 0", borderRadius: 4, border: 0, borderBottom: open ? "6px dotted #5d7568" : "6px solid transparent", background: word === p[1] ? "#ffe27a" : "transparent", boxShadow: word === p[1] ? "0 0 0 6px #ffe27a" : undefined }}>{p[0]}</button>{tail(x.claim[k + 1])}</span>)}</p>
      </section>
      {!open ? <button type="button" onClick={() => setSeen((p) => ({ ...p, [i]: true }))} style={{ background: "#17402f", color: "#fff", borderRadius: 8, fontSize: 92, fontWeight: 700, lineHeight: 1.4 }}>자료 열기<span style={{ display: "block", fontSize: 44, fontWeight: 500, color: "#c4dacd" }}>우리 반 짐작: {bet[i] === undefined ? "아직 없음" : KIND[bet[i]!]}</span></button>
        : <section style={{ background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 8, padding: "22px 36px", display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ display: "flex", justifyContent: "space-between", fontSize: 40, fontWeight: 700 }}>{x.from}{x.sample && <span className="hv-sample">수업용으로 만든 예시</span>}</p>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>{x.src.map((l, k) => <p key={k} style={{ fontSize: 58, lineHeight: 1.35, fontWeight: 500 }}>{l.map((p, j) => typeof p === "string" ? <Fragment key={j}>{p}</Fragment> : <b key={j} style={word === p[1] ? { background: "#1d2b24", color: "#ffe27a", borderRadius: 4, padding: "4px 0" } : undefined}>{p[0]}</b>)}</p>)}</div>
        </section>}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr) 300px", gap: 18 }}>{KIND.map((k, j) => <button key={k} type="button" disabled={!open} aria-pressed={r === j} onClick={() => setRes((p) => ({ ...p, [i]: r === j ? undefined : j }))} style={{ minHeight: 120, borderRadius: 10, fontSize: 50, fontWeight: 700, opacity: open ? 1 : 0.45, border: show && j === x.ans ? "9px solid #1b7355" : "4px solid #1d2b24", background: r === j ? "#1d2b24" : "#fff", color: r === j ? "#fff" : "#1d2b24", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}><Pose i={j} w={70} c={r === j ? "#ffe27a" : "#1d2b24"} />{k}</button>)}<Btn disabled={!open} on={show} onClick={() => setShow(!show)} style={{ fontSize: 42 }}>{show ? "답 가리기" : "답 보기"}</Btn></div>
    <p style={{ minHeight: 76, fontSize: 50, fontWeight: 700, lineHeight: 1.5 }}>{show ? x.why : open ? "낱말을 누르고 자료와 맞춰 본다." : "나온 사람이 자료를 연다."}</p>
  </div>;
}
/** 10장. 결과에 따라 어떻게 할지 */
export function Sorted() {
  const [v, setV] = useBoard("lie", [0, 0]); const [a, setA] = useBoard("liea", false);
  return <>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{KIND.map((k, i) => <div key={k} style={{ background: "#fff", border: "4px solid #17402f", borderRadius: 10, overflow: "hidden", textAlign: "center" }}><p style={{ background: "#17402f", color: "#fff", fontSize: 52, fontWeight: 700, padding: "10px 0" }}>{k}</p><p style={{ fontSize: 48, padding: "14px 0 0" }}>말 {ITEMS.map((x, j) => (x.ans === i ? j + 1 : 0)).filter(Boolean).join(", ")}</p><p style={{ fontSize: 72, fontWeight: 700, color: "var(--unit)", paddingBottom: 14 }}>{DO[i]}</p></div>)}</div>
    <p style={{ fontSize: 60, fontWeight: 700, textAlign: "center" }}>못 찾은 말 4는 거짓말일까?</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>{["거짓말이다", "아직 모른다"].map((t, i) => <div key={t} style={{ background: "#fff", borderRadius: 10, border: a && i ? "9px solid #1b7355" : "3px solid #bccdc3", padding: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 30, fontSize: 52, fontWeight: 700 }}>{t}<MiniCount label={t} value={v[i]} onChange={(n) => setV((p) => p.map((q, j) => (j === i ? n : q)))} /></div>)}</div>
    <div style={{ display: "flex", gap: 28, alignItems: "center", minHeight: 100 }}><Btn big on={a} onClick={() => setA(!a)}>{a ? "가리기" : "답 보기"}</Btn>{a && <p style={{ fontSize: 50, fontWeight: 700 }}>거짓이라는 뜻이 아니다. 기사에 쓸 수 없다는 뜻이다.</p>}</div>
  </>;
}
