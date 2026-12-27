import type { ReactNode } from "react";
import { Btn, Timer } from "../kit";
import { useBoard } from "../store";
import { LABELS, REASONS } from "./tags";
// 결정 뒤집기. 결정은 이유 여섯 개가 받치는 판이다. 카드가 상황을 바꾸면 흔들리는 이유를 눌러 기울인다.

type K = "ㄱ" | "ㄴ" | "ㄷ";
const CARDS: { k: K; t: string; shake: string[] | null; verdict: string; why: ReactNode }[] = [
  { k: "ㄱ", t: "다른 학교 학생 90명의 답을 얻었다", shake: ["다", "라"], verdict: "바꿀 만하다", why: <>물어본 사람이 늘었다. 같은 질문을 했는지 먼저 본다. 맞다면 “두 학교에서 답한 <span style={{ whiteSpace: "nowrap" }}>210명”까지</span> 넓힐 수 있다. <span style={{ whiteSpace: "nowrap" }}>“고등학생은”까지는</span> 아직 못 간다. 이유 ‘라’는 이제 자료로 맞춰 볼 수 있다.</> },
  { k: "ㄴ", t: "분량이 1쪽으로 줄었다", shake: ["가"], verdict: "버틴다", why: "120명까지만 말하는 가장 큰 이유는 ‘다’다. ‘다’는 그대로다. 줄일 것은 다른 문단이다." },
  { k: "ㄷ", t: "읽을 사람이 급식실 선생님으로 정해졌다", shake: null, verdict: "갈리는 카드", why: "누구까지 말할지는 그대로일 수 있다. 요일별 잔반을 앞에 쓰는 것처럼 보여 줄 순서는 바뀔 수 있다. “그래서 무엇이 바뀌고 무엇이 남나”를 말하면 된다." },
];
const VOTE = ["버틴다", "바꾼다"];

/** 기둥에 쓰는 짧은 말. 활동지에는 온 문장이 있다 */
const SHORT: Record<string, string> = { 가: "보고서는 2쪽까지다", 나: "1학년과 3학년의 답은 모른다", 다: "120명은 모두 2학년이다", 라: "다른 학교는 결과도 다를 것이다", 마: "틀리지 않는 것이 중요하다", 바: "결론이 너무 크다는 말을 들었다" };
export function FlipBoard() {
  const [now, setNow] = useBoard<K | null>("drawn", null);
  const [seen, setSeen] = useBoard<Partial<Record<K, boolean>>>("seen", {});
  const [shaken, setShaken] = useBoard<Record<string, boolean>>("shaken", {});
  const [vote, setVote] = useBoard<Partial<Record<K, number[]>>>("vote", {});
  const [done, setDone] = useBoard<Partial<Record<K, boolean>>>("explained", {});
  const [four, setFour] = useBoard("four", false);
  const list = REASONS.slice(0, four ? 4 : 6);
  const card = CARDS.find((c) => c.k === now);
  const isOff = (id: string) => !!now && !!shaken[`${now}:${id}`];
  const left = list.filter((r) => !isOff(r.id)).length;
  const exp = !!now && !!done[now];
  const v = (k: K) => vote[k] ?? [0, 0];
  const add = (i: number, d: number) => now && setVote((p) => ({ ...p, [now]: (p[now] ?? [0, 0]).map((x, j) => (j === i ? Math.max(0, x + d) : x)) }));
  const wipe = () => { setNow(null); setSeen({}); setShaken({}); setVote({}); setDone({}); };

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 28 }}>
      <div>
        {/* 결정 판 */}
        <div style={{ position: "relative", zIndex: 2, background: "#17402f", color: "#fff", borderRadius: 8, padding: "12px 32px", minHeight: 88, display: "flex", alignItems: "center", gap: 28 }}>
          <span style={{ fontSize: 32, flex: "none" }}>지민의 결정</span><b style={{ fontSize: 44, flex: 1, lineHeight: 1.25 }}>설문에 답한 2학년 120명까지만 말한다</b>
          {now && <span style={{ fontSize: 34, flex: "none" }}>받치는 이유 <b style={{ fontSize: 52, color: "#ffe27a" }}>{left}</b>개</span>}
        </div>
        {/* 이유 기둥 */}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${list.length},1fr)`, gap: 16, height: 320, padding: "0 14px", borderBottom: "10px solid #8a5a34" }}>
          {list.map((r) => {
            const off = isOff(r.id), hit = exp && card?.shake?.includes(r.id);
            const body = <><span style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2, background: "#ffe27a", color: "#1d2b24", padding: "6px 8px", width: "100%", textAlign: "center", textWrap: "balance" }}>{r.ok[0] + 1} {LABELS[r.ok[0]].t}</span><span style={{ flex: 1, display: "grid", placeItems: "center", padding: "0 14px", fontSize: 38, fontWeight: 500, lineHeight: 1.25 }}><span><b>{r.id}.</b> {SHORT[r.id]}</span></span></>;
            const st = { width: "100%", height: off ? 280 : 310, marginTop: off ? 30 : 0, display: "flex", flexDirection: "column" as const, alignItems: "stretch", textAlign: "left" as const, background: off ? "#d3dad6" : "#fff", color: off ? "#5b6e64" : "#1d2b24", borderStyle: off && !hit ? "dashed" : "solid", borderColor: hit ? "#1b7355" : off ? "#c93a22" : "#5d7568", borderWidth: hit ? 8 : off ? 4 : "0 4px 4px", transform: off ? "rotate(-6deg)" : undefined, transformOrigin: "0 100%", transition: "transform .3s" };
            return <div key={r.id} style={{ position: "relative", minWidth: 0 }}>
              {now ? <button type="button" aria-pressed={off} aria-label={`이유 ${r.id} ${off ? "흔들림" : "그대로"}`} onClick={() => setShaken((p) => ({ ...p, [`${now}:${r.id}`]: !p[`${now}:${r.id}`] }))} style={st}>{body}</button> : <div style={st}>{body}</div>}
              {off && <b style={{ position: "absolute", right: 0, bottom: -34, zIndex: 3, background: "#c93a22", color: "#fff", fontSize: 30, padding: "2px 14px", pointerEvents: "none" }}>흔들림</b>}
              {hit && <b style={{ position: "absolute", left: 0, bottom: -34, zIndex: 3, background: "#1b7355", color: "#fff", fontSize: 28, padding: "2px 10px", pointerEvents: "none" }}>예시 답</b>}
            </div>;
          })}
        </div>
      </div>
      {!card ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26 }}>{CARDS.map((c) => (
            <button key={c.k} type="button" aria-label={`${c.k} 카드 ${seen[c.k] ? "다시 보기" : "뒤집기"}`} onClick={() => { setNow(c.k); setSeen((p) => ({ ...p, [c.k]: true })); }} style={{ borderRadius: 12, border: seen[c.k] ? "4px solid #e4cd74" : "10px solid #fff", outline: "3px solid #17402f", background: seen[c.k] ? "#fff6d0" : "#17402f", color: seen[c.k] ? "#1d2b24" : "#fff", padding: 20, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 12, textAlign: "center" }}>
              {seen[c.k] ? <><b style={{ fontSize: 38, lineHeight: 1.3 }}>{c.k}. {c.t}</b><span style={{ fontSize: 34 }}>1 버틴다 <b>{v(c.k)[0]}</b>명, 2 바꾼다 <b>{v(c.k)[1]}</b>명</span></> : <><b style={{ fontSize: 120, lineHeight: 1 }}>{c.k}</b><span style={{ fontSize: 34 }}>눌러서 뒤집는다</span></>}
            </button>))}</div>
          <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}><Btn onClick={() => setFour(!four)}>{four ? "이유 여섯 개로" : "이유 네 개만 쓰기"}</Btn><Btn onClick={wipe}>처음부터</Btn></div>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "470px 1fr 560px", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ flex: 1, background: "#fff6d0", border: "5px solid #1d2b24", borderRadius: 12, padding: "14px 26px", display: "flex", flexDirection: "column", justifyContent: "center" }}><span style={{ fontSize: 32, fontWeight: 700, color: "#c93a22" }}>{card.k} 카드. 상황이 바뀌었다</span><b style={{ fontSize: 46, lineHeight: 1.32 }}>{card.t}</b></div>
            <Btn onClick={() => setNow(null)}>다음 카드</Btn>
          </div>
          {exp ? <div style={{ background: "#fff", border: `6px ${card.shake ? "solid #1b7355" : "dashed #74459f"}`, borderRadius: 8, padding: "12px 24px" }}><b style={{ fontSize: 42, lineHeight: 1.3, color: card.shake ? "#1b7355" : "#74459f" }}>{card.verdict}</b><p style={{ fontSize: card.k === "ㄱ" ? 34 : 36, lineHeight: 1.38, marginTop: 4 }}>{card.why}</p></div>
            : <div style={{ display: "flex", flexDirection: "column", gap: 10 }}><p style={{ fontSize: 34, fontWeight: 700, textAlign: "center" }}>흔들리는 이유를 누른다</p><Timer id={`flip${card.k}`} sec={60} size={92} /></div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {VOTE.map((t, i) => <div key={t} style={{ flex: 1, background: "#fff", border: "2px solid var(--rule)", borderRadius: 8, padding: "6px 16px", display: "flex", alignItems: "center", gap: 10 }}><b className="hv-num" style={{ fontSize: 32 }}>{i + 1}</b><b style={{ flex: 1, fontSize: 38 }}>{t}</b><output style={{ fontSize: 66, fontWeight: 700, width: 84, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{v(card.k)[i]}</output>{[-1, 1, 5].map((d) => <button key={d} type="button" aria-label={`${t} ${d > 0 ? "+" : "−"}${Math.abs(d)}`} onClick={() => add(i, d)} style={{ width: 76, height: 80, fontSize: 34, fontWeight: 700, border: "3px solid #1d2b24", borderRadius: 10, background: "#fff" }}>{d > 0 ? `+${d}` : "−1"}</button>)}</div>)}
            <Btn on={exp} onClick={() => setDone((p) => ({ ...p, [card.k]: !p[card.k] }))}>{exp ? "해설 가리기" : "해설"}</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
