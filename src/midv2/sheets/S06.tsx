import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
export default function S06() {
  return (
    <Sheet n={6} title="도현이 말하지 않은 다섯 가지" ask="나한테만 당연한 것은 뭘까?">
      <Case>도현의 부탁. “현장체험학습 우리 모둠 점심 계획 짜 줘. 맛있게.”</Case>
      <Q n={1} title="짝과 만든 질문(“예, 아니요”로 답할 수 있게)"><Lines n={1} h={13} /><p style={{ textAlign: "right", marginTop: "2mm" }}>도현의 답(동그라미): &nbsp; 예 &nbsp; / &nbsp; 아니요 &nbsp; / &nbsp; 미정</p></Q>
      <Q n={2} title="스무고개로 알아낸 조건을 낱말로 적기"><STable h={17} widths={["20%", "20%", "20%", "20%", "20%"]} rows={[["1", "2", "3", "4", "5"]]} /></Q>
      <Q n={3} title="도현의 부탁을 네 줄로 다시 쓰세요. 꼭 지킬 것은 여러 개를 써도 됩니다."><table className="hs-t"><colgroup><col style={{ width: "28%" }} /><col /></colgroup><thead><tr><th>줄</th><th>내용</th></tr></thead><tbody>{([["문제: 왜 하나", 17], ["기준: 꼭 지킬 것", 23], ["안 할 것", 17], ["끝나는 기준", 23], ["미정", 15]] as const).map(([t, h]) => <tr key={t} style={{ height: `${h}mm` }}><td><b>{t}</b></td><td /></tr>)}</tbody></table></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "2mm" }}>네 줄 가운데 내가 자주 빼먹는 줄은 (<Gap w={40} />)이다. 까닭은</p><Lines n={1} h={12} /></Q>
    </Sheet>
  );
}
