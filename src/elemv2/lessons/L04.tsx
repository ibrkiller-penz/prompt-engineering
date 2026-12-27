import type { ReactNode } from "react";
import { Blank, Bubble, Btn, Col, Cover, Exit, Flap, Hint, Page, Paper, Pic, Row, Step, T, Timer } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Check, CheckTitle, Corners, CutLines, Find, QS, ReadLines, TagLines } from "../widgets/card12";

const TAP = ["시작 누르기", "오늘의 퀴즈 닫기", "학년 고르기", "반 고르기", "책 찾기"];
function FiveTaps() {
  const [on, setOn] = useBoard<number | null>("pick", null);
  return <Col gap={16} flex="none">{TAP.map((t, i) => <button key={t} type="button" aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)} style={{ height: 104, borderRadius: 10, border: `5px solid ${on === i ? "#1d2b24" : "#8fa398"}`, background: on === i ? "#ffe27a" : "#fff", display: "flex", alignItems: "center", gap: 24, padding: "0 28px", fontSize: 50, fontWeight: 700, textAlign: "left" }}><b className="hv-num">{i + 1}</b>{t}</button>)}</Col>;
}
function Cooler() {
  const [n, setN] = useBoard("n", 0);
  const [spot, setSpot] = useBoard("spot", false);
  return <Row gap={70} align="center" style={{ flex: 1 }}>
    <Col gap={36} flex="0 0 760px">
      <button type="button" disabled={n >= 3} onClick={() => setN(n + 1)} style={{ opacity: 1, height: 330, borderRadius: 24, background: n >= 3 ? "#8fa398" : "var(--unit)", color: "#fff", fontSize: 110, fontWeight: 700 }}>더 멋지게</button>
      <Row gap={20}><Btn disabled={!n} onClick={() => { setN(0); setSpot(false); }}>처음부터</Btn>{n >= 3 && <Btn on={spot} onClick={() => setSpot(!spot)}>{spot ? "콕 집은 말 닫기" : "콕 집어 말하기"}</Btn>}</Row>
    </Col>
    <Col gap={36} style={{ alignItems: "center" }}>
      <Row gap={30}>{[1, 2, 3].map((k) => <span key={k} style={{ width: 200, height: 240, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 170, fontWeight: 700, lineHeight: 1, border: n >= k ? "6px solid #1d2b24" : "5px dashed #9db3a7", background: n >= k ? "#ffe27a" : "transparent" }}>{n >= k ? k : ""}</span>)}</Row>
      <div style={{ minHeight: 210, display: "grid", placeItems: "center" }}>{spot ? <p style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.4, textAlign: "center", background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 10, padding: "20px 44px" }}>두 손을 머리 위에<br />올려 주세요.</p> : n >= 3 && <p style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.4, textAlign: "center" }}>무엇을 바꾸라는<br />말이었을까?</p>}</div>
    </Col>
  </Row>;
}
const CornerFind = () => useStep() >= 1 ? <Find /> : <Corners />;
const PARTS: [string, string, string][] = [["내가 ", "하려던 것", "을 알아들었나"], ["가장 ", "중요한 것", "이 있나"], ["", "부탁하지 않은 것", "이 들어왔나"], ["어디까지 되면 ", "끝", "인가"]];
const Tools = () => <Col gap={26}>{PARTS.map(([a, w, b], i) => <Step key={w} n={i} style={{ display: "flex", alignItems: "center", gap: 36, background: "#fff", borderLeft: `26px solid ${QS[i].c}`, borderRadius: 8, padding: "20px 36px", minHeight: 158 }}><b style={{ fontSize: 88, lineHeight: 1, color: QS[i].c, width: 60 }}>{i + 1}</b><div style={{ fontSize: 60, fontWeight: 700, display: "flex", alignItems: "center", whiteSpace: "pre" }}>{a}<Flap id={"w" + i} label="?" size={60} minH={104} style={{ minWidth: w.length > 6 ? 530 : w.length > 2 ? 330 : 180, padding: "6px 22px", margin: "0 8px", fontWeight: 700 }}>{w}</Flap>{b}</div></Step>)}</Col>;

const ASK: [string, boolean, ReactNode][] = [
  ["더 멋지게 써 줘.", false, "무엇을 바꿀지 모른다."],
  ["짧고 예쁘게 써 줘.", false, "몇 줄이 짧은지, 무엇이 예쁜지 모른다."],
  ["강아지 옷 이야기는 빼 줘.", true, "뺄 것이 분명하다. 3번 질문을 썼다."],
  ["‘살살 불러 주세요’를 맨 위에 써 줘.", true, "살릴 것이 분명하다. 2번 질문을 썼다."],
];
function Asks() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("asks", {});
  return <Col gap={24}>{ASK.map(([t, ok, why], i) => { const o = !!open[i]; return <button key={t} type="button" aria-expanded={o} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ flex: 1, maxHeight: 190, borderRadius: 10, background: "#fff", border: `5px solid ${o ? (ok ? "#1b7355" : "#c93a22") : "#5d7568"}`, padding: "8px 34px", display: "flex", alignItems: "center", gap: 30, textAlign: "left" }}><b className="hv-num" style={{ fontSize: 48 }}>{i + 1}</b><span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 56, lineHeight: 1.3 }}>{t}</b>{o && <span style={{ fontSize: 42, lineHeight: 1.3 }}>{why}</span>}</span>{o && <b style={{ fontSize: 44, color: ok ? "#1b7355" : "#c93a22", whiteSpace: "nowrap" }}>{ok ? "알아듣기 쉽다" : "알 수 없다"}</b>}</button>; })}</Col>;
}

const lesson: Lesson = {
  n: 4,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={4} unit="멈추기" title={<>“더 멋지게” 말고<br />네 가지 질문</>} ask="무엇을 고쳐 달라고 할까?" img="long-card" alt="도윤이 바닥까지 늘어진 긴 카드를 들고 놀란 얼굴을 하고 있다. 옆에 강아지 콩이가 앉아 있다." />,
      say: ["그림 속 도윤이가 깜짝 놀랐어요. 카드가 바닥까지 내려왔네요.", "받은 것이 마음에 안 들 때 뭐라고 말하면 좋을까요? 오늘은 도움이 되는 질문 네 개를 배워요."],
      expect: [{ q: "“다시 해 달라고 해요.”", a: "“다시 하면 무엇이 달라질까요? 오늘 알아봐요.”" }],
      tip: ["옆에 앉은 강아지가 콩이다. 이야기의 주인공이니 이름을 함께 불러 본다."] },
    { id: "recall", name: "지난 시간 되살리기", min: 3, view: <Page title="책 하나 찾는데 다섯 번" sample><Row gap={60} align="center" style={{ flex: 1 }}><Col gap={24}><T size={50} b>도윤이가 정말 하고 싶었던 것은 몇 번일까?</T><FiveTaps /></Col><Col gap={30} flex="0 0 620px"><Pic src="find-book" alt="책꽂이 앞에서 까치발을 들고 책을 찾는 도윤" w={620} /><Hint id="a" label="답 보기" size={48}><b>5번 책 찾기.</b><br />맨 끝에 숨어 있었다.</Hint></Col></Row></Page>,
      say: ["지난 시간에 도서관 책 찾기 화면을 눌러 봤어요. ‘가’ 화면은 다섯 번을 눌러야 했지요. 함께 읽어 봐요. (1번부터 읽는다.)", "『무지개 고양이』를 찾는 도윤이가 정말 하고 싶었던 것은 몇 번일까요? 하나, 둘, 셋 하면 손가락으로 들어요. 하나, 둘, 셋!", "([답 보기]를 누른다.) 5번이에요. 가장 중요한 것이 맨 끝에 숨어 있었어요. 오늘은 글에서 그런 일이 생겨요."],
      expect: [{ q: "“퀴즈도 재미있었어요.”", a: "“재미있지요. 그런데 책을 급히 찾을 때도 필요할까요?”" }],
      tip: ["답은 5번이다. 아이들이 많이 든 번호를 눌러 노랗게 한 다음 [답 보기]를 누른다."] },
    { id: "hands", name: "손을 더 멋지게", min: 2, view: <Page title="두 손을 “더 멋지게” 들어 보세요"><Cooler /></Page>,
      say: ["모두 일어나서 두 손을 들어요. 이제 더 멋지게 들어 보세요. ([더 멋지게]를 누른다.) 아니, 더 멋지게요. (또 누른다.) 더, 더 멋지게! (또 누른다.)", "얼음! 그대로 둘러봐요. 모두 다르지요? 선생님이 무엇을 바꾸라고 했는지 알았나요?", "이번에는 이렇게 말할게요. ([콕 집어 말하기]를 누르고 읽는다.) 다시 둘러봐요. 이제 모두 똑같아요."],
      expect: [{ q: "“어떻게 하라는 거예요?”", a: "“바로 그 마음이에요. 그래도 짐작해서 바꿨지요? AI도 짐작해서 바꿔요.”" }],
      tip: ["말할 때마다 [더 멋지게]를 누른다. 세 번 누르면 물음과 [콕 집어 말하기]가 나온다.", "옆 친구와 팔이 닿지 않게 벌려 선다. 누가 멋진지, 누가 우스운지 뽑지 않는다."] },
    { id: "ask", name: "도윤이의 부탁", min: 2, view: <Page title="도윤이가 부탁했다" sample center><Bubble who="도윤" side="right" size={62}>우리 집 강아지 콩이를 소개하는 카드 써 줘. 다섯 줄로.</Bubble><T size={44} style={{ marginLeft: 116 }}>콩이의 색, 좋아하는 것, 무서워하는 것도 적어 주었다.</T><Flap id="un" label="도윤이가 가장 바란 것" size={66} minH={380}><p style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.45 }}>“콩이는 큰 소리를 무서워하니<br />살살 불러 주세요.”</p></Flap></Page>,
      say: ["도윤이가 선생님과 함께 AI에게 부탁했어요. 말풍선을 같이 읽어 봐요.", "친구들이 콩이를 만나러 오기 전에 줄 카드래요. 콩이의 색, 좋아하는 것, 무서워하는 것도 함께 적어 줬대요. 도윤이가 이 카드에서 가장 알리고 싶은 것은 무엇일까요? (한 명 듣고 덮개를 연다.)", "콩이는 큰 소리를 무서워한대요. 우리도 살살 불러 볼까요? 콩이야!"],
      expect: [{ q: "“저도 강아지 키워요!”", a: "“반가워요. 그 강아지를 만날 때 꼭 알아야 할 것이 있나요?”" }],
      tip: ["작은 소리로 “콩이야” 하고 함께 불러 본다. 이 말이 오늘 끝까지 남아야 한다.", "도윤이는 콩이의 색, 좋아하는 것, 무서워하는 것도 함께 적어 주었다. 그래서 카드에 그 이야기가 나온다."] },
    { id: "long", name: "열두 줄이 왔다", min: 2, view: <Page title="열두 줄이 왔다" sample><ReadLines /></Page>,
      say: ["활동지를 나눠 줄게요. 다섯 줄을 부탁했는데 열두 줄이 왔어요. AI는 줄 수를 말해 줘도 못 맞출 때가 있어요.", "한 줄씩 돌아가며 읽어 봐요. (‘가’부터 누르며 읽는다.)", "이 카드를 그대로 친구들에게 줘도 될까요? 된다 손, 안 된다 손."],
      expect: [{ q: "“글이 좋은데요?”", a: "“맞아요. 그런데 도윤이가 바란 카드인지도 살펴봐요.”" }],
      tip: ["읽는 줄을 누르면 노랗게 바뀐다. 활동지는 여기서 나눠 준다.", "가장 바란 말은 ‘차’, 열째 줄에 있다. 먼저 알려 주지 않는다."] },
    { id: "corners", name: "네 모퉁이에서 찾기", min: 6, steps: 1, view: <Page title="모퉁이마다 질문 하나"><CornerFind /></Page>,
      say: ["“더 멋지게” 대신 쓸 질문 네 개예요. (칸을 하나씩 가리키며 읽는다.) 창가 앞은 1번, 창가 뒤는 2번, 복도 앞은 3번, 복도 뒤는 4번이에요.", "연필과 활동지, 받칠 책을 들고 자기 모퉁이로 걸어가요. 가까운 자리의 친구들끼리 한 모둠이에요.", "([다음]을 누른다.) 3분 동안 줄을 찾아 활동지에 동그라미해요. 1번은 콩이 이야기가 아닌 줄, 2번은 도윤이가 가장 바란 줄, 3번은 도윤이가 말한 적 없는 자랑, 광고, 건강 이야기 줄이에요. 앞에 나올 친구도 한 명 정해요.", "4번 모둠은 줄을 찾지 않아요. 무엇이 되면 “다 됐다!”라고 할지 정해요. 정했으면 활동지 3번에 쓸 부탁도 미리 생각해 둬요. 시작! ([시작]을 누른다.)"],
      expect: [{ q: "“4번은 뭘 해요?”", a: "“도윤이가 카드를 보고 ‘됐다!’ 하려면 무엇이 있어야 할까요?”" }, { q: "“다 필요한 것 같아요.”", a: "“콩이 이야기인 줄부터 찾아볼까요?”" }],
      tip: ["칸을 누르면 질문이 크게 뜬다. 다시 누르면 네 칸으로 돌아온다.", "돌아다니며 “어느 줄이에요?” 하고만 묻는다. 답의 예는 다음 장 도움말에 있다.", "움직이기 어려우면 자리에 앉은 채 줄마다 번호를 맡긴다."] },
    { id: "tag", name: "색 붙이기", min: 5, view: <Page title="이 줄이에요!"><TagLines /></Page>,
      say: ["모퉁이에 선 채로 해요. 1번부터 한 명씩 나와서 자기 색을 누르고, 찾은 줄을 눌러요. 까닭도 한마디 해 주세요.", "생각이 다른 친구는 손을 들고 말해요. 둘 다 붙여 두어도 괜찮아요.", "4번 모둠은 무엇이 되면 끝이라고 정했나요? 큰 소리로 말해 주세요. 다 했으면 자리로 돌아가요."],
      expect: [{ q: "“‘바’는 콩이 이야기인데 이상해요.”", a: "“도윤이가 가장 똑똑하다고 말한 적이 있나요? AI가 지어낸 자랑일 수 있어요.”" }],
      tip: ["색을 누르고 줄을 누르면 숫자가 붙는다. 또 누르면 떨어진다.", "1번 예: 반만 알아들었다. 다, 마, 타는 콩이가 아니라 모든 강아지 이야기다. 사와 자를 골라도 맞다.", "2번 예: 있다. ‘차’다. 그런데 열째 줄이라 못 보고 지나치기 쉽다.", "3번 예: 들어왔다. 사(산책), 자(강아지 옷). 바(가장 똑똑하다)도 도윤이가 말한 적이 없다.", "4번 예: 다섯 줄이고, 살살 불러 달라는 말이 있으면 끝.", "까닭을 말하면 예와 달라도 받아 준다."] },
    { id: "cut", name: "다섯 줄로 줄이기", min: 5, view: <CutLines />,
      say: ["이제 다섯 줄만 남겨요. 빼고 싶은 줄을 하나 말해 줄 사람? (글자를 듣고 그 줄을 짚는다.) 이 줄이에요. 빼자는 사람은 일어서고, 남기자는 사람은 앉아요. 하나, 둘, 셋!", "왜 빼고 싶은지 한마디 하고, 나와서 눌러 줘요.", "다섯 줄이 될 때까지 해요. 마음이 바뀌면 다시 넣어도 돼요."],
      expect: [{ q: "“‘나’랑 ‘라’ 중에 뭘 빼요?”", a: "“정해진 답은 없어요. 콩이를 처음 만나는 친구에게 무엇이 더 도움이 될까요?”" }, { q: "“‘차’를 빼요.”", a: "“도윤이가 가장 바란 것이 무엇이었지요? 그래도 빼고 싶으면 빼 보고, 다음 장에서 살펴봐요.”" }],
      tip: ["두 줄은 하나씩 뺀다. 그다음에는 색 1번이나 3번이 붙은 줄을 묶어서 “이 줄들은 한꺼번에 뺄까요?” 하고 묻는다. 그래야 5분에 끝난다.", "줄을 누르거나 끌면 뺀 줄 칸으로 간다. 뺀 줄을 누르면 돌아온다.", "모두 일곱 줄을 뺀다.", "답은 여러 가지다. ‘차’가 있고 나머지가 콩이 이야기(가, 나, 라, 아, 카)면 된다. ‘바’를 남겼으면 도윤이가 한 말인지 묻는다. 예: 가 나 라 아 차 / 나 라 아 차 카 / 가 나 라 차 카.", "‘차’가 빠져도 교사가 먼저 말하지 않는다. 다음 장에서 아이들이 찾는다."] },
    { id: "check", name: "정말 다 됐을까?", min: 2, view: <Page title={<CheckTitle />}><Check /></Page>,
      say: ["줄 수만 맞으면 끝일까요? 우리가 남긴 카드를 함께 읽어 봐요.", "세 가지를 살펴봐요. 다섯 줄인가요? 가장 바란 말이 있나요? 콩이 이야기만 있나요? 맞으면 두 팔로 동그라미, 아니면 가위표를 해요. (답한 뒤 칸을 하나씩 누른다.)", "고칠 것이 있으면 앞 장으로 가서 바꿔요."],
      expect: [{ q: "가장 바란 말이 빠졌을 때", a: "“짧아졌지만 가장 중요한 것이 사라졌네요. 어느 줄과 바꿀까요?”" }],
      tip: ["앞 장에서 남긴 줄이 그대로 나온다. 칸을 누르면 맞는지 알려 준다.", "고치려면 ◀로 앞 장에 가서 줄을 옮긴다."] },
    { id: "tools", name: "네 가지 질문", min: 2, steps: 3, view: <Page title="네 가지 질문"><Tools /></Page>,
      say: ["방금 우리가 쓴 질문이에요. 물음표에 들어갈 말을 다 함께 말해 봐요. (덮개를 열고 [다음]을 누른다.)", "AI가 쓴 글에도, 내가 쓴 글에도, 친구와 만든 것에도 쓸 수 있어요."],
      expect: [{ q: "“네 개를 다 외워요?”", a: "“외우지 않아도 돼요. 급하면 2번부터 봐요.”" }],
      tip: ["[다음]을 누르면 한 줄씩 나온다. 숨은 말은 하려던 것, 중요한 것, 부탁하지 않은 것, 끝.", "그 질문을 맡았던 모둠이 큰 소리로 읽는다."] },
    { id: "again", name: "알아듣기 쉬운 부탁", min: 2, view: <Page title="바로 고칠 수 있는 부탁은?" sample><Asks /></Page>,
      say: ["도윤이가 선생님과 다시 부탁하려고 해요. 듣고 바로 고칠 수 있으면 엄지를 위로, 모르겠으면 엄지를 아래로 해요.", "(1번부터 읽고 엄지를 본 다음 줄을 누른다.) 3번과 4번은 무엇을 할지 바로 알 수 있어요."],
      expect: [{ q: "“2번도 쉬운데요?”", a: "“짧게는 몇 줄일까요? 짝과 동시에 말해 봐요. 다르지요?”" }],
      tip: ["줄을 누르면 해설이 열린다. 1번과 2번은 알 수 없고, 3번과 4번은 알아듣기 쉽다."] },
    { id: "write", name: "활동지 쓰기", min: 5, view: <Page title="콕 집어 부탁하기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 40, padding: "36px 48px" }}>{([["2번", "뺄 줄 하나, 꼭 남길 줄 하나"], ["3번", "“더 멋지게”를 콕 집어 바꾸기"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 58, lineHeight: 1.35, fontWeight: 700 }}><b style={{ flex: "none", minWidth: 120, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={50}>산책 이야기는 빼 줘.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={240} cues={[{ left: 60, text: "짝과 바꿔 읽기" }]} /></div></Row></Page>,
      say: ["활동지 2번과 3번을 써요. 2번은 뺄 줄과 꼭 남길 줄의 글자를 하나씩 쓰면 돼요.", "3번은 “더 멋지게 써 줘”를 콕 집은 부탁으로 바꿔요. 칠판에 나온 부탁과 다른 것을 한 문장만 써요. 4분 줄게요. ([시작]을 누른다.)", "다 쓴 친구는 짝과 바꿔 읽어요. 바로 고칠 수 있으면 별을 그려 주세요."],
      expect: [{ q: "“뭐라고 써야 할지 모르겠어요.”", a: "“뺄 줄을 하나 골랐지요? 그 줄을 빼 달라고 써 보세요.”" }],
      tip: ["설명 1분, 쓰기 4분이다.", "잘 쓴 답: 무엇을 빼거나 넣을지 바로 알 수 있다. “강아지가 많다는 줄은 빼 줘.”", "더 고칠 답: “예쁘게 해 줘.” “무엇을 바꾸면 예뻐질까요?” 하고 묻는다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 2, view: <Exit q={<>네 가지 질문 가운데<br />내가 꼭 써 보고 싶은 것은 (<Blank w={90} />)번이다.</>} extra={<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>{QS.map((q, i) => <p key={q.q} style={{ background: q.c, color: "#fff", borderRadius: 8, padding: "12px 26px", fontSize: 48, fontWeight: 700 }}>{i + 1} &nbsp;{q.q}</p>)}</div>} after="“더 멋지게” 말고, 고칠 곳을 콕 집는다." next="“과자 조금만 줘.” 조금은 몇 개일까?" />,
      say: ["활동지 4번에 번호를 하나 골라 동그라미해요. 까닭을 말해 줄 친구 두 명?", "([다음]을 눌러 오늘의 한 문장을 함께 읽는다.)", "([다음]을 누른다.) 다음 시간에는 과자 이야기를 해요. 활동지는 걷을게요."],
      expect: [{ q: "“2번이요. 맨날 까먹어서요.”", a: "“까닭까지 말해 줬네요. 가장 중요한 것부터 보면 돼요.”" }],
      tip: ["정답은 없다. 번호와 까닭이 이어지면 된다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필. 네 모퉁이로 걸어갈 수 있게 통로를 비워 둔다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 11장을 건너뛰고, 8장에서 여러 줄을 한꺼번에 뺀다. 6장과 9장은 빼지 않는다.", "남으면 남긴 다섯 줄의 차례를 바꿔 읽어 본다. ‘차’가 맨 위에 오면 어떤지 이야기한다."] },
    { title: "앉아서 하는 방법", items: ["모퉁이 대신 줄마다 질문을 맡긴다. 일어서기는 손 들기로 바꾼다."] },
    { title: "자주 나오는 오해", items: ["“짧으면 좋은 글이다.” 다섯 줄이어도 가장 중요한 말이 빠질 수 있다(9장).", "“AI가 줄 수를 틀렸으니 나쁘다.” 줄 수가 어긋나는 일은 흔하다. 그래서 받은 다음에 살핀다."] },
    { title: "활동지 예시 답", items: ["1번: 모퉁이마다 다르다. 7장 도움말의 예를 본다.", "2번: 뺄 줄 ‘자’, 꼭 남길 줄 ‘차’. 뺄 줄은 까닭을 말할 수 있으면 다른 줄도 된다. 꼭 남길 줄은 ‘차’다.", "3번: “콩이 이야기가 아닌 줄은 빼 줘.” / “다섯 줄로 줄여 줘.” 11장 칠판에 나온 부탁과 달라야 한다."] },
    { title: "조심할 점", items: ["강아지를 무서워하는 아이도 있다. “강아지를 좋아해야 한다”고 말하지 않는다. 집에서 AI를 써 보라는 숙제는 내지 않는다."] },
    { title: "사실 확인", items: ["콩이와 카드의 글은 수업용으로 만든 예시다. 바깥 사실이나 통계를 쓰지 않았다. 확인일 2026-12-23."] },
  ],
};
export default lesson;
