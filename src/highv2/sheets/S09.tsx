import { Lines, Q, STable, Sheet } from "../sheet";
import { CLAIMS } from "../widgets/open-source";
export default function S09() {
  return (
    <Sheet n={9} title="그 자료, 정말 있을까" ask="자료 이름이 적혀 있으면 믿어도 될까?">
      <p>사례: 지민의 AI가 쓴 머리말입니다. (수업용으로 만든 예시)</p>
      <Q n={1} title="열기 전에 걸고, 열고 나서 적기 (활동 중에)"><p style={{ marginBottom: "1.5mm" }}>짐작과 결과: 1 확인함 / 2 내용이 다름 / 3 찾지 못함</p>
        <STable h={11} widths={["8%", "48%", "9%", "9%", "26%"]} head={["번호", "AI가 쓴 말", "짐작", "결과", "다른 낱말이나 없는 것"]} rows={CLAIMS.map((c, i) => [i + 1, c, "", "", ""])} /></Q>
      <Q n={2} title="내가 정리하기 (혼자, 9분)"><p style={{ marginBottom: "1.5mm" }}>세 개를 고릅니다. 2번이나 3번은 꼭 넣습니다.</p>
        <STable h={18} widths={["9%", "23%", "14%", "17%", "37%"]} head={["번호", "열어 볼 곳", "결과", "쓴다 / 고친다 / 뺀다", "고친 문장이나 뺀 까닭"]} rows={[["(예) 1", "경기도교육청 자료, 기사", "확인함", "쓴다", "출처를 함께 적는다"], ["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]]} /></Q>
      <Q n={3} title="나가기 전 한 줄"><p>친구가 “AI한테 진짜냐고 물어봤어. 진짜래.”라고 합니다. 나의 답</p><Lines n={1} h={9} /></Q>
      <Q n={4} title="다음 시간의 나에게"><Lines n={1} h={9} /></Q>
    </Sheet>
  );
}
