import { Blank, Bubble, Btn, Col, Cover, Exit, Flap, Hi, Memo, Order, Page, Paper, Row, Step, T, Timer } from "../kit";
import { useBoard, useStep } from "../store";
import type { Lesson } from "../types";
import { AxisChart } from "../widgets/axis-chart";
import { Fork } from "../widgets/fork";
import { StopPlay, type PlayLine } from "../widgets/stop-play";

const S1: PlayLine[] = [
  { who: "은수", t: ["오늘 저녁은 가볍게 먹자."] }, { who: "도윤", t: ["좋아. 내가 벌써 예약했어."] }, { who: "은수", t: ["어디?"] },
  { who: "도윤", t: ["고깃집. 고기 무한 리필!"] }, { who: "은수", t: ["가볍게 먹자니까!"] }, { who: "도윤", t: ["응. 그래서 교복 입고 가볍게 갈 수 있는 앞 골목으로 잡았는데?"] },
];
const S2: PlayLine[] = [
  { who: "은수", t: ["오늘 저녁은 가볍게 먹자."] }, { who: "도윤", t: ["배부르지 않게 먹자는 거지?"] }, { who: "은수", t: ["맞아."] },
  { who: "도윤", t: ["그런데 너 내일 시합이잖아. 나는 든든하게 먹는\u00A0게\u00A0나을\u00A0것\u00A0같아."] }, { who: "은수", t: ["아니, 가볍게 먹자고. 가볍게!"] }, { who: "도윤", t: ["알아들었다니까."] },
];
const S3: PlayLine[] = [
  { who: "학생", t: ["이 글 요약해 줘. 한 쪽이야."] }, { who: "AI", t: ["네. 어려운 낱말을 쉬운 말로 바꿨습니다. 길이는 한 쪽 그대로입니다."] }, { who: "학생", t: ["요약해 달라니까."] },
  { who: "AI", t: ["더 쉬운 말로 바꿨습니다."] }, { who: "학생", t: ["아니, 요약! 요약!"] }, { who: "AI", t: ["가장 쉬운 말로 바꿨습니다."] },
];
const S4: PlayLine[] = [
  { who: "지민", t: ["결론은 이렇게 쓸래.", "“고등학생은 맛 때문에 급식을 남긴다.”"] }, { who: "AI", t: ["좋은 결론입니다."] }, { who: "지민", t: ["이 결론에 반대한다면 까닭이 뭐야?"] },
  { who: "AI", t: ["고등학생 전체로 말하고 싶다는 뜻은 이해했습니다.", "다만 한 학교 2학년 120명의 답입니다."] }, { who: "지민", t: ["또 못 알아들었네."] },
];
const STEPS = (l: PlayLine[]) => l.length - 1;

function Cheer() {
  const step = useStep();
  const plan = ["수학여행은 시험 바로 전날 가자.", "버스는 그날 아침에 알아보자.", "비용은 다녀와서 알려 주자."];
  return <Col gap={52} style={{ justifyContent: "center" }}>
    {plan.map((t, i) => i <= step && <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
      <Bubble who="교사" size={50}>{t}</Bubble><Bubble who="우리 반" side="right" size={56}><span style={{ fontWeight: 700 }}>좋은 생각이에요!</span></Bubble></div>)}
    {step >= 3 && <p style={{ fontSize: 60, fontWeight: 700, textAlign: "center" }}><Hi>이 대답에서 나는 무엇을 얻었나?</Hi></p>}
  </Col>;
}
function Sided() {
  const bar = (name: string, w: number, c: string, note: string) => <div style={{ display: "flex", alignItems: "center", gap: 28 }}><b style={{ width: 250, fontSize: 40, textAlign: "right", lineHeight: 1.25 }}>{name}</b><i aria-hidden style={{ width: w, height: 92, background: c }} /><span style={{ fontSize: 38, fontWeight: 700 }}>{note}</span></div>;
  return <Col gap={44} style={{ justifyContent: "center" }}>
    <Step n={1}><Col gap={26}>
      <T size={48} style={{ textWrap: "balance" }}>AI 모델 11종에게 고민과 갈등을 물었다. 사람보다 <Hi>약 49% 더 자주</Hi> 묻는 사람의 편을 들었다.</T>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{bar("사람", 700, "#b9c9bf", "편을 든 횟수")}{bar("AI", 1043, "var(--unit)", "약 49% 더")}</div>
    </Col></Step>
    <Step n={2}><T size={48} style={{ textWrap: "balance" }}>맞장구치는 AI와 이야기한 사람은 자기가 옳다고 더 믿었고, 사과하려는 마음이 줄었다.</T></Step>
    <p style={{ fontSize: 28, color: "#41574b" }}>「Science」 2026-03-26에 실린 연구, 보도자료로 확인. 확인일 2026-12-22</p>
  </Col>;
}
function Data() {
  const [on, setOn] = useBoard("data", false);
  return <div style={{ display: "flex", gap: 24, alignItems: "center", minHeight: 110 }}><Btn on={on} onClick={() => setOn(!on)} style={{ flex: "none", whiteSpace: "nowrap" }}>{on ? "자료 가리기" : "자료 다시 보기"}</Btn>{on && <div style={{ display: "flex", gap: 16 }}>{[["설문에 답함", "120명"], ["남긴 적 있음", "78명"], ["맛과 메뉴", "39명"]].map(([a, b]) => <p key={a} style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "10px 20px", fontSize: 34, whiteSpace: "nowrap" }}>{a}<br /> <b>{b}</b></p>)}</div>}</div>;
}
const Side = ({ c, name, sub, a, b }: { c: string; name: string; sub: string; a: string; b: string }) => (
  <section style={{ background: "#fff", border: `6px solid ${c}`, borderRadius: 10, padding: "30px 40px", height: 380, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div><h3 style={{ fontSize: 58, fontWeight: 700, color: c, lineHeight: 1.3 }}>{name}</h3><p style={{ fontSize: 36 }}>{sub}</p></div>
    <p style={{ fontSize: 44, lineHeight: 1.4 }}>{a}</p>
    <p style={{ fontSize: 46, fontWeight: 700, background: c, color: "#fff", borderRadius: 8, padding: "12px 24px" }}>{b}</p>
  </section>
);

const lesson: Lesson = {
  n: 11,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={11} unit="따지기" title="못 알아들은 걸까, 생각이 다른 걸까" ask="다시 설명할까, 까닭을 들을까?" img="two-at-table" alt="급식실 식탁에 마주 앉은 고등학생 두 명이 서로 다른 쪽을 가리키며 차분히 이야기한다." />,
      say: ["오늘은 앞에서 대본을 읽습니다. 앉은 사람은 ‘멈춤’을 외치는 관객이에요. 연기를 잘할 필요는 없습니다."] },
    { id: "review", name: "지난 시간 되살리기", min: 4, view: <Page title="이 그래프, 어디가 이상할까" sample><Row gap={40} style={{ flex: 1 }}>
      <div style={{ width: 1310, height: 738, flex: "none" }}><div style={{ transform: "scale(.91)", transformOrigin: "0 0", width: 1440, height: 810 }}><AxisChart fire={31} wood={27} start={25} top={35} w={1440} h={810} /></div></div>
      <Col gap={20}><T size={42} b>화요일 잔반은 목요일의 세 배다.</T>
        <T size={36} b>숫자 세 질문은?</T>
        <Flap id="q1" label="①" size={36} minH={92}>어디서부터 그렸나</Flap><Flap id="q2" label="②" size={36} minH={92}>무엇 중의 몇 %인가</Flap><Flap id="q3" label="③" size={36} minH={92}>누구에게 물었나</Flap></Col>
    </Row></Page>,
      say: ["그래프를 보고 이상한 곳을 짝에게 말하세요. 활동지는 아직 안 나눠 줬습니다.", "세 질문 가운데 하나씩만 떠올려도 됩니다. 셋이 모이면 다 나와요."], expect: [{ q: "“두 번째가 생각 안 나요.”", a: "“‘학생의 절반’ 문장을 떠올려 보세요. 누구의 절반이었지요?”" }],
      tip: ["이 장이 끝나면 활동지를 나눠 준다. 장면마다 처음 든 손을 활동지 1번 표에 ○로 표시하게 한다.", "짝에게 20초 말한 뒤 한 명이 나와 눈금을 0으로 내린다. 31kg과 27kg이 나온다.", "답: 눈금이 25에서 시작했다. 실제 차이는 4kg이다.", "이어서 숫자 세 질문의 덮개 세 개를 연다."] },
    { id: "cheer", name: "좋은 생각이에요!", min: 3, steps: 3, view: <Page title="무조건 “좋은 생각이에요!”"><Cheer /></Page>,
      say: ["제가 무슨 말을 해도 ‘좋은 생각이에요!’라고만 답하세요. 다른 말은 안 됩니다.", "자, 저는 이제 계획을 다 세웠습니다. 여러분 대답에서 제가 얻은 게 있나요?"], expect: [{ q: "“기분은 좋잖아요.”", a: "“좋았어요. 그런데 이 계획의 문제는 누가 알려 줬지요?”" }], tip: ["[다음]을 누를 때마다 교사의 말이 한 줄씩 나온다. 한 줄마다 반 전체가 외친다."] },
    { id: "sided", name: "AI는 얼마나 편을 들까", min: 2, steps: 2, view: <Page title="AI는 사람보다 자주 편을 들었다"><Sided /></Page>,
      say: ["고민 상담을 다룬 연구예요. AI 답의 49%가 맞장구였다는 뜻은 아닙니다. 사람이 편든 횟수와 견줘 그만큼 더 많았다는 뜻입니다. 사람이 100번 편들 때 AI는 149번쯤 편든 셈이에요.", "AI가 일부러 비위를 맞춘다고 말할 수는 없어요. 다만 내 편을 드는 답이 나오기 쉽다는 건 알아 둡시다."], expect: [{ q: "“그럼 ‘반대해 줘’라고 하면 되겠네요.”", a: "“해 볼 만해요. 시켜서 나온 반대도 틀릴 수 있으니 까닭을 확인합니다. 이따 지민이 그걸 해요.”" }], tip: ["막대는 사람이 편든 횟수를 1로 놓고 AI를 1.49로 그렸다. 답 가운데 몇 %인지를 나타내지 않는다."] },
    { id: "s1", name: "장면 1. 고깃집", min: 4, steps: STEPS(S1), view: <Page title="장면 1" sample><StopPlay alias lines={S1} kind="오해" why="은수의 “가볍게”는 적게 먹자는 뜻이고, 도윤은 편하게 가자는 뜻으로 들었다." examples={["은수: 내가 말한 ‘가볍게’가 무슨 뜻으로 들렸어?", "은수: 나는 배부르지 않게 먹자는 뜻이었어."]} /></Page>,
      say: ["읽는 사람은 천천히 읽어 주세요. 관객은 말이 어긋나기 시작한 곳에서 ‘멈춤’을 외칩니다.", "여기서 은수가 같은 말을 더 크게 하면 풀릴까요? 은수의 대사를 하나 바꿔 봅시다.", "활동지 1번 표의 이 장면 줄에 처음 든 손을 ○표 하고, 까닭이 되는 말을 한마디 적으세요."], expect: [{ q: "“도윤이 그냥 고기가 먹고 싶었던 거 아니에요?”", a: "“그럴 수도 있지요. 어떻게 물어보면 알 수 있을까요?”" }],
      tip: ["[다음 줄]이나 ▶로 한 줄씩 낸다. 관객이 외치면 [멈춤]을 누른다. 줄 아래에 빨간 띠가 걸린다.", "[1 손들기]에서 두 수를 적는다. [2 대사 바꾸기]에서 바꿀 대사를 누르면 바로 아래에 노란 칸이 생긴다. 받아 적고 [이 줄부터 다시 읽기]를 누른다.", "잘못 눌렀으면 [원래 대본으로], [이어 읽기], [처음부터]를 누른다.", "답: 못 알아들었다(오해).", "판단 기준(네 장면 모두 같다): 대본에 상대 말을 되말한 줄이 있고 상대가 “맞아”라고 했으면 생각이 다른 것이다. 그런 줄이 없이 같은 낱말을 서로 다른 뜻으로 쓰고 있으면 못 알아들은 것이다. 이 장면에는 되말한 줄이 없다.", "“맞아”가 없어도, 상대가 내 뜻을 바르게 되말한 다음 다르게 보는 까닭을 말하면 생각이 다른 것이다(장면 4).", "활동지에 적을 말의 예. 장면 1: 가볍게. 장면 2: “맞아”. 장면 3: 요약. 장면 4: “뜻은 이해했습니다”.", "멈추기 좋은 곳: “고깃집”이 나온 다음, 또는 마지막 줄 다음."] },
    { id: "s2", name: "장면 2. 시합 전날", min: 4, steps: STEPS(S2), view: <Page title="장면 2" sample><StopPlay alias lines={S2} kind="의견 차이" why="도윤이 먼저 되말했고 은수가 “맞아”라고 했다. 뜻은 같고, 중요하게 보는 것이 다르다." examples={["은수: 왜 든든하게 먹는 게 낫다고 생각해?", "은수: 나는 속이 더부룩하면 못 뛰어서 그래. 너는 뭐가 걱정이야?"]} /></Page>,
      say: ["첫 줄은 장면 1과 똑같습니다. 무엇이 달라지는지 잘 들어 보세요.", "도윤은 못 알아들은 걸까요? 무엇을 보고 알 수 있나요?", "활동지 1번 표의 이 장면 줄에 처음 든 손을 ○표 하고, 까닭이 되는 말을 한마디 적으세요."], expect: [{ q: "“누가 맞아요?”", a: "“오늘은 그걸 정하지 않습니다. 어떻게 말을 이어 갈지만 정해요.”" }],
      tip: ["장면 1과 같은 차례로 한다. 다른 두 명이 읽는다.", "답: 생각이 다르다(의견 차이). 둘째 줄에서 도윤이 되말했고 셋째 줄에서 은수가 “맞아”라고 했다.", "멈추기 좋은 곳: “가볍게 먹자고. 가볍게!” 다음."] },
    { id: "diff", name: "무엇이 달랐나", min: 2, view: <Page title="갈라진 한마디"><Col gap={36} style={{ justifyContent: "center" }}>
      <Row gap={40}><Paper title="장면 1" style={{ flex: 1, minHeight: 370, display: "flex", flexDirection: "column" }}><div style={{ flex: 1, display: "grid", placeItems: "center", border: "5px dashed #8fa398", borderRadius: 10, fontSize: 52, fontWeight: 700 }}>되말하기가 없었다</div></Paper>
        <Paper title="장면 2" tone="mint" style={{ flex: 1, minHeight: 370 }}><Col gap={26}><Bubble who="도윤" size={48}>“배부르지 않게 먹자는 거지?”</Bubble><Bubble who="은수" side="right" size={48}>“맞아.”</Bubble></Col></Paper></Row>
      <Row gap={24} align="center" style={{ justifyContent: "center", fontSize: 50, fontWeight: 700 }}><span>되말한 다음</span><Flap id="b" label="누르면 열린다" size={50} minH={110} style={{ width: 440 }}><b>“맞아, 그런데”</b></Flap><span>가 나오면 생각이 다른 것이다.</span></Row>
    </Col></Page>,
      say: ["두 장면은 첫 줄이 같았어요. 장면 2에만 있는 대사 한 줄을 찾아 주세요.", "5차시에 ‘내가 알아들은 건 ~야. 맞아?’를 연습했지요. 그게 여기서 쓰입니다.", "(빈칸을 연 뒤) 활동지 갈림길의 괄호에도 이 말을 쓰세요."], tip: ["학생이 찾을 대사는 상대의 말을 되말한 줄이다. 화면에 나와 있다. 빈칸은 학생이 답한 뒤 연다. 빈칸 답: “맞아, 그런데”"] },
    { id: "s3", name: "장면 3. 요약해 줘", min: 4, steps: STEPS(S3), view: <Page title="장면 3" sample><StopPlay lines={S3} kind="오해" why="학생은 짧게 줄여 달라는 뜻이고, AI는 쉬운 말로 바꾸라는 뜻으로 받았다." examples={["“‘요약’을 어떤 뜻으로 알아들었는지 말해 줘.”", "“세 문장으로 줄여 줘. 낱말은 그대로 둬도 돼.”"]} /></Page>,
      say: ["이번 상대는 AI입니다. 이런 적 있으면 살짝 웃어도 됩니다.", "같은 말을 세 번 했는데 왜 안 풀렸을까요? 학생의 대사를 바꿔 봅시다.", "활동지 1번 표의 이 장면 줄에 처음 든 손을 ○표 하고, 까닭이 되는 말을 한마디 적으세요."], expect: [{ q: "“‘제대로 해’라고 해요.”", a: "“그 말을 들은 AI는 무엇을 고쳐야 하는지 알 수 있을까요?”" }],
      tip: ["장면 1과 같은 차례로 한다. AI 역도 학생이 읽는다.", "답: 못 알아들었다(오해). 되말한 줄이 없고, “요약”을 학생은 ‘짧게’로, AI는 ‘쉽게’로 쓰고 있다.", "멈추기 좋은 곳: 두 번째 AI 대사 다음."] },
    { id: "s4", name: "장면 4. 지민의 “고등학생은”", min: 5, steps: STEPS(S4), view: <Page title="장면 4. 4월 14일" sample><StopPlay lines={S4} kind="의견 차이" why="AI는 지민의 뜻을 먼저 말한 다음, 다르게 보는 까닭을 댔다." spot={{ at: [3, 0], why: "“고등학생 전체로 말하고 싶다는 뜻은 이해했습니다.” AI가 지민의 뜻을 되말한 부분이다.", check: { q: "“한 학교 2학년 120명”은 맞는 말일까?", a: "맞다. 10차시 자료에서 확인할 수 있다." } }} /></Page>,
      say: ["AI의 첫 대답과 두 번째 대답을 견줘 보세요. 지민이 무엇을 물었을 때 달라졌나요?", "지민은 또 못 알아들었다고 합니다. 그럴까요? 동시에 손들어 봅시다.", "AI가 든 까닭이 맞는지도 봐야 해요. 지난 시간 자료에 답이 있습니다.", "활동지 1번 표의 이 장면 줄에 처음 든 손을 ○표 하고, 까닭이 되는 말을 한마디 적으세요."], expect: [{ q: "“AI 말이 맞으니까 AI 말대로 해야죠.”", a: "“까닭이 맞는지 봤으니 이제 지민이 정할 차례예요. 어떻게 정하는지는 13차시에 봅니다. 오늘은 지민의 다음 말까지만 씁니다.”" }],
      tip: ["마지막 줄 다음에 멈춘다. 손을 든 뒤 [2 까닭이 되는 말]을 누르고, 학생이 나와 AI가 되말한 부분을 누른다. 한 번 더 누르면 표시가 지워진다.", "답: 생각이 다르다(의견 차이). 누를 곳: “고등학생 전체로 말하고 싶다는 뜻은 이해했습니다.”", "“‘맞아’가 없는데요”라고 하면: “지민이 ‘맞아’라고 하지 않았을 뿐, AI는 지민의 뜻을 바르게 되말했어요. 그다음에 다르게 보는 까닭을 말했으니 생각이 다른 것입니다.”", "여기서는 바꾼 대사를 적지 않는다. 활동지에서 각자 쓴다."] },
    { id: "fork", name: "갈림길에 올리기", min: 3, view: <Page title="어느 길일까"><Fork cards={[
      { id: "a", t: "고깃집", at: "L", why: "“가볍게”를 다르게 들었다." }, { id: "b", t: "시합 전날", at: "R", why: "되말했고 “맞아”가 있었다." }, { id: "c", t: "요약해 줘", at: "L", why: "“요약”을 다르게 들었다." }, { id: "d", t: "고등학생은", at: "R", why: "AI가 지민의 뜻을 말했다." },
      { id: "e", t: "“네 말은 알겠는데, 그건 좀 아니야.”", at: "M", split: true, why: "“알겠는데”라고만 했지 무엇을 알아들었는지 말하지 않았다. “어떻게 알아들었어?”라고 물어야 길이 정해진다." }]} /></Page>,
      say: ["마지막 카드가 어렵습니다. 알겠다고 했으니 오른쪽일까요?", "활동지 갈림길의 점선 칸 두 개도 채우세요. 위는 ‘못 알아들음’, 아래는 ‘생각이 다름’입니다."], expect: [{ q: "“‘알겠는데’라고 했잖아요.”", a: "“5차시에 ‘알겠어’를 못 쓰게 했던 까닭을 떠올려 보세요.”" }],
      tip: ["다섯 명이 나와 한 장씩 옮긴다. 이유를 대고 되돌릴 수 있다. 되돌린 카드에는 빨간 점이 남는다.", "왼쪽: 고깃집, 요약해 줘. 오른쪽: 시합 전날, 고등학생은.", "“네 말은 알겠는데, 그건 좀 아니야.”는 갈리는 카드다. 가운데에 둔다."] },
    { id: "name", name: "오늘 한 일의 이름", min: 3, steps: 3, view: <Page title="오해와 의견 차이"><Col gap={32} style={{ justifyContent: "center" }}>
      <Row gap={40}><Step n={1} style={{ flex: 1 }}><Side c="#c93a22" name="못 알아들음" sub="오해" a="내 뜻이 다르게 전해졌다." b="다시 설명한다" /></Step><Step n={2} style={{ flex: 1 }}><Side c="#1f66a8" name="생각이 다름" sub="의견 차이" a="뜻은 같은데 판단이 다르다." b="까닭을 듣는다" /></Step></Row>
      <Flap id="how" label="어떻게 가렸지?" size={52} minH={120}><b>되말하기로 가린다</b></Flap>
      <Step n={3}><T size={44}>무턱대고 편드는 말은 <Hi><b>맞장구</b></Hi></T></Step>
    </Col></Page>,
      say: ["의견 차이를 오해로 여기면 같은 설명을 더 크게 하게 됩니다. 상대는 벌써 알아들었는데요.", "오해인데 까닭부터 따지면 서로 다른 이야기를 하게 됩니다. 그래서 되말하기가 먼저예요."], expect: [{ q: "“둘 다일 때는요?”", a: "“있습니다. 먼저 뜻을 맞추고, 그래도 다르면 까닭을 들으세요.”" }], tip: ["“어떻게 가렸지?”라고 묻고 답을 들은 뒤 덮개를 연다."] },
    { id: "order", name: "되말한 뒤에 반대하기", min: 2, view: <Page title="반대하는 순서" center><Order id="o" size={54} items={["“나는 ~라고 생각해.”", "“네 말은 ~라는 거지?”", "“왜냐하면 ~야.”"]} answer={[1, 0, 2]} why="먼저 상대 말을 돌려주고, 내 생각과 까닭을 말한다." /></Page>,
      say: ["반대하기 전에 상대 말을 한 번 돌려줍니다. ‘맞아’를 듣고 나서 내 생각과 까닭을 말해요.", "활동지의 두 줄이 이 순서입니다."], tip: ["자리에서 말하면 교사가 옮긴다. 줄을 누르고 [위로] [아래로]를 누른다.", "답: ① “네 말은 ~라는 거지?” ② “나는 ~라고 생각해.” ③ “왜냐하면 ~야.”"] },
    { id: "write", name: "혼자 쓰기", min: 9, view: <Page title="지민의 다음 대사"><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={30}>
      <div style={{ background: "#fff", border: "2px solid #bccdc3", borderLeft: "14px solid #1f66a8", borderRadius: 6, padding: "18px 30px" }}><p style={{ fontSize: 32, fontWeight: 700, color: "#1f66a8" }}>AI가 한 말</p><p style={{ fontSize: 42, lineHeight: 1.4, fontWeight: 500 }}>고등학생 전체로 말하고 싶다는 뜻은 이해했습니다. 다만 한 학교 2학년 120명의 답입니다.</p></div>
      <Paper tone="yellow"><p style={{ fontSize: 46, lineHeight: 1.9 }}>네 말은 <Blank w={420} />라는 거지?<br />나는 <Blank w={420} />라고 생각해.<br />왜냐하면 <Blank w={520} />.</p></Paper>
      <Data /></Col><Timer id="w" sec={480} /></Row></Page>,
      say: ["‘또 못 알아들었네’를 지우고 다른 두 줄을 씁니다. AI와 같은 생각이어도 되고, 달라도 됩니다.", "까닭은 자료에 있는 것으로 쓰거나, 짐작이면 짐작이라고 씁니다."], tip: ["타이머는 8분이다.", "돌아다니며 볼 것: 첫 줄에 자기 주장을 쓴 학생. “이건 누구의 말인가요?”라고 묻는다.", "잘 쓴 답의 기준: 첫 줄은 AI의 말을 돌려준 것이다(“2학년 120명에게만 물었으니 고등학생 전체로 쓰기 어렵다는 거지?”). 둘째 줄은 내 생각과 까닭이고, 까닭이 자료에 없으면 짐작이라고 적었다."] },
    { id: "listen", name: "두 사람 듣기", min: 2, view: <Page title="AI 역에게 읽어 주기"><Col gap={36} style={{ justifyContent: "center" }}><T size={46}>AI 역은 첫 줄을 듣고 <b>“맞아”</b> 또는 <b>“그 뜻이 아니야”</b>로만 답한다.</T><Row gap={40}><Memo id="keep" label="지민의 생각을 지키는 대사" h={420} style={{ flex: 1 }} /><Memo id="change" label="지민의 생각을 바꾸는 대사" h={420} style={{ flex: 1 }} /></Row></Col></Page>,
      say: ["제가 AI를 맡겠습니다. 두 명이 읽어 주세요. 한 명은 지민의 생각을 지키는 쪽, 한 명은 바꾸는 쪽이면 좋겠어요."], expect: [{ q: "한쪽만 나온다", a: "“반대쪽으로 쓴 사람이 없으면 제가 한 줄 읽어 보겠습니다.” 아래 예시를 읽는다." }],
      tip: ["학생이 첫 줄(되말하기)을 읽으면 교사가 AI가 되어 답한다. “2학년 120명에게만 물었으니 고등학생 전체로 쓰기 어렵다는 거지?”와 비슷하면 “맞아”, 자기 주장을 말했으면 “그 뜻이 아니야”라고 한다.", "바꾸는 쪽 예시: “나는 ‘우리 학교 2학년’으로 줄여야 한다고 생각해. 왜냐하면 다른 학교에는 묻지 않았으니까.”", "지키는 쪽 예시: “나는 그래도 고등학생 이야기로 읽히면 좋겠다고 생각해. 왜냐하면 다른 학교도 비슷할 것 같아. 이건 짐작이야.”", "어느 쪽이 맞는지 정하지 않는다. 짐작을 짐작이라고 밝혔으면 잘 쓴 것이다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Exit q={<>친구: “5분 안에 끝내자는 거지?”<br />나: “맞아.”<br />친구: “나는 8분은 있어야 한다고 봐.”<br />오해일까, 의견 차이일까? 까닭도 한마디.</>} after="먼저 되말하고, 그래도 다르면 까닭을 듣는다." next="AI가 써 준 결론이 내 것보다 멋지다. 그걸 내도 될까?" />,
      say: ["활동지 맨 아래에 한 줄 쓰세요. 다음 시간에는 여러분이 심의 위원입니다. 활동지는 걷겠습니다."], tip: ["답: 의견 차이. 친구가 내 말을 되말했고 내가 “맞아”라고 했다. 그다음에 친구가 다른 생각을 말했다.", "오늘의 한 문장은 학생이 답을 쓴 뒤에 연다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 대본은 칠판에 나오므로 따로 나눠 주지 않는다.", "수업 전에 읽을 학생 8명(장면마다 2명)을 정해 두면 빠르다.", "활동지 산출물: 지민의 다음 대사 두 줄(되말하기 한 줄, 내 의견과 까닭 한 줄)."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 8장(장면 3)을 뺀다. 10장의 “요약해 줘” 카드도 빼고 네 장으로 한다.", "모자라면 12장은 활동지 문장 틀을 가리키는 것으로 대신한다.", "남으면 장면 2를 끝까지 이어 본다. 은수와 도윤이 둘 다 받아들일 만한 저녁을 정한다. 생각이 같아지지 않아도 정할 수 있다는 것을 짚는다. 13차시의 준비가 된다."] },
    { title: "자주 나오는 오해", items: ["“반대하면 못 알아들은 것이다.” 되말하기가 맞았다면 알아들은 것이다.", "“의견 차이는 한쪽이 틀린 것이다.” 중요하게 보는 것이 다를 때가 있다. 다만 까닭에 사실이 들어 있으면 그 사실은 확인한다.", "“AI가 반대하면 AI가 옳다.” 까닭이 자료와 맞는지 본다.", "“되말하면 찬성한 것이다.” 되말하기는 들은 것을 돌려주는 일이다."] },
    { title: "지킬 것", items: ["반 친구의 실제 다툼을 예로 꺼내지 않는다. 학생이 꺼내면 “대본 속 두 사람으로 바꿔 이야기하자”고 한다. 반에 은수나 도윤이 있으면 대본의 이름을 바꾼다. 장면 1, 2의 [이름을 가, 나로 읽기]를 누르면 된다.", "고민 상담을 AI와 나눈 경험을 발표시키지 않는다.", "읽기 싫은 학생은 “멈춤” 심판이나 손든 수를 세는 일을 맡는다.", "“AI가 일부러 아첨한다”고 말하지 않는다."] },
    { title: "앉아서 하는 방법", items: ["읽는 학생은 자리에서 읽어도 된다. 멈출 줄과 바꿀 대사는 앉은 학생이 말하고 교사가 누른다."] },
    { title: "예시 답", items: ["갈림길 점선 칸: 위는 못 알아들음(오해), 아래는 생각이 다름(의견 차이).", "되말하기: 네 말은 2학년 120명에게만 물었으니 고등학생 전체로 쓰기 어렵다는 거지?", "의견(바꾸는 쪽): 나는 “우리 학교 2학년”으로 줄여야 한다고 생각해. 왜냐하면 다른 학교에는 묻지 않았으니까. (자료에 있다)", "의견(지키는 쪽): 나는 그래도 고등학생 이야기로 읽히면 좋겠다고 생각해. 왜냐하면 다른 학교도 비슷할 것 같아. (짐작이다)", "의견(다른 길): 나는 결론은 줄이고, 맨 끝에 다른 학교도 궁금하다고 쓰면 좋겠다고 생각해. 왜냐하면 안 물어본 것과 궁금한 것은 나눠 쓸 수 있으니까.", "지키는 쪽을 틀렸다고 지우지 않는다. 짐작이라고 표시했으면 잘 쓴 것이다. 결정은 13차시에서 한다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 지민의 결론을 넣고 먼저 “이 결론 어때?”, 다음에 “내 뜻을 되말하고, 반대한다면 까닭을 말해 줘”라고 묻는다. 두 답의 다른 점을 찾고, 까닭이 자료와 맞는지 본다.", "답이 매번 다르므로 9장의 대본도 함께 둔다. 수업 전에 한 번 해 본다. 하지 않아도 수업이 된다. 학생 이름이나 고민은 넣지 않는다."] },
    { title: "확인한 사실과 출처 (확인일 2026-12-22)", items: ["4장. 2026-03-26 「Science」(DOI 10.1126/science.aec8352). 언어 모델 11종이 일반적인 조언과 온라인 게시판 갈등 사례에서 사람보다 평균 49% 더 자주 사용자의 편을 들었다. 2,400명 넘게 참여한 실험에서 맞장구치는 AI와 갈등을 이야기한 사람은 자기가 옳다고 더 확신했고 사과하거나 관계를 바로잡으려는 뜻이 줄었다. 논문 본문이 아니라 보도자료로 확인했다. https://www.eurekalert.org/news-releases/1120819"] },
  ],
};
export default lesson;
