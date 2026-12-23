import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { TALK, TALKH } from "../lessons/L01";
export default function S02() {
  return (
    <Sheet n={2} title="모르는데 왜 술술 말할까" ask="AI는 다음 말을 어떻게 고를까?">
      <Q n={1} title="우리 반이 만든 안내문에서, 아무도 알려 주지 않았는데 채운 말 세 개"><p style={{ marginTop: "6mm" }}>( <Gap w={48} /> ) &nbsp; ( <Gap w={48} /> ) &nbsp; ( <Gap w={48} /> )</p></Q>
      <Q n={2} title="AI가 답을 만드는 방법. 빈칸을 채우세요."><div style={{ lineHeight: 2.3 }}><p>첫째, 많은 글로 배워서 앞말에 ( <Gap w={26} /> ) 말을 하나씩 고른다.</p><p>둘째, ( <Gap w={26} /> )이 두 답 가운데 더 좋은 쪽을 골라 더 가르친다.</p><p>셋째, 필요하면 인터넷을 찾아본다. 그래도 ( <Gap w={26} /> ) 수 있다.</p></div></Q>
      <Case>
        서윤의 부탁: “분실물 발표문 써 줘.” 서윤이 알려 준 것은 이 한 줄뿐이다.
        <div style={{ margin: "2mm 0 0", lineHeight: 1.65 }}>{TALK.slice(0, 3).map((t, i) => <p key={t} style={{ display: "flex", gap: "3mm" }}><b style={{ flex: "none", width: "17mm" }}>{TALKH[i]}</b><span>{t}</span></p>)}</div>
      </Case>
      <Q n={3} title="AI가 짐작한 곳을 두 군데 더 찾고, 서윤이 했으면 좋았을 말을 쓰세요."><STable h={27} widths={["9%", "43%", "48%"]} head={["", "AI가 짐작으로 채운 말", "서윤이 미리 했으면 좋았을 말"]} rows={[["보기", "우리 학교 학생 80%가 물건을 잃어버린 적이 있다", "설문은 아직 안 했어. 숫자는 넣지 마."], ["1", "", ""], ["2", "", ""]]} /></Q>
      <Q n={4} title="나가기 전 한 줄"><p>AI가 모르는 것도 술술 말하는 까닭은</p><Lines n={1} h={13} /><p style={{ textAlign: "right" }}>때문이다.</p></Q>
    </Sheet>
  );
}
