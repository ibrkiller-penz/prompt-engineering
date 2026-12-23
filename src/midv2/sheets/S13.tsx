import { Case, Gap, Q, STable, Sheet } from "../../highv2/sheet";
import { REASONS } from "../widgets/tags";
export default function S13() {
  return (
    <Sheet n={13} title="이유에 이름표 붙이기" ask="상황이 바뀌면 결정도 바뀔까?">
      <Case>서윤은 발표에서 “설문에 답한 2학년 100명”까지만 말하기로 했다.</Case>
      <Q n={1} title="이유에 이름표를 붙이자. 번호를 쓴다.">
        <p style={{ marginBottom: "1.5mm" }}>① 확인한 사실 &nbsp; ② 정해진 조건 &nbsp; ③ 짐작 &nbsp; ④ 아직 모름 &nbsp; ⑤ 중요하게 여기는 것 &nbsp; ⑥ 해 본 경험</p>
        <STable h={7.5} widths={["78%", "22%"]} head={["서윤의 이유", "이름표 번호"]} rows={REASONS.map((r) => [`${r.id}. ${r.t}`, ""])} />
      </Q>
      <Q n={2} title="결정 뒤집기. 뽑힌 카드마다 표시한다."><STable h={9.5} widths={["50%", "26%", "24%"]} head={["바뀐 상황", "흔들리는 이유(가~바)", "○표"]} rows={["ㄱ. 1학년과 3학년 100명의 답도 얻었다", "ㄴ. 발표가 1분으로 줄었다", "ㄷ. 듣는 사람이 분실물을 맡은 선생님으로 정해졌다"].map((t) => [t, "", "버틴다 / 바꾼다"])} /></Q>
      <Q n={3} title="결정 다섯 줄. ③④⑤를 스스로 쓴다. (7분)"><table className="hs-t"><tbody>{([["① 고른 것", "발표에서 “설문에 답한 2학년 100명”까지만 말한다", 7.5], ["② 고른 까닭과 이름표", "답한 사람이 모두 우리 학교 2학년이다 (확인한 사실)", 7.5], ["③ 고르지 않은 것과 그 까닭", "", 16], ["④ 아직 모르는 것", "", 12], ["⑤ 다시 볼 때", "", 12]] as [string, string, number][]).map(([a, b, h]) => <tr key={a} style={{ height: `${h}mm` }}><th style={{ width: "32%" }}>{a}</th><td>{b}</td></tr>)}</tbody></table></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "3mm" }}>나는 <Gap w={125} />로 정했다.</p><p style={{ marginTop: "4.5mm" }}>까닭은 <Gap w={105} /> (이름표: <Gap w={32} />).</p></Q>
      <section style={{ display: "flex", flexDirection: "column", gap: "3mm", marginTop: "1mm" }}><p><b>우리 모둠 주제</b>&nbsp; 가 &nbsp;/&nbsp; 나 &nbsp;/&nbsp; 다 &nbsp;/&nbsp; 라 &nbsp; (○표)</p><p style={{ display: "flex", gap: "3mm", alignItems: "flex-end" }}><b style={{ flex: "none" }}>다음 시간의 나에게</b><i style={{ flex: 1, borderBottom: ".25mm solid #888", height: "8mm" }} /></p></section>
    </Sheet>
  );
}
