import { useEffect, useRef, useState } from "react";
import { useStages, useTopics } from "../../highv2/groups";
import { Btn, Col, Page, Row, Timer } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { BellArt } from "../../midv2/widgets/bell";
import { FOUR_Q, PROJECTS } from "./projects";
import { Mark, Side, StageBoard, seq, useGroups, useTimer } from "./projects-ui";
// 15차시 전용 활동: 끝내기 종. 맞고 틀림을 매기지 않고, 순서와 걸린 시간을 보이지 않는다.
export { BellArt };

let ac: AudioContext | null = null;
function ding() {
  try { ac ??= new AudioContext(); void ac.resume(); const t = ac.currentTime;
    [[1046, .3, 2.6], [2093, .12, 1.6], [3140, .07, .9]].forEach(([hz, v, d]) => { const o = ac!.createOscillator(), g = ac!.createGain(); o.frequency.value = hz; o.connect(g); g.connect(ac!.destination); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.start(t); o.stop(t + d); });
  } catch { /* 소리가 막혀도 화면으로 알 수 있다 */ }
}
const CHECKS = ["틀린 말이 남았나?", "누군가 말없이 혼자 하게 되나?"];
type G = { said?: boolean; stop: (boolean | null)[] };
const NEW: G = { said: false, stop: [null, null] };

export function BellPage() {
  const [n] = useGroups(); const [tp] = useTopics(); const [st, setSt] = useStages();
  const [flag, setFlag] = useBoard("open", false); const tm = useTimer("bell", 120); const open = flag || tm.done;
  const [snd, setSnd] = useBoard("snd", true); const [g, setG] = useBoard<number | null>("g", null);
  const [all, setAll] = useBoard<Record<number, G>>("ans", {});
  const [ring, setRing] = useState(false); const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const cur = (g && all[g]) || NEW; const up = (x: Partial<G>) => g && setAll((p) => ({ ...p, [g]: { ...NEW, ...p[g], ...x } }));
  const fin = !!g && st[g] === "확정본"; const ready = !!cur.said && cur.stop.every((x) => x === false); const held = cur.stop.some((x) => x === true);
  const strike = () => { if (!g || !ready || fin) return; if (snd) ding(); setSt((p) => ({ ...p, [g]: "확정본" })); setRing(true); clearTimeout(t.current); t.current = window.setTimeout(() => setRing(false), 2200); };
  const back = () => { if (!g) return; setSt((p) => ({ ...p, [g]: "검토본" })); setAll((p) => ({ ...p, [g]: NEW })); setRing(false); };
  const tools = <Row gap={14}>{open && <Btn onClick={() => { setFlag(false); tm.reset(); }}>네 질문 보기</Btn>}<Btn on={snd} onClick={() => setSnd(!snd)}>{snd ? "종소리 켬" : "종소리 끔"}</Btn></Row>;
  if (!open) return <Page title="네 가지에 답하고 종을 친다" fixed={tools}><Row gap={44} style={{ flex: 1 }}>
    <Col gap={18}>{FOUR_Q.map((q, i) => <div key={q.q} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, display: "flex", gap: 26, alignItems: "center", padding: "0 34px", fontSize: 58, fontWeight: 700 }}><b className="hv-num">{i + 1}</b>{q.q}</div>)}
      <Row gap={24} align="center"><Btn kind="fill" onClick={() => setFlag(true)}>종 열기</Btn><p style={{ fontSize: 38 }}>먼저 종이에 답을 쓴다.</p></Row></Col>
    <Side w={600}><div style={{ display: "grid", justifyItems: "center" }}><BellArt size={400} /></div><Timer id="bell" sec={120} size={130} /></Side>
  </Row></Page>;
  const yn = (i: number, v: boolean) => up({ stop: cur.stop.map((x, j) => (j === i ? (x === v ? null : v) : x)) });
  return <Page title="네 가지에 답하고 종을 친다" fixed={tools}><Row gap={30} style={{ flex: 1, minHeight: 0 }}>
    <div style={{ width: 150, flex: "none", display: "flex", flexDirection: "column", gap: 10 }}>{seq(n).map((k) => <button key={k} type="button" aria-pressed={g === k} aria-label={`${k}모둠`} onClick={() => { setG(g === k ? null : k); setRing(false); }} style={{ flex: 1, maxHeight: 120, borderRadius: 10, border: `4px solid ${g === k ? "#1d2b24" : "#5d7568"}`, background: g === k ? "#ffe27a" : "#fff", fontSize: 42, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>{k}<Mark t={tp[k]} size={28} /></button>)}</div>
    <div style={{ flex: 1, minWidth: 0, background: "#fff", border: "2px solid #bccdc3", borderRadius: 10, padding: "24px 34px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      {!g ? <><div style={{ margin: "auto 0 0" }}><BellArt size={480} /></div><p style={{ fontSize: 58, fontWeight: 700, margin: "20px 0 auto" }}>모둠 번호를 누른다</p></>
        : fin ? <><p style={{ fontSize: 68, fontWeight: 700, marginTop: 30 }}>{g}모둠, 끝!</p><div style={{ margin: "auto" }}><BellArt size={500} on ring={ring} /></div><Btn onClick={back}>{g}모둠만 되돌리기</Btn></>
        : <>
          <p style={{ fontSize: 48, fontWeight: 700, alignSelf: "flex-start", whiteSpace: "nowrap" }}>{g}모둠{tp[g] ? `, ${PROJECTS[tp[g]!].name}` : ""}</p>
          {!cur.said ? <><p style={{ fontSize: 56, fontWeight: 700, textAlign: "center", lineHeight: 1.4, margin: "auto 0" }}>“우리에게 남은 것은<br />이것입니다.”</p><Btn big kind="fill" onClick={() => up({ said: true })}>말했다</Btn></>
            : CHECKS.map((q, i) => <div key={q} style={{ display: "flex", gap: 12, alignItems: "center", width: "100%", fontSize: 48, fontWeight: 500 }}><span style={{ flex: 1, whiteSpace: "nowrap" }}>{q}</span><Btn on={cur.stop[i] === true} onClick={() => yn(i, true)} style={{ width: 130, minHeight: 96, fontSize: 42 }}>예</Btn><Btn on={cur.stop[i] === false} onClick={() => yn(i, false)} style={{ width: 170, minHeight: 96, padding: 0, whiteSpace: "nowrap", fontSize: 42 }}>아니요</Btn></div>)}
          <div style={{ flex: cur.said ? 1 : "none", minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 36, width: "100%" }}>
            {held ? <div style={{ textAlign: "center" }}><p style={{ fontSize: 48, marginBottom: 24 }}>조금 더 고치면 된다.</p><Btn big onClick={() => { setSt((p) => ({ ...p, [g]: "검토본" })); setG(null); }}>‘고친 글’로 발표하기</Btn></div>
              : <><button type="button" aria-label="종 치기" disabled={!ready} onClick={strike} style={{ opacity: 1, borderRadius: 16, padding: 8 }}><BellArt size={cur.said ? 330 : 280} on={ready} /></button>{cur.said && <p style={{ fontSize: ready ? 60 : 42, fontWeight: ready ? 700 : 500, maxWidth: 400, lineHeight: 1.35 }}>{ready ? "종을 치자" : "둘 다 ‘아니요’면 종이 열린다"}</p>}</>}
          </div>
        </>}
    </div>
    <div style={{ width: 480, flex: "none", display: "flex" }}><StageBoard readOnly rows focus={g} /></div>
  </Row></Page>;
}
