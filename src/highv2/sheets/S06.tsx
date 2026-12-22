import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
export default function S06() {
  return (
    <Sheet n={6} title="태오가 말하지 않은 다섯 가지" ask="나한테만 당연한 조건은 뭘까?">
      <Case>태오의 부탁. “신입생에게 동아리 박람회를 소개하는 발표 자료 만들어 줘. 간단하게.”</Case>
      <Q n={1} title="내가 준비한 질문(“예, 아니요”로 답할 수 있게)"><Lines n={1} h={11} /><p style={{ textAlign: "right", marginTop: "2mm" }}>태오의 답(동그라미): &nbsp; 예 &nbsp; / &nbsp; 아니요 &nbsp; / &nbsp; 미정</p></Q>
      <Q n={2} title="스무고개로 알아낸 조건을 낱말로 적기"><STable h={15} widths={["20%", "20%", "20%", "20%", "20%"]} rows={[["1", "2", "3", "4", "5"]]} /></Q>
      <Q n={3} title="태오의 부탁을 네 줄로 다시 쓰세요."><table className="hs-t"><colgroup><col style={{ width: "26%" }} /><col /></colgroup><thead><tr><th>줄</th><th>내용</th></tr></thead><tbody>{([["문제: 왜 하나", 15], ["기준: 꼭 지킬 것", 23], ["안 할 것", 15], ["끝나는 기준", 23], ["미정", 15]] as const).map(([t, h]) => <tr key={t} style={{ height: `${h}mm` }}><td><b>{t}</b></td><td /></tr>)}</tbody></table></Q>
      <Q n={4} title="미정인 것을 AI가 나에게 물어본다면?"><Lines n={1} h={12} /></Q>
      <Q n={5} title="다음 시간의 나에게"><p style={{ marginTop: "2mm" }}>나도 자주 빼먹는 줄은 (<Gap w={40} />)이다. 까닭은</p><Lines n={1} h={11} /></Q>
    </Sheet>
  );
}
