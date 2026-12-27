import { Bubble, Col, Cover, Exit, Flap, Btn, Memo, Page, Paper, Pic, Row, Sort, Spot, Steps, T, Timer, Vote, Blank, Hint, useFlap } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Measure, RecordTable, STEPS, Still } from "../widgets/bookfind";

const FEAT = ["시작 단추", "오늘의 퀴즈", "학년과 반", "책 찾기"];
function Feats() {
  const step = useStep();
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>{FEAT.map((f, i) => { const on = step > i; return <div key={f} style={{ minHeight: 190, borderRadius: 14, border: on ? "6px solid #1d2b24" : "5px dashed #9db3a7", background: on ? "#ffe27a" : "transparent", display: "grid", placeItems: "center" }}><b style={{ fontSize: 58 }}>{on ? f : ""}</b></div>; })}</div>;
}
function Wanted() {
  const [find, setFind] = useBoard("find", false);
  const [quiz, setQuiz] = useBoard("quiz", false);
  const [a] = useFlap("w1"); const [b] = useFlap("w2");
  const cell = (on: boolean) => ({ flex: 1, minHeight: 240, borderRadius: 8, border: on ? "7px solid #1d2b24" : "3px solid #9db3a7", background: on ? "#ffe27a" : "#fff", display: "grid", placeItems: "center", textAlign: "center", fontSize: 44, fontWeight: 700, lineHeight: 1.25, padding: 8 }) as const;
  return <>
    <Row gap={30}><Flap id="w1" label={<>책을 찾는 3학년은<br />무엇을 바랐을까?</>} size={52} minH={250} style={{ flex: 1 }}>“책이 어디 있는지<br />빨리 알고 싶어.”</Flap><Flap id="w2" label={<>퀴즈를 넣은 도윤이는<br />무엇을 바랐을까?</>} size={52} minH={250} style={{ flex: 1 }}>“재미있으면<br />좋겠어.”</Flap></Row>
    <Row align="center" gap={26}><T size={52} b style={{ flex: 1 }}>가 화면에서는 몇 번째였나?</T><Btn big on={find} disabled={!a} onClick={() => setFind(!find)}>책 찾기</Btn><Btn big on={quiz} disabled={!b} onClick={() => setQuiz(!quiz)}>오늘의 퀴즈</Btn></Row>
    <Row gap={14}>{STEPS.a.map((r, i) => <div key={r} style={cell((find && i === 4) || (quiz && i === 1))}><span><span style={{ display: "block", fontSize: 36 }}>{i + 1}</span>{r}</span></div>)}</Row>
    <T size={52} b style={{ minHeight: 76 }}>{find ? "꼭 필요한 것이 맨 뒤에 있었다." : ""}</T>
  </>;
}
function Named() {
  const [v] = useBoard<number[]>("vote:look", [0, 0], true);
  const [m] = useBoard("memo:look", "", true);
  return <>
    <Row align="center" gap={40}><div style={{ fontSize: 68, fontWeight: 700, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "60px 56px" }}>“잘 움직이네!”</div><Flap id="ask" label="그다음에 물을 말은?" size={68} minH={220} style={{ flex: 1 }}>“쓰는 사람이 편해졌나?”</Flap></Row>
    <Paper tone="mint" title="4장에서 고른 까닭" style={{ minHeight: 280 }}>{v[0] + v[1] > 0 && <p style={{ fontSize: 50 }}>가 {v[0]}명, 나 {v[1]}명</p>}<p style={{ fontSize: 50, lineHeight: 1.4, whiteSpace: "pre-wrap", maxHeight: 142, overflow: "hidden" }}>{m || "그때 왜 골랐는지 다시 말해 본다."}</p></Paper>
  </>;
}

const lesson: Lesson = {
  n: 3,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={3} unit="멈추기" title="다 되는데 왜 불편할까" ask="움직이면 다 된 걸까?" img="find-book" alt="책꽂이 앞에서 까치발을 들고 손을 뻗은 도윤" />,
      say: ["도윤이가 책을 찾고 있어요. 책 이름은 『무지개 고양이』예요. 그림에서 찾은 사람 있나요?", "오늘은 네 명이 나와서 칠판을 눌러 볼 거예요."], expect: [{ q: "“맨 위에 있어요!”", a: "“눈이 좋네요! 도서관 책이 다 이렇게 보이면 좋을 텐데요.”" }], tip: ["그림의 맨 위 칸에 무지개 줄이 그려진 분홍색 책이 있다."] },
    { id: "recall", name: "지난주 되살리기", min: 2, view: <Page title="짐작으로 채운 말은?" sample>
      <Row gap={40} align="center"><Col gap={22}><Bubble who="처음 받은 말" size={56}>우리 반 생일잔치 안내입니다.</Bubble><T size={50}>짐작으로 채운 말을 찾아 누른다.</T></Col><Pic src="word-train" alt="한 줄로 서서 공을 넘기는 아이들" w={390} /></Row>
      <Spot id="g" size={62} lines={[[{ id: "s", t: "우리 반 생일잔치는", hit: false, why: "처음에 받은 말이다." }, { id: "d", t: "수요일 3교시에", hit: true, why: "알려 주지 않았다. 진짜는 금요일 5교시였다." }], [{ id: "p", t: "우리 교실에서", hit: true, why: "맞았지만 알고 쓴 말은 아니다." }, " 합니다."], ["준비물은", { id: "r", t: "선물과 풍선입니다.", hit: true, why: "알려 주지 않았다. 진짜는 축하 편지였다." }]]} /></Page>,
      say: ["지난주에 말 잇기로 생일잔치 안내를 만들었지요. 이것은 그렇게 이어서 만든 안내예요. 처음 받은 말에는 언제, 어디서가 없었어요. 짐작으로 채운 말은 어느 것일까요? 짝과 20초 동안 찾아봐요.", "두 명이 나와서 눌러 볼까요?"],
      expect: [{ q: "“우리 교실은 맞았잖아요.”", a: "“맞은 건 카드를 보고 알았죠? 그래서 이것도 짐작이에요.”" }], tip: ["짐작: 수요일 3교시, 우리 교실, 선물과 풍선.", "[해설 보기]를 켜고 말을 누르면 해설이 나온다."] },
    { id: "doyun", name: "도윤이가 만든 화면", min: 2, steps: 4, view: <Page title="책 찾기 화면이 생겼다" sample><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={36} flex="0 0 760px"><T size={54}>도윤이는 만들기를 좋아한다.<br />선생님과 함께 AI에게 부탁해<br />책 찾기 화면을 두 개 만들었다.</T><T size={54} b>첫 번째 화면에 넣은 것</T></Col><Feats /></Row></Page>,
      say: ["도윤이도 하늘이와 같은 반이에요. 선생님과 함께 AI에게 부탁해서 도서관 책 찾기 화면을 두 개 만들었어요.", "([다음]을 네 번 누르며 함께 읽는다.) 첫 번째 화면에는 이런 것을 넣었어요. 많죠?"],
      expect: [{ q: "“퀴즈도 있어요? 재밌겠다!”", a: "“도윤이도 그렇게 생각했어요. 조금 뒤에 눌러 봐요.”" }], tip: ["[다음]을 누를 때마다 하나씩 나온다. 아직 불편하다는 말은 하지 않는다."] },
    { id: "look", name: "어느 쪽이 좋아 보여?", min: 3, view: <Page title="어느 화면이 좋아 보이나?"><Row gap={36} style={{ flex: 1, minHeight: 0 }}><div style={{ textAlign: "center" }}><T size={48} b>가</T><Still app="a" w={400} h={680} /></div><Col gap={18}><Vote id="look" options={["가", "나"]} nums={false} size={72} /><Memo id="look" shared label="좋아 보인 까닭" h={150} size={48} /></Col><div style={{ textAlign: "center" }}><T size={48} b>나</T><Still app="b" w={400} h={680} /></div></Row></Page>,
      say: ["아직 눌러 보지 않았어요. 눈으로만 보고 골라요. 가가 좋아 보이면 왼쪽 벽을, 나가 좋아 보이면 오른쪽 벽을 두 팔로 가리켜요. 하나, 둘, 셋!", "(수를 적는다.) 무엇이 좋아 보였어요? 한 명씩 말해 줘요."],
      expect: [{ q: "“가는 알록달록하고 퀴즈도 있어요.”", a: "“좋아요. 그 까닭을 적어 둘게요.”" }], tip: ["활동지는 이 장이 끝난 뒤에 나눠 준다. 누르는 차례가 적혀 있다.", "까닭 칸에 자판으로 적은 말은 10장에 다시 나온다.", "이 장의 화면은 눌러도 움직이지 않는다."] },
    { id: "how", name: "어떻게 잴까", min: 2, steps: 3, view: <Page title="책을 찾는 데 몇 초 걸릴까?" center><Row gap={60} align="center"><Col><Steps size={62} items={["가 두 명, 나 두 명이 나온다", "“시작” 하면 책을 찾는다", "앉은 사람은 함께 초를 센다"]} /></Col><div style={{ width: 560, background: "#fff", border: "5px solid #1d2b24", borderRadius: 14, textAlign: "center", padding: "40px 0 50px" }}><T size={50} b>내 생각부터 쓴다</T><p style={{ fontSize: 210, fontWeight: 700, lineHeight: 1.15 }}>?<span style={{ fontSize: 80 }}> 초</span></p></div></Row></Page>,
      say: ["(활동지를 나눠 준다.) 이름부터 써요. 『무지개 고양이』가 도서관 어디에 있는지 찾을 거예요. ([다음]을 세 번 누르며 읽는다.) 몇 초 걸릴까요? 활동지 1번 ‘내 생각’ 칸에 먼저 써요.", "앉은 사람은 소리 내어 초를 세요. 답답한 순간에는 두 손을 번쩍 들어요."],
      expect: [{ q: "“빨리 누르면 이겨요?”", a: "“시합이 아니에요. 사람이 아니라 화면을 재는 거예요.”" }], tip: ["그사이 나올 사람 네 명을 정한다."] },
    { id: "a", name: "가 화면 재기", min: 6, view: <Page title="가 화면"><Measure app="a" /></Page>,
      say: ["첫 번째 사람, 나와 주세요. 도윤이는 5학년 2반이에요. 도윤이가 되어 눌러요. 선생님이 시간을 켜면 화면 안의 [시작]부터 눌러요. 준비, 시작! 하나, 둘, 셋.", "(끝나면 묻는다.) 어디서 멈칫했어요? 앉은 사람은 언제 손을 들었나요?"],
      expect: [{ q: "“퀴즈 답이 뭐예요?”", a: "“책을 찾는 중이었는데 퀴즈가 궁금해졌네요! 답은 의자예요.”" }, { q: "“반을 잘못 눌렀어요.”", a: "“괜찮아요. 누구나 그럴 수 있어요. 그대로 적을게요.”" }],
      tip: ["두 명이 차례로 한다. 시간을 재는 빨간 [시작]은 교사가 누른다. 그러면 책 찾기 화면이 나오고, 학생은 화면 안의 [시작]부터 다섯 번 누른다.", "누르는 차례: [시작] / 퀴즈 [닫기] / 학년 5 / 반 2 / [책 찾기]. 도윤이는 5학년 2반이라고 미리 말해 준다.", "잘못 잰 기록은 [이번 기록 지우기]로 지운다. 두 칸이 차면 [나 화면 재기]를 누른다.", "화면이 말을 듣지 않으면 초시계로 재고, 기록 칸을 눌러 숫자를 넣는다.", "나오기 어려운 학생은 자리에서 누를 것을 말하고 교사가 누른다. 기록 칸을 눌러 [말로 함]을 켜 둔다."] },
    { id: "b", name: "나 화면 재기", min: 4, view: <Page title="나 화면"><Measure app="b" /></Page>,
      say: ["이번에는 다른 두 명이에요. 찾을 책은 똑같아요. 『무지개 고양이』의 첫 글자를 찾아 눌러요. 준비, 시작!", "(끝나면 묻는다.) 무엇이 편했어요? 아쉬운 점도 있었나요?"],
      expect: [{ q: "“벌써 끝났어요?”", a: "“네, 한 번 눌렀더니 나왔어요.”" }, { q: "“ㅁ으로 시작하는 책이 많으면요?”", a: "“정말 좋은 질문이에요! 적어 둘게요.”" }],
      tip: ["ㅁ을 누르면 바로 나온다.", "말한 것을 왼쪽 칸에 적는다. 다 재면 [기록 보기]를 누른다."] },
    { id: "record", name: "우리 반의 기록", min: 3, view: <Page title="우리 반이 잰 시간"><RecordTable /></Page>,
      say: ["우리가 잰 시간이에요. 활동지 1번에 옮겨 써요.", "내 생각과 비슷했나요? 막대를 보고 짝에게 한 문장으로 말해 봐요. ‘가 화면은 나 화면보다 어떻다.’"],
      expect: [{ q: "“가가 훨씬 길어요.”", a: "“어디에서 시간이 걸렸을까요? 다음 장에서 찾아봐요.”" }], tip: ["생각과 다른 기록이 나와도 그대로 쓴다."] },
    { id: "want", name: "왜 불편했을까", min: 3, view: <Page title="무엇을 바랐을까?"><Wanted /></Page>,
      say: ["책을 찾는 3학년 동생이 있어요. 동생은 무엇을 바랐을까요? 말해 보고 열어 봐요.", "도윤이는 왜 퀴즈를 넣었을까요? (덮개를 열고, 단추를 하나씩 누른다.)", "책 찾기는 몇 번째에 있었나요? 필요한 것이 있었는데 왜 불편했을까요?"],
      expect: [{ q: "“맨 뒤에 있어서요.”", a: "“맞아요. 있기만 하면 되는 게 아니었네요.”" }], tip: ["도윤이를 나무라지 않는다. 재미있게 하려던 마음도 말해 준다."] },
    { id: "name", name: "한 번 더 묻기", min: 2, view: <Page title="“잘 움직이네!” 다음에" center><Named /></Page>,
      say: ["“잘 움직이네!” 다음에 무엇을 물으면 좋을까요? (덮개를 연다.) 다 같이 읽어 봐요.", "아까 고른 까닭이 아래에 있어요. 눈으로 본 까닭인가요, 눌러 보고 안 까닭인가요?"],
      expect: [{ q: "“저는 가를 골랐는데 틀렸네요.”", a: "“눌러 보기 전이었으니까 괜찮아요. 눌러 보니 알게 된 거예요.”" }], tip: ["까닭을 자판으로 적지 않았으면 다시 말로 듣는다."] },
    { id: "keep", name: "남길 것과 뺄 것", min: 4, view: <Page title="도윤이를 도와주자"><Sort id="k" size={54} binH={360} bins={[{ id: "in", label: "남길 것" }, { id: "out", label: "뺄 것" }]} cards={[
      { id: "q", text: "오늘의 퀴즈", bin: "out", why: "책을 찾는 일에는 필요 없다. 다른 곳에 두면 된다." },
      { id: "g", text: "학년 고르기", bin: ["in", "out"], why: "학년에 맞는 책을 알려 준다면 남길 수도 있다. 까닭을 듣는다." },
      { id: "c", text: "반 고르기", bin: "out", why: "반이 달라도 책 자리는 같다." },
      { id: "f", text: "책 찾기", bin: "in", why: "꼭 필요하다. 맨 앞으로 옮긴다." },
      { id: "l", text: "첫 글자 누르기", bin: "in", why: "한 번만 누르면 책 자리가 나온다." }]} /></Page>,
      say: ["도윤이가 화면을 고치려고 해요. 선생님이 하나씩 말할게요. 남길 것이면 일어나고, 뺄 것이면 앉아요.", "왜 그렇게 골랐는지 한 명씩 말해 봐요. 말한 사람이 나와서 카드를 옮겨요."],
      expect: [{ q: "“퀴즈는 재미있으니까 남겨요!”", a: "“그럴 수 있어요. 그럼 어디에 두면 덜 불편할까요?”" }], tip: ["학년 고르기는 생각이 갈리는 카드다. 까닭을 말하면 둘 다 받아 준다.", "카드를 누르고 칸을 누른다. [해설 보기]를 켠 뒤 카드를 누르면 해설이 나온다."] },
    { id: "write", name: "활동지 쓰기", min: 5, view: <Page title="혼자 쓰기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 44, padding: "36px 48px" }}>{([["2번", "꼭 필요한 것에 동그라미"], ["3번", "뺄 것 하나와 그 까닭"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 64, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 140, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={48}>반 고르기를 뺀다. 반이 달라도 책은 같은 곳에 있기 때문이다.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={240} cues={[{ left: 60, text: "까닭을 다시 읽어 본다" }]} /></div></Row></Page>,
      say: ["이제 혼자 써요. 4분 줄게요. 2번은 동그라미만 치면 돼요.", "3번은 뺄 것을 하나만 골라요. 책을 찾는 사람을 생각하며 까닭을 한 문장 써요."],
      expect: [{ q: "“퀴즈를 빼면 도윤이가 섭섭할 텐데요.”", a: "“따뜻한 생각이에요. 어디로 옮기면 좋을지 써도 돼요.”" }], tip: ["까닭에 책을 찾는 사람이나 잰 시간이 들어 있으면 잘 쓴 것이다. “필요 없어서”만 썼으면 “누구에게요?”라고 묻는다.", "먼저 끝난 학생은 활동지 맨 아래 칸에 더 편한 화면을 그린다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>“잘 움직이네!” 다음에<br />나는 (<Blank w={600} />) 물어본다.</>} extra={<Memo id="x" h={150} size={48} label="들은 답" />} next="강아지 소개 카드를 다섯 줄로 부탁했다. 그런데 열두 줄이 왔다." />,
      say: ["빈칸을 채워 볼까요? 두 명만 읽어 줘요.", "활동지를 걷을게요.", "([다음]을 눌러 다음 시간 이야기를 보여 준다.)"], expect: [{ q: "“고장이 없는지”", a: "“그건 잘 움직인다는 말이에요. 쓰는 사람에게는 무엇을 물을까요?”" }], tip: ["예시 답: 편해졌는지, 쉬운지, 빨리 찾았는지.", "한 번 더 넘기면 다음 시간 이야기가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필. 활동지는 4장이 끝난 뒤에 나눠 준다.", "수업 전에 6장과 7장을 한 번씩 눌러 본다. 연습한 기록은 [처음부터]로 지운다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 한 명씩만 잰다(3분). 9장과 11장은 빼지 않는다.", "남으면 더 편한 책 찾기 화면을 종이에 그려 본다."] },
    { title: "앉아서 하는 방법", items: ["학생이 “시작, 닫기, 5, 2”처럼 말하고 교사가 누른다. 일어서기 대신 손을 들어도 된다."] },
    { title: "자주 나오는 오해", items: ["“적을수록 좋다.” 꼭 필요한 것까지 빼면 책을 못 찾는다. 누구에게 필요한지 묻는다.", "“가 화면은 나쁘다.” 고장 없이 움직인다. 다만 책을 찾는 사람에게는 오래 걸린다."] },
    { title: "활동지 예시 답", items: ["2번: 책 찾기.", "3번: “오늘의 퀴즈를 뺀다. 급하게 책을 찾는 사람은 기다려야 하기 때문이다.”"] },
    { title: "수업용으로 정한 값", items: ["퀴즈 문제(다리는 네 개, 걷지는 못한다. 나는 누구? 의자), 5학년 2반, 책 자리(책꽂이 맨 위 칸), 3학년 동생은 이 차시에서 정했다.", "두 화면은 칠판에서만 움직이는 연습용이다."] },
  ],
};
export default lesson;
