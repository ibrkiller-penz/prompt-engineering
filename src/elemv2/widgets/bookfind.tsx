import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Btn, Memo } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";

/* 3차시 책 찾기 화면 재 보기. 『무지개 고양이』가 어디 있는지 나올 때까지 잰다. 일부러 늦추는 기다림은 넣지 않는다. */
export type App = "a" | "b";
type Rec = { t: number; said?: boolean };
type Recs = Record<App, (Rec | null)[]>;
const NONE: Recs = { a: [null, null], b: [null, null] };
export const useRecs = () => useBoard<Recs>("book", NONE, true);
const NAME = { a: "가 화면", b: "나 화면" };
export const STEPS: Record<App, string[]> = { a: ["시작 누르기", "오늘의 퀴즈 닫기", "학년 고르기", "반 고르기", "책 찾기"], b: ["글자 누르기"] };
const f1 = (n: number) => n.toFixed(1);

/* ── 휴대폰 틀과 화면 ── */
const INK = "#1d2b24";
export function Phone({ children, w = 470, h = 752, bg = "#fff", label }: { children?: ReactNode; w?: number; h?: number; bg?: string; label?: string }) {
  return <div role="group" aria-label={label} style={{ width: w, height: h, flex: "none", background: INK, borderRadius: 46, padding: 16 }}><div style={{ height: "100%", background: bg, borderRadius: 32, overflow: "hidden", position: "relative", display: "flex", flexDirection: "column" }}>{children}</div></div>;
}
/** 『무지개 고양이』 책 */
const Book = ({ s = 200 }: { s?: number }) => <svg viewBox="0 0 60 80" width={s * 0.75} height={s} aria-hidden><rect x={3} y={3} width={54} height={74} rx={4} fill="#f6a5c0" stroke={INK} strokeWidth={3} />{["#f2766b", "#ffd35c", "#8ccf9d", "#7db9e8"].map((c, i) => <path key={c} d={`M${10 + i * 4} 38a${20 - i * 4} ${20 - i * 4} 0 0 1 ${40 - i * 8} 0`} fill="none" stroke={c} strokeWidth={4} />)}<path d="M18 48l3 5h18l3-5v14a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" /><circle cx={26} cy={60} r={1.8} fill={INK} /><circle cx={34} cy={60} r={1.8} fill={INK} /></svg>;
const ABC = [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"];
/** 겉모습만 보이는 그림. 눌러도 움직이지 않는다 */
export function Still({ app, w = 380, h = 752 }: { app: App; w?: number; h?: number }) {
  if (app === "b") return <Phone w={w} h={h} label="나 화면. 글자 단추만 있다"><div style={{ flex: 1, minHeight: 0, padding: 20, display: "flex", flexDirection: "column", gap: 14 }}><p style={{ fontSize: 40, fontWeight: 700, textAlign: "center" }}>책 이름 첫 글자</p><div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>{ABC.map((x) => <span key={x} style={{ border: `3px solid ${INK}`, borderRadius: 10, display: "grid", placeItems: "center", fontSize: 44, fontWeight: 700 }}>{x}</span>)}</div></div></Phone>;
  const box: CSSProperties = { borderRadius: 16, padding: "14px 20px", fontSize: 40, fontWeight: 700, textAlign: "center" };
  return <Phone w={w} h={h} bg="#e6f3fb" label="가 화면. 시작 단추, 오늘의 퀴즈, 학년과 반 고르기, 책 찾기">
    <div style={{ background: "#74459f", color: "#fff", padding: "20px 0", fontSize: 44, fontWeight: 700, textAlign: "center" }}>책 찾기 나라</div>
    <div style={{ flex: 1, minHeight: 0, padding: 18, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ ...box, background: "#1b7355", color: "#fff" }}>시작</div>
      <div style={{ ...box, background: "#ffe27a", flex: 1, display: "grid", placeItems: "center" }}><span>오늘의 퀴즈<br /><span style={{ fontSize: 84, lineHeight: 1.1 }}>?</span></span></div>
      <div style={{ display: "flex", gap: 14 }}><div style={{ ...box, flex: 1, background: "#fff", border: "4px solid #1f66a8" }}>학년</div><div style={{ ...box, flex: 1, background: "#fff", border: "4px solid #1f66a8" }}>반</div></div>
      <div style={{ ...box, background: "#c93a22", color: "#fff" }}>책 찾기</div>
    </div></Phone>;
}
const wiggle = (e: HTMLElement) => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) e.animate([{ transform: "translateX(0)" }, { transform: "translateX(-12px)" }, { transform: "translateX(12px)" }, { transform: "translateX(0)" }], { duration: 90, iterations: 3 }); };

function Pick({ title, items, right, next, miss, cols }: { title: string; items: string[]; right: string; next: () => void; miss: () => void; cols: number }) {
  return <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", padding: "34px 24px 26px", gap: 24 }}><p style={{ fontSize: 44, fontWeight: 700, textAlign: "center" }}>{title}</p><div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 12 }}>{items.map((x) => <button key={x} type="button" onClick={(e) => { if (x === right) next(); else { wiggle(e.currentTarget); miss(); } }} style={{ minWidth: 0, border: `4px solid ${INK}`, borderRadius: 14, background: "#fff", fontSize: 50, fontWeight: 700 }}>{x}</button>)}</div></div>;
}
const bigBtn: CSSProperties = { width: "100%", height: 260, borderRadius: 20, background: INK, color: "#fff", fontSize: 76, fontWeight: 700 };
function Screen({ app, step, next, miss }: { app: App; step: number; next: () => void; miss: () => void }) {
  if (app === "b") return <Pick title="책 이름 첫 글자" items={ABC} right="ㅁ" next={next} miss={miss} cols={3} />;
  if (step === 0) return <div style={{ flex: 1, background: "#e6f3fb", display: "flex", flexDirection: "column", justifyContent: "center", gap: 70, padding: 30 }}><p style={{ fontSize: 58, fontWeight: 700, textAlign: "center" }}>책 찾기 나라</p><button type="button" onClick={next} style={{ ...bigBtn, background: "#1b7355" }}>시작</button></div>;
  if (step === 1) return <div style={{ flex: 1, background: "#8c9b93", display: "flex", alignItems: "center", padding: 22 }}><div style={{ background: "#ffe27a", borderRadius: 18, width: "100%", minHeight: 480, padding: 22, display: "flex", flexDirection: "column" }}><Btn onClick={next} style={{ alignSelf: "flex-end" }}>닫기</Btn><p style={{ fontSize: 44, fontWeight: 700, marginTop: 20 }}>오늘의 퀴즈</p><p style={{ fontSize: 48, lineHeight: 1.4, marginTop: 18 }}>다리는 네 개.<br />걷지는 못한다.<br />나는 누구?</p></div></div>;
  if (step === 2) return <Pick key="g" title="몇 학년인가요?" items={["1", "2", "3", "4", "5", "6"]} right="5" next={next} miss={miss} cols={2} />;
  if (step === 3) return <Pick key="c" title="몇 반인가요?" items={["1", "2", "3", "4"]} right="2" next={next} miss={miss} cols={2} />;
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "30px 30px 110px" }}><button type="button" onClick={next} style={bigBtn}>책 찾기</button></div>;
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
  const who = Math.min(2, free + 1), toB = app === "a" && recs.b.every((x) => !x);
  return (
    <div style={{ flex: 1, display: "flex", gap: 46, minHeight: 0 }}>
      <div style={{ flex: "0 0 520px", display: "flex", flexDirection: "column", gap: 12 }}>
        <p style={{ fontSize: 48, fontWeight: 700, minHeight: 70 }}>{run.ph === "ready" ? (app === "a" ? "다섯 번 누른다" : "한 번 누른다") : run.ph === "running" ? `지금 ${run.step + 1}번째` : app === "a" ? "어디서 멈칫했나?" : "한 번에 끝났다"}</p>
        {names.map((n, i) => { const past = run.at.length > i, now = run.ph === "running" && run.step === i; return (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 18, minHeight: 108, padding: "8px 18px", borderRadius: 8, background: now ? "#ffe27a" : past ? "#fff" : "transparent", border: now ? `4px solid ${INK}` : past ? "2px solid #bccdc3" : "4px dashed #9db3a7", flex: app === "b" ? "none" : undefined }}>
            <b className="hv-num" style={{ fontSize: 34, background: past || now ? undefined : "#7d9287" }}>{i + 1}</b>
            <div style={{ flex: 1, minWidth: 0 }}><p style={{ fontSize: 38, fontWeight: 700, display: "flex", justifyContent: "space-between" }}><span>{past || now ? n : ""}</span>{past && <span>{f1(split(i))}초</span>}</p>
              {run.ph === "done" && <div style={{ display: "flex", alignItems: "center", gap: 12 }}><i style={{ height: 14, flex: "none", width: `${Math.max(3, (split(i) / top) * (run.miss[i] ? 52 : 100))}%`, background: "var(--unit)" }} />{run.miss[i] > 0 && <span style={{ fontSize: 28, lineHeight: 1.1, whiteSpace: "nowrap" }}>잘못 누름 {run.miss[i]}번</span>}</div>}</div>
          </div>); })}
        {app === "b" && <Memo id="worry" shared label="해 보니 어땠나?" h={380} size={48} />}
      </div>
      <Phone label={`${NAME[app]} 연습 화면`} bg={run.ph === "ready" ? "#cfdad4" : "#fff"}>
        {run.ph === "ready" && <div style={{ flex: 1, display: "grid", placeItems: "center", textAlign: "center", fontSize: 40, fontWeight: 700, padding: 30 }}>{full ? "두 번을 다 쟀다" : <><span style={{ display: "grid", justifyItems: "center", gap: 24, lineHeight: 1.35, fontSize: 48 }}><Book />『무지개 고양이』<br />어디 있을까?</span></>}</div>}
        {run.ph === "running" && <Screen app={app} step={run.step} next={next} miss={miss} />}
        {run.ph === "done" && <div role="status" style={{ flex: 1, minHeight: 0, background: "#fff", display: "flex", flexDirection: "column", padding: 18, gap: 14 }}><div style={{ flex: 1, display: "grid", justifyItems: "center", alignContent: "center", gap: 26 }}><Book s={300} /><b style={{ fontSize: 60 }}>찾았다!</b><b style={{ fontSize: 48 }}>책꽂이 맨 위 칸</b></div></div>}
      </Phone>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ background: run.ph === "running" ? "#fff6d0" : "#fff", border: `4px solid ${INK}`, borderRadius: 10, textAlign: "center", padding: "10px 0 16px" }}><p style={{ fontSize: 34, fontWeight: 700 }}>{run.ph === "ready" ? (full ? "기록이 다 찼다" : `${who}번째 사람`) : run.ph === "running" ? "재는 중" : "멈췄다"}</p><output style={{ fontSize: 190, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{f1(Math.floor(sec * 10 + (run.ph === "done" ? 0.5 : 0)) / 10)}</output><span style={{ fontSize: 56, fontWeight: 700 }}> 초</span></div>
        {run.ph === "running" ? <Btn big onClick={() => setRun(R0)}>멈추고 다시 재기</Btn>
          : run.ph === "done" && !full ? <Btn big kind="fill" onClick={() => { setBak(null); setRun(R0); }}>다음 사람</Btn>
          : full ? <Btn big kind="fill" onClick={() => setSp({ s: toB ? "7" : "8" }, { replace: true })}>{toB ? "나 화면 재기" : "기록 보기"}</Btn>
          : <Btn big kind="red" onClick={start}>시작</Btn>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>{my.map((r, i) => <button key={i} type="button" disabled={run.ph === "running"} aria-label={`${i + 1}번째 기록 고치기`} onClick={() => setEdit(i)} style={{ opacity: 1, height: 170, borderRadius: 8, border: r ? `4px solid ${INK}` : "4px dashed #7d9287", background: run.ph === "done" && run.slot === i ? "#ffe27a" : "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 30 }}>{i + 1}번째</span><b style={{ fontSize: 58, lineHeight: 1.2 }}>{r ? slotTxt(r) : "-"}</b>{r?.said && <span style={{ fontSize: 28, lineHeight: 1.1 }}>말로 함</span>}</button>)}</div>
        <p style={{ fontSize: 28 }}>기록 칸을 누르면 숫자를 고칠 수 있다.</p>
        <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
          {bak ? <Btn onClick={() => { put(bak); setBak(null); }} style={{ flex: 1 }}>지운 것 되살리기</Btn> : <>
            <Btn disabled={run.ph !== "done" || run.slot < 0 || !my[run.slot]} onClick={() => wipe(my.map((x, j) => (j === run.slot ? null : x)))} style={{ flex: 1.4, padding: "14px 10px" }}>이번 기록 지우기</Btn>
            <Btn disabled={run.ph === "running" || my.every((x) => !x)} onClick={() => wipe([null, null])} style={{ flex: 1, padding: "14px 10px" }}>처음부터</Btn></>}
        </div>
      </div>
      {edit !== null && <Editor app={app} i={edit} close={() => { setEdit(null); setBak(null); }} />}
    </div>
  );
}

/* ── 기록 표: 1초를 네모 한 칸으로 그린다 ── */
export function RecordTable() {
  const [recs] = useRecs();
  const [edit, setEdit] = useState<[App, number] | null>(null);
  const top = Math.max(10, ...[...recs.a, ...recs.b].map((r) => Math.ceil(r?.t ?? 0)));
  return <>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "230px 230px 1fr", gap: "20px 26px", alignItems: "center" }}>
      {(["a", "b"] as App[]).flatMap((app) => recs[app].map((r, i) => [
        <b key={app + i + "n"} style={{ fontSize: 48 }}>{i ? "" : NAME[app]}</b>,
        <button key={app + i} type="button" aria-label={`${NAME[app]} ${i + 1}번째 기록 고치기`} onClick={() => setEdit([app, i])} style={{ height: 128, borderRadius: 8, background: "#fff", border: r ? `4px solid ${INK}` : "4px dashed #7d9287", fontSize: r ? 60 : 36, fontWeight: 700 }}>{r ? <>{f1(r.t)}<span style={{ fontSize: 34 }}> 초</span></> : "아직 없음"}</button>,
        <div key={app + i + "b"} style={{ height: 84 }}>{r && <i style={{ display: "block", height: "100%", width: `${(r.t / top) * 100}%`, minWidth: 8, border: `4px solid ${INK}`, background: `repeating-linear-gradient(90deg, ${app === "a" ? "#c93a22" : "#1b7355"} 0 calc(${100 / Math.max(r.t, 1)}% - 5px), #fff 0 ${100 / Math.max(r.t, 1)}%)` }} />}</div>,
      ]))}
    </div>
    <p style={{ fontSize: 38 }}>네모 한 칸이 1초다. 칸을 누르면 숫자를 고칠 수 있다.</p>
    {edit && <Editor app={edit[0]} i={edit[1]} close={() => setEdit(null)} />}
  </>;
}
