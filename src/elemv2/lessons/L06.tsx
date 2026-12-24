import { useStep } from "../../highv2/store";
import { Blank, Col, Cover, Exit, Flap, Memo, Page, Paper, Pic, Row, Sort, Step, Steps, T, Timer, Vote } from "../../highv2/kit";
import { VoteRows } from "../../highv2/widgets/bits567";
import { ASK, Doyun20, LastLids, LeftCount, useGame } from "../widgets/Doyun20";
import { BOXES, CARDS, EmptyTwo, NameBoxes, Peek, Reset4, TightBins } from "../widgets/FourBoxes";
import type { Lesson } from "../../highv2/types";

function Undecided() {
  const { g } = useGame();
  return <>
    <p style={{ fontSize: 56, fontWeight: 700, background: "#fff0b8", border: "2px solid #e4cd74", borderRadius: 8, padding: "16px 34px" }}>“안 정한 것은 짐작하지 말고 물어봐 줘.”</p>
    {!!g.tbd.length && <div style={{ display: "flex", gap: 20, alignItems: "center", fontSize: 44 }}><b>아까 적은 것</b>{g.tbd.map((t, i) => <span key={i} style={{ background: "#fff", border: "3px dashed #5d7568", borderRadius: 8, padding: "6px 24px" }}>{t}</span>)}</div>}
    <VoteRows id="tbd" cols={["안 정했다", "정해져 있다"]} cardW={560} size={50} rows={[
      { t: "마실 것도 살까?", verdict: "안 정했다.", why: "도윤이도 아직 모른다. 물어봐야 한다." },
      { t: "누가 사 올까?", verdict: "안 정했다.", why: "모둠이 함께 정해야 한다." },
      { t: "어디서 먹을까?", verdict: "정해져 있다.", why: "교실이다. 도윤이가 말하지 않았을 뿐이다." }]} />
  </>;
}
const Only = () => useStep() >= 1 ? <p style={{ fontSize: 52, fontWeight: 700, background: "#17402f", color: "#fff", borderRadius: 8, padding: "12px 34px" }}>답은 도윤이만 안다</p> : <div style={{ height: 96 }} />;
function Missed() {
  const { g } = useGame();
  return <><T size={48}>{g.open.length < 4 ? "남은 덮개에는 무엇이 있을까?" : "네 가지를 모두 열었다."}</T><LastLids /></>;
}

const lesson: Lesson = {
  n: 6,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <><Cover n={6} unit="맞추기" title={<>말하지 않은<br />네 가지</>} ask="나만 알고 있는 것은 뭘까?" /><div aria-hidden style={{ position: "absolute", right: 90, top: 230, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>{[0, 1, 2, 3].map((i) => <b key={i} style={{ width: 380, height: 260, borderRadius: 14, border: "6px dashed #ffe27a", color: "#ffe27a", fontSize: 150, lineHeight: 1, display: "grid", placeItems: "center" }}>?</b>)}</div></>,
      say: ["오늘은 여러분이 AI가 돼요. 부탁을 받는 쪽이 되어 보는 거예요.", "부탁하는 도윤이는 한 명이면 돼요. “예”와 “아니요”만 말하는 역할이에요. 누가 해 볼까요?", "(쪽지를 주며) 이 쪽지는 혼자만 봐요."],
      expect: [{ q: "하겠다는 아이가 없으면", a: "“예, 아니요만 말하면 돼요. 자리에 앉아서 해도 괜찮아요.”" }],
      tip: ["도윤 역 한 명에게 쪽지를 준다. 쪽지 글은 교사 메모에 있다.", "이 차시 그림에는 숨은 것이 보여서 표지에 넣지 않았다. 마지막 장에서 보여 준다."] },
    { id: "last", name: "지난 시간 되살리기", min: 3, view: <Page title="“교실 좀 깨끗하게 해 줘.”"><Row gap={44} align="center"><Col gap={18}><T size={52}>이 부탁을 되말해 보세요.</T><T size={60} b>“내가 알아들은 건 ~야. 맞아?”</T></Col><Timer id="p" sec={30} size={100} /></Row><Memo id="re" h={210} size={52} label="들은 문장" /><Flap id="ex" label="예시 열기" size={52} minH={120}><p>“내가 알아들은 건 바닥을 쓰는 거야. 맞아?”</p></Flap></Page>,
      say: ["지난 시간에 “알겠어” 대신 쓴 말이 있었지요? “내가 알아들은 건 무엇무엇이야. 맞아?”였어요.", "선생님이 “교실 좀 깨끗하게 해 줘” 했어요. 짝과 한 번씩 되말해요. 30초예요. ([시작]을 누른다.)", "한 명만 들려주세요. (적고 예시를 연다.) 지난 시간에는 낱말의 뜻을 맞췄어요. 오늘은 부탁에서 아예 빠진 말을 찾아요."],
      expect: [{ q: "“깔끔하게 하라는 거지?”", a: "“깔끔하게도 사람마다 달라요. 무엇을 할까요?”" }],
      tip: ["바닥 쓸기, 책상 줄 맞추기, 칠판 지우기처럼 무엇을 할지 들어 있으면 좋다."] },
    { id: "ask", name: "도윤이의 부탁", min: 2, steps: 1, view: <Page title="여러분이 AI라면?" sample><p style={{ display: "flex", alignItems: "center", gap: 24, background: "#fff0b8", border: "2px solid #e4cd74", borderRadius: "26px 26px 26px 4px", padding: "20px 34px", fontSize: 62, fontWeight: 700, whiteSpace: "nowrap" }}><b style={{ fontSize: 42 }}>도윤</b>{ASK}</p><Row gap={40} align="center" style={{ height: 96 }}><T size={56} b style={{ flex: 1 }}>몇 명이 먹을 간식일까?</T><Only /></Row><Vote id="men" options={["세 명", "네 명", "다섯 명"]} nums={false} size={54} /></Page>,
      say: ["도윤이가 선생님과 함께 AI에게 이렇게 부탁했어요. (함께 읽는다.)", "여러분이 AI예요. 몇 명이 먹을 간식을 정할까요? 세 명이면 손가락 셋, 네 명이면 넷, 다섯 명이면 다섯을 들어요. 하나, 둘, 셋!", "(수를 넣고 [다음]을 누른다.) 서로 다르네요. 답은 도윤이만 알아요. 이제 도윤이에게 물어봐요."],
      expect: [{ q: "“몰라요!”", a: "“맞아요. 그런데 AI는 모른다고 하지 않고 그냥 정해 줄 때가 많아요.”" }],
      tip: ["몇 명이 맞는지는 말하지 않는다."] },
    { id: "rule", name: "스무고개 약속", min: 2, steps: 4, view: <Page title="스무 번만 물을 수 있다"><Col gap={50} style={{ justifyContent: "space-evenly" }}><Steps size={68} items={["도윤이는 “예, 아니요”만 말한다", "숨은 것은 네 가지", "맞히면 덮개가 열린다"]} /><Step n={4}><div style={{ background: "#fff", border: "4px dashed #5d7568", borderRadius: 8, padding: "24px 40px", display: "flex", alignItems: "center", gap: 40 }}><b style={{ fontSize: 40, flex: "none" }}>연습</b><p style={{ flex: 1, fontSize: 60, fontWeight: 700 }}>“간식은 학교에서 먹나요?”</p><Flap id="try" label="도윤이의 답" size={48} minH={110} style={{ width: 320 }}><b style={{ fontSize: 64 }}>예</b></Flap></div></Step></Col></Page>,
      say: ["스무고개를 해요. 우리 반이 모두 합쳐 스무 번 물을 수 있어요. ([다음]을 누르며 약속을 읽는다.)", "“얼마예요?” 하고 물으면 도윤이가 답할 수 없어요. “이천 원이 넘어도 돼요?”처럼 물어요.", "연습해 봐요. 도윤, 간식은 학교에서 먹나요? (도윤이가 답하면 덮개를 연다.)", "짝과 질문을 하나 만들어 활동지 1번에 써요. 30초예요."],
      expect: [{ q: "“왜 ‘얼마예요?’는 안 돼요?”", a: "“예, 아니요로 답할 수 없거든요. 어떻게 바꾸면 될까요?”" }],
      tip: ["연습 질문은 스무 번에 넣지 않는다."] },
    { id: "twenty", name: "스무고개", min: 11, view: <Page title="도윤아, 혹시…" fixed={<LeftCount />}><Doyun20 /></Page>,
      say: ["창가 줄부터 해요. 물을 친구는 일어서서 “도윤아, 혹시”로 시작해요. 찾은 것은 활동지 2번에 낱말로 써요.", "(도윤이가 답하면 [예]나 [아니요]를 누른다.) “아니요”도 도움이 돼요. 이 답으로 무엇을 알았나요?", "(맞히면) 찾았어요! 물어본 친구가 나와서 덮개를 열어요.", "(다 썼거나 9분이 지나면) 여기까지예요. 몇 개를 열었나요?"],
      expect: [{ q: "과자 이름만 계속 물으면", a: "“간식 이름은 쪽지에 없어요. 사람, 돈, 먹는 곳도 물어볼까요?”" }, { q: "질문이 끊기면", a: "“짝과 20초 이야기해 봐요. 활동지에 쓴 질문도 좋아요.”" }],
      tip: ["답을 들을 때마다 [예]나 [아니요]를 누른다. 덮개는 두 번 눌러야 열린다. 잘못 눌렀으면 [되돌리기]를 누른다.",
        "여는 때. 1번: “네 명이에요?” / 2번: “천 원까지예요?” / 3번: “못 먹는 것이 있는 친구가 있어요?” / 4번: “교실에서 먹어요?”나 “먹고 치워야 해요?”",
        "예상 질문과 답. 세 명보다 많아요? 예 / 다섯 명이에요? 아니요 / 네 명이에요? 예(1번을 연다) / 이천 원이 넘어도 돼요? 아니요 / 천 원까지예요? 예(2번을 연다)",
        "예상 질문과 답. 못 먹는 것이 있는 친구가 있어요? 예(3번을 연다) / 운동장에서 먹어요? 아니요 / 교실에서 먹어요? 예(4번을 연다)",
        "“마실 것도 사요?”처럼 쪽지에 없는 것은 오른쪽 아래 [적기]를 누른다. 스무 번에서 줄지 않는다. 10장에 다시 나온다.",
        "질문이 10개 남으면 [도움말]이 생긴다. 시간이 모자라면 시작할 때 [시간이 없으면 열 번만]를 누른다. 다 못 찾아도 다음 장으로 간다."] },
    { id: "missed", name: "못 연 덮개", min: 3, view: <Page title="묻지 않은 것은 끝까지 모른다"><Missed /></Page>,
      say: ["못 연 덮개에는 무엇이 있을까요? 짐작해 볼 친구?", "도윤, 나와서 남은 덮개를 열어 주세요. (하나씩 읽는다.)", "이 네 가지 가운데 도윤이가 처음에 말한 것은 몇 개일까요? 손가락으로 들어 봐요. (흰 칸을 누른다.) 0개예요!", "도윤이가 숨긴 게 아니에요. 도윤이에게는 너무 당연해서 말할 생각을 못 했어요."],
      expect: [{ q: "“도윤이가 잘못했어요.”", a: "“우리도 그럴 때가 있지 않나요? 엄마나 아빠에게 부탁한 말을 떠올려 봐요.”" }],
      tip: ["남은 덮개는 도윤 역 아이가 두 번 눌러 연다. 네 개가 다 열리면 흰 칸이 나온다.", "다 찾은 반은 가장 늦게 연 것이 왜 늦었는지 이야기한다."] },
    { id: "four", name: "네 칸에 담기", min: 4, view: <Page title="네 가지를 담아 보자" fixed={<Reset4 />}><TightBins /><Sort id="four" shared marks size={44} binH={400} cards={CARDS} bins={BOXES.map((b) => ({ id: b.id, label: `${b.id}. ${b.name}` }))} /></Page>,
      say: ["찾은 것을 네 칸에 담아요. 칸 이름을 함께 읽어요. 왜 하나, 꼭 지킬 것, 안 할 것, 어디까지 하면 끝.", "교실에서 먹고 치워야 하니까 무엇을 안 골라야 할까요? 부스러기 많은 것이에요. 카드에 그렇게 적혀 있어요.", "“한 사람 천 원까지”는 몇 번 칸일까요? 손가락으로 들어요. 하나, 둘, 셋! 까닭도 말해 줄래요?", "한 명이 나와서 카드를 누르고 칸을 눌러요. (네 장을 다 하고 [해설 보기]를 누른다.)", "텅 빈 칸이 있네요. 다음 장에서 채워 봐요."],
      expect: [{ q: "“‘우유는 안 된다’는 안 할 것 아니에요?”", a: "“‘우유 든 것 고르기’로 바꿔 읽으면 그렇게 돼요. 까닭이 좋네요.”" }],
      tip: ["좋은 자리: 네 명, 천 원, 우유는 2번. 부스러기 많은 것 안 고르기는 3번. 6장까지 찾은 “교실에서 먹고 치워야 한다”에서 나온 말이다. 까닭이 맞으면 다른 칸도 받아 준다.", "1번과 4번이 비는 것이 보통이다. 먼저 알려 주지 않는다.", "[해설 보기]를 켠 다음 카드를 누르면 까닭이 나온다."] },
    { id: "why", name: "빈칸 두 개", min: 2, view: <Page title="아무도 묻지 않은 두 칸"><T size={48}>도윤이에게 물어보자.</T><EmptyTwo /></Page>,
      say: ["도윤이는 왜 간식을 정하려고 할까요? 짐작해 봐요. (1번 칸을 연다.) 네 명이 사이좋게 나눠 먹으려고!", "그러면 무엇이 되면 “다 정했다!” 할 수 있을까요? (한 명 듣고 4번 칸을 연다.) 네 명이 다 좋다고 하면 끝!"],
      expect: [{ q: "“배고파서요!”", a: "“그것도 까닭이에요. 그런데 왜 모둠 간식일까요?”" }, { q: "“맛있으면 끝이요.”", a: "“사기 전에 맛있는지 알 수 있을까요? 지금 물어볼 수 있는 것은 무엇일까요?”" }],
      tip: ["앞 장에서 옮긴 카드가 그대로 나온다. 옮기지 않은 카드는 좋은 자리에 나온다."] },
    { id: "name", name: "부탁하기 전 네 칸", min: 2, steps: 4, view: <Page title="이 칸의 이름은?"><NameBoxes /></Page>,
      say: ["칸 이름이 사라졌어요. 안에 든 말을 보고 이름을 맞혀요. 첫째 칸은? (외치면 [다음]을 누른다.)", "(네 칸을 다 연다.) 이제 손가락 네 개를 펴요. 하나씩 접으며 말해요. 왜 하나, 꼭 지킬 것, 안 할 것, 어디까지 하면 끝!", "부탁하기 전에 손가락 네 개를 접어 보면 빠진 말을 찾을 수 있어요."],
      expect: [{ q: "“부탁할 때마다 네 개를 다 해요?”", a: "“지우개 빌릴 때는 안 해도 돼요. 여럿이 하는 일에는 꼭 해 봐요.”" }],
      tip: ["답은 왼쪽부터 왜 하나, 꼭 지킬 것, 안 할 것, 어디까지 하면 끝.", "앞 장에서 빈칸이 있어도 왜 하나와 어디까지 하면 끝은 채워져 나온다."] },
    { id: "tbd", name: "아직 안 정한 것", min: 2, view: <Page title="도윤이도 아직 모르는 것은?"><Undecided /></Page>,
      say: ["도윤이도 아직 안 정한 것이 있어요. 셋 가운데 무엇일까요? 안 정했으면 고개를 갸웃, 정해져 있으면 고개를 끄덕여요.", "(줄마다 [해설]을 연다.) 안 정한 것은 “아직 안 정했어요”라고 말하면 돼요. 그리고 화면 위의 말을 붙여요. 함께 읽어 봐요."],
      expect: [{ q: "“안 정했다고 하면 혼나지 않아요?”", a: "“아니에요. 말해 주면 친구도 AI도 물어볼 수 있어요.”" }],
      tip: ["마실 것과 사 올 사람은 안 정했다. 먹는 곳은 교실로 정해져 있다.", "수를 꼭 넣지 않아도 된다. 고갯짓만 보고 해설을 연다."] },
    { id: "write", name: "활동지 쓰기", min: 5, view: <Page title="도윤이 대신 두 칸 쓰기"><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={26}><Paper style={{ padding: "10px 40px" }}>{BOXES.map((b, i) => <p key={b.id} style={{ display: "flex", alignItems: "center", fontSize: 54, fontWeight: 700, height: 118, borderBottom: i < 3 ? "3px solid #bccdc3" : 0, color: i === 1 || i === 2 ? "var(--unit)" : "#5d7568" }}><span style={{ flex: 1 }}>{b.name}</span><span style={{ fontSize: 46 }}>{i === 1 || i === 2 ? "내가 쓴다" : "함께 찾았다"}</span></p>)}</Paper><Peek /></Col><Timer id="w" sec={240} cues={[{ left: 60, text: "짝과 바꿔 읽기" }]} /></Row></Page>,
      say: ["활동지 3번이에요. 두 칸은 조금 전에 함께 찾았어요. ‘꼭 지킬 것’과 ‘안 할 것’만 도윤이 대신 써 주세요. 한 칸에 한 문장이면 돼요.", "4분이에요. ([시작]을 누른다.) 다 쓴 친구는 짝과 바꿔 읽어요. 더 묻고 싶은 곳에 물음표를 그려 주세요."],
      expect: [{ q: "“꼭 지킬 것이 너무 많아요.”", a: "“가장 중요한 것 두 개만 골라 봐요. 빠지면 큰일 나는 것은 무엇일까요?”" }],
      tip: ["[네 칸 다시 보기]를 누르면 10초만 보인다. 누르면 바로 닫힌다.", "꼭 지킬 것에 우유 이야기가 빠졌으면 짚어 준다. 예시 답은 교사 메모에 있다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 2, view: <Exit q={<>네 칸 가운데 내가 자주 빼먹는 칸은 (<Blank w={300} />).</>} extra={<Pic src="snack-group" alt="간식 앞에서 멈칫한 네 아이. 한 아이가 우유를 밀어낸다." w={480} style={{ alignSelf: "center" }} />} after="나한테 당연한 것부터 말한다." next="짝과 등을 지고 앉아 그림을 그린다." />,
      say: ["그림을 봐요. 우리가 찾은 네 가지가 숨어 있어요. 몇 명인가요? 우유를 밀어내는 친구도 보이나요?", "활동지 4번에서 내가 자주 빼먹는 칸을 골라 동그라미하고 까닭을 써요. 두 명이 읽어 주세요.", "([다음]을 눌러 함께 읽는다. 한 번 더 누른다.) 다음 시간에는 그림을 그려요. 잘 못 그려도 괜찮아요. 활동지는 걷을게요."],
      expect: [{ q: "예시 답", a: "“안 할 것. 싫은 것은 받고 나서 생각나요.”" }],
      tip: ["어느 칸이든 까닭이 있으면 된다. 그림은 이 장에서 처음 보여 준다.", "활동지는 14차시에 다시 볼 수 있으므로 걷어 둔다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필, 도윤 쪽지 1장(아래 글을 인쇄하거나 손으로 쓴다)."] },
    { title: "도윤 쪽지(한 명에게만 준다)", items: ["나는 도윤이에요. “예”와 “아니요”만 말해요.", "1. 우리 모둠은 네 명이다.", "2. 한 사람이 천 원까지 쓸 수 있다.", "3. 한 명은 우유를 못 먹는다.", "4. 교실에서 먹고 치워야 한다.", "쪽지에 없는 것을 물으면 고개를 갸웃해요. 선생님이 화면에 적어요."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 스무고개를 열 번만 하고 10장을 건너뛴다.", "남으면 네 칸에 맞는 간식을 짝과 하나씩 말해 본다. 맞는지는 네 칸을 보고 정한다."] },
    { title: "앉아서 하는 방법", items: ["도윤 역은 앉아서 해도 된다. 덮개와 카드는 아이가 번호를 말하고 교사가 누른다."] },
    { title: "자주 나오는 오해", items: ["“도윤이가 일부러 숨겼다.” 당연해서 빠졌다. 누구나 그런다.", "“네 칸을 말하면 꼭 바라는 대로 나온다.” 그래도 다를 수 있다. 다음 시간에 겪는다."] },
    { title: "활동지 예시 답(3번)", items: ["꼭 지킬 것: 우유 없이, 한 사람 천 원까지.", "안 할 것: 부스러기 많은 것 고르기."] },
    { title: "조심할 점", items: ["우리 반에 못 먹는 음식이 있는 아이가 누구인지 묻지 않는다. 못 먹는 것을 장난거리로 삼지 않는다. 진짜 간식을 사 오게 하지 않는다.", "도윤 역 아이가 답을 틀려도 괜찮다. “쪽지 2번을 다시 볼까요?” 하고 돕는다. 집에서 AI를 써 보라는 숙제는 내지 않는다."] },
    { title: "사실 확인", items: ["사람 수와 돈은 수업용으로 정한 값이다. 바깥 사실을 쓰지 않았다. 확인일 2026-12-23."] },
  ],
};
export default lesson;
