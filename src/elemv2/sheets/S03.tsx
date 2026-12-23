import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { STEPS } from "../widgets/bookfind";
export default function S03() {
  return (
    <Sheet n={3} title="다 되는데 왜 불편할까" ask="움직이면 다 된 걸까?"><Big>
      <Case>도윤이가 선생님과 함께 AI에게 부탁해 도서관 책 찾기 화면을 두 개 만들었다. 찾는 책은 『무지개 고양이』이다.</Case>
      <Q n={1} title="책을 찾는 데 몇 초 걸릴까요? 내 생각부터 쓰세요."><STable h={17} widths={["31%", "23%", "23%", "23%"]} head={["", "내 생각", "첫 번째 사람", "두 번째 사람"]} rows={[["가 화면(다섯 번 누르기)", "", "", ""], ["나 화면(한 번 누르기)", "", "", ""]]} /></Q>
      <Q n={2} title="가 화면을 누르는 차례예요. 책을 찾는 데 꼭 필요한 것 하나에 동그라미를 치세요.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "3mm", marginTop: "2mm" }}>{STEPS.a.map((s, i) => <div key={s} style={{ border: ".3mm solid #666", borderRadius: "2mm", height: "24mm", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "1mm" }}><b>{i + 1}</b><span>{s}</span></div>)}</div>
      </Q>
      <Q n={3} title="도윤이를 도와주세요. 뺄 것을 하나 고르고 까닭을 쓰세요."><p style={{ marginTop: "6mm" }}>( <Gap w={56} /> )을(를) 뺀다. 왜냐하면</p><Lines n={2} h={14} /></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "7mm" }}>“잘 움직이네!” 다음에 나는 (<Gap w={60} />) 물어본다.</p></Q>
      <div style={{ border: ".4mm dashed #666", borderRadius: "3mm", height: "44mm", padding: "3mm 4mm", marginTop: "5mm" }}>먼저 끝난 사람: 더 편한 책 찾기 화면을 그려 보세요.</div>
    </Big></Sheet>
  );
}
