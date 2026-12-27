import { Gap, Lines, Q, STable, Sheet } from "../sheet";
export default function S16() {
  return (
    <Sheet n={16} title="이제 설명할 수 있다" ask="왜 그렇게 정했는지 말할 수 있을까?">
      <section style={{ border: ".7mm solid #111", padding: "5mm 6mm", fontSize: "13pt", fontWeight: 700, lineHeight: 2 }}>내 판단이 가장 크게 바뀐 차시는 <Gap w={16} />차시다.<br /><Gap w={135} /> 때문이다.<p style={{ fontSize: "9pt", fontWeight: 500, lineHeight: 1.4 }}>겉장 한 줄. 마지막에 쓴다.</p></section>
      <Q n={1} title="지민의 첫 개요, 이대로 낼까?"><STable widths={["28%", "36%", "36%"]} h={13.5} head={["", "1차시의 나 (‘마지막’ 번호와 3번 까닭)", "오늘의 나"]} rows={[[<>판단<br /><span style={{ fontSize: "9pt" }}>낸다 / 고쳐서 낸다 / 안 낸다</span></>, "", ""], ["까닭", "", ""]]} /></Q>
      <Q n={2} title="찾아가서 물은 것과 들은 답"><p style={{ display: "flex", marginTop: "3mm" }}><Gap w={12} />모둠에게 물은 것:<span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} /></p><p style={{ display: "flex", marginTop: "5mm" }}>들은 답:<span style={{ flex: 1, borderBottom: ".25mm solid #888", marginLeft: "2mm" }} /></p></Q>
      <Q n={3} title="질문과 내 답"><table className="hs-t"><colgroup><col style={{ width: "35%" }} /><col /></colgroup><thead><tr><th>우리 모둠이 받은 질문</th><th>내 답</th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><Lines n={2} h={11} /></td><td><Lines n={4} h={11} /></td></tr></tbody></table></Q>
      <Q n={4} title="나의 원칙 세 줄"><p style={{ marginBottom: "2mm" }}>1차시의 네 가지 약속: 허용된 범위에서 쓴다 / 개인정보를 넣지 않는다 / 쓴 곳을 밝힌다 / 낸 것은 내가 설명한다</p><STable h={15.8} widths={["6%", "32%", "62%"]} head={["", "언제", "나는 이렇게 한다"]} rows={[["1", "", ""], ["2", "", ""], ["3", "", ""]]} /></Q>
    </Sheet>
  );
}
