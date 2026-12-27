import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Col, Row, beep } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { COUNTS, phase } from "../../highv2/widgets/BackToBack";
import { Sure, Tally } from "../../highv2/widgets/bits567";

// 7차시 등지고 그리기. 시계와 화면 짜임은 고등과 같고 도형만 새로 그렸다.
// 두 그림의 난이도를 맞추려고 번호마다 같은 종류의 말이 들어가게 짝을 지었다.
//  1 큰 도형과 방향, 2 안쪽 아래의 작은 도형, 3 꼭대기에 얹힌 도형, 4 옆에 떨어진 도형과 방향, 5 아래의 선 세 줄과 방향, 6 작은 도형에서 큰 도형까지 곧은 선
type R = 1 | 2;
export const ITEMS: Record<R, string[]> = {
  1: ["큰 세모가 가운데 있다. 뾰족한 끝이 위쪽", "큰 세모 안 왼쪽 아래에 작은 네모", "큰 세모 꼭대기에 동그라미가 얹혀 있다", "큰 세모 오른쪽에 떨어진 반원. 둥근 쪽이 오른쪽", "큰 세모 아래에 가로로 누운 줄 세 개", "작은 네모에서 큰 세모의 오른쪽 변까지 곧은 선"],
  2: ["큰 반원이 가운데 있다. 둥근 쪽이 위쪽", "큰 반원 안 오른쪽 아래에 작은 동그라미", "큰 반원 꼭대기에 네모가 얹혀 있다", "큰 반원 왼쪽에 떨어진 세모. 뾰족한 끝이 왼쪽", "큰 반원 아래에 세로로 선 줄 세 개", "작은 동그라미에서 큰 반원의 왼쪽 위까지 곧은 선"],
};

/** on: 굵게 보일 번호 */
export function Shape({ r, on, onPick, style }: { r: R; on?: number | null; onPick?: (n: number) => void; style?: CSSProperties }) {
  const a = (n: number) => ({
    "data-n": n, onClick: onPick && (() => onPick(n)), pointerEvents: "all" as const,
    style: { cursor: onPick ? "pointer" : undefined, stroke: on === n ? "#c93a22" : "#1d2b24", strokeWidth: on === n ? 11 : 4, opacity: on && on !== n ? 0.35 : 1, transition: "stroke-width .2s" },
  });
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="#1d2b24" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" role="img" aria-label={`도형 그림 ${r}`} style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "block", ...style }}>
      {r === 1 ? <>
        <polygon {...a(1)} points="200,70 110,215 290,215" />
        <rect {...a(2)} x="146" y="180" width="26" height="26" />
        <circle {...a(3)} cx="200" cy="48" r="20" />
        <path {...a(4)} d="M312,108 A40,40 0 0 1 312,188 Z" />
        <path {...a(5)} d="M140,235 h120 M140,253 h120 M140,271 h120" />
        <line {...a(6)} x1="172" y1="180" x2="232" y2="122" />
      </> : <>
        <path {...a(1)} d="M105,205 A95,95 0 0 1 295,205 Z" />
        <circle {...a(2)} cx="248" cy="184" r="14" />
        <rect {...a(3)} x="180" y="70" width="40" height="40" />
        <polygon {...a(4)} points="84,110 84,190 34,150" />
        <path {...a(5)} d="M170,222 v50 M200,222 v50 M230,222 v50" />
        <line {...a(6)} x1="235" y1="178" x2="133" y2="138" />
      </>}
    </svg>
  );
}

const DRAW = 120;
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
    <button key={i} type="button" aria-pressed={on === i + 1} onClick={() => setOn(on === i + 1 ? null : i + 1)} style={{ display: "flex", gap: 18, alignItems: "center", textAlign: "left", fontSize: 35, fontWeight: on === i + 1 ? 700 : 500, lineHeight: 1.3, padding: "8px 18px", minHeight: 76, borderRadius: 8, background: on === i + 1 ? "#ffe27a" : "#fff", border: `3px solid ${on === i + 1 ? "#1d2b24" : "#bccdc3"}` }}><b className="hv-num">{i + 1}</b><span style={{ textWrap: "balance" }}>{t}</span></button>))}</div>;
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
  const max = Math.max(1, ...a, ...b), H = 145;
  const bar = (n: number, who: string, bg: string) => <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: H + 106 }}><b style={{ fontSize: 48, lineHeight: 1.1 }}>{n}</b><i style={{ width: 84, height: (n / max) * H, background: bg, border: "4px solid #1d2b24", boxSizing: "border-box", borderBottomWidth: 4 }} /><b style={{ fontSize: 36, whiteSpace: "nowrap", lineHeight: 1.4 }}>{who}</b></div>;
  const add = (i: number, d: number) => setB(b.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  return <>
    <Row gap={30} style={{ height: 400 }}><Picked r={2} w={530} /><ItemList r={2} two /></Row>
    <div style={{ display: "flex", gap: 20, alignItems: "stretch" }}>{COUNTS.map((c, i) => (
      <section key={c} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "10px 16px" }}>
        <p style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.2, textAlign: "center" }}>{c}</p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}><div style={{ display: "flex", gap: 20 }}>{bar(a[i], "첫째 판", "repeating-linear-gradient(45deg,#fff 0 9px,#8fa398 9px 14px)")}{bar(b[i], "둘째 판", "var(--unit)")}</div>
        <div style={{ paddingBottom: 6 }}><p style={{ fontSize: 32, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>둘째 판 손든 수</p><div style={{ display: "flex", gap: 8 }}>{[-1, 1, 5].map((d) => <button key={d} type="button" aria-label={`${c} 둘째 판 ${d > 0 ? `${d} 더하기` : "하나 빼기"}`} onClick={() => add(i, d)} style={{ width: 72, height: 76, fontSize: 34, fontWeight: 700, borderRadius: 10, border: "3px solid #1d2b24", background: "#fff" }}>{d > 0 ? `+${d}` : "−1"}</button>)}</div></div></div>
      </section>))}</div>
  </>;
}
