import type { ReactNode } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { useTapDrag } from "../../highv2/widgets/tap-drag";
import { LABELS } from "./projects";
// 13차시 이유에 이름표 붙이기. 이유를 누르고 이름표를 누르거나, 이름표를 끌어 놓는다
export const REASONS: { id: string; t: string; /** 맞는 이름표. 앞의 것이 대표 */ ok: number[]; why: ReactNode }[] = [
  { id: "가", t: "신문 칸은 네 줄이다", ok: [1], why: "하늘이가 바꿀 수 없다." },
  { id: "나", t: "6학년은 다르게 대답할지도 모른다", ok: [4], why: "아직 6학년에게 안 물었다." },
  { id: "다", t: "대답한 사람은 5학년 80명이다", ok: [0], why: "답을 다시 세어 볼 수 있다." },
  { id: "라", t: "틀리지 않게 쓰고 싶다", ok: [2], why: "하늘이가 무엇을 아끼는지 보여 준다." },
  { id: "마", t: "전에 “진짜 다 그래?” 하는 말에 대답을 못 했다", ok: [3], why: "하늘이가 겪은 일이다." },
];
/** 꼬리표 모양 */
export const Tag = ({ i, size = 40 }: { i: number; size?: number }) => <span style={{ display: "inline-flex", alignItems: "center", background: "#ffe27a", color: "#1d2b24", padding: `${size * 0.22}px ${size * 0.5}px ${size * 0.22}px ${size * 0.95}px`, fontSize: size, fontWeight: 700, lineHeight: 1.2, clipPath: `polygon(0 50%, ${size * 0.6}px 0, 100% 0, 100% 100%, ${size * 0.6}px 100%)`, whiteSpace: "nowrap" }}>{i + 1} {LABELS[i]}</span>;
export function TagBoard() {
  const [tag, setTag] = useBoard<Record<string, number | undefined>>("tags", {});
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const [exp, setExp] = useBoard("exp", false);
  const put = (r: string, l: number) => { setTag((p) => ({ ...p, [r]: p[r] === l ? undefined : l })); if (!exp) setSel(null); };
  const bind = useTapDrag((l) => sel && put(sel, +l), (l, r) => { if (r && tag[r] !== +l) put(r, +l); });
  const cur = REASONS.find((r) => r.id === sel);
  return <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 14 }}>
    {REASONS.map((r) => { const l = tag[r.id], good = l !== undefined && r.ok.includes(l); return <button key={r.id} type="button" data-drop={r.id} aria-pressed={sel === r.id} onClick={() => setSel(sel === r.id ? null : r.id)} style={{ flex: 1, minHeight: 84, display: "flex", alignItems: "center", gap: 20, padding: "0 26px", textAlign: "left", fontSize: 48, fontWeight: 500, borderRadius: 8, background: sel === r.id ? "#fff6d0" : "#fff", border: `${sel === r.id ? 6 : 3}px solid ${sel === r.id ? "#1d2b24" : exp && l !== undefined ? (good ? "#1b7355" : "#c93a22") : "#5d7568"}` }}>
      <span style={{ flex: 1 }}><b>{r.id}.</b> {r.t}</span>{exp && l !== undefined && !good && <b style={{ fontSize: 36, color: "#c93a22" }}>다시 보기</b>}{l !== undefined ? <Tag i={l} size={36} /> : <span style={{ border: "3px dashed #8fa398", borderRadius: 8, padding: "6px 24px", fontSize: 36, color: "#5b6e64" }}>이름표</span>}</button>; })}
    <div style={{ display: "flex", gap: 12, justifyContent: "space-between", background: "#dce8e0", borderRadius: 10, padding: 14 }}>{LABELS.map((l, i) => <button key={l} type="button" aria-label={`이름표 ${i + 1} ${l}`} {...bind(String(i))} style={{ touchAction: "none", minHeight: 72, border: 0, background: "transparent", padding: 0 }}><Tag i={i} size={36} /></button>)}</div>
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}><Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn><p style={{ flex: 1, fontSize: 40, lineHeight: 1.3 }}>{exp ? (cur ? <><b>{cur.ok[0] + 1} {LABELS[cur.ok[0]]}.</b> {cur.why}</> : "이유를 누르면 해설이 나온다.") : sel ? "이제 이름표를 누른다." : "이유를 누르고 이름표를 누른다."}</p><Btn onClick={() => { setTag({}); setSel(null); }}>모두 떼기</Btn></div>
  </div>;
}
