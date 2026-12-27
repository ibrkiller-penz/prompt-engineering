import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { EIGHT } from "../lessons/L08";
import { RULES } from "../widgets/move-back";
export default function S08() {
  return (
    <Sheet n={8} title="떡볶이집만 물었는데" ask="받을까, 미룰까, 뺄까?">
      <Case>도현의 부탁: “우리 반 반티 색 후보 세 개만 골라 줘.”<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1mm 6mm", marginTop: "1.5mm" }}>{RULES.map(([k, v]) => <p key={k}><b>{k}</b> &nbsp;{v}</p>)}</div></Case>
      <Q n={1} title="내 생각에 맞는 칸에 번호를 쓰세요. 1 지금 받을 것 / 2 따로 적어 둘 것 / 3 이번엔 뺄 것"><STable h={9.4} widths={["40%", "24%", "36%"]} head={["카드", "만 원일 때", <>한 줄이 바뀐 뒤 (<Gap w={18} />) 원까지<br />달라진 것만</>]} rows={EIGHT.map(([t]) => [t, "", ""])} /></Q>
      <Q n={2} title="뺀 것 하나와 까닭을 쓰세요. 까닭은 도현의 네 줄 가운데 하나와 이어지게 씁니다."><p style={{ marginTop: "2mm" }}>뺀 것 (<Gap w={60} />) &nbsp; 까닭</p><Lines n={2} h={11} /></Q>
      <Q n={3} title="부탁한 것과 다른 생각을 따로 받는 부탁을 내 말로 쓰세요."><Lines n={3} h={10.5} /></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "3mm" }}>이번 주에 쓸 도구 하나는 ( 되말하기 / 네 줄 / 먼저 볼 것 / 따로 받기 ).</p><p style={{ marginTop: "4mm" }}>쓸 곳은 (<Gap w={130} />).</p></Q>
    </Sheet>
  );
}
