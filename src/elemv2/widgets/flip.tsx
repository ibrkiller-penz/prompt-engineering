import type { ReactNode } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { MiniCount } from "../../highv2/widgets/mini-count";
import { LABELS } from "./projects";
import { REASONS } from "./tags";
// 13차시 뒤집기. 카드가 일을 바꾸면 흔들리는 이유를 눌러 기울인다
const CARDS: { k: string; t: string; shake: string[]; verdict: string; why: ReactNode }[] = [
  { k: "1", t: "6학년 80명에게도 물어봤다", shake: ["나", "다"], verdict: "바꿀 만하다", why: "“5학년과 6학년 160명”까지 쓸 수 있다." },
  { k: "2", t: "신문 칸이 두 줄로 줄었다", shake: ["가"], verdict: "그대로 둔다", why: "80명에게만 물은 것은 그대로다. 짧게 쓰면 된다." },
];
const SHORT: Record<string, string> = { 가: "신문 칸은\n네 줄이다", 나: "6학년은\n다를지도 모른다", 다: "5학년 80명이\n대답했다", 라: "틀리지 않게\n쓰고 싶다", 마: "전에 대답을\n못 했다" };
export function FlipBoard() {
  const [now, setNow] = useBoard<number | null>("now", null);
  const [off, setOff] = useBoard<Record<string, boolean>>("off", {});
  const [vote, setVote] = useBoard<Record<string, number>>("vote", {});
  const [done, setDone] = useBoard<Record<number, boolean>>("done", {});
  const c = now === null ? null : CARDS[now], exp = now !== null && !!done[now];
  return <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 26 }}>
    <div>
      <p style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "14px 32px", fontSize: 52, fontWeight: 700, textAlign: "center" }}>하늘: “5학년 80명”까지만 쓴다</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16, height: 270, padding: "0 14px", borderBottom: "10px solid #8a5a34" }}>{REASONS.map((r) => { const o = !!off[`${now}:${r.id}`], hit = exp && c!.shake.includes(r.id); return <button key={r.id} type="button" disabled={now === null} aria-pressed={o} aria-label={`이유 ${r.id} ${o ? "흔들림" : "그대로"}`} onClick={() => setOff((p) => ({ ...p, [`${now}:${r.id}`]: !p[`${now}:${r.id}`] }))} style={{ opacity: 1, height: o ? 226 : 260, marginTop: o ? 34 : 0, display: "flex", flexDirection: "column", padding: 0, background: o ? "#e3d3ce" : "#fff", color: "#1d2b24", border: `${hit ? 9 : 4}px solid ${hit ? "#1b7355" : o ? "#c93a22" : "#5d7568"}`, transform: o ? "rotate(-6deg)" : undefined, transformOrigin: "0 100%", transition: "transform .3s" }}>
        <span style={{ width: "100%", background: "#ffe27a", fontSize: r.ok[0] === 2 ? 30 : 36, lineHeight: 1.1, height: 74, padding: "0 30px", wordBreak: "keep-all", display: "grid", placeItems: "center", fontWeight: 700 }}>{LABELS[r.ok[0]]}</span><span style={{ flex: 1, display: "grid", placeItems: "center", width: "100%", padding: "0 6px", fontSize: 40, fontWeight: 700, lineHeight: 1.3, whiteSpace: "pre" }}>{r.id}. {SHORT[r.id]}</span></button>; })}</div>
    </div>
    {!c ? <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>{CARDS.map((x, i) => <button key={x.k} type="button" aria-label={`카드 ${x.k} 뒤집기`} onClick={() => setNow(i)} style={{ borderRadius: 14, background: i in done ? "#fff6d0" : "#17402f", color: i in done ? "#1d2b24" : "#fff", border: "10px solid #fff", outline: "3px solid #17402f", fontSize: i in done ? 54 : 84, fontWeight: 700 }}>{i in done ? x.t : `카드 ${x.k}`}{!(i in done) && <span style={{ display: "block", fontSize: 44, fontWeight: 500 }}>눌러서 뒤집는다</span>}</button>)}</div>
      : <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "820px 1fr", gap: 30 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}><p style={{ flex: 1, background: "#fff6d0", border: "6px solid #1d2b24", borderRadius: 12, padding: "8px 30px", display: "grid", placeItems: "center", textAlign: "center", fontSize: 62, fontWeight: 700, lineHeight: 1.3 }}>{c.t}</p>
          <div style={{ display: "flex", gap: 16 }}><Btn on={exp} onClick={() => setDone((p) => ({ ...p, [now!]: !p[now!] }))} style={{ flex: 1 }}>{exp ? "해설 가리기" : "해설 보기"}</Btn><Btn onClick={() => { setDone((p) => ({ ...p, [now!]: p[now!] ?? false })); setNow(null); }} style={{ flex: 1 }}>카드로 돌아가기</Btn></div></div>
        {exp ? <div style={{ background: "#fff", border: "7px solid #1b7355", borderRadius: 10, padding: "14px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}><b style={{ fontSize: 58, color: "#1b7355" }}>{c.verdict}</b><p style={{ fontSize: 50, lineHeight: 1.4 }}>{c.why}</p></div>
          : <div style={{ display: "flex", flexDirection: "column", gap: 14 }}><p style={{ fontSize: 46, fontWeight: 700, textAlign: "center" }}>흔들리는 이유를 누른다</p>{["그대로 둔다", "바꾼다"].map((t, i) => { const k = `${now}:${i}`; return <div key={t} style={{ flex: 1, background: "#fff", border: "3px solid #bccdc3", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px", fontSize: 50, fontWeight: 700 }}>{t}<MiniCount label={t} value={vote[k] ?? 0} onChange={(n) => setVote((p) => ({ ...p, [k]: n }))} /></div>; })}</div>}
      </div>}
  </div>;
}
