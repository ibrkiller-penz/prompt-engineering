import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { CLAIMS, KIND } from "../widgets/open-source";
export default function S09() {
  return (
    <Sheet n={9} title="그 자료, 진짜 있을까" ask="이름이 있으면 믿어도 될까?"><Big>
      <Case>하늘이가 선생님과 함께 AI에게 책 읽기 자료를 부탁했다. 말 네 개가 왔다.</Case>
      <Q n={1} title="먼저 짐작하고, 자료를 연 뒤에 결과를 쓰세요.">
        <p style={{ marginBottom: "2mm" }}>쓸 기호:　㉠ 확인함　㉡ 내용이 다름　㉢ 찾지 못함</p>
        <STable h={13} widths={["68%", "16%", "16%"]} head={["AI가 찾아 준 말", "내 짐작", "결과"]} rows={CLAIMS.map((t, i) => [<span key={i}>{"①②③④"[i]} {t}</span>, "", ""])} />
      </Q>
      <Q n={2} title="낱말만 바꾸어 고치세요.">
        <p style={{ border: ".3mm solid #777", padding: "2mm 4mm", marginTop: "1mm", fontSize: "11pt", lineHeight: 1.5 }}><b>칠판에서 연 자료</b> &nbsp;초등 4학년부터 고등학생까지 물었다. 일 년에 읽은 책은 2023년 36권, 2025년 31.5권이다.</p><p style={{ marginTop: "5mm" }}>② (<Gap w={82} />)은 일 년에 31권 반쯤 읽는다.</p>
        <p style={{ marginTop: "5mm", marginBottom: "1mm" }}>③ 학생이 읽은 책은 2023년보다 (<Gap w={40} />).</p>
      </Q>
      <Q n={3} title="이 말도 찾아볼까요?">
        <p style={{ border: ".3mm solid #777", borderRadius: "2mm", padding: "3mm 5mm", marginTop: "2mm" }}>한 유명한 작가는 “책 속에 길이 있다”고 말했다.</p>
        <p style={{ marginTop: "5mm" }}>결과에 동그라미:　{KIND.join("　/　")}</p>
        <p style={{ marginTop: "5mm", marginBottom: "2mm" }}>없는 것에 모두 동그라미:　작가 이름　/　말한 날짜　/　책 이름</p>
      </Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "2mm" }}>친구가 “책 이름이 있으니까 진짜야” 하고 말해요. 뭐라고 말해 줄까요?</p><Lines n={1} h={14} /></Q>
    </Big></Sheet>
  );
}
