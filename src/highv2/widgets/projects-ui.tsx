import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { STAGES, TOPICS, useGroupCount, useStages, useTopics, type Stage, type Topic } from "../groups";
import { Btn } from "../kit";
import { useBoard } from "../store";
import { PROJECTS } from "./projects";
// 14~16차시가 함께 쓰는 화면 부품

export const seq = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
export const useGroups = () => { const [n, set] = useGroupCount(); return [Math.min(8, Math.max(1, Number(n) || 6)), (v: number) => set(Math.min(8, Math.max(1, v)))] as const; };

/** 주제 글자표. 네 주제는 색과 글자가 함께 다르다 */
export const TC: Record<Topic, string> = { 가: "#1f66a8", 나: "#1b7355", 다: "#74459f", 라: "#a34a12" };
export const Mark = ({ t, size = 40 }: { t?: Topic; size?: number }) => <b style={{ flex: "none", display: "inline-grid", placeItems: "center", width: size * 1.4, height: size * 1.4, borderRadius: 8, fontSize: size, lineHeight: 1, color: t ? "#fff" : "#41574b", background: t ? TC[t] : "#fff", border: t ? 0 : "3px solid #8fa398" }}>{t ?? "?"}</b>;

/** 모둠별 주제 줄. 비었거나 틀렸으면 모둠을 누르고 주제를 누른다 */
export function TopicStrip({ dark, cols }: { dark?: boolean; cols?: number }) {
  const [n, setN] = useGroups(); const [tp, setTp] = useTopics();
  const [sel, setSel] = useBoard<number | null>("ts:sel", null);
  const line = dark ? "#c4dacd" : "#5d7568";
  return (
    <div style={{ color: dark ? "#fbfdfb" : undefined }}>
      <div style={cols ? { display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 14 } : { display: "flex", gap: 14 }}>
        {seq(n).map((g) => <button key={g} type="button" aria-pressed={sel === g} aria-label={`${g}모둠 주제 ${tp[g] ?? "아직 없음"}`} onClick={() => setSel(sel === g ? null : g)} style={{ flex: 1, height: 88, borderRadius: 10, border: `3px solid ${sel === g ? "#ffe27a" : line}`, background: sel === g ? "#ffe27a" : dark ? "#1f5340" : "#fff", color: sel === g ? "#1d2b24" : undefined, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 32, fontWeight: 700 }}>{g}모둠 <Mark t={tp[g]} size={32} /></button>)}
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 16, minHeight: 80, flexWrap: cols ? "wrap" : undefined, fontSize: 32 }}>
        {sel ? <>{TOPICS.map((t) => <Btn key={t} on={tp[sel] === t} onClick={() => { setTp((p) => ({ ...p, [sel]: t })); setSel(null); }} style={{ color: "#1d2b24", padding: "10px 22px", fontSize: 32 }}>{t}. {PROJECTS[t].short}</Btn>)}</>
          : <><span style={{ flex: 1, color: dark ? "#c4dacd" : "#41574b" }}>{seq(n).every((g) => tp[g]) ? "모둠을 누르면 주제를 바꿀 수 있다." : "모둠을 누르고 고른 주제를 누른다."}</span><span>모둠 수 {n}</span><Btn onClick={() => setN(n - 1)} disabled={n <= 1} style={{ color: "#1d2b24", width: 90, padding: 0 }}>−1</Btn><Btn onClick={() => setN(n + 1)} disabled={n >= 8} style={{ color: "#1d2b24", width: 90, padding: 0 }}>+1</Btn></>}
      </div>
    </div>
  );
}

/** 잠깐 보였다 저절로 사라지는 것 */
export function usePeek(id: string, sec: number) {
  const [end, setEnd] = useBoard(`peek:${id}`, 0);
  const [, tick] = useState(0);
  const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
  useEffect(() => { if (!end) return; const t = setInterval(() => { if (Date.now() >= end) setEnd(0); else tick((x) => x + 1); }, 250); return () => clearInterval(t); }, [end, setEnd]);
  return { on: end > 0 && left > 0, left, toggle: () => setEnd(end && left ? 0 : Date.now() + sec * 1000) };
}

type TS = { end: number | null; left: number; rung: boolean };
/** kit Timer 의 상태를 밖에서 읽고 켠다. Timer 와 같은 저장 칸을 쓴다 */
export function useTimer(id: string, sec: number) {
  const [st, set] = useBoard<TS>(`timer:${id}`, { end: null, left: sec, rung: false }, true);
  return { done: st.rung && st.left === 0, running: !!st.end, start: () => set({ end: Date.now() + sec * 1000, left: sec, rung: false }), reset: () => set({ end: null, left: sec, rung: false }) };
}

/** 낮은 손들기 판. 선택지 한 줄에 수를 적는다. dir="col" 이면 세로로 쌓는다. kit Vote 와 같은 칸(vote:id)에 적는다 */
export function Hands({ id, options, answer, why, dir = "row", size = 40, nums = true }: { id: string; options: ReactNode[]; answer?: number; why?: ReactNode; dir?: "row" | "col"; size?: number; nums?: boolean }) {
  const [v, set] = useBoard<number[]>(`vote:${id}`, options.map(() => 0), true);
  const [show, setShow] = useBoard(`voteans:${id}`, false);
  const max = Math.max(1, ...v);
  const b: CSSProperties = { width: 88, height: 76, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff", fontSize: 34, fontWeight: 700 };
  const add = (i: number, d: number) => set((p) => p.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: dir === "row" ? `repeat(${options.length},1fr)` : "1fr" }}>
        {options.map((o, i) => { const ok = show && answer === i; return (
          <div key={i} style={{ background: "#fff", border: `${ok ? 7 : 2}px solid ${ok ? "#1b7355" : "#bccdc3"}`, borderRadius: 8, padding: ok ? "13px 19px" : "18px 24px" }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: size, fontWeight: 700, minHeight: 60 }}>{nums && <b className="hv-num">{i + 1}</b>}<span style={{ flex: 1 }}>{o}</span>{ok && <span style={{ color: "#1b7355", fontSize: 32 }}>답</span>}</div>
            <div aria-hidden style={{ height: 14, background: "#e3ece6", margin: "8px 0 12px" }}><i style={{ display: "block", height: "100%", width: `${(v[i] / max) * 100}%`, background: "var(--unit)", transition: "width .3s" }} /></div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}><output style={{ flex: 1, fontSize: 68, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{v[i]}</output><button type="button" style={b} aria-label="하나 빼기" onClick={() => add(i, -1)}>−1</button><button type="button" style={b} aria-label="하나 더하기" onClick={() => add(i, 1)}>+1</button><button type="button" style={b} aria-label="다섯 더하기" onClick={() => add(i, 5)}>+5</button></div>
          </div>); })}
      </div>
      {(answer !== undefined || why) && <div style={{ display: "flex", gap: 26, alignItems: "center", minHeight: 80 }}><Btn on={show} onClick={() => setShow(!show)}>{show ? "해설 가리기" : "해설 보기"}</Btn><p style={{ flex: 1, fontSize: 36, lineHeight: 1.4 }}>{show ? why : `모두 ${v.reduce((a, c) => a + c, 0)}명이 손을 들었다.`}</p></div>}
    </div>
  );
}

const MEANING: Record<Stage, string> = { 초안: "일단 꺼내 놓은 것", 검토본: "확인하고 고친 것", 확정본: "끝내기로 정한 것" };
/** 모둠별 진행 표. 모둠을 누르고 칸을 누르면 옮겨 간다. bell 이면 확정본은 종으로만 간다. readOnly 는 보기만 한다 */
export function StageBoard({ readOnly, rows, focus }: { readOnly?: boolean; rows?: boolean; focus?: number | null }) {
  const [n] = useGroups(); const [tp] = useTopics(); const [st, setSt] = useStages();
  const [sel, setSel] = useBoard<number | null>("sb:sel", null);
  const [mean, setMean] = useBoard<Stage | null>("sb:mean", null);
  const [last, setLast] = useBoard<{ g: number; from: Stage } | null>("sb:last", null);
  const at = (g: number): Stage => st[g] ?? "초안";
  const move = (s: Stage) => { if (!sel || at(sel) === s) return setSel(null); setLast({ g: sel, from: at(sel) }); setSt((p) => ({ ...p, [sel]: s })); setSel(null); };
  const tok = (g: number) => {
    const hot = sel === g || focus === g;
    const sty: CSSProperties = { height: rows ? 64 : 76, minWidth: rows ? 0 : 128, padding: "0 12px", borderRadius: 38, border: `4px solid ${hot ? "#1d2b24" : "#5d7568"}`, background: hot ? "#ffe27a" : "#fff", fontSize: 34, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10 };
    const inner = <>{g}<Mark t={tp[g]} size={28} /></>;
    return readOnly ? <span key={g} style={sty}>{inner}</span> : <button key={g} type="button" aria-pressed={sel === g} aria-label={`${g}모둠 ${at(g)}`} style={sty} onClick={(e) => { e.stopPropagation(); setSel(sel === g ? null : g); }}>{inner}</button>;
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display: "grid", gap: 16, gridTemplateColumns: rows ? "1fr" : "repeat(3,1fr)", minHeight: 0 }}>
        {STAGES.map((s) => { const can = !readOnly && sel !== null && s !== "확정본" && at(sel) !== s; return (
          <div key={s} role={can ? "button" : undefined} data-stage={s} onClick={() => can && move(s)} style={{ borderRadius: 8, padding: rows ? "8px 14px" : 16, background: s === "확정본" ? "#fff6d0" : "#dce8e0", border: can ? "4px dashed #1d2b24" : "4px solid #bccdc3", cursor: can ? "pointer" : undefined, display: "flex", flexDirection: "column", gap: rows ? 6 : 14, minHeight: 0 }}>
            {readOnly ? <h4 style={{ fontSize: 36, fontWeight: 700 }}>{s}</h4> : <button type="button" onClick={(e) => { if (can) return; e.stopPropagation(); setMean(mean === s ? null : s); }} style={{ fontSize: 42, fontWeight: 700, minHeight: 76 }}>{s}{mean === s && <span style={{ display: "block", fontSize: 30, fontWeight: 500 }}>{MEANING[s]}</span>}</button>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: rows ? "flex-start" : "center" }}>{seq(n).filter((g) => at(g) === s).map(tok)}</div>
            {!readOnly && s === "확정본" && <p style={{ marginTop: "auto", fontSize: 30, textAlign: "center" }}>종을 눌러야 들어간다</p>}
          </div>); })}
      </div>
      {!readOnly && <div style={{ display: "flex", gap: 20, alignItems: "center", minHeight: 76 }}><p style={{ flex: 1, fontSize: 32 }}>{sel ? `${sel}모둠을 옮길 칸을 누른다.` : "모둠을 누르고 칸을 누른다. 단계 이름을 누르면 뜻이 나온다."}</p>{last && <Btn onClick={() => { const { g, from } = last; setSt((p) => ({ ...p, [g]: from })); setLast(null); setSel(null); }}>{last.g}모둠 되돌리기</Btn>}</div>}
    </div>
  );
}

/** 주제별 자료 카드. 화면용 */
export function CardView({ t, size = 34 }: { t: Topic; size?: number }) {
  const c = PROJECTS[t].card;
  return <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "24px 30px", fontSize: size, lineHeight: 1.45, flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
    <h3 style={{ fontSize: 40, fontWeight: 700, display: "flex", gap: 18, alignItems: "center" }}><Mark t={t} size={34} />{c.title}</h3><p>{c.note}</p>
    {c.tables.map((x, i) => { const s = x.head.length > 6 && t === "라" ? 28 : size + 4; return <table key={i} className="hv-table" style={{ fontSize: s }}><thead><tr>{x.head.map((h, j) => <th key={j} style={{ padding: s < 30 ? "12px 8px" : undefined, textAlign: "center" }}>{h}</th>)}</tr></thead><tbody>{x.rows.map((r, j) => <tr key={j}>{r.map((d, k) => <td key={k} style={{ padding: s < 30 ? "12px 4px" : undefined, textAlign: "center", fontWeight: x.head[k] === "합계" ? 700 : undefined }}>{d.includes("~") ? <>{d.split("~")[0]}~<br />{d.split("~")[1]}</> : d}</td>)}</tr>)}</tbody></table>; })}
    {c.more?.map((m) => <p key={m}>{m}</p>)}
  </div>;
}
/** 주제 고르는 줄 */
export function TopicTabs({ value, onPick, names = true }: { value: Topic | null; onPick: (t: Topic | null) => void; names?: boolean }) {
  return <div style={{ display: "flex", gap: 14 }}>{TOPICS.map((t) => <Btn key={t} on={value === t} onClick={() => onPick(value === t ? null : t)} style={{ flex: 1, padding: "8px 14px", display: "flex", gap: 14, alignItems: "center", justifyContent: "center" }}><Mark t={t} size={30} />{names && PROJECTS[t].short}</Btn>)}</div>;
}
/** 옆에 두는 타이머 자리. 단추 글이 낱자로 꺾이지 않게 한다 */
export const Side = ({ children, w = 590 }: { children: ReactNode; w?: number }) => <div style={{ width: w, flex: "none", display: "grid", alignContent: "center", gap: 28, wordBreak: "keep-all", overflowWrap: "normal" }}>{children}</div>;
