import { useEffect, useState, type ReactNode } from "react";
import { Btn, useSortPlaces, type SortCard } from "../kit";
import { useBoard, useStep } from "../store";
// 6차시 7장에서 나눈 네 칸을 8, 9, 11장이 이어서 쓴다
export const BOXES = [{ id: "1", old: "왜 하나", name: "문제" }, { id: "2", old: "꼭 지킬 것", name: "기준" }, { id: "3", old: "이번에 안 할 것", name: "안 할 것" }, { id: "4", old: "어디까지 하면 끝", name: "끝나는 기준" }];
export const WHY = "신입생이 원하는 동아리에 가입하도록 돕기";
export const CARDS: (SortCard & { text: string; def: string })[] = [
  { id: "time", text: "발표는 15분", bin: ["4", "2"], def: "4", why: "갈리는 카드. “꼭 지킬 것”에 놓아도 된다. 끝에 놓으면 다 됐는지 시계로 잴 수 있다." },
  { id: "easy", text: "“간단하게”는 어려운 말 없이", bin: "2", def: "2", why: "만드는 내내 지켜야 한다." },
  { id: "join", text: "가장 중요한 것은 가입하는 방법", bin: "2", def: "2", why: "여러 내용 중 무엇이 앞에 올지 정해 준다." },
  { id: "skip", text: "동아리마다의 소개는 뺀다", bin: "3", def: "3", why: "각 동아리가 직접 한다. 말하지 않으면 AI가 넣기 쉽다." },
  { id: "end", text: "날짜, 장소, 가입 방법이 들어가고 학생회가 확인하면 끝", bin: "4", def: "4", why: "다른 사람이 봐도 끝났는지 알 수 있다." },
];
/** 7장. 한 칸에 네 장 넘게 몰리면 카드가 눌려 글이 겹친다. 이때만 글을 줄인다 */
export const TightBins = () => <style>{".hv-bin .hv-card{flex:none} .hv-bin:has(.hv-card:nth-of-type(4)){gap:6px;padding:10px 14px} .hv-bin:has(.hv-card:nth-of-type(4)) .hv-card{font-size:28px!important;line-height:1.2;padding:4px 12px}"}</style>;
/** heads: 칸 이름. 아직 옮기지 않은 카드는 권하는 칸에 놓인 것으로 본다 */
export function FourBoxes({ heads, first, h = 570 }: { heads: ReactNode[]; first?: ReactNode; h?: number }) {
  const [at] = useSortPlaces("four");
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22 }}>{BOXES.map((b, i) => {
    // 한 칸에 여러 장이 몰려도 넘치지 않게 글을 줄인다
    const inn = CARDS.filter((c) => (at[c.id] ?? c.def) === b.id), many = inn.length + (first && i === 0 ? 1 : 0) > 3;
    return (
    <section key={b.id} style={{ height: h, background: "#fff", border: "3px solid #bccdc3", borderTop: "14px solid var(--unit)", borderRadius: 8, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
      <h3 style={{ minHeight: 100, display: "grid", placeItems: "center", textAlign: "center", fontSize: 44, fontWeight: 700, lineHeight: 1.25 }}>{heads[i]}</h3>
      {i === 0 && first}
      {inn.map((c) => <p key={c.id} style={{ fontSize: many ? 28 : 36, lineHeight: many ? 1.25 : 1.35, fontWeight: 500, background: "#eaf1ec", borderRadius: 6, padding: many ? "4px 10px" : "10px 16px" }}>{c.text}</p>)}
    </section>); })}</div>;
}
export function Reset4() { const [at, set] = useSortPlaces("four"); return <Btn disabled={!Object.keys(at).length} onClick={() => set({})}>카드 모두 꺼내기</Btn>; }
/** 8장 제목. 학생이 1번 칸에 카드를 놓았다면 비었다고 하지 않는다 */
export function WhyTitle() { const [at] = useSortPlaces("four"); return Object.values(at).includes("1") ? "“왜 하나”를 태오에게 묻자" : "“왜 하나”가 비어 있다"; }
/** 8장. 빈 칸 열기 */
export function EmptyWhy() {
  const [open, setOpen] = useBoard("why", false);
  const [at] = useSortPlaces("four");
  return <FourBoxes heads={BOXES.map((b) => b.old)} first={
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ flex: 1, minHeight: 0, borderRadius: 8, fontWeight: 700, lineHeight: 1.4, background: open ? "#ffe27a" : "#17402f", color: open ? "#1d2b24" : "#fff", fontSize: open ? 46 : 40, padding: 20, animation: open ? "hv-open .25s ease-out" : undefined }}>{open ? WHY : Object.values(at).includes("1") ? "태오에게 묻기" : <>비어 있다<br />태오에게 묻기</>}</button>} />;
}
/** 9장. 칸 이름이 [다음]마다 하나씩 바뀐다 */
export function Rename() {
  const step = useStep();
  return <FourBoxes h={560} first={<p style={{ fontSize: 36, lineHeight: 1.35, fontWeight: 500, background: "#eaf1ec", borderRadius: 6, padding: "10px 16px" }}>{WHY}</p>} heads={BOXES.map((b, i) => step > i
    ? <span key="n" style={{ display: "block", animation: "hv-open .25s ease-out" }}><span style={{ display: "block", fontSize: 28, fontWeight: 500, color: "#41574b" }}>{b.old}</span><span style={{ fontSize: 60, color: "var(--unit)" }}>{b.name}</span></span> : b.old)} />;
}
/** 11장. 누르면 10초만 보인다 */
export function Peek() {
  const [left, setLeft] = useState(0);
  useEffect(() => { if (left <= 0) return; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t); }, [left]);
  return <>
    <Btn onClick={() => setLeft(10)}>네 칸 다시 보기 (10초)</Btn>
    {left > 0 && <div role="dialog" aria-label="네 칸 다시 보기" onClick={() => setLeft(0)} style={{ position: "absolute", inset: 0, zIndex: 10, background: "#eaf1ec", padding: "40px 80px", display: "flex", flexDirection: "column", gap: 30, justifyContent: "center" }}>
      <p style={{ display: "flex", alignItems: "center", fontSize: 48, fontWeight: 700 }}><span style={{ flex: 1 }}>잠깐만 다시 보기</span><span style={{ fontSize: 120, lineHeight: 1, color: "var(--unit)" }}>{left}</span></p>
      <FourBoxes h={600} heads={BOXES.map((b) => b.name)} first={<p style={{ fontSize: 36, lineHeight: 1.35, fontWeight: 500, background: "#eaf1ec", borderRadius: 6, padding: "10px 16px" }}>{WHY}</p>} />
    </div>}
  </>;
}
