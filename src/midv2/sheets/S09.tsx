import { Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { CLAIMS } from "../widgets/open-source";
export default function S09() {
  return (
    <Sheet n={9} title="그 자료, 진짜 있을까" ask="자료 이름이 있으면 믿어도 될까?">
      <p>서윤의 AI가 찾아 준 다섯 문장입니다. (수업용으로 만든 예시)</p>
      <Q n={1} title="열기 전에 걸고, 열고 나서 적기 (활동 중에)"><p style={{ marginBottom: "1.5mm" }}>짐작과 결과: 1 확인함 / 2 내용이 다름 / 3 찾지 못함</p>
        <STable h={13} widths={["8%", "48%", "9%", "9%", "26%"]} head={["번호", "AI가 쓴 말", "짐작", "결과", "다른 낱말이나 없는 것"]} rows={CLAIMS.map((c, i) => [i + 1, c, "", "", ""])} /></Q>
      <Q n={2} title="내가 정리하기 (혼자, 8분)"><p style={{ marginBottom: "1.5mm" }}>두 개를 고릅니다. 2번이나 3번은 꼭 넣습니다.</p>
        <STable h={24} widths={["10%", "16%", "20%", "54%"]} head={["번호", "결과", "쓴다 / 고친다 / 뺀다", "고친 문장이나 뺀 까닭"]} rows={[["(예) 1", "확인함", "쓴다", "어디에서 본 자료인지 함께 적는다"], ["", "", "", ""], ["", "", "", ""]]} /></Q>
      <Q n={3} title="나가기 전 한 줄"><p>친구가 “AI한테 진짜냐고 물어봤어. 진짜래.”라고 합니다. 나의 답</p><Lines n={1} h={10} /></Q>
      <Q n={4} title="다음 시간의 나에게"><Lines n={1} h={10} /></Q>
    </Sheet>
  );
}
