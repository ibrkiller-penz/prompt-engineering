import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
const pick = "못 알아들음  /  생각이 다름";
function Road() {
  const box = (x: number, y: number, w: number, t: string, dash = false) => <g><rect x={x} y={y} width={w} height={26} rx={4} fill="#fff" stroke="#111" strokeWidth={1} strokeDasharray={dash ? "4 3" : undefined} /><text x={x + w / 2} y={y + 17.5} textAnchor="middle" fontSize={12}>{t}</text></g>;
  return <svg viewBox="0 0 680 100" style={{ width: "100%", display: "block" }} role="img" aria-label="갈림길 그림. 빈칸 두 개를 채운다">
    <path d="M160 50 H185 M185 20 V80 M185 20 H680 M185 80 H680" fill="none" stroke="#111" strokeWidth={1.5} />
    {box(0, 37, 160, "“내 말을 되말해 줘”")}{box(205, 7, 135, "“그 뜻이 아니야”")}{box(205, 67, 135, "“맞아, 그런데”")}{box(360, 7, 150, "", true)}{box(360, 67, 150, "", true)}{box(530, 7, 150, "다시 설명한다")}{box(530, 67, 150, "까닭을 듣는다")}
  </svg>;
}
export default function S11() {
  return (
    <Sheet n={11} title="못 알아들은 걸까, 생각이 다른 걸까" ask="다시 설명할까, 까닭을 들을까?">
      <Q n={1} title="멈춤 기록. 처음 든 손에 ○표 합니다."><STable h={9.5} widths={["21%", "35%", "44%"]} head={["장면", "처음 든 손", "그렇게 본 까닭이 되는 말"]} rows={["1. 고깃집", "2. 시합 전날", "3. 요약해 줘", "4. 고등학생은"].map((t) => [t, pick, ""])} /></Q>
      <section><p style={{ fontWeight: 700, marginBottom: "1.5mm" }}>갈림길. 점선 칸 두 개에 ‘못 알아들음’과 ‘생각이 다름’을 알맞게 쓰세요.</p><Road /></section>
      <Q n={2} title="지민의 다음 대사 (혼자, 9분)">
        <Case><p style={{ marginTop: "1mm" }}><b>지민</b>&nbsp; 결론은 “고등학생은 맛 때문에 급식을 남긴다”로 쓸래.</p><p><b>AI</b>&nbsp; 고등학생 전체로 말하고 싶다는 뜻은 이해했습니다. 다만 한 학교 2학년 120명의 답입니다.</p></Case>
        <p style={{ marginTop: "3mm" }}><b>되말하기</b>&nbsp; 네 말은</p><Lines n={2} h={9} /><p style={{ textAlign: "right" }}>라는 거지?</p>
        <p style={{ marginTop: "1mm" }}><b>내 의견과 까닭</b>&nbsp; 나는 <Gap w={95} /> 라고 생각해.</p><p style={{ marginTop: "3mm" }}>왜냐하면</p><Lines n={2} h={9} />
        <p style={{ marginTop: "3mm" }}>내가 쓴 까닭은 ( 자료에 있다 / 짐작이다 ). ○표 하세요.</p>
      </Q>
      <Q n={3} title="나가기 전 한 줄"><p>“5분 안에 끝내자는 거지? 나는 8분은 있어야 한다고 봐.” 오해일까, 의견 차이일까? 까닭은?</p><Lines n={1} h={10} /></Q>
      <section><p style={{ fontWeight: 700 }}>다음 시간의 나에게</p><Lines n={1} h={10} /></section>
    </Sheet>
  );
}
