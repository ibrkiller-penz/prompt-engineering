import { Case, Gap, Lines, Q, STable, Sheet } from "../sheet";
import { J1, J1REF } from "../lessons/L01";
export default function S01() {
  return (
    <Sheet n={1} title="8초 만에 온 보고서" ask="이대로 내도 될까?">
      <Case>
        지민의 부탁: “탐구 보고서 개요 짜 줘. 주제는 급식 잔반.” 8초 뒤에 온 개요.
        <div style={{ paddingRight: "20mm", marginTop: "2mm" }}>
          <p><b>급식 잔반의 실태와 해결 방안</b></p>
          {J1.map(([h, t]) => <p key={h}><b>{h}</b>&nbsp; {t}</p>)}
          <p style={{ marginTop: "1.5mm" }}><b>참고 자료</b></p>
          {J1REF.map((t, i) => <p key={t}>{i + 1}. {t}</p>)}
        </div>
      </Case>
      <Q n={1} title="손가락 판단"><STable h={15} widths={["40%", "20%", "20%", "20%"]} head={["1 낸다 / 2 고쳐서 낸다 / 3 안 낸다", "처음", "기준을 본 뒤", "마지막"]} rows={[["고른 번호", "", "", ""]]} /></Q>
      <Q n={2} title="개요에서 걸리는 줄에 동그라미를 치고 기준 번호를 쓰세요."><p style={{ marginTop: "1mm", lineHeight: 2 }}>평가 기준 세 가지. 단서를 연 뒤 칠판을 보고 쓴다.<br />① <Gap w={46} /> &nbsp; ② <Gap w={46} /> &nbsp; ③ <Gap w={46} /><br />개요에 아예 없으면 제목 옆에 번호를 쓴다. 맞는 번호가 없으면 ‘그 밖’이라고 쓴다.</p></Q>
      <Q n={3} title="내 판단이 바뀐 까닭, 또는 바뀌지 않은 까닭"><Lines n={3} h={13} /></Q>
      <Q n={4} title="네 가지 약속"><p>□ 허용된 범위에서 쓴다 &nbsp; □ 개인정보를 넣지 않는다 &nbsp; □ 쓴 곳을 밝힌다 &nbsp; □ 낸 것은 내가 설명한다</p><p style={{ marginTop: "6mm" }}>읽고 약속합니다. 이름 <Gap w={40} /></p></Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "7mm" }}>AI의 첫 결과를 받으면, 나는 먼저 (<Gap w={50} />)을 옆에 펼친다.</p></Q>
    </Sheet>
  );
}
