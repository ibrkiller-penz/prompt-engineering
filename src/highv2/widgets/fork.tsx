import type { ReactNode } from "react";
import { Btn } from "../kit";
import { useBoard } from "../store";
import { useTapDrag } from "./tap-drag";
// 갈림길. 되말해 달라고 한 뒤 돌아온 말에 따라 길이 둘로 갈린다. 카드를 길 끝에 올린다.
type Spot = "L" | "M" | "R";
export interface ForkCard { id: string; t: string; at: Spot; split?: boolean; why: ReactNode }

export function Fork({ cards }: { cards: ForkCard[] }) {
  const [at, setAt] = useBoard<Record<string, Spot | undefined>>("at", {});
  const [mv, setMv] = useBoard<Record<string, number>>("mv", {});
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const [exp, setExp] = useBoard("exp", false);
  const put = (c: string, to: Spot | undefined) => { if (at[c] !== to) { if (at[c]) setMv((m) => ({ ...m, [c]: (m[c] ?? 0) + 1 })); setAt((p) => ({ ...p, [c]: to })); } if (!exp) setSel(null); };
  const bind = useTapDrag((id) => { if (!exp && sel && sel !== id && at[id]) put(sel, at[id]); else setSel(sel === id ? null : id); }, (id, to) => put(id, (to || undefined) as Spot | undefined));
  const card = (c: ForkCard) => {
    const ok = at[c.id] === c.at, look = exp && !!at[c.id];
    return <button key={c.id} type="button" aria-pressed={sel === c.id} {...bind(c.id)} onClick={(e) => e.stopPropagation()} className={`hv-card ${sel === c.id ? "sel" : ""} ${look ? (c.split ? "split" : ok ? "ok" : "no") : ""}`} style={{ fontSize: 34, minHeight: 66, ...(at[c.id] ? { padding: look ? "6px 14px" : "8px 18px", lineHeight: 1.25, gap: 10 } : {}) }}>{c.t}{look && <b style={{ fontSize: c.split ? 28 : 38, lineHeight: 1, whiteSpace: "nowrap", color: c.split ? undefined : ok ? "#1b7355" : "#c93a22" }} aria-label={c.split ? undefined : ok ? "맞음" : "다시 보기"}>{c.split ? "갈리는 카드" : ok ? "○" : "✕"}</b>}{!look && !!mv[c.id] && <i className="hv-moved" aria-label={`${mv[c.id]}번 옮김`}>{"●".repeat(Math.min(5, mv[c.id]))}</i>}</button>;
  };
  const zone = (k: Spot, head: ReactNode, sub: ReactNode, color: string) => (
    <div data-drop={k} role="button" tabIndex={0} aria-label={`${k === "L" ? "왼쪽 길" : k === "R" ? "오른쪽 길" : "아직 모름"}에 놓기`} onClick={() => sel && put(sel, k)} onKeyDown={(e) => { if (e.key === "Enter" && sel && e.target === e.currentTarget) put(sel, k); }}
      style={{ background: "#fff", border: `${sel ? "5px dashed" : "5px solid"} ${color}`, borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 12, cursor: sel ? "pointer" : "default" }}>
      <div style={{ textAlign: "center", color, minHeight: 98 }}><b style={{ display: "block", fontSize: 42, lineHeight: 1.3 }}>{head}</b><span style={{ fontSize: 32, color: "#1d2b24" }}>{sub}</span></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{cards.filter((c) => at[c.id] === k).map(card)}</div>
    </div>
  );
  const rest = cards.filter((c) => !at[c.id]);
  const cur = cards.find((c) => c.id === sel);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div data-drop="" onClick={() => sel && put(sel, undefined)} style={{ display: "flex", gap: 14, minHeight: rest.length ? 78 : 40, alignItems: "center", justifyContent: "center", marginBottom: rest.length ? 14 : 6 }}>{rest.length ? rest.map(card) : <span className="hv-mute">카드를 모두 올렸다</span>}</div>
      <div style={{ position: "relative", flex: "none", height: 148 }}>
        <svg width={1760} height={148} aria-hidden style={{ position: "absolute", inset: 0 }}>
          <path d="M880 60 H290 V148" fill="none" stroke="#c93a22" strokeWidth={14} /><path d="M880 60 H1470 V148" fill="none" stroke="#1f66a8" strokeWidth={14} /><path d="M880 70 V148" fill="none" stroke="#74857b" strokeWidth={10} strokeDasharray="18 14" />
        </svg>
        <b style={{ position: "absolute", left: 640, top: 8, width: 480, height: 92, display: "grid", placeItems: "center", background: "#17402f", color: "#fff", borderRadius: 10, fontSize: 42 }}>내 말을 되말해 줘</b>
        <span style={{ position: "absolute", left: 90, top: 84, width: 400, textAlign: "center", background: "#c93a22", color: "#fff", borderRadius: 30, fontSize: 38, fontWeight: 700 }}>“그 뜻이 아니야”</span>
        <span style={{ position: "absolute", left: 1270, top: 84, width: 400, textAlign: "center", background: "#1f66a8", color: "#fff", borderRadius: 30, fontSize: 38, fontWeight: 700 }}>“맞아, 그런데”</span>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "580px 1fr 580px", gap: 20 }}>
        {zone("L", "못 알아들음", "다시 설명한다", "#c93a22")}{zone("M", "아직 모름", "어느 길인지 모를 때", "#5b6e64")}{zone("R", "생각이 다름", "까닭을 듣는다", "#1f66a8")}
      </div>
      <div className="hv-why" style={{ marginTop: 8 }}><Btn on={exp} onClick={() => { setExp(!exp); setSel(null); }}>{exp ? "해설 가리기" : "해설 보기"}</Btn><p>{exp ? (cur ? cur.why : "○는 맞음, ✕는 다시 볼 카드다. 카드를 누르면 해설이 나온다.") : sel ? "올릴 자리를 누른다." : "카드를 누르고 자리를 누른다. 끌어도 된다. 다시 옮겨도 된다."}</p></div>
    </div>
  );
}
