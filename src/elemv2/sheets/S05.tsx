import { Case, Gap, Lines, Q, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
const Ruler = () => (
  <svg viewBox="0 0 170 20" style={{ width: "170mm", height: "20mm", display: "block", margin: "2mm auto 0" }} role="img" aria-label="0에서 20개까지 눈금">
    <line x1={6} x2={164} y1={8} y2={8} stroke="#111" strokeWidth={0.6} />
    {Array.from({ length: 21 }, (_, i) => <g key={i}><line x1={6 + i * 7.9} x2={6 + i * 7.9} y1={i % 2 ? 6 : 4.5} y2={i % 2 ? 10 : 11.5} stroke="#111" strokeWidth={0.6} />{i % 2 === 0 && <text x={6 + i * 7.9} y={17} fontSize={4.4} textAnchor="middle">{i}</text>}</g>)}
  </svg>
);
const Pick = ({ t, a }: { t: string; a: string[] }) => <div style={{ marginTop: "3mm" }}><p style={{ fontWeight: 700 }}>{t}</p><p style={{ marginTop: "2mm", display: "flex", justifyContent: "space-between" }}>{a.map((x, i) => <span key={x}>{["①", "②", "③"][i]} {x}</span>)}<span>④ <Gap w={34} /></span></p></div>;
export default function S05() {
  return (
    <Sheet n={5} title="“조금만”은 몇 개일까" ask="같은 말이면 같은 뜻일까?"><Big>
      <Case>하늘이가 “내 기사 좀 봐 줘” 했다. 도윤이는 그림만 보고 “예쁘다!” 했다.</Case>
      <Q n={1} title="“과자 조금만 줘.” 몇 개를 줄까요? 점을 찍으세요."><Ruler /></Q>
      <Q n={2} title="“조금만 이따가 놀자.” 몇 분 뒤일까요?"><p style={{ margin: "4mm 0 2mm" }}>(<Gap w={26} />) 분 뒤</p></Q>
      <Q n={3} title="짝 놀이. 부탁하는 사람은 뜻을 하나 골라 몰래 동그라미하세요.">
        <Pick t="첫째 판: “책상 좀 깨끗하게 해 줘.”" a={["책 정리하기", "쓰레기 버리기", "닦기"]} />
        <Pick t="둘째 판: “카드 좀 예쁘게 꾸며 줘.”" a={["색 많이 쓰기", "꽃 그리기", "글씨 또박또박"]} />
      </Q>
      <Q n={4} title="“운동장에서 재미있게 놀자!” 뜻이 다르게 두 번, 내가 알아들은 것을 말하세요.">
        <p style={{ marginTop: "3mm" }}><b>㉮</b> 내가 알아들은 건</p><Lines n={1} h={14} /><p style={{ textAlign: "right", marginTop: "1mm" }}>맞아?</p>
        <p style={{ marginTop: "2mm" }}><b>㉯</b> 내가 알아들은 건</p><Lines n={1} h={14} /><p style={{ textAlign: "right", marginTop: "1mm" }}>맞아?</p>
      </Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "2mm" }}>친구가 “알겠어”라고만 하면, 나는 이렇게 묻겠다.</p><Lines n={1} h={14} /></Q>
    </Big></Sheet>
  );
}
