import { useEffect, useState, type ReactNode } from "react";
import { Btn, useSortPlaces, type SortCard } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
// 6차시 7장에서 나눈 네 칸을 8, 9, 11장이 이어서 쓴다
export const BOXES = [{ id: "1", name: "왜 하나" }, { id: "2", name: "꼭 지킬 것" }, { id: "3", name: "안 할 것" }, { id: "4", name: "어디까지 하면 끝" }];
export const WHY = "네 명이 사이좋게 나눠 먹으려고";
export const END = "네 명이 다 좋다고 하면 끝";
export const CARDS: (SortCard & { text: string; def: string; /** ‘안 할 것’ 칸에서 읽는 말 */ no?: string })[] = [
  { id: "four", text: "모둠은 네 명", bin: ["2", "1"], def: "2", why: "네 명 것을 사야 하니 “꼭 지킬 것”이다. “왜 하나”도 된다." },
  { id: "won", text: "한 사람 천 원까지", bin: "2", def: "2", why: "무엇을 골라도 넘으면 안 된다." },
  { id: "milk", text: "우유는 안 된다", no: "우유 든 것 고르기", bin: ["2", "3"], def: "2", why: "꼭 지켜야 한다. “우유 든 것 고르기”로 바꿔 읽으면 “안 할 것”도 된다." },
  { id: "room", text: "부스러기 많은 것 안 고르기", no: "부스러기 많은 것 고르기", bin: ["3", "2"], def: "3", why: "교실에서 먹고 치워야 해서 나온 말이다. “안 할 것”이다. “꼭 지킬 것”도 된다." },
];
/** 7장. 한 칸에 네 장이 다 몰리면 카드가 눌려 글이 겹친다. 이때만 글을 줄인다 */
export const TightBins = () => <style>{".hv-bin .hv-card{flex:none} .hv-bin:has(.hv-card:nth-of-type(4)){gap:6px;padding:10px 14px} .hv-bin:has(.hv-card:nth-of-type(4)) .hv-card{font-size:38px!important;line-height:1.2;padding:4px 12px}"}</style>;
type Slots = Record<number, ReactNode>;
/** heads: 칸 이름. extra: 칸마다 맨 위에 놓을 것. 아직 옮기지 않은 카드는 권하는 칸에 놓인 것으로 본다 */
export function FourBoxes({ heads, extra = {}, h = 570 }: { heads: ReactNode[]; extra?: Slots; h?: number }) {
  const [at] = useSortPlaces("four");
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22 }}>{BOXES.map((b, i) => {
    const inn = CARDS.filter((c) => (at[c.id] ?? c.def) === b.id), many = inn.length + (extra[i] ? 1 : 0) > 4;
    return (
    <section key={b.id} style={{ height: h, background: "#fff", border: "3px solid #bccdc3", borderTop: "14px solid var(--unit)", borderRadius: 8, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
      <h3 style={{ minHeight: 100, display: "grid", placeItems: "center", textAlign: "center", fontSize: 46, fontWeight: 700, lineHeight: 1.25 }}>{heads[i]}</h3>
      {extra[i]}
      {inn.map((c) => <p key={c.id} style={{ fontSize: many ? 38 : 44, lineHeight: 1.3, fontWeight: 500, background: "#eaf1ec", borderRadius: 6, padding: many ? "4px 12px" : "12px 18px" }}>{b.id === "3" && c.no ? c.no : c.text}</p>)}
    </section>); })}</div>;
}
const Said = ({ children }: { children: ReactNode }) => <p style={{ fontSize: 46, lineHeight: 1.35, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "12px 18px" }}>{children}</p>;
const FULL: Slots = { 0: <Said>{WHY}</Said>, 3: <Said>{END}</Said> };
export function Reset4() { const [at, set] = useSortPlaces("four"); return <Btn disabled={!Object.keys(at).length} onClick={() => set({})}>카드 모두 꺼내기</Btn>; }
/** 8장. 도윤에게 묻지 않은 두 칸을 연다 */
export function EmptyTwo() {
  const [open, setOpen] = useBoard<Record<string, boolean>>("two", {});
  const lid = (k: string, text: string) => <button type="button" aria-expanded={!!open[k]} onClick={() => setOpen((p) => ({ ...p, [k]: !p[k] }))} style={{ flex: 1, minHeight: 0, borderRadius: 8, fontWeight: 700, lineHeight: 1.4, background: open[k] ? "#ffe27a" : "#17402f", color: open[k] ? "#1d2b24" : "#fff", fontSize: open[k] ? 50 : 46, padding: 18, animation: open[k] ? "hv-open .25s ease-out" : undefined }}>{open[k] ? text : <>아직 모른다<br />도윤이에게 묻기</>}</button>;
  return <FourBoxes heads={BOXES.map((b) => b.name)} extra={{ 0: lid("why", WHY), 3: lid("end", END) }} />;
}
/** 9장. 칸 안의 말만 보고 반이 이름을 외치면 [다음]마다 이름이 나온다 */
export function NameBoxes() {
  const step = useStep();
  return <FourBoxes h={680} extra={FULL} heads={BOXES.map((b, i) => step > i ? <span key="n" style={{ color: "var(--unit)", fontSize: 50, animation: "hv-open .25s ease-out" }}>{b.name}</span> : <span key="q" style={{ fontSize: 76 }}>?</span>)} />;
}
/** 11장. 누르면 10초만 보인다 */
export function Peek() {
  const [left, setLeft] = useState(0);
  useEffect(() => { if (left <= 0) return; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t); }, [left]);
  return <>
    <Btn onClick={() => setLeft(10)}>네 칸 다시 보기 (10초)</Btn>
    {left > 0 && <div role="dialog" aria-label="네 칸 다시 보기" onClick={() => setLeft(0)} style={{ position: "absolute", inset: 0, zIndex: 10, background: "#eaf1ec", padding: "40px 80px", display: "flex", flexDirection: "column", gap: 30, justifyContent: "center" }}>
      <p style={{ display: "flex", alignItems: "center", fontSize: 48, fontWeight: 700 }}><span style={{ flex: 1 }}>잠깐만 다시 보기</span><span style={{ fontSize: 120, lineHeight: 1, color: "var(--unit)" }}>{left}</span></p>
      <FourBoxes h={620} extra={FULL} heads={BOXES.map((b) => b.name)} />
    </div>}
  </>;
}
