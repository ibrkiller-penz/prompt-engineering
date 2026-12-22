import { useContext, type ReactNode } from "react";
import { Btn, Flap, Row } from "../kit";
import { SlideCtx, setMem, useBoard } from "../store";
import { Rounds } from "./rounds";
// 멈춤 연극. 대본이 한 줄씩 나오고, 관객이 "멈춤"을 외친 줄에 빨간 띠가 걸린다.
// 멈춘 뒤에는 손든 수를 적고, 대사 한 줄을 눌러 그 자리에서 바꿔 적은 다음 그 줄부터 다시 읽는다.

export interface PlayLine { who: string; /** 문장마다 나눠 적는다. 근거 찾기에서 문장 단위로 누른다 */ t: string[] }
const RED = "#c93a22";

export function StopPlay({ lines, kind, why, examples, spot, alias }: {
  lines: PlayLine[]; kind: "오해" | "의견 차이"; why: ReactNode;
  /** 바꾼 대사 예. 없으면 대사 바꾸기가 없다 */ examples?: string[];
  /** 근거가 되는 말 누르기. at 은 [줄, 문장] */ spot?: { at: [number, number]; why: ReactNode; check: { q: string; a: ReactNode } };
  /** 반에 같은 이름이 있을 때 쓸 단추 */ alias?: boolean;
}) {
  const { lesson, slide, step } = useContext(SlideCtx);
  const setStep = (k: number) => setMem(`step:${lesson}:${slide}`, k);
  const [at, setAt] = useBoard<number | null>("at", null);
  const [held, setHeld] = useBoard("held", false);
  const [tab, setTab] = useBoard<1 | 2>("tab", 1);
  const [ans, setAns] = useBoard("ans", false);
  const [pick, setPick] = useBoard<number | null>("pick", null);
  const [txt, setTxt] = useBoard<Record<number, string>>("txt", {});
  const [again, setAgain] = useBoard("again", false);
  const [spots, setSpots] = useBoard<Record<string, boolean>>("spots", {});
  const [exp, setExp] = useBoard("exp", false);
  const [ex, setEx] = useBoard("ex", false);
  const [ab, setAb] = useBoard("alias", false, true);
  const nm = (w: string) => (ab && alias ? ({ 은수: "가", 도윤: "나" } as Record<string, string>)[w] ?? w : w);
  const ren = (s: ReactNode) => (ab && alias && typeof s === "string" ? s.replace(/은수의/g, "가의").replace(/도윤은/g, "나는").replace(/도윤이/g, "나가").replace(/은수가/g, "가가").replace(/은수/g, "가").replace(/도윤/g, "나") : s);
  const stopped = held && at === step;
  const last = lines.length - 1;
  const end = again && pick !== null ? pick : step;
  const stop = () => { setAt(step); setHeld(true); setTab(1); setAns(false); setEx(false); setExp(false); };
  const resume = () => { setHeld(false); setAgain(false); setPick(null); };
  const restart = () => { resume(); setAt(null); setStep(0); };
  const roles = [...new Set(lines.map((l) => l.who))];

  const row = (l: PlayLine, i: number) => {
    const now = !stopped && i === step;
    const mine = stopped && pick === i;
    const can = stopped && !spot && !again;
    const body = (
      <>
        <b style={{ flex: "none", width: 112, fontSize: 34, color: l.who === "AI" ? "#1f66a8" : "var(--unit)", paddingTop: 3 }}>{nm(l.who)}</b>
        <span style={{ flex: 1, textDecoration: mine ? "line-through" : undefined, textDecorationThickness: 4, color: mine ? "#5b6e64" : undefined }}>
          {l.t.map((s, j) => {
            const k = `${i}:${j}`;
            if (!spot || !stopped) return <span key={k}>{s} </span>;
            const hit = exp && spot.at[0] === i && spot.at[1] === j;
            return <button key={k} type="button" aria-pressed={!!spots[k]} onClick={() => { setSpots((p) => ({ ...p, [k]: !p[k] })); setTab(2); }} style={{ textAlign: "left", minHeight: 64, fontSize: 36, padding: "2px 14px", margin: "0 6px 4px 0", borderRadius: 30, border: `5px solid ${spots[k] ? RED : "#bccdc3"}`, background: hit ? "#ffe27a" : "#fff", lineHeight: 1.3 }}>{s}{hit && <b style={{ display: "block", fontSize: 28, color: "#1b7355" }}>여기서 되말했다</b>}</button>;
          })}
        </span>
      </>
    );
    const st = { display: "flex", gap: 14, width: "100%", textAlign: "left" as const, padding: "9px 18px", fontSize: 40, fontWeight: 500, lineHeight: 1.34, borderRadius: 8, borderLeft: `10px solid ${now ? "#1d2b24" : "transparent"}`, background: now ? "#ffe27a" : "transparent" };
    return (
      <div key={i}>
        {can ? <button type="button" aria-label={`${i + 1}번째 대사 바꾸기`} onClick={() => { setPick(mine ? null : i); setTab(2); }} style={{ ...st, border: "3px dashed #8fa398", borderLeft: "10px solid #8fa398", background: mine ? "#eef2ef" : "#fff", minHeight: 68 }}>{body}</button> : <div style={st}>{body}</div>}
        {mine && (
          <label style={{ display: "flex", gap: 14, alignItems: "center", margin: "6px 0 0", padding: "4px 18px", background: "#fff6d0", border: `6px solid ${again ? "#1d2b24" : "#e4cd74"}`, borderRadius: 8 }}>
            <b style={{ flex: "none", width: 112, fontSize: 30, lineHeight: 1.2 }}>바꾼<br />대사</b>
            <textarea aria-label="바꾼 대사" value={txt[i] ?? ""} onChange={(e) => setTxt((p) => ({ ...p, [i]: e.target.value }))} placeholder="펜으로 쓰거나, 눌러서 자판으로 쓴다" spellCheck={false} style={{ flex: 1, height: 100, resize: "none", background: "transparent", fontSize: 40, fontWeight: 700, lineHeight: 1.35, userSelect: "text", WebkitUserSelect: "text" }} />
          </label>
        )}
        {at === i && end >= i && !again && pick === null && <div style={{ background: RED, color: "#fff", fontSize: 28, fontWeight: 700, textAlign: "center", borderRadius: 4, lineHeight: 1.3 }}>여기서 멈춤</div>}
      </div>
    );
  };

  return (
    <Row gap={32} style={{ flex: 1, minHeight: 0 }}>
      <section aria-label="대본" style={{ flex: 1, minWidth: 0, background: "#fff", border: stopped ? `10px solid ${again ? "#1b7355" : RED}` : "2px solid var(--rule)", padding: stopped ? 14 : 22, borderRadius: 6, display: "flex", flexDirection: "column", gap: spot && stopped ? 0 : 8 }}>
        {lines.map((l, i) => (i <= end ? row(l, i) : null))}
        {again && pick !== null && <p style={{ fontSize: 34, padding: "14px 18px", lineHeight: 1.4 }}>바꾼 대사부터 다시 읽는다. 그다음 말은 두 사람이 이어서 해 본다.</p>}
      </section>
      <aside style={{ width: 660, flex: "none", display: "flex", flexDirection: "column", gap: 20 }}>
        {!stopped ? (
          <>
            <button type="button" onClick={stop} style={{ width: 400, height: 400, margin: "0 auto", background: RED, color: "#fff", fontSize: 124, fontWeight: 700, clipPath: "polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)" }}>멈춤</button>
            <p style={{ fontSize: 36, textAlign: "center", lineHeight: 1.4 }}>말이 어긋나기 시작하면<br />다 같이 “멈춤!”</p>
            <Row gap={16}><Btn big disabled={step >= last} onClick={() => setStep(step + 1)} style={{ flex: 1 }}>{step >= last ? "끝 줄이다" : "다음 줄"}</Btn><Btn onClick={restart}>처음부터</Btn></Row>
            {alias && <Btn on={ab} onClick={() => setAb(!ab)} style={{ alignSelf: "center" }}>{ab ? "은수, 도윤으로 읽기" : "이름을 가, 나로 읽기"}</Btn>}
          </>
        ) : (
          <>
            <div style={{ background: again ? "#1b7355" : RED, color: "#fff", borderRadius: 8, display: "flex", alignItems: "center", padding: "12px 20px 12px 32px" }}><b style={{ flex: 1, fontSize: 64, lineHeight: 1.2 }}>{again ? "다시 읽기" : "멈춤"}</b><Btn onClick={resume} style={{ color: "#1d2b24" }}>{again ? "원래 대본으로" : "이어 읽기"}</Btn></div>
            {!again && <Row gap={14}><Btn on={tab === 1} onClick={() => setTab(1)} style={{ flex: 1, padding: "14px 10px" }}>1 손들기</Btn><Btn on={tab === 2} onClick={() => setTab(2)} style={{ flex: 1, padding: "14px 10px" }}>{spot ? "2 까닭이 되는 말" : "2 대사 바꾸기"}</Btn></Row>}
            {!again && tab === 1 && (
              <>
                <Rounds bare id="hand" rounds={["1차"]} barH={ans ? 110 : 230} size={36} options={[{ n: 1, label: "못 알아들었다" }, { n: 2, label: "생각이 다르다" }]} />
                <Row gap={18} align="center"><Btn on={ans} onClick={() => setAns(!ans)} style={{ flex: "none" }}>{ans ? "답 가리기" : "답 보기"}</Btn>{ans && <b style={{ fontSize: 36, lineHeight: 1.2 }}>{kind === "오해" ? "못 알아들었다 (오해)" : "생각이 다르다 (의견 차이)"}</b>}</Row>
                {ans && <p style={{ fontSize: 32, lineHeight: 1.4 }}>{ren(why)}</p>}
              </>
            )}
            {!again && tab === 2 && !spot && (
              <>
                <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.4 }}>{pick === null ? "대본에서 바꿀 대사를 누른다." : `${nm(lines[pick].who)}의 대사를 노란 칸에 적는다.`}</p>
                <Btn big kind="fill" disabled={pick === null} onClick={() => setAgain(true)}>이 줄부터 다시 읽기</Btn>
                <Btn on={ex} onClick={() => setEx(!ex)}>{ex ? "예시 가리기" : "예시 보기"}</Btn>
                {ex && <div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "8px 24px", fontSize: 32, lineHeight: 1.35 }}>{examples?.map((e, i) => <p key={i} style={{ margin: "6px 0" }}>{ren(e)}</p>)}</div>}
              </>
            )}
            {again && (
              <>
                <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.45 }}>{roles.map(nm).join(", ")} 역이 노란 칸부터 읽는다.</p>
                <p style={{ fontSize: 38, lineHeight: 1.45 }}>이번에는 풀렸나?</p>
                <Btn big onClick={() => setAgain(false)}>대사 다시 고치기</Btn>
              </>
            )}
            {tab === 2 && spot && (
              <>
                <p style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.4 }}>그렇게 본 까닭이 되는 말을 대본에서 누른다.</p>
                <Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn>
                {exp && <p style={{ fontSize: 34, lineHeight: 1.4 }}>{spot.why}</p>}
                <Flap id="check" label={spot.check.q} size={34} minH={130}>{spot.check.a}</Flap>
              </>
            )}
          </>
        )}
      </aside>
    </Row>
  );
}
