import { useEffect, useState } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { Sure, Tally } from "../../highv2/widgets/bits567";

// 5차시 활동. 우리 반 눈금. 과자는 한 개씩, 시간은 5분씩 끊는다
export const SCALES = {
  cookie: { name: "과자 조금만", unit: "개", max: 20, step: 1, label: 2, near: 5 },
  later: { name: "조금만 이따가", unit: "분", max: 60, step: 5, label: 2, near: 10 },
};
type K = keyof typeof SCALES;
const W = 1760, AXIS = 78;
const size = (k: K) => { const N = SCALES[k].max / SCALES[k].step + 1; return { N, CW: W / N }; };

/** 점이 없는 눈금 하나 (4장, 6장. 두 끝에 말을 붙일 수 있다) */
export function PlainRuler({ k, w = 1000, ends }: { k: K; w?: number; ends?: [string, string] }) {
  const s = SCALES[k], { N } = size(k), gap = 920 / (N - 1);
  return (
    <svg viewBox="0 0 1000 190" width={w} style={{ display: "block", maxWidth: "100%" }} role="img" aria-label={`0에서 ${s.max}${s.unit}까지 눈금`}>
      <line x1={40} x2={960} y1={40} y2={40} stroke="#1d2b24" strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: N }, (_, i) => { const big = i % s.label === 0, x = 40 + i * gap; return <g key={i}><line x1={x} x2={x} y1={big ? 14 : 26} y2={big ? 66 : 54} stroke="#1d2b24" strokeWidth={big ? 6 : 4} />{big && <text x={x} y={116} textAnchor="middle" fontSize={42} fontWeight={700} fill="#1d2b24">{i * s.step}</text>}</g>; })}
      {ends ? <><text x={14} y={176} fontSize={36} fill="#41574b">{ends[0]}</text><text x={986} y={176} textAnchor="end" fontSize={36} fill="#41574b">{ends[1]}</text></> : <text x={960} y={172} textAnchor="middle" fontSize={36} fill="#41574b">{s.unit}</text>}
    </svg>
  );
}

function Line({ k, h, dots, far, sel, fresh, onTap, dy = 0 }: { k: K; /** 이름을 넣을 만큼 내린다 */ dy?: number; h: number; dots: number[]; far: boolean; sel?: number | null; fresh?: boolean; onTap?: (i: number, onFresh: boolean) => void }) {
  const s = SCALES[k], { N, CW } = size(k);
  const cnt = Array.from({ length: N }, (_, i) => dots.filter((d) => d === i).length);
  const top = far ? 146 + dy : 46;
  // 많이 쌓이면 점을 줄이다가, 34px 아래로는 줄이지 않고 겹쳐 쌓는다
  const room = (h - AXIS - top) / Math.max(1, ...cnt);
  const d = Math.max(34, Math.min(58, CW - 4, Math.floor(room) - 3));
  const pitch = Math.max(1, Math.max(1, ...cnt) > 1 ? Math.min(d + 3, (h - AXIS - top - d) / (Math.max(...cnt) - 1)) : d + 3);
  const lo = Math.min(...dots), hi = Math.max(...dots);
  const last = dots[dots.length - 1];
  const x = (i: number) => (i + 0.5) * CW;
  const stackTop = (i: number) => h - AXIS - 6 - d - (cnt[i] - 1) * pitch;
  return (
    <div style={{ position: "relative", width: W, height: h, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, boxSizing: "content-box", marginLeft: -2 }}>
      <div style={{ position: "absolute", left: x(0), width: x(N - 1) - x(0), bottom: AXIS - 6, height: 8, background: "#1d2b24" }} />
      {cnt.map((c, i) => {
        const v = i * s.step;
        const inner = <>
          <span style={{ position: "absolute", left: 0, right: 0, bottom: AXIS + 4, display: "flex", flexDirection: "column-reverse", alignItems: "center" }}>
            {Array.from({ length: c }, (_, j) => {
              const isFresh = fresh && i === last && j === c - 1, end = far && (i === lo || i === hi) && j === c - 1;
              return <i key={j} data-fresh={isFresh || undefined} style={{ flex: "none", boxSizing: "border-box", marginBottom: j ? pitch - d : 0, width: d, height: d, borderRadius: "50%", background: end ? "#c93a22" : isFresh ? "#ffe27a" : "var(--unit)", border: isFresh || end ? "5px solid #1d2b24" : pitch < 12 ? "2px solid var(--unit)" : "2px solid #fff", display: "grid", placeItems: "center", fontStyle: "normal", fontSize: 32, fontWeight: 700, lineHeight: 1 }}>{isFresh && d > 40 ? "×" : ""}</i>;
            })}
            {c > 1 && <b style={{ fontSize: 30, lineHeight: 1.1 }}>{c}</b>}
          </span>
          <span style={{ position: "absolute", left: "50%", bottom: AXIS - (i % s.label === 0 ? 20 : 12), width: 6, marginLeft: -3, height: i % s.label === 0 ? 34 : 20, background: "#1d2b24" }} />
          {i % s.label === 0 && <span style={{ position: "absolute", left: 0, right: 0, bottom: 6, textAlign: "center", fontSize: 38, fontWeight: 700, lineHeight: 1.2 }}>{v}</span>}
        </>;
        const st = { position: "absolute" as const, left: i * CW, top: 0, width: CW, height: h, background: sel === i ? "rgba(255,226,122,.7)" : i % 2 ? "transparent" : "rgba(31,102,168,.05)" };
        return onTap ? <button key={i} type="button" aria-label={`${v}${s.unit}, ${c}명`} style={st} onClick={(e) => onTap(i, !!(e.target as HTMLElement).closest("[data-fresh]"))}>{inner}</button> : <div key={i} style={st}>{inner}</div>;
      })}
      {far && dots.length > 1 && <div style={{ pointerEvents: "none" }}>
        {[lo, hi].map((i, j) => <div key={j} style={{ position: "absolute", left: x(i) - 3, top: 56 + dy, width: 6, height: Math.max(0, stackTop(i) - 60 - dy - (cnt[i] > 1 ? 36 : 0)), background: "repeating-linear-gradient(#c93a22 0 14px, transparent 14px 24px)" }} />)}
        <div style={{ position: "absolute", left: x(lo) - 3, width: x(hi) - x(lo) + 6, top: 50 + dy, height: 10, background: "#c93a22" }} />
        <b style={{ position: "absolute", top: 12 + dy, left: Math.min(W - 280, Math.max(280, (x(lo) + x(hi)) / 2)), transform: "translateX(-50%)", background: "#c93a22", color: "#fff", borderRadius: 8, padding: "4px 28px", fontSize: 54, lineHeight: 1.3, whiteSpace: "nowrap" }}>{lo === hi ? "모두 같은 자리" : `차이 ${(hi - lo) * s.step}${s.unit}`}</b>
      </div>}
      {!dots.length && <p style={{ position: "absolute", left: 0, right: 0, top: h * 0.3, textAlign: "center", fontSize: 40, color: "#41574b", pointerEvents: "none" }}>{onTap ? "자기 자리를 누르면 점이 찍힌다" : `“${s.name}” 눈금에 찍은 점이 없다`}</p>}
      <span style={{ position: "absolute", right: 14, top: 8, fontSize: 30, fontWeight: 700, color: "#41574b", pointerEvents: "none" }}>단위 {s.unit}</span>
    </div>
  );
}

export function ClassRuler({ k, side, h = 520 }: { k: K; /** 나란히 놓을 다른 눈금 */ side?: K; h?: number }) {
  const s = SCALES[k];
  const [dots, setDots] = useBoard<number[]>(`ruler:${k}`, [], true);
  const [other] = useBoard<number[]>(`ruler:${side ?? k}`, [], true);
  const [far, setFar] = useBoard(`far:${k}`, false);
  const [bulk, setBulk] = useBoard(`bulk:${k}`, false);
  const [sel, setSel] = useBoard<number | null>(`bsel:${k}`, null);
  const [two, setTwo] = useBoard(`two:${k}`, false);
  // 방금 찍은 점은 6초 동안 다시 눌러 지울 수 있다. 그 뒤에는 같은 자리에 새 점이 쌓인다
  const [fresh, setFresh] = useState(0);
  useEffect(() => { if (!fresh) return; const t = setTimeout(() => setFresh(0), 6000); return () => clearTimeout(t); }, [fresh]);
  const tap = (i: number, onFresh: boolean) => {
    if (bulk) return setSel(i);
    if (onFresh) { setDots((p) => p.slice(0, -1)); setFresh(0); } else { setDots((p) => [...p, i]); setFresh(Date.now()); }
  };
  const setCount = (i: number, n: number) => { setFresh(0); setDots((p) => [...p.filter((d) => d !== i), ...Array.from({ length: n }, () => i)]); };
  if (two && side) return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {([side, k] as K[]).map((q) => { const ds = q === k ? dots : other; return <div key={q} style={{ position: "relative" }}><p style={{ position: "absolute", zIndex: 1, left: 20, top: 8, fontSize: 40, fontWeight: 700 }}>“{SCALES[q].name}”</p><Line k={q} h={318} dy={36} dots={ds} far={ds.length > 1} /></div>; })}
      <div><Btn on onClick={() => setTwo(false)}>눈금 하나만 보기</Btn></div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <Line k={k} h={h} dots={dots} far={far && dots.length > 1} sel={bulk ? sel : null} fresh={!!fresh && !bulk} onTap={tap} />
      <div style={{ display: "flex", gap: 14, alignItems: "center", minHeight: 84 }}>
        <span style={{ fontSize: 38, fontWeight: 700, width: 170, whiteSpace: "nowrap" }}>점 {dots.length}개</span>
        <Btn on={bulk} onClick={() => { setBulk(!bulk); setSel(null); setFresh(0); }}>{bulk ? "점 찍기로" : "수로 넣기"}</Btn>
        {bulk ? (sel === null ? <p style={{ fontSize: 36 }}>손을 물을 자리를 누른다. “{s.near}{s.unit} 손?”</p> : <div style={{ display: "flex", gap: 24, alignItems: "center" }}><b style={{ fontSize: 44, width: 150, textAlign: "right" }}>{sel * s.step}{s.unit}</b><Tally value={dots.filter((d) => d === sel).length} onChange={(n) => setCount(sel, n)} /></div>) : <>
          <Btn disabled={!dots.length} onClick={() => { setDots((p) => p.slice(0, -1)); setFresh(0); }}>방금 점 지우기</Btn>
          <Btn on={far && dots.length > 1} disabled={dots.length < 2} onClick={() => setFar(!far)}>가장 먼 두 점</Btn>
          {side && <Btn onClick={() => setTwo(true)}>앞의 눈금과 나란히</Btn>}
          <span style={{ flex: 1 }} /><Sure label="모두 지우기" ask="한 번 더 누르면 지운다" disabled={!dots.length} onYes={() => { setDots([]); setFar(false); setFresh(0); }} />
        </>}
      </div>
    </div>
  );
}
