import { Case, Gap, Lines, Q, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { LINES } from "../widgets/card12";
const Half = ({ a }: { a: typeof LINES }) => <table className="hs-t" style={{ flex: 1 }}><tbody>{a.map((c) => <tr key={c.id} style={{ height: "12.5mm" }}><td style={{ width: "12%", fontWeight: 700, textAlign: "center" }}>{c.id}</td><td style={{ lineHeight: 1.35 }}>{c.t}</td></tr>)}</tbody></table>;
export default function S04() {
  return (
    <Sheet n={4} title="“더 멋지게” 말고 네 가지 질문" ask="무엇을 고쳐 달라고 할까?"><Big>
      <Case>도윤이의 부탁: “우리 집 강아지 콩이를 소개하는 카드 써 줘. 다섯 줄로.” 그런데 열두 줄이 왔다.</Case>
      <Q n={1} title="우리 모둠 질문에 동그라미하고, 찾은 줄의 글자에 동그라미하세요.">
        <div style={{ marginBottom: "2mm", lineHeight: 1.5, fontSize: "11.5pt" }}><p>① 내가 하려던 것을 알아들었나: <b>콩이 이야기가 아닌 줄</b></p><p>② 가장 중요한 것이 있나: <b>도윤이가 가장 바란 줄</b></p><p>③ 부탁하지 않은 것이 들어왔나: <b>도윤이가 말한 적 없는 자랑, 광고, 건강 이야기 줄</b></p><p>④ 어디까지 되면 끝인가: <b>줄은 찾지 않고 끝나는 때를 쓴다</b></p></div>
        <div style={{ display: "flex", gap: "4mm", alignItems: "flex-start" }}><Half a={LINES.slice(0, 6)} /><Half a={LINES.slice(6)} /></div>
        <p style={{ marginTop: "3mm" }}>④번 모둠만: 이렇게 되면 끝! <Gap w={105} /></p>
      </Q>
      <Q n={2} title="줄을 하나씩 고르세요."><p style={{ marginTop: "3mm" }}>뺄 줄 (<Gap w={18} />) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 꼭 남길 줄 (<Gap w={18} />)</p></Q>
      <Q n={3} title="“더 멋지게 써 줘.”를 콕 집은 부탁으로 바꿔 쓰세요."><Lines n={2} h={14} /><p style={{ textAlign: "right", marginTop: "2mm" }}>바로 고칠 수 있으면 짝이 별을 그려요. ☆</p></Q>
      <Q n={4} title="나가기 전 한 줄"><p style={{ marginTop: "3mm" }}>내가 꼭 써 보고 싶은 질문은 &nbsp;&nbsp; ① &nbsp;&nbsp; ② &nbsp;&nbsp; ③ &nbsp;&nbsp; ④</p></Q>
    </Big></Sheet>
  );
}
