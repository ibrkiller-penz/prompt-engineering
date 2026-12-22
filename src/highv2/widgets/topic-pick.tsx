import { TOPICS, useTopics, type Topic } from "../groups";
import { Btn } from "../kit";
import { useBoard } from "../store";
import { PROJECTS } from "./projects";
import { TC, seq, useGroups } from "./projects-ui";
// 13차시 13장. 모둠마다 주제를 하나 고른다. 고른 값은 반마다 남고 14~16차시가 읽는다.
const KIND: Record<Topic, string> = { 가: "작은 탐구 계획", 나: "학교에 내는 개선 제안", 다: "간단한 장부 기획", 라: "안내문 한 장" };

export function TopicPick() {
  const [n, setN] = useGroups();
  const [tp, setTp] = useTopics();
  const [big, setBig] = useBoard<Topic | null>("big", null);
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 16, height: 216 }}>{TOPICS.map((t) => { const on = big === t; return (
        <button key={t} type="button" aria-pressed={on} aria-label={`주제 ${t} ${PROJECTS[t].name}`} onClick={() => setBig(on ? null : t)} style={{ flex: on ? 2.3 : 1, minWidth: 0, background: "#fff", border: `6px solid ${TC[t]}`, borderRadius: 10, padding: "10px 18px", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6, transition: "flex .2s" }}>
          <b style={{ fontSize: on ? 58 : 36, lineHeight: 1.25 }}><span style={{ color: TC[t] }}>{t}.</span> {PROJECTS[t].name}</b><span style={{ fontSize: on ? 46 : 30, lineHeight: 1.3 }}>{KIND[t]}</span></button>); })}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36 }}><b style={{ flex: 1 }}>모두 다섯 문장으로 끝낸다</b><span>모둠 수 <b>{n}</b></span><Btn disabled={n <= 1} onClick={() => setN(n - 1)}>−1</Btn><Btn disabled={n >= 8} onClick={() => setN(n + 1)}>+1</Btn><Btn onClick={() => setTp({})}>주제 모두 지우기</Btn></div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridAutoRows: "1fr", gap: 16 }}>{seq(n).map((g) => (
        <div key={g} style={{ background: tp[g] ? "#fff" : "#dce8e0", border: `4px solid ${tp[g] ? TC[tp[g]!] : "#bccdc3"}`, borderRadius: 10, padding: "8px 14px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 6 }}>
          <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 38, fontWeight: 700 }}>{g}모둠<span style={{ fontSize: 32, color: tp[g] ? TC[tp[g]!] : "#5b6e64" }}>{tp[g] ? PROJECTS[tp[g]!].short : "아직 없음"}</span></span>
          <span style={{ display: "flex", gap: 8 }}>{TOPICS.map((t) => { const on = tp[g] === t; return <button key={t} type="button" aria-pressed={on} aria-label={`${g}모둠 ${t}`} onClick={() => setTp((p) => ({ ...p, [g]: on ? undefined : t }))} style={{ flex: 1, height: 78, borderRadius: 8, fontSize: 40, fontWeight: 700, border: `4px solid ${on ? TC[t] : "#5d7568"}`, background: on ? TC[t] : "#fff", color: on ? "#fff" : "#1d2b24" }}>{t}</button>; })}</span>
        </div>))}</div>
    </div>
  );
}
