import { Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { ORDER5 } from "../widgets/BackToBack";
export default function S07() {
  return (
    <Sheet n={7} title="등지고 그리기" ask="언제 한 번 보여 달라고 할까?"><Big>
      <Q n={1} title="짝의 말만 듣고 그리세요.">
        <div style={{ display: "flex", gap: "6mm" }}>
          <div style={{ width: "112mm", height: "84mm", border: ".4mm solid #111", boxSizing: "border-box", flex: "none" }} />
          <div style={{ display: "grid", alignContent: "space-around", fontSize: "12pt" }}><p>나는 ( 첫째 / 둘째 )<br />판에서 그렸다.<br />(동그라미)</p><p>첫째 판에서 맞은 것<br />네 개 중에 <Gap w={14} />개</p><p>둘째 판에서 맞은 것<br />네 개 중에 <Gap w={14} />개</p></div>
        </div>
      </Q>
      <Q n={2} title="더 도움이 된 멈춤에 동그라미를 치세요."><p style={{ fontSize: "12pt" }}>첫 번째 멈춤 &nbsp; / &nbsp; 두 번째 멈춤</p></Q>
      <Q n={3} title="하늘이의 글감 차례예요. 뺄 것에 ×를 하세요.">
        <div style={{ border: ".3mm solid #777", padding: "2.5mm 4mm", fontSize: "12pt" }}><b className="hs-tag">수업용으로 만든 예시</b>“왜 우리는 학교 도서관에 잘 안 갈까?”<div style={{ display: "flex", justifyContent: "space-between", marginTop: "3mm" }}>{ORDER5.map((t, i) => <span key={t}>□ {i + 1}. {t}</span>)}</div></div>
      </Q>
      <Q n={4} title="다 되기 전에 무엇부터 볼까요? 동그라미를 치세요.">
        <STable h={9} widths={["34%", "33%", "33%"]} rows={[[<b>모둠 발표판</b>, "제목과 그림 자리", "다 꾸민 발표판"], [<b>운동회 응원 춤</b>, "춤 전체", "처음 여덟 박자"], [<b>반 책갈피 25개</b>, "책갈피 한 개", "책갈피 25개"]]} />
        <p style={{ marginTop: "2.5mm" }}>하나를 골라 부탁하는 말을 쓰세요. “다 하기 전에 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)부터 보여 줘.”처럼 쓰면 돼요.</p><Lines n={1} h={10} />
      </Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "3mm", fontSize: "12pt" }}>나는 (<Gap w={70} />)을(를) 부탁할 때 조금만 먼저 보여 달라고 하겠다.</p></Q>
    </Big></Sheet>
  );
}
