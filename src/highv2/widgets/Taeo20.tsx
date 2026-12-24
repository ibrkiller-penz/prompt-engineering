import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Btn, Col, Row } from "../kit";
import { useBoard } from "../store";
import { Sure } from "./bits567";

// 6차시 전용 활동 B. 태오 스무고개. 결과가 6, 7, 8, 10장으로 이어진다
export const HIDDEN = [
  { t: "발표는 15분이다", hint: "시간" },
  { t: "“간단하게”는 짧게가 아니라 어려운 말 없이라는 뜻이다", hint: "말뜻" },
  { t: "가장 중요한 것은 가입하는 방법이다", hint: "맨 앞에 올 것" },
  { t: "동아리마다의 소개는 각 동아리가 직접 하므로 뺀다", hint: "뺄 것" },
  { t: "날짜, 장소, 가입 방법이 들어가고 학생회가 확인하면 끝이다", hint: "끝" },
];
export const ASK = "신입생에게 동아리 박람회를 소개하는 발표 자료 만들어 줘. 간단하게.";
interface G { total: number; log: boolean[]; open: number[]; /** 6장에서 연 것 */ late: number[]; hint: number[]; tbd: string[] }
const G0: G = { total: 20, log: [], open: [], late: [], hint: [], tbd: [] };
export function useGame() {
  const [h, setH] = useBoard<G[]>("taeo", [G0], true);
  const g = h[h.length - 1];
  return { g, left: g.total - g.log.length, act: (f: (g: G) => G) => setH((p) => [...p, f(p[p.length - 1])]), undo: () => setH((p) => (p.length > 1 ? p.slice(0, -1) : p)), can: h.length > 1, reset: () => setH([G0]) };
}

/** 덮개 다섯 개. 한 번 누르면 묻고, 다시 누르면 열린다 */
export function Lids({ late, h = 290 }: { late?: boolean; h?: number }) {
  const { g, left, act } = useGame();
  const [ask, setAsk] = useState<number | null>(null);
  const help = !late && left <= 10;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 18 }}>
      {HIDDEN.map((c, i) => {
        const order = g.open.indexOf(i), open = order >= 0, wasLate = g.late.includes(i);
        if (open) return (
          <div key={i} style={{ height: h, background: "#fff6d0", border: `5px ${wasLate ? "dashed #c93a22" : "solid #1b7355"}`, borderRadius: 8, padding: "12px 16px", display: "flex", flexDirection: "column", animation: "hv-open .25s ease-out" }}>
            <p style={{ fontSize: 28, fontWeight: 700, color: wasLate ? "#c93a22" : "#1b7355" }}>{i + 1}번, {wasLate ? "묻지 못했다" : `${order + 1}번째로 찾음`}</p>
            <p style={{ flex: 1, display: "grid", alignContent: "center", fontSize: c.t.length > 26 ? 34 : 38, fontWeight: 700, lineHeight: 1.32 }}>{c.t}</p>
          </div>
        );
        const asking = ask === i;
        return (
          <div key={i} style={{ height: h, display: "flex", flexDirection: "column", gap: 10 }}>
            <button type="button" aria-label={`${i + 1}번 덮개`} onClick={() => { if (asking) { act((x) => ({ ...x, open: [...x.open, i], late: late ? [...x.late, i] : x.late })); setAsk(null); } else setAsk(i); }}
              style={{ flex: 1, minHeight: 0, borderRadius: 8, background: asking ? "#ffe27a" : "#17402f", color: asking ? "#1d2b24" : "#fff", border: asking ? "6px solid #1d2b24" : "none", fontWeight: 700, lineHeight: 1.15 }}>
              {asking ? <span style={{ fontSize: 50 }}>열까요?<br /><span style={{ fontSize: 30, fontWeight: 500 }}>한 번 더 누르면 열린다</span></span> : <><span style={{ fontSize: 110, display: "block" }}>{i + 1}</span>{g.hint.includes(i) && <span style={{ fontSize: 40, background: "#ffe27a", color: "#1d2b24", borderRadius: 6, padding: "4px 18px", whiteSpace: "nowrap" }}>{c.hint}</span>}</>}
            </button>
            {asking ? <Btn onClick={() => setAsk(null)}>아직</Btn> : help && !g.hint.includes(i) && <Btn onClick={() => act((x) => ({ ...x, hint: [...x.hint, i] }))}>도움말</Btn>}
          </div>
        );
      })}
    </div>
  );
}

/** 물은 만큼 채워지는 점. 예는 채운 점, 아니요는 빈 점 */
function Track({ total, log }: { total: number; log: boolean[] }) {
  return <div role="img" aria-label={`${log.length}번 물음`} style={{ display: "flex", gap: 9 }}>{Array.from({ length: total }, (_, i) => {
    const a = log[i]; const now = i === log.length - 1;
    return <i key={i} style={{ width: 40, height: 40, borderRadius: "50%", boxSizing: "border-box", transform: now ? "scale(1.18)" : undefined, border: a === undefined ? "5px dotted #5d7568" : "7px solid #1f66a8", background: a ? "#1f66a8" : a === false ? "#fff" : "transparent" }} />;
  })}</div>;
}

export function LeftCount() {
  const { left } = useGame();
  return <div style={{ display: "flex", alignItems: "baseline", gap: 18, flex: "none" }}><span style={{ fontSize: 38, fontWeight: 700 }}>남은 질문</span><output style={{ fontSize: 116, fontWeight: 700, lineHeight: 0.8, minWidth: 140, textAlign: "right", color: left <= 3 ? "#c93a22" : "var(--unit)", fontVariantNumeric: "tabular-nums" }}>{left}</output></div>;
}

export function Taeo20() {
  const { g, left, act, undo, can, reset } = useGame();
  const [, setSp] = useSearchParams();
  const [write, setWrite] = useState(false);
  const [txt, setTxt] = useState("");
  const inp = useRef<HTMLInputElement>(null);
  useEffect(() => { if (write) inp.current?.focus(); }, [write]);
  const last = g.log[g.log.length - 1];
  const done = left === 0 || g.open.length === 5;
  const add = () => { const t = txt.trim(); if (t) act((x) => ({ ...x, tbd: [...x.tbd, t] })); setTxt(""); setWrite(false); };
  const big = { flex: 1, minHeight: 150, fontSize: 70 };
  return (
    <Col gap={20}>
      <Row gap={30} align="center">
        <p style={{ flex: 1, background: "#fff0b8", border: "2px solid #e4cd74", borderRadius: "20px 20px 20px 4px", padding: "10px 26px", fontSize: 36, fontWeight: 500, lineHeight: 1.35 }}><b>태오</b>&nbsp; {ASK}</p>
        <p key={g.log.length} aria-live="polite" style={{ flex: "none", width: 420, height: 108, borderRadius: 12, display: "flex", gap: 18, alignItems: "center", justifyContent: "center", background: last === undefined ? "transparent" : last ? "#1f66a8" : "#fff", color: last ? "#fff" : "#1d2b24", border: last === undefined ? "3px dashed #a9bab0" : "6px solid #1f66a8", fontWeight: 700, animation: last === undefined ? undefined : "hv-open .25s ease-out" }}>{last === undefined ? <span style={{ fontSize: 34, fontWeight: 500 }}>태오의 답</span> : <><span style={{ fontSize: 30 }}>{g.log.length}번째</span><span style={{ fontSize: 66 }}>{last ? "예" : "아니요"}</span></>}</p>
      </Row>
      <Row gap={26} align="center" style={{ height: 52 }}><Track total={g.total} log={g.log} />{g.total === 20 && <span style={{ fontSize: 34, fontWeight: 700, whiteSpace: "nowrap" }}>채운 점은 예, 빈 점은 아니요</span>}{!g.log.length && <><span style={{ flex: 1 }} /><button type="button" onClick={() => act((x) => ({ ...x, total: x.total === 20 ? 10 : 20 }))} style={{ fontSize: 28, textDecoration: "underline", minHeight: 64, padding: "0 10px", whiteSpace: "nowrap" }}>{g.total === 20 ? "시간이 없으면 열 번만" : "스무 번 하기"}</button></>}</Row>
      <Lids h={330} />
      <Row gap={22} style={{ height: 172 }}>
        <Btn kind="fill" disabled={left === 0} style={{ ...big, background: "#1f66a8", borderColor: "#1f66a8" }} onClick={() => act((x) => ({ ...x, log: [...x.log, true] }))}>예</Btn>
        <Btn disabled={left === 0} style={{ ...big, borderWidth: 7, borderColor: "#1f66a8" }} onClick={() => act((x) => ({ ...x, log: [...x.log, false] }))}>아니요</Btn>
        <Col flex="0 0 250px" gap={14}><Btn disabled={!can} style={{ flex: 1 }} onClick={undo}>되돌리기</Btn><Sure label="처음부터" ask="정말 처음으로" disabled={!can} onYes={reset} /></Col>
        {done ? <Btn kind="fill" style={{ flex: "0 0 660px", fontSize: 48 }} onClick={() => setSp({ s: "6" }, { replace: true })}>{g.open.length === 5 ? "다섯 개를 다 찾았다" : "질문을 다 썼다"}<br />다음으로</Btn> : (
          <div style={{ flex: "0 0 660px", background: "#fff", border: "3px dashed #5d7568", borderRadius: 8, padding: "10px 16px", display: "flex", flexDirection: "column", gap: 8, justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}><b style={{ fontSize: 34, flex: 1 }}>미정 {g.tbd.length}/3</b>{!write && g.tbd.length < 3 && <Btn style={{ minHeight: 68, padding: "6px 22px" }} onClick={() => setWrite(true)}>미정에 적기</Btn>}</div>
            {write ? <div style={{ display: "flex", gap: 10 }}><input ref={inp} value={txt} maxLength={14} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) add(); if (e.key === "Escape") setWrite(false); }} aria-label="미정에 적을 말" placeholder="짧게 적는다" style={{ flex: 1, minWidth: 0, height: 70, fontSize: 36, border: "3px solid #1d2b24", borderRadius: 8, padding: "0 16px", background: "#fff" }} /><Btn kind="fill" style={{ minHeight: 70, padding: "6px 22px" }} onClick={add}>{txt.trim() ? "넣기" : "닫기"}</Btn></div>
              : <p style={{ fontSize: g.tbd.length > 1 ? 28 : 34, lineHeight: 1.15, minHeight: 68, display: "flex", flexWrap: "wrap", gap: "0 24px", alignItems: "center" }}>{g.tbd.length ? g.tbd.map((t, i) => <span key={i} style={{ whiteSpace: "nowrap" }}>? {t}</span>) : <span style={{ color: "#1d2b24" }}>쪽지에 없는 것을 물으면 여기에</span>}</p>}
          </div>)}
      </Row>
    </Col>
  );
}

/** 6장. 남은 덮개를 태오가 연다 */
export function LastLids() {
  const { g, undo } = useGame();
  const [zero, setZero] = useBoard("zero", false);
  const all = g.open.length === 5, found = 5 - g.late.length;
  const slow = g.open.filter((i) => !g.late.includes(i)).slice(-1)[0];
  return (
    <Col gap={30}>
      <Lids late h={all ? 316 : 520} />
      <Row gap={30} align="center" style={{ minHeight: 84 }}>
        <p style={{ flex: 1, fontSize: 46, fontWeight: 700 }}>{!all ? `남은 덮개 ${5 - g.open.length}개. 태오가 연다.` : g.late.length ? `물어서 찾은 것 ${found}개, 묻지 않아서 못 찾은 것 ${g.late.length}개` : `가장 늦게 연 덮개는 ${slow + 1}번. 왜 늦었을까?`}</p>
        <Btn disabled={!g.late.length} onClick={undo}>방금 연 덮개 닫기</Btn>
      </Row>
      {all && <button type="button" aria-expanded={zero} onClick={() => setZero(!zero)} style={{ display: "flex", alignItems: "center", gap: 40, background: "#fff", border: "4px solid #1d2b24", borderRadius: "26px 26px 26px 4px", padding: "20px 44px", minHeight: 190, textAlign: "left" }}>
        <span style={{ flex: 1, fontSize: 52, fontWeight: 700, lineHeight: 1.4 }}>태오, 이 가운데 부탁할 때 말한 것은?</span>
        {zero ? <b style={{ fontSize: 150, lineHeight: 1, color: "#c93a22", animation: "hv-open .25s ease-out" }}>0개</b> : <span style={{ fontSize: 40, background: "#17402f", color: "#fff", borderRadius: 8, padding: "26px 40px", fontWeight: 700 }}>눌러서 답 듣기</span>}
      </button>}
    </Col>
  );
}
