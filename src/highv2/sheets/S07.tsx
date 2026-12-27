import { Gap, Q, STable, Sheet } from "../sheet";
const TOC = ["동아리 제도의 의의", "동아리 운영 규정", "우리 학교 동아리 현황", "인기 동아리 자세한 소개", "가입 방법", "마무리 인사"];
export default function S07() {
  return (
    <Sheet n={7} title="등지고 그리기" ask="언제 한 번 보여 달라고 할까?">
      <Q n={1} title="짝의 설명만 듣고 그리세요.">
        <div style={{ display: "flex", gap: "6mm", alignItems: "stretch" }}>
          <div style={{ width: "116mm", height: "87mm", border: ".4mm solid #111", boxSizing: "border-box", display: "grid", placeItems: "center", flex: "none" }}><i style={{ width: "1.4mm", height: "1.4mm", borderRadius: "50%", background: "#111" }} /></div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "2mm 0" }}><p>나는 ( 첫째 / 둘째 )<br />판에서 그렸다.<br />(동그라미)</p><div style={{ display: "grid", gap: "5mm" }}><p>첫째 판에서 맞은 것<br />(<Gap w={14} />) / 6</p><p>둘째 판에서 맞은 것<br />(<Gap w={14} />) / 6</p></div></div>
        </div>
      </Q>
      <Q n={2} title="둘째 판에서 가장 도움이 된 멈춤(동그라미)"><p>첫 번째 &nbsp; / &nbsp; 두 번째 &nbsp; / &nbsp; 세 번째</p><p style={{ display: "flex", gap: "3mm", alignItems: "flex-end", height: "10mm" }}>그때 고친 것 <u style={{ flex: 1, borderBottom: ".25mm solid #888", textDecoration: "none" }} /></p></Q>
      <Q n={3} title="태오가 먼저 받은 목차입니다. 뺄 것에 ×, 맨 앞에 올 것에 별표를 하세요.">
        <div style={{ border: ".3mm solid #777", padding: "2mm 4mm" }}><b className="hs-tag">수업용으로 만든 예시</b><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", rowGap: "1.5mm", marginTop: "1.5mm" }}>{TOC.map((t, i) => <p key={t}>□ {i + 1}. {t}</p>)}</div></div>
        <p style={{ marginTop: "3mm" }}>빠진 것: <Gap w={60} /></p>
      </Q>
      <Q n={4} title="전체를 받기 전에 무엇을 볼지 정하세요."><STable h={13} widths={["20%", "40%", "40%"]} head={["맡길 일", "먼저 볼 것", "그것으로 정할 것"]} rows={[["발표 자료", "", ""], ["포스터", "", ""], ["설문지", "", ""]]} /></Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "4mm" }}>되돌리기 어려운 일을 맡길 때, 나는 (<Gap w={72} />)부터 보여 달라고 하겠다.</p></Q>
    </Sheet>
  );
}
