import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE } from "react";
import { Btn, Page, T, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";

/* 4차시 강아지 소개 카드. 열두 줄을 읽고, 색 띠를 붙이고, 다섯 줄로 줄인다. 5장부터 9장까지 같은 상태를 함께 쓴다. */
export interface Ln { id: string; t: string; /** 콩이 이야기인가 */ dog: boolean }
export const MUST = "차", GOAL = 5;
export const LINES: Ln[] = [
  { id: "가", t: "안녕하세요, 콩이를 소개합니다.", dog: true },
  { id: "나", t: "콩이는 갈색 강아지입니다.", dog: true },
  { id: "다", t: "강아지는 사람의 좋은 친구입니다.", dog: false },
  { id: "라", t: "콩이는 공놀이를 좋아합니다.", dog: true },
  { id: "마", t: "세상에는 강아지가 아주 많습니다.", dog: false },
  { id: "바", t: "콩이는 세상에서 가장 똑똑합니다.", dog: true },
  { id: "사", t: "산책을 하면 건강해집니다.", dog: false },
  { id: "아", t: "콩이는 배를 만져 주면 좋아합니다.", dog: true },
  { id: "자", t: "예쁜 강아지 옷을 사세요.", dog: false },
  { id: "차", t: "콩이는 큰 소리를 무서워하니 살살 불러 주세요.", dog: true },
  { id: "카", t: "콩이를 만나면 인사해 주세요.", dog: true },
  { id: "타", t: "우리 모두 강아지를 사랑합시다.", dog: false },
];
export const QS = [
  { q: "내가 하려던 것을 알아들었나", c: "#c93a22", seat: "창가 앞" },
  { q: "가장 중요한 것이 있나", c: "#1f66a8", seat: "창가 뒤" },
  { q: "부탁하지 않은 것이 들어왔나", c: "#74459f", seat: "복도 앞" },
  { q: "어디까지 되면 끝인가", c: "#1b7355", seat: "복도 뒤" },
];
const INK = "#1d2b24";

type Tags = Record<string, number[]>;
const useTags = () => useBoard<Tags>("tags", {}, true);
type Log = { id: string; out: boolean }[];
const useCut = () => {
  const [log, setLog] = useBoard<Log>("cutlog", [], true);
  const out: Record<string, boolean> = {};
  for (const l of log) out[l.id] = l.out;
  return { log, out, kept: LINES.filter((c) => !out[c.id]), gone: LINES.filter((c) => out[c.id]),
    move: (id: string) => setLog((p) => [...p, { id, out: !out[id] }]), undo: () => setLog((p) => p.slice(0, -1)), reset: () => setLog([]) };
};
const Id = ({ x, size = 50 }: { x: string; size?: number }) => <b style={{ flex: "none", width: size * 1.1, fontSize: size, lineHeight: 1, color: "var(--unit)" }}>{x}</b>;
const Dots = ({ t }: { t: number[] }) => <span style={{ display: "flex", gap: 4, flex: "none" }}>{[...t].sort().map((k) => <b key={k} style={{ width: 36, height: 42, borderRadius: 5, background: QS[k - 1].c, color: "#fff", fontSize: 30, lineHeight: 1, display: "grid", placeItems: "center" }}>{k}</b>)}</span>;
/** 위에서 아래로 여섯 줄, 그다음 오른쪽 여섯 줄. 긴 줄은 칸이 조금 높아진다 */
const two = (rows = 6): CSSProperties => ({ flex: 1, minHeight: 0, display: "grid", gridAutoFlow: "column", gridTemplateRows: `repeat(${rows},minmax(max-content,auto))`, gridAutoColumns: "minmax(0,1fr)", gap: 12 });
const line: CSSProperties = { background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "2px 18px", display: "flex", alignItems: "center", gap: 14, fontWeight: 700, lineHeight: 1.22, textAlign: "left", wordBreak: "keep-all" };

/** 5장. 줄을 누르면 노랗게 바뀌어 어디를 읽는지 보인다 */
export function ReadLines() {
  const [on, setOn] = useBoard<string | null>("reading", null);
  return <>
    <div style={two()}>{LINES.map((c) => <button key={c.id} type="button" aria-pressed={on === c.id} onClick={() => setOn(on === c.id ? null : c.id)} style={{ ...line, fontSize: 46, background: on === c.id ? "#ffe27a" : "#fff" }}><Id x={c.id} /><span>{c.t}</span></button>)}</div>
    <T size={50} b>부탁한 것은 다섯 줄, 온 것은 열두 줄</T>
  </>;
}

/** 6장 첫 화면. 모퉁이마다 질문 하나 */
export function Corners() {
  const [z, setZ] = useBoard<number | null>("zone", null);
  if (z !== null) { const x = QS[z]; return <button type="button" onClick={() => setZ(null)} style={{ flex: 1, background: x.c, color: "#fff", borderRadius: 12, padding: 60, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 30 }}><b style={{ fontSize: 200, lineHeight: 1 }}>{z + 1}</b><b style={{ fontSize: 108, lineHeight: 1.3 }}>{x.q}</b><span style={{ fontSize: 48 }}>{x.seat} 모퉁이. 누르면 돌아간다.</span></button>; }
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "1fr", gap: 24 }}>{[0, 2, 1, 3].map((i) => <button key={i} type="button" onClick={() => setZ(i)} style={{ background: QS[i].c, color: "#fff", borderRadius: 12, padding: "30px 40px", display: "flex", alignItems: "center", gap: 36, textAlign: "left" }}><b style={{ fontSize: 150, lineHeight: 1 }}>{i + 1}</b><span><b style={{ display: "block", fontSize: 58, lineHeight: 1.35, textWrap: "balance" }}>{QS[i].q}</b><span style={{ fontSize: 42 }}>{QS[i].seat}</span></span></button>)}</div>;
}
/** 6장 둘째 화면. 시간을 재며 줄 찾기 */
export function Find() {
  return <div style={{ flex: 1, display: "flex", gap: 28, minHeight: 0 }}>
    <div style={{ flex: "0 0 560px", display: "flex", flexDirection: "column", gap: 18 }}>
      <Timer id="find" sec={180} size={170} cues={[{ left: 40, text: "나올 사람을 정한다." }]} />
      {QS.map((q, i) => <p key={q.q} style={{ fontSize: 38, fontWeight: 700, display: "flex", gap: 14, alignItems: "center", letterSpacing: "-.03em" }}><b style={{ width: 56, height: 56, flex: "none", borderRadius: 8, background: q.c, color: "#fff", display: "grid", placeItems: "center" }}>{i + 1}</b>{q.q}</p>)}
    </div>
    <div style={two()}>{LINES.map((c) => <div key={c.id} style={{ ...line, fontSize: 40, padding: "2px 12px" }}><Id x={c.id} size={44} /><span>{c.t}</span></div>)}</div>
  </div>;
}

/** 7장. 색을 들고 줄에 붙인다 */
export function TagLines() {
  const [tags, setTags] = useTags();
  const [pen, setPen] = useBoard<number | null>("pen", null);
  const tap = (c: Ln) => { if (pen === null) return; const t = tags[c.id] ?? []; setTags((p) => ({ ...p, [c.id]: t.includes(pen) ? t.filter((x) => x !== pen) : [...t, pen] })); };
  return <>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>{QS.map((q, i) => { const on = pen === i + 1; return <button key={q.q} type="button" aria-pressed={on} onClick={() => setPen(on ? null : i + 1)} style={{ minHeight: 140, borderRadius: 10, background: q.c, color: "#fff", border: `9px solid ${on ? "#ffe27a" : q.c}`, outline: on ? `4px solid ${INK}` : undefined, padding: "8px 14px", textAlign: "left", display: "flex", gap: 14, alignItems: "center" }}><b style={{ fontSize: 76, lineHeight: 1 }}>{i + 1}</b><b style={{ fontSize: 38, lineHeight: 1.25, textWrap: "balance", wordBreak: "keep-all" }}>{q.q}</b></button>; })}</div>
    <div style={two()}>{LINES.map((c) => <button key={c.id} type="button" aria-label={`${c.id} 줄`} onClick={() => tap(c)} style={{ ...line, fontSize: 42 }}><Id x={c.id} size={46} /><span style={{ flex: 1 }}>{c.t}</span><Dots t={tags[c.id] ?? []} /></button>)}</div>
    <p role="status" style={{ fontSize: 40, fontWeight: 700 }}>{pen === null ? "색을 먼저 누르고, 줄을 누른다." : `${pen}번 색을 들었다. 줄을 누르면 붙고, 또 누르면 떨어진다.`}</p>
  </>;
}

/** 8장. 누르거나 끌어서 빼고 되돌린다 */
export function CutLines() {
  const c = useCut();
  const [tags] = useTags();
  const drag = useRef<{ id: string; x: number; y: number; go: boolean; el: HTMLElement; k: number } | null>(null);
  const n = c.kept.length, ok = n === GOAL, last = c.log[c.log.length - 1];
  const [pop, setPop] = useState(false);
  useEffect(() => { if (!ok) return; setPop(true); const t = setTimeout(() => setPop(false), 700); return () => clearTimeout(t); }, [ok]);
  const down = (e: RPE<HTMLElement>, id: string) => { const el = e.currentTarget, r = el.getBoundingClientRect(); drag.current = { id, x: e.clientX, y: e.clientY, go: false, el, k: r.width / el.offsetWidth || 1 }; el.setPointerCapture(e.pointerId); };
  const over = (e: RPE<HTMLElement>) => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.go && Math.hypot(dx, dy) < 14) return; d.go = true; d.el.style.transform = `translate(${dx / d.k}px,${dy / d.k}px)`; d.el.style.zIndex = "9"; };
  const drop = () => { const d = drag.current; drag.current = null; if (d) { d.el.style.transform = ""; d.el.style.zIndex = ""; } return d; };
  const up = (e: RPE<HTMLElement>) => { const d = drop(); if (!d) return; if (!d.go) return c.move(d.id); const s = document.elementsFromPoint(e.clientX, e.clientY).map((x) => (x as HTMLElement).dataset?.side).find(Boolean); if (s && (s === "out") !== !!c.out[d.id]) c.move(d.id); };
  const card = (x: Ln, st: CSSProperties, idSize: number) => <div key={x.id} role="button" tabIndex={0} aria-label={`${x.id} 줄, ${c.out[x.id] ? "다시 넣기" : "빼기"}`} onPointerDown={(e) => down(e, x.id)} onPointerMove={over} onPointerUp={up} onPointerCancel={drop} onKeyDown={(e) => { if (e.key === "Enter") c.move(x.id); }}
    style={{ ...line, position: "relative", cursor: "pointer", touchAction: "none", background: last?.id === x.id ? "#ffe27a" : "#fff", ...st }}><Id x={x.id} size={idSize} /><span style={{ flex: 1 }}>{x.t}</span><Dots t={tags[x.id] ?? []} /></div>;
  const one = n <= 6;
  const box: CSSProperties = { borderRadius: 10, padding: "8px 14px 12px", display: "flex", flexDirection: "column", gap: 8, minHeight: 0 };
  return <Page title={<>열두 줄을 다섯 줄로{ok && <span style={{ background: "#ffe27a", padding: "2px 20px", marginLeft: 26, fontSize: 48 }}>다섯 줄이 됐다</span>}</>} fixed={<><output style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, whiteSpace: "nowrap", transform: pop ? "scale(1.15)" : undefined, transition: "transform .2s", color: n < GOAL ? "#c93a22" : undefined }}>{n}줄</output><Btn disabled={!c.log.length} onClick={c.undo}>한 번 되돌리기</Btn><Btn disabled={!c.log.length} onClick={c.reset}>처음부터</Btn></>}>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1080px 1fr", gap: 20, minHeight: 0 }}>
      <section data-side="in" style={{ ...box, background: "#dcefe4", border: `5px solid ${ok ? "#1b7355" : "#a5c9b4"}` }}><h3 style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.2 }}>카드에 남길 줄</h3><div style={two(Math.max(5, Math.min(6, n)))}>{c.kept.map((x) => card(x, { fontSize: one ? 46 : x.t.length > 20 ? 34 : 38, padding: "2px 12px", gap: 10 }, one ? 54 : 42))}</div></section>
      <section data-side="out" style={{ ...box, background: "#dfe3e1", border: "4px dashed #7d9287" }}><h3 style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.2 }}>뺀 줄 {c.gone.length}</h3><div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{c.gone.length ? c.gone.map((x) => card(x, { fontSize: 30, minHeight: c.gone.length > 9 ? 58 : 74, borderStyle: "dashed", padding: "0 10px", gap: 6 }, 36)) : <p style={{ fontSize: 40, lineHeight: 1.5, padding: 20 }}>줄을 누르면<br />여기로 온다.</p>}</div></section>
    </div>
  </Page>;
}

/** 9장. 남긴 카드를 세 가지로 살핀다. 반이 먼저 답하고 눌러서 맞춰 본다 */
export function CheckTitle() { return <>{useCut().kept.length === GOAL ? "다섯 줄이 됐다. 그럼 끝?" : "줄 수만 맞추면 끝?"}</>; }
export function Check() {
  const { kept } = useCut();
  const [open, setOpen] = useBoard<Record<number, boolean>>("check", {});
  const other = kept.filter((x) => !x.dog).map((x) => x.id), must = kept.some((x) => x.id === MUST);
  const rows: [string, boolean, string][] = [
    ["다섯 줄인가?", kept.length === GOAL, `${kept.length}줄이다`],
    ["가장 바란 말이 있나?", must, must ? "있다. ‘차’ 줄이다" : "없다! 콩이가 놀랄지도 모른다"],
    ["콩이 이야기만 있나?", !other.length, other.length ? `다른 이야기가 있다. ${other.join(" ")}` : "콩이 이야기만 있다"],
  ];
  return <div style={{ flex: 1, display: "flex", gap: 40, minHeight: 0 }}>
    <section style={{ flex: "0 0 900px", background: "#fffdf5", border: `5px solid ${INK}`, borderRadius: 16, padding: "24px 34px", display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 6 }}>{kept.length ? kept.map((x) => <p key={x.id} style={{ fontSize: kept.length > 8 ? 36 : 48, fontWeight: 700, lineHeight: 1.28, wordBreak: "keep-all" }}>{x.t}</p>) : <p style={{ fontSize: 60, fontWeight: 700, textAlign: "center" }}>빈 카드가 됐다</p>}</section>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>{rows.map(([q, y, a], i) => <button key={q} type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ flex: 1, borderRadius: 10, background: open[i] ? (y ? "#dcefe4" : "#ffe3dc") : "#17402f", color: open[i] ? INK : "#fff", border: `5px solid ${open[i] ? (y ? "#1b7355" : "#c93a22") : "#17402f"}`, padding: "16px 34px", textAlign: "left", fontWeight: 700 }}><span style={{ display: "block", fontSize: 54, lineHeight: 1.3 }}>{q}</span>{open[i] && <span style={{ display: "block", fontSize: 44, lineHeight: 1.35, color: y ? "#1b7355" : "#c93a22" }}>{a}</span>}</button>)}</div>
  </div>;
}
