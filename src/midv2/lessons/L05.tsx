import { useBoard, useStep } from "../../highv2/store";
import { Blank, Btn, Col, Cover, Exit, Flap, Memo, Page, Paper, Pic, Row, Steps, T, Talk, Timer, Vote } from "../../highv2/kit";
import { Count321, TimedExample, VoteRows } from "../../highv2/widgets/bits567";
import { ClassRuler, PlainRuler } from "../widgets/ClassRuler";
import type { Lesson } from "../../highv2/types";

function Asked() {
  const on = useStep() >= 3;
  return (
    <Row gap={50} style={{ flex: 1, minHeight: 0 }}>
      <Col flex="0 0 850px" gap={30} style={{ justifyContent: "center" }}>
        <Talk size={46} right={["서윤"]} lines={[{ who: "서윤", text: "내 질문 좀 봐 줘." }, { who: "도현", text: <>응!<br /><span style={{ fontSize: 34, color: "#41574b" }}>(1분 뒤)</span><br />다 봤어.<br />띄어쓰기 하나 틀렸어.</> }, { who: "서윤", text: "…그게 다야?" }]} />
      </Col>
      <Col gap={22}>{on && <><Vote id="did" options={["들어줬다", "안 들어줬다"]} size={42} /><Flap id="wanted" label="서윤이 궁금했던 것" minH={150} size={44}><p>서윤이 궁금했던 것<br /><b>3분 발표로 할 만한 질문인가</b></p></Flap></>}</Col>
    </Row>
  );
}
function Wait() {
  const step = useStep();
  if (step >= 1) return <ClassRuler k="min" side="hot" h={560} />;
  return (
    <Row gap={60} align="center" style={{ flex: 1 }}>
      <Col gap={50}>
        <T size={64} b>몇 분쯤 기다리게 될까?</T>
        <Paper style={{ padding: "40px 30px" }}><PlainRuler k="min" /></Paper>
        <T size={48}>활동지 2번에 숫자로 쓰세요.</T>
      </Col>
      <Col flex="0 0 600px" gap={36}><Timer id="m" sec={15} size={150} /><div style={{ background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 10, padding: "26px 34px", fontSize: 40, fontWeight: 700, lineHeight: 1.5 }}>모두 일어선다.<br />내가 쓴 분이 불리면 앉는다.</div></Col>
    </Row>
  );
}
const MEAN = [["글을 줄여서", "양"], ["색을 두 가지만", "모양"], ["줄을 맞춰서", "놓는 자리"], ["틀린 글자 없이", "글자"]];
const ASKS = ["발표 화면 깔끔하게 만들어 줘.", "반 소개 영상 재밌게 만들어 줘."];
function Pairs() {
  const [r, setR] = useBoard("round", 0);
  return (
    <Row gap={60} style={{ flex: 1, minHeight: 0 }}>
      <Col gap={30} style={{ justifyContent: "center" }}>
        <p style={{ fontSize: 54, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 34px" }}>“내가 알아들은 건 ~야. 맞아?”</p>
        <Steps size={46} items={["뜻을 정해 쓰고 손으로 가린다", "화면의 말로만 부탁한다", "짝이 되말한다", <>“맞아”가 나오면 둘이 손을 든다<br /><span style={{ fontSize: 36 }}>세 번 만에 못 맞히면 뜻을 보여 준다.</span></>]} />
      </Col>
      <Col flex="0 0 760px" gap={24}>
        <Row gap={16}>{["1판", "2판"].map((l, i) => <Btn key={l} on={r === i} style={{ flex: 1, fontSize: 42 }} onClick={() => setR(i)}>{l}</Btn>)}</Row>
        <div style={{ background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "26px 34px" }}><p style={{ fontSize: 36 }}>{r ? "복도 쪽" : "창가 쪽"}이 부탁한다</p><p style={{ fontSize: 47, fontWeight: 700, lineHeight: 1.35, whiteSpace: "nowrap" }}>“{ASKS[r]}”</p></div>
        <Timer key={r} id={`pair${r}`} sec={150} size={180} cues={[{ left: 30, text: "“맞아?”까지 말했나요?" }]} />
      </Col>
    </Row>
  );
}
type Spot = { k: string; t: string; bad: boolean; why: string };
const SPOTS: Spot[] = [
  { k: "topic", t: "분실물", bad: false, why: "글감은 맞다." },
  { k: "way", t: "줄이는 방법을 알려 주는", bad: true, why: "서윤은 까닭을 알아보려 한다." },
  { k: "len", t: "10분짜리", bad: true, why: "발표는 3분이다." },
  { k: "kind", t: "발표", bad: false, why: "발표는 맞다." },
];
function Fix() {
  const step = useStep();
  const [hit, setHit] = useBoard<Record<string, boolean>>("hit", {});
  const [last, setLast] = useBoard<string | null>("last", null);
  const live = step >= 1;
  const small = step >= 3; // AI의 첫 되말이 앞 대화로 물러나면 한 줄에 들어가게 칸을 좁힌다
  const sp = (k: string) => { const s = SPOTS.find((x) => x.k === k)!; const on = hit[k];
    return <button type="button" aria-pressed={!!on} onClick={() => { setHit((p) => ({ ...p, [k]: !p[k] })); setLast(k); }} style={{ display: "inline", fontWeight: 700, padding: small ? "2px 6px" : "8px 14px", borderRadius: 8, lineHeight: small ? 1.5 : 1.7, border: `4px ${on ? "solid" : "dashed"} ${on ? (s.bad ? "#c93a22" : "#1b7355") : "#8199ae"}`, background: on ? (s.bad ? "#ffd9d0" : "#dcefe4") : "#fff", textDecorationLine: on && s.bad ? "line-through" : "none", textDecorationThickness: 5 }}>{s.t}</button>; };
  const lines = [
    { who: "서윤", t: <>분실물 발표의 개요를 짤 거야. 네가 알아들은 것을 먼저 말해 줘.</> },
    { who: "AI", t: <>제가 알아들은 건 이렇습니다. {sp("topic")}을 {sp("way")} {sp("len")} {sp("kind")}입니다. 맞나요?</> },
    { who: "서윤", t: <>두 군데가 달라. 방법을 알려 주려는 게 아니야. 왜 주인을 못 찾는지 알아볼 거야. 그리고 3분이야.</> },
    { who: "AI", t: <>다시 말해 보겠습니다. 우리 학교 분실물이 왜 주인을 못 찾는지 알아보는 3분 발표입니다. 맞나요?</> },
    { who: "서윤", t: <>맞아. 질문은 “우리 학교 분실물은 왜 주인을 못 찾을까?”로 할게.</> },
  ];
  const shown = Math.min(4, step), cur = SPOTS.find((s) => s.k === last);
  const found = SPOTS.filter((s) => s.bad && hit[s.k]).length;
  return <>
    <div className="hv-talk" style={{ gap: 14, flex: 1, justifyContent: shown < 2 ? "center" : "flex-start" }}>{lines.map((l, i) => {
      if (i > shown) return null; const big = i > shown - 2;
      return <div key={i} className={`hv-bubble ${l.who === "AI" ? "ai left" : "right"}`} style={{ maxWidth: "92%", transition: "opacity .2s" }}><b>{l.who}</b><p style={{ fontSize: 41, padding: shown > 2 ? "8px 26px" : undefined, color: big ? undefined : "#41574b" }}>{l.t}</p></div>;
    })}</div>
    {live && <div style={{ minHeight: 92, display: "flex", alignItems: "center", gap: 30, background: step >= 5 ? "#17402f" : "#fff", color: step >= 5 ? "#fff" : undefined, borderRadius: 8, border: "2px solid #bccdc3", padding: "10px 34px", fontSize: step >= 5 ? 54 : 40, fontWeight: 700 }}>
      {step >= 5 ? <span>개요를 받기 전에 고친 곳: 2군데</span> : step > 1 ? <span>찾은 곳 {found} / 2</span> : <><span style={{ flex: "none" }}>어긋난 곳을 누른다. 찾은 곳 {found} / 2</span>{cur && hit[cur.k] && <span style={{ color: cur.bad ? "#c93a22" : "#1b7355" }}>{cur.bad ? "어긋남. " : "맞음. "}{cur.why}</span>}</>}
    </div>}
  </>;
}

const lesson: Lesson = {
  n: 5,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={5} unit="맞추기" title={<>“조금 맵게”는<br />몇 단계일까</>} ask="같은 말이면 같은 뜻일까?" img="spicy-bowl" alt="떡볶이 그릇 앞에서 손부채질을 하며 물을 찾는 학생" />,
      say: ["여러분도 이런 적이 있나요? 분명히 “조금”이라고 했는데 전혀 조금이 아니었던 적이요.", "오늘은 같은 말을 우리 반이 얼마나 다르게 알아듣는지 알아봅니다. 말없이 쓰는 활동이 두 번 있어요. 옆 사람 답은 보지 않습니다. 활동지에 이름부터 써 주세요."],
      expect: [{ q: "“틀리면 어떡해요?”", a: "“오늘 눈금에는 정답이 없어요. 여러분이 떠올린 만큼 쓰면 됩니다.”" }] },
    { id: "last", name: "지난 시간: “더 재밌게”를 바꿔 보자", min: 3, view: <Page title="“더 재밌게 써 줘”"><Row gap={44} align="center"><div style={{ flex: "none", width: 330, aspectRatio: "3/2" }}><Pic src="long-clip" alt="바닥까지 늘어진 대본 종이를 든 도현" w={330} /></div><Col gap={20}><T size={42}>영상은 1분인데 대본은 3분.<br />이 부탁을 콕 집어 바꾸면?</T><Memo id="better" h={170} label="들은 답" /></Col><Timer id="p" sec={30} size={130} label="짝에게 30초" /></Row>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22 }}>{["내가 하려던 것을 알아들었나", "가장 중요한 것이 살아 있나", "시키지 않은 것이 들어왔나", "어디까지 되면 끝인가"].map((t, i) => <Flap key={t} id={`q${i}`} label={`네 가지 질문 ${i + 1}`} size={42}><p><b className="hv-num">{i + 1}</b><br />{t}</p></Flap>)}</div></Page>,
      say: ["지난주에 손을 “더 재밌게” 들어 봤죠. 모두 다르게 들었습니다. 도현도 AI에게 “더 재밌게 써 줘”라고만 하면 같은 일이 생깁니다.", "뭐라고 부탁하면 AI가 바로 고칠 수 있을까요? 짝에게 30초 말해 주세요. ([시작]을 누른다.)", "(두 명에게 듣고 화면에 적는다.) 지난 시간의 네 가지 질문을 하나씩 열어 볼게요. 방금 나온 답은 몇 번 질문에서 나왔나요? 손가락으로 들어 주세요."],
      expect: [{ q: "“짧게 써 줘요.”", a: "“몇 초로 짧게요? 숫자를 하나 넣어 볼까요?”" }],
      tip: ["두 명의 답을 적은 뒤 덮개를 하나씩 연다. 번호가 갈려도 까닭만 듣고 넘어간다.", "좋은 답: 숫자(몇 초), 뺄 것, 꼭 넣을 말 가운데 하나가 들어 있다.", "예시 답: “1분으로 줄여 줘”(2번). “체육대회의 역사는 빼 줘”(3번). “보는 사람이 구호를 따라 외치면 끝이야”(4번)."] },
    { id: "asked", name: "서윤의 부탁", min: 3, steps: 3, view: <Page title="도현은 부탁을 들어준 걸까?" sample><Asked /></Page>,
      say: ["서윤이 발표 때 쓸 질문을 하나 적었습니다. 그리고 도현에게 봐 달라고 했어요. ([다음]을 눌러 대화를 한 줄씩 띄우고 읽는다.)", "도현은 부탁을 들어준 걸까요? 들어줬다, 손. 안 들어줬다, 손.", "(수를 넣고 덮개를 연다.) 서윤은 3분 발표로 할 만한 질문인지 궁금했대요. 그 말을 했나요?", "도현은 들은 대로 했고, 서윤은 다 말했다고 생각했습니다. “좀 봐 줘”라는 말을 둘이 다르게 알아들은 거예요. 우리 반은 어떤지 봅시다."],
      expect: [{ q: "“서윤이 말을 안 했잖아요.”", a: "“그럴 수 있죠. 그런데 서윤은 말했다고 생각해요. 왜 그런지 우리 반으로 알아봅시다.”" }, { q: "“도현이 대충 본 거예요.”", a: "“띄어쓰기는 열심히 봤을지도 몰라요. 무엇을 볼지 들은 적이 없었죠.”" }],
      tip: ["[다음]마다 대화가 한 줄씩 나오고, 세 번째 누를 때 투표가 나온다. 투표 뒤 덮개를 연다.", "정답은 없다. 누구 잘못인지 정하지 않는다."] },
    { id: "spicy", name: "떡볶이 조금 맵게", min: 2, view: <Page title="“떡볶이 조금 맵게 해 주세요.”"><Row gap={60} align="center" style={{ flex: 1 }}><Col gap={50}><T size={76} b>몇 단계로 만들까?</T><Paper style={{ padding: "50px 30px 30px" }}><PlainRuler k="hot" ends={["하나도 안 맵다", "눈물이 난다"]} /></Paper><T size={48}>활동지 1번 눈금에 말없이 표시하세요.</T></Col><Col flex="0 0 600px" gap={26}><Timer id="h" sec={15} size={150} /><Count321 h={270} /></Col></Row></Page>,
      say: ["여러분이 떡볶이집 사장님입니다. 손님이 “조금 맵게 해 주세요”라고 했어요. 0은 하나도 안 매운맛, 10은 눈물이 나는 맛입니다. 몇 단계로 만들까요?", "말하지 말고 활동지 1번 눈금에 점을 찍으세요. 15초 드립니다. ([시작]을 누른다.)", "([셋, 둘, 하나]를 누른다.) 두 손의 손가락으로 몇 단계인지 들어 주세요. 든 채로 주위를 둘러보세요. 다 같은가요?"],
      expect: [{ q: "“저는 매운 거 못 먹는데요.”", a: "“내가 먹는 게 아니라 손님에게 만들어 준다고 생각해 주세요.”" }],
      tip: ["15초가 끝나면 [셋, 둘, 하나]를 누른다. ‘들기!’가 뜨면 동시에 손가락을 든다. 0은 주먹이다."] },
    { id: "ruler", name: "우리 반의 “조금 맵게”", min: 4, view: <Page title="우리 반의 “조금 맵게”"><T size={40}>0에서 10단계까지. 이름은 쓰지 않는다.</T><ClassRuler k="hot" h={500} /></Page>,
      say: ["여섯 명만 나와서 활동지에 찍은 자리를 화면에 그대로 찍어 주세요. 이름은 쓰지 않습니다.", "나머지는 손을 들어 주세요. 제가 수로 넣겠습니다. 0단계, 손. 1단계, 손. (10단계까지 묻는다. 손이 없는 단계는 바로 넘어간다.)", "([가장 먼 두 점]을 누른다.) 가장 순한 점과 가장 매운 점이 이만큼 떨어져 있어요. 까닭을 말해 줄 사람 있나요? 말하고 싶지 않으면 넘어가도 됩니다.", "모두 “조금 맵게”라는 똑같은 말을 들었는데 이만큼 갈렸습니다."],
      expect: [{ q: "“1단계는 맵지도 않아요.” / “3단계도 매워요.”", a: "“둘 다 ‘조금’이라고 말했네요. 사장님은 누구 말을 들어야 할까요?”" }, { q: "점이 한곳에 몰리면", a: "“우리 반은 비슷하네요. 다음 말도 그런지 봅시다.”" }],
      tip: ["눈금의 자리(세로 칸 어디든)를 누르면 점이 찍힌다. 방금 찍은 노란 점은 6초 안에 다시 누르면 지워진다. 그 뒤에는 [방금 점 지우기]를 누른다.", "나머지는 [수로 넣기]를 켜고 자리를 누른 뒤 손든 수를 넣는다. 앞에 나온 여섯 명의 점이 이미 들어 있으니 거기에 더한다.", "평균은 말하지 않는다. 누가 맞았는지도 가리지 않는다. “몇 단계가 맞아요?”라고 물으면 “정답은 손님 머릿속에만 있어요. 그래서 물어봐야 합니다”라고 답한다."] },
    { id: "wait", name: "조금만 기다려", min: 4, steps: 1, view: <Page title="친구가 “조금만 기다려!” 했다"><Wait /></Page>,
      say: ["친구 집 앞에서 친구를 불렀더니 “조금만 기다려!” 합니다. 몇 분쯤 기다리게 될까요? 활동지 2번에 숫자로 쓰세요. 15초 드립니다.", "모두 일어서 주세요. 제가 분을 부릅니다. 내가 쓴 분이 불리면 자리에 앉습니다. 1분, 2분, 3분, 5분, 10분, 15분, 20분, 30분. (천천히 부른다.)", "([다음]을 눌러 눈금을 띄운다.) 처음에 앉은 두 명, 가운데쯤 앉은 두 명, 맨 나중에 앉은 두 명이 나와서 찍어 주세요.", "([가장 먼 두 점], [앞의 눈금과 나란히]를 차례로 누른다.) 두 말 모두 이렇게 갈렸습니다. 단위는 달라도 벌어진 모양은 보이죠."],
      expect: [{ q: "“누가 말했느냐에 따라 달라요.”", a: "“좋은 말입니다. 늘 늦는 친구면 30분일 수도 있죠. 그런데 말에는 그게 안 들어 있었어요.”" }],
      tip: ["부른 수 사이의 값을 쓴 학생은 다음 수가 불릴 때 앉는다. 예를 들어 7분을 쓴 학생은 10분에 앉는다.", "눈금은 0에서 30분까지 1분 단위다. 30분이 넘으면 30에 찍는다.", "[앞의 눈금과 나란히]를 누르면 떡볶이 눈금과 위아래로 놓인다. 단위가 달라서 어느 쪽이 더 넓은지 정확히 견줄 수는 없다. “둘 다 갈렸다”까지만 말한다."] },
    { id: "meanings", name: "한 낱말, 여러 뜻", min: 2, view: <Page title="“깔끔하게” 안에 든 뜻"><div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>{MEAN.map(([t, s], i) => <Flap key={t} id={`m${i}`} label={`뜻 ${i + 1}`} size={64}><p><b style={{ fontSize: 76 }}>{t}</b><br /><span style={{ fontSize: 40 }}>{s}</span></p></Flap>)}</div><Memo id="more" label="우리 반이 찾은 다른 뜻" h={130} /></Page>,
      say: ["지금까지는 숫자가 갈렸습니다. 그런데 뜻이 통째로 갈리는 말도 있어요. “발표 화면 깔끔하게 만들어 줘.” 어떻게 만들면 깔끔한 걸까요? 두 명만 말해 주세요.", "(들은 뒤 덮개를 하나씩 연다.) 글을 줄여서, 색을 두 가지만, 줄을 맞춰서, 틀린 글자 없이. 낱말은 하나인데 뜻이 넷입니다."],
      expect: [{ q: "“아무것도 없게요!”", a: "“그것도 있네요. 그렇게 알아들으면 빈 화면이 오겠죠. 아래 칸에 적을게요.”" }],
      tip: ["먼저 학생에게 두 개를 듣고 나서 덮개를 연다. 덮개에 없는 뜻은 아래 칸에 적는다.", "네 뜻은 서로 다른 결과를 만든다. 12장 활동지에서 막힌 학생은 이 장을 떠올리게 한다."] },
    { id: "answers", name: "어느 대답이면 안심할까", min: 3, view: <Page title="무엇을 볼지 바로 알 수 있는 말은?"><VoteRows id="ans" cols={["손든 수"]} cardW={760} size={42} rows={[
      { t: "“응, 봐 줄게!”", verdict: "가릴 수 없다.", why: "무엇을 볼지 나오지 않는다." },
      { t: "“질문을 봐 달라는 거지?”", verdict: "가릴 수 없다.", why: "들은 말을 그대로 돌려줬다. 뜻은 아직 숨어 있다." },
      { t: "“3분 발표로 할 만한지 봐 달라는 거지? 맞아?”", verdict: "가릴 수 있다.", why: "무엇을 볼지 정해졌다. 틀렸으면 서윤이 바로 고쳐 준다." },
      { t: "“꼼꼼하게 봐 달라는 거지?”", verdict: "갈리는 말.", why: "“꼼꼼하게”도 뜻이 여럿이다. 무엇을 볼지는 모른다.", split: true }]} /></Page>,
      say: ["아까 서윤이 “내 질문 좀 봐 줘”라고 했죠. 도현이 이 넷 가운데 하나로 대답했다고 해 봅시다. (네 대답을 읽는다.)", "도현이 무엇을 볼지 바로 알 수 있는 말은 몇 번인가요? 하나, 둘, 셋에 손가락으로 듭니다.", "(수를 넣고 1번부터 [해설]을 연다.) 3번에는 도현이 무엇을 볼지 들어 있어요. 그래서 틀렸으면 서윤이 바로 고쳐 줄 수 있습니다."],
      expect: [{ q: "“2번도 물어본 거잖아요.”", a: "“서윤이 ‘응’이라고 하면 도현은 무엇을 보게 될까요? 또 띄어쓰기만 볼 수도 있죠.”" }],
      tip: ["수를 넣은 뒤 줄마다 [해설]을 누른다. 무엇을 볼지 알 수 있는 대답은 3번이다.", "가리는 기준은 하나다. 대답 안에 ‘무엇을 볼지’가 들어 있는가.", "4번은 갈린다. 고른 까닭을 먼저 듣고 해설을 연다."] },
    { id: "pairs", name: "짝끼리 해 보기", min: 7, steps: 4, view: <Page title="“알겠어”는 쓸 수 없습니다"><Pairs /></Page>,
      say: ["이제 짝과 해 봅니다. 규칙은 하나예요. “알겠어”는 쓸 수 없습니다. 대신 이렇게 말합니다. “내가 알아들은 건 무엇무엇이야. 맞아?” ([다음]을 누르며 순서 네 줄을 읽는다.)", "첫 판은 창가 쪽이 부탁합니다. “깔끔하게”의 뜻을 하나 정해서 활동지 3번에 쓰고 손으로 가리세요. “한 화면에 세 줄만”처럼 숫자나 뺄 것을 넣어 씁니다.", "다 썼으면 화면의 부탁만 그대로 읽습니다. 짝이 되말하면 “맞아”나 “아니야”로만 답하세요. 몇 번 만에 맞았는지 활동지에 동그라미를 칩니다. “아니야”가 나와도 괜찮습니다. 뜻에 한 발 가까워진 거예요. 2분 30초 드립니다.", "([2판]을 누른다.) 바꿉니다. 이번에는 복도 쪽이 부탁해요. 부탁은 “반 소개 영상 재밌게 만들어 줘”입니다. 복도 쪽도 뜻을 먼저 쓰고 손으로 가린 다음 시작하세요."],
      expect: [{ q: "“그냥 물어보면 안 돼요?”", a: "“묻는 것도 좋아요. 오늘은 내가 알아들은 것을 먼저 말하고 끝에 ‘맞아?’를 붙여 봅시다.”" }, { q: "“재밌게”를 “웃기게”로만 바꾼 짝", a: "“웃기게도 뜻이 갈려요. 몸으로 웃기나요, 말로 웃기나요?”" }],
      tip: ["1판 2분 30초, 2판 2분 30초, 설명과 자리 정리에 2분이다.", "“맞아”가 나온 짝은 둘이 함께 손을 든다. 교사가 누가 끝났는지 한눈에 본다.", "세 명이면 한 명은 “알겠어”가 나오는지 지켜본다.", "돌아다니며 하나만 본다. 되말한 문장에 숫자, 대상, 뺄 것 가운데 하나가 있는가. 들은 말을 그대로 따라 하는 짝에게는 “그 말을 듣고 짝이 ‘아니야’라고 할 수 있을까요?”라고 묻는다."] },
    { id: "name", name: "이름은 되말하기", min: 2, view: <Page title="방금 한 일에 이름을 붙이면?"><Flap id="n1" label="이름 열기" size={64} style={{ flex: 1.5 }}><p><b style={{ fontSize: 170, lineHeight: 1.4, color: "var(--unit)" }}>되말하기</b><br /><span style={{ fontSize: 60 }}>내가 알아들은 것을 말하고, 맞는지 묻는다.</span></p></Flap><Flap id="n2" label="하나 더" size={48} style={{ flex: 0.6 }}><p>이렇게 뜻을 맞춰 보는 일을 <b>“뜻 확인”</b>이라고 한다.</p></Flap></Page>,
      say: ["한 번 만에 맞힌 짝은 뭐라고 되말했나요? 한 짝만 들려주세요. 어느 낱말 덕분에 “맞아”라고 할 수 있었나요?", "방금 짝과 한 일에 이름을 붙여 볼까요? (한 명 듣고 위 덮개를 연다.) 되말하기입니다. 떡볶이집에서 “떡볶이 하나, 순대 하나 맞으시죠?” 하고 다시 말해 주는 것과 같아요.", "들은 말을 똑같이 따라 하는 것과는 다릅니다. 내가 알아들은 뜻을 꺼내 놓아야 상대가 고쳐 줄 수 있어요. (아래 덮개를 연다.)"],
      expect: [{ q: "“앵무새 아니에요?”", a: "“8장의 2번 대답이 앵무새였죠. 3번 대답에는 무엇이 더 있었나요?”" }],
      tip: ["가리게 해 준 낱말인지 확인하는 법: 그 낱말을 빼고 읽어 본다. 빼면 “아니야”라고 할 수 없게 되는 낱말이 맞다. “세 줄만”, “노래를 넣어서” 같은 말이다."] },
    { id: "fix", name: "서윤의 새 부탁", min: 3, steps: 5, view: <Page title="이번에는 먼저 말해 보라고 했다" sample><Fix /></Page>,
      say: ["되말하기는 AI에게도 시킬 수 있습니다. 서윤이 개요를 받기 전에 이렇게 썼어요. 개요는 무엇을 어떤 차례로 말할지 짠 뼈대입니다. (읽고 [다음]을 한 번 누른다.)", "AI가 되말했습니다. 그런데 서윤의 발표는 3분이에요. 그리고 서윤은 왜 주인을 못 찾는지 알아보려 합니다. AI의 말에서 어긋난 곳을 찾아 나와서 눌러 주세요.", "(두 군데를 찾으면 [다음]을 눌러 나머지를 읽는다.) 서윤이 고쳐 주니까 이번에는 맞았습니다. 10분짜리 개요를 다 받은 뒤에 알았다면 어땠을까요?"],
      expect: [{ q: "“AI가 못 알아들었네요.”", a: "“서윤의 첫 부탁에는 몇 분인지 없었죠. AI는 짐작했고, 먼저 말해 줬기 때문에 고칠 수 있었어요.”" }],
      tip: ["[다음]을 한 번 눌러 AI의 첫 되말이 나오면 멈춘다. 학생이 나와 점선 칸을 누른다. 잘못 눌렀으면 다시 눌러 지운다.", "어긋난 곳: “줄이는 방법을 알려 주는”, “10분짜리”. “분실물”과 “발표”는 맞다.", "마지막 줄 뒤에 한 번 더 누르면 ‘개요를 받기 전에 고친 곳: 2군데’가 뜬다.", "AI에게 개요를 부탁하는 것은 서윤의 과제에서 허락된 일이다. 쓴 뒤에 밝히면 된다."] },
    { id: "write", name: "활동지: 되말한 문장 두 개", min: 7, view: <Page title="뜻이 다르게 두 번 되말하기" center><Row gap={60} align="center"><Col gap={26}><Row gap={24}>{["깔끔하게", "재밌게"].map((t) => <p key={t} style={{ flex: 1, textAlign: "center", fontSize: 60, fontWeight: 700, background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "14px 0" }}>{t}</p>)}</Row><T size={44}>둘 가운데 하나를 고르세요.</T>{["㉮", "㉯"].map((x) => <p key={x} style={{ fontSize: 46, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "18px 28px", whiteSpace: "nowrap" }}>{x} “내가 알아들은 건, <Blank w={330} /> 맞아?”</p>)}<TimedExample timer="w" sec={360}>“내가 알아들은 건, 책상 위에 책만 남기고 다 치우는 거야. 맞아?”</TimedExample></Col><Timer id="w" sec={360} cues={[{ left: 60, text: "가릴 수 있는 낱말에 밑줄" }]} /></Row></Page>,
      say: ["활동지 4번입니다. “깔끔하게”와 “재밌게” 가운데 하나를 고르세요. 누가 그 말로 나에게 부탁했다고 생각하고 되말하기를 두 개 씁니다.", "두 문장은 뜻이 서로 달라야 해요. 하나가 “글을 줄여서”라면 다른 하나는 “색을 두 가지만”처럼요. 6분 드립니다. ([시작]을 누른다.)", "다 쓴 사람은 “맞아, 아니야”를 정하게 해 주는 낱말에 밑줄을 그으세요."],
      expect: [{ q: "“두 번째가 생각이 안 나요.”", a: "“아까 덮개 네 개에서 하나 골라 보세요. 글 줄이기, 색, 줄 맞추기, 틀린 글자.”" }],
      tip: ["타이머를 시작하고 1분이 지나면 예시가 저절로 가려진다.", "잘 쓴 답: ㉮와 ㉯를 받은 사람이 서로 다른 것을 만들게 된다. 낱말만 다르고 뜻이 같으면 “이번에는 길이 말고 다른 것으로 써 볼까요?”라고 한다. 예시 답은 교사 메모에 있다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 4, steps: 2, view: <Exit q={<>누가 “알겠어”라고만 하면, 나는 이렇게 묻겠다.<br /><Blank w={1300} /></>} after="같은 말을 써도 뜻은 물어봐야 안다." next="우리 반이 AI가 된다. 스무 번만 물을 수 있다." />,
      say: ["마지막입니다. 내가 부탁했는데 상대가 “알겠어”라고만 하면, 뭐라고 물을까요? 활동지 5번에 한 줄 쓰세요. 1분 드립니다.", "두 명만 읽어 주세요. (듣고 [다음]을 눌러 오늘의 한 문장을 같이 읽는다.)", "([다음]을 누른다.) 다음 주에는 부탁에서 아예 빠진 말을 찾습니다. 도현 역을 할 사람이 한 명 필요하니 생각해 오세요. 활동지는 걷겠습니다."],
      expect: [{ q: "“진짜 알겠어?”라고 묻겠다는 학생", a: "“그러면 상대가 뭐라고 답할까요? ‘응’이겠죠. 무엇을 할지 말하게 하려면요?”" }],
      tip: ["예시 답: “뭘 할 건지 먼저 말해 줄래?” / “어떻게 알아들었는지 한 문장으로 말해 줘.”", "상대가 알아들은 내용을 말하게 만드는 물음이면 좋은 답이다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 도구 한 장 여분."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장(여러 뜻)을 빼고 활동지 설명 때 말로 한다. 그래도 모자라면 9장을 한 판만 한다. 11장과 12장은 남긴다.", "남으면 9장에서 부탁을 하나 더 한다. “교실 깨끗하게 치워 줘.” 또는 두 명의 ㉮㉯를 읽고 반이 원래 낱말을 맞힌다."] },
    { title: "앉아서 하는 방법", items: ["6장의 일어서기는 손을 들고 있다가 내리는 것으로 바꾼다. 앞에 나오기 어려운 학생은 값을 말하고 짝이나 교사가 찍는다."] },
    { title: "자주 나오는 오해", items: ["“숫자만 넣으면 된다.” 누가 볼지, 무엇을 뺄지, 어디를 볼지도 뜻을 가리게 해 준다.", "“되말하기는 상대 말을 따라 하는 것이다.” 따라 하면 숨은 뜻이 그대로 숨는다.", "“되말하기가 맞으면 내용도 맞다.” 되말하기는 뜻만 맞춘다. 사실이 맞는지는 9차시에 다룬다."] },
    { title: "활동지 예시 답(4번)", items: ["깔끔하게 ㉮ “내가 알아들은 건, 한 화면에 글을 세 줄만 쓰는 거야. 맞아?” ㉯ “내가 알아들은 건, 글은 그대로 두고 색을 두 가지만 쓰는 거야. 맞아?”", "재밌게 ㉮ “내가 알아들은 건, 보는 사람이 맞히는 퀴즈를 하나 넣는 거야. 맞아?” ㉯ “내가 알아들은 건, 신나는 노래를 처음부터 끝까지 까는 거야. 맞아?”", "부족한 답: “내가 알아들은 건 예쁘게 해 달라는 거야. 맞아?” 이럴 때는 “예쁜 것과 안 예쁜 것을 어떻게 가려요?”라고 묻는다."] },
    { title: "조심할 점", items: ["매운 것을 못 먹는 학생을 놀리지 않게 한다. 점의 주인을 교사가 지목하지 않는다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 교사 화면의 AI에 “간단한 자기소개 글을 써 줘. 쓰기 전에 네가 알아들은 것을 먼저 말해 줘”를 넣는다. 반이 어긋난 곳을 찾아 한 번 고쳐 준다. 학생의 실제 이름과 정보는 넣지 않는다.", "답은 매번 다르다. 수업 전에 한 번 해 본다. 학생의 이름과 부탁은 넣지 않는다. 하지 않아도 수업이 된다."] },
    { title: "사실 확인", items: ["이 차시에는 외부 사실이나 통계를 쓰지 않았다. 눈금의 값은 그날 우리 반의 답이다. “보통은 몇 단계”라고 말하지 않는다."] },
  ],
};
export default lesson;
