import { TOPICS } from "../../highv2/groups";
import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { DECISION, LABELS, PROJECTS } from "../widgets/projects";
import { REASONS } from "../widgets/tags";
export default function S13() {
  return (
    <Sheet n={13} title="이유에 이름표 붙이기" ask="무엇이 바뀌면 생각도 바뀔까?"><Big tight>
      <Case>하늘이는 기사를 “5학년 80명”까지만 쓰기로 했다.</Case>
      <Q n={1} title="이유에 어울리는 이름표 번호를 쓰세요.">
        <p style={{ border: ".3mm solid #777", padding: "2mm 3mm", marginBottom: "2mm" }}>{LABELS.map((l, i) => <span key={l} style={{ display: "inline-block", whiteSpace: "nowrap", marginRight: "4mm" }}>{"①②③④⑤"[i]} {l}{i === 1 && "(내가 못 바꾸는 것)"}</span>)}</p>
        <STable h={9.5} widths={["84%", "16%"]} rows={REASONS.map((r) => [<span key={r.id}>{r.id}. {r.t}</span>, ""])} />
      </Q>
      <Q n={2} title="카드에 나온 일을 짧게 쓰고, 흔들린 이유의 글자를 모두 쓰세요. 두 개일 수도 있어요."><p style={{ marginTop: "4mm" }}>카드 1 (<Gap w={82} />)　흔들린 이유 (<Gap w={24} />)</p><p style={{ marginTop: "5mm" }}>카드 2 (<Gap w={82} />)　흔들린 이유 (<Gap w={24} />)</p></Q>
      <Q n={3} title="요즘 내가 정한 것 하나를 네 줄로 쓰세요.">
        <STable h={14} widths={["28%", "72%"]} rows={DECISION.map((d, i) => [<b key={d}>{d}</b>, i === 1 ? <span key="l" style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end", height: "12mm", fontSize: "9pt" }}>이름표 번호: ①　②　③　④　⑤</span> : i === 3 ? <span key="p" style={{ display: "block", textAlign: "right" }}>짝 (　　)</span> : ""])} />
      </Q>
      <Q n={4} title="우리 모둠이 고른 주제에 동그라미하고 까닭을 쓰세요.">
        <p style={{ marginTop: "2mm", display: "flex", justifyContent: "space-between" }}>{TOPICS.map((t) => <span key={t}>{t}. {PROJECTS[t].name}</span>)}</p><Lines n={1} h={12} /><p style={{ textAlign: "right", marginTop: "2mm" }}>이름표 번호 (<Gap w={16} />)</p>
      </Q>
    </Big></Sheet>
  );
}
