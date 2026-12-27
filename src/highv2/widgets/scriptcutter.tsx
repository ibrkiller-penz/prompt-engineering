import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE, type ReactNode } from "react";
import { Btn, Memo, Page, Spot, T, Timer } from "../kit";
import { useBoard } from "../store";

/* 4차시 원고 토막. 7분 원고 열두 장을 읽고, 색 띠를 붙이고, 덜어낸다. 5, 7, 8, 9, 10장이 같은 상태를 함께 쓴다. */
export interface Cut { id: string; name: string; sec: number; text: string; line: string }
export const CUTS: Cut[] = [
  { id: "가", name: "인사", sec: 20, line: "인사와 주제 소개", text: "안녕하십니까, 학생 여러분. 오늘도 활기찬 아침입니다. 저는 학생회 ○○○입니다. 오늘은 우리 모두에게 매우 중요한 주제인 청소년의 잠에 대해 이야기해 보려고 합니다. 잠시 귀를 기울여 주시기 바랍니다." },
  { id: "나", name: "잠의 중요성", sec: 40, line: "잠은 중요하다. 통계 2개", text: "잠은 우리 삶에서 매우 중요한 역할을 합니다. 잠을 충분히 자야 몸이 쉬고, 배운 내용도 정리됩니다. 한 조사에 따르면 청소년에게 필요한 잠은 하루 [통계 1]시간이라고 합니다. 또 다른 조사에서는 잠을 충분히 잔 학생의 [통계 2]%가 아침에 기분이 좋다고 답했습니다. 이처럼 잠은 건강과 학업, 그리고 행복한 학교생활의 바탕이라고 할 수 있습니다." },
  { id: "다", name: "잠이 모자란 실태", sec: 45, line: "잠 부족은 사회 문제다. 통계 3개", text: "그러나 오늘날 많은 청소년이 잠이 모자란 채 살아갑니다. 우리나라 고등학생의 평균 수면 시간은 [통계 3]시간이며, 잠이 모자라다고 느끼는 학생은 [통계 4]%에 이릅니다. 수업 시간에 졸았던 적이 있다는 학생도 [통계 5]%나 됩니다. 이것은 어느 한 사람의 문제가 아닙니다. 학업 부담과 늦은 귀가, 생활 습관이 함께 얽힌 사회 문제입니다. 이제 우리 사회가 함께 관심을 가지고 해결해야 할 때입니다." },
  { id: "라", name: "어젯밤 떠올리기", sec: 40, line: "누워서 휴대폰을 보다 한 시간이 지난 밤", text: "어젯밤을 한번 떠올려 보세요. 불을 끄고 누웠습니다. 잠깐만 보려고 휴대폰을 켰습니다. 영상 하나가 끝나니 다음 영상이 나옵니다. 친구에게 온 메시지에 답도 합니다. 이제 진짜 자야지, 하고 시계를 보니 한 시간이 지나 있습니다. 아침에는 알람을 세 번이나 끄고 겨우 일어납니다. 혹시 여러분의 이야기인가요? 고개를 끄덕인 분이 있다면, 지금부터가 여러분을 위한 이야기입니다." },
  { id: "마", name: "휴대폰과 잠", sec: 40, line: "누워서 보면 늦게 자기 쉽다. 통계 1개", text: "누워서 휴대폰을 보면 잠드는 시간이 늦어지기 쉽습니다. 재미있는 영상은 끝나는 곳이 없습니다. 하나를 보면 다음 것이 궁금해지고, 메시지가 오면 답을 기다리게 됩니다. 한 조사에서는 자기 전에 휴대폰을 쓴다는 학생이 [통계 6]%였습니다. 우리가 의지가 약해서만은 아닙니다. 손 닿는 곳에 휴대폰이 있으면 누구나 한 번 더 보게 됩니다. 그러니 손에서 조금 멀리 두는 것부터 생각해 볼 수 있습니다." },
  { id: "바", name: "해외 사례", sec: 45, line: "다른 나라의 등교 시간과 잠 수업. 통계 2개", text: "다른 나라의 사례도 살펴보겠습니다. 어떤 나라에서는 고등학교의 등교 시간을 늦추었고, 그 결과 학생들의 수면 시간이 [통계 7]분 늘었다고 합니다. 또 다른 나라에서는 학교에서 잠에 관한 수업을 하고 있으며, 참여한 학생의 [통계 8]%가 도움이 되었다고 답했습니다. 이러한 사례는 우리에게 많은 것을 알려 줍니다. 우리도 세계의 흐름에 발맞추어 청소년의 잠 문제를 새롭게 바라볼 필요가 있습니다." },
  { id: "사", name: "잠과 뇌", sec: 35, line: "잠자는 동안 뇌가 하는 일. 통계 1개", text: "잠을 자는 동안 우리 뇌는 쉬지 않고 일합니다. 낮에 배운 것을 정리하고, 다음 날 쓸 힘을 준비합니다. 한 연구에서는 잠이 모자란 사람의 집중력이 [통계 9]% 낮아졌다고 합니다. 시험 전날 밤을 새우는 것이 꼭 좋은 방법은 아닐 수 있습니다. 잠도 공부의 한 부분이라고 생각해 봅시다." },
  { id: "아", name: "정책 제안 1~3", sec: 50, line: "등교 시간, 학원 시간, 휴게실", text: "이에 저는 다음과 같은 정책을 제안합니다. 첫째, 고등학교의 등교 시간을 늦추어야 합니다. 학생이 충분히 잘 수 있는 시간을 제도로 보장해야 합니다. 둘째, 밤늦게까지 하는 학원 수업을 줄여야 합니다. 늦은 귀가는 늦은 잠으로 이어집니다. 셋째, 모든 학교에 낮잠을 잘 수 있는 휴게실을 만들어야 합니다. 점심시간에 잠깐이라도 쉴 수 있다면 오후 수업이 달라질 것입니다. 이 세 가지는 학교와 교육청, 그리고 정부가 함께 나서야 이룰 수 있는 일입니다." },
  { id: "자", name: "정책 제안 4~5", sec: 35, line: "잠 교육과 해마다 조사. 통계 1개", text: "넷째, 잠에 관한 교육을 정규 수업에 넣어야 합니다. 다섯째, 해마다 청소년의 수면 실태를 조사하고 그 결과를 공개해야 합니다. 한 조사에서 이런 정책에 찬성한 사람은 [통계 10]%였습니다. 정책은 하루아침에 바뀌지 않지만, 우리가 목소리를 낼 때 변화가 시작될 수 있습니다." },
  { id: "차", name: "실천 당부", sec: 30, line: "할 일 다섯 가지. 휴대폰은 셋째", text: "우리가 스스로 할 수 있는 일도 많습니다. 첫째, 날마다 같은 시간에 잠자리에 듭시다. 둘째, 오후에는 카페인을 피합시다. 셋째, 휴대폰 사용도 줄입시다. 넷째, 낮에 가볍게 운동합시다. 다섯째, 방을 어둡고 조용하게 만듭시다. 작은 습관이 모여 건강한 잠을 만듭니다." },
  { id: "카", name: "걱정에 답하기", sec: 25, line: "알람은 어떡하지? 책상 위에 두기", text: "“휴대폰이 없으면 알람은 어떡하지?” 이런 걱정이 들 수 있습니다. 알람을 켠 뒤 책상 위에 올려 두면 됩니다. 소리가 나면 일어나서 꺼야 하니 잠을 깨는 데도 도움이 됩니다. 급한 연락은 가족에게 미리 말해 두면 됩니다." },
  { id: "타", name: "끝인사", sec: 15, line: "끝인사", text: "지금까지 청소년의 잠에 대해 말씀드렸습니다. 앞으로도 많은 관심 부탁드립니다. 오늘도 건강하고 행복한 하루 보내시기 바랍니다. 감사합니다." },
];
export const QS = [
  { q: "내 문제를 제대로 알아들었나", c: "#c93a22", seat: "창가 앞" },
  { q: "가장 중요한 기준을 지켰나", c: "#1f66a8", seat: "창가 뒤" },
  { q: "시키지 않은 것이 들어왔나", c: "#74459f", seat: "복도 앞" },
  { q: "무엇이 되면 끝인가", c: "#1b7355", seat: "복도 뒤" },
];
const INK = "#1d2b24", LIM = 180, ALL = CUTS.reduce((a, c) => a + c.sec, 0);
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
const Full = ({ text }: { text: string }) => <>{text.split(/(\[통계 \d+\])/).map((p, i) => /^\[통계/.test(p) ? <span key={i} style={{ background: INK, color: "#fff", borderRadius: 6, padding: "2px 14px", fontSize: ".78em", fontWeight: 700, whiteSpace: "nowrap" }}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>)}</>;
function Reader({ id, set }: { id: string; set: (id: string | null) => void }) {
  const i = CUTS.findIndex((c) => c.id === id), c = CUTS[i];
  return <div role="dialog" aria-label={`${c.id} 토막 전문`} style={{ position: "absolute", inset: 0, zIndex: 12, background: "#fffdf5", padding: "40px 90px 36px", display: "flex", flexDirection: "column" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 28, borderBottom: `5px solid ${INK}`, paddingBottom: 20 }}><b style={{ fontSize: 76, lineHeight: 1 }}>{c.id}</b><b style={{ fontSize: 56, flex: 1 }}>{c.name}</b><b style={{ fontSize: 60 }}>{c.sec}초</b></div>
    <p style={{ flex: 1, display: "flex", alignItems: "center", fontSize: c.text.length > 190 ? 48 : 54, fontWeight: 500, lineHeight: 1.62, wordBreak: "keep-all" }}><span><Full text={c.text} /></span></p>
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
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridAutoRows: "1fr", gap: 16 }}>{CUTS.map((c) => <button key={c.id} type="button" onClick={() => setRead(c.id)} style={{ background: "#fff", border: `3px solid #5d7568`, borderRadius: 8, padding: "16px 22px", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <span style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 36, fontWeight: 700, lineHeight: 1.25 }}><b style={{ fontSize: 50, color: "var(--unit)" }}>{c.id}</b>{c.name}</span>
      <span style={{ display: "flex", alignItems: "center", gap: 14 }}><i style={{ height: 22, width: c.sec * 5, background: "#9db3a7" }} /><b style={{ fontSize: 38 }}>{c.sec}초</b></span></button>)}</div>
    <div style={{ display: "flex", gap: 26, alignItems: "center" }}><T size={48} b>통계 10개, 정책 제안 5개</T><T size={34}>카드를 누르면 전문이 크게 뜬다.</T></div>
    {read && <Reader id={read} set={setRead} />}
  </>;
}

/* ── 6장 네 구역 ── */
export function Zones() {
  const [z, setZ] = useBoard<number | null>("zone", null);
  if (z !== null) { const x = QS[z]; return <button type="button" onClick={() => setZ(null)} style={{ flex: 1, background: x.c, color: "#fff", borderRadius: 12, padding: 60, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 30 }}><b style={{ fontSize: 190, lineHeight: 1 }}>{z + 1}</b><b style={{ fontSize: 108, lineHeight: 1.3 }}>{x.q}</b><span style={{ fontSize: 44 }}>{x.seat} 구역. 누르면 네 칸으로 돌아간다.</span></button>; }
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "1fr", gap: 24 }}>{[0, 2, 1, 3].map((i) => <button key={i} type="button" onClick={() => setZ(i)} style={{ background: QS[i].c, color: "#fff", borderRadius: 12, padding: "30px 40px", display: "flex", alignItems: "center", gap: 36, textAlign: "left" }}><b style={{ fontSize: 150, lineHeight: 1 }}>{i + 1}</b><span><b style={{ display: "block", fontSize: 56, lineHeight: 1.35 }}>{QS[i].q}</b><span style={{ fontSize: 36 }}>{QS[i].seat}</span></span></button>)}</div>;
}

/* ── 7장 구역 심사 ── */
export function Judge() {
  const [read, setRead] = useRead();
  const [st] = useBoard<{ end: number | null; left: number; rung: boolean }>("timer:judge", { end: null, left: 300, rung: false }, true);
  const [, tick] = useState(0);
  useEffect(() => { if (!st.end) return; const t = setInterval(() => tick((x) => x + 1), 300); return () => clearInterval(t); }, [st.end]);
  const left = st.end ? Math.ceil((st.end - Date.now()) / 1000) : st.left, hot = left <= 60;
  return <>
    {hot && <i aria-hidden style={{ position: "absolute", inset: 0, border: "18px solid #c93a22", pointerEvents: "none", zIndex: 11 }} />}
    <div style={{ flex: 1, display: "flex", gap: 28, minHeight: 0 }}>
      <div style={{ flex: "0 0 620px", display: "flex", flexDirection: "column", gap: 18 }}>
        <Timer id="judge" sec={300} size={190} cues={[{ left: 60, text: "1분 남았다. 나올 사람을 정한다." }]} />
        {QS.map((q, i) => <p key={q.q} style={{ fontSize: 34, fontWeight: 700, display: "flex", gap: 16, alignItems: "center" }}><b style={{ width: 52, height: 52, flex: "none", borderRadius: 8, background: q.c, color: "#fff", display: "grid", placeItems: "center" }}>{i + 1}</b>{q.q}<span style={{ marginLeft: "auto", fontSize: 30, whiteSpace: "nowrap", color: "#41574b" }}>{q.seat}</span></p>)}
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(2,1fr)", gridAutoRows: "1fr", gap: 12 }}>{CUTS.map((c) => <button key={c.id} type="button" onClick={() => setRead(c.id)} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "4px 8px 4px 12px", textAlign: "left", display: "flex", alignItems: "center", gap: 12 }}><b style={{ fontSize: 44, color: "var(--unit)" }}>{c.id}</b><span style={{ lineHeight: 1.16 }}><b style={{ fontSize: 34, display: "block" }}>{c.name}</b><span style={{ fontSize: 28, letterSpacing: "-.04em" }}>{c.line === c.name ? `${c.sec}초` : c.line.split(/(?<=[.?]) /).map((s) => <span key={s} style={{ display: "inline-block", marginRight: 8 }}>{s}</span>)}</span></span></button>)}</div>
    </div>
    {read && <Reader id={read} set={setRead} />}
  </>;
}

/* ── 8장 색 띠 붙이기 ── */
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
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>{QS.map((q, i) => { const on = pen === i + 1, got = CUTS.filter((c) => tags[c.id]?.includes(i + 1)).map((c) => c.id); return <button key={q.q} type="button" aria-pressed={on} onClick={() => setPen(on ? null : i + 1)} style={{ minHeight: 148, borderRadius: 10, background: q.c, color: "#fff", border: `9px solid ${on ? "#ffe27a" : q.c}`, outline: on ? `4px solid ${INK}` : undefined, padding: "8px 14px", textAlign: "left", display: "flex", gap: 14, alignItems: "center" }}><b style={{ fontSize: 74, lineHeight: 1 }}>{i + 1}</b><span style={{ minWidth: 0 }}><b style={{ display: "block", fontSize: 32, lineHeight: 1.25 }}>{q.q}</b><span style={{ fontSize: 30 }}>{got.length ? `증거 ${got.join(" ")}` : "아직 없음"}</span></span></button>; })}</div>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridAutoRows: "1fr", gap: 12 }}>{CUTS.map((c) => { const t = [...(tags[c.id] ?? [])].sort(); return <div key={c.id} role="button" tabIndex={0} aria-label={`${c.id} ${c.name}`} onClick={() => tap(c)} onKeyDown={(e) => { if (e.key === "Enter") tap(c); }} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column", cursor: "pointer" }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14, padding: "4px 10px 4px 18px" }}><b style={{ fontSize: 48 }}>{c.id}</b><b style={{ flex: 1, fontSize: 33, lineHeight: 1.2 }}>{c.name}</b><Lens id={c.id} on={() => setRead(c.id)} /></div>
      <div style={{ height: 46, display: "flex", background: "#e3ebe6" }}>{t.map((k) => <b key={k} style={{ flex: 1, background: QS[k - 1].c, color: "#fff", fontSize: 32, lineHeight: "46px", textAlign: "center" }}>{k}</b>)}</div>
    </div>; })}</div>
    <div style={{ display: "flex", gap: 26, alignItems: "center" }}><p role="status" style={{ flex: 1, fontSize: 36, fontWeight: 700 }}>{pen === null ? "색을 누르고 토막을 누른다." : last || `${pen}번 색을 들었다. 토막을 누른다.`}</p><span style={{ fontSize: 32, fontWeight: 700, whiteSpace: "nowrap" }}>4번, 반이 정한 끝</span><Memo id="end" shared h={84} size={36} style={{ width: 640 }} /></div>
    {read && <Reader id={read} set={setRead} />}
  </>;
}

/* ── 9장 덜어내기 ── */
function Bar({ kept, total, w = 1760 }: { kept: Cut[]; total: number; w?: number }) {
  const k = w / ALL; let x = 0;
  const seg = (key: string, l: number, s: number, over: boolean, t: string) => <span key={key} style={{ position: "absolute", left: l * k, width: s * k, top: 0, bottom: 0, background: over ? "#fff" : "#1b7355", color: over ? "#c93a22" : "#fff", border: over ? "4px solid #c93a22" : `2px solid ${INK}`, display: "grid", placeItems: "center", fontSize: 38, fontWeight: 700 }}>{s >= 14 ? t : ""}</span>;
  return <div style={{ position: "relative", height: 118, width: w }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 34, height: 84, background: "#d3ded7" }}>
      {kept.flatMap((c) => { const a = x, b = x + c.sec; x = b; return a < LIM && b > LIM ? [seg(c.id + "1", a, LIM - a, false, LIM - a >= b - LIM ? c.id : ""), seg(c.id + "2", LIM, b - LIM, true, LIM - a >= b - LIM ? "" : c.id)] : [seg(c.id, a, c.sec, a >= LIM, c.id)]; })}
    </div>
    <i aria-hidden style={{ position: "absolute", left: LIM * k - 5, top: 0, bottom: -10, width: 10, background: INK }} /><b style={{ position: "absolute", left: LIM * k + 14, top: -8, fontSize: 32 }}>3분 금</b>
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
    <div style={{ flex: 1, minWidth: 0 }}><b style={{ display: "block", fontSize: 30, lineHeight: 1.15 }}>{x.name}</b><span style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 30, lineHeight: 1.2, whiteSpace: "nowrap" }}>{x.sec}초<Dots t={tags[x.id] ?? []} />{c.undone[x.id] && <svg width={36} height={34} viewBox="0 0 36 34" fill="none" stroke="#c93a22" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="되돌린 적 있음"><path d="M12 4L4 12l8 8M5 12h17a9 9 0 0 1 0 18h-8" /></svg>}</span></div>
    <Lens id={x.id} w={56} on={() => setRead(x.id)} />
  </div>;
  const outs = CUTS.filter((x) => c.out[x.id]), flip = outs.length > 8, H = 130; // 많이 덜어내면 오른쪽 칸이 넓어진다
  const grid = (n: number): CSSProperties => ({ display: "grid", gridTemplateColumns: `repeat(${n},minmax(0,1fr))`, gap: 8 });
  const box: CSSProperties = { borderRadius: 10, padding: "6px 12px 8px", display: "flex", flexDirection: "column", gap: 6, minHeight: 0 };
  const ok = c.total <= LIM && c.kept.length > 0;
  const title = <>
      <span style={{ display: "block", fontSize: 54, lineHeight: 1.15 }}>7:00을 3:00으로</span>
      <span role="status" style={{ display: "block", fontSize: 34, lineHeight: 1.35, letterSpacing: 0, marginTop: 6 }}>{ok && <span style={{ background: "#ffe27a", padding: "2px 16px", marginRight: 18 }}>3분 안에 들어왔다</span>}{lc ? `‘${lc.id}’ ${last.out ? `덜어냈다. ${lc.sec}초 줄었다.` : `되돌렸다. ${lc.sec}초 늘었다.`}` : "토막을 누르면 오른쪽으로 옮겨 간다. 끌어도 된다."}</span>
    </>;
  const tools = <>
      <output style={{ fontSize: 124, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums", minWidth: 270, textAlign: "right" }}>{clock(c.total)}</output>
      <Btn disabled={!c.log.length && !c.bak} onClick={c.undo}>한 번 되돌리기</Btn><Btn disabled={!c.log.length} onClick={c.reset}>처음부터</Btn>
    </>;
  return <Page title={title} fixed={tools}>
    <Bar kept={c.kept} total={c.total} />
    <div style={{ flex: 1, display: "grid", marginTop: -8, gridTemplateColumns: flip ? "1fr 1080px" : "1000px 1fr", gap: 20, minHeight: 0 }}>
      <section data-side="in" style={{ ...box, background: "#dcefe4", border: `4px solid ${ok ? "#1b7355" : "#a5c9b4"}` }}><h3 style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.2 }}>방송할 토막 {c.kept.length}장</h3><div style={grid(flip ? 2 : 3)}>{c.kept.map((x) => card(x, H))}</div></section>
      <section data-side="out" style={{ ...box, background: "#dfe3e1", border: "4px dashed #7d9287" }}><h3 style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.2 }}>덜어낸 토막 {outs.length}장</h3><div style={grid(flip ? 3 : 2)}>{outs.map((x) => card(x, H))}</div></section>
    </div>
    {read && <Reader id={read} set={setRead} />}
  </Page>;
}

/* ── 10장 이제 됐을까 ── */
const miss = (t: string): { id: string; t: string; hit: boolean; why: ReactNode } => ({ id: t, t, hit: false, why: "할 일이기는 하다. 하지만 태오가 말하려던 휴대폰 이야기는 아니다." });
/** 아직 시간을 넘기면 "됐다"고 하지 않는다 */
export function LeftTitle() { return <>{useCut().total > LIM ? "시간만 맞추면 끝?" : "3분이 됐다. 그럼 끝?"}</>; }
export function Left() {
  const c = useCut();
  const has = c.kept.some((x) => x.id === "차");
  return <>
    <p style={{ fontSize: 36, fontWeight: 700 }}>지금 원고 {say(c.total)}. 남은 토막 {c.kept.map((x) => x.id).join(" ") || "없음"}.{c.total > LIM && " 아직 3분을 넘는다."}</p>
    <div style={{ background: "#ffe27a", borderRadius: 8, padding: "20px 40px", fontSize: 56, fontWeight: 700 }}>듣는 친구는 오늘 밤 무엇을 하면 될까?</div>
    {has ? <Spot id="do" size={46} lines={[["우리가 스스로 할 수 있는 일도 많습니다."], ["첫째,", miss("날마다 같은 시간에 잠자리에 듭시다."), " 둘째,", miss("오후에는 카페인을 피합시다.")], ["셋째,", { id: "phone", t: "휴대폰 사용도 줄입시다.", hit: true, why: "얼마나? 언제? “30분 먼저”가 없다." }, " 넷째,", miss("낮에 가볍게 운동합시다.")], ["다섯째,", miss("방을 어둡고 조용하게 만듭시다."), " 작은 습관이 모여 건강한 잠을 만듭니다."]]} />
      : <div style={{ flex: 1, display: "grid", placeItems: "center", background: "#fff", border: "6px dashed #c93a22", borderRadius: 8, fontSize: 76, fontWeight: 700 }}>할 일을 말하는 토막이 없다</div>}
  </>;
}
