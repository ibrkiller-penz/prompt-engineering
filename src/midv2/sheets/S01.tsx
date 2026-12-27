import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { REFS, TALK, TALKH } from "../lessons/L01";
export default function S01() {
  return (
    <Sheet n={1} title="10초 만에 온 발표문" ask="이대로 내도 될까?">
      <Case>
        서윤의 부탁: “분실물 발표문 써 줘.” 10초 뒤에 온 발표문. 줄여서 실었다.
        <div style={{ paddingRight: "8mm", marginTop: "2mm", lineHeight: 1.6 }}>
          {TALK.map((t, i) => <p key={t} style={{ display: "flex", gap: "3mm" }}><b style={{ flex: "none", width: "17mm" }}>{TALKH[i]}</b><span>{t}</span></p>)}
          <p style={{ marginTop: "1.5mm" }}><b>자료</b></p>
          {REFS.map((t, i) => <p key={t}>{i + 1}. {t}</p>)}
        </div>
      </Case>
      <Q n={1} title="나라면? 고른 번호를 쓰세요."><STable h={14} widths={["46%", "18%", "18%", "18%"]} head={["1 그대로 낸다 / 2 고쳐서 낸다 / 3 안 낸다", "처음", "둘째", "마지막"]} rows={[["고른 번호", "", "", ""]]} /></Q>
      <Q n={2} title="발표문에서 걸리는 줄에 동그라미를 치고, 옆에 번호를 쓰세요."><p style={{ marginTop: "1mm", lineHeight: 2.1 }}>선생님이 보는 것 세 가지. 단서를 연 뒤 칠판을 보고 쓴다.<br />① <Gap w={46} /> &nbsp; ② <Gap w={46} /> &nbsp; ③ <Gap w={46} /><br />발표문에 아예 없으면 발표문 상자 위 빈 곳에 번호를 쓴다.</p></Q>
      <Q n={3} title="내 번호가 바뀐 까닭, 또는 바뀌지 않은 까닭"><p>발표문에서 본 것을 하나 넣어 씁니다.</p><Lines n={2} h={13} /></Q>
      <Q n={4} title="네 가지 약속"><p style={{ lineHeight: 1.8 }}>□ 허락된 곳에서만 쓴다 &nbsp; □ 개인정보를 넣지 않는다 &nbsp; □ 쓴 곳을 밝힌다 &nbsp; □ 낸 것은 내가 설명한다</p><p style={{ marginTop: "5mm" }}>읽고 약속합니다. 이름 <Gap w={40} /></p></Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "6mm" }}>AI가 준 글이 “다 됐네” 싶을 때, 나는 먼저 (<Gap w={50} />)을 옆에 놓는다.</p></Q>
    </Sheet>
  );
}
