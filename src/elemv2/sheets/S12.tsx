import { Case, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { THREE } from "../lessons/L12";
import { PLACES, PROMISE } from "../widgets/places";
export default function S12() {
  return (
    <Sheet n={12} title="어디까지가 내 것일까" ask="도움받은 걸까, 대신 시킨 걸까?"><Big tight>
      <Case><b>하늘이의 약속</b><div style={{ fontSize: "12pt", marginTop: "1.5mm" }}>{PROMISE.map((t, i) => <p key={t}>{i + 1}. {t}</p>)}</div></Case>
      <Q n={1} title="내가 마지막에 선 자리에 동그라미를 치세요."><STable h={11} widths={["46%", "15%", "23%", "16%"]} head={["이야기", ...PLACES.map(([t]) => t)]} rows={["1. 맞춤법만 도움받았다. 말하지 않았다", "2. 물어볼 말을 AI가 다듬었다. 밝혔다", "3. AI가 쓴 기사를 냈다. 밝혔다", "4. 묻지 않은 답을 AI가 지어냈다", "1번을 다시. 맞춤법을 보는 시간이다"].map((t) => [t, "", "", ""])} /></Q>
      <Q n={2} title="하늘이의 쪽지를 읽고, 하늘이가 되어 밝히는 글을 쓰세요.">
        <Case><b>하늘이의 쪽지</b><div style={{ fontSize: "12pt", marginTop: "1.5mm" }}><p>처음에 AI에게 기사를 통째로 부탁했다. 그 글은 쓰지 않았다.</p><p>물어볼 말은 내가 만들었다. AI가 쉽게 다듬어 주었다.</p><p>글감의 차례와 책 읽기 자료도 AI에게 물어보았다. 맞지 않는 것은 내가 고치거나 뺐다.</p><p>5학년 80명에게 내가 물어보았다.</p><p>기사는 내가 쓴다.</p></div></Case>
        <div style={{ height: "2.5mm" }} />
        <table className="hs-t"><tbody>{THREE.map((b, i) => <tr key={b} style={{ height: `${[12, 19, 19][i]}mm` }}><th style={{ width: "24%" }}>{b}</th><td style={{ fontSize: "12pt" }}>{i === 0 && <>물어볼 말 &nbsp; / &nbsp; 글감 차례 &nbsp; / &nbsp; 자료 &nbsp; (모두 ○표)</>}</td></tr>)}</tbody></table>
      </Q>
      <Q n={3} title="“밝혔으니까 괜찮아.” 이 말이 틀릴 때를 모두 골라 네모에 표시하세요."><div style={{ fontSize: "12pt", lineHeight: 1.9 }}><p>□ 내가 쓰기로 약속한 글을 AI가 썼을 때</p><p>□ 하지 않은 일을 했다고 할 때</p><p>□ AI를 사용해도 되는 일에 사용하고, 그것을 밝혔을 때</p></div></Q>
    </Big></Sheet>
  );
}
