import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Btn, Flap, Memo } from "../kit";
import { useBoard } from "../store";

/* 3차시 출석 앱 재 보기. [시작]을 누른 때부터 "출석 완료"가 뜰 때까지 잰다. 일부러 늦추는 기다림은 넣지 않는다. */
export type App = "a" | "b";
type Rec = { t: number; said?: boolean };
type Recs = Record<App, (Rec | null)[]>;
const NONE: Recs = { a: [null, null, null], b: [null, null, null] };
export const useRecs = () => useBoard<Recs>("attend", NONE, true);
const NAME = { a: "가 앱", b: "나 앱" };
const STEPS: Record<App, string[]> = { a: ["앱 열기", "아이디", "비밀번호", "알림 닫기", "통계 넘기기", "출석 누르기"], b: ["출석 누르기"] };
export const mid = (r: (Rec | null)[]) => { const v = r.filter((x): x is Rec => !!x).map((x) => x.t).sort((p, q) => p - q); return v.length ? (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2) : null; };
const f1 = (n: number) => n.toFixed(1);

/* ── 휴대폰 틀과 화면 ── */
const INK = "#1d2b24";
export function Phone({ children, w = 470, h = 752, bg = "#fff", label }: { children?: ReactNode; w?: number; h?: number; bg?: string; label?: string }) {
  return <div role="group" aria-label={label} style={{ width: w, height: h, flex: "none", background: INK, borderRadius: 46, padding: 16 }}><div style={{ height: "100%", background: bg, borderRadius: 32, overflow: "hidden", position: "relative", display: "flex", flexDirection: "column" }}>{children}</div></div>;
}
const ICON: Record<string, ReactNode> = {
  시계: <><circle cx={32} cy={32} r={24} /><path d="M32 18v15l10 7" /></>,
  메모: <><rect x={13} y={9} width={38} height={46} rx={4} /><path d="M21 22h22M21 32h22M21 42h13" /></>,
  출석: <><circle cx={26} cy={21} r={11} /><path d="M7 54c0-12 8-18 19-18 5 0 9 1 12 4M38 48l7 7 13-15" /></>,
  사진: <><rect x={8} y={13} width={48} height={38} rx={4} /><circle cx={22} cy={26} r={5} /><path d="M10 48l15-13 10 8 9-9 11 11" /></>,
};
const Ico = ({ n, s = 92 }: { n: string; s?: number }) => <svg viewBox="0 0 64 64" width={s} height={s} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICON[n]}</svg>;
const Graph = ({ h }: { h: number }) => <div aria-hidden style={{ height: h, display: "flex", alignItems: "flex-end", gap: 18, justifyContent: "center", borderBottom: `4px solid ${INK}` }}>{[60, 85, 45, 95, 70].map((x, i) => <i key={i} style={{ width: 44, height: `${x}%`, background: ["#1f66a8", "#74459f", "#1b7355", "#c93a22", "#1f66a8"][i] }} />)}</div>;
/** 겉모습만 보이는 그림. 눌러도 움직이지 않는다 */
export function Still({ app, w = 380, h = 752 }: { app: App; w?: number; h?: number }) {
  if (app === "b") return <Phone w={w} h={h} label="나 앱 화면. 출석 단추 하나"><div style={{ flex: 1, display: "grid", placeItems: "center" }}><div style={{ width: "78%", height: 210, borderRadius: 16, background: INK, color: "#fff", fontSize: 72, fontWeight: 700, display: "grid", placeItems: "center" }}>출석</div></div></Phone>;
  const box: CSSProperties = { borderRadius: 14, padding: "12px 20px", fontSize: 32, fontWeight: 700 };
  return <Phone w={w} h={h} bg="#eef4fb" label="가 앱 화면. 로그인, 알림, 통계 그래프, 출석 단추">
    <div style={{ background: "#1f66a8", color: "#fff", padding: "22px 24px", fontSize: 38, fontWeight: 700, display: "flex", justifyContent: "space-between" }}>출석<span style={{ fontSize: 28, alignSelf: "center" }}>관리자</span></div>
    <div style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ ...box, background: "#fff", border: "3px solid #1f66a8", display: "flex", justifyContent: "space-between" }}>로그인<span style={{ color: "#1f66a8" }}>●●●●</span></div>
      <div style={{ ...box, background: "#ffe27a" }}>알림<p style={{ fontSize: 28, fontWeight: 500 }}>새 기능이 추가되었습니다</p></div>
      <div style={{ ...box, background: "#fff", border: "3px solid #bccdc3", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>통계<Graph h={Math.min(150, h - 596)} /></div>
      <div style={{ ...box, background: "#c93a22", color: "#fff", textAlign: "center", fontSize: 46 }}>출석</div>
    </div></Phone>;
}
const wiggle = (e: HTMLElement) => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) e.animate([{ transform: "translateX(0)" }, { transform: "translateX(-12px)" }, { transform: "translateX(12px)" }, { transform: "translateX(0)" }], { duration: 90, iterations: 3 }); };

function Pad({ code, secret, note, go, ok, bad }: { code: string; secret?: boolean; note: string; go: string; ok: () => void; bad: () => void }) {
  const [v, setV] = useState(""); const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const tap = (k: string) => { setMsg(""); setV((x) => (k === "지움" ? x.slice(0, -1) : x.length < 4 ? x + k : x)); };
  const send = () => { if (v === code) return ok(); setV(""); setMsg(secret ? "비밀번호가 달라요" : "아이디를 다시 확인하세요"); if (box.current) wiggle(box.current); bad(); };
  const key: CSSProperties = { minHeight: 84, fontSize: 42, padding: 0 };
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "26px 22px 22px", gap: 14 }}>
    <p style={{ fontSize: 34, fontWeight: 700, textAlign: "center" }}>연습용 {secret ? "비밀번호" : "아이디"} {code}</p>
    <div ref={box} style={{ display: "flex", gap: 12, justifyContent: "center" }}>{[0, 1, 2, 3].map((i) => <span key={i} style={{ width: 78, height: 84, border: `4px solid ${msg ? "#c93a22" : INK}`, borderRadius: 10, display: "grid", placeItems: "center", fontSize: 48, fontWeight: 700 }}>{v[i] ? (secret ? "●" : v[i]) : ""}</span>)}</div>
    <p role="status" style={{ fontSize: msg ? 32 : 28, fontWeight: msg ? 700 : 500, color: msg ? "#c93a22" : "#41574b", textAlign: "center", minHeight: 44 }}>{msg || note}</p>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: "auto" }}>
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "지움", "0"].map((k) => <Btn key={k} onClick={() => tap(k)} style={k === "지움" ? { ...key, fontSize: 34 } : key}>{k}</Btn>)}
      <Btn kind="fill" onClick={send} style={{ ...key, fontSize: 34 }}>{go}</Btn>
    </div>
  </div>;
}
function Screen({ app, step, next, miss }: { app: App; step: number; next: () => void; miss: () => void }) {
  if (app === "b" || step === 5) return <div style={{ flex: 1, display: "flex", alignItems: "flex-end", padding: 30, paddingBottom: 110 }}><button type="button" onClick={next} style={{ width: "100%", height: 300, borderRadius: 20, background: INK, color: "#fff", fontSize: 96, fontWeight: 700 }}>출석</button></div>;
  if (step === 0) return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, padding: "230px 26px 30px" }}>{Object.keys(ICON).map((n) => <button key={n} type="button" onClick={(e) => { if (n === "출석") next(); else { wiggle(e.currentTarget); miss(); } }} style={{ background: "#e7eef6", borderRadius: 24, fontSize: 36, fontWeight: 700, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}><Ico n={n} />{n}</button>)}</div>;
  if (step === 1) return <Pad key="id" code="0318" note="실제 번호를 넣지 않는다" go="다음" ok={next} bad={miss} />;
  if (step === 2) return <Pad key="pw" code="2580" secret note="실제 비밀번호를 넣지 않는다" go="로그인" ok={next} bad={miss} />;
  if (step === 3) return <div style={{ flex: 1, background: "#8c9b93", display: "flex", alignItems: "flex-end", padding: "0 22px 90px" }}><div style={{ background: "#fff", borderRadius: 18, width: "100%", minHeight: 370, padding: 20, display: "flex", flexDirection: "column" }}><Btn onClick={next} style={{ alignSelf: "flex-end" }}>닫기</Btn><p style={{ fontSize: 34, fontWeight: 700, marginTop: 22 }}>알림</p><p style={{ fontSize: 40, lineHeight: 1.4, marginTop: 10 }}>새 기능이 추가되었습니다</p></div></div>;
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px 26px 30px", gap: 34 }}><p style={{ fontSize: 40, fontWeight: 700 }}>이번 달 나의 출석</p><Graph h={360} /><Btn onClick={next} style={{ marginTop: "auto", minHeight: 100, fontSize: 40 }}>건너뛰기</Btn></div>;
}

/* ── 기록 고치기 ── */
function Editor({ app, i, close }: { app: App; i: number; close: () => void }) {
  const [recs, setRecs] = useRecs();
  const cur = recs[app][i];
  const [v, setV] = useState(cur ? f1(cur.t) : ""); const [fresh, setFresh] = useState(true); const [said, setSaid] = useState(!!cur?.said);
  const save = (r: Rec | null) => { setRecs((p) => ({ ...p, [app]: p[app].map((x, j) => (j === i ? r : x)) })); close(); };
  const tap = (k: string) => { setFresh(false); const b = fresh ? "" : v; if (k === "지움") setV(v.slice(0, -1)); else if (k === "." ? b && !b.includes(".") : /^\d{0,3}(\.\d?)?$/.test(b + k)) setV(b + k); };
  const n = Number(v), good = v !== "" && n > 0 && n < 1000;
  return <div role="dialog" aria-label="기록 고치기" style={{ position: "absolute", inset: 0, background: "rgba(23,64,47,.72)", zIndex: 15, display: "grid", placeItems: "center" }}>
    <div style={{ width: 800, background: "#fff", border: `5px solid ${INK}`, borderRadius: 14, padding: 30, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><b style={{ fontSize: 44 }}>{NAME[app]} {i + 1}번째</b><b style={{ fontSize: 88, lineHeight: 1.1, borderBottom: `5px solid ${INK}`, minWidth: 300, textAlign: "right", background: fresh && v ? "#ffe27a" : undefined }}>{v || "\u00a0"}<span style={{ fontSize: 40 }}> 초</span></b></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>{["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "지움"].map((k) => <Btn key={k} onClick={() => tap(k)} style={{ minHeight: 88, fontSize: 42, padding: 0 }}>{k}</Btn>)}</div>
      <div style={{ display: "flex", gap: 12 }}><Btn on={said} onClick={() => setSaid(!said)}>{said ? "말로 함 표시됨" : "말로 함"}</Btn><Btn disabled={!cur} onClick={() => save(null)}>이 칸 비우기</Btn></div>
      <div style={{ display: "flex", gap: 12 }}><Btn onClick={close} style={{ flex: 1, minHeight: 92 }}>그만두기</Btn><Btn kind="fill" disabled={!good} onClick={() => save({ t: Math.round(n * 10) / 10, said })} style={{ flex: 2, minHeight: 92, fontSize: 42 }}>넣기</Btn></div>
    </div></div>;
}
const slotTxt = (r: Rec | null) => (r ? f1(r.t) : "");

/* ── 재기 ── */
type Run = { ph: "ready" | "running" | "done"; t0: number; end: number; step: number; at: number[]; miss: number[]; slot: number };
const R0: Run = { ph: "ready", t0: 0, end: 0, step: 0, at: [], miss: [], slot: -1 };
export function Measure({ app }: { app: App }) {
  const names = STEPS[app];
  const [recs, setRecs] = useRecs();
  const [run, setRun] = useBoard<Run>("run", R0);
  const [bak, setBak] = useBoard<(Rec | null)[] | null>("bak", null);
  const [edit, setEdit] = useState<number | null>(null);
  const [, setSp] = useSearchParams();
  const [, tick] = useState(0);
  useEffect(() => { if (run.ph !== "running") return; const t = setInterval(() => tick((x) => x + 1), 100); return () => clearInterval(t); }, [run.ph]);
  const my = recs[app], free = my.findIndex((x) => !x), full = free < 0, two = my.filter(Boolean).length >= 2;
  const put = (r: (Rec | null)[]) => setRecs((p) => ({ ...p, [app]: r }));
  const sec = run.ph === "ready" ? 0 : ((run.ph === "done" ? run.end : Date.now()) - run.t0) / 1000;
  const start = () => { setBak(null); setRun({ ...R0, ph: "running", t0: Date.now(), miss: names.map(() => 0) }); };
  const next = () => {
    const now = Date.now(), at = [...run.at, now];
    if (run.step < names.length - 1) return setRun({ ...run, step: run.step + 1, at });
    setRun({ ...run, ph: "done", end: now, at, slot: free });
    if (free >= 0) put(my.map((x, j) => (j === free ? { t: Math.max(0.1, Math.round((now - run.t0) / 100) / 10) } : x)));
  };
  const miss = () => setRun((r) => ({ ...r, miss: r.miss.map((x, j) => (j === r.step ? x + 1 : x)) }));
  const wipe = (r: (Rec | null)[]) => { setBak(my); put(r); setRun(R0); };
  const split = (i: number) => (run.at[i] - (i ? run.at[i - 1] : run.t0)) / 1000;
  const top = run.ph === "done" ? Math.max(...names.map((_, i) => split(i))) : 1;
  const who = Math.min(3, free + 1), toB = app === "a" && recs.b.every((x) => !x);
  return (
    <div style={{ flex: 1, display: "flex", gap: 46, minHeight: 0 }}>
      <div style={{ flex: "0 0 520px", display: "flex", flexDirection: "column", gap: 12 }}>
        <p style={{ fontSize: 40, fontWeight: 700, minHeight: 58 }}>{run.ph === "ready" ? (app === "a" ? "여섯 단계. 무엇이 나올까?" : "한 단계. 무엇이 나올까?") : run.ph === "running" ? `지금 ${run.step + 1}단계` : app === "a" ? "어디서 멈칫했나?" : "한 단계로 끝났다"}</p>
        {names.map((n, i) => { const past = run.at.length > i, now = run.ph === "running" && run.step === i; return (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 18, minHeight: 96, padding: "8px 18px", borderRadius: 8, background: now ? "#ffe27a" : past ? "#fff" : "transparent", border: now ? `4px solid ${INK}` : past ? "2px solid #bccdc3" : "4px dashed #9db3a7", flex: app === "b" ? "none" : undefined }}>
            <b className="hv-num" style={{ fontSize: 34, background: past || now ? undefined : "#7d9287" }}>{i + 1}</b>
            <div style={{ flex: 1, minWidth: 0 }}><p style={{ fontSize: 34, fontWeight: 700, display: "flex", justifyContent: "space-between" }}><span>{past || now ? n : ""}</span>{past && <span>{f1(split(i))}초</span>}</p>
              {run.ph === "done" && <div style={{ display: "flex", alignItems: "center", gap: 12 }}><i style={{ height: 14, flex: "none", width: `${Math.max(3, (split(i) / top) * (run.miss[i] ? 52 : 100))}%`, background: "var(--unit)" }} />{run.miss[i] > 0 && <span style={{ fontSize: 28, lineHeight: 1.1, whiteSpace: "nowrap" }}>잘못 누름 {run.miss[i]}번</span>}</div>}</div>
          </div>); })}
        {app === "b" && <Memo id="worry" shared label="편했나? 불안한 점은?" h={330} size={40} />}
      </div>
      <Phone label={`${NAME[app]} 연습 화면`} bg={run.ph === "ready" ? "#cfdad4" : "#fff"}>
        {run.ph === "ready" && <div style={{ flex: 1, display: "grid", placeItems: "center", textAlign: "center", fontSize: 40, fontWeight: 700, padding: 30 }}>{full ? "세 번을 다 쟀다" : <>“시작” 하면<br />눌러 주세요</>}</div>}
        {run.ph === "running" && <Screen app={app} step={run.step} next={next} miss={miss} />}
        {run.ph === "done" && <div role="status" style={{ flex: 1, background: "#dcefe4", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}><svg width={150} height={150} viewBox="0 0 64 64" aria-hidden><circle cx={32} cy={32} r={29} fill="#1b7355" /><path d="M18 33l10 10 19-21" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg><b style={{ fontSize: 62 }}>출석 완료</b><b style={{ fontSize: 88 }}>{f1(sec)}초</b></div>}
      </Phone>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ background: run.ph === "running" ? "#fff6d0" : "#fff", border: `4px solid ${INK}`, borderRadius: 10, textAlign: "center", padding: "10px 0 16px" }}><p style={{ fontSize: 34, fontWeight: 700 }}>{run.ph === "ready" ? (full ? "기록이 다 찼다" : `${who}번째 사람`) : run.ph === "running" ? "재는 중" : "멈췄다"}</p><output style={{ fontSize: 190, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{f1(Math.floor(sec * 10 + (run.ph === "done" ? 0.5 : 0)) / 10)}</output><span style={{ fontSize: 56, fontWeight: 700 }}> 초</span></div>
        {run.ph === "running" ? <Btn big onClick={() => setRun(R0)}>멈추고 다시 재기</Btn>
          : run.ph === "done" && !full ? <div style={{ display: "flex", gap: 12 }}><Btn big kind={two ? undefined : "fill"} onClick={() => { setBak(null); setRun(R0); }} style={{ flex: 1, padding: "14px 8px" }}>{two ? "한 명 더" : "다음 사람"}</Btn>{two && <Btn big kind="fill" onClick={() => setSp({ s: toB ? "7" : "8" }, { replace: true })} style={{ flex: 1.4, padding: "14px 8px" }}>{toB ? "나 앱 재기" : "기록 보기"}</Btn>}</div>
          : full ? <Btn big kind="fill" onClick={() => setSp({ s: toB ? "7" : "8" }, { replace: true })}>{toB ? "나 앱 재기" : "기록 보기"}</Btn>
          : <Btn big kind="red" onClick={start}>시작</Btn>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>{my.map((r, i) => <button key={i} type="button" disabled={run.ph === "running"} aria-label={`${i + 1}번째 기록 고치기`} onClick={() => setEdit(i)} style={{ opacity: 1, height: 170, borderRadius: 8, border: r ? `4px solid ${INK}` : "4px dashed #7d9287", background: run.ph === "done" && run.slot === i ? "#ffe27a" : "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 30 }}>{i + 1}번째</span><b style={{ fontSize: 58, lineHeight: 1.2 }}>{r ? slotTxt(r) : "-"}</b>{r?.said && <span style={{ fontSize: 28, lineHeight: 1.1 }}>말로 함</span>}</button>)}</div>
        <p style={{ fontSize: 28 }}>기록 칸을 누르면 숫자를 고칠 수 있다.</p>
        <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
          {bak ? <Btn onClick={() => { put(bak); setBak(null); }} style={{ flex: 1 }}>지운 것 되살리기</Btn> : <>
            <Btn disabled={run.ph !== "done" || run.slot < 0 || !my[run.slot]} onClick={() => wipe(my.map((x, j) => (j === run.slot ? null : x)))} style={{ flex: 1.4, padding: "14px 10px" }}>이번 기록 지우기</Btn>
            <Btn disabled={run.ph === "running" || my.every((x) => !x)} onClick={() => wipe([null, null, null])} style={{ flex: 1, padding: "14px 10px" }}>처음부터</Btn></>}
        </div>
      </div>
      {edit !== null && <Editor app={app} i={edit} close={() => { setEdit(null); setBak(null); }} />}
    </div>
  );
}

/* ── 기록 표 ── */
export function RecordTable() {
  const [recs] = useRecs();
  const [edit, setEdit] = useState<[App, number] | null>(null);
  const m = { a: mid(recs.a), b: mid(recs.b) };
  const n = [...recs.a, ...recs.b].filter(Boolean).length;
  const all = (x: number | null) => (x === null ? null : (x * 18) / 60);
  const mx = Math.max(all(m.a) ?? 0, all(m.b) ?? 0, 0.1);
  const head: CSSProperties = { fontSize: 34, fontWeight: 700, textAlign: "center" };
  return <>
    <div style={{ display: "grid", gridTemplateColumns: "210px 1fr 1fr 1fr 1.25fr", gap: 14, alignItems: "center" }}>
      {["", "1번째", "2번째", "3번째", Math.max(recs.a.filter(Boolean).length, recs.b.filter(Boolean).length) > 2 ? "가운데 값" : "가운데 값"].map((h, i) => <span key={i} style={head}>{h}</span>)}
      {(["a", "b"] as App[]).map((app) => [
        <b key={app} style={{ fontSize: 52 }}>{NAME[app]}</b>,
        ...recs[app].map((r, i) => <button key={app + i} type="button" aria-label={`${NAME[app]} ${i + 1}번째 기록 고치기`} onClick={() => setEdit([app, i])} style={{ height: 150, borderRadius: 8, background: "#fff", border: r ? `3px solid ${INK}` : "3px dashed #7d9287", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>{r ? <b style={{ fontSize: 68, lineHeight: 1.15 }}>{f1(r.t)}<span style={{ fontSize: 34 }}> 초</span></b> : <span style={{ fontSize: 36, color: "#41574b" }}>아직 없음</span>}{r?.said && <span style={{ fontSize: 28 }}>말로 함</span>}</button>),
        <div key={app + "m"} style={{ height: 150, borderRadius: 8, background: "#ffe27a", border: `5px solid ${INK}`, display: "grid", placeItems: "center" }}>{m[app] === null ? <span style={{ fontSize: 36 }}>아직 없음</span> : <b style={{ fontSize: 84, lineHeight: 1 }}>{f1(m[app]!)}<span style={{ fontSize: 38 }}> 초</span></b>}</div>,
      ])}
    </div>
    <Flap id="line18" label="부원 18명이 한 대로 차례차례 하면?" size={52} style={{ flex: 1 }}>
      <div style={{ width: "100%", textAlign: "left", display: "flex", flexDirection: "column", gap: 10 }}>
        <p style={{ fontSize: 34, fontWeight: 700 }}>18명이 한 대로 차례차례 하면</p>
        {(["a", "b"] as App[]).map((app) => { const x = all(m[app]); return <div key={app} style={{ display: "flex", alignItems: "center", gap: 22 }}><b style={{ fontSize: 42, width: 130 }}>{NAME[app]}</b>{x !== null && <div style={{ width: 1000, height: 50 }}><i style={{ display: "block", height: "100%", width: `${Math.max(1, (x / mx) * 100)}%`, background: app === "a" ? "var(--unit)" : "#1b7355" }} /></div>}<b style={{ fontSize: x === null ? 38 : 56, lineHeight: 1.1 }}>{x === null ? "아직 없음" : `약 ${f1(x)}분`}</b></div>; })}
      </div>
    </Flap>
    <p style={{ fontSize: 32 }}>{n ? `오늘 우리 반에서 ${["", "한", "두", "세", "네", "다섯", "여섯"][n]} 번 잰 값. ` : ""}칸을 누르면 숫자를 고칠 수 있다.</p>
    {edit && <Editor app={edit[0]} i={edit[1]} close={() => setEdit(null)} />}
  </>;
}
