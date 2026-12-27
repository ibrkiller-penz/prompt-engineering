import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
import { EIGHT } from "../lessons/L08";
const L = ["㉠ 설문지를 전교에 돌리기 직전이다", "㉡ “알겠습니다”만 왔다", "㉢ 묻지 않은 것까지 길게 왔다", "㉣ 부탁할 일의 조건이 머릿속에만 있다"];
const R = ["1 되말하기", "2 네 줄", "3 먼저 볼 것", "4 따로 받기"];
export default function S08() {
  return (
    <Sheet n={8} title="길만 물었는데" ask="받을까, 미룰까, 뺄까?">
      <Case>태오의 부탁: “50만 원 안에서 반 대항 축제 부스 아이디어를 정리해 줘.” 안 할 것: 학교 밖 사람을 부르거나 부탁하는 일.</Case>
      <Q n={1} title="내 생각에 맞는 칸에 번호를 쓰세요. 1 부탁한 것 / 2 따로 적어 둘 것 / 3 이번엔 뺄 것"><STable h={8.2} widths={["44%", "28%", "28%"]} head={["카드", "50만 원일 때", <>예산이 (<Gap w={12} />)만 원으로 바뀐 뒤</>]} rows={EIGHT.map(([t]) => [t, "", ""])} /></Q>
      <Q n={2} title="뺀 것 하나와 까닭을 쓰세요. 까닭은 태오의 네 줄 가운데 하나와 이어지게 씁니다."><p>뺀 것 (<Gap w={50} />) &nbsp; 까닭</p><Lines n={2} h={10} /></Q>
      <Q n={3} title="부탁한 것과 다른 생각을 따로 받는 부탁을 내 말로 쓰세요."><Lines n={3} h={9} /></Q>
      <Q n={4} title="이럴 때 쓸 도구를 선으로 이으세요."><div style={{ display: "flex", flexDirection: "column", gap: "2.6mm", padding: "0 6mm" }}>{L.map((t, i) => <div key={t} style={{ display: "flex", alignItems: "center" }}><span style={{ width: "72mm" }}>{t}</span><b>●</b><span style={{ flex: 1 }} /><b>●</b><span style={{ width: "38mm", paddingLeft: "4mm" }}>{R[i]}</span></div>)}</div></Q>
      <Q n={5} title="나가기 전 한 줄"><p>네 도구 가운데 이번 주에 하나를 쓴다면 (<Gap w={45} />). 쓸 곳은</p><Lines n={1} h={11} /></Q>
    </Sheet>
  );
}
