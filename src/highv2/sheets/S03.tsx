import { Case, Lines, Q, STable, Sheet } from "../sheet";
const L = ["문장이 매끄럽다", "기능이 돌아간다", "내용이 많다", "참고 자료가 있다"];
const R = ["그 자료가 있고 내용이 같나", "꼭 필요한 것이 묻히지 않았나", "과제 기준에 맞나", "처음 불편이 없어졌나"];
const dot = <i style={{ width: "2.6mm", height: "2.6mm", borderRadius: "50%", background: "#111", flex: "none" }} />;
export default function S03() {
  return (
    <Sheet n={3} title="잘 돌아가는데 왜 불편할까" ask="잘 돌아가면 다 된 걸까?">
      <Case>태오가 AI와 함께 하루 만에 출석 앱을 만들었다. 로그인, 출석 통계, 알림, 관리자 화면이 있다. 동아리원은 18명이다.</Case>
      <Q n={1} title="출석 한 번에 몇 초 걸릴까? 예상부터 쓰세요."><STable h={11} widths={["30%", "14%", "14%", "14%", "14%", "14%"]} head={["", "내 예상", "1번째", "2번째", "3번째", "가운데 값"]} rows={[["가 앱(여섯 단계)", "", "", "", "", ""], ["나 앱(단추 하나)", "", "", "", "", ""]]} /></Q>
      <Q n={2} title="선으로 이으세요.">
        <div style={{ display: "grid", gridTemplateColumns: "52mm 1fr 62mm", rowGap: "3mm", marginTop: "2mm" }}>
          <b>겉모습</b><span /><b style={{ paddingLeft: "6mm" }}>확인할 것</b>
          {L.map((l, i) => [<div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "3mm" }}><span style={{ border: ".25mm solid #666", padding: "2mm 3mm", flex: 1 }}>{l}</span>{dot}</div>, <span key={l + "g"} />, <div key={R[i]} style={{ display: "flex", alignItems: "center", gap: "3mm" }}>{dot}<span style={{ border: ".25mm solid #666", padding: "2mm 3mm", flex: 1 }}>{R[i]}</span></div>])}
        </div>
      </Q>
      <Q n={3} title="태오의 다음 앱. 출석 단추, 명단 보기, 로그인, 통계, 알림 가운데 고르세요."><STable h={19} widths={["24%", "24%", "52%"]} head={["", "무엇을", "까닭(잰 시간이나 부원의 말을 넣어서)"]} rows={[["남길 것", "", ""], ["뺄 것", "", ""], ["줄이거나 옮길 것 (있으면)", "", ""]]} /></Q>
      <Q n={4} title="나가기 전 한 줄, 다음 시간의 나에게"><p>“잘 돌아가네” 다음에 나는</p><Lines n={1} h={10} /><p style={{ textAlign: "right" }}>를 확인한다.</p></Q>
    </Sheet>
  );
}
