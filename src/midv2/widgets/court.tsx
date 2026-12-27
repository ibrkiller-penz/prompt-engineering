import { type ReactNode } from "react";
import { Btn, Flap, Sort, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { Rounds, useRound } from "../../highv2/widgets/rounds";
// 모의 심의. 과제 안내를 늘 위에 두고 손가락 1, 2, 3으로 판정한다.

export const NOTICE = ["글감 찾기, 개요, 설문 문항 다듬기는 AI를 쓰고 밝히면 된다.", "자료 풀이와 결론, 발표문은 내가 쓴다."];
export const JUDGE = ["괜찮다", "밝히면 괜찮다", "안 된다"];

/** 이 과제에서 허용한 것. 줄을 누르면 노랗게 짚인다 */
export function NoticeBar() {
  const [on, setOn] = useBoard<number | null>("line", null);
  return (
    <section style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "12px 20px", display: "flex", gap: 22, alignItems: "center" }}>
      <b style={{ flex: "none", fontSize: 32, lineHeight: 1.3 }}>써도 되는 일,<br />안 되는 일</b>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 14 }}>{NOTICE.map((t, i) => <button key={t} type="button" aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)} style={{ minHeight: 84, fontSize: 34, fontWeight: 700, lineHeight: 1.3, borderRadius: 8, padding: "8px 18px", textAlign: "left", background: on === i ? "#ffe27a" : "#2a5744", color: on === i ? "#1d2b24" : "#fff", border: on === i ? "5px solid #fff" : "5px solid transparent", textWrap: "balance" }}>{t}</button>)}</div>
    </section>
  );
}

/** 사건 하나. 1차 투표, 1분 이야기, 2차 투표, 해설 */
export function Trial({ id, text, answer, why }: { id: string; text: ReactNode; /** 0,1,2 또는 갈리는 사건이면 null */ answer: number | null; why: ReactNode }) {
  const [exp, setExp] = useBoard("exp", false);
  const [r, setR] = useRound("j");
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 20 }}>
      <NoticeBar />
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "700px 1fr", gap: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, minHeight: 0 }}>
          <div style={{ background: "#fff", border: "2px solid var(--rule)", borderTop: "14px solid var(--unit)", borderRadius: 6, padding: "20px 32px", fontSize: exp || r === 1 ? 36 : 44, fontWeight: 500, lineHeight: 1.42, flex: exp ? "none" : 1, display: "flex", alignItems: "center" }}><p style={{ textWrap: "balance" }}>{text}</p></div>
          {!exp && r === 0 && <Btn big onClick={() => setR(1)}>1분 이야기하고 다시 들기</Btn>}
          {!exp && r === 1 && <Timer id={`talk-${id}`} sec={60} size={72} />}
          {exp && <div style={{ flex: 1, background: "#fff6d0", border: `6px ${answer === null ? "dashed #74459f" : "solid #1b7355"}`, borderRadius: 8, padding: "12px 26px" }}>
            <b style={{ display: "block", fontSize: 42, lineHeight: 1.3, marginBottom: 4, color: answer === null ? "#74459f" : "#1b7355" }}>{answer === null ? "생각이 갈리는 사건" : `${answer + 1} ${JUDGE[answer]}`}</b>
            <p style={{ fontSize: answer === null ? 32 : 36, lineHeight: 1.4 }}>{why}</p></div>}
          <Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn>
        </div>
        <Rounds id="j" rounds={["1차", "2차"]} size={36} barH={exp && answer !== null ? 196 : 252} mark={exp && answer !== null ? { i: answer, text: "안내로 정한 판정" } : undefined} options={JUDGE.map((label, i) => ({ n: i + 1, label }))} />
      </div>
    </div>
  );
}

const CARDS: { id: string; n: number; t: string; was?: string; to: string; why: string }[] = [
  { id: "1", n: 1, t: "맞춤법", was: "갈림", to: "3", why: "맞춤법 실력을 보는 평가다. 앞에서는 갈렸다." },
  { id: "2", n: 2, t: "설문 문항", was: "밝히면 괜찮다", to: "3", why: "표현을 다듬는 일이다. 이번에는 표현도 본다." },
  { id: "3", n: 3, t: "AI가 쓴 발표문", was: "안 된다", to: "3", why: "그대로다." },
  { id: "4", n: 4, t: "하지 않은 설문", was: "안 된다", to: "3", why: "어떤 과제에서도 같다." },
  { id: "5", n: 5, t: "글감 찾기", to: "2", why: "새 안내가 써도 된다고 한 일이고, 밝혔다." },
];
const BINS = JUDGE.map((label, i) => ({ id: String(i + 1), label: `${i + 1} ${label}` }));
const Face = ({ c, tag = true }: { c: (typeof CARDS)[number]; tag?: boolean }) => <span style={{ display: "block", lineHeight: 1.2 }}><b>{c.n}</b> {c.t}{tag && <span style={{ display: "block", fontSize: 28, color: "#41574b" }}>{c.was ? `앞: ${c.was}` : "새 사건"}</span>}</span>;

/** 과제 바꾸기. 같은 사건을 다른 과제에 다시 비춘다 */
export function SwapTask() {
  const [neu, setNeu] = useBoard("neu", false);
  const [look, setLook] = useBoard<string | null>("look", null);
  const [, setAt] = useBoard<Record<string, string>>("sort:swap", {});
  const cur = CARDS.find((c) => c.id === look);
  const small = { fontSize: 34, padding: "14px 0", flex: 1 } as const;
  return (
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "560px 1fr", gap: 32 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <section style={{ background: neu ? "#ffe27a" : "#17402f", color: neu ? "#1d2b24" : "#fff", borderRadius: 8, padding: "18px 26px", minHeight: 268, border: neu ? "6px solid #1d2b24" : "6px solid #17402f" }}>
          <b style={{ display: "block", fontSize: 32, marginBottom: 8 }}>{neu ? "바뀐 과제 안내" : "처음 과제 안내"}</b>
          {neu ? <p style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.38 }}>맞춤법과 표현도 보는 평가. AI는 글감을 찾을 때만 쓰고 밝힌다.</p> : NOTICE.map((t) => <p key={t} style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.35, marginBottom: 6, textWrap: "balance" }}>{t}</p>)}
        </section>
        <Btn big kind={neu ? "line" : "red"} onClick={() => { setNeu(!neu); setAt({}); setLook(null); }} style={neu ? { fontSize: 34, minHeight: 76, padding: "8px 20px" } : undefined}>{neu ? "앞 과제로 돌아가기" : "과제 바꾸기"}</Btn>
        {neu ? <>
          <p style={{ fontSize: 32, fontWeight: 700 }}>까닭을 들은 뒤 누르면 해설이 나온다</p>
          <div style={{ display: "flex", gap: 10 }}>{CARDS.map((c) => <Btn key={c.id} on={look === c.id} onClick={() => setLook(look === c.id ? null : c.id)} style={small}>{c.n}</Btn>)}</div>
          <Btn on={look === "moved"} onClick={() => setLook(look === "moved" ? null : "moved")}>자리를 옮긴 카드는?</Btn>
          {look && <p style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "10px 22px", fontSize: 32, lineHeight: 1.38 }}>{cur ? <><b>{cur.n} {JUDGE[+cur.to - 1]}.</b> {cur.why}</> : <><b>1번과 2번.</b> 무엇을 보는 평가인지에 따라 자리가 달라졌다.</>}</p>}
        </> : <p style={{ fontSize: 36, lineHeight: 1.45 }}>앞 과제 안내로 정한 자리다. 과제가 바뀌면 이 자리도 그대로일까?</p>}
      </div>
      {neu ? <Sort id="swap" size={34} binH={300} hideWhy bins={BINS} cards={CARDS.map((c) => ({ id: c.id, bin: c.to, text: <Face c={c} /> }))} /> : (
        <div className="hv-sort"><div className="hv-pile" style={{ alignItems: "center", gap: 24 }}><div className="hv-card" style={{ fontSize: 34, borderStyle: "dashed" }}><Face c={CARDS[0]} tag={false} /></div><span style={{ fontSize: 34, fontWeight: 700 }}>판정이 갈렸다</span></div>
          <div className="hv-bins" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>{BINS.map((b, i) => <div key={b.id} className="hv-bin"><h4>{b.label}</h4>{CARDS.filter((c) => c.was === JUDGE[i]).map((c) => <div key={c.id} className="hv-card" style={{ fontSize: 34 }}><Face c={c} tag={false} /></div>)}</div>)}</div></div>
      )}
    </div>
  );
}

const REC = [
  { id: "a", text: "가. 학교에서 쓰게 해 준 AI를 썼다.", bin: "1", why: "쓴 도구" }, { id: "b", text: "나. 개요와 설문 문항에 썼다.", bin: "2", why: "쓴 곳" },
  { id: "c", text: "다. 내 말을 되말해 주었다.", bin: "3", why: "AI가 한 일" }, { id: "d", text: "라. 설문 문항을 읽기 쉽게 다듬었다.", bin: "3", why: "AI가 한 일" },
  { id: "e", text: "마. 다섯 문장을 자료와 맞춰 보고, 둘은 고치고 둘은 뺐다.", bin: "4", why: "내가 확인하고 고친 일" }, { id: "f", text: "바. 발표문은 내가 직접 쓴다.", bin: "4", why: "내가 확인하고 고친 일" },
];
export const BOXES = ["쓴 도구", "쓴 곳", "AI가 한 일", "내가 확인하고 고친 일"];
/** 표시문 네 칸. 카드를 모두 옮기면 빠진 사용을 찾는 화면이 열린다 */
export function FourBoxes({ step }: { step: number }) {
  const [at, setAt] = useBoard<Record<string, string>>("sort:rec", {});
  const [full, setFull] = useBoard("full", false);
  // 한 칸에 네 장이 들어가면 글이 겹치므로 넷째 장은 돌려보낸다
  const onMove = (c: string, b: string | null) => { const over = !!b && REC.filter((x) => x.id !== c && at[x.id] === b).length >= 3; setFull(over); if (over) setAt((p) => { const n = { ...p }; delete n[c]; return n; }); };
  const [miss, setMiss] = useBoard("miss", false);
  const [hint, setHint] = useBoard("hintm", false);
  const all = REC.every((c) => at[c.id]);
  if (miss) return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}><b style={{ fontSize: 64, flex: 1 }}>빠진 일은 없나?</b><Btn on={hint} onClick={() => setHint(!hint)}>{hint ? "힌트 가리기" : "힌트"}</Btn><Btn onClick={() => setMiss(false)}>네 칸으로 돌아가기</Btn></div>
      <p style={{ fontSize: 38, lineHeight: 1.4, minHeight: 108 }}>{hint && "첫 시간, 9차시, 10차시, 11차시, 그리고 오늘 본 발표 끝부분 두 개. 서윤이 AI에게 무엇을 부탁했지?"}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 18 }}>{[["4월 5일", "발표문을 통째로 써 달라고 했다. 쓰지 않았다."], ["4월 29일", "분실물 이야기에 쓸 자료를 찾아 달라고 했다."], ["5월 10일", "설문 숫자로 문장 세 개를 만들게 했다."], ["5월 12일", "내 생각에 반대하는 까닭을 물었다."], ["5월 14일", "발표 끝부분도 써 보게 했다. 쓰지 않았다."]].map(([d, t], i) => (
        <Flap key={d} id={`m${i + 1}`} label={`빠진 일 ${i + 1}`} size={38} minH={290}><p><b style={{ display: "block", fontSize: 48, marginBottom: 14 }}>{d}</b>{t}</p></Flap>))}</div>
      <Flap id="m6" label="발표에 그대로 옮기지 않았어도 적을까?" size={36} minH={140}>생각에 도움을 받았으니 적는다. 설문 숫자로 문장을 만든 일은 “자료 풀이는 내가 쓴다”는 안내와 가까우니 선생님께 여쭙는다.</Flap>
    </div>
  );
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", position: "relative" }}>
      <Sort id="rec" size={34} binH={320} onMove={onMove} cards={REC.map((c) => ({ ...c, text: <span style={{ display: "block", lineHeight: 1.22, textWrap: "balance" }}>{c.text}</span> }))} bins={BOXES.map((b, i) => ({ id: String(i + 1), label: <span style={{ display: "block", fontSize: 36, whiteSpace: "nowrap", visibility: step > i ? "visible" : "hidden" }}>{b}</span> }))} />
      {full && <p role="status" style={{ position: "absolute", right: 0, bottom: 0, fontSize: 36, fontWeight: 700, background: "#ffe27a", borderRadius: 8, padding: "14px 24px" }}>한 칸에 세 장까지 놓는다.</p>}
      {all && <Btn big kind="fill" onClick={() => setMiss(true)} style={{ position: "absolute", right: 0, top: 0, minHeight: 92 }}>그런데 이게 다일까?</Btn>}
    </div>
  );
}
