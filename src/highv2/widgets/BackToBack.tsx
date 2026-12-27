import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Col, Row, T, beep } from "../kit";
import { useBoard } from "../store";
import { Sure, Tally } from "./bits567";

// 7차시 전용 활동 C. 등지고 그리기. 도형 좌표는 대본 값이다
type R = 1 | 2;
export const ITEMS: Record<R, string[]> = {
  1: ["큰 네모가 가운데 있다", "네모 안 오른쪽 위에 작은 동그라미", "네모 왼쪽에 세모, 뾰족한 끝이 왼쪽", "네모 위에 반원이 얹혀 있다", "네모 아래에 물결선, 세 번 굽는다", "작은 동그라미에서 네모의 왼쪽 아래 꼭짓점까지 곧은 선"],
  2: ["큰 동그라미가 가운데 있다", "동그라미 안 왼쪽 아래에 작은 네모", "동그라미 오른쪽에 세모, 뾰족한 끝이 오른쪽", "동그라미 아래에 반원이 매달려 있다", "동그라미 위에 지그재그선, 꼭대기가 세 개", "작은 네모에서 동그라미의 오른쪽 위까지 곧은 선"],
};
export const COUNTS = ["0~2개", "3~4개", "5~6개"];

/** on: 굵게 보일 번호 */
export function Shape({ r, on, onPick, style }: { r: R; on?: number | null; onPick?: (n: number) => void; style?: CSSProperties }) {
  const a = (n: number) => ({
    "data-n": n, onClick: onPick && (() => onPick(n)), pointerEvents: "all" as const,
    style: { cursor: onPick ? "pointer" : undefined, stroke: on === n ? "#c93a22" : "#1d2b24", strokeWidth: on === n ? 11 : 4, opacity: on && on !== n ? 0.35 : 1, transition: "stroke-width .2s" },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="#1d2b24" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" role="img" aria-label={`도형 그림 ${r}`} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "block", ...style }}>
      {r === 1 ? <>
        <rect {...a(1)} x="130" y="100" width="140" height="110" />
        <circle {...a(2)} cx="240" cy="130" r="16" />
        <polygon {...a(3)} points="130,125 130,185 80,155" />
        <path {...a(4)} d="M160,100 A40,40 0 0 1 240,100 Z" />
        <path {...a(5)} d="M140,245 q20,-20 40,0 t40,0 t40,0" />
        <line {...a(6)} x1="227" y1="139" x2="130" y2="210" />
      </> : <>
        <circle {...a(1)} cx="200" cy="155" r="65" />
        <rect {...a(2)} x="160" y="168" width="26" height="26" />
        <polygon {...a(3)} points="265,125 265,185 315,155" />
        <path {...a(4)} d="M160,220 A40,40 0 0 0 240,220 Z" />
        <polyline {...a(5)} points="140,65 160,45 180,65 200,45 220,65 240,45 260,65" />
        <line {...a(6)} x1="186" y1="168" x2="246" y2="109" />
      </>}
    </svg>
  );
}

const DRAW = 120, SHOW = 10;
/** 흐른 시간에서 지금 상태를 셈한다. 2판은 30, 60, 90초에 멈추고 10초를 따로 센다 */
export function phase(sec: number, r: R): { drawn: number; stop: number; show: number; done: boolean } {
  if (r === 1) return { drawn: Math.min(DRAW, sec), stop: 0, show: 0, done: sec >= DRAW };
  let t = sec;
  for (let i = 1; i <= 3; i++) { if (t < 30) return { drawn: (i - 1) * 30 + t, stop: 0, show: 0, done: false }; t -= 30; if (t < SHOW) return { drawn: i * 30, stop: i, show: SHOW - t, done: false }; t -= SHOW; }
  return { drawn: Math.min(DRAW, 90 + t), stop: 0, show: 0, done: t >= 30 };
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
            {f.done ? <><p style={{ fontSize: 130, fontWeight: 700 }}>펜을 놓으세요</p><p style={{ fontSize: 56 }}>{r === 1 ? "아직 돌아보지 않습니다." : "이제 돌아앉으세요."}</p></>
              : <><p style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.4 }}>{r === 1 ? "첫째 판" : "둘째 판"}<br />그리는 사람은 등을 돌렸나요?</p><Btn big style={{ fontSize: 80, minHeight: 170, padding: "20px 110px", color: "#1d2b24" }} onClick={() => set({ t0: Date.now(), acc: 0 })}>시작</Btn></>}
          </div>}
      </div>
      <Col gap={26} style={{ justifyContent: "space-between" }}>
        {f.stop && !f.done ? <div role="alert" style={{ flex: 1, background: "#c93a22", color: "#fff", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 20 }}>
          <p style={{ fontSize: 110, fontWeight: 700, lineHeight: 1.2 }}>멈춤</p><p style={{ fontSize: 58, fontWeight: 700 }}>보여 주세요</p><output style={{ fontSize: 260, fontWeight: 700, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{Math.ceil(f.show)}</output><p style={{ fontSize: 40 }}>고칠 말은 하나만</p>
        </div> : <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, background: "#fff", border: "2px solid #bccdc3", borderRadius: 12 }}>
          <p style={{ fontSize: 40, fontWeight: 700 }}>{f.done ? "끝" : started ? (run ? "그리는 중" : "잠깐 세움") : "그리는 시간"}</p>
          <output style={{ fontSize: 200, fontWeight: 700, lineHeight: 1, fontVariantNumeric: "tabular-nums", color: show && left <= 10 ? "#c93a22" : undefined }}>{mmss(left)}</output>
        </div>}
        <div style={{ position: "relative", height: 84 }} aria-hidden>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 30, background: "#cbd9d1" }}><div style={{ width: `${(f.drawn / DRAW) * 100}%`, height: "100%", background: "var(--unit)" }} /></div>
          {r === 2 && [30, 60, 90].map((s, i) => <div key={s} style={{ position: "absolute", left: `${(s / DRAW) * 100}%`, top: -8, transform: "translateX(-50%)", textAlign: "center" }}><i style={{ display: "block", width: 14, height: 46, margin: "0 auto", background: f.drawn >= s ? "#c93a22" : "#1d2b24" }} /><b style={{ fontSize: 30, whiteSpace: "nowrap" }}>{i + 1}</b></div>)}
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
function ItemList({ r, two }: { r: R; two?: boolean }) {
  const [on, setOn] = useBoard<number | null>("item", null);
  return <div style={{ flex: 1, minWidth: 0, display: "grid", gridTemplateColumns: two ? "1fr 1fr" : "1fr", gridTemplateRows: two ? "repeat(3,1fr)" : undefined, gridAutoFlow: two ? "column" : "row", gap: 12 }}>{ITEMS[r].map((t, i) => (
    <button key={i} type="button" aria-pressed={on === i + 1} onClick={() => setOn(on === i + 1 ? null : i + 1)} style={{ display: "flex", gap: 18, alignItems: "center", textAlign: "left", fontSize: 35, fontWeight: on === i + 1 ? 700 : 500, lineHeight: 1.3, padding: "8px 18px", minHeight: 76, borderRadius: 8, background: on === i + 1 ? "#ffe27a" : "#fff", border: `3px solid ${on === i + 1 ? "#1d2b24" : "#bccdc3"}` }}><b className="hv-num">{i + 1}</b>{t}</button>))}</div>;
}
function Picked({ r, w }: { r: R; w: number }) { const [on, setOn] = useBoard<number | null>("item", null); return <Shape r={r} on={on} onPick={(n) => setOn(on === n ? null : n)} style={{ width: w, height: w * 0.75, flex: "none" }} />; }

/** 5장. 첫째 판 맞춰 보기 */
export function Check1() {
  const [v, setV] = useCnt(1);
  return <>
    <Row gap={36}><Picked r={1} w={730} /><ItemList r={1} /></Row>
    <Row gap={24} align="center" style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "10px 26px" }}><b style={{ fontSize: 34, width: 170, lineHeight: 1.35 }}>맞은 수로<br />손들기</b><div style={{ flex: 1, display: "flex", justifyContent: "space-around" }}>{COUNTS.map((c, i) => <Tally key={c} label={c} value={v[i]} onChange={(n) => setV(v.map((x, j) => (j === i ? n : x)))} />)}</div></Row>
  </>;
}
/** 8장. 두 판 견주기 */
export function Check2() {
  const [a] = useCnt(1); const [b, setB] = useCnt(2);
  const max = Math.max(1, ...a, ...b), H = 150;
  const btn: CSSProperties = { width: 70, height: 76, fontSize: 34, fontWeight: 700, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff" };
  const add = (i: number, d: number) => setB(b.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  const bar = (n: number, who: string, bg: string) => <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", width: 126, height: H + 100 }}><b style={{ fontSize: 40, lineHeight: 1.15 }}>{n}</b><i style={{ width: 84, height: (n / max) * H, background: bg, border: "4px solid #1d2b24", boxSizing: "border-box", borderBottomWidth: 4 }} /><span style={{ fontSize: 36, fontWeight: 700, whiteSpace: "nowrap", lineHeight: 1.4 }}>{who}</span></div>;
  return <>
    <Row gap={30} style={{ height: 400 }}><Picked r={2} w={530} /><ItemList r={2} two /></Row>
    <div style={{ display: "flex", gap: 20, alignItems: "stretch" }}>{COUNTS.map((c, i) => (
      <section key={c} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
        <p style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.2, textAlign: "center" }}>{c}</p>
        <div style={{ display: "flex", gap: 10, alignItems: "center", justifyContent: "space-between" }}><div style={{ display: "flex", gap: 10 }}>{bar(a[i], "첫째 판", "repeating-linear-gradient(45deg,#fff 0 9px,#8fa398 9px 14px)")}{bar(b[i], "둘째 판", "var(--unit)")}</div>
        <div style={{ alignSelf: "flex-end", paddingBottom: 6 }}><p style={{ fontSize: 32, fontWeight: 700, textAlign: "center", marginBottom: 8, whiteSpace: "nowrap" }}>둘째 판 손든 수</p><div style={{ display: "flex", gap: 8 }}>{[-1, 1, 5].map((d) => <button key={d} type="button" aria-label={`둘째 판 ${c} ${d < 0 ? "하나 빼기" : d === 1 ? "하나 더하기" : "다섯 더하기"}`} style={btn} onClick={() => add(i, d)}>{d < 0 ? "−1" : `+${d}`}</button>)}</div></div></div>
      </section>))}</div>
  </>;
}

/** 위에서 본 자리. 누가 칠판을 보고 누가 등지는지 */
export function Seats({ draw }: { draw: "창가 쪽" | "복도 쪽" }) {
  const man = (x: number, up: boolean, t: string, job: string, fill: string) => <g><circle cx={x} cy={250} r={52} fill={fill} stroke="#1d2b24" strokeWidth={6} /><path d={up ? `M${x - 22},196 L${x},160 L${x + 22},196 Z` : `M${x - 22},304 L${x},340 L${x + 22},304 Z`} fill="#1d2b24" />{!up && <rect x={x - 46} y={352} width={92} height={62} fill="#fff" stroke="#1d2b24" strokeWidth={5} />}<text x={x} y={466} textAnchor="middle" fontSize={40} fontWeight={700} fill="#1d2b24">{t}</text><text x={x} y={514} textAnchor="middle" fontSize={36} fill="#1d2b24">{job}</text></g>;
  const other = draw === "창가 쪽" ? "복도 쪽" : "창가 쪽";
  return <svg viewBox="0 0 640 530" width={640} height={530} role="img" aria-label={`${draw}이 칠판을 등지고 그린다. ${other}이 칠판을 보고 말한다.`}><rect x={60} y={10} width={520} height={84} rx={6} fill="#17402f" /><text x={320} y={66} textAnchor="middle" fontSize={40} fontWeight={700} fill="#fff">칠판</text>{/* 창가 쪽은 두 판 모두 같은 자리에 둔다 */}{man(draw === "창가 쪽" ? 190 : 450, false, draw, "그린다", "#ffe27a")}{man(draw === "창가 쪽" ? 450 : 190, true, other, "말한다", "#fff")}</svg>;
}
/** 모두 등을 돌렸는지 확인하는 칸 */
export function Turned() {
  const [ok, setOk] = useBoard("turned", false);
  return <button type="button" aria-pressed={ok} onClick={() => setOk(!ok)} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30, minHeight: 120, borderRadius: 10, border: "5px solid #1d2b24", background: ok ? "#ffe27a" : "#fff", fontSize: 54, fontWeight: 700 }}><span style={{ width: 66, height: 66, border: "6px solid #1d2b24", borderRadius: 8, display: "grid", placeItems: "center", fontSize: 60, lineHeight: 1, background: "#fff" }}>{ok ? "✓" : ""}</span>{ok ? "모두 등을 돌렸다. 시작하자" : "모두 등을 돌렸나요?"}</button>;
}
/** 6장. 세 번 멈추는 시간선 */
export function StopPlan() {
  return <svg viewBox="0 0 1000 170" style={{ width: "100%" }} role="img" aria-label="30초, 60초, 90초에 멈춘다"><rect x={30} y={50} width={940} height={26} fill="#1f66a8" />{[["시작", 30], ["30초", 265], ["60초", 500], ["90초", 735], ["끝", 970]].map(([t, x], i) => <g key={t}>{i > 0 && i < 4 ? <rect x={+x - 15} y={22} width={30} height={82} fill="#c93a22" /> : <rect x={+x - 5} y={36} width={10} height={54} fill="#1d2b24" />}<text x={+x} y={146} textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} dx={i === 0 ? -14 : i === 4 ? 14 : 0} fontSize={38} fontWeight={700} fill="#1d2b24">{t}</text></g>)}</svg>;
}

/** 9장. 시간선 위에 점 찍기 */
export function StopVote() {
  const [v, setV] = useBoard<number[]>("best", [0, 0, 0]);
  const [last, setLast] = useBoard<number[]>("bestlog", []);
  const add = (i: number) => { setV((p) => p.map((x, j) => (j === i ? x + 1 : x))); setLast((p) => [...p, i]); };
  const undo = () => { const i = last[last.length - 1]; setLast((p) => p.slice(0, -1)); setV((p) => p.map((x, j) => (j === i ? Math.max(0, x - 1) : x))); };
  const H = 400, d = 58, max = Math.max(1, ...v), per = 5;
  const size = Math.min(d, Math.floor((H - 60) / Math.ceil(max / per)) - 6);
  return <>
    <Row align="center"><T size={42} style={{ flex: 1 }}>멈춘 때를 누르면 점이 찍힌다.</T><Btn disabled={!last.length} onClick={undo}>방금 점 지우기</Btn></Row>
    <div style={{ position: "relative", height: H + 74, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8 }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: H - 6, height: 12, background: "#1d2b24" }} />
      {["시작", "끝"].map((t, i) => <div key={t} style={{ position: "absolute", top: H - 26, [i ? "right" : "left"]: 36, width: 100, textAlign: "center" }}><i style={{ display: "block", width: 10, height: 50, background: "#1d2b24", margin: "0 auto" }} /><b style={{ fontSize: 34 }}>{t}</b></div>)}
      {["30초", "60초", "90초"].map((t, i) => (
        <button key={t} type="button" aria-label={`${i + 1}번째 멈춤, ${v[i]}명`} onClick={() => add(i)} style={{ position: "absolute", left: 240 + i * 440, width: 396, top: 12, height: H + 54, borderRadius: 8, background: "rgba(31,102,168,.07)" }}>
          <b style={{ position: "absolute", left: 16, top: 8, fontSize: 40 }}>{i + 1}</b><b style={{ position: "absolute", right: 18, top: 6, fontSize: 46 }}>{v[i] || ""}</b>
          <span style={{ position: "absolute", left: 30, right: 30, bottom: 100, display: "flex", flexWrap: "wrap-reverse", justifyContent: "center", gap: 6 }}>{Array.from({ length: v[i] }, (_, j) => <i key={j} style={{ width: size, height: size, borderRadius: "50%", background: "var(--unit)" }} />)}</span>
          <i style={{ position: "absolute", left: "50%", marginLeft: -13, bottom: 42, width: 26, height: 50, background: "#c93a22" }} /><b style={{ position: "absolute", left: 0, right: 0, bottom: 0, fontSize: 34, lineHeight: 1.2 }}>{t}</b>
        </button>))}
    </div>
    <div style={{ display: "flex", paddingLeft: 240, gap: 44 }}>{v.map((n, i) => <div key={i} style={{ width: 396 }}><Tally label={`${["첫", "두", "세"][i]} 번째 멈춤`} value={n} onChange={(x) => { setV(v.map((y, j) => (j === i ? x : y))); setLast((p) => p.filter((k) => k !== i)); }} /></div>)}</div>
  </>;
}
