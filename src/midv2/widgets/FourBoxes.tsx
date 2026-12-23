import { useEffect, useState, type ReactNode } from "react";
import { Btn, useSortPlaces, type SortCard } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
// 6차시 7장에서 나눈 네 칸을 8, 9, 11장이 이어서 쓴다
export const BOXES = [{ id: "1", old: "왜 하나", name: "문제" }, { id: "2", old: "꼭 지킬 것", name: "기준" }, { id: "3", old: "이번에 안 할 것", name: "안 할 것" }, { id: "4", old: "어디까지 하면 끝", name: "끝나는 기준" }];
export const WHY = "여섯 명이 다 같이 점심을 먹으려고";
export const END = "메뉴와 앉을 곳이 정해지고, 모둠 여섯 명이 좋다고 하면 끝";
export const CARDS: (SortCard & { text: string; def: string; /** ‘안 할 것’ 칸에서 읽는 말 */ no?: string })[] = [
  { id: "six", text: "모둠은 6명", bin: ["2", "1"], def: "2", why: "갈리는 카드다. 여섯 명 몫을 준비해야 하니 “꼭 지킬 것”이다. “여섯 명이 함께”가 까닭이라고 보면 “왜 하나”도 된다." },
  { id: "won", text: "한 사람 8천 원까지", bin: "2", def: "2", why: "무엇을 고르든 넘으면 안 된다." },
  { id: "nut", text: "땅콩은 안 된다", no: "땅콩 넣지 않기", bin: ["2", "3"], def: "2", why: "꼭 지켜야 한다. “땅콩을 넣지 않기”로 읽어 “안 할 것”에 놓아도 된다. 빠지면 가장 위험한 조건이다." },
  { id: "hour", text: "12시부터 1시까지", bin: ["2", "4"], def: "2", why: "한 시간을 넘기면 안 된다. 다 됐는지 시계로 확인하겠다고 하면 “어디까지 하면 끝”도 된다." },
  { id: "in", text: "과학관 안에서만", no: "과학관 밖으로 나가지 않기", bin: ["3", "2"], def: "3", why: "“과학관 밖으로 나가지 않기”로 바꿔 읽으면 “안 할 것”이다. “꼭 지킬 것”도 된다." },
];
/** 7장. 한 칸에 다섯 장이 다 몰리면 카드가 눌려 글이 겹친다. 이때만 글을 줄인다 */
export const TightBins = () => <style>{".hv-bin .hv-card{flex:none} .hv-bin:has(.hv-card:nth-of-type(5)){gap:6px;padding:10px 14px} .hv-bin:has(.hv-card:nth-of-type(5)) .hv-card{font-size:32px!important;line-height:1.2;padding:4px 12px}"}</style>;
type Slots = Record<number, ReactNode>;
/** heads: 칸 이름. extra: 칸마다 맨 위에 놓을 것. 아직 옮기지 않은 카드는 권하는 칸에 놓인 것으로 본다 */
export function FourBoxes({ heads, extra = {}, h = 570 }: { heads: ReactNode[]; extra?: Slots; h?: number }) {
  const [at] = useSortPlaces("four");
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22 }}>{BOXES.map((b, i) => {
    const inn = CARDS.filter((c) => (at[c.id] ?? c.def) === b.id), many = inn.length + (extra[i] ? 1 : 0) > 4;
    return (
    <section key={b.id} style={{ height: h, background: "#fff", border: "3px solid #bccdc3", borderTop: "14px solid var(--unit)", borderRadius: 8, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
      <h3 style={{ minHeight: 100, display: "grid", placeItems: "center", textAlign: "center", fontSize: 44, fontWeight: 700, lineHeight: 1.25 }}>{heads[i]}</h3>
      {extra[i]}
      {inn.map((c) => <p key={c.id} style={{ fontSize: many ? 32 : 40, lineHeight: 1.3, fontWeight: 500, background: "#eaf1ec", borderRadius: 6, padding: many ? "4px 12px" : "12px 18px" }}>{b.id === "3" && c.no ? c.no : c.text}</p>)}
    </section>); })}</div>;
}
const Said = ({ children }: { children: ReactNode }) => <p style={{ fontSize: 40, lineHeight: 1.35, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "12px 18px" }}>{children}</p>;
const FULL: Slots = { 0: <Said>{WHY}</Said>, 3: <Said>{END}</Said> };
export function Reset4() { const [at, set] = useSortPlaces("four"); return <Btn disabled={!Object.keys(at).length} onClick={() => set({})}>카드 모두 꺼내기</Btn>; }
/** 8장. 도현에게 묻지 않은 두 칸을 연다 */
export function EmptyTwo() {
  const [open, setOpen] = useBoard<Record<string, boolean>>("two", {});
  const lid = (k: string, text: string) => <button type="button" aria-expanded={!!open[k]} onClick={() => setOpen((p) => ({ ...p, [k]: !p[k] }))} style={{ flex: 1, minHeight: 0, borderRadius: 8, fontWeight: 700, lineHeight: 1.4, background: open[k] ? "#ffe27a" : "#17402f", color: open[k] ? "#1d2b24" : "#fff", fontSize: open[k] ? 44 : 42, padding: 18, animation: open[k] ? "hv-open .25s ease-out" : undefined }}>{open[k] ? text : <>아직 모른다<br />도현에게 묻기</>}</button>;
  return <FourBoxes heads={BOXES.map((b) => b.old)} extra={{ 0: lid("why", WHY), 3: lid("end", END) }} />;
}
/** 9장. 칸 이름이 [다음]마다 하나씩 바뀐다 */
export function Rename() {
  const step = useStep();
  return <FourBoxes h={600} extra={FULL} heads={BOXES.map((b, i) => step > i
    ? <span key="n" style={{ display: "block", animation: "hv-open .25s ease-out" }}><span style={{ display: "block", fontSize: 28, fontWeight: 500, color: "#41574b" }}>{b.old}</span><span style={{ fontSize: 56, color: "var(--unit)" }}>{b.name}</span></span> : b.old)} />;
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
