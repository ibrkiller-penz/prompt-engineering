import { Case, Gap, Lines, Q, STable, Sheet } from "../../highv2/sheet";
import { Big } from "../widgets/BigSheet";
import { CRIT, REFS, TALK, TALKH } from "../lessons/L01";
export default function S01() {
  return (
    <Sheet n={1} title="3초 만에 온 기사" ask="이대로 내도 될까?"><Big>
      <Case>
        하늘이의 부탁: “도서관 기사 써 줘.” 3초 뒤에 온 기사
        <div style={{ marginTop: "2mm", lineHeight: 1.75 }}>
          {TALK.map((t, i) => <p key={t} style={{ display: "flex", gap: "3mm" }}><b style={{ flex: "none", width: "19mm" }}>{TALKH[i]}</b><span>{t}</span></p>)}
          {REFS.map((t, i) => <p key={t} style={{ display: "flex", gap: "3mm" }}><b style={{ flex: "none", width: "19mm" }}>자료 {i + 1}</b><span>{t}</span></p>)}
        </div>
      </Case>
      <Q n={1} title="내가 하늘이라면? 번호를 쓰세요."><STable h={15} widths={["46%", "18%", "18%", "18%"]} head={["1 그대로 낸다 / 2 고쳐서 낸다 / 3 안 낸다", "처음", "둘째", "마지막"]} rows={[["내가 고른 번호", "", "", ""]]} /></Q>
      <Q n={2} title="위의 기사에서 이상한 줄에 동그라미를 치고, 옆에 번호를 쓰세요."><p style={{ lineHeight: 1.9 }}>{CRIT.map((c, i) => <span key={c}>{"①②③"[i]} {c} &nbsp; </span>)}</p></Q>
      <Q n={3} title="마지막에 왜 그 번호를 골랐나요? 기사에서 본 것을 넣어 한 문장으로 쓰세요."><Lines n={2} h={13} /></Q>
      <Q n={4} title="네 가지 약속. 읽고 네모에 표시하세요."><div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", lineHeight: 2 }}><span>□ 선생님과 함께 쓴다</span><span>□ 이름, 주소, 사진은 넣지 않는다</span><span>□ 도움받은 곳을 말한다</span><span>□ 내가 설명할 수 있는 것만 낸다</span></div><p style={{ marginTop: "5mm" }}>약속합니다. 이름 <Gap w={40} /></p></Q>
      <Q n={5} title="나가기 전 한 줄"><p style={{ marginTop: "6mm" }}>“다 됐다!” 하는 마음이 들 때, 나는 먼저 (<Gap w={60} />).</p></Q>
    </Big></Sheet>
  );
}
