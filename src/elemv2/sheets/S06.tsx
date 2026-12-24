import { Case, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
export default function S06() {
  return (
    <Sheet n={6} title="말하지 않은 네 가지" ask="나만 알고 있는 것은 뭘까?"><Big>
      <Case>도윤이의 부탁: “우리 모둠 간식 정해 줘. 맛있는 걸로.”</Case>
      <Q n={1} title="짝과 만든 질문 하나 (“예, 아니요”로 답할 수 있게)"><Lines n={1} h={14} /><p style={{ textAlign: "right", marginTop: "2mm" }}>도윤이의 답에 동그라미: &nbsp; 예 &nbsp; / &nbsp; 아니요 &nbsp; / &nbsp; 아직 안 정했다 &nbsp; / &nbsp; 못 물어봤다</p></Q>
      <Q n={2} title="스무고개로 찾은 것을 낱말로 쓰세요."><STable h={20} widths={["25%", "25%", "25%", "25%"]} head={["1", "2", "3", "4"]} rows={[["", "", "", ""]]} /></Q>
      <Q n={3} title="도윤이의 부탁을 네 칸으로 다시 써 주세요. 빈 두 칸만 쓰면 돼요.">
        <table className="hs-t" style={{ marginTop: "2mm" }}><colgroup><col style={{ width: "28%" }} /><col /></colgroup><tbody>{([["왜 하나", "(다 함께 찾는다)"], ["꼭 지킬 것", ""], ["안 할 것", ""], ["어디까지 하면 끝", "(다 함께 찾는다)"]] as const).map(([t, v]) => <tr key={t} style={{ height: v ? "15mm" : "26mm" }}><td><b>{t}</b></td><td>{v}</td></tr>)}</tbody></table>
      </Q>
      <Q n={4} title="나가기 전 한 줄. 내가 자주 빼먹는 칸에 동그라미하세요."><p style={{ marginTop: "4mm", display: "flex", justifyContent: "space-between" }}><span>왜 하나</span><span>꼭 지킬 것</span><span>안 할 것</span><span>어디까지 하면 끝</span></p><p style={{ marginTop: "4mm" }}>까닭은</p><Lines n={1} h={12} /></Q>
    </Big></Sheet>
  );
}
