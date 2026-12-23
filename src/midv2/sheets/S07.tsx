import { Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { TOC } from "../widgets/TocFix";
export default function S07() {
  return (
    <Sheet n={7} title="등지고 그리기" ask="언제 한 번 보여 달라고 할까?">
      <Q n={1} title="짝의 말만 듣고 그리세요. 가운데 점은 종이의 한가운데입니다.">
        <div style={{ display: "flex", gap: "6mm", alignItems: "stretch" }}>
          <div style={{ width: "112mm", height: "84mm", border: ".4mm solid #111", boxSizing: "border-box", display: "grid", placeItems: "center", flex: "none" }}><i style={{ width: "1.4mm", height: "1.4mm", borderRadius: "50%", background: "#111" }} /></div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "2mm 0" }}><p>나는 ( 첫째 / 둘째 )<br />판에서 그렸다.<br />(동그라미)</p><div style={{ display: "grid", gap: "5mm" }}><p>첫째 판에서 맞은 것<br />(<Gap w={14} />) / 6</p><p>둘째 판에서 맞은 것<br />(<Gap w={14} />) / 6</p></div></div>
        </div>
      </Q>
      <Q n={2} title="둘째 판에서 가장 도움이 된 멈춤에 동그라미를 치세요."><p>첫 번째 &nbsp; / &nbsp; 두 번째 &nbsp; / &nbsp; 세 번째</p><p style={{ display: "flex", gap: "3mm", alignItems: "flex-end", height: "9mm" }}>그때 고친 것 <u style={{ flex: 1, borderBottom: ".25mm solid #888", textDecoration: "none" }} /></p></Q>
      <Q n={3} title="도현이 먼저 받은 점심 계획의 차례입니다. 뺄 것에 ×, 맨 앞에 올 것에 별표를 하세요.">
        <div style={{ border: ".3mm solid #777", padding: "2mm 4mm" }}><b className="hs-tag">수업용으로 만든 예시</b><span style={{ fontSize: "9.8pt" }}>조건: 메뉴와 앉을 곳 정하기, 과학관 안에서 먹기, 한 사람 8천 원까지, 땅콩 없이</span><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", rowGap: "1.5mm", marginTop: "2mm" }}>{TOC.map((t, i) => <p key={t}>□ {i + 1}. {t}</p>)}</div></div>
        <p style={{ marginTop: "3mm" }}>빠진 것: <Gap w={70} /></p>
      </Q>
      <Q n={4} title="셋 가운데 둘을 골라, 다 받기 전에 먼저 볼 것을 정하세요."><STable h={11} widths={["26%", "37%", "37%"]} head={["맡길 일", "먼저 볼 것", "그것을 보고 정할 것"]} rows={[["모둠 발표 자료", "", ""], ["체육대회 포스터", "", ""], ["친구에게 돌릴 설문지", "", ""]]} /><p style={{ marginTop: "2mm" }}>시간이 남으면 하나를 부탁 한 문장으로 쓰세요.</p><Lines n={1} h={8} /></Q>
      <Q n={5} title="다음 시간의 나에게"><p style={{ marginTop: "3mm" }}>다시 하기 어려운 일을 맡길 때, 나는 (<Gap w={72} />)부터 보여 달라고 하겠다.</p></Q>
    </Sheet>
  );
}
