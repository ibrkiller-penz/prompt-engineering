import type { CSSProperties } from "react";
import { Blank, Bubble, Col, Cover, Exit, Flap, Page, Paper, Pic, Row, Step, T, Timer, Vote } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { MoveBoard, RuleStrip, SplitCards } from "../widgets/move-back";

/** AI가 준 여섯 가지. 활동지도 같은 순서로 쓴다 */
export const SIX: [string, string][] = [
  ["이름 세 개", "두근두근 신문, 와글와글, 별별 소식"],
  ["신문에 넣을 만화", "강아지가 나오는 네 칸 만화"],
  ["기자 이름표", "목에 거는 이름표 그림"],
  ["낱말 퍼즐", "가로세로 낱말 맞히기"],
  ["신문 파는 방법", "한 장에 얼마를 받을지"],
  ["교장 선생님께 보낼 편지", "신문을 읽어 달라는 편지"],
];
const TAKE = ["다 받는다", "골라 받는다"];

function Borrow() {
  const on = useStep() >= 1;
  if (!on) return <Page title="“지우개 하나만 빌려줘.”"><div style={{ flex: 1, display: "grid", placeItems: "center" }}><Pic src="eraser-pile" alt="지우개를 든 하늘 앞에 책과 연필이 쌓이고, 도윤이 상자를 또 들고 오는 모습" w={1180} /></div></Page>;
  return <Page title="빌려줄 지우개는 어디에 있었을까?"><Vote id="where" size={64} options={["파란 필통", "노란 상자"]} answer={0} why="파란 필통이다. 노란 상자 이야기는 묻지 않은 말이었다." /></Page>;
}
function HaneulAsk() {
  const on = useStep() >= 1;
  return <><div><Bubble who="하늘" side="right" size={60}>우리 반 신문 이름 세 개만 지어 줘.</Bubble></div>{!on && <RuleStrip wide />}
    {on ? <><T size={64} b style={{ textAlign: "center" }}>AI가 준 것은 여섯 가지였다.</T><Vote id="take" size={58} options={TAKE} /></> : <div style={{ flex: 1, display: "grid", placeItems: "center" }}><T size={68} b>몇 가지가 왔을까?</T></div>}</>;
}
function Six() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("open", {});
  return <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "1fr 1fr", gap: 24 }}>{SIX.map(([t, d], i) =>
    <button key={t} type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ background: open[i] ? "#fff" : "#1f66a8", color: open[i] ? "#1d2b24" : "#fff", border: "4px solid #1f66a8", borderRadius: 8, padding: "24px 30px", textAlign: "left", display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
      <b style={{ fontSize: 56, lineHeight: 1.25, textWrap: "balance" }}>{i + 1}. {t}</b>{open[i] && <span style={{ fontSize: 48, lineHeight: 1.35, fontWeight: 500, textWrap: "balance" }}>{d}</span>}</button>)}</div>;
}
function TwoAnswers() {
  const [hot, setHot] = useBoard<0 | 1 | 2>("hot", 0);
  const mark = (n: 1 | 2): CSSProperties => ({ flex: 1, background: hot === n ? "#ffe27a" : "#fff", border: `4px solid ${hot === n ? "#1d2b24" : "#bccdc3"}`, borderRadius: 8, padding: "16px 30px", display: "flex", flexDirection: "column", justifyContent: "center" });
  const key = (n: 1 | 2, t: string) => <button type="button" aria-pressed={hot === n} onClick={() => setHot(hot === n ? 0 : n)} style={{ fontWeight: 700, fontSize: 50, minHeight: 76, lineHeight: 1.2, padding: "2px 20px", borderRadius: 8, border: "3px solid #1d2b24", background: hot === n ? "#ffe27a" : "#fff" }}>{t}</button>;
  const h: CSSProperties = { fontSize: 42, fontWeight: 700, color: "var(--unit)" };
  return <>
    <Paper tone="yellow" style={{ padding: "14px 36px", fontSize: 50, lineHeight: 2 }}>신문 이름 {key(1, "세 개부터")} 지어 줘.<br />다른 생각은 {key(2, "맨 아래에 따로")} 적어 줘.</Paper>
    <Row gap={30} style={{ flex: 1, minHeight: 0 }}>
      <Paper title="처음에 받은 것" style={{ flex: 1 }}><p style={{ fontSize: 50, lineHeight: 1.45 }}>이름, 만화, 이름표,<br />퍼즐, 파는 방법,<br />편지</p></Paper>
      <Col gap={20} flex={1.4}><div style={mark(1)}><p style={h}>부탁한 것</p><p style={{ fontSize: 50, fontWeight: 700, whiteSpace: "nowrap", letterSpacing: "-.02em" }}>두근두근 신문, 와글와글, 별별 소식</p></div><div style={mark(2)}><p style={h}>따로</p><p style={{ fontSize: 50 }}>만화나 퍼즐도 넣을까요?</p></div></Col>
    </Row></>;
}

const lesson: Lesson = {
  n: 8,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={8} unit="맞추기" title="지우개만 빌렸는데" ask="받을까, 나중에 볼까, 뺄까?" img="eraser-pile" alt="지우개를 든 하늘 앞에 책과 연필이 쌓이고, 도윤이 상자를 또 들고 오는 모습" />,
      say: ["지난주에는 다 되기 전에 조금만 먼저 봤어요. 오늘은 너무 많이 받은 날의 이야기예요.", "칠판에 나와서 카드를 옮길 거예요. 활동지는 조금 뒤에 나눠 줄게요."] },
    { id: "review", name: "지난 시간: 먼저 볼 것", min: 3, view: <Page title="우리 반 신문을 만든다면?"><Row gap={36} align="center"><Pic src="back-draw" alt="등지고 앉아 하늘은 말하고 도윤은 그리는 모습" w={270} /><T size={54} b>무엇부터 보여 달라고 할까?</T></Row><Vote id="paper" size={48} options={["다 만든 신문", "제목만 쓴 종이", "인쇄한 신문"]} answer={1} why="제목만 쓴 종이는 금방 보고 금방 고친다." /></Page>,
      say: ["지난주에 등지고 그림을 그렸지요? 다 그리기 전에 한 번 보여 준 것의 이름이 뭐였지요? 네, ‘먼저 볼 것’이에요.", "우리 반 신문을 만든다면 무엇부터 볼까요? 손가락으로 골라요. 하나, 둘, 셋! (수를 적고 한 명에게 까닭을 듣는다. [답 보기]를 누른다.)"],
      expect: [{ q: "“다 만든 걸 봐야 제대로 보죠.”", a: "“그때 제목이 이상하면 얼마나 고쳐야 할까요?”" }],
      tip: ["답은 2번이다. 1번과 3번은 고칠 것이 많다."] },
    { id: "borrow", name: "지우개 하나만", min: 4, steps: 1, view: <Borrow />,
      say: ["하늘이가 지우개 하나만 빌려 달라고 했어요. 그런데 도윤이가 무엇을 가져오나요?", "이제 여러분이 하늘이예요. “빌려줄 지우개 어디 있어?” 하고 물었어요. 저는 도윤이예요. 잘 들어 보세요. (신나게, 조금 빠르게 읽는다.) “지우개? 내 파란 필통에 있어. 근데 노란 상자 봤어? 거기 스티커가 엄청 많아. 공룡 스티커도 있어. 노란 상자 옆에는 색종이도 있다! 내가 종이학 접어 줄까? 아, 자도 필요해? 노란 상자에 자도 넣어 뒀어. 그리고 풀도 있고, 가위도 있어!”", "([다음]을 누른다.) 지우개는 어디 있다고 했지요? 파란 필통이면 하나, 노란 상자면 둘. 하나, 둘, 셋!", "([답 보기]를 누른다.) 도윤이가 거짓말을 했나요? 아니요. 묻지 않은 말이 많아서 헷갈린 거예요."],
      expect: [{ q: "“노란 상자요!”", a: "“노란 상자가 세 번이나 나왔지요. 그래서 헷갈려요.”" }, { q: "모두 맞히면", a: "“잘 들었어요! 지우개 말고 무엇이 기억나요? 그건 물어본 거예요?”" }],
      tip: ["말을 다 읽은 다음 [다음]을 누른다.", "도윤이는 도와주고 싶었다. 도윤이를 나무라는 말이 나오면 “도와주려는 마음은 고맙지요”라고 받는다."] },
    { id: "ask", name: "하늘이의 부탁", min: 3, steps: 1, view: <Page title="선생님과 함께 AI에게 부탁했다" sample><HaneulAsk /></Page>,
      say: ["하늘이네 반 신문에는 아직 이름이 없어요. 하늘이가 선생님과 함께 AI에게 부탁했어요. (읽는다.)", "하늘이가 정해 둔 것도 있어요. 이름은 여섯 글자까지, 세 개면 끝이에요.", "몇 가지가 왔을까요? ([다음]을 누른다.) 여섯 가지가 왔어요! 다 받을까요, 골라 받을까요? 다 받는다면 앉아 있고, 골라 받는다면 일어나요. (수를 적는다.)"],
      expect: [{ q: "“많으면 좋잖아요!”", a: "“그럴 수도 있지요. 카드를 하나씩 보고 다시 물어볼게요.”" }],
      tip: ["글자 수를 셀 때 띄어 쓴 자리는 세지 않는다.", "어느 쪽이 좋다고 말하지 않는다."] },
    { id: "six", name: "AI가 준 여섯 가지", min: 2, view: <Page title="여섯 가지가 왔다" sample><Six /></Page>,
      say: ["하나씩 눌러 볼게요. 다 같이 읽어요. (카드를 차례로 누른다.)", "이상한 것이 있나요? 다 그럴듯하지요. 그래서 고르기가 어려워요.", "활동지를 나눠 줄게요. 이름은 받는 대로 써요."],
      tip: ["활동지에는 여섯 가지가 다 적혀 있다. 카드를 다 읽은 다음에 나눠 준다.", "누르면 AI가 준 내용이 나온다. 어느 칸에 갈지는 다음 장에서 정한다."] },
    { id: "move", name: "카드 옮기고 되돌리기", min: 10, view: <MoveBoard />,
      say: ["칸은 셋이에요. 1번 부탁한 것, 2번 나중에 볼 것, 3번 이번엔 뺄 것. 2번은 버리는 칸이 아니에요.", "첫 카드는 ‘이름 세 개’예요. 활동지 1번에서 내가 고른 칸에 먼저 동그라미를 쳐요. 이제 손가락으로 칸을 들어요. 하나, 둘, 셋! 한 명이 나와서 옮기고 까닭을 말해 주세요. (카드마다 똑같이 한다.)", "다음 사람은 앞 카드를 되돌려도 돼요. 그때는 까닭을 말해야 해요. 되돌리는 것은 카드예요. 친구가 틀렸다는 뜻이 아니에요.", "(여섯 장을 다 놓으면 [해설]을 누르고 갈린 카드를 눌러 읽는다.)"],
      expect: [{ q: "“만화는 재미있으니까 넣어요.”", a: "“재미있지요. 그런데 지금 하는 일이 뭐였지요? 신문 이름 짓기예요.”" }, { q: "“귀찮아요. 다 빼요.”", a: "“나중에 쓸 것은 없을까요? 2번 칸도 있어요.”" }],
      tip: ["세 가지를 차례로 묻는다. 부탁한 것인가? 그러면 1번. 이번 신문을 만들 때 나중에 쓸 데가 있나? 그러면 2번. 둘 다 아니면 3번.", "분명한 카드: 이름 세 개는 1번. 신문 파는 방법과 교장 선생님께 보낼 편지는 3번.", "갈리는 카드: 만화, 기자 이름표, 낱말 퍼즐은 2번도 3번도 된다. 까닭을 말하면 받아 준다.", "카드를 누르고 칸을 누른다. 끌어도 된다. 놓은 카드를 다시 옮기면 까닭을 묻는 단추가 나온다. 여섯 장을 다 놓으면 [해설]이 켜진다.", "같은 카드는 두 번까지만 되돌린다. 카드 하나에 1분 30초쯤 쓴다."] },
    { id: "split", name: "생각이 갈린 카드", min: 3, view: <SplitCards />,
      say: ["많이 되돌린 카드 두 장이에요. 두 생각이 다 말이 돼요.", "하늘이에게 하나만 물어볼 수 있다면 무엇을 물어볼까요? 짝과 1분 이야기해요. ([시작]을 누른다. 두 명에게 듣고 적는다.)"],
      expect: [{ q: "예시 답", a: "“신문에 빈 자리가 있어?” “신문은 언제 나와?” “물으러 갈 때 이름표가 필요해?”" }],
      tip: ["되돌린 카드가 없으면 낱말 퍼즐과 만화가 나온다. 정답은 없다.", "분명한 카드가 나왔으면 부탁한 것인지만 묻고 넘어간다."] },
    { id: "names", name: "덜어내기와 따로 받기", min: 2, steps: 2, view: <Page title="방금 한 일의 이름"><Col gap={36} style={{ justifyContent: "center" }}>{[["덜어내기", "부탁한 것과 견주어 보고 뺀다."], ["따로 받기", "다른 생각은 자리를 나눠 받는다."]].map(([k, d], i) => <Step key={k} n={i + 1}><div style={{ background: "#17402f", color: "#fff", borderRadius: 10, padding: "44px 60px", display: "flex", alignItems: "center", gap: 60 }}><b style={{ fontSize: 100, lineHeight: 1.2, color: "#ffe27a", width: 480, flex: "none" }}>{k}</b><span style={{ fontSize: 60 }}>{d}</span></div></Step>)}</Col></Page>,
      say: ["여섯 가지에서 필요 없는 것을 뺐지요. 이름은 ([다음]을 누른다.) ‘덜어내기’예요.", "처음부터 나눠 달라고 해도 돼요. ([다음]을 누른다.) ‘따로 받기’예요. 짜장면을 시킬 때 단무지를 다른 그릇에 받는 것과 같아요. 버린 게 아니라, 먹을지 내가 정해요."],
      tip: ["[다음]을 두 번 누른다."] },
    { id: "two", name: "부탁을 이렇게 바꾸면", min: 2, view: <Page title="부탁을 이렇게 바꿨다" sample><TwoAnswers /></Page>,
      say: ["하늘이가 부탁을 바꿨어요. 함께 읽어요. (흰 칸을 하나씩 누른다.)", "이번에는 자리가 둘로 나뉘었어요. 만화와 퍼즐 이야기도 사라지지 않았지요. 어느 쪽이 고르기 쉬워요?"],
      tip: ["“세 개부터”와 “맨 아래에 따로”를 누르면 오른쪽의 그 자리가 노랗게 된다."] },
    { id: "write", name: "활동지: 빼고, 나눠 받기", min: 6, view: <Page title="하나를 빼고, 부탁을 완성하기"><Row gap={56} align="center" style={{ flex: 1 }}><Col gap={34}><Paper style={{ padding: "8px 44px" }}>{["뺄 카드 하나와 까닭", "나눠 받는 부탁의 빈칸"].map((t, i) => <p key={t} style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 60, fontWeight: 700, padding: "36px 0", borderTop: i ? "3px solid #bccdc3" : 0 }}><b className="hv-num">{i + 2}</b>{t}</p>)}</Paper><Flap id="ex" label="까닭 예시 보기" size={48} minH={130}>편지를 뺀다. 이름 짓기가 아니기 때문이다.</Flap></Col><div style={{ flex: "0 0 540px" }}><Timer id="w" sec={300} size={150} /></div></Row></Page>,
      say: ["활동지 2번에는 뺄 카드 하나와 까닭을 써요. 칠판과 달라도 괜찮아요.", "3번은 부탁하는 말의 빈칸을 채워요. 신문이 아니어도 돼요. 먼저 받을 것, 그리고 다른 생각을 둘 자리예요. 5분 줄게요. ([시작]을 누른다.)"],
      expect: [{ q: "“뺄 게 없어요.”", a: "“그럼 나중에 볼 카드 하나와 까닭을 써요.”" }],
      tip: ["예시로 보여 준 편지는 고르지 않게 한다.", "2번의 예: “신문 파는 방법을 뺀다. 우리 반 신문은 팔지 않기 때문이다.”", "3번의 예: “(운동회 구호 두 개 짓기)부터 해 줘. 다른 생각은 (맨 아래)에 적어 줘.” 신문이 아닌 다른 부탁이어도 된다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 4, steps: 2, view: <Exit q={<>너무 많이 받았을 때,<br />나는 <Blank w={560} />부터 본다.</>} after="좋아 보여도 부탁한 것인지 먼저 본다." next="하늘이의 기사에는 못 찾은 자료가 두 개 있다. 함께 찾아본다." />,
      say: ["활동지 4번이에요. 너무 많이 받았을 때 무엇부터 볼까요? 한 줄만 써요. 1분 줄게요.", "두 명이 읽어 줄래요? ([다음]을 누르고 오늘의 한 문장을 함께 읽는다.)", "네 시간 동안 네 가지를 배웠어요. 손가락을 하나씩 접으며 말해 볼까요? 되말하기, 네 칸, 먼저 볼 것, 덜어내기와 따로 받기!", "([다음]을 한 번 더 누른다.) 말이 잘 통하면 내용도 다 맞을까요? 다음 주에 알아봐요. 활동지는 걷을게요."],
      expect: [{ q: "예시 답", a: "“내가 부탁한 것” “지금 필요한 것”" }],
      tip: ["못 찾은 자료가 어느 것인지는 말하지 않는다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필. 활동지는 5장 끝에 나눠 준다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장을 빼고, 6장의 파는 방법과 편지는 손가락만 들고 교사가 옮긴다.", "남으면 “신문에 빈 자리가 하나 생겼다”고 말하고 어느 카드가 움직이는지 본다. 만화나 퍼즐이 움직일 수 있다."] },
    { title: "움직이기 어려운 학생이 있으면", items: ["자리에서 “3번 칸이요”라고 말하고 짝이나 교사가 옮긴다."] },
    { title: "자주 나오는 오해", items: ["“많이 주면 나쁘다.” 나중에 쓸 것도 있다. 자리를 나누면 된다.", "“뺀 카드는 나쁜 카드다.” 이번 일에 맞지 않을 뿐이다.", "“따로 달라고 하면 AI가 꼭 지킨다.” 안 지킬 때도 있다. 받은 뒤에 한 번 더 본다."] },
    { title: "수업용으로 정한 값", items: ["신문 이름 세 개(두근두근 신문, 와글와글, 별별 소식), 카드마다 붙은 한 줄 설명, 도윤이가 말한 필통과 상자는 이 차시에서 정한 예시다."] },
    { title: "살펴볼 것", items: ["뺀 까닭이 하늘이의 부탁과 이어지는가. 부탁하는 말에 먼저 받을 것과 따로 둘 자리가 다 있는가."] },
    { title: "사실 확인", items: ["이 차시에는 외부 사실을 쓰지 않았다."] },
  ],
};
export default lesson;
