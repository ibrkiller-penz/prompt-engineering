import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
import { AI3, FIX, WEEK } from "../lessons/L10";
/** 가의 막대그래프. 세로 눈금 10~20kg, 막대 위 숫자 없음 */
function Mini() {
  const y = (v: number) => 8 + (20 - v) * 8;
  return <svg viewBox="0 -12 170 120" style={{ width: "50mm", flex: "none" }} role="img" aria-label="세로 눈금이 10kg에서 20kg까지인 월요일과 수요일 막대그래프">
    {[10, 12, 14, 16, 18, 20].map((t) => <g key={t}><line x1={30} x2={165} y1={y(t)} y2={y(t)} stroke="#999" strokeWidth={0.6} /><text x={26} y={y(t) + 3.5} fontSize={10} textAnchor="end">{t}</text></g>)}
    {[WEEK[0], WEEK[2]].map((d, i) => <g key={d.label}><rect x={52 + i * 60} width={30} y={y(d.v)} height={y(10) - y(d.v)} fill="#666" /><text x={67 + i * 60} y={102} fontSize={11} textAnchor="middle">{d.label}</text></g>)}
    <line x1={30} x2={165} y1={y(10)} y2={y(10)} stroke="#111" strokeWidth={1.6} /><text x={26} y={-3} fontSize={9} textAnchor="end">kg</text>
  </svg>;
}
export default function S10() {
  return (
    <Sheet n={10} title="숫자는 맞는데 말이 틀렸다" ask="이 숫자로 이 말을 해도 될까?">
      <Case><b>지민의 자료</b>
        <p style={{ marginTop: "1.5mm" }}>설문: 4월 5~9일, 우리 학교 2학년 5개 반 120명. 지난 한 주 급식을 남긴 적 있다 78명(65%), 없다 42명(35%)</p>
        <p>남긴 까닭(78명, 하나만): 맛과 메뉴 (<Gap w={9} />)명, 양이 많아서 (<Gap w={9} />)명, 시간이 모자라서 (<Gap w={9} />)명, 기타 (<Gap w={9} />)명</p>
        <p>2학년 잔반통: {WEEK.map((d) => `${d.label} ${d.v}kg`).join(", ")}</p>
      </Case>
      <Q n={1} title="AI가 쓴 문장 (활동 중에)"><STable h={12} widths={["38%", "18%", "28%", "16%"]} head={["문장", "처음 생각 (○ 써도 된다 / △ 고쳐야 한다)", "문제가 된 곳", "쓴 질문"]} rows={AI3.map((t) => [t, "", "", "① ② ③"])} />
        <p style={{ marginTop: "2.5mm" }}><b>숫자 세 질문</b> &nbsp; ① 어디서부터 (<Gap w={14} />)나 &nbsp; ② (<Gap w={14} />) 중의 몇 %인가 &nbsp; ③ (<Gap w={14} />)에게 물었나</p></Q>
      <Q n={2} title="한 문장 고치기 (혼자, 9분) 하나를 골라 ○표 합니다."><div style={{ display: "flex", gap: "5mm", alignItems: "center" }}><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "3.5mm" }}>{FIX.map((f) => <p key={f.k}><b>{f.k}.</b> {f.t}</p>)}</div><div style={{ textAlign: "center", fontSize: "9pt" }}><Mini /><p>가의 그래프</p></div></div>
        <p style={{ marginTop: "2mm" }}>내가 쓴 질문: ① ② ③</p><p style={{ marginTop: "2mm" }}>고친 문장</p><Lines n={2} h={9} /><p style={{ marginTop: "2mm" }}>왜 고쳤나</p><Lines n={1} h={8.5} /></Q>
      <Q n={3} title="나가기 전 한 줄"><p>“만족한 학생이 80%”라는 광고. 가장 먼저 물어볼 것은?</p><Lines n={1} h={8.5} /></Q>
      <Q n={4} title="다음 시간의 나에게"><Lines n={1} h={8.5} /></Q>
    </Sheet>
  );
}
