import { Case, Gap, Lines, Q, Sheet } from "../sheet";
/** 인쇄했을 때 0에서 10까지가 정확히 100mm 다 */
const Ruler = () => (
  <svg viewBox="0 0 120 17" style={{ width: "120mm", height: "17mm", display: "block", margin: "1mm auto 0" }} role="img" aria-label="0에서 10cm까지 실제 길이 눈금">
    <line x1={10} x2={110} y1={8} y2={8} stroke="#111" strokeWidth={0.5} />
    {Array.from({ length: 21 }, (_, i) => <line key={i} x1={10 + i * 5} x2={10 + i * 5} y1={i % 2 ? 6.5 : 5} y2={i % 2 ? 9.5 : 11} stroke="#111" strokeWidth={i % 2 ? 0.3 : 0.5} />)}
    {Array.from({ length: 11 }, (_, i) => <text key={i} x={10 + i * 10} y={15.5} fontSize={3.8} textAnchor="middle">{i}</text>)}
    <text x={113} y={15.5} fontSize={3.8}>cm</text>
  </svg>
);
export default function S05() {
  return (
    <Sheet n={5} title="“간단하게”는 몇 분일까" ask="같은 말이면 같은 뜻일까?">
      <Case>지민은 태오에게 “내 개요 간단하게 봐 줘”라고 했다. 태오는 1분 동안 맞춤법만 봤다.<br />지민은 탐구 질문이 괜찮은지 궁금했다.</Case>
      <Q n={1} title="“앞머리 조금만 잘라 주세요.” 자를 만큼 점을 찍으세요."><Ruler /></Q>
      <Q n={2} title="“간단한 발표 하나 준비해 줘.”"><p style={{ margin: "3mm 0" }}>내가 준비할 발표는 (<Gap w={22} />) 분</p></Q>
      <Q n={3} title="짝 활동. 내가 정한 속뜻 (쓰고 가리기)"><Lines n={1} h={14} /><p style={{ marginTop: "3mm" }}>짝이 몇 번 만에 맞혔나(동그라미): &nbsp; 1번 &nbsp; / &nbsp; 2번 &nbsp; / &nbsp; 3번 &nbsp; / &nbsp; 못 맞힘</p></Q>
      <Q n={4} title="“간단하게”와 “보기 좋게” 가운데 하나를 골라, 뜻이 다르게 두 번 되말하세요. 가릴 수 있는 낱말에 밑줄을 그으세요.">
        <p>고른 말: (<Gap w={40} />)</p>
        <p style={{ marginTop: "3mm" }}><b>문장 ㉮</b> “내가 알아들은 건 ~ 맞아?”</p><Lines n={2} h={14} />
        <p style={{ marginTop: "4mm" }}><b>문장 ㉯</b> “내가 알아들은 건 ~ 맞아?”</p><Lines n={2} h={14} />
      </Q>
      <Q n={5} title="다음 시간의 나에게"><p>누가 “알겠어”라고만 하면, 나는 이렇게 묻겠다.</p><Lines n={1} h={15} /></Q>
    </Sheet>
  );
}
