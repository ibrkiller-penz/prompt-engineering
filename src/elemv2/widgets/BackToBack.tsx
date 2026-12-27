import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Col, Row, beep } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { Sure, Tally } from "../../highv2/widgets/bits567";

// 7차시 등지고 그리기. 시계와 화면 짜임은 고등과 같고, 도형 네 개짜리 그림과 90초로 줄였다.
// 두 그림에 같은 도형 네 개(긴 네모, 세모, 동그라미, 작은 네모)가 들어가고 번호마다 말할 것의 수도 같다.
type R = 1 | 2;
export const ITEMS: Record<R, string[]> = {
  1: ["옆으로 긴 네모가 가운데 있다", "네모 위 왼쪽에 세모. 뾰족한 끝은 위", "네모 안 오른쪽에 동그라미", "네모 아래 오른쪽에 떨어진 작은 네모"],
  2: ["위아래로 긴 네모가 가운데 있다", "네모 오른쪽 위에 세모. 뾰족한 끝은 오른쪽", "네모 안 아래쪽에 동그라미", "네모 왼쪽 아래에 떨어진 작은 네모"],
};
export const COUNTS = ["0~1개", "2~3개", "4개"];

/** on: 굵게 보일 번호 */
export function Shape({ r, on, onPick, style }: { r: R; on?: number | null; onPick?: (n: number) => void; style?: CSSProperties }) {
  const a = (n: number) => ({
    "data-n": n, onClick: onPick && (() => onPick(n)), pointerEvents: "all" as const,
    style: { cursor: onPick ? "pointer" : undefined, stroke: on === n ? "#c93a22" : "#1d2b24", strokeWidth: on === n ? 11 : 4, opacity: on && on !== n ? 0.35 : 1, transition: "stroke-width .2s" },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="#1d2b24" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" role="img" aria-label={`도형 그림 ${r}`} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "block", ...style }}>
      {r === 1 ? <>
        <rect {...a(1)} x="90" y="110" width="220" height="90" />
        <polygon {...a(2)} points="100,110 170,110 135,50" />
        <circle {...a(3)} cx="265" cy="155" r="26" />
        <rect {...a(4)} x="250" y="226" width="44" height="44" />
      </> : <>
        <rect {...a(1)} x="155" y="40" width="90" height="220" />
        <polygon {...a(2)} points="245,50 245,120 305,85" />
        <circle {...a(3)} cx="200" cy="215" r="26" />
        <rect {...a(4)} x="82" y="206" width="44" height="44" />
      </>}
    </svg>
  );
}

const DRAW = 90, SHOW = 10, STOPS = 2;
/** 흐른 시간에서 지금 상태를 셈한다. 둘째 판은 30초, 60초에 멈추고 10초를 따로 센다 */
function phase(sec: number, r: R): { drawn: number; stop: number; show: number; done: boolean } {
  if (r === 1) return { drawn: Math.min(DRAW, sec), stop: 0, show: 0, done: sec >= DRAW };
  let t = sec;
  for (let i = 1; i <= STOPS; i++) { if (t < 30) return { drawn: (i - 1) * 30 + t, stop: 0, show: 0, done: false }; t -= 30; if (t < SHOW) return { drawn: i * 30, stop: i, show: SHOW - t, done: false }; t -= SHOW; }
  return { drawn: Math.min(DRAW, STOPS * 30 + t), stop: 0, show: 0, done: t >= 30 };
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
export function DrawRound({ r }: { r: R }) {
  const [st, set] = useBoard<{ t0: number | null; acc: number }>("clock", { t0: null, acc: 0 });
  const [snd, setSnd] = useBoard("sound", false, true);
  const [, tick] = useState(0);
  const run = st.t0 !== null;
  const sec = (st.acc + (st.t0 ? Date.now() - st.t0 : 0)) / 1000;
  const f = phase(sec, r), started = run || st.acc > 0;
  useEffect(() => { if (!run) return; const t = setInterval(() => tick((x) => x + 1), 200); return () => clearInterval(t); }, [run]);
  const key = f.done ? "end" : f.stop ? `s${f.stop}` : "draw", old = useRef(key);
  useEffect(() => {
    if (key === old.current) return; old.current = key;
    if (snd && run && key !== "draw") beep(key === "end" ? 3 : 1);
    if (key === "end" && run) set({ t0: null, acc: 1e6 });
  }, [key, snd, run, set]);
  const left = Math.max(0, Math.ceil(DRAW - f.drawn));
  const show = started && !f.done;
  return (
    <div style={{ height: "100%", display: "flex", gap: 40, padding: "30px 40px" }}>
      <div style={{ position: "relative", flex: "none", width: 1200, height: 900 }}>
        {show ? <Shape r={r} style={{ width: 1200, height: 900, border: f.stop ? "14px solid #c93a22" : "2px solid #bccdc3", boxSizing: "border-box" }} />
          : <div style={{ width: "100%", height: "100%", borderRadius: 8, background: "#17402f", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 50, textAlign: "center" }}>
            {f.done ? <><p style={{ fontSize: 130, fontWeight: 700 }}>연필을 놓으세요</p><p style={{ fontSize: 56 }}>아직 돌아보지 않습니다.</p></>
              : <><p style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.4 }}>{r === 1 ? "첫째 판" : "둘째 판"}<br />그리는 사람은 등을 돌렸나요?</p><Btn big style={{ fontSize: 80, minHeight: 170, padding: "20px 110px", color: "#1d2b24" }} onClick={() => set({ t0: Date.now(), acc: 0 })}>시작</Btn></>}
          </div>}
      </div>
      <Col gap={26} style={{ justifyContent: "space-between" }}>
        {f.stop && !f.done ? <div role="alert" style={{ flex: 1, background: "#c93a22", color: "#fff", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 20 }}>
          <p style={{ fontSize: 110, fontWeight: 700, lineHeight: 1.2 }}>멈춤</p><p style={{ fontSize: 58, fontWeight: 700 }}>보여 주세요</p><output style={{ fontSize: 260, fontWeight: 700, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{Math.ceil(f.show)}</output><p style={{ fontSize: 50 }}>고칠 말은 하나만</p>
        </div> : <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, background: "#fff", border: "2px solid #bccdc3", borderRadius: 12 }}>
          <p style={{ fontSize: 50, fontWeight: 700 }}>{f.done ? "끝" : started ? (run ? "그리는 중" : "잠깐 세움") : "그리는 시간"}</p>
          <output style={{ fontSize: 200, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums", color: show && left <= 10 ? "#c93a22" : undefined }}>{mmss(left)}</output>
        </div>}
        <div style={{ position: "relative", height: 84 }} aria-hidden>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 30, background: "#cbd9d1" }}><div style={{ width: `${(f.drawn / DRAW) * 100}%`, height: "100%", background: "var(--unit)" }} /></div>
          {r === 2 && [30, 60].map((s, i) => <div key={s} style={{ position: "absolute", left: `${(s / DRAW) * 100}%`, top: -8, transform: "translateX(-50%)", textAlign: "center" }}><i style={{ display: "block", width: 14, height: 46, margin: "0 auto", background: f.drawn >= s ? "#c93a22" : "#1d2b24" }} /><b style={{ fontSize: 30, whiteSpace: "nowrap" }}>{i + 1}</b></div>)}
        </div>
        <Row gap={14}>
          <Btn disabled={!show} style={{ flex: 1, padding: "14px 10px" }} onClick={() => set(run ? { t0: null, acc: Date.now() - st.t0! + st.acc } : { t0: Date.now(), acc: st.acc })}>{run || !show ? "잠깐 세우기" : "이어 가기"}</Btn>
          <Btn on={snd} style={{ flex: 1, padding: "14px 10px" }} onClick={() => { setSnd(!snd); if (!snd) beep(1); }}>{snd ? "소리 켬" : "소리 끔"}</Btn>
        </Row>
        <Sure label="이 판 처음부터" ask="한 번 더 누르면 처음으로" disabled={!started} onYes={() => set({ t0: null, acc: 0 })} />
      </Col>
    </div>
  );
}

const useCnt = (r: R) => useBoard<number[]>(`pairs${r}`, [0, 0, 0], true);
function Look({ r, h }: { r: R; h: number }) {
  const [on, setOn] = useBoard<number | null>("item", null);
  const pick = (n: number) => setOn(on === n ? null : n);
  return <Row gap={36} style={{ height: h }}>
    <Shape r={r} on={on} onPick={pick} style={{ width: (h * 4) / 3, height: h, flex: "none" }} />
    <div style={{ flex: 1, minWidth: 0, display: "grid", gridTemplateRows: "repeat(4,1fr)", gap: 12 }}>{ITEMS[r].map((t, i) => (
      <button key={i} type="button" aria-pressed={on === i + 1} onClick={() => pick(i + 1)} style={{ display: "flex", gap: 22, alignItems: "center", textAlign: "left", fontSize: 48, fontWeight: on === i + 1 ? 700 : 500, lineHeight: 1.2, padding: "0 22px", borderRadius: 8, background: on === i + 1 ? "#ffe27a" : "#fff", border: `3px solid ${on === i + 1 ? "#1d2b24" : "#bccdc3"}` }}><b className="hv-num">{i + 1}</b>{t}</button>))}</div>
  </Row>;
}
/** 5장. 첫째 판 맞춰 보기 */
export function Check1() {
  const [v, setV] = useCnt(1);
  return <><Look r={1} h={510} />
    <Row gap={24} align="center" style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "18px 30px" }}><b style={{ fontSize: 48, flex: "none", lineHeight: 1.3 }}>몇 개<br />맞았나</b><div style={{ flex: 1, display: "flex", justifyContent: "space-around" }}>{COUNTS.map((c, i) => <Tally key={c} label={<span style={{ fontSize: 48 }}>{c}</span>} value={v[i]} onChange={(n) => setV(v.map((x, j) => (j === i ? n : x)))} />)}</div></Row></>;
}
/** 8장. 두 판 견주기 */
export function Check2() {
  const [a] = useCnt(1); const [b, setB] = useCnt(2);
  const max = Math.max(1, ...a, ...b), H = 110;
  const bar = (n: number, who: string, bg: string) => <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: H + 105 }}><b style={{ fontSize: 48, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{n}</b><i style={{ width: 84, height: (n / max) * H, background: bg, border: "4px solid #1d2b24", boxSizing: "border-box" }} /><b style={{ fontSize: 38, whiteSpace: "nowrap", lineHeight: 1.3 }}>{who}</b></div>;
  const add = (i: number, d: number, t: string, label: string) => <button type="button" aria-label={label} onClick={() => setB(b.map((x, j) => (j === i ? Math.max(0, x + d) : x)))} style={{ width: 76, height: 76, fontSize: 34, fontWeight: 700, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff" }}>{t}</button>;
  return <><Look r={2} h={440} />
    <div style={{ display: "flex", gap: 20 }}>{COUNTS.map((c, i) => (
      <section key={c} style={{ flex: 1, minWidth: 0, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "10px 16px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
        <p style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15, textAlign: "center" }}>{c}</p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>{bar(a[i], "첫째 판", "repeating-linear-gradient(45deg,#fff 0 9px,#8fa398 9px 14px)")}{bar(b[i], "둘째 판", "var(--unit)")}
          <div style={{ display: "flex", gap: 8 }}>{add(i, -1, "−1", "둘째 판 하나 빼기")}{add(i, 1, "+1", "둘째 판 하나 더하기")}{add(i, 5, "+5", "둘째 판 다섯 더하기")}</div></div>
      </section>))}</div></>;
}
/** 6장. 두 번 멈추는 시간선 */
export function StopPlan() {
  return <svg viewBox="0 0 1000 180" style={{ width: "100%", display: "block" }} role="img" aria-label="30초와 60초에 멈춘다"><rect x={40} y={50} width={920} height={26} fill="#1f66a8" />{([["시작", 40], ["30초", 347], ["60초", 653], ["끝", 960]] as [string, number][]).map(([t, x], i) => <g key={t}>{i === 1 || i === 2 ? <rect x={x - 17} y={20} width={34} height={86} fill="#c93a22" /> : <rect x={x - 5} y={36} width={10} height={54} fill="#1d2b24" />}<text x={x} y={158} textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"} dx={i === 0 ? -20 : i === 3 ? 20 : 0} fontSize={48} fontWeight={700} fill="#1d2b24">{t}</text></g>)}</svg>;
}

/** 11장. 하늘의 기사 차례에서 남길 것과 뺄 것 */
export const ORDER5 = ["도서관의 역사", "물어본 것", "까닭", "유명한 말", "끝인사"];
const WHY5 = ["뺀다. 하늘이가 궁금한 것이 아니다.", "남긴다. 우리 학교 이야기다.", "남긴다. 하늘이가 가장 궁금한 것이다.", "뺀다. 진짜 있는 자료인지 모른다.", "남겨도 되고 빼도 된다."];
export function OrderPick() {
  const [v, setV] = useBoard<Record<number, "in" | "out">>("pick", {});
  const [open, setOpen] = useBoard<Record<number, boolean>>("whys", {});
  return <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateRows: "repeat(5,1fr)", gap: 14 }}>{ORDER5.map((t, i) => {
    const out = v[i] === "out", b = (k: "in" | "out", l: string) => <Btn on={v[i] === k} style={{ fontSize: 44, minWidth: 180 }} onClick={() => setV((p) => { const n = { ...p }; if (n[i] === k) delete n[i]; else n[i] = k; return n; })}>{l}</Btn>;
    return <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, background: v[i] === "in" ? "#fff" : out ? "#d5ddd8" : "#fff", border: `4px solid ${v[i] === "in" ? "#1b7355" : "#bccdc3"}`, borderRadius: 8, padding: "0 20px" }}>
      <b className="hv-num" style={{ fontSize: 44 }}>{i + 1}</b><b style={{ width: 340, fontSize: 52, textDecoration: out ? "line-through" : undefined }}>{t}</b>{b("in", "남긴다")}{b("out", "뺀다")}
      <button type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ flex: 1, minHeight: 88, fontSize: 40, lineHeight: 1.25, fontWeight: 700, borderRadius: 8, padding: "6px 18px", background: open[i] ? "#fff6d0" : "#17402f", color: open[i] ? "#1d2b24" : "#fff", textWrap: "balance" }}>{open[i] ? WHY5[i] : "까닭을 들은 뒤 열기"}</button>
    </div>; })}</div>;
}
