import { useEffect, useRef, useState } from "react";
import { useStages, useTopics } from "../groups";
import { Btn, Col, Page, Pic, Row, Timer } from "../kit";
import { useBoard } from "../store";
import { CIRC, FIVE_Q, PROJECTS } from "./projects";
import { Mark, Side, StageBoard, seq, useGroups, useTimer } from "./projects-ui";
// 15차시 전용 활동: 마무리 종. 내용을 채점하지 않고, 순서와 걸린 시간을 보이지 않는다.

export function BellArt({ size, on, ring }: { size: number; on?: boolean; ring?: boolean }) {
  const f = on ? "#f0b93a" : "#a9b8af", d = on ? "#8a5a34" : "#6d8477";
  return <svg width={size} height={size * .8} viewBox="0 0 300 240" aria-hidden style={{ display: "block" }}>
    <style>{`@keyframes hv-ding{0%,100%{transform:rotate(0)}15%{transform:rotate(-7deg)}35%{transform:rotate(6deg)}55%{transform:rotate(-4deg)}75%{transform:rotate(2deg)}}@keyframes hv-wave{0%{opacity:0}30%{opacity:1}100%{opacity:0}}`}</style>
    {ring && <g fill="none" stroke="#8a5a34" strokeWidth="9" strokeLinecap="round" style={{ animation: "hv-wave .7s 3" }}><path d="M34 74a96 96 0 0 0-14 60M8 54a130 130 0 0 0-6 96" transform="translate(6 0)" /><path d="M266 74a96 96 0 0 1 14 60M292 54a130 130 0 0 1 6 96" transform="translate(-6 0)" /></g>}
    <g style={{ transformOrigin: "150px 200px", animation: ring ? "hv-ding .7s 3" : undefined }}>
      <rect x="138" y="22" width="24" height="34" rx="5" fill={d} /><circle cx="150" cy="22" r="17" fill={d} />
      <path d="M52 186a98 134 0 0 1 196 0z" fill={f} stroke={d} strokeWidth="7" strokeLinejoin="round" />
      <path d="M84 164a66 86 0 0 1 34-68" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".65" />
    </g>
    <rect x="34" y="190" width="232" height="30" rx="7" fill={d} />
  </svg>;
}
let ac: AudioContext | null = null;
function ding() {
  try { ac ??= new AudioContext(); void ac.resume(); const t = ac.currentTime;
    [[1046, .3, 2.6], [2093, .12, 1.6], [3140, .07, .9]].forEach(([hz, v, d]) => { const o = ac!.createOscillator(), g = ac!.createGain(); o.frequency.value = hz; o.connect(g); g.connect(ac!.destination); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.start(t); o.stop(t + d); });
  } catch { /* 소리가 막혀도 화면으로 알 수 있다 */ }
}
const CHECKS = ["틀린 조건이나 사실이 남았나?", "남은 문제를 다른 사람이 떠안나?"];
type G = { said?: boolean; stop: (boolean | null)[] };
const NEW: G = { said: false, stop: [null, null] };

export function BellPage() {
  const [n] = useGroups(); const [tp] = useTopics(); const [st, setSt] = useStages();
  const [flag, setFlag] = useBoard("open", false); const tm = useTimer("bell", 120); const open = flag || tm.done;
  const [snd, setSnd] = useBoard("snd", true);
  const [g, setG] = useBoard<number | null>("g", null);
  const [all, setAll] = useBoard<Record<number, G>>("ans", {});
  const [ring, setRing] = useState(false); const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const cur = (g && all[g]) || NEW; const up = (x: Partial<G>) => g && setAll((p) => ({ ...p, [g]: { ...NEW, ...p[g], ...x } }));
  const stage = g ? st[g] ?? "초안" : "초안"; const fin = stage === "확정본";
  const ready = !!cur.said && cur.stop.every((x) => x === false); const held = cur.stop.some((x) => x === true);
  const strike = () => { if (!g || !ready || fin) return; if (snd) ding(); setSt((p) => ({ ...p, [g]: "확정본" })); setRing(true); clearTimeout(t.current); t.current = window.setTimeout(() => setRing(false), 2200); };
  const back = () => { if (!g) return; setSt((p) => ({ ...p, [g]: "검토본" })); setAll((p) => ({ ...p, [g]: NEW })); setRing(false); };
  const tools = <Row gap={14}>{open && <Btn onClick={() => { setFlag(false); tm.reset(); }}>2분 다시 두기</Btn>}<Btn on={snd} onClick={() => setSnd(!snd)}>{snd ? "종소리 켬" : "종소리 끔"}</Btn></Row>;
  if (!open) return <Page title="다섯 질문에 답하고 종을 누르자" fixed={tools}><Row gap={44} style={{ flex: 1 }}>
    <Col gap={16}>{FIVE_Q.map((q, i) => <div key={q.q} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "flex", gap: 26, alignItems: "center", padding: "0 32px", fontSize: 48, fontWeight: 700 }}><b className="hv-num">{i + 1}</b>{q.q}</div>)}
      <Row gap={24} align="center"><Btn kind="fill" onClick={() => setFlag(true)}>종 열기</Btn><p style={{ fontSize: 34 }}>2분 동안 종은 잠겨 있다. 답은 활동지에 쓴다.</p></Row></Col>
    <Side><div style={{ display: "grid", justifyItems: "center" }}><Pic src="/img/prompt/lesson-12.webp" alt="책상 위의 종과 묶은 공책" w={470} /></div><Timer id="bell" sec={120} size={120} /></Side>
  </Row></Page>;
  const yn = (i: number, v: boolean) => up({ stop: cur.stop.map((x, j) => (j === i ? (x === v ? null : v) : x)) });
  return <Page title="다섯 질문에 답하고 종을 누르자" fixed={tools}><Row gap={30} style={{ flex: 1, minHeight: 0 }}>
    <div style={{ width: 150, flex: "none", display: "flex", flexDirection: "column", gap: 10 }}>{seq(n).map((k) => <button key={k} type="button" aria-pressed={g === k} aria-label={`${k}모둠`} onClick={() => { setG(g === k ? null : k); setRing(false); }} style={{ flex: 1, maxHeight: 120, borderRadius: 10, border: `4px solid ${g === k ? "#1d2b24" : "#5d7568"}`, background: g === k ? "#ffe27a" : "#fff", fontSize: 40, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>{k}<Mark t={tp[k]} size={28} /></button>)}</div>
    <div style={{ flex: 1, minWidth: 0, background: "#fff", border: "2px solid #bccdc3", borderRadius: 10, padding: "20px 30px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      {!g ? <><div style={{ margin: "auto 0 0" }}><BellArt size={480} /></div><p style={{ fontSize: 50, fontWeight: 700, margin: "20px 0 auto" }}>모둠 번호를 누른다</p></>
        : fin ? <><p style={{ fontSize: 64, fontWeight: 700, marginTop: 40 }}>{g}모둠, 확정본</p><p style={{ fontSize: 40 }}>여기서 끝내기로 정했다.</p><div style={{ margin: "auto" }}><BellArt size={460} on ring={ring} /></div><Btn onClick={back}>{g}모둠만 되돌리기</Btn></>
        : <>
          <p style={{ fontSize: 40, fontWeight: 700, alignSelf: "flex-start" }}>{g}모둠{tp[g] ? `, ${PROJECTS[tp[g]!].name}` : ""}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, width: "100%" }}>{FIVE_Q.map((q, i) => <span key={q.s} style={{ background: cur.said ? "#dcefe4" : "#eaf1ec", border: `3px solid ${cur.said && i === 3 ? "#1d2b24" : "transparent"}`, borderRadius: 8, textAlign: "center", fontSize: 28, fontWeight: 700, padding: "8px 2px", lineHeight: 1.3, wordBreak: "keep-all" }}>{CIRC[i]}<br />{q.s}</span>)}</div>
          {!cur.said ? <Btn big kind="fill" onClick={() => up({ said: true })} style={{ marginTop: 26 }}>다섯 질문에 모두 답했다</Btn>
            : <><p style={{ fontSize: 38, fontWeight: 700, alignSelf: "flex-start" }}>④ 남은 문제를 한 문장으로 말한다.</p>
              {CHECKS.map((q, i) => <div key={q} style={{ display: "flex", gap: 12, alignItems: "center", width: "100%", fontSize: 38 }}><span style={{ flex: 1 }}>{q}</span><Btn on={cur.stop[i] === true} onClick={() => yn(i, true)} style={{ width: 130 }}>예</Btn><Btn on={cur.stop[i] === false} onClick={() => yn(i, false)} style={{ width: 160, padding: 0, whiteSpace: "nowrap" }}>아니요</Btn></div>)}</>}
          <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
            {held ? <><Btn big onClick={() => { setSt((p) => ({ ...p, [g]: "검토본" })); setG(null); }}>검토본으로 발표하기</Btn><p style={{ fontSize: 34, maxWidth: 330 }}>무엇이 남았는지 알고 발표한다.</p></>
              : <><button type="button" aria-label="종 누르기" disabled={!ready} onClick={strike} style={{ opacity: 1, borderRadius: 16, padding: 8 }}><BellArt size={cur.said ? 290 : 360} on={ready} /></button><p style={{ fontSize: ready ? 48 : 34, fontWeight: ready ? 700 : 500, maxWidth: 380, lineHeight: 1.35 }}>{ready ? "종을 누르자" : cur.said ? "둘 다 ‘아니요’를 누르면 종이 열린다" : "종은 아직 잠겨 있다"}</p>{cur.said && !ready && <Btn onClick={() => up({ said: false, stop: [null, null] })}>뒤로</Btn>}</>}
          </div>
        </>}
    </div>
    <div style={{ width: 500, flex: "none", display: "flex" }}><StageBoard readOnly rows focus={g} /></div>
  </Row></Page>;
}
