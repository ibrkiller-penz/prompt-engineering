import { TOPICS, useTopics, type Topic } from "../../highv2/groups";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { Mark, seq, useGroups } from "../../highv2/widgets/projects-ui";
import { PROJECTS } from "./projects";
// 13~16차시가 함께 쓰는 화면 부품. 주제 이름이 들어간 것만 여기 두고 나머지는 고등 부품을 그대로 내보낸다
export { Hands, Mark, Side, StageBoard, TC, seq, useGroups, usePeek, useTimer } from "../../highv2/widgets/projects-ui";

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

/** 주제별 자료 카드. 화면용 */
export function CardView({ t, size = 34 }: { t: Topic; size?: number }) {
  const c = PROJECTS[t].card;
  return <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "24px 30px", fontSize: size, lineHeight: 1.45, flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
    <h3 style={{ fontSize: 40, fontWeight: 700, display: "flex", gap: 18, alignItems: "center" }}><Mark t={t} size={34} />{c.title}</h3><p>{c.note}</p>
    {c.tables.map((x, i) => { const s = t === "라" ? 32 : size + 4; return <table key={i} className="hv-table" style={{ fontSize: s }}><thead><tr>{x.head.map((h, j) => <th key={j} style={{ padding: t === "라" ? "12px 8px" : undefined, textAlign: "center" }}>{h}</th>)}</tr></thead><tbody>{x.rows.map((r, j) => <tr key={j}>{r.map((d, k) => <td key={k} style={{ padding: t === "라" ? "12px 4px" : undefined, textAlign: "center", fontWeight: x.head[k] === "합계" ? 700 : undefined }}>{d.includes("~") ? <>{d.split("~")[0]}~<br />{d.split("~")[1]}</> : d}</td>)}</tr>)}</tbody></table>; })}
    {c.more?.map((m) => <p key={m}>{m}</p>)}
  </div>;
}
/** 주제 고르는 줄 */
export function TopicTabs({ value, onPick, names = true }: { value: Topic | null; onPick: (t: Topic | null) => void; names?: boolean }) {
  return <div style={{ display: "flex", gap: 14 }}>{TOPICS.map((t) => <Btn key={t} on={value === t} onClick={() => onPick(value === t ? null : t)} style={{ flex: 1, padding: "8px 14px", display: "flex", gap: 14, alignItems: "center", justifyContent: "center" }}><Mark t={t} size={30} />{names && PROJECTS[t].short}</Btn>)}</div>;
}
