import { Case, Gap, Lines, Q, Sheet } from "../../highv2/sheet";
const Ruler = () => (
  <svg viewBox="0 0 170 24" style={{ width: "170mm", height: "24mm", display: "block", margin: "1mm auto 0" }} role="img" aria-label="0에서 10단계까지 눈금">
    <line x1={10} x2={160} y1={8} y2={8} stroke="#111" strokeWidth={0.6} />
    {Array.from({ length: 11 }, (_, i) => <g key={i}><line x1={10 + i * 15} x2={10 + i * 15} y1={5} y2={11} stroke="#111" strokeWidth={0.6} /><text x={10 + i * 15} y={16} fontSize={4.2} textAnchor="middle">{i}</text></g>)}
    <text x={4} y={22} fontSize={3.8}>하나도 안 맵다</text><text x={166} y={22} fontSize={3.8} textAnchor="end">눈물이 난다</text>
  </svg>
);
export default function S05() {
  return (
    <Sheet n={5} title="“조금 맵게”는 몇 단계일까" ask="같은 말이면 같은 뜻일까?">
      <Case>서윤은 도현에게 “내 질문 좀 봐 줘”라고 했다. 도현은 띄어쓰기만 봐 줬다.</Case>
      <Q n={1} title="“떡볶이 조금 맵게 해 주세요.” 만들 만큼 점을 찍으세요."><Ruler /></Q>
      <Q n={2} title="친구가 “조금만 기다려!” 했다."><p style={{ margin: "3mm 0" }}>나는 (<Gap w={22} />) 분쯤 기다리게 될 것 같다.</p></Q>
      <Q n={3} title="짝 활동. 내가 정한 뜻 (쓰고 손으로 가리기)"><Lines n={1} h={13} /><p style={{ marginTop: "3mm" }}>짝이 몇 번 만에 맞혔나(동그라미): &nbsp; 1번 &nbsp; / &nbsp; 2번 &nbsp; / &nbsp; 3번 &nbsp; / &nbsp; 못 맞힘</p></Q>
      <Q n={4} title="“깔끔하게”와 “재밌게” 가운데 하나를 골라, 뜻이 다르게 두 번 되말하세요. ‘맞아, 아니야’를 정하게 해 주는 낱말에 밑줄을 그으세요.">
        <p>고른 말: (<Gap w={40} />)</p>
        <p style={{ marginTop: "3mm" }}><b>㉮</b> “내가 알아들은 건 ~ 맞아?”</p><Lines n={2} h={13} />
        <p style={{ marginTop: "4mm" }}><b>㉯</b> “내가 알아들은 건 ~ 맞아?”</p><Lines n={2} h={13} />
      </Q>
      <Q n={5} title="나가기 전 한 줄"><p>누가 “알겠어”라고만 하면, 나는 이렇게 묻겠다.</p><Lines n={1} h={14} /></Q>
    </Sheet>
  );
}
