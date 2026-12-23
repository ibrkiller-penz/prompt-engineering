import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { AI3, BOX, FIX } from "../lessons/L10";
/** 가의 막대그래프. 세로 눈금 10~20개, 막대 위 숫자 없음 */
function Mini() {
  const y = (v: number) => 8 + (20 - v) * 8;
  return <svg viewBox="0 -12 170 120" style={{ width: "50mm", flex: "none" }} role="img" aria-label="세로 눈금이 10개에서 20개까지인 물병과 우산 막대그래프">
    {[10, 12, 14, 16, 18, 20].map((t) => <g key={t}><line x1={30} x2={165} y1={y(t)} y2={y(t)} stroke="#999" strokeWidth={0.6} /><text x={26} y={y(t) + 3.5} fontSize={10} textAnchor="end">{t}</text></g>)}
    {[BOX[2], BOX[3]].map((d, i) => <g key={d.label}><rect x={52 + i * 60} width={30} y={y(d.v)} height={y(10) - y(d.v)} fill="#666" /><text x={67 + i * 60} y={102} fontSize={11} textAnchor="middle">{d.label}</text></g>)}
    <line x1={30} x2={165} y1={y(10)} y2={y(10)} stroke="#111" strokeWidth={1.6} /><text x={26} y={-3} fontSize={9} textAnchor="end">개</text>
  </svg>;
}
export default function S10() {
  return (
    <Sheet n={10} title="숫자는 맞는데 말이 이상하다" ask="이 숫자로 이렇게 말해도 될까?">
      <Case><b>서윤의 자료</b>
        <p style={{ marginTop: "1.5mm" }}>설문: 2학년 4개 반 100명. 지난 학기에 학교에서 물건을 잃어버린 적 있다 60명, 없다 40명</p>
        <p>그 60명: 분실물함에 가 봤다 24명, 안 가 봤다 36명</p>
        <p>안 가 본 까닭(36명): 어디 있는지 몰라서 (<Gap w={7} />)명, 새로 사면 돼서 (<Gap w={7} />)명, 귀찮아서 (<Gap w={7} />)명, 기타 (<Gap w={7} />)명</p>
        <p>지난달 분실물함: {BOX.map((d) => `${d.label} ${d.v}개`).join(", ")}</p>
      </Case>
      <Q n={1} title="AI가 쓴 문장 (활동 중에)"><STable h={13} widths={["46%", "36%", "18%"]} head={["문장", "이상한 곳", "쓴 질문"]} rows={AI3.map((t) => [t, "", "① ② ③"])} />
        <p style={{ marginTop: "2.5mm" }}><b>숫자 세 질문</b> &nbsp; ① 어디서부터 (<Gap w={14} />)나 &nbsp; ② (<Gap w={14} />) 중의 몇 명인가 &nbsp; ③ (<Gap w={14} />)에게 물었나</p></Q>
      <Q n={2} title="한 문장 고치기 (혼자, 8분) 하나를 골라 ○표 합니다."><div style={{ display: "flex", gap: "5mm", alignItems: "center" }}><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4mm" }}>{FIX.map((f) => <p key={f.k}><b>{f.k}.</b> {f.t}</p>)}</div><div style={{ textAlign: "center", fontSize: "9pt" }}><Mini /><p>가의 그래프</p></div></div>
        <p style={{ marginTop: "2mm" }}>내가 쓴 질문: ① ② ③</p><p style={{ marginTop: "2mm" }}>고친 문장</p><Lines n={2} h={10} /></Q>
      <Q n={3} title="나가기 전 한 줄"><p>광고: “중학생 90%가 고른 샤프!” 가장 먼저 물어볼 것은?</p><Lines n={1} h={9} /></Q>
      <Q n={4} title="다음 시간의 나에게"><Lines n={1} h={9} /></Q>
    </Sheet>
  );
}
