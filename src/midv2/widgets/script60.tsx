import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE, type ReactNode } from "react";
import { Btn, Memo, Page, Spot, T, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";

/* 4차시 반 소개 영상 대본. 3분(180초) 대본 열 장을 읽고, 색 띠를 붙이고, 1분(60초)으로 줄인다. 5, 6, 7, 8, 9장이 같은 상태를 함께 쓴다. */
export interface Cut { id: string; name: string; sec: number; text: string; line: string }
export const CHEER = "한 발 더! 끝까지!";
export const CUTS: Cut[] = [
  { id: "가", name: "인사", sec: 15, line: "인사와 소개", text: "안녕하십니까, 여러분. 드디어 기다리던 체육대회 날입니다. 지금부터 자랑스러운 우리 반을 소개하겠습니다. 모두 화면을 봐 주시기 바랍니다." },
  { id: "나", name: "체육대회 뜻", sec: 20, line: "체육대회는 뜻깊은 행사다", text: "체육대회는 단순히 이기고 지는 행사가 아닙니다. 함께 땀 흘리며 협동심을 기르는 뜻깊은 시간입니다. 우리는 운동을 하면서 서로를 이해하고, 한 뼘 더 자라게 됩니다." },
  { id: "다", name: "우리 반 자랑", sec: 25, line: "모두 사이좋고 운동을 잘한다", text: "우리 반은 누구보다 사이가 좋습니다. 모든 학생이 운동을 좋아하고, 달리기도 아주 빠릅니다. 쉬는 시간이면 웃음소리가 끊이지 않습니다. 어려운 일이 있으면 서로 먼저 나서서 돕습니다. 이런 반은 어디에서도 찾아보기 어렵습니다." },
  { id: "라", name: "연습하는 모습", sec: 20, line: "줄다리기 연습을 한다", text: "체육 시간, 우리는 다 같이 줄을 잡습니다. 하나, 둘, 당깁니다. 손바닥이 빨개져도 놓지 않습니다. 넘어진 친구가 있으면 손을 내밀어 일으킵니다. 그리고 다시 줄을 잡습니다." },
  { id: "마", name: "응원하는 모습", sec: 15, line: "북, 깃발, 구호로 응원한다", text: "우리 반은 응원도 잘합니다. 북을 칩니다. 깃발을 흔듭니다. 구호도 외칩니다. 우리의 목소리는 운동장 끝까지 울려 퍼집니다." },
  { id: "바", name: "체육대회의 역사", sec: 25, line: "아주 오래전부터 있었다", text: "사람들은 아주 오래전부터 함께 달리고 힘을 겨루었습니다. 체육대회는 그런 마음이 이어져 온 행사입니다. 시간이 흐르면서 종목도 늘어나고 응원하는 모습도 달라졌습니다. 이 긴 역사를 생각하면 오늘이 더욱 특별하게 느껴집니다." },
  { id: "사", name: "유명한 선수의 말", sec: 15, line: "누구인지 모르는 선수의 말", text: "어느 유명한 선수는 이렇게 말했다고 합니다. “오늘 흘린 땀이 내일의 나를 만든다.” 우리도 이 말을 가슴에 새기고 달리겠습니다." },
  { id: "아", name: "학교에 바라는 것", sec: 20, line: "그늘과 물을 달라고 한다", text: "끝으로 학교에 부탁드립니다. 응원하는 자리에 그늘을 만들어 주십시오. 시원한 물도 넉넉히 준비해 주십시오. 그러면 모두가 더 즐거운 체육대회를 보낼 수 있을 것입니다." },
  { id: "자", name: "각오", sec: 15, line: "이기든 지든 끝까지 뛴다", text: "이기든 지든 우리는 끝까지 뜁니다. 맨 뒤에서 달리는 친구의 이름도 함께 부릅니다. 이것이 우리 반의 모습입니다." },
  { id: "차", name: "끝인사", sec: 10, line: "끝인사", text: "지금까지 우리 반이었습니다. 많은 응원 부탁드립니다. 끝까지 봐 주셔서 감사합니다." },
];
export const QS = [
  { q: "내가 하려던 것을 알아들었나", c: "#c93a22", seat: "창가 앞" },
  { q: "가장 중요한 것이 살아 있나", c: "#1f66a8", seat: "창가 뒤" },
  { q: "시키지 않은 것이 들어왔나", c: "#74459f", seat: "복도 앞" },
  { q: "어디까지 되면 끝인가", c: "#1b7355", seat: "복도 뒤" },
];
const INK = "#1d2b24", LIM = 60, ALL = CUTS.reduce((a, c) => a + c.sec, 0);
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const say = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}분${s % 60 ? ` ${s % 60}초` : ""}` : `${s}초`);

/* ── 상태 ── */
type Tags = Record<string, number[]>;
const useTags = () => useBoard<Tags>("tags", {}, true);
/** 옮긴 차례. out 이면 덜어냄, 아니면 되돌림 */
type Log = { id: string; out: boolean }[];
const useCut = () => {
  const [log, setLog] = useBoard<Log>("cutlog", [], true);
  const [bak, setBak] = useBoard<Log | null>("cutbak", null, true);
  const out: Record<string, boolean> = {}, undone: Record<string, boolean> = {};
  for (const l of log) { out[l.id] = l.out; if (!l.out) undone[l.id] = true; }
  const kept = CUTS.filter((c) => !out[c.id]);
  return { log, out, undone, kept, total: kept.reduce((a, c) => a + c.sec, 0), bak,
    move: (id: string) => { setBak(null); setLog((p) => [...p, { id, out: !out[id] }]); },
    undo: () => { if (log.length) setLog(log.slice(0, -1)); else if (bak) { setLog(bak); setBak(null); } },
    reset: () => { setBak(log); setLog([]); } };
};

/* ── 전문 ── */
function Reader({ id, set }: { id: string; set: (id: string | null) => void }) {
  const i = CUTS.findIndex((c) => c.id === id), c = CUTS[i];
  return <div role="dialog" aria-label={`${c.id} 토막 전문`} style={{ position: "absolute", inset: 0, zIndex: 12, background: "#fffdf5", padding: "40px 90px 36px", display: "flex", flexDirection: "column" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 28, borderBottom: `5px solid ${INK}`, paddingBottom: 20 }}><b style={{ fontSize: 76, lineHeight: 1 }}>{c.id}</b><b style={{ fontSize: 56, flex: 1 }}>{c.name}</b><b style={{ fontSize: 60 }}>{c.sec}초</b></div>
    <p style={{ flex: 1, display: "flex", alignItems: "center", fontSize: c.text.length > 110 ? 58 : 66, fontWeight: 500, lineHeight: 1.62, wordBreak: "keep-all" }}><span>{c.text}</span></p>
    <div style={{ display: "flex", gap: 16 }}><Btn disabled={i === 0} onClick={() => set(CUTS[i - 1].id)}>앞 토막</Btn><Btn disabled={i === CUTS.length - 1} onClick={() => set(CUTS[i + 1].id)}>뒤 토막</Btn><Btn kind="fill" onClick={() => set(null)} style={{ marginLeft: "auto", minWidth: 260 }}>닫기</Btn></div>
  </div>;
}
const useRead = () => useBoard<string | null>("read", null);
const Glass = () => <svg width={40} height={40} viewBox="0 0 40 40" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" aria-hidden><circle cx={17} cy={17} r={11} /><path d="M26 26l9 9" /></svg>;
const Lens = ({ id, on, w = 72 }: { id: string; on: () => void; w?: number }) => <button type="button" aria-label={`${id} 토막 전문 보기`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); on(); }} onKeyDown={(e) => e.stopPropagation()} style={{ width: w, minHeight: 72, flex: "none", display: "grid", placeItems: "center", borderRadius: 8, background: "#e7efe9", border: "2px solid #8fa398" }}><Glass /></button>;
const Dots = ({ t }: { t: number[] }) => <span style={{ display: "flex", gap: 3 }}>{[...t].sort().map((k) => <b key={k} style={{ width: 30, height: 36, borderRadius: 5, background: QS[k - 1].c, color: "#fff", fontSize: 28, lineHeight: 1, display: "grid", placeItems: "center" }}>{k}</b>)}</span>;

/* ── 5장 읽기 ── */
export function ReadCuts() {
  const [read, setRead] = useRead();
  return <>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gridAutoRows: "1fr", gap: 18 }}>{CUTS.map((c) => <button key={c.id} type="button" onClick={() => setRead(c.id)} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "20px 24px", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <b style={{ fontSize: 72, lineHeight: 1, color: "var(--unit)" }}>{c.id}</b>
      <b style={{ fontSize: 38, lineHeight: 1.25 }}>{c.name}</b>
      <span style={{ display: "flex", alignItems: "center", gap: 14 }}><i style={{ height: 26, width: c.sec * 7, background: "#9db3a7" }} /><b style={{ fontSize: 40, whiteSpace: "nowrap" }}>{c.sec}초</b></span></button>)}</div>
    <div style={{ display: "flex", gap: 30, alignItems: "center" }}><T size={48} b>부탁한 것은 1분, 온 것은 3분</T><T size={34}>카드를 누르면 글이 크게 뜬다.</T></div>
    {read && <Reader id={read} set={setRead} />}
  </>;
}

/* ── 6장 네 구역 ── */
export function Zones() {
  const [z, setZ] = useBoard<number | null>("zone", null);
  if (z !== null) { const x = QS[z]; return <button type="button" onClick={() => setZ(null)} style={{ flex: 1, background: x.c, color: "#fff", borderRadius: 12, padding: 60, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 30 }}><b style={{ fontSize: 190, lineHeight: 1 }}>{z + 1}</b><b style={{ fontSize: 108, lineHeight: 1.3 }}>{x.q}</b><span style={{ fontSize: 44 }}>{x.seat} 구역. 누르면 네 칸으로 돌아간다.</span></button>; }
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "1fr", gap: 24 }}>{[0, 2, 1, 3].map((i) => <button key={i} type="button" onClick={() => setZ(i)} style={{ background: QS[i].c, color: "#fff", borderRadius: 12, padding: "30px 40px", display: "flex", alignItems: "center", gap: 36, textAlign: "left" }}><b style={{ fontSize: 150, lineHeight: 1 }}>{i + 1}</b><span><b style={{ display: "block", fontSize: 56, lineHeight: 1.35 }}>{QS[i].q}</b><span style={{ fontSize: 36 }}>{QS[i].seat}</span></span></button>)}</div>;
}

/* ── 6장 둘째 단계. 증거 찾기 ── */
export function Judge() {
  const [read, setRead] = useRead();
  const [st] = useBoard<{ end: number | null; left: number; rung: boolean }>("timer:judge", { end: null, left: 240, rung: false }, true);
  const [, tick] = useState(0);
  useEffect(() => { if (!st.end) return; const t = setInterval(() => tick((x) => x + 1), 300); return () => clearInterval(t); }, [st.end]);
  const left = st.end ? Math.ceil((st.end - Date.now()) / 1000) : st.left, hot = left <= 60;
  return <>
    {hot && <i aria-hidden style={{ position: "absolute", inset: 0, border: "18px solid #c93a22", pointerEvents: "none", zIndex: 11 }} />}
    <div style={{ flex: 1, display: "flex", gap: 28, minHeight: 0 }}>
      <div style={{ flex: "0 0 620px", display: "flex", flexDirection: "column", gap: 18 }}>
        <Timer id="judge" sec={240} size={190} cues={[{ left: 60, text: "1분 남았다. 나올 사람을 정한다." }]} />
        {QS.map((q, i) => <p key={q.q} style={{ fontSize: 34, fontWeight: 700, display: "flex", gap: 12, alignItems: "center", whiteSpace: "nowrap" }}><b style={{ width: 52, height: 52, flex: "none", borderRadius: 8, background: q.c, color: "#fff", display: "grid", placeItems: "center" }}>{i + 1}</b>{q.q}<span style={{ marginLeft: "auto", fontSize: 30, color: q.c }}>{q.seat}</span></p>)}
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(2,1fr)", gridAutoRows: "1fr", gap: 12 }}>{CUTS.map((c) => <button key={c.id} type="button" onClick={() => setRead(c.id)} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "4px 12px 4px 20px", textAlign: "left", display: "flex", alignItems: "center", gap: 20 }}><b style={{ fontSize: 54, color: "var(--unit)" }}>{c.id}</b><span style={{ lineHeight: 1.25 }}><b style={{ fontSize: 38, display: "block" }}>{c.name}</b><span style={{ fontSize: 30 }}>{c.line === c.name ? `${c.sec}초` : c.line}</span></span></button>)}</div>
    </div>
    {read && <Reader id={read} set={setRead} />}
  </>;
}

/* ── 7장 색 띠 붙이기 ── */
export function TagCuts() {
  const [tags, setTags] = useTags();
  const [pen, setPen] = useBoard<number | null>("pen", null);
  const [read, setRead] = useRead();
  const [last, setLast] = useBoard<string>("taglast", "");
  const tap = (c: Cut) => {
    if (pen === null) return setRead(c.id);
    const t = tags[c.id] ?? [], had = t.includes(pen);
    setTags((p) => ({ ...p, [c.id]: had ? t.filter((x) => x !== pen) : [...t, pen] }));
    setLast(had ? `‘${c.id}’에서 ${pen}번 띠를 뗐다` : `‘${c.id}’에 ${pen}번 띠를 붙였다`);
  };
  return <>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>{QS.map((q, i) => { const on = pen === i + 1, got = CUTS.filter((c) => tags[c.id]?.includes(i + 1)).map((c) => c.id); return <button key={q.q} type="button" aria-pressed={on} onClick={() => setPen(on ? null : i + 1)} style={{ minHeight: 148, borderRadius: 10, background: q.c, color: "#fff", border: `9px solid ${on ? "#ffe27a" : q.c}`, outline: on ? `4px solid ${INK}` : undefined, padding: "8px 14px", textAlign: "left", display: "flex", gap: 14, alignItems: "center" }}><b style={{ fontSize: 74, lineHeight: 1 }}>{i + 1}</b><span style={{ minWidth: 0 }}><b style={{ display: "block", fontSize: 32, lineHeight: 1.25, textWrap: "balance" }}>{q.q}</b><span style={{ fontSize: 30 }}>{got.length ? `증거 ${got.join(" ")}` : "아직 없음"}</span></span></button>; })}</div>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gridAutoRows: "1fr", gap: 14 }}>{CUTS.map((c) => { const t = [...(tags[c.id] ?? [])].sort(); return <div key={c.id} role="button" tabIndex={0} aria-label={`${c.id} ${c.name}`} onClick={() => tap(c)} onKeyDown={(e) => { if (e.key === "Enter") tap(c); }} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column", cursor: "pointer" }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "4px 8px 4px 14px" }}><b style={{ fontSize: 54 }}>{c.id}</b><b style={{ flex: 1, fontSize: 34, lineHeight: 1.25, letterSpacing: "-.04em", wordBreak: "keep-all" }}>{c.name}</b><Lens id={c.id} on={() => setRead(c.id)} /></div>
      <div style={{ height: 46, display: "flex", background: "#e3ebe6" }}>{t.map((k) => <b key={k} style={{ flex: 1, background: QS[k - 1].c, color: "#fff", fontSize: 32, lineHeight: "46px", textAlign: "center" }}>{k}</b>)}</div>
    </div>; })}</div>
    <div style={{ display: "flex", gap: 26, alignItems: "center" }}><p role="status" style={{ flex: 1, fontSize: 36, fontWeight: 700 }}>{pen === null ? "색을 누르고 토막을 누른다." : last || `${pen}번 색을 들었다. 토막을 누른다.`}</p><span style={{ fontSize: 32, fontWeight: 700, whiteSpace: "nowrap" }}>4번, 반이 정한 끝</span><Memo id="end" shared h={84} size={36} style={{ width: 640 }} /></div>
    {read && <Reader id={read} set={setRead} />}
  </>;
}

/* ── 8장 덜어내기 ── */
function Bar({ kept, total, w = 1760 }: { kept: Cut[]; total: number; w?: number }) {
  const k = w / ALL; let x = 0;
  const seg = (key: string, l: number, s: number, over: boolean, t: string) => <span key={key} style={{ position: "absolute", left: l * k, width: s * k, top: 0, bottom: 0, background: over ? "#fff" : "#1b7355", color: over ? "#c93a22" : "#fff", border: over ? "4px solid #c93a22" : `2px solid ${INK}`, display: "grid", placeItems: "center", fontSize: 38, fontWeight: 700 }}>{s >= 8 ? t : ""}</span>;
  return <div style={{ position: "relative", height: 118, width: w }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 34, height: 84, background: "#d3ded7" }}>
      {kept.flatMap((c) => { const a = x, b = x + c.sec; x = b; return a < LIM && b > LIM ? [seg(c.id + "1", a, LIM - a, false, LIM - a >= b - LIM ? c.id : ""), seg(c.id + "2", LIM, b - LIM, true, LIM - a >= b - LIM ? "" : c.id)] : [seg(c.id, a, c.sec, a >= LIM, c.id)]; })}
    </div>
    <i aria-hidden style={{ position: "absolute", left: LIM * k - 5, top: 0, bottom: -10, width: 10, background: INK }} /><b style={{ position: "absolute", left: LIM * k + 14, top: -8, fontSize: 32 }}>1분 금</b>
    {total > LIM && <b style={{ position: "absolute", left: Math.max(LIM * k + 160, 0), top: -8, fontSize: 32, color: "#c93a22" }}>넘친 {say(total - LIM)}</b>}
  </div>;
}
export function CutScript() {
  const c = useCut();
  const [tags] = useTags();
  const [read, setRead] = useRead();
  const drag = useRef<{ id: string; x: number; y: number; go: boolean; el: HTMLElement; k: number } | null>(null);
  const last = c.log[c.log.length - 1], lc = last && CUTS.find((x) => x.id === last.id);
  const down = (e: RPE<HTMLElement>, id: string) => { const el = e.currentTarget, r = el.getBoundingClientRect(); drag.current = { id, x: e.clientX, y: e.clientY, go: false, el, k: r.width / el.offsetWidth || 1 }; el.setPointerCapture(e.pointerId); };
  const over = (e: RPE<HTMLElement>) => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.go && Math.hypot(dx, dy) < 14) return; d.go = true; d.el.style.transform = `translate(${dx / d.k}px,${dy / d.k}px)`; d.el.style.zIndex = "9"; };
  const drop = () => { const d = drag.current; drag.current = null; if (d) { d.el.style.transform = ""; d.el.style.zIndex = ""; } return d; };
  const up = (e: RPE<HTMLElement>) => { const d = drop(); if (!d) return; if (!d.go) return c.move(d.id); const s = document.elementsFromPoint(e.clientX, e.clientY).map((x) => (x as HTMLElement).dataset?.side).find(Boolean); if (s && (s === "out") !== !!c.out[d.id]) c.move(d.id); };
  const card = (x: Cut, h: number) => <div key={x.id} role="button" tabIndex={0} aria-label={`${x.id} ${x.name} ${x.sec}초, ${c.out[x.id] ? "다시 넣기" : "덜어내기"}`} onPointerDown={(e) => down(e, x.id)} onPointerMove={over} onPointerUp={up} onPointerCancel={drop} onKeyDown={(e) => { if (e.key === "Enter") c.move(x.id); }}
    style={{ position: "relative", height: h, background: last?.id === x.id ? "#ffe27a" : "#fff", border: `3px ${c.out[x.id] ? "dashed" : "solid"} ${INK}`, borderRadius: 8, padding: "0 8px 0 12px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", touchAction: "none" }}>
    <b style={{ fontSize: 46, flex: "none" }}>{x.id}</b>
    <div style={{ flex: 1, minWidth: 0 }}><b style={{ display: "block", fontSize: 32, lineHeight: 1.15, textWrap: "balance" }}>{x.name}</b><span style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 30, lineHeight: 1.2, whiteSpace: "nowrap" }}>{x.sec}초<Dots t={tags[x.id] ?? []} />{c.undone[x.id] && <svg width={36} height={34} viewBox="0 0 36 34" fill="none" stroke="#c93a22" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="되돌린 적 있음"><path d="M12 4L4 12l8 8M5 12h17a9 9 0 0 1 0 18h-8" /></svg>}</span></div>
    <Lens id={x.id} w={56} on={() => setRead(x.id)} />
  </div>;
  const outs = CUTS.filter((x) => c.out[x.id]), flip = outs.length > 8, H = 130; // 많이 덜어내면 오른쪽 칸이 넓어진다
  const grid = (n: number): CSSProperties => ({ display: "grid", gridTemplateColumns: `repeat(${n},minmax(0,1fr))`, gap: 8 });
  const box: CSSProperties = { borderRadius: 10, padding: "6px 12px 8px", display: "flex", flexDirection: "column", gap: 6, minHeight: 0 };
  const ok = c.total <= LIM && c.kept.length > 0;
  const title = <>
      <span style={{ display: "block", fontSize: 54, lineHeight: 1.15 }}>3분을 1분으로</span>
      <span role="status" style={{ display: "block", fontSize: 34, lineHeight: 1.35, letterSpacing: 0, marginTop: 6 }}>{ok && <span style={{ background: "#ffe27a", padding: "2px 16px", marginRight: 18 }}>{c.total === LIM ? "딱 1분이다" : "1분 안에 들어왔다"}</span>}{lc ? `‘${lc.id}’ ${last.out ? `덜어냈다. ${lc.sec}초 줄었다.` : `되돌렸다. ${lc.sec}초 늘었다.`}` : "토막을 누르면 오른쪽으로 옮겨 간다. 끌어도 된다."}</span>
    </>;
  const tools = <>
      <output style={{ fontSize: 124, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums", minWidth: 270, textAlign: "right" }}>{clock(c.total)}</output>
      <Btn disabled={!c.log.length && !c.bak} onClick={c.undo}>한 번 되돌리기</Btn><Btn disabled={!c.log.length} onClick={c.reset}>처음부터</Btn>
    </>;
  return <Page title={title} fixed={tools}>
    <Bar kept={c.kept} total={c.total} />
    <div style={{ flex: 1, display: "grid", marginTop: -8, gridTemplateColumns: flip ? "1fr 1080px" : "1000px 1fr", gap: 20, minHeight: 0 }}>
      <section data-side="in" style={{ ...box, background: "#dcefe4", border: `4px solid ${ok ? "#1b7355" : "#a5c9b4"}` }}><h3 style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.2 }}>남길 토막 {c.kept.length}장</h3><div style={grid(flip ? 2 : 3)}>{c.kept.map((x) => card(x, H))}</div></section>
      <section data-side="out" style={{ ...box, background: "#dfe3e1", border: "4px dashed #7d9287" }}><h3 style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.2 }}>덜어낸 토막 {outs.length}장</h3><div style={grid(flip ? 3 : 2)}>{outs.map((x) => card(x, H))}</div></section>
    </div>
    {read && <Reader id={read} set={setRead} />}
  </Page>;
}

/* ── 9장 이제 됐을까 ── */
const miss = (id: string, t: string, why: ReactNode) => ({ id, t, hit: false, why });
/** 아직 시간을 넘기면 "됐다"고 하지 않는다 */
export function LeftTitle() { return <>{useCut().total > LIM ? "시간만 맞추면 끝?" : "1분이 됐다. 그럼 끝?"}</>; }
export function Left() {
  const c = useCut();
  const has = c.kept.some((x) => x.id === "마");
  return <>
    <p style={{ fontSize: 38, fontWeight: 700 }}>지금 대본 {say(c.total)}. 남은 토막 {c.kept.map((x) => x.id).join(" ") || "없음"}.{c.total > LIM && " 아직 1분을 넘는다."}</p>
    <div style={{ background: "#ffe27a", borderRadius: 8, padding: "22px 40px", fontSize: 58, fontWeight: 700 }}>보는 사람이 우리 반 구호를 따라 할 수 있을까?</div>
    {has ? <Spot id="do" size={58} lines={[[miss("a", "우리 반은 응원도 잘합니다.", "자랑이다. 따라 할 말은 아니다.")], [miss("b", "북을 칩니다.", "보는 사람은 북이 없다."), miss("c", "깃발을 흔듭니다.", "보는 사람은 깃발이 없다."), { id: "cheer", t: "구호도 외칩니다.", hit: true, why: "무슨 구호인가? 따라 해 달라는 말도 없다." }], [miss("d", "우리의 목소리는 운동장 끝까지 울려 퍼집니다.", "꾸미는 말이다. 구호는 나오지 않는다.")]]} />
      : <div style={{ flex: 1, display: "grid", placeItems: "center", background: "#fff", border: "6px dashed #c93a22", borderRadius: 8, fontSize: 76, fontWeight: 700 }}>응원 이야기가 아예 없다</div>}
  </>;
}
