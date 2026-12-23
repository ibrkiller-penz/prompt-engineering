import type { CSSProperties } from "react";
import { STAGES, TOPICS, useStages, useTopics, type Stage, type Topic } from "../../highv2/groups";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { Mark, seq, useGroups } from "../../highv2/widgets/projects-ui";
import { PROJECTS } from "./projects";
// 13~16차시가 함께 쓰는 화면 부품. 말이 들어간 것만 여기 두고 나머지는 고등 부품을 그대로 내보낸다
export { Hands, Mark, Side, TC, seq, useGroups, usePeek, useTimer } from "../../highv2/widgets/projects-ui";

/** 저장하는 이름은 고등과 같고, 아이들에게 보이는 이름만 쉽게 바꾼다 */
export const STAGE_NAME: Record<Stage, string> = { 초안: "받은 글", 검토본: "고친 글", 확정본: "끝낸 글" };

/** 모둠별 주제 줄. 비었거나 틀렸으면 모둠을 누르고 주제를 누른다 */
export function TopicStrip({ dark, cols }: { dark?: boolean; cols?: number }) {
  const [n, setN] = useGroups(); const [tp, setTp] = useTopics();
  const [sel, setSel] = useBoard<number | null>("ts:sel", null);
  const line = dark ? "#c4dacd" : "#5d7568"; const s = { color: "#1d2b24", width: 90, padding: 0 };
  return (
    <div style={{ color: dark ? "#fbfdfb" : undefined }}>
      <div style={cols ? { display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 14 } : { display: "flex", gap: 14 }}>
        {seq(n).map((g) => <button key={g} type="button" aria-pressed={sel === g} aria-label={`${g}모둠 주제 ${tp[g] ?? "아직 없음"}`} onClick={() => setSel(sel === g ? null : g)} style={{ flex: 1, height: 92, borderRadius: 10, border: `3px solid ${sel === g ? "#ffe27a" : line}`, background: sel === g ? "#ffe27a" : dark ? "#1f5340" : "#fff", color: sel === g ? "#1d2b24" : undefined, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 36, fontWeight: 700, whiteSpace: "nowrap" }}>{g}모둠 <Mark t={tp[g]} size={32} /></button>)}
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 16, minHeight: 80, flexWrap: cols ? "wrap" : undefined, fontSize: 36 }}>
        {sel ? <>{TOPICS.map((t) => <Btn key={t} on={tp[sel] === t} onClick={() => { setTp((p) => ({ ...p, [sel]: t })); setSel(null); }} style={{ color: "#1d2b24", padding: "10px 24px", fontSize: 36 }}>{t}. {PROJECTS[t].short}</Btn>)}</>
          : <><span style={{ flex: 1, color: dark ? "#c4dacd" : "#41574b" }}>{seq(n).every((g) => tp[g]) ? "모둠을 누르면 주제를 바꾼다." : "모둠을 누르고 주제를 누른다."}</span><span>모둠 수 {n}</span><Btn onClick={() => setN(n - 1)} disabled={n <= 1} style={s}>−1</Btn><Btn onClick={() => setN(n + 1)} disabled={n >= 8} style={s}>+1</Btn></>}
      </div>
    </div>
  );
}
/** 주제별 자료 카드. 화면용 */
export function CardView({ t }: { t: Topic }) {
  const c = PROJECTS[t].card;
  return <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "26px 32px", fontSize: 48, lineHeight: 1.4, flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 16 }}>
    <h3 style={{ fontSize: 52, fontWeight: 700, display: "flex", gap: 18, alignItems: "center" }}><Mark t={t} size={38} />{c.title}</h3><p>{c.note}</p>
    {c.tables.map((x, i) => <table key={i} className="hv-table" style={{ fontSize: 48 }}><thead><tr>{x.head.map((h) => <th key={h} style={{ textAlign: "center", padding: "10px 6px" }}>{h}</th>)}</tr></thead><tbody>{x.rows.map((r, j) => <tr key={j}>{r.map((d, k) => <td key={k} style={{ textAlign: "center", padding: "12px 6px", wordBreak: "keep-all", fontWeight: x.head[k] === "합계" ? 700 : undefined }}>{d}</td>)}</tr>)}</tbody></table>)}
    {c.more?.map((m) => <p key={m} style={{ textWrap: "balance" }}>{m}</p>)}
  </div>;
}
/** 주제 고르는 줄 */
export function TopicTabs({ value, onPick }: { value: Topic | null; onPick: (t: Topic | null) => void }) {
  return <div style={{ display: "flex", gap: 14 }}>{TOPICS.map((t) => <Btn key={t} on={value === t} onClick={() => onPick(value === t ? null : t)} style={{ flex: 1, padding: "8px 14px", display: "flex", gap: 14, alignItems: "center", justifyContent: "center", fontSize: 40 }}><Mark t={t} size={32} />{PROJECTS[t].short}</Btn>)}</div>;
}
/** 모둠별 진행 표. 모둠을 누르고 칸을 누르면 옮겨 간다. ‘끝낸 글’은 종으로만 간다 */
export function StageBoard({ readOnly, rows, focus }: { readOnly?: boolean; rows?: boolean; focus?: number | null }) {
  const [n] = useGroups(); const [tp] = useTopics(); const [st, setSt] = useStages();
  const [sel, setSel] = useBoard<number | null>("sb:sel", null);
  const [last, setLast] = useBoard<{ g: number; from: Stage } | null>("sb:last", null);
  const at = (g: number): Stage => st[g] ?? "초안";
  const move = (s: Stage) => { if (!sel || at(sel) === s) return setSel(null); setLast({ g: sel, from: at(sel) }); setSt((p) => ({ ...p, [sel]: s })); setSel(null); };
  const tok = (g: number) => {
    const hot = sel === g || focus === g;
    const sty: CSSProperties = { height: rows ? 64 : 80, padding: "0 14px", borderRadius: 40, border: `4px solid ${hot ? "#1d2b24" : "#5d7568"}`, background: hot ? "#ffe27a" : "#fff", fontSize: 38, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10 };
    const inner = <>{g}<Mark t={tp[g]} size={28} /></>;
    return readOnly ? <span key={g} style={sty}>{inner}</span> : <button key={g} type="button" aria-pressed={sel === g} aria-label={`${g}모둠 ${STAGE_NAME[at(g)]}`} style={sty} onClick={(e) => { e.stopPropagation(); setSel(sel === g ? null : g); }}>{inner}</button>;
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display: "grid", gap: 16, gridTemplateColumns: rows ? "1fr" : "repeat(3,1fr)", minHeight: 0 }}>
        {STAGES.map((s) => { const can = !readOnly && sel !== null && s !== "확정본" && at(sel) !== s; return (
          <div key={s} role={can ? "button" : undefined} data-stage={s} onClick={() => can && move(s)} style={{ borderRadius: 8, padding: rows ? "8px 14px" : 16, background: s === "확정본" ? "#fff6d0" : "#dce8e0", border: can ? "4px dashed #1d2b24" : "4px solid #bccdc3", cursor: can ? "pointer" : undefined, display: "flex", flexDirection: "column", gap: rows ? 6 : 14, minHeight: 0 }}>
            <h4 style={{ fontSize: rows ? 40 : 48, fontWeight: 700, textAlign: rows ? undefined : "center" }}>{STAGE_NAME[s]}</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: rows ? "flex-start" : "center" }}>{seq(n).filter((g) => at(g) === s).map(tok)}</div>
            {!readOnly && s === "확정본" && <p style={{ marginTop: "auto", fontSize: 36, textAlign: "center" }}>종을 치면 들어간다</p>}
          </div>); })}
      </div>
      {!readOnly && <div style={{ display: "flex", gap: 20, alignItems: "center", minHeight: 76 }}><p style={{ flex: 1, fontSize: 36 }}>{sel ? `${sel}모둠을 옮길 칸을 누른다.` : "모둠을 누르고 칸을 누른다."}</p>{last && <Btn onClick={() => { const { g, from } = last; setSt((p) => ({ ...p, [g]: from })); setLast(null); setSel(null); }}>{last.g}모둠 되돌리기</Btn>}</div>}
    </div>
  );
}
