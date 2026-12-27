import { useBoard, useStep } from "../../highv2/store";
import { Blank, Btn, Col, Cover, Exit, Flap, Memo, Page, Paper, Pic, Row, Steps, T, Talk, Timer, Vote } from "../../highv2/kit";
import { Count321, VoteRows } from "../../highv2/widgets/bits567";
import { ClassRuler, PlainRuler } from "../widgets/ClassRuler";
import type { Lesson } from "../../highv2/types";

function Asked() {
  const on = useStep() >= 3;
  return (
    <Row gap={50} style={{ flex: 1, minHeight: 0 }}>
      <Col flex="0 0 800px" style={{ justifyContent: "center" }}><Talk size={56} right={["하늘"]} lines={[{ who: "하늘", text: "내 기사 좀 봐 줘." }, { who: "도윤", text: <>응! (그림을 본다)<br />그림이 예쁘다!</> }, { who: "하늘", text: "…글은?" }]} /></Col>
      <Col gap={22}>{on && <><Vote id="did" options={["들어줬다", "안 들어줬다"]} size={48} /><Flap id="wanted" label="하늘이가 궁금했던 것" minH={150} size={50}><b>글이 알아듣기 쉬운지</b></Flap></>}</Col>
    </Row>
  );
}
function Later() {
  if (useStep() >= 1) return <ClassRuler k="later" side="cookie" h={560} />;
  return (
    <Row gap={60} align="center" style={{ flex: 1 }}>
      <Col gap={50}><T size={72} b>몇 분 뒤에 놀 수 있을까?</T><Paper style={{ padding: "40px 30px" }}><PlainRuler k="later" /></Paper><T size={50}>활동지 2번에 숫자로 쓰세요.</T></Col>
      <Col flex="0 0 600px" gap={36}><Timer id="m" sec={15} size={150} /><div style={{ background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 10, padding: "24px 34px", fontSize: 48, fontWeight: 700, lineHeight: 1.5 }}>창가는 0분<br />가운데는 30분<br />복도는 60분</div></Col>
    </Row>
  );
}
const GAME = [
  { who: "창가 쪽", ask: "책상 좀 깨끗하게 해 줘.", mean: ["책 정리하기", "쓰레기 버리기", "닦기", "내가 정한 뜻"] },
  { who: "복도 쪽", ask: "카드 좀 예쁘게 꾸며 줘.", mean: ["색 많이 쓰기", "꽃 그리기", "글씨 또박또박", "내가 정한 뜻"] },
];
function Pairs() {
  const [r, setR] = useBoard("round", 0);
  const g = GAME[r];
  return (
    <Row gap={50} style={{ flex: 1, minHeight: 0 }}>
      <Col gap={36} style={{ justifyContent: "center" }}>
        <p style={{ fontSize: 58, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 30px", whiteSpace: "nowrap" }}>“내가 알아들은 건 ~야. 맞아?”</p>
        <Steps size={52} items={["뜻을 골라 몰래 동그라미", "화면의 말로만 부탁한다", "짝이 알아들은 뜻을 말한다", "“맞아!”가 나오면 둘이 만세"]} />
      </Col>
      <Col flex="0 0 780px" gap={20}>
        <Row gap={16}>{["첫째 판", "둘째 판"].map((l, i) => <Btn key={l} on={r === i} style={{ flex: 1, fontSize: 44 }} onClick={() => setR(i)}>{l}</Btn>)}</Row>
        <div style={{ background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "12px 30px" }}><p style={{ fontSize: 38 }}>{g.who}이 부탁한다</p><p style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.35, whiteSpace: "nowrap" }}>“{g.ask}”</p></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{g.mean.map((m, i) => <p key={m} style={{ fontSize: 42, fontWeight: 700, background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "10px 16px", whiteSpace: "nowrap" }}>{["①", "②", "③", "④"][i]} {m}</p>)}</div>
        <Timer key={r} id={`pair${r}`} sec={120} size={110} />
      </Col>
    </Row>
  );
}
const SPOTS = [
  { k: "topic", t: "도서관", bad: false, why: "도서관은 맞다." },
  { k: "way", t: "새 책을 소개하는", bad: true, why: "하늘이는 까닭을 묻고 싶다." },
  { k: "grade", t: "6학년", bad: true, why: "하늘이는 5학년이다." },
  { k: "kind", t: "기사", bad: false, why: "기사는 맞다." },
];
function Fix() {
  const step = useStep();
  const [hit, setHit] = useBoard<Record<string, boolean>>("hit", {});
  const [last, setLast] = useBoard<string | null>("last", null);
  const sp = (k: string) => { const s = SPOTS.find((x) => x.k === k)!, on = hit[k];
    return <button type="button" aria-pressed={!!on} onClick={() => { setHit((p) => ({ ...p, [k]: !p[k] })); setLast(k); }} style={{ display: "inline", fontWeight: 700, padding: "6px 14px", borderRadius: 8, lineHeight: 1.6, border: `4px ${on ? "solid" : "dashed"} ${on ? (s.bad ? "#c93a22" : "#1b7355") : "#8199ae"}`, background: on ? (s.bad ? "#ffd9d0" : "#dcefe4") : "#fff", textDecorationLine: on && s.bad ? "line-through" : "none", textDecorationThickness: 5 }}>{s.t}</button>; };
  const lines = [
    { who: "하늘", t: <>도서관 기사에 쓸 질문을 다듬고 싶어요. 먼저 되말해 주세요.</> },
    { who: "AI", t: <>제가 알아들은 건 이래요. {sp("topic")}의 {sp("way")} {sp("grade")} <span style={{ whiteSpace: "nowrap" }}>{sp("kind")}예요.</span> 맞나요?</> },
    { who: "하늘", t: <>두 군데가 달라요. 왜 잘 안 가는지 묻는 기사예요. 우리는 5학년이에요.</> },
    { who: "AI", t: <>5학년이 왜 도서관에 잘 안 가는지 묻는 기사군요. 맞나요?</> },
    { who: "하늘", t: <>맞아요!</> },
  ];
  const shown = Math.min(4, step), cur = SPOTS.find((s) => s.k === last), found = SPOTS.filter((s) => s.bad && hit[s.k]).length;
  return <>
    <div className="hv-talk" style={{ gap: 14, flex: 1, justifyContent: shown < 2 ? "center" : "flex-start" }}>{lines.map((l, i) => {
      if (i > shown) return null;
      return <div key={i} className={`hv-bubble ${l.who === "AI" ? "ai left" : "right"}`} style={{ maxWidth: "96%" }}><b>{l.who}</b><p style={{ fontSize: 44, padding: "10px 26px" }}>{l.t}</p></div>;
    })}</div>
    {step >= 1 && <div style={{ minHeight: 100, display: "flex", alignItems: "center", gap: 30, background: step >= 5 ? "#17402f" : "#fff", color: step >= 5 ? "#fff" : undefined, borderRadius: 8, border: "2px solid #bccdc3", padding: "10px 34px", fontSize: 48, fontWeight: 700 }}>
      {step >= 5 ? <span>쓰기 전에 두 군데를 고쳤다</span> : step > 1 ? <span>찾은 곳 {found} / 2</span> : <><span style={{ flex: "none" }}>다른 곳을 누른다. {found} / 2</span>{cur && hit[cur.k] && <span style={{ color: cur.bad ? "#c93a22" : "#1b7355" }}>{cur.why}</span>}</>}
    </div>}
  </>;
}

const lesson: Lesson = {
  n: 5,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={5} unit="맞추기" title={<>“조금만”은<br />몇 개일까</>} ask="같은 말이면 같은 뜻일까?" img="cookies" alt="과자 접시를 앞에 두고 하늘과 도윤이 서로 다른 손가락 수를 펴 보인다." />,
      say: ["그림 속 하늘이와 도윤이를 봐요. 둘 다 “조금만”이라고 했는데 편 손가락이 달라요.", "오늘은 우리 반도 해 볼 거예요. 옆 친구 답은 보지 않기로 약속해요. (활동지를 나눠 준다.) 이름부터 써 주세요."],
      expect: [{ q: "“도윤이는 욕심쟁이예요.”", a: "“도윤이에게는 그만큼이 조금일 수도 있어요.”" }] },
    { id: "last", name: "지난 시간 되살리기", min: 3, view: <Page title="“카드를 더 멋지게 써 줘”"><Row gap={44} align="center"><div style={{ flex: "none", width: 360, aspectRatio: "3/2" }}><Pic src="long-card" alt="바닥까지 늘어진 카드를 든 도윤과 강아지 콩이" w={360} /></div><Col gap={20}><T size={50} b>콕 집어 바꾸면?</T><Memo id="better" h={150} size={48} label="들은 답" /></Col><Timer id="p" sec={30} size={130} label="짝에게 30초" /></Row>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>{["내가 하려던 것을 알아들었나", "가장 중요한 것이 있나", "부탁하지 않은 것이 들어왔나", "어디까지 되면 끝인가"].map((t, i) => <Flap key={t} id={`q${i}`} label={`네 가지 질문 ${i + 1}`} size={50}><p><b className="hv-num">{i + 1}</b> {t}</p></Flap>)}</div></Page>,
      say: ["지난 시간에 콩이 카드를 다섯 줄로 줄였지요. “더 멋지게 써 줘”를 어떻게 바꿔 말하면 좋을까요? 짝에게 30초 동안 말해요. ([시작]을 누른다.)", "두 명만 들려주세요. (화면에 적는다.)", "(덮개 네 개를 연다.) 지난 시간의 네 가지 질문이에요. 다 함께 읽어요."],
      expect: [{ q: "“짧게 써 줘요.”", a: "“몇 줄로 하면 짧을까요? 숫자를 넣어 봐요.”" }],
      tip: ["예시 답: “강아지 옷 이야기는 빼 줘.” / “살살 불러 달라는 말을 맨 위에 써 줘.” / “다섯 줄로 줄여 줘.”", "네 질문은 말하게 하지 않는다. 덮개를 바로 열고 함께 읽는다."] },
    { id: "asked", name: "하늘이의 부탁", min: 3, steps: 3, view: <Page title="도윤이는 부탁을 들어준 걸까?" sample><Asked /></Page>,
      say: ["하늘이가 신문에 낼 기사를 쓰고 있어요. 도윤이에게 봐 달라고 했어요. ([다음]을 눌러 한 줄씩 읽는다.)", "도윤이는 부탁을 들어준 걸까요? 들어줬다고 생각하면 일어서요. 이제 안 들어줬다고 생각하는 친구가 일어서요. (수를 넣는다.)", "(덮개를 연다.) 하늘이는 글이 알아듣기 쉬운지 궁금했대요. 그 말을 했나요? 둘 다 잘못한 게 아니에요. 같은 말을 다르게 알아들었어요."],
      expect: [{ q: "“하늘이가 글이라고 말했어야죠.”", a: "“그럴 수 있어요. 그런데 하늘이는 말했다고 생각했어요. 왜 그럴까요?”" }],
      tip: ["[다음]마다 말이 하나씩 나오고, 세 번째에 투표가 나온다.", "정답은 없다. 누구 잘못인지 정하지 않는다."] },
    { id: "cookie", name: "과자 조금만 줘", min: 2, view: <Page title="“과자 조금만 줘.”"><Row gap={60} align="center" style={{ flex: 1 }}><Col gap={50}><T size={80} b>몇 개를 줄까?</T><Paper style={{ padding: "50px 30px 20px" }}><PlainRuler k="cookie" /></Paper><T size={50}>활동지 1번에 말없이 점을 찍으세요.</T></Col><Col flex="0 0 600px" gap={26}><Timer id="h" sec={15} size={150} /><Count321 h={250} /></Col></Row></Page>,
      say: ["친구가 “과자 조금만 줘” 했어요. 손바닥에 올라가는 작은 과자예요. 몇 개를 줄까요?", "말하지 말고 활동지 1번 눈금에 점을 찍어요. 15초예요. ([시작]을 누른다.)", "([셋, 둘, 하나]를 누른다.) 손가락으로 몇 개인지 들어요. 열 개가 넘으면 두 손을 다 펴고 일어서요. 그대로 둘러봐요!"],
      expect: [{ q: "“어떤 과자예요?”", a: "“좋은 질문이에요. 그것도 말에는 안 들어 있었지요. 작은 과자라고 해 볼게요.”" }],
      tip: ["‘들기!’가 뜨면 다 함께 든다. 0개는 주먹이다."] },
    { id: "ruler", name: "우리 반의 “조금만”", min: 4, view: <Page title="우리 반의 “조금만”"><T size={48}>0개에서 20개까지. 이름은 쓰지 않는다.</T><ClassRuler k="cookie" h={490} /></Page>,
      say: ["여섯 명이 나와서 활동지에 찍은 자리를 그대로 눌러요. 이름은 쓰지 않아요.", "앉아 있는 친구들은 손을 들어요. 한 개, 손! 두 개, 손! (수로 넣는다.)", "([점 찍기로]를 누르고 [가장 먼 두 점]을 누른다.) 가장 적은 점과 가장 많은 점이 이만큼 떨어져 있어요. 모두 똑같이 “조금만”을 들었는데요!"],
      expect: [{ q: "“몇 개가 맞아요?”", a: "“정답은 과자를 달라고 한 친구 마음속에만 있어요. 그래서 물어봐야 해요.”" }, { q: "점이 한곳에 모이면", a: "“우리 반은 비슷하네요. 다음 말도 그런지 봐요.”" }],
      tip: ["눈금의 자리를 누르면 점이 찍힌다. 잘못 찍으면 [방금 점 지우기]를 누른다.", "나머지는 [수로 넣기]를 켜고 자리를 누른 다음 손든 수를 더한다. 먼저 나온 여섯 명의 점은 이미 들어 있다. 수를 다 넣었으면 [점 찍기로]를 눌러 돌아온다. 그래야 [가장 먼 두 점]이 보인다.", "많이 먹는다고 놀리지 않게 한다. 어느 점이 맞는지 가리지 않는다."] },
    { id: "later", name: "조금만 이따가", min: 4, steps: 1, view: <Page title="“조금만 이따가 놀자.”"><Later /></Page>,
      say: ["친구가 “조금만 이따가 놀자” 했어요. 몇 분 뒤일까요? 활동지 2번에 숫자로 써요. 15초예요.", "이제 교실이 눈금이에요. 창가 벽이 0분, 가운데가 30분, 복도 벽이 60분이에요. 내가 쓴 자리로 걸어가요.", "옆 친구와 숫자를 견주어 봐요. ([다음]을 누른다.) 양쪽 끝과 가운데에서 두 명씩 나와 점을 찍어요. 다른 친구들은 자리로 돌아가요.", "([가장 먼 두 점], [앞의 눈금과 나란히]를 누른다.) 두 말 모두 이렇게 갈렸어요."],
      expect: [{ q: "“누가 말했는지에 따라 달라요.”", a: "“맞아요. 늘 늦는 친구라면 더 길겠지요. 그런데 그 말은 안 들어 있었어요.”" }],
      tip: ["눈금은 5분씩이다. 3분은 5분 자리, 1분은 0분 자리처럼 가까운 곳에 찍는다. 60분이 넘으면 60에 찍는다.", "움직이기 어려우면 자리에서 일어섰다가 자기 분이 불릴 때 앉는다.", "두 눈금은 하나는 개수, 하나는 시간이다. 어느 쪽이 더 넓은지는 견주지 않는다."] },
    { id: "answers", name: "안심되는 대답", min: 3, view: <Page title="무엇을 볼지 바로 알 수 있는 말은?"><VoteRows id="ans" cols={["손든 수"]} cardW={820} size={50} gap={26} rows={[
      { t: "“응, 봐 줄게!”", verdict: "알 수 없다.", why: "무엇을 볼지 말하지 않았다." },
      { t: "“기사를 봐 달라는 거지?”", verdict: "알 수 없다.", why: "들은 말을 그대로 따라 했다." },
      { t: "“글이 알아듣기 쉬운지 봐 달라는 거지? 맞아?”", verdict: "알 수 있다.", why: "무엇을 볼지 말했다. 틀리면 바로 고쳐 준다." }]} /></Page>,
      say: ["아까 하늘이가 “내 기사 좀 봐 줘” 했지요. 도윤이가 이렇게 대답했다면 어땠을까요? (셋을 읽는다.)", "도윤이가 무엇을 볼지 바로 알 수 있는 말은 몇 번일까요? 하나, 둘, 셋 하면 손가락으로 들어요.", "(수를 넣고 [해설]을 연다.) 3번이에요. 무엇을 볼지 말했으니까 틀리면 바로 고쳐 줄 수 있어요."],
      expect: [{ q: "“2번도 물어본 거예요.”", a: "“하늘이가 ‘응’ 하면 도윤이는 무엇을 볼까요? 또 그림만 볼 수도 있어요.”" }],
      tip: ["답은 3번이다. ‘무엇을 볼지’가 들어 있는지만 본다."] },
    { id: "pairs", name: "짝과 되말하기", min: 7, steps: 4, view: <Page title="“알겠어”는 쓸 수 없어요"><Pairs /></Page>,
      say: ["짝과 놀이를 해요. “알겠어”는 쓸 수 없어요. 대신 이렇게 말해요. “내가 알아들은 건 무엇무엇이야. 맞아?” ([다음]을 누르며 차례를 읽는다.)", "첫째 판은 창가 쪽이 부탁해요. 활동지 3번에서 뜻을 하나 골라 몰래 동그라미해요. 3번의 넷째 칸이 비어 있지요? 거기에 다른 뜻을 써도 돼요. 다 골랐으면 손으로 가리고 부탁해요.", "“아니야”가 나와도 괜찮아요. 다시 말하면 돼요. 2분이에요. ([시작]을 누른다.)", "([둘째 판]을 누른다.) 이번에는 복도 쪽이 부탁해요."],
      expect: [{ q: "“그냥 물어보면 안 돼요?”", a: "“물어봐도 좋아요. 오늘은 내가 알아들은 것을 먼저 말하고 ‘맞아?’를 붙여 봐요.”" }, { q: "“한 번에 맞혔어요!”", a: "“그럼 ④에 새 뜻을 써서 한 번 더 해 봐요.”" }],
      tip: ["한 판에 2분, 설명과 정리에 3분이다. 세 명이면 한 명은 “알겠어”가 나오는지 듣는다.", "들은 말을 따라 하기만 하면 “그 말을 듣고 짝이 ‘아니야’ 할 수 있을까요?” 하고 묻는다.", "빨리 맞힌 짝을 칭찬하기보다 “아니야” 다음에 고쳐 말한 짝을 소개한다."] },
    { id: "name", name: "이름은 되말하기", min: 2, view: <Page title="방금 한 일에 이름을 붙이면?"><Flap id="n1" label="이름 열기" size={70} style={{ flex: 1 }}><p><b style={{ fontSize: 180, lineHeight: 1.4, color: "var(--unit)" }}>되말하기</b><br /><span style={{ fontSize: 64 }}>내가 알아들은 뜻을 말하고, 맞는지 묻는다.</span></p></Flap></Page>,
      say: ["방금 한 일의 이름은 무엇일까요? (한두 명 듣고 덮개를 연다.) 되말하기예요. 함께 말해 봐요. 되말하기!", "김밥집에서 “김밥 두 줄 맞지요?” 하고 다시 말해 주는 것과 같아요. 들은 말을 똑같이 따라 하는 것과는 달라요."],
      expect: [{ q: "“앵무새 같아요.”", a: "“앵무새는 들은 말만 해요. 되말하기는 내가 알아들은 뜻을 말해요.”" }],
      tip: ["이름은 하나만 기억하면 된다. 다음 시간에도 다시 쓴다."] },
    { id: "fix", name: "AI에게도 되말하라고 하기", min: 3, steps: 5, view: <Page title="AI가 먼저 되말했다" sample><Fix /></Page>,
      say: ["되말하기는 AI에게도 시킬 수 있어요. 하늘이가 선생님과 함께 이렇게 부탁했어요. (읽고 [다음]을 한 번만 누른다.)", "하늘이의 질문은 “왜 우리는 학교 도서관에 잘 안 갈까?”예요. 하늘이는 5학년이고요. AI의 말에서 다른 곳 두 군데를 찾아 눌러 주세요.", "([다음]을 누르며 나머지를 읽는다.) 먼저 되말하게 했더니 쓰기 전에 고칠 수 있었어요."],
      expect: [{ q: "“AI가 바보예요.”", a: "“하늘이의 부탁에 5학년이라는 말이 있었나요? 없으니까 AI가 짐작했어요.”" }],
      tip: ["[다음]을 한 번 누르고 멈춘다. 다른 곳은 “새 책을 소개하는”과 “6학년”이다.", "대화는 수업용으로 만든 예시다. 이 차시에서 하늘이는 질문을 다듬는 데만 AI를 쓴다. 기사는 직접 쓴다."] },
    { id: "write", name: "활동지 쓰기", min: 5, view: <Page title="뜻이 다르게 두 번 되말하기"><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={34}><p style={{ fontSize: 62, fontWeight: 700, background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "20px 34px" }}>“운동장에서 재미있게 놀자!”</p>{["㉮", "㉯"].map((x) => <p key={x} style={{ fontSize: 52, background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: "26px 28px", whiteSpace: "nowrap" }}>{x} 내가 알아들은 건 <Blank w={300} /> 맞아?</p>)}<T size={48}>예: 공으로 노는 거야. 맞아?</T></Col><Timer id="w" sec={240} cues={[{ left: 60, text: "짝에게 읽어 주기" }]} /></Row></Page>,
      say: ["활동지 4번이에요. 친구가 “운동장에서 재미있게 놀자!” 했어요. 무엇을 하자는 걸까요? 뜻이 다르게 두 번 되말해요.", "화면의 예시와 다른 것을 써요. 4분이에요. ([시작]을 누른다.) 다 쓴 친구는 짝에게 읽어 주세요."],
      expect: [{ q: "“두 번째가 생각 안 나요.”", a: "“누구와 놀까요? 무엇을 가지고 놀까요? 하나를 바꿔 봐요.”" }],
      tip: ["설명 1분, 쓰기 4분이다. 한 문장만 써도 괜찮다.", "잘 쓴 답: 두 문장을 들은 사람이 서로 다른 놀이를 하게 된다. “그네를 타는 거야. 맞아?” / “다 같이 술래잡기를 하는 거야. 맞아?”", "더 고칠 답: “신나게 노는 거야. 맞아?” “무엇을 하면 신날까요?” 하고 묻는다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 2, view: <Exit q={<>친구가 “알겠어”라고만 하면, 나는 이렇게 묻겠다.<br /><Blank w={1200} /></>} after="같은 말도 뜻은 물어봐야 안다." next="우리 반이 AI가 된다. 스무 번만 물을 수 있다." />,
      say: ["부탁했는데 친구가 “알겠어”라고만 하면 뭐라고 물을까요? 활동지 5번에 한 줄 써요. 1분이에요.", "두 명이 읽어 주세요. ([다음]을 눌러 오늘의 한 문장을 함께 읽는다.)", "([다음]을 누른다.) 다음 시간에는 도윤 역할을 할 친구가 한 명 필요해요. 활동지는 걷을게요."],
      expect: [{ q: "“진짜 알겠어?”라고 쓴 아이", a: "“그러면 친구가 ‘응’ 하겠지요? 무엇을 할지 말하게 하려면 어떻게 물을까요?”" }],
      tip: ["예시 답: “뭘 할 건지 말해 줄래?” / “어떻게 알아들었어?”"] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필. 6장에서 창가부터 복도까지 걸을 수 있게 앞쪽을 비워 둔다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장을 말로만 하고, 8장은 한 판만 한다. 11장은 남긴다.", "남으면 8장에서 부탁을 하나 더 한다. “교실 좀 조용히 시켜 줘.”"] },
    { title: "앉아서 하는 방법", items: ["6장의 걸어가기는 손을 들고 있다가 자기 분이 불리면 내리는 것으로 바꾼다."] },
    { title: "자주 나오는 오해", items: ["“되말하기는 따라 말하기다.” 따라 하면 숨은 뜻이 그대로 숨는다.", "“되말하기가 맞으면 내용도 맞다.” 뜻이 통했는지만 안다. 진짜인지는 9차시에 찾아본다."] },
    { title: "조심할 점", items: ["과자를 많이 고른 아이나 적게 고른 아이를 놀리지 않게 한다. 진짜 과자는 나눠 주지 않는다. 먹으면 안 되는 음식이 있는 아이가 있을 수 있다.", "집에서 AI를 써 보라는 숙제는 내지 않는다."] },
    { title: "사실 확인", items: ["이야기와 대화는 수업용으로 만든 예시다. 눈금의 값은 그날 우리 반의 답이다. “보통은 몇 개”라고 말하지 않는다. 확인일 2026-12-23."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 12장까지 마치고 시간이 남을 때 한다. 꼭 하고 싶으면 7장을 빼고 10장 바로 뒤에 한다.", "교사 화면의 AI에 “도서관 기사에 쓸 질문을 다듬고 싶어요. 쓰기 전에 알아들은 것을 먼저 말해 주세요”를 넣는다. 반이 다른 곳을 찾아 한 번 고쳐 준다.", "되말하지 않고 바로 써 주면 “이번에는 되말하지 않았네요. 칠판의 대화를 다시 봐요”라고 하고 10장으로 돌아간다.", "답은 매번 다르다. 수업 전에 한 번 해 본다. 학생의 이름과 부탁은 넣지 않는다. 하지 않아도 수업이 된다."] },
  ],
};
export default lesson;
