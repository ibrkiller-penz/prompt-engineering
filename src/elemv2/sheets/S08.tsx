import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { SIX } from "../lessons/L08";
import { RULES } from "../widgets/move-back";
export default function S08() {
  return (
    <Sheet n={8} title="지우개만 빌렸는데" ask="받을까, 나중에 볼까, 뺄까?"><Big>
      <Case><span style={{ fontSize: "12pt" }}>하늘이의 부탁: “우리 반 신문 이름 세 개만 지어 줘.”</span><p style={{ marginTop: "2mm", fontSize: "12pt" }}>{RULES.slice(1).map(([k, v]) => <span key={k} style={{ marginRight: "10mm" }}><b>{k}</b> &nbsp;{v}</span>)}</p></Case>
      <Q n={1} title="내 생각에 맞는 칸에 동그라미를 치세요."><STable h={11} widths={["40%", "20%", "20%", "20%"]} head={["받은 카드", "1 부탁한 것", "2 나중에 볼 것", "3 이번엔 뺄 것"]} rows={SIX.map(([t]) => [<b>{t}</b>, "", "", ""])} /></Q>
      <Q n={2} title="뺄 카드 하나와 까닭을 쓰세요."><p style={{ marginTop: "4mm", fontSize: "12pt" }}>(<Gap w={62} />)을(를) 뺀다.</p><p style={{ marginTop: "4mm", fontSize: "12pt" }}>왜냐하면</p><Lines n={2} h={11} /></Q>
      <Q n={3} title="나눠 받는 부탁을 완성하세요. 무엇이든 좋습니다."><p style={{ marginTop: "5mm", fontSize: "12pt" }}>“(<Gap w={92} />)부터 해 줘.</p><p style={{ marginTop: "7mm", fontSize: "12pt" }}>&nbsp;다른 생각은 (<Gap w={70} />)에 적어 줘.”</p></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "5mm", fontSize: "12pt" }}>너무 많이 받았을 때, 나는 (<Gap w={80} />)부터 본다.</p></Q>
    </Big></Sheet>
  );
}
