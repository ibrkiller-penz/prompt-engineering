import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
export default function S06() {
  return (
    <Sheet n={6} title="태오가 말하지 않은 다섯 가지" ask="나한테만 당연한 조건은 뭘까?">
      <Case>태오의 부탁. “신입생에게 동아리 박람회를 소개하는 발표 자료 만들어 줘. 간단하게.”</Case>
      <Q n={1} title="내가 준비한 질문(“예, 아니요”로 답할 수 있게)"><Lines n={1} h={11} /><p style={{ textAlign: "right", marginTop: "2mm" }}>태오의 답(동그라미): &nbsp; 예 &nbsp; / &nbsp; 아니요 &nbsp; / &nbsp; 아직 안 정했다 &nbsp; / &nbsp; 못 물어봤다</p></Q>
      <Q n={2} title="스무고개로 알아낸 조건을 낱말로 적기"><STable h={15} widths={["20%", "20%", "20%", "20%", "20%"]} rows={[["1", "2", "3", "4", "5"]]} /></Q>
      <Q n={3} title="부탁하기 전 네 줄. 태오 칸은 끝나는 기준만(칠판과 다른 말로, 셀 수 있게), 내 부탁 칸은 문제와 끝나는 기준부터 쓰세요."><table className="hs-t"><colgroup><col style={{ width: "22%" }} /><col style={{ width: "35%" }} /><col /></colgroup><thead><tr><th>줄</th><th>태오</th><th>내 부탁 (이름과 점수는 쓰지 않는다)</th></tr></thead><tbody>{([["문제: 왜 하나", 15, 1], ["기준: 꼭 지킬 것", 18, 1], ["안 할 것", 15, 1], ["끝나는 기준", 23, 0], ["아직 안 정한 것(미정). 없으면 ‘없음’", 15, 2]] as const).map(([t, h, k]) => <tr key={t} style={{ height: `${h}mm` }}><td><b>{t}</b></td><td style={k ? { background: "#eee", textAlign: "center", color: "#555" } : undefined}>{k === 1 ? "칠판에서 함께 봤다" : ""}</td><td /></tr>)}</tbody></table></Q>
      <Q n={4} title="내 부탁의 미정 하나를 상대가 나에게 물어본다면? (미정이 없으면 네 줄 가운데 하나)"><Lines n={1} h={12} /></Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "2mm" }}>나도 자주 빼먹는 줄은 (<Gap w={40} />)이다. 까닭은</p><Lines n={1} h={11} /></Q>
    </Sheet>
  );
}
