import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
import { CUTS, type Cut } from "../widgets/scriptcutter";
const half = (a: Cut[]) => <table className="hs-t" style={{ flex: 1 }}><tbody>{a.map((c) => <tr key={c.id} style={{ height: "10.5mm" }}><td style={{ width: "6%", fontWeight: 700 }}>{c.id}</td><td style={{ fontSize: "8.8pt", lineHeight: 1.3 }}>{c.line === c.name ? c.name : <><b>{c.name}</b> {c.line}</>}</td><td style={{ width: "14%", fontSize: "8.8pt" }}>{c.sec}초</td><td style={{ width: "12%", textAlign: "center", fontSize: "12pt" }}>□</td></tr>)}</tbody></table>;
export default function S04() {
  return (
    <Sheet n={4} title="“더 좋게” 말고 네 가지 질문" ask="무엇을 고치라고 해야 할까?">
      <Case>태오의 부탁: “청소년의 잠에 대해 아침 방송 원고 써 줘.” 방송은 3분이다. 태오의 목표는 듣는 친구가 오늘 밤 휴대폰을 30분 먼저 내려놓게 하는 것이다. 그런데 7분짜리가 왔다.</Case>
      <section><p style={{ fontWeight: 700, marginBottom: "1.5mm" }}>원고 요약 (남길 토막은 □에 표시한다)</p><div style={{ display: "flex", gap: "4mm", alignItems: "flex-start" }}>{half(CUTS.slice(0, 6))}{half(CUTS.slice(6))}</div></section>
      <Q n={1} title={<>네 가지 질문으로 판정하기 (내 구역: <Gap w={9} />번. 나머지는 칠판을 보고 채운다)</>}><STable h={13.5} widths={["33%", "24%", "43%"]} head={["질문", "그렇다 / 아니다 / 모르겠다", "증거 토막과 까닭"]} rows={[["① 내 문제를 제대로 알아들었나", "", ""], ["② 가장 중요한 기준을 지켰나", "", ""], ["③ 시키지 않은 것이 들어왔나", "", ""], ["④ 무엇이 되면 끝인가", "끝나는 기준을 내가 쓴다", ""]]} /></Q>
      <Q n={2} title="“더 좋게 써 줘”를 콕 집은 부탁 한 문장으로 (칠판에 나온 문장은 그대로 쓰지 않는다)"><Lines n={2} h={10} /><p style={{ marginTop: "2.5mm", display: "flex", justifyContent: "space-between" }}><span>내가 쓴 질문: &nbsp; ① &nbsp; ② &nbsp; ③ &nbsp; ④</span><span>짝의 별표 ☆</span></p></Q>
      <Q n={3} title="나가기 전 한 줄, 다음 시간의 나에게"><p>내가 자주 빠뜨릴 것 같은 질문은 ( <Gap w={10} /> )번. 왜냐하면</p><Lines n={1} h={10} /></Q>
    </Sheet>
  );
}
