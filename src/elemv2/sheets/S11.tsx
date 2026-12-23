import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
const P = ["1. “공 가져와!”", "2. “뛰어놀자!”", "3. “크게 써 줘”", "4. AI가 반대했다"];
export default function S11() {
  return (
    <Sheet n={11} title="못 알아들었을까, 생각이 다를까" ask="다시 말할까, 까닭을 물을까?"><Big>
      <Case>말이 어긋나는 네 연극을 본다. 말이 어긋나면 “멈춤!”을 외친다.</Case>
      <Q n={1} title="연극마다 하나에 동그라미하세요.">
        <STable h={13} widths={["40%", "30%", "30%"]} head={["연극", "귀", "머리"]} rows={P.map((t) => [t, "못 알아들었다", "생각이 다르다"])} />
      </Q>
      <Q n={2} title="어떻게 할까요? 줄로 이으세요.">
        <div style={{ marginTop: "2mm", padding: "0 12mm" }}>{[["못 알아들었다", "까닭을 묻는다"], ["생각이 다르다", "다시 말한다"]].map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "13mm" }}><b>{a}　●</b><b>●　{b}</b></div>)}</div>
      </Q>
      <Q n={3} title="AI가 “저는 반대예요. 80명에게만 물었어요” 하고 말했어요. 내가 하늘이라면?">
        <p style={{ marginTop: "7mm" }}>네 말은 (<Gap w={112} />)는 거지?</p>
        <p style={{ marginTop: "4mm" }}>나는</p><Lines n={1} h={11} />
        <p style={{ marginTop: "3mm" }}>왜냐하면</p><Lines n={1} h={11} />
      </Q>
      <Q n={4} title="나가기 전 한 줄">
        <p style={{ marginTop: "2mm" }}>짝: “네가 빨간색을 좋아하는 건 알아. 그래도 나는 파란색으로 칠할래.”</p>
        <p style={{ marginTop: "4mm" }}>하나에 동그라미:　다시 말한다　/　까닭을 묻는다</p>
        <p style={{ marginTop: "4mm" }}>내가 할 말</p><Lines n={1} h={12} />
      </Q>
    </Big></Sheet>
  );
}
