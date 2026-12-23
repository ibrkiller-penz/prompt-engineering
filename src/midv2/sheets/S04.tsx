import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { CUTS, type Cut } from "../widgets/script60";
const half = (a: Cut[]) => <table className="hs-t" style={{ flex: 1 }}><tbody>{a.map((c) => <tr key={c.id} style={{ height: "11.5mm" }}><td style={{ width: "7%", fontWeight: 700 }}>{c.id}</td><td style={{ fontSize: "9.2pt", lineHeight: 1.3 }}>{c.line === c.name ? <b>{c.name}</b> : <><b>{c.name}</b><br />{c.line}</>}</td><td style={{ width: "14%", fontSize: "9.2pt" }}>{c.sec}초</td><td style={{ width: "12%", textAlign: "center", fontSize: "12pt" }}>□</td></tr>)}</tbody></table>;
export default function S04() {
  return (
    <Sheet n={4} title="“더 재밌게” 말고 네 가지 질문" ask="무엇을 고치라고 해야 할까?">
      <Case>도현의 부탁: “체육대회 때 틀 우리 반 소개 영상 대본 써 줘. 1분짜리로.” 도현은 보는 사람이 우리 반 응원 구호를 따라 하게 하고 싶다. 그런데 3분짜리가 왔다.</Case>
      <section><p style={{ fontWeight: 700, marginBottom: "1.5mm" }}>대본 열 토막 (남길 토막은 □에 표시한다. 1분은 60초)</p><div style={{ display: "flex", gap: "4mm", alignItems: "flex-start" }}>{half(CUTS.slice(0, 5))}{half(CUTS.slice(5))}</div></section>
      <Q n={1} title={<>두 줄만 채우기: 내 구역 질문 (<Gap w={9} />)번, 다른 질문 하나</>}><STable h={16} widths={["35%", "19%", "46%"]} head={["질문", "그렇다 / 아니다", "증거 토막과 까닭"]} rows={[["① 내가 하려던 것을 알아들었나", "", ""], ["② 가장 중요한 것이 살아 있나", "", ""], ["③ 시키지 않은 것이 들어왔나", "", ""], ["④ 어디까지 되면 끝인가", "내가 정한다", ""]]} /></Q>
      <Q n={2} title="“더 재밌게 써 줘”를 콕 집은 부탁 한 문장으로"><Lines n={2} h={10} /><p style={{ marginTop: "2.5mm", display: "flex", justifyContent: "space-between" }}><span>내가 쓴 질문: &nbsp; ① &nbsp; ② &nbsp; ③ &nbsp; ④</span><span>짝의 별표 ☆</span></p></Q>
      <Q n={3} title="나가기 전 한 줄"><p>내가 자주 빠뜨릴 것 같은 질문은 ( <Gap w={10} /> )번. 왜냐하면</p><Lines n={1} h={10} /></Q>
    </Sheet>
  );
}
