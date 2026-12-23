import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
const L = ["㉠ 동화책을 역사책보다 두 배나 많이 빌렸다.", "㉡ 5학년의 절반은 놀 시간이 모자라 안 간다.", "㉢ 초등학생은 놀 시간이 모자라 안 간다."], R = ["누구에게 물었나?", "어디서부터 그렸나?", "누구 중의 몇 명인가?"];
export default function S10() {
  return (
    <Sheet n={10} title="숫자는 맞는데 말이 이상하다" ask="이 숫자로 이렇게 말해도 될까?"><Big>
      <Case><p style={{ marginTop: "1.5mm" }}>지난달 5학년이 빌린 책: <b>동화 26권, 역사 18권</b></p><p style={{ marginTop: "1.5mm" }}>5학년 80명에게 물었다: 지난주에 도서관에 <b>간 사람 32명, 안 간 사람 48명</b></p><p style={{ marginTop: "1.5mm" }}>안 간 까닭: 놀 시간이 모자라서 <b>24명</b>, 읽고 싶은 책이 없어서 12명, 멀어서 8명, 기타 4명</p></Case>
      <Q n={1} title="칠판을 보며 빈칸에 수를 쓰세요.">
        <STable h={11} rows={[[<span key="a">동화책은 역사책보다 (<Gap w={16} />)권 많다.</span>], [<span key="b">48명의 절반은 (<Gap w={16} />)명, 80명의 절반은 (<Gap w={16} />)명</span>]]} />
      </Q>
      <Q n={2} title="이상한 말과 물어볼 말을 줄로 이으세요.">
        <div style={{ marginTop: "2mm" }}>{L.map((t, i) => <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "14mm" }}><span style={{ width: "106mm", whiteSpace: "nowrap" }}><b style={{ float: "right" }}>●</b>{t}</span><span style={{ width: "50mm", whiteSpace: "nowrap" }}><b>●</b> {R[i]}</span></div>)}</div>
      </Q>
      <Q n={3} title="㉠, ㉡, ㉢ 가운데 하나를 골라 바르게 고치세요."><p style={{ marginTop: "3mm" }}>고른 것: ㉠　㉡　㉢</p><Lines n={2} h={15} /></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "2mm" }}>“친구들의 절반이 이 과자를 좋아해요!” 이 광고에 무엇을 물어볼까요?</p><Lines n={1} h={15} /></Q>
    </Big></Sheet>
  );
}
