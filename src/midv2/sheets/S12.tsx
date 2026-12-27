import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { BOXES, NOTICE } from "../widgets/court";
const LOG = [["4월 5일", "AI에게 발표문을 통째로 써 달라고 했다. 그 글은 쓰지 않았다."], ["4월 15일", "개요를 부탁하면서 AI가 내 말을 먼저 되말하게 했다. 질문은 내가 정했다."], ["4월 29일", "분실물 자료를 AI에게 찾아 달라고 했다. AI가 찾아 준 다섯 문장을 자료와 맞춰 봤다. 둘은 고치고, 자료를 못 찾은 둘은 뺐다."], ["설문 전", "내가 만든 문항을 AI가 읽기 쉽게 다듬었다."], ["5월 10일", "설문 숫자로 AI에게 문장 세 개를 만들게 했다. 틀린 곳은 내가 찾았다."], ["5월 12일", "내 생각에 반대하는 까닭을 AI에게 물었다."], ["5월 14일", "AI에게 발표 끝부분을 써 보게 했다. 쓰지 않았다. 발표문은 내가 쓴다."]];
export default function S12() {
  return (
    <Sheet n={12} title="어디까지가 내 것일까" ask="도움을 받은 걸까, 대신 시킨 걸까?">
      <Case><b>서윤의 과제 안내.</b> {NOTICE.join(" ")}</Case>
      <Q n={1} title={<>심의 기록 &nbsp;<span style={{ fontWeight: 500, fontSize: "10pt" }}>1 괜찮다 / 2 밝히면 괜찮다 / 3 안 된다</span></>}>
        <STable h={8} widths={["58%", "12%", "12%", "18%"]} head={["사건", "1차", "2차", "과제가 바뀐 뒤"]} rows={[["1. AI로 맞춤법만 고쳤다. 밝히지 않았다", "", "", ""], ["2. 설문 문항을 AI가 다듬었다. 밝혔다", "", "", ""], ["3. AI가 쓴 발표문을 읽었다. 밝혔지만 설명하지 못했다", "", "", ""], ["4. 하지도 않은 설문의 결과를 AI에게 써 달라고 했다", "", "", ""], ["5. AI와 이야기하며 글감을 찾았다. 밝혔다", "-", "-", ""]]} />
      </Q>
      <Q n={2} title="서윤이 되어 사용 표시문을 쓰세요.">
        <Case><b>서윤의 일지</b> &nbsp;학교에서 쓰게 해 준 AI를 썼다.<div style={{ height: "1.5mm" }} />{LOG.map(([d, t]) => <p key={d} style={{ display: "flex", gap: "2mm" }}><b style={{ flex: "none", width: "19mm" }}>{d}</b><span>{t}</span></p>)}</Case>
        <div style={{ height: "2mm" }} />
        <table className="hs-t"><tbody>{BOXES.map((b, i) => <tr key={b} style={{ height: `${[9, 9, 21, 17][i]}mm` }}><th style={{ width: "27%" }}>{b}</th><td /></tr>)}</tbody></table>
        <p style={{ marginTop: "3.5mm" }}>선생님께 여쭤볼 것이 있다면 <Gap w={128} /></p>
      </Q>
      <Q n={3} title="나가기 전 한 줄"><p>“밝혔으니까 괜찮아.” 이 말이 틀릴 때는 언제일까요?</p><Lines n={2} h={9} /></Q>
    </Sheet>
  );
}
