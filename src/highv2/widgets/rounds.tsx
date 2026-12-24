import type { ReactNode } from "react";
import { Btn } from "../kit";
import { useBoard } from "../store";
// 손든 수를 차례(1차, 2차)마다 따로 적고 막대를 나란히 세운다. 11·12·13차시가 함께 쓴다.

export const useRound = (id: string, init = 0) => useBoard<number>(`round:${id}`, init);
export function Rounds({ id, options, rounds, show, shared, size = 40, barH = 200, mark, init, tabs = true, bare }: {
  id: string; options: { n?: number; label: ReactNode }[]; rounds: string[];
  /** 보일 차례의 번호들. 없으면 모두 */ show?: number[];
  shared?: boolean; size?: number; barH?: number;
  /** 판정을 붙일 칸 번호와 글 */ mark?: { i: number; text: string };
  init?: number; tabs?: boolean; /** 위쪽 단추 줄을 없앤다 */ bare?: boolean;
}) {
  const vis = show ?? rounds.map((_, i) => i);
  const [all, setAll] = useBoard<number[][]>(`rounds:${id}`, [], shared);
  const [r, setR] = useRound(id, init ?? vis[0]);
  const get = (a: number, o: number) => all[a]?.[o] ?? 0;
  const max = Math.max(1, ...vis.flatMap((a) => options.map((_, o) => get(a, o))));
  const put = (o: number, d: number) => setAll((p) => rounds.map((_, a) => options.map((_, x) => { const v = p[a]?.[x] ?? 0; return a === r && x === o ? Math.max(0, v + d) : v; })));
  const wipe = () => setAll((p) => rounds.map((_, a) => options.map((_, x) => (a === r ? 0 : p[a]?.[x] ?? 0))));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {!bare && <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        {tabs && vis.length > 1 ? vis.map((a) => <Btn key={a} on={a === r} onClick={() => setR(a)}>{rounds[a]}</Btn>) : null}
        <span style={{ fontSize: 30, flex: 1 }}>{vis.length > 1 ? `${rounds[r]} 손든 수를 적는다` : "손든 수를 적는다"}</span>
        <Btn onClick={wipe} style={{ minHeight: 64, fontSize: 28, padding: "8px 20px" }}>0으로</Btn>
      </div>}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${options.length},1fr)`, gap: 20 }}>
        {options.map((o, i) => {
          const hit = mark?.i === i;
          return (
            <div key={i} style={{ background: "#fff", border: hit ? "8px solid #1b7355" : "2px solid var(--rule)", padding: hit ? "10px 8px" : "16px 14px", borderRadius: 8, display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center", justifyContent: "center", fontSize: size, fontWeight: 700, lineHeight: 1.25, textAlign: "center" }}>{o.n !== undefined && <b className="hv-num">{o.n}</b>}<span>{o.label}</span></div>
              <div style={{ height: barH, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 18, borderBottom: "4px solid #1d2b24" }}>
                {vis.map((a) => (
                  <div key={a} style={{ textAlign: "center", opacity: 1 }}>
                    <b style={{ display: "block", fontSize: a === r ? 52 : 42, lineHeight: 1.15, fontVariantNumeric: "tabular-nums" }}>{get(a, i)}</b>
                    <i aria-hidden style={{ display: "block", margin: "0 auto", width: a === r ? 92 : 66, height: (get(a, i) / max) * (barH - 64), background: a === r ? "var(--unit)" : "#b9c9bf", transition: "height .3s" }} />
                  </div>
                ))}
              </div>
              {vis.length > 1 && <div style={{ display: "flex", justifyContent: "center", gap: 18, fontSize: 38, lineHeight: 1.1, whiteSpace: "nowrap" }}>{vis.map((a) => <span key={a} style={{ minWidth: a === r ? 92 : 66, textAlign: "center", fontWeight: a === r ? 700 : 500 }}>{rounds[a]}</span>)}</div>}
              <div style={{ display: "flex", gap: 8 }}>{[[-1, "−1"], [1, "+1"], [5, "+5"]].map(([d, l]) => <button key={d} type="button" aria-label={`${o.n ?? i + 1}번 ${l}`} onClick={() => put(i, d as number)} style={{ flex: 1, height: 80, fontSize: 36, fontWeight: 700, border: "3px solid #1d2b24", borderRadius: 10, background: "#fff" }}>{l}</button>)}</div>
              {mark && <p style={{ fontSize: 32, fontWeight: 700, textAlign: "center", color: "#1b7355", visibility: hit ? "visible" : "hidden" }}>{mark.text}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
