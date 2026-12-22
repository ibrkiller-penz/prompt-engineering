import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
import { J1 } from "../lessons/L01";
export default function S02() {
  return (
    <Sheet n={2} title="AI는 어떻게 다음 말을 고를까" ask="모르는 것도 왜 매끄럽게 말할까?">
      <Q n={1} title="우리 반이 만든 체육대회 안내문에서, 아무도 알려 주지 않았는데 채운 말 세 개"><p style={{ marginTop: "4mm" }}>( <Gap w={48} /> ) &nbsp; ( <Gap w={48} /> ) &nbsp; ( <Gap w={48} /> )</p></Q>
      <Q n={2} title="AI가 답을 만드는 세 단계. 빈칸을 채우세요."><div style={{ lineHeight: 2.1 }}><p>첫째, 많은 글로 배워 앞말에 ( <Gap w={26} /> ) 말을 고른다.</p><p>둘째, 사람이 쓰기 좋은 답을 하도록 더 ( <Gap w={26} /> )한다.</p><p>셋째, 필요하면 웹을 찾아본다. 그래도 ( <Gap w={26} /> ) 수 있다.</p></div></Q>
      <Case>
        지민의 부탁: “탐구 보고서 개요 짜 줘. 주제는 급식 잔반.”
        <div style={{ margin: "1.5mm 0" }}>{J1.slice(2).map(([h, t]) => <p key={h}><b>{h}</b>&nbsp; {t}</p>)}</div>
        <p>지민이 아는 것: 3월 8일에 과제를 받았다. 4월 30일까지 A4 2쪽으로 낸다.</p>
      </Case>
      <Q n={3} title="AI가 채운 곳 세 군데를 찾고, 지민이 했으면 좋았을 말을 쓰세요."><STable h={23} widths={["9%", "41%", "50%"]} head={["", "AI가 짐작으로 채운 말", "지민이 알려 줬어야 할 말"]} rows={[["보기", "3개월", "4월 30일까지 내야 해."], ["1", "", ""], ["2", "", ""], ["3", "", ""]]} /></Q>
      <Q n={4} title="나가기 전 한 줄, 다음 시간의 나에게"><p>AI가 모르는 것도 매끄럽게 말하는 까닭은</p><Lines n={1} h={12} /><p style={{ textAlign: "right" }}>때문이다.</p></Q>
    </Sheet>
  );
}
