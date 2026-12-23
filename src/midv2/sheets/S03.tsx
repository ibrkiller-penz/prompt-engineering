import { Case, Lines, Q, STable, Sheet } from "../../highv2/sheet";
const L = ["글이 술술 읽힌다", "고장 없이 돌아간다", "기능이 많다", "자료 이름이 있다"];
const R = ["그 자료가 정말 있나", "꼭 필요한 것이 뒤에 숨지 않았나", "선생님이 보는 것에 맞나", "처음 불편이 없어졌나"];
const dot = <i style={{ width: "2.6mm", height: "2.6mm", borderRadius: "50%", background: "#111", flex: "none" }} />;
export default function S03() {
  return (
    <Sheet n={3} title="돌아가는데 왜 불편할까" ask="잘 돌아가면 다 된 걸까?">
      <Case>도현이 AI와 함께 하루 만에 분실물 찾기 앱을 만들었다. 로그인, 출석 도장, 오늘의 명언, 분실물 사진 목록이 있다.</Case>
      <Q n={1} title="우산을 찾는 데 몇 초 걸릴까? 예상부터 쓰세요."><STable h={13} widths={["30%", "14%", "14%", "14%", "14%", "14%"]} head={["", "내 예상", "1번째", "2번째", "3번째", "가운데 값"]} rows={[["가 앱(여섯 단계)", "", "", "", "", ""], ["나 앱(한 단계)", "", "", "", "", ""]]} /></Q>
      <Q n={2} title="선으로 이으세요.">
        <div style={{ display: "grid", gridTemplateColumns: "52mm 1fr 66mm", rowGap: "3mm", marginTop: "2mm" }}>
          <b>겉모습</b><span /><b style={{ paddingLeft: "6mm" }}>확인할 것</b>
          {L.map((l, i) => [<div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "3mm" }}><span style={{ border: ".25mm solid #666", padding: "2.4mm 3mm", flex: 1 }}>{l}</span>{dot}</div>, <span key={l + "g"} />, <div key={R[i]} style={{ display: "flex", alignItems: "center", gap: "3mm" }}>{dot}<span style={{ border: ".25mm solid #666", padding: "2.4mm 3mm", flex: 1 }}>{R[i]}</span></div>])}
        </div>
      </Q>
      <Q n={3} title="도현의 다음 앱. 사진 목록, 로그인, 출석 도장, 오늘의 명언 가운데 고르세요."><STable h={21} widths={["17%", "24%", "59%"]} head={["", "무엇을", "까닭(잰 시간이나 쓰는 사람의 말을 넣어서)"]} rows={[["남길 것", "", ""], ["뺄 것", "", ""]]} /><p style={{ marginTop: "3mm" }}>줄이거나 옮길 것이 있으면 쓰세요.</p><Lines n={1} h={10} /></Q>
      <Q n={4} title="나가기 전 한 줄"><p>“잘 돌아가네” 다음에 나는</p><Lines n={1} h={12} /><p style={{ textAlign: "right" }}>를 확인한다.</p></Q>
    </Sheet>
  );
}
