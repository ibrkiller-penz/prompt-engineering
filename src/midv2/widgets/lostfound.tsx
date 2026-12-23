import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Btn, Flap, Memo } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";

/* 3차시 분실물 앱 재 보기. 두 앱 모두 휴대전화 첫 화면에서 시작해 사진 목록에 우산이 보일 때까지 잰다. 일부러 늦추는 기다림은 넣지 않는다. */
export type App = "a" | "b";
type Rec = { t: number; said?: boolean };
type Recs = Record<App, (Rec | null)[]>;
const NONE: Recs = { a: [null, null, null], b: [null, null, null] };
export const useRecs = () => useBoard<Recs>("lost", NONE, true);
const NAME = { a: "가 앱", b: "나 앱" };
export const STEPS: Record<App, string[]> = { a: ["앱 열기", "아이디", "비밀번호", "출석 도장 창 닫기", "오늘의 명언 넘기기", "분실물 보기"], b: ["앱 열기"] };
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
  분실물: <><path d="M8 24l24-12 24 12v28H8z" /><path d="M8 24h48M32 24v10" /><path d="M25 34h14v8H25z" /></>,
  사진: <><rect x={8} y={13} width={48} height={38} rx={4} /><circle cx={22} cy={26} r={5} /><path d="M10 48l15-13 10 8 9-9 11 11" /></>,
};
const THING: Record<string, ReactNode> = {
  체육복: <path d="M22 12l-14 9 6 11 6-3v23h24V29l6 3 6-11-14-9c-3 6-17 6-20 0z" />,
  필통: <><rect x={6} y={22} width={52} height={24} rx={8} /><path d="M6 32h52M46 32v7" /></>,
  물병: <><path d="M25 8h14v8H25zM22 16h20v36a5 5 0 0 1-5 5H27a5 5 0 0 1-5-5z" /><path d="M22 30h20" /></>,
  우산: <><path d="M6 33a26 24 0 0 1 52 0c-5-5-12-5-17 0-5-5-13-5-18 0-5-5-12-5-17 0zM32 9V5M32 30v21a6 6 0 0 1-12 0" /></>,
  이어폰: <><path d="M12 40V32a20 20 0 0 1 40 0v8" /><rect x={7} y={36} width={11} height={18} rx={5} /><rect x={46} y={36} width={11} height={18} rx={5} /></>,
};
/** 분실물 사진 목록. found 면 우산에 테를 두른다 */
function Shelf({ found, size = 96, fs = 32 }: { found?: boolean; size?: number; fs?: number }) {
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "1fr", gap: 14, minHeight: 0 }}>{["체육복", "우산", "필통", "물병", "이어폰", "체육복"].map((n, i) => { const on = found && n === "우산"; return <div key={i} style={{ background: on ? "#ffe27a" : "#eef3f0", border: on ? `7px solid ${INK}` : "3px solid #bccdc3", borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, fontSize: fs, fontWeight: 700 }}><svg viewBox="0 0 64 64" width={size} height={size} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{THING[n]}</svg>{n}</div>; })}</div>;
}
const Ico = ({ n, s = 92 }: { n: string; s?: number }) => <svg viewBox="0 0 64 64" width={s} height={s} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICON[n]}</svg>;
/** 겉모습만 보이는 그림. 눌러도 움직이지 않는다 */
export function Still({ app, w = 380, h = 752 }: { app: App; w?: number; h?: number }) {
  if (app === "b") return <Phone w={w} h={h} label="나 앱 화면. 분실물 사진 목록"><div style={{ flex: 1, minHeight: 0, padding: 20, display: "flex", flexDirection: "column", gap: 14 }}><p style={{ fontSize: 38, fontWeight: 700 }}>분실물</p><Shelf size={80} /></div></Phone>;
  const box: CSSProperties = { borderRadius: 14, padding: "12px 20px", fontSize: 32, fontWeight: 700 };
  return <Phone w={w} h={h} bg="#eef4fb" label="가 앱 화면. 로그인, 출석 도장, 오늘의 명언, 분실물 보기 단추">
    <div style={{ background: "#1f66a8", color: "#fff", padding: "20px 24px", fontSize: 38, fontWeight: 700 }}>분실물 찾기</div>
    <div style={{ flex: 1, minHeight: 0, padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ ...box, background: "#fff", border: "3px solid #1f66a8", display: "flex", justifyContent: "space-between" }}>로그인<span style={{ color: "#1f66a8" }}>●●●●</span></div>
      <div style={{ ...box, background: "#ffe27a" }}>출석 도장<Stamps n={3} s={40} /></div>
      <div style={{ ...box, background: "#e9def3", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>오늘의 명언<p style={{ fontSize: 32, fontWeight: 500, lineHeight: 1.35 }}>천 리 길도<br />한 걸음부터</p></div>
      <div style={{ ...box, background: "#c93a22", color: "#fff", textAlign: "center", fontSize: 42 }}>분실물 보기</div>
    </div></Phone>;
}
const Stamps = ({ n, s }: { n: number; s: number }) => <span aria-hidden style={{ display: "flex", gap: 10, marginTop: 8 }}>{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ width: s, height: s, borderRadius: "50%", border: `4px solid ${i < n ? "#c93a22" : "#9db3a7"}`, background: i < n ? "#c93a22" : "#fff" }} />)}</span>;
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
function Screen({ step, next, miss }: { step: number; next: () => void; miss: () => void }) {
  if (step === 0) return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, padding: "230px 26px 30px" }}>{Object.keys(ICON).map((n) => <button key={n} type="button" onClick={(e) => { if (n === "분실물") next(); else { wiggle(e.currentTarget); miss(); } }} style={{ background: "#e7eef6", borderRadius: 24, fontSize: 36, fontWeight: 700, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}><Ico n={n} />{n}</button>)}</div>;
  if (step === 1) return <Pad key="id" code="0407" note="진짜 번호를 넣지 않는다" go="다음" ok={next} bad={miss} />;
  if (step === 2) return <Pad key="pw" code="3691" secret note="진짜 비밀번호를 넣지 않는다" go="로그인" ok={next} bad={miss} />;
  if (step === 3) return <div style={{ flex: 1, background: "#8c9b93", display: "flex", alignItems: "flex-end", padding: "0 22px 90px" }}><div style={{ background: "#fff", borderRadius: 18, width: "100%", minHeight: 400, padding: 20, display: "flex", flexDirection: "column" }}><Btn onClick={next} style={{ alignSelf: "flex-end" }}>닫기</Btn><p style={{ fontSize: 40, fontWeight: 700, marginTop: 16 }}>출석 도장 3일째!</p><Stamps n={3} s={58} /><p style={{ fontSize: 36, lineHeight: 1.4, marginTop: 20 }}>내일도 와서 도장을 받으세요</p></div></div>;
  if (step === 4) return <div style={{ flex: 1, background: "#e9def3", display: "flex", flexDirection: "column", padding: "50px 30px 30px" }}><p style={{ fontSize: 36, fontWeight: 700 }}>오늘의 명언</p><p style={{ flex: 1, display: "grid", alignContent: "center", fontSize: 62, fontWeight: 700, lineHeight: 1.4 }}>천 리 길도<br />한 걸음부터</p><Btn onClick={next} style={{ minHeight: 100, fontSize: 40 }}>넘기기</Btn></div>;
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 26, padding: "30px 30px 110px" }}><p style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.4 }}>무엇을 찾으세요?</p><button type="button" onClick={next} style={{ width: "100%", height: 260, borderRadius: 20, background: INK, color: "#fff", fontSize: 64, fontWeight: 700 }}>분실물 보기</button></div>;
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
  const my = recs[app], free = my.findIndex((x) => !x), full = free < 0;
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
        {app === "b" && <Memo id="worry" shared label="편했나? 불안한 점은?" h={400} size={40} />}
      </div>
      <Phone label={`${NAME[app]} 연습 화면`} bg={run.ph === "ready" ? "#cfdad4" : "#fff"}>
        {run.ph === "ready" && <div style={{ flex: 1, display: "grid", placeItems: "center", textAlign: "center", fontSize: 40, fontWeight: 700, padding: 30 }}>{full ? "세 번을 다 쟀다" : <>잃어버린 우산을<br />찾아 주세요</>}</div>}
        {run.ph === "running" && <Screen step={run.step} next={next} miss={miss} />}
        {run.ph === "done" && <div role="status" style={{ flex: 1, minHeight: 0, background: "#fff", display: "flex", flexDirection: "column", padding: 18, gap: 14 }}><b style={{ fontSize: 40, textAlign: "center" }}>우산을 찾았다, {f1(sec)}초</b><Shelf found /></div>}
      </Phone>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ background: run.ph === "running" ? "#fff6d0" : "#fff", border: `4px solid ${INK}`, borderRadius: 10, textAlign: "center", padding: "10px 0 16px" }}><p style={{ fontSize: 34, fontWeight: 700 }}>{run.ph === "ready" ? (full ? "기록이 다 찼다" : `${who}번째 사람`) : run.ph === "running" ? "재는 중" : "멈췄다"}</p><output style={{ fontSize: 190, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{f1(Math.floor(sec * 10 + (run.ph === "done" ? 0.5 : 0)) / 10)}</output><span style={{ fontSize: 56, fontWeight: 700 }}> 초</span></div>
        {run.ph === "running" ? <Btn big onClick={() => setRun(R0)}>멈추고 다시 재기</Btn>
          : run.ph === "done" && !full ? <Btn big kind="fill" onClick={() => { setBak(null); setRun(R0); }}>다음 사람</Btn>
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
  const all = (x: number | null) => (x === null ? null : Math.floor(600 / x));
  const mx = Math.max(all(m.a) ?? 0, all(m.b) ?? 0, 1);
  const head: CSSProperties = { fontSize: 34, fontWeight: 700, textAlign: "center" };
  return <>
    <div style={{ display: "grid", gridTemplateColumns: "210px 1fr 1fr 1fr 1.25fr", gap: 14, alignItems: "center" }}>
      {["", "1번째", "2번째", "3번째", "가운데 값"].map((h, i) => <span key={i} style={head}>{h}</span>)}
      {(["a", "b"] as App[]).map((app) => [
        <b key={app} style={{ fontSize: 52 }}>{NAME[app]}</b>,
        ...recs[app].map((r, i) => <button key={app + i} type="button" aria-label={`${NAME[app]} ${i + 1}번째 기록 고치기`} onClick={() => setEdit([app, i])} style={{ height: 150, borderRadius: 8, background: "#fff", border: r ? `3px solid ${INK}` : "3px dashed #7d9287", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>{r ? <b style={{ fontSize: 68, lineHeight: 1.15 }}>{f1(r.t)}<span style={{ fontSize: 34 }}> 초</span></b> : <span style={{ fontSize: 36, color: "#41574b" }}>아직 없음</span>}{r?.said && <span style={{ fontSize: 28 }}>말로 함</span>}</button>),
        <div key={app + "m"} style={{ height: 150, borderRadius: 8, background: "#ffe27a", border: `5px solid ${INK}`, display: "grid", placeItems: "center" }}>{m[app] === null ? <span style={{ fontSize: 36 }}>아직 없음</span> : <b style={{ fontSize: 84, lineHeight: 1 }}>{f1(m[app]!)}<span style={{ fontSize: 38 }}> 초</span></b>}</div>,
      ])}
    </div>
    <Flap id="line10" label="휴대전화가 한 대뿐이다. 쉬는 시간 10분에 몇 명이 찾을까?" size={46} style={{ flex: 1 }}>
      <div style={{ width: "100%", textAlign: "left", display: "flex", flexDirection: "column", gap: 10 }}>
        <p style={{ fontSize: 34, fontWeight: 700 }}>쉬는 시간 10분에 한 명씩 차례로 찾으면</p>
        {(["a", "b"] as App[]).map((app) => { const x = all(m[app]); return <div key={app} style={{ display: "flex", alignItems: "center", gap: 22 }}><b style={{ fontSize: 42, width: 130 }}>{NAME[app]}</b>{x !== null && <div style={{ width: 960, height: 50 }}><i style={{ display: "block", height: "100%", width: `${Math.max(1, (x / mx) * 100)}%`, background: app === "a" ? "var(--unit)" : "#1b7355" }} /></div>}<b style={{ fontSize: x === null ? 38 : 56, lineHeight: 1.1 }}>{x === null ? "아직 없음" : `약 ${x}명`}</b></div>; })}
      </div>
    </Flap>
    <p style={{ fontSize: 32 }}>{n ? `오늘 우리 반에서 ${["", "한", "두", "세", "네", "다섯", "여섯"][n]} 번 잰 값. ` : ""}칸을 누르면 숫자를 고칠 수 있다.</p>
    {edit && <Editor app={edit[0]} i={edit[1]} close={() => setEdit(null)} />}
  </>;
}
