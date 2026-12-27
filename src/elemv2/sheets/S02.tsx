import { Case, Gap, Lines, Q, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { TALK } from "../lessons/L01";
const pick = { border: ".3mm solid #666", borderRadius: "4mm", padding: "1mm 4mm", margin: "0 1.5mm", whiteSpace: "nowrap" } as const;
export default function S02() {
  return (
    <Sheet n={2} title="모르는데 왜 술술 말할까" ask="AI는 다음 말을 어떻게 고를까?"><Big>
      <Q n={1} title="우리 반 생일잔치 안내에서, 아무도 안 알려 줬는데 우리가 채운 말 두 개"><p style={{ marginTop: "7mm" }}>( <Gap w={64} /> ) &nbsp; ( <Gap w={64} /> )</p></Q>
      <Q n={2} title="맞는 말에 동그라미를 치세요."><div style={{ lineHeight: 2.7 }}><p>AI는 글을 아주 많이 배워서 <span style={pick}>다음 말</span><span style={pick}>맞는 답</span> 을 고른다.</p><p>그래서 몰라도 <span style={pick}>조용하게</span><span style={pick}>그럴듯하게</span> 말할 때가 있다.</p></div></Q>
      <Case>
        하늘이의 부탁: “도서관 기사 써 줘.” 하늘이가 해 준 말은 이것뿐이다.
        <p style={{ marginTop: "3mm", lineHeight: 2.3, fontSize: "1.12em" }}>{TALK[1]}</p>
      </Case>
      <Q n={3} title="위의 글에서 AI가 짐작으로 채운 말 세 군데에 동그라미를 치세요."><p style={{ lineHeight: 1.8 }}>하늘이가 미리 말해 줬으면 좋았을 말을 한 문장 쓰세요.</p><p style={{ color: "#444" }}>보기: 책이 몇 권인지는 나도 몰라.</p><Lines n={2} h={16} /></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "7mm" }}>AI가 술술 말해도 나는 (<Gap w={62} />)을(를) 해 본다.</p></Q>
      <div style={{ border: ".4mm dashed #666", borderRadius: "3mm", height: "48mm", padding: "3mm 4mm", marginTop: "5mm" }}>먼저 끝난 사람: “오늘 점심에는”으로 시작한 우리 반 문장 하나를 그림으로 그려 보세요.</div>
    </Big></Sheet>
  );
}
