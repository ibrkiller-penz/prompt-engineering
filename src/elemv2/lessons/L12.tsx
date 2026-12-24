import { Btn, Col, Cover, Flap, Memo, Page, Pic, Row, Sort, Step, T, Talk, Timer, useSortPlaces } from "../../highv2/kit";
import { useBoard, useSaved, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { PLACES, PROMISE, Walk } from "../widgets/places";

/** 사용을 밝히는 글 세 칸. 활동지와 함께 쓴다 */
export const THREE = ["AI를 어디에 사용했나", "AI가 한 일", "내가 한 일"];
const CARDS = [
  { id: "a", text: "물어볼 말을 만들 때", bin: "1", why: "AI를 쓴 곳이다." },
  { id: "b", text: "말을 쉽게 다듬어 줬다", bin: "2", why: "AI가 한 일이다." },
  { id: "c", text: "80명에게 물어봤다", bin: "3", why: "하늘이가 직접 물어봤다." },
  { id: "d", text: "기사를 쓴다", bin: "3", why: "약속대로 기사는 하늘이가 쓴다." },
];
function Review() {
  const [open, setOpen] = useBoard("open", false);
  return <Row gap={44} align="center" style={{ flex: 1 }}>
    <Pic src="yes-yes" alt="하늘이는 해를, 도윤이는 눈송이를 떠올리며 둘 다 고개를 끄덕이는 모습" w={760} />
    <Col gap={30}><Talk size={52} right={["하늘"]} lines={[{ who: "하늘", text: "나는 여름이 좋아." }, { who: "도윤", text: "여름이 좋다는 거지?" }, { who: "하늘", text: "맞아." }, { who: "도윤", text: "나는 겨울이 더 좋아." }]} />
      <Step n={4}><Btn big on={open} onClick={() => setOpen(!open)}>{open ? "답 가리기" : "못 알아들은 걸까, 생각이 다를까?"}</Btn>{open && <T size={54} b style={{ marginTop: 20 }}>생각이 다르다. 까닭을 묻는다.</T>}</Step></Col>
  </Row>;
}
/** 위에서 본 교실. 세 자리가 어디인지 */
function Room() {
  const C = ["#dcefe5", "#fff6d0", "#f8ddd7"];
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26, flex: 1, minHeight: 0 }}>{PLACES.map(([t, w], i) => <Step key={t} n={i + 3} style={{ display: "flex" }}><div style={{ flex: 1, background: C[i], border: "5px solid #1d2b24", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}><p style={{ fontSize: 60 }}>{w}</p><b style={{ fontSize: 74, lineHeight: 1.2, whiteSpace: "nowrap", letterSpacing: "-.02em" }}>{t}</b></div></Step>)}</div>;
}
function Ours() {
  const [rule] = useSaved("L12:rule", "");
  return <><T size={56} b>AI에게 도움받을 때, 우리 반은</T><Memo id="rule" saveKey="L12:rule" h={500} size={60} /><T size={52}>{rule.trim() ? "다 함께 읽는다." : "모르겠으면 선생님께 묻는다."}</T></>;
}
function Boxes() {
  const step = useStep();
  const [at] = useSortPlaces("rec");
  const done = CARDS.every((c) => at[c.id]);
  return <><Sort id="rec" shared size={46} binH={300} cards={CARDS} bins={THREE.map((b, i) => ({ id: String(i + 1), label: <span style={{ fontSize: 50, visibility: step > i ? "visible" : "hidden" }}>{b}</span> }))} />
    {done && <Flap id="more" label="빠진 것이 있다. 첫 시간과 7차시를 떠올리면?" size={46} minH={110}>기사를 통째로 써 달라고 했다. 쓰지는 않았다.<br />글감의 차례도 물어봤다.</Flap>}</>;
}
const HOW = "수를 적는 법: [처음]에서 자리마다 사람 수를 적는다. 생각이 갈리면 [다시 걷기]를 누른다. 1분 뒤 다시 걷고 수를 적는다.";

const lesson: Lesson = {
  n: 12,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={12} unit="따지기" title="어디까지가 내 것일까" ask="도움받은 걸까, 대신 시킨 걸까?" img="robot-name" alt="신문 기사의 이름 칸 앞에서 연필을 멈춘 하늘" />,
      say: ["하늘이가 기사에 이름을 쓰려다 멈췄어요. 왜 멈췄을까요?", "오늘은 이야기 네 개를 듣고, 내 생각에 맞는 자리로 걸어가요. 누구를 혼내는 시간이 아니에요."],
      tip: ["책상을 조금 밀어 세 자리로 갈 길을 미리 만든다."] },
    { id: "review", name: "지난 시간 되살리기", min: 3, steps: 4, view: <Page title="둘은 왜 다르게 말했을까?" sample><Review /></Page>,
      say: ["그림을 봐요. 하늘이는 무엇을 떠올렸어요? 도윤이는요? ([다음]을 누르며 한 줄씩 읽는다.)", "지난 시간의 몸짓으로 답해요. 도윤이가 못 알아들었으면 귀를 잡고, 알아들었는데 생각이 다르면 머리를 짚어요. 하나, 둘, 셋! (단추를 누른다.)", "생각이 다를 때는 무엇을 물어볼까요? 짝에게 말해 봐요."],
      expect: [{ q: "“여름이 좋다고 더 크게 말해요!”", a: "“도윤이는 벌써 알아들었어요. 왜 겨울이 좋은지 물어볼까요?”" }],
      tip: ["답: 생각이 다르다. 도윤이가 되말했고 하늘이가 “맞아”라고 했다.", "물어볼 말의 예: “겨울이 왜 좋아?”"] },
    { id: "rule", name: "약속 둘, 자리 셋", min: 3, steps: 5, view: <Page title="하늘이의 약속"><Col gap={30}><div style={{ background: "#fff", border: "2px solid var(--rule)", borderTop: "14px solid var(--unit)", borderRadius: 6, padding: "20px 40px" }}>{PROMISE.map((t, i) => <Step key={t} n={i + 1} style={{ display: "flex", gap: 26, fontSize: 60, fontWeight: 700, padding: "12px 0" }}><b className="hv-num">{i + 1}</b>{t}</Step>)}</div><Room /></Col></Page>,
      say: ["하늘이가 선생님과 한 약속이에요. ([다음]을 두 번 누르며 함께 읽는다.) ‘밝힌다’는 도움받았다고 말하는 거예요.", "교실에 자리가 셋 있어요. ([다음]을 한 번씩 누른다.) 창가는 괜찮다, 교실 뒤는 밝히면 괜찮다, 복도 쪽은 안 된다예요.", "연습해 봐요. 친구 지우개를 말없이 가져갔어요. 어느 자리일까요? 뛰지 말고 걸어가요. 하나, 둘, 셋! 이제 자리로 돌아와요."],
      expect: [{ q: "“친구를 따라가도 돼요?”", a: "“먼저 마음속으로 정하고, 신호에 함께 움직여요.”" }],
      tip: ["연습 문제의 답은 안 된다이다. 걷는 연습이니 길게 이야기하지 않는다.", "걷기 어려운 학생이 있으면 모두 자리에서 손가락 1, 2, 3으로 나타낸다.", "약속 두 줄은 4장부터 7장까지 화면 위에 계속 보인다."] },
    { id: "t1", name: "이야기 1. 맞춤법만", min: 4, view: <Page title="이야기 1" sample><Walk id="1" text={"한 친구가 기사를 혼자 썼다.\nAI에게 맞춤법만 도움받았다.\n그런데 말하지 않았다."} answer={null} why="약속에 맞춤법 이야기는 없다. 선생님께 묻고, 도움받았다고 말해 둔다." /></Page>,
      say: ["(이야기를 두 번 읽는다.) 마음속으로 정해요. 하나, 둘, 셋! 걸어가요. (자리마다 수를 적는다.)", "자리마다 한 명씩 까닭을 말해 줄래요? (듣는다.) 짝과 1분 이야기하고, 자리를 바꾸고 싶으면 바꿔요.", "(해설을 연다.) 약속에 없으면 해도 된다는 뜻일까요? 아니에요. 그럴 때는 물어봐요."],
      expect: [{ q: "“맞춤법은 괜찮잖아요.”", a: "“그럴 수 있어요. 그럼 선생님께 물어보면 더 좋겠지요?”" }],
      tip: ["생각이 갈리는 이야기다. 어느 자리에 서도 까닭이 있으면 좋은 답이다. “묻고, 말해 둔다”로 맺는다.", HOW] },
    { id: "t2", name: "이야기 2. 물어볼 말", min: 3, view: <Page title="이야기 2" sample><Walk id="2" text={"하늘이가 물어볼 말을 만들었다.\nAI가 쉽게 다듬어 주었다.\n하늘이는 그 일을 밝혔다."} answer={1} why="약속 1번에 있는 일이다. 하늘이는 도움받았다고 밝혔다." /></Page>,
      say: ["(두 번 읽는다.) 하나, 둘, 셋! 걸어가요.", "이 일은 약속 몇 번에 있어요? 네, 1번이에요. 그리고 하늘이가 밝혔지요. (해설을 연다.)"],
      expect: [{ q: "“밝혔으니까 그냥 괜찮은 거 아니에요?”", a: "“맞아요. 밝혔기 때문에 괜찮은 거라서 교실 뒤예요.”" }],
      tip: ["답: 밝히면 괜찮다. 창가에 선 학생에게도 까닭을 묻고 받아 준다.", "갈리지 않으면 한 번만 걷는다."] },
    { id: "t3", name: "이야기 3. AI가 쓴 기사", min: 4, view: <Page title="이야기 3" sample><Walk id="3" text={"한 친구가 AI가 쓴 기사를 냈다.\nAI가 썼다고 밝혔다.\n무슨 뜻인지는 모른다."} answer={2} why="기사는 내가 쓰기로 약속했다. 밝혀도 이 약속은 그대로다." /></Page>,
      say: ["(두 번 읽는다.) 하나, 둘, 셋! 걸어가요.", "교실 뒤에 선 사람도 있네요. 밝힌 것은 잘한 일이에요. 그럼 약속 2번을 다시 읽어 볼까요?", "1분 이야기하고 다시 걸어요. (수를 적고 해설을 연다.)"],
      expect: [{ q: "“솔직하게 말했잖아요.”", a: "“솔직한 건 참 좋아요. 그런데 약속은 ‘기사는 내가 쓴다’였어요.”" }],
      tip: ["답: 안 된다. 읽어 줄 말: “달리기 시합에서 자전거를 탔어요. ‘자전거 탔어요’ 하고 말하면 달리기를 한 게 될까요?”"] },
    { id: "t4", name: "이야기 4. 묻지 않은 답", min: 3, view: <Page title="이야기 4" sample><Walk id="4" text={"한 친구는 묻지 않았다.\nAI가 친구들의 답을 지어냈다.\n그것을 기사에 썼다."} answer={2} why="하지 않은 일을 했다고 했다. AI 없이 내가 지어내도 안 된다." /></Page>,
      say: ["(두 번 읽는다.) 하나, 둘, 셋! 걸어가요.", "AI 없이 내가 지어냈다면 괜찮을까요? 네, 그래도 안 돼요. 묻지 않았는데 물었다고 했으니까요. (해설을 연다.)"],
      expect: [{ q: "“진짜로 물어보고 AI가 표로 그려 준 건요?”", a: "“물어본 건 진짜네요. 그럼 선생님께 여쭤보고 밝혀요.”" }],
      tip: ["답: 안 된다. 거의 갈리지 않으니 한 번만 걷는다."] },
    { id: "swap", name: "상황이 바뀌었다", min: 3, view: <Page title="이야기 1을 다시" sample><Walk id="5" now="지금은 받아쓰기와 맞춤법을 보는 시간이다." text={"한 친구가 글을 혼자 썼다.\nAI에게 맞춤법만 도움받았다."} answer={2} why="지금은 맞춤법을 내가 아는지 보는 시간이다. AI가 하면 안 된다." /></Page>,
      say: ["이야기 1을 다시 할게요. 그런데 상황이 바뀌었어요. (노란 줄을 함께 읽는다.) 아까와 같은 자리로 갈까요? 하나, 둘, 셋! 걸어가요.", "아까와 다른 자리에 선 사람, 손 들어 볼까요? 왜 옮겼어요?", "(해설을 연다.) 똑같은 일인데 자리가 바뀌었어요. 그래서 할 때마다 약속을 먼저 봐요.", "이제 자리로 돌아가요. 활동지 1번에서 줄마다 내가 마지막에 선 자리에 동그라미를 쳐요. 기억이 안 나면 지금 생각대로 쳐도 돼요."],
      expect: [{ q: "“아까는 된다면서요?”", a: "“아까는 신문 기사였고, 지금은 맞춤법을 보는 시간이에요. 무엇을 보는지가 달라요.”" }],
      tip: ["답: 안 된다. 읽어 줄 말: “계산기도 그래요. 가게 놀이에서는 써도 되지만 덧셈 시험에서는 안 되지요.”", "활동지 1번은 이 장 끝에 자리로 돌아와 한꺼번에 친다. 1분이면 된다. 맞고 틀림을 보지 않는다."] },
    { id: "ours", name: "우리 반 약속", min: 3, view: <Page title="우리 반 약속"><Ours /></Page>,
      say: ["지금까지는 연습이었어요. 우리 반은 어떻게 할까요? 한 문장으로 말해 줄 사람? (두세 명에게 듣고 적는다.)", "다 함께 읽어요. 모르겠으면 언제든 선생님께 물어봐요."],
      expect: [{ q: "“AI 쓰지 말기!”", a: "“물어볼 말을 다듬을 때도 안 될까요? 조금 더 자세히 말해 볼까요?”" }],
      tip: ["우리 학교에 정한 것이 있으면 그것을 먼저 알려 준다.", "적은 말은 이 컴퓨터에 반별로 남는다.", "예: “선생님과 함께 쓰고, 어디에 썼는지 말한다.”"] },
    { id: "boxes", name: "밝히는 글 세 칸", min: 4, steps: 3, view: <Page title="하늘이가 밝히는 글" sample><Boxes /></Page>,
      say: ["도움받은 것을 밝히는 글은 세 칸이에요. ([다음]을 세 번 누르며 읽는다.)", "카드가 네 장 있어요. 네 명이 나와서 한 장씩 옮겨 볼까요?", "그런데 빠진 것이 있어요. 하늘이가 첫 시간에 AI에게 뭐라고 부탁했지요? (한 명 듣고 덮개를 연다.)"],
      expect: [{ q: "“안 쓴 것도 말해요?”", a: "“생각에 도움이 됐으면 말해 두면 좋아요.”" }],
      tip: ["답: 물어볼 말을 만들 때는 1칸. 말을 쉽게 다듬어 줬다는 2칸. 80명에게 물어봤다와 기사를 쓴다는 3칸.", "카드를 다 옮기면 아래에 덮개가 나온다."] },
    { id: "write", name: "활동지: 밝히는 글 쓰기", min: 5, view: <Page title="하늘이가 되어 써 보기"><Row gap={56} align="center" style={{ flex: 1 }}><Col gap={30}><div style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 8 }}>{THREE.map((b, i) => <div key={b} style={{ display: "flex", alignItems: "center", gap: 30, minHeight: 150, padding: "0 36px", borderTop: i ? "2px solid var(--rule)" : 0 }}><b style={{ width: 360, fontSize: 56 }}>{b}</b><span style={{ fontSize: 50 }}>{["동그라미 치기", "한 문장", "한 문장"][i]}</span></div>)}</div></Col><div style={{ flex: "0 0 620px" }}><Timer id="w" sec={240} /></div></Row></Page>,
      say: ["활동지 2번이에요. 하늘이의 쪽지를 읽고 ‘나는’으로 써요.", "첫 칸은 동그라미만 쳐요. 둘째 칸과 셋째 칸은 한 문장씩 써요. 4분 줄게요. ([시작]을 누른다.)"],
      expect: [{ q: "“그냥 ‘AI가 도와줬다’라고 써도 돼요?”", a: "“무엇을 도와줬는지 읽는 사람이 알 수 있을까요?”" }],
      tip: ["좋은 답: AI가 한 일 “AI가 물어볼 말을 쉽게 다듬어 주었다.” 내가 한 일 “나는 80명에게 물어보았고 기사를 쓴다.”"] },
    { id: "exit", name: "나가기 전 한 줄", min: 4, steps: 2, view: <Page title="나가기 전 한 줄"><Col gap={44}><p className="hv-exit-q">“AI가 했다고 밝혔으니까 괜찮아.”<br />이 말이 틀릴 때는 언제일까?</p><Step n={1}><p className="hv-exit-a">약속을 보고, 밝히고, 내가 설명한다.</p></Step><Step n={2}><p className="hv-exit-n"><b>다음 시간</b>도윤이의 실내화 주머니가 작아졌다. 바꿀까?</p></Step></Col></Page>,
      say: ["활동지 3번이에요. 이야기 3을 떠올려요. 알맞은 것에 동그라미를 치고 까닭을 짝에게 말해요. 1분 줄게요.", "두 명이 말해 줄래요? ([다음]을 누르고 오늘의 한 문장을 함께 읽는다.)", "([다음]을 한 번 더 누른다.) 다음 주에는 도윤이의 실내화 주머니 이야기를 해요. 활동지는 걷을게요."],
      expect: [{ q: "예시 답", a: "“내가 쓰기로 약속한 것을 AI가 썼을 때요.” “하지 않은 일을 했다고 할 때요.”" }],
      tip: ["활동지 3번의 답: ‘내가 쓰기로 약속한 글을 AI가 썼을 때’와 ‘하지 않은 일을 했다고 할 때’. 둘 다 맞다."] },
  ],
  memo: [
    { title: "수업 전에 할 일", items: ["창가, 교실 뒤, 복도 쪽에 설 자리를 만든다. 종이에 ‘괜찮다’, ‘밝히면 괜찮다’, ‘안 된다’를 써 붙이면 더 좋다.", "우리 학교에 AI를 쓰는 약속이 있는지 찾아본다. 없으면 9장에서 우리 반 약속만 정한다."] },
    { title: "준비물", items: ["활동지 1쪽, 연필."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 이야기 2와 4는 자리에서 손가락으로 한다. 이야기 1과 3, 그리고 8장은 걸어서 한다.", "남으면 “그림 숙제에서 AI가 색만 골라 줬다”를 하나 더 한다. 정해 둔 답은 없다."] },
    { title: "걸을 때", items: ["뛰지 않는다. 가방을 책상 밑에 넣는다. 한쪽에 몰리면 두 줄로 선다.", "걷기 어려운 학생이 있으면 모두 손가락으로 나타낸다. 한 명만 다르게 하지 않는다."] },
    { title: "지킬 것", items: ["학생이 실제로 낸 숙제를 이야기에 올리지 않는다. “너도 그랬지?”라고 묻지 않는다.", "혼자 선 학생을 놀리지 않게 한다. “혼자 서는 것은 용기 있는 일이에요”라고 말해 준다.", "사람이 많은 자리가 정답이라고 하지 않는다. 약속을 보고 정한다.", "프로그램으로 AI가 쓴 글을 가려낸다고 말하지 않는다. 그런 프로그램은 충분히 믿을 만하지 않다."] },
    { title: "자주 나오는 오해", items: ["“밝히면 다 괜찮다.” 하지 않기로 한 일은 밝혀도 안 된다.", "“약속에 없으면 해도 된다.” 없으면 묻는다.", "“AI는 무조건 안 된다.” 하늘이는 약속대로 쓰고 밝혔다."] },
    { title: "수업용으로 정한 값", items: ["네 이야기의 자세한 말, 여름과 겨울 대화, 글감의 차례를 물어본 일은 수업용으로 만든 예시다.", "하늘이가 기사를 어디까지 쓸지는 13차시에 정한다. 오늘은 말하지 않는다."] },
    { title: "사실 확인", items: ["AI가 쓴 글을 가려내는 프로그램이 믿을 만하지 않다는 설명은 고등 12차시에서 2026-12-22에 확인한 것을 옮겼다. https://help.openai.com/ko-kr/articles/8313351"] },
  ],
};
export default lesson;
