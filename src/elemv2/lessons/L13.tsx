import { Col, Cover, Exit, Flap, Memo, Page, Paper, Pic, Row, Step, T, Timer, useFlap } from "../../highv2/kit";
import type { ReactNode } from "react";
import { useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Rounds, useRound } from "../../highv2/widgets/rounds";
import { FlipBoard } from "../widgets/flip";
import { DECISION } from "../widgets/projects";
import { Tag, TagBoard } from "../widgets/tags";
import { TopicPick } from "../widgets/topic-pick";

function Told() {
  const R = [["AI를 어디에 사용했나", "물어볼 말, 글감 차례, 자료"], ["AI가 한 일", "말을 다듬고, 차례와 자료를 알려 줬다"], ["내가 한 일", "80명에게 묻고 기사를 쓴다"]];
  return <Row gap={40} align="center" style={{ flex: 1 }}><Pic src="robot-name" alt="기사의 이름 칸 앞에서 연필을 멈춘 하늘. 옆에 덮인 컴퓨터가 있다" w={740} /><Col gap={22}><T size={50} b>하늘이가 밝히는 글을 쓴다.</T>{R.map(([a, b], i) => <div key={a} style={{ display: "grid", gridTemplateColumns: "330px 1fr", minHeight: 160, border: "3px solid #1d2b24", borderRadius: 8, overflow: "hidden", background: "#fff" }}><b style={{ background: "#d4e3da", display: "grid", placeItems: "center", textAlign: "center", padding: "0 20px", fontSize: i ? 50 : 46, lineHeight: 1.3 }}>{a}</b>{i < 2 ? <span style={{ display: "flex", alignItems: "center", padding: "0 26px", fontSize: 50, fontWeight: 500, lineHeight: 1.35, wordBreak: "keep-all" }}>{b}</span> : <Flap id="me" label="무엇일까?" size={50} minH={154}><b>80명에게 묻고<br />기사를 쓴다</b></Flap>}</div>)}</Col></Row>;
}
const OPT = [{ n: 1, label: "바꾼다" }, { n: 2, label: "그대로 쓴다" }], RN = ["까닭 없이", "작아서", "할머니"];
function Bag() {
  const [, setR] = useRound("bag"); const [a] = useFlap("a"); const [b] = useFlap("b");
  return <Row gap={40} style={{ flex: 1 }}><Col gap={22} flex="0 0 780px" style={{ justifyContent: "center" }}><Pic src="small-bag" alt="작은 실내화 주머니에 큰 신발을 밀어 넣으며 땀을 흘리는 도윤" w={600} style={{ alignSelf: "center" }} />
    <Flap id="a" label="까닭 1" size={50} minH={130} onOpen={() => setR(1)}><b>“너무 작아서 안 들어가.”</b></Flap><Flap id="b" label="까닭 2" locked={!a} size={50} minH={130} onOpen={() => setR(2)}><b>“할머니가 만들어 주셨어.”</b></Flap></Col>
    <Col style={{ justifyContent: "center" }}><Rounds id="bag" bare options={OPT} rounds={RN} show={b ? [0, 1, 2] : a ? [0, 1] : [0]} size={54} barH={360} /></Col></Row>;
}
function Decide() {
  const s = useStep();
  return <Col gap={60} style={{ justifyContent: "center" }}><p style={{ fontSize: 104, fontWeight: 700 }}><span style={{ position: "relative", color: s ? "#5b6e64" : undefined }}>“초등학생은”{s > 0 && <i aria-hidden style={{ position: "absolute", left: -8, right: -8, top: "50%", height: 14, background: "#c93a22" }} />}</span></p><Step n={1}><div style={{ borderLeft: "20px solid var(--unit)", paddingLeft: 44 }}><T size={50}>하늘이는 여기까지만 쓰기로 했다.</T><p style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.35 }}>“5학년 80명에게 물었다.”</p></div></Step></Col>;
}
const SKY = ["“5학년 80명”까지만 쓴다", "80명에게만 물었다", "“초등학생은”이라고 쓰기", "다른 학년에게 물어보면"];
const Row4 = ({ i, children }: { i: number; children: ReactNode }) => <div style={{ display: "grid", gridTemplateColumns: "480px 1fr", minHeight: 150, background: "#fff", border: "3px solid #bccdc3", borderLeft: `18px solid ${i < 2 ? "#1f66a8" : "#a34a12"}`, borderRadius: 8 }}><b style={{ display: "flex", alignItems: "center", gap: 20, padding: "0 28px", fontSize: 54 }}><span className="hv-num">{i + 1}</span>{DECISION[i]}</b><div style={{ display: "flex", alignItems: "center", gap: 24, padding: "0 24px", fontSize: 54, fontWeight: 500 }}>{children}</div></div>;
const Four = () => <Col gap={20} style={{ justifyContent: "center" }}>{SKY.map((t, i) => <Row4 key={t} i={i}><Step n={i + 1} style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>{t}{i === 1 && <Tag i={0} size={40} />}</Step></Row4>)}</Col>;

const lesson: Lesson = {
  n: 13,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={13} unit="남기기" title={<>이유에<br />이름표 붙이기</>} ask="무엇이 바뀌면 생각도 바뀔까?" img="small-bag" alt="작은 실내화 주머니에 큰 신발을 밀어 넣으며 땀을 흘리는 도윤" />,
      say: ["(여는 글을 읽고 [다음]을 누른다.) 오늘은 내가 정한 것에 까닭을 붙이고, 까닭마다 이름표를 달아요. 그림 속 실내화 주머니 이야기는 조금 뒤에 나와요."], tip: ["여는 글을 읽고 3초쯤 기다린다. 뜻은 길게 풀지 않는다."] },
    { id: "review", name: "지난 시간 되살리기", min: 3, view: <Page title="이름 칸 앞에서 멈췄다" sample><Told /></Page>,
      say: ["지난주에 세 자리로 걸어가 봤지요? 도움을 받았으면 밝히면 되는 자리가 있었어요.", "하늘이가 이름을 쓰다가 연필을 멈췄어요. 선생님과 함께 AI에게 물어볼 말을 다듬고, 글감의 차례와 자료도 물어봤거든요. 밝히는 글 세 칸 가운데 마지막 칸은 무엇일까요?", "짝과 말해 보고 열어 봐요. (덮개를 연다.) 이렇게 밝히면 하늘이도 이름을 쓸 수 있어요."],
      expect: [{ q: "“AI 이름도 써야 해요?”", a: "“AI가 한 일을 적으면 돼요. 읽는 사람이 알 수 있으면 돼요.”" }], tip: ["답: 80명에게 묻고 기사를 쓴다. 둘 중 하나만 말해도 맞다.", "밝히는 글 세 칸은 12차시와 같다: AI를 어디에 사용했나, AI가 한 일, 내가 한 일."] },
    { id: "bag", name: "작은 실내화 주머니", min: 4, view: <Page title="주머니를 바꿀까?" sample><Bag /></Page>,
      say: ["도윤이의 실내화 주머니예요. 신발이 삐져나왔네요. 바꾼다고 생각하면 일어서고, 그대로 쓰면 앉아 있어요. 하나, 둘, 셋! (수를 적는다.)", "도윤이의 말을 들어 볼까요? (까닭 1을 연다.) 다시 해 봐요. 하나, 둘, 셋!", "그런데 이런 까닭도 있대요. (까닭 2를 연다.) 이번에는요? 생각이 바뀐 친구, 왜 바뀌었어요?"],
      expect: [{ q: "“큰 거 사고 할머니 것도 간직해요.”", a: "“새 길을 찾았네요! 무엇을 아끼고 싶어서 그렇게 정했어요?”" }],
      tip: ["정답은 없다. 까닭이 바뀌면 정한 것도 바뀔 수 있다는 것만 본다.", "까닭 1을 열어야 까닭 2가 열린다. 덮개를 열면 수를 적는 자리가 다음 차례로 바뀐다. 바뀌지 않은 아이에게도 까닭을 묻는다."] },
    { id: "decide", name: "하늘이가 정했다", min: 2, steps: 1, view: <Page title="하늘이는 무엇을 정했나" sample><Decide /></Page>,
      say: ["하늘이는 처음에 ‘초등학생은’이라고 쓰려고 했어요. AI가 반대했지요. 기억나나요?", "([다음]을 누른다.) 하늘이는 80명까지만 쓰기로 했어요. AI가 시켜서가 아니에요. 하늘이가 까닭을 보고 정했어요. 까닭은 다섯 가지나 돼요.", "(이 장이 끝나면) 활동지를 나눠 줄게요. 이름을 써요."],
      expect: [{ q: "“그럼 AI가 이긴 거예요?”", a: "“이기고 지는 게 아니에요. 까닭을 듣고 하늘이가 골랐어요.”" }], tip: ["11차시 연극 4를 떠올리게 한다. 까닭은 아직 묻지 않는다."] },
    { id: "tags", name: "이름표 붙이기", min: 6, view: <Page title="이유마다 이름표를 달자" sample><TagBoard /></Page>,
      say: ["하늘이의 이유 다섯 개예요. 아래에 이름표가 다섯 개 있어요. 이름표를 함께 읽어요. 정해진 것은 내가 못 바꾸는 것이에요.", "가를 읽을게요. 몇 번 이름표일까요? 손가락 하나부터 다섯까지, 가슴 앞에 조용히 들어요. 하나, 둘, 셋!", "가장 많이 나온 번호를 든 친구가 나와서 붙여 줘요. (다섯 개를 차례로 한다.)", "(나를 할 때) 6학년에게 물어봤나요? 그래서 아직 짐작이에요.", "활동지 1번에 번호를 옮겨 써요."],
      expect: [{ q: "“마는 진짜 있었던 일이니까 1번이에요.”", a: "“그렇게 볼 수도 있네요. 하늘이가 겪어 봐서 안 것이면 ‘해 본 것’이 더 잘 어울려요.”" }],
      tip: ["답: 가 2번 정해진 것, 나 5번 아직 짐작, 다 1번 확인한 것, 라 3번 내가 중요하게 여기는 것, 마 4번 해 본 것.", "이유를 누르고 이름표를 누른다. 끌어다 놓아도 된다. 같은 이름표를 다시 누르면 떨어진다. [해설 보기]를 켠 뒤 이유를 누르면 까닭이 나온다.", "마에 1번을 붙여도 까닭이 있으면 받아 준다.", "‘신문 칸은 네 줄이다’는 칸이 좁아 길게 풀어 쓸 수 없다는 뜻이다."] },
    { id: "flip", name: "카드 뒤집기", min: 5, view: <Page title="이유가 흔들리면?" sample><FlipBoard /></Page>,
      say: ["다섯 이유가 하늘이의 생각을 받치고 있어요. 카드를 뒤집으면 일이 바뀌어요. 한 명이 나와서 카드 1을 뒤집어 줘요.", "6학년 80명에게도 물어봤대요! 어떤 이유가 흔들릴까요? 부르면 눌러 줄게요.", "그대로 둘 사람은 제자리에 단단히 서고, 바꿀 사람은 한 걸음 옆으로 가요. (수를 적고 해설을 연다.)", "카드 2도 해 봐요. 칸이 두 줄이 됐어요. 80명에게만 물은 것도 바뀌었나요?", "활동지 2번에 카드에 나온 일을 짧게 쓰고, 흔들린 이유의 글자를 써요. 두 개일 수도 있어요."],
      expect: [{ q: "“6학년도 했으니까 이제 ‘초등학생은’이라고 써요.”", a: "“다른 학교에도 물어봤나요? 어디까지 물었는지만큼만 써 봐요.”" }],
      tip: ["카드 1 답: 나와 다가 흔들린다. “5학년과 6학년 160명”까지로 바꿀 만하다.", "카드 2 답: 가가 흔들린다. 누구까지 쓸지는 그대로 둔다. 짧게 쓰면 된다.", "이유를 누르면 카드가 기울어진다. [해설 보기]를 본 뒤 [카드로 돌아가기]를 눌러 카드 2로 간다.", "다르게 말해도 어떤 이유가 흔들렸는지 대면 받아 준다."] },
    { id: "four", name: "네 줄로 남기기", min: 3, steps: 4, view: <Page title="정한 것을 네 줄로" sample><Four /></Page>,
      say: ["하늘이가 정한 것을 네 줄로 남겼어요. ([다음]을 누르며 함께 읽는다.)", "셋째 줄은 고르지 않은 것이에요. 버린 생각도 적어 두면 나중에 다시 꺼낼 수 있어요.", "넷째 줄은 다시 볼 때예요. 무엇이 바뀌면 다시 생각할까요?"],
      expect: [{ q: "“까닭은 하나만 써요?”", a: "“가장 튼튼한 까닭 하나면 돼요. 이름표도 달아 줘요.”" }], tip: ["네 줄 이름은 15차시에 모둠 프로젝트에서 그대로 쓴다. 두 번 읽어 귀에 익힌다."] },
    { id: "write", name: "활동지 쓰기", min: 6, view: <Page title="내가 정한 것도 네 줄로"><Row gap={44} align="center" style={{ flex: 1 }}><Col gap={26}><T size={52} b>요즘 내가 정한 것 하나를 고른다.</T><Paper tone="yellow"><T size={50}>쉬는 시간에 할 놀이<br />오늘 읽을 책<br />연필을 깎는 때</T></Paper><T size={48}>까닭에는 이름표도 고른다.</T></Col><Timer id="w" sec={300} cues={[{ left: 60, text: "‘다시 볼 때’ 쓰기" }]} /></Row></Page>,
      say: ["활동지 3번이에요. 내가 정한 것 하나를 골라요. 작은 것이 좋아요. 생각이 안 나면 화면에서 하나 골라요.", "한 줄에 한 마디면 돼요. 까닭에는 맞는 이름표에 동그라미를 쳐요. 5분이에요. ([시작]을 누른다.)"],
      expect: [{ q: "“까닭이 ‘그냥’이에요.”", a: "“안 고른 것은 무엇이었어요? 그것보다 어디가 더 좋았어요?”" }],
      tip: ["예: 정한 것 공기놀이 / 까닭 비가 와서 밖에 못 나간다(정해진 것) / 고르지 않은 것 축구 / 다시 볼 때 비가 그치면.", "봐줄 기준: ‘다시 볼 때’에 무엇이 바뀌는지가 있다. ‘나중에’만 썼으면 “무슨 일이 생기면?”이라고 묻는다."] },
    { id: "hear", name: "짝과 바꿔 보기", min: 2, view: <Page title="짝의 ‘다시 볼 때’를 읽어요"><Row gap={44} style={{ flex: 1 }}><Col gap={30} style={{ justifyContent: "center" }}>{[["무엇이 바뀌는지 써 있다", "○"], ["‘나중에’만 있다", "“무슨 일이 생기면?”"]].map(([a, b]) => <div key={a} style={{ display: "flex", alignItems: "center", gap: 26, background: "#fff", border: "4px solid #1d2b24", borderRadius: 10, padding: "24px 34px", fontSize: 50 }}><span style={{ flex: 1 }}>{a}</span><b style={{ background: "#ffe27a", borderRadius: 8, padding: "8px 24px", whiteSpace: "nowrap" }}>{b}</b></div>)}<Memo id="a" label="한 친구의 다시 볼 때" h={250} size={54} /></Col><div style={{ flex: "none", width: 580, alignSelf: "center" }}><Timer id="pair" sec={60} size={200} label="짝이 읽어요" /></div></Row></Page>,
      say: ["짝과 바꿔서 ‘다시 볼 때’만 읽어요. 무엇이 바뀌는지 써 있으면 그 줄 끝 ‘짝’ 자리에 ○표 해요. ‘나중에’만 있으면 ‘무슨 일이 생기면?’ 하고 물어봐 줘요. 질문을 받은 친구는 종이를 돌려받아 바로 고쳐 써요. 1분이에요. ([시작]을 누른다.)", "(시간이 남을 때만) 한 명만 네 줄을 읽어 줄래요? 듣는 친구는 까닭에 어울리는 이름표를 손가락으로 들어요."],
      expect: [{ q: "읽을 사람이 없다", a: "“그러면 짝에게만 읽어 줘요. 제가 하나를 대신 읽어도 될까요?”" }], tip: ["보여 주고 싶지 않은 아이는 바꾸지 않고 스스로 ○표 한다. 셋이 앉으면 돌려 본다.", "읽고 싶은 아이만 읽는다. ‘다시 볼 때’를 칸에 받아 적는다. 이름은 적지 않는다."] },
    { id: "topic", name: "모둠 주제 고르기", min: 5, view: <Page title="다음 주부터 무엇을 만들까?"><TopicPick /></Page>,
      say: ["다음 시간부터 세 시간 동안 모둠이 함께 하나를 만들어요. 네 가지를 읽어 줄게요.", "모둠끼리 머리를 맞대고 2분 동안 정해요. 정할 때 까닭도 하나 말해요. 같은 주제를 골라도 괜찮아요.", "정한 모둠은 모두 손을 들고 글자를 외쳐요. (칸을 누른다.) 활동지 4번에도 적어요."],
      expect: [{ q: "“우리 모둠은 둘로 갈렸어요.”", a: "“까닭을 하나씩 말해 봐요. 그래도 반반이면 가위바위보로 정해요. 고르지 않은 주제는 다음에 할 것으로 남겨 둬요.”" }],
      tip: ["모둠 수를 먼저 맞춘다. 고른 주제는 저장되어 14차시부터 나온다.", "주제: 가 물통 자리 알림 글, 나 비 오는 날 놀이 계획, 다 1학년에게 도서관 안내 글, 라 화분 당번 계획."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 2, view: <Exit q={<>우리 모둠이 그 주제를 고른 까닭은?<br />그 까닭에 이름표를 하나 붙인다.</>} after="까닭이 바뀌면 다시 생각한다." next="친구가 AI가 된다. 우리 모둠은 무엇을 받을까?" />,
      say: ["활동지 4번에 까닭을 한 줄 쓰고 이름표 번호를 적어요.", "두 명만 들어 볼까요? ([다음]을 눌러 함께 읽는다. 한 번 더 누른다.)", "활동지는 걷을게요. 다음 시간에는 오늘 고른 주제로 모둠이 함께 만들어요."],
      expect: [{ q: "예시 답", a: "“우리 반 물통이 자꾸 떨어지는 걸 봤다. 1번, 확인한 것.”" }], tip: ["어느 이름표든 까닭과 어울리면 된다. ‘재미있을 것 같아서’는 5번 아직 짐작이 어울린다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필, 도구 한 장 여분. 활동지는 4장 끝에 나눠 준다. 수업 전에 모둠을 정해 둔다. 네 명씩 앉히고, 남으면 세 명이나 다섯 명으로 한다. 14~16차시도 같은 모둠이다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 9장을 짝에게 읽어 주기로 바꾸고 1분에 끝낸다. 주제 고르기는 꼭 한다.", "남으면 도윤이의 주머니 이야기를 네 줄로 함께 말해 본다."] },
    { title: "앉아서 하는 방법", items: ["일어서기는 손들기로, 한 걸음 옆으로 가기는 손을 옆으로 뻗기로 바꾼다."] },
    { title: "자주 나오는 오해", items: ["“생각을 바꾸면 지는 것이다.” 까닭이 바뀌어서 다시 생각하는 것이다.", "“마음은 이유가 아니다.” ‘내가 중요하게 여기는 것’도 이유다. 다만 확인한 것과 이름표가 다르다."] },
    { title: "활동지 예시 답", items: ["1번: 가 2, 나 5, 다 1, 라 3, 마 4.", "2번: 카드 1은 나와 다, 카드 2는 가.", "3번: 공기놀이 / 비가 와서 밖에 못 나간다(정해진 것) / 축구 / 비가 그치면.", "4번: 모둠이 고른 글자와 까닭 한 줄, 이름표 번호."] },
    { title: "조심할 점", items: ["아이가 가진 물건이나 할머니가 안 계신 집 이야기가 나오지 않게 도윤이의 이야기로만 한다.", "활동지 3번에는 말하기 싫은 일을 쓰지 않아도 된다. 작은 일을 고르게 한다."] },
    { title: "사실 확인", items: ["하늘이와 도윤이의 이야기는 수업용으로 만든 것이다. 바깥 사실은 쓰지 않았다. 확인일 2026-12-23."] },
  ],
};
export default lesson;
