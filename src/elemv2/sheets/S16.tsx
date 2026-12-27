import { Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { CARDS } from "../widgets/present";
export default function S16() {
  return (
    <Sheet n={16} title="이제 설명할 수 있다" ask="왜 그렇게 했는지 말할 수 있을까?"><Big tight>
      <section style={{ border: ".7mm solid #111", padding: "5mm 6mm", fontSize: "14pt", fontWeight: 700, lineHeight: 2.1 }}>내 생각이 가장 많이 바뀐 날은 <Gap w={16} />차시다.<br /><Gap w={125} /> 때문이다.<p style={{ fontSize: "10pt", fontWeight: 500, lineHeight: 1.4 }}>겉장 한 줄. 맨 나중에 쓰세요.</p></section>
      <Q n={1} title="하늘이의 첫 기사, 이대로 낼까?"><p>1 그대로 낸다 / 2 고쳐서 낸다 / 3 안 낸다</p><STable widths={["16%", "42%", "42%"]} h={17} head={["", "첫날의 나 (1차시의 ‘마지막’ 번호)", "오늘의 나"]} rows={[["번호", "", ""], ["까닭", <span key="a" style={{ fontSize: "10pt" }}>옮기지 말고 첫날 종이를 보고 읽어 주세요</span>, ""]]} /></Q>
      <Q n={2} title="발표를 들으며, 묻고 싶은 질문 밑에 모둠 번호를 쓰세요"><STable h={11} widths={["25%", "25%", "25%", "25%"]} head={CARDS} rows={[["", "", "", ""]]} /></Q>
      <Q n={3} title="우리가 받은 질문에 동그라미하고, 내 답을 쓰세요"><p style={{ lineHeight: 1.9 }}>{CARDS.join(" / ")}</p><Lines n={2} h={13} /></Q>
      <Q n={4} title="내 약속 두 줄"><p style={{ marginBottom: "2mm", lineHeight: 1.6 }}>우리의 네 약속: 선생님과 함께 쓴다 / 이름, 주소, 사진은 넣지 않는다 / 도움받은 곳을 말한다 / 내가 설명할 수 있는 것만 낸다</p><STable h={19} widths={["7%", "35%", "58%"]} head={["", "언제", "나는"]} rows={[["1", <span key="a" style={{ display: "block", textAlign: "right" }}>때</span>, ""], ["2", <span key="b" style={{ display: "block", textAlign: "right" }}>때</span>, ""]]} /></Q>
    </Big></Sheet>
  );
}
