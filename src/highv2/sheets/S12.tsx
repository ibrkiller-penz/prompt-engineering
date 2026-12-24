import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
import { BOXES, NOTICE } from "../widgets/court";
const LOG = [["3월 8일", "학교가 허용한 AI에게 개요를 부탁했다. 탐구 질문이 없었다."], ["그 뒤", "탐구 질문을 내가 정했다."], ["4월 2일", "보고서 머리말을 AI에게 부탁했다. 거기 나온 자료 다섯 개를 하나씩 열고, 찾지 못한 두 개를 뺐다."], ["설문 전", "내가 만든 문항을 AI가 읽기 쉽게 다듬었다."], ["4월 12일", "설문 숫자로 AI에게 문장 세 개를 만들어 보게 했다. 숫자를 다시 보고 틀린 곳을 찾았다."], ["4월 14일", "내 결론에 반대하는 까닭을 AI에게 물었다."], ["4월 16일", "AI가 쓴 결론은 쓰지 않았다. 해석과 결론은 내가 쓴다."]];
export default function S12() {
  return (
    <Sheet n={12} title="내 이름을 쓴다는 것" ask="어디까지 도움이고, 어디부터 대신 한 걸까?">
      <Case><b>지민의 과제 안내.</b> {NOTICE.join(" ")}</Case>
      <Q n={1} title={<>심의 기록 &nbsp;<span style={{ fontWeight: 500, fontSize: "10pt" }}>1 괜찮다 / 2 밝히면 괜찮다 / 3 안 된다</span></>}>
        <STable h={7} widths={["58%", "12%", "12%", "18%"]} head={["사건", "1차", "2차", "과제가 바뀐 뒤"]} rows={[["1. 맞춤법만 AI로 고쳤다. 적지 않았다", "", "", ""], ["2. 설문 문항을 AI가 다듬었다. 적었다", "", "", ""], ["3. AI가 쓴 결론을 냈다. 적었지만 설명하지 못한다", "", "", ""], ["4. 하지 않은 활동을 AI가 기록으로 썼다", "", "", ""], ["5. AI와 이야기하며 글감을 찾았다. 적었다", "-", "-", ""]]} />
        <p style={{ marginTop: "2.5mm" }}>과제가 바뀐 뒤 내 판정이 바뀐 사건 하나 (<Gap w={9} />)번. 까닭 <Gap w={86} /></p>
      </Q>
      <Q n={2} title="지민의 사용 표시문 (혼자, 9분)">
        <Case><b>지민의 일지</b><div style={{ height: "1.5mm" }} />{LOG.map(([d, t]) => <p key={d} style={{ display: "flex", gap: "2mm" }}><b style={{ flex: "none", width: "17mm" }}>{d}</b><span>{t}</span></p>)}</Case>
        <div style={{ height: "1.5mm" }} />
        <table className="hs-t"><tbody>{BOXES.map((b, i) => <tr key={b} style={{ height: `${[8, 8, 13, 19][i]}mm` }}><th style={{ width: "27%" }}>{b}</th><td /></tr>)}</tbody></table>
        <p style={{ marginTop: "3mm" }}>선생님께 여쭤볼 것이 있다면 <Gap w={128} /></p>
      </Q>
      <Q n={3} title="우리 반 기준 한 줄"><p style={{ marginTop: "2mm" }}>“우리 반은 AI를 쓸 때 <Gap w={132} />.”</p></Q>
      <Q n={4} title="나가기 전 한 줄"><p>“표시했으니까 괜찮아.” 이 말이 맞지 않을 때는?</p><Lines n={1} h={7} /></Q>
      <section><p style={{ display: "flex", gap: "3mm", alignItems: "flex-end" }}><b style={{ flex: "none" }}>다음 시간의 나에게</b><i style={{ flex: 1, borderBottom: ".25mm solid #888", height: "7mm" }} /></p></section>
    </Sheet>
  );
}
