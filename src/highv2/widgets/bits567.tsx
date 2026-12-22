import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Btn, Page, Step } from "../kit";
import { useBoard, useStep } from "../store";
// 5, 6, 7차시가 함께 쓰는 작은 부품

/** 가로로 놓는 손든 수 칸 */
export function Tally({ value, onChange, label, w = 92, bw = 82 }: { /** 단추 너비 */ bw?: number; value: number; onChange: (n: number) => void; label?: ReactNode; w?: number }) {
  const b: CSSProperties = { width: bw, height: 76, fontSize: 34, fontWeight: 700, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff" };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      {label && <span style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.25 }}>{label}</span>}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button type="button" aria-label="하나 빼기" style={b} onClick={() => onChange(Math.max(0, value - 1))}>−1</button>
        <output style={{ width: w, textAlign: "center", fontSize: 60, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{value}</output>
        <button type="button" aria-label="하나 더하기" style={b} onClick={() => onChange(value + 1)}>+1</button>
        <button type="button" aria-label="다섯 더하기" style={b} onClick={() => onChange(value + 5)}>+5</button>
      </div>
    </div>
  );
}

/** 지우기처럼 되돌릴 수 없는 단추. 한 번 더 눌러야 된다 */
export function Sure({ label, ask, onYes, disabled }: { label: string; ask: string; onYes: () => void; disabled?: boolean }) {
  const [on, setOn] = useState(false);
  useEffect(() => { if (!on) return; const t = setTimeout(() => setOn(false), 4000); return () => clearTimeout(t); }, [on]);
  return <Btn kind={on ? "red" : "line"} disabled={disabled} onClick={() => { if (on) { onYes(); setOn(false); } else setOn(true); }}>{on ? ask : label}</Btn>;
}

/** 줄마다 손든 수를 넣고, [해설]을 누르면 그 줄에 까닭이 나온다. byStep 이면 [다음]마다 한 줄씩 */
export function VoteRows({ id, rows, cols, byStep, size = 38, cardW = 600, gap = 20 }: { id: string; rows: { t: ReactNode; verdict: ReactNode; why: ReactNode; split?: boolean }[]; cols: string[]; byStep?: boolean; size?: number; cardW?: number; gap?: number }) {
  const step = useStep();
  const [v, setV] = useBoard<Record<string, number>>(`vr:${id}`, {});
  const [open, setOpen] = useBoard<Record<number, boolean>>(`vro:${id}`, {});
  return (
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridAutoRows: "1fr", gridTemplateRows: `repeat(${rows.length},1fr)`, gap }}>
      {rows.map((r, i) => {
        if (byStep && i > step) return <div key={i} />;
        const o = !!open[i];
        return (
          <div key={i} style={{ display: "flex", gap: 28, alignItems: "center", background: "#fff", border: `3px solid ${o ? "#1d2b24" : "#bccdc3"}`, borderRadius: 8, padding: "10px 24px", minHeight: 0 }}>
            <div style={{ width: cardW, flex: "none", display: "flex", gap: 18, alignItems: "center", fontSize: size, fontWeight: 700, lineHeight: 1.35 }}><b className="hv-num">{i + 1}</b><span>{r.t}</span></div>
            <div style={{ flex: 1, minWidth: 0, display: "flex", gap: 28, alignItems: "center", justifyContent: "space-evenly" }}>
              {o ? <>
                <div style={{ flex: "none", textAlign: "center", fontSize: 30, fontWeight: 700, lineHeight: 1.45, color: "#41574b" }}>{cols.map((c, j) => <p key={c}>{c} {v[`${i}:${j}`] ?? 0}명</p>)}</div>
                <p style={{ flex: 1, fontSize: 33, lineHeight: 1.33, background: "#fff6d0", border: r.split ? "4px dashed #74459f" : "2px solid #e4cd74", borderRadius: 6, padding: "8px 22px" }}><b>{r.verdict}</b> {r.why}</p>
              </> : cols.map((c, j) => <Tally key={c} label={c} value={v[`${i}:${j}`] ?? 0} onChange={(n) => setV((p) => ({ ...p, [`${i}:${j}`]: n }))} />)}
            </div>
            <Btn on={o} style={{ flex: "none", padding: "14px 22px" }} onClick={() => setOpen((p) => ({ ...p, [i]: !o }))}>{o ? "닫기" : "해설"}</Btn>
          </div>
        );
      })}
    </div>
  );
}

/** 낱말마다 누르면 밑줄이 그어지는 글 */
export function UnderWords({ id, text, size = 46 }: { id: string; text: string; size?: number }) {
  const [on, setOn] = useBoard<Record<number, boolean>>(`uw:${id}`, {});
  return <p style={{ display: "flex", flexWrap: "wrap", gap: "8px 6px" }}>{text.split(/\s+/).filter(Boolean).map((w, i) => (
    <button key={i} type="button" aria-pressed={!!on[i]} onClick={() => setOn((p) => ({ ...p, [i]: !p[i] }))} style={{ fontSize: size, fontWeight: on[i] ? 700 : 500, lineHeight: 1.2, minHeight: 66, padding: "4px 8px", borderBottom: `9px solid ${on[i] ? "#c93a22" : "transparent"}`, background: on[i] ? "#ffe27a" : "transparent" }}>{w}</button>))}</p>;
}
/** 들은 문장을 받아 적고, [밑줄 긋기]를 켜면 낱말을 눌러 밑줄을 긋는다. 펜으로 써도 된다 */
export function UnderMemo({ id, labels, h = 150, size = 42, children }: { id: string; /** 단추 옆에 놓을 것 */ children?: ReactNode; labels: string[]; h?: number; size?: number }) {
  const [v, setV] = useBoard<string[]>(`um:${id}`, labels.map(() => ""));
  const [mode, setMode] = useBoard(`umm:${id}`, false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {labels.map((l, i) => (
        <div key={l} style={{ display: "flex", gap: 20, alignItems: "stretch" }}>
          <b style={{ flex: "none", width: 130, fontSize: 34, display: "grid", placeItems: "center", background: "var(--unit)", color: "#fff", borderRadius: 6 }}>{l}</b>
          {mode ? <div style={{ flex: 1, minHeight: h, background: "#fff", border: "3px dashed #1d2b24", borderRadius: 6, padding: "12px 20px" }}>{v[i].trim() ? <UnderWords id={`${id}${i}`} text={v[i]} size={size} /> : <span className="hv-mute">적은 글이 없다. 펜으로 쓴 글은 펜으로 밑줄을 긋는다.</span>}</div>
            : <label className="hv-memo" style={{ flex: 1 }}><textarea aria-label={`${l} 문장`} value={v[i]} onChange={(e) => setV((p) => p.map((x, j) => (j === i ? e.target.value : x)))} style={{ height: h, fontSize: size, display: "block" }} placeholder="들은 문장을 펜으로 쓰거나, 눌러서 자판으로 쓴다" spellCheck={false} /></label>}
        </div>
      ))}
      <div style={{ display: "flex", gap: 16 }}><Btn on={mode} onClick={() => setMode(!mode)}>{mode ? "문장 고치기" : "낱말 눌러 밑줄 긋기"}</Btn>{children}</div>
    </div>
  );
}

/** 셋, 둘, 하나, 들기! */
export function Count321({ h = 260, go = "들기!" }: { h?: number; go?: string }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => { if (n === null || n === 0) return; const t = setTimeout(() => setN(n - 1), 900); return () => clearTimeout(t); }, [n]);
  if (n === null) return <Btn big kind="fill" style={{ height: h, fontSize: 64 }} onClick={() => setN(3)}>셋, 둘, 하나</Btn>;
  return <button type="button" aria-live="assertive" onClick={() => n === 0 && setN(null)} style={{ height: h, borderRadius: 10, border: "6px solid #1d2b24", background: n ? "#fff" : "#ffe27a", fontSize: n ? h * 0.72 : h * 0.55, fontWeight: 700, lineHeight: 1, width: "100%" }}>{n || go}</button>;
}

/** 끝에서 둘째 장. 다음 시간의 나에게 */
export function LastLine({ q, after, children, size = 62 }: { q: ReactNode; after: ReactNode; children?: ReactNode; size?: number }) {
  return (
    <Page title="다음 시간의 나에게" center={!children}>
      <p className="hv-exit-q" style={{ fontSize: size, padding: children ? "12px 44px" : "60px 56px" }}>{q}</p>
      {children}
      <Step n={1}><p className="hv-exit-a" style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: children ? "4px 44px" : "36px 56px" }}>{after}</p></Step>
    </Page>
  );
}
/** 마지막 장. 다음 시간 예고 */
export function NextTime({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <div className="hv-cover"><div className="hv-cover-t"><p className="hv-cover-u">다음 시간</p><h1>{title}</h1><p style={{ fontSize: 56, lineHeight: 1.6 }}>{children}</p></div></div>;
}
/** 처음 showSec 초만 보이는 예시. 같은 차시의 Timer(id, sec)를 읽는다. 단추로 언제든 가리고 다시 연다 */
export function TimedExample({ timer, sec, showSec = 60, children }: { timer: string; sec: number; showSec?: number; children: ReactNode }) {
  const [st] = useBoard<{ end: number | null; left: number }>(`timer:${timer}`, { end: null, left: sec }, true);
  const [force, setForce] = useBoard<boolean | null>("exam", null);
  const [, tick] = useState(0);
  useEffect(() => { if (!st.end) return; const t = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(t); }, [st.end]);
  const left = st.end ? (st.end - Date.now()) / 1000 : st.left;
  const show = force ?? left > sec - showSec;
  return <div style={{ minHeight: 230 }}><Btn on={show} onClick={() => setForce(!show)}>{show ? "예시 가리기" : "예시 보기"}</Btn>{show && <div className="hv-hint-b" style={{ fontSize: 40, marginTop: 16 }}>{children}</div>}</div>;
}
