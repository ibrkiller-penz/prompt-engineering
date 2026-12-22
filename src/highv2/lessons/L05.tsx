import { useBoard, useStep } from "../store";
import { Blank, Btn, Col, Cover, Flap, Memo, Page, Paper, Pic, Row, Steps, T, Talk, Timer, Vote } from "../kit";
import { Count321, LastLine, NextTime, TimedExample, UnderMemo, UnderWords, VoteRows } from "../widgets/bits567";
import { ClassRuler, PlainRuler } from "../widgets/ClassRuler";
import type { Lesson } from "../types";

function Asked() {
  const on = useStep() >= 3;
  return (
    <Row gap={50} style={{ flex: 1, minHeight: 0 }}>
      <Col flex="0 0 850px" gap={30} style={{ justifyContent: "center" }}>
        <Talk size={46} right={["지민"]} lines={[{ who: "지민", text: "내 개요 간단하게 봐 줘." }, { who: "태오", text: <>응!<br /><span style={{ fontSize: 32, color: "#41574b" }}>(1분 뒤)</span><br />다 봤어.<br />맞춤법 두 개 틀렸어.</> }, { who: "지민", text: "…그게 다야?" }]} />
      </Col>
      <Col gap={22}>{on && <><Vote id="did" options={["들어줬다", "안 들어줬다"]} size={42} /><Flap id="wanted" label="지민이 궁금했던 것" minH={150} size={44}><p>지민이 궁금했던 것<br /><b>탐구 질문이 괜찮은가</b></p></Flap></>}</Col>
    </Row>
  );
}
function Minutes() {
  const step = useStep();
  if (step >= 1) return <ClassRuler k="min" side="cm" h={560} />;
  return (
    <Row gap={60} align="center" style={{ flex: 1 }}>
      <Col gap={50}>
        <T size={56} b>몇 분짜리를 준비할까?</T>
        <T size={48}>활동지 2번에 쓰세요.</T>
        <Paper style={{ padding: "40px 30px" }}><PlainRuler k="min" /></Paper>
        <T size={40}>10분이 넘으면 손을 머리 위로 든다.</T>
      </Col>
      <Col flex="0 0 600px" gap={26}><Timer id="m" sec={15} size={150} /><Count321 h={250} /></Col>
    </Row>
  );
}
const MEAN = [["짧게", "시간이나 분량"], ["어려운 말 없이", "낱말"], ["꾸미지 않고", "모양"], ["중요한 것만", "내용"]];
const ASKS = ["발표 자료 간단하게 만들어 줘.", "교실 게시판 보기 좋게 꾸며 줘."];
function Pairs() {
  const [r, setR] = useBoard("round", 0);
  return (
    <Row gap={60} style={{ flex: 1, minHeight: 0 }}>
      <Col gap={30} style={{ justifyContent: "center" }}>
        <p style={{ fontSize: 54, fontWeight: 700, background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 6, padding: "14px 34px" }}>“내가 알아들은 건 ~야. 맞아?”</p>
        <Steps size={46} items={["뜻을 정해 적고 가린다", "부탁한다", "되말한다", <>“맞아”가 나올 때까지<br /><span style={{ fontSize: 36 }}>세 번 만에 못 맞히면 뜻을 보여 준다.</span></>]} />
      </Col>
      <Col flex="0 0 760px" gap={24}>
        <Row gap={16}>{["1판", "2판"].map((l, i) => <Btn key={l} on={r === i} style={{ flex: 1, fontSize: 42 }} onClick={() => setR(i)}>{l}</Btn>)}</Row>
        <div style={{ background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "26px 34px" }}><p style={{ fontSize: 36 }}>{r ? "복도 쪽" : "창가 쪽"}이 부탁한다</p><p style={{ fontSize: 47, fontWeight: 700, lineHeight: 1.35, whiteSpace: "nowrap" }}>“{ASKS[r]}”</p></div>
        <Timer key={r} id={`pair${r}`} sec={180} size={180} cues={[{ left: 30, text: "“맞아?”까지 말했나요?" }]} />
      </Col>
    </Row>
  );
}
const SPARE = "“내가 알아들은 건, 뒷자리에서도 읽히게 글자를 크게 하고 사진은 세 장만 붙이는 거야. 맞아?”";
function Which() {
  const [on, setOn] = useBoard("spare", false);
  return <Col gap={26}>
    <UnderMemo id="said" labels={["문장 1", "문장 2"]} h={on ? 190 : 260}><Btn on={on} onClick={() => setOn(!on)}>{on ? "예비 문장 닫기" : "예비 문장 열기"}</Btn></UnderMemo>
    {on && <Paper tone="yellow" style={{ padding: "16px 26px" }}><UnderWords id="spare" text={SPARE} size={44} /></Paper>}
  </Col>;
}
type Spot = { k: string; t: string; bad: boolean; why: string };
const SPOTS: Spot[] = [
  { k: "topic", t: "잔반", bad: false, why: "주제는 맞아요." },
  { k: "way", t: "줄이는 방법을 제안하는", bad: true, why: "지민은 제안하지 않는다." },
  { k: "page", t: "A4 5쪽", bad: true, why: "과제는 2쪽이다." },
  { k: "kind", t: "보고서", bad: false, why: "보고서는 맞아요." },
];
function Fix() {
  const step = useStep();
  const [hit, setHit] = useBoard<Record<string, boolean>>("hit", {});
  const [last, setLast] = useBoard<string | null>("last", null);
  const live = step >= 1;
  const sp = (k: string) => { const s = SPOTS.find((x) => x.k === k)!; const on = hit[k];
    return <button type="button" aria-pressed={!!on} onClick={() => { setHit((p) => ({ ...p, [k]: !p[k] })); setLast(k); }} style={{ display: "inline", fontWeight: 700, padding: "8px 14px", borderRadius: 8, lineHeight: 1.7, border: `4px ${on ? "solid" : "dashed"} ${on ? (s.bad ? "#c93a22" : "#1b7355") : "#8199ae"}`, background: on ? (s.bad ? "#ffd9d0" : "#dcefe4") : "#fff", textDecoration: on && s.bad ? "line-through" : "none", textDecorationThickness: 5 }}>{s.t}</button>; };
  const lines = [
    { who: "지민", t: <>급식 잔반 탐구 보고서의 개요를 다시 짤 거야. 만들기 전에 네가 알아들은 것을 먼저 말해 줘.</> },
    { who: "AI", t: <>제가 알아들은 건 이렇습니다. {sp("topic")}을 {sp("way")} {sp("page")} {sp("kind")}입니다. 맞나요?</> },
    { who: "지민", t: <>두 군데가 달라. 방법을 제안하지 않아. 잔반이 무엇에 따라 달라지는지 알아볼 거야. 그리고 2쪽이야.</> },
    { who: "AI", t: <>다시 말해 보겠습니다. 우리 학교 급식 잔반이 무엇에 따라 달라지는지 알아보는 A4 2쪽 보고서입니다. 맞나요?</> },
    { who: "지민", t: <>맞아. 탐구 질문은 “우리 학교 급식 잔반은 무엇에 따라 달라질까?”로 할게.</> },
  ];
  const shown = Math.min(4, step), cur = SPOTS.find((s) => s.k === last);
  const found = SPOTS.filter((s) => s.bad && hit[s.k]).length;
  return <>
    <div className="hv-talk" style={{ gap: 14, flex: 1, justifyContent: shown < 2 ? "center" : "flex-start" }}>{lines.map((l, i) => {
      if (i > shown) return null; const big = i > shown - 2;
      return <div key={i} className={`hv-bubble ${l.who === "AI" ? "ai left" : "right"}`} style={{ maxWidth: "90%", transition: "opacity .2s" }}><b style={big ? undefined : { fontSize: 28, paddingTop: 8 }}>{l.who}</b><p style={{ fontSize: big ? 42 : 28, padding: big ? undefined : "8px 22px", color: big ? undefined : "#41574b" }}>{l.t}</p></div>;
    })}</div>
    {live && <div style={{ minHeight: 92, display: "flex", alignItems: "center", gap: 30, background: step >= 5 ? "#17402f" : "#fff", color: step >= 5 ? "#fff" : undefined, borderRadius: 8, border: "2px solid #bccdc3", padding: "10px 34px", fontSize: step >= 5 ? 54 : 40, fontWeight: 700 }}>
      {step >= 5 ? <span>개요를 받기 전에 고친 곳: 2군데</span> : step > 1 ? <span>찾은 곳 {found} / 2</span> : <><span style={{ flex: "none" }}>어긋난 곳을 누른다. 찾은 곳 {found} / 2</span>{cur && hit[cur.k] && <span style={{ color: cur.bad ? "#c93a22" : "#1b7355" }}>{cur.bad ? "어긋남. " : "맞음. "}{cur.why}</span>}</>}
    </div>}
  </>;
}

const lesson: Lesson = {
  n: 5,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={5} unit="맞추기" title={<><span style={{ whiteSpace: "nowrap" }}>“간단하게”는</span> 몇 분일까</>} ask="같은 말이면 같은 뜻일까?" img="/img/prompt/lesson-05.webp" alt="거울 앞에서 손가락으로 길이를 보이는 손님과 미용사" />,
      say: ["오늘은 말없이 표시하는 활동이 두 번 있습니다. 옆 사람 답을 보지 않는 것이 규칙이에요. 활동지에 이름부터 써 주세요."], expect: [{ q: "“틀리면 어떡해요?”", a: "“오늘 눈금에는 정답이 없어요. 여러분이 떠올린 만큼 표시하면 됩니다.”" }] },
    { id: "last", name: "지난 시간: “더 좋게”를 바꿔 보자", min: 3, view: <Page title="“더 좋게 써 줘”"><Row gap={44} align="center"><Pic src="long-script" alt="바닥까지 늘어진 긴 원고를 들고 놀란 태오" w={300} /><Col gap={20}><T size={40}>태오의 방송은 3분인데 원고는 7분이었다.<br />이 부탁을 콕 집어 바꾸면?</T><Memo id="better" h={180} label="들은 답" /></Col><Timer id="p" sec={30} size={130} label="짝에게 30초" /></Row>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22 }}>{["내 문제를 알아들었나", "중요한 기준을 지켰나", "시키지 않은 것이 들어왔나", "무엇이 되면 끝인가"].map((t, i) => <Flap key={t} id={`q${i}`} label={`네 가지 질문 ${i + 1}`} size={42}><p><b className="hv-num">{i + 1}</b><br />{t}</p></Flap>)}</div></Page>,
      say: ["지난주에 우리가 ‘더 좋게 서 보세요’만 세 번 말했죠. 무엇을 바꿀지 알기 어려웠습니다. 이번에는 태오를 도와서 AI가 바로 고칠 수 있는 부탁으로 바꿔 보세요. 짝에게 30초 말합니다."], expect: [{ q: "“짧게 써 줘요.”", a: "“얼마나 짧게요? 숫자를 하나 넣어 볼까요?”" }],
      tip: ["짝과 30초 말한다. 두 명이 말하면 판서 칸에 적는다. 그다음 덮개를 하나씩 열고, 방금 나온 답이 몇 번 질문에서 나왔는지 손가락으로 든다.", "예시 답: “3분 안에 읽히게 줄여 줘”(2번). “통계 10개 중 하나만 남기고 빼 줘”(3번). “듣는 친구가 오늘 밤 할 일 하나를 알게 되면 끝이야”(4번).", "결석한 학생도 화면의 두 문장만 보고 답할 수 있다."] },
    { id: "asked", name: "지민의 부탁", min: 3, steps: 3, view: <Page title="태오는 부탁을 들어준 걸까?" sample><Asked /></Page>,
      say: ["태오는 부탁을 들어준 걸까요? 5초 생각하고 손을 듭니다.", "(투표 뒤) 지민은 탐구 질문이 괜찮은지 궁금했대요. 그 말을 했나요?"], expect: [{ q: "“지민이 잘못했네, 말을 안 했잖아요.”", a: "“그럴 수 있죠. 그런데 지민은 말했다고 생각해요. ‘간단하게 봐 달라’고요. 이 말이 왜 이렇게 갈리는지 우리 반으로 알아봅시다.”" }, { q: "“개요에 질문이 없었잖아요.”", a: "지민은 1차시 뒤에 질문 하나를 써 넣었지만 괜찮은지 자신이 없었다. 질문은 12번 장에서 정해진다." }],
      tip: ["[다음]마다 대화가 한 줄씩 나오고, 네 번째에 투표가 나온다. 투표 뒤 덮개를 연다.", "정답은 없다. 태오는 들은 말대로 했다. 지민이 바란 일은 되지 않았다. 둘 다 거짓말을 하지 않았다."] },
    { id: "hair", name: "앞머리 조금만", min: 3, view: <Page title="“앞머리 조금만 잘라 주세요.”"><Row gap={60} align="center" style={{ flex: 1 }}><Col gap={54}><T size={76} b>몇 cm를 자를까?</T><Paper style={{ padding: "50px 30px" }}><PlainRuler k="cm" /></Paper><T size={48}>활동지 1번 눈금에 말없이 표시하세요.</T></Col><Col flex="0 0 600px" gap={26}><Timer id="h" sec={20} size={150} /><Count321 h={270} /></Col></Row></Page>,
      say: ["앞머리를 자르러 왔어요. ‘조금만요.’ 여러분이라면 몇 cm일까요? 말하지 말고 눈금에 점을 찍습니다. 셋을 세면 손가락을 벌려서 길이를 보여 주세요. 들고 있는 채로 주위를 둘러보세요."], expect: [{ q: "“저는 앞머리가 없는데요.”", a: "“친구가 잘라 달라고 했다고 생각하고 찍어 주세요.”" }], tip: ["타이머 20초가 끝나면 [셋, 둘, 하나]를 누른다. ‘들기!’가 뜨면 엄지와 검지를 벌려 길이를 보인다. ‘들기!’를 누르면 처음 단추로 돌아간다."] },
    { id: "ruler", name: "우리 반의 “조금”", min: 4, view: <Page title="우리 반의 “조금”"><T size={40}>0에서 10cm까지. 이름은 쓰지 않습니다.</T><ClassRuler k="cm" h={500} /></Page>,
      say: ["나와서 자기 점을 그대로 찍어 주세요. 가장 먼 두 점을 이어 볼게요. 두 점의 주인 중에 까닭을 말해 줄 사람 있나요? 말하고 싶지 않으면 넘어가도 됩니다."], expect: [{ q: "“1cm면 티도 안 나요.” / “앞머리는 1cm도 커요.”", a: "“둘 다 ‘조금’이라고 말했네요. 미용사는 누구 말을 들어야 할까요?”" }, { q: "점이 몰리면", a: "“우리 반은 비슷하네요. 다음 말도 그런지 봅시다.”" }],
      tip: ["여섯 명쯤 나와서 자기 점을 찍는다. 눈금의 자리(세로 칸 어디든)를 누르면 된다. 방금 찍은 노란 점은 6초 안에 다시 누르면 지워진다. 그 뒤에는 [방금 점 지우기]를 누른다.", "나머지는 [수로 넣기]를 켜고 자리를 누른 뒤 손든 수를 넣는다.", "점이 두 개 이상이면 [가장 먼 두 점]이 켜진다. 평균은 보여 주지 않는다. 가운데 값을 찾는 활동이 아니다."] },
    { id: "minutes", name: "간단한 발표는 몇 분?", min: 4, steps: 1, view: <Page title="“간단한 발표 하나 준비해 줘.”"><Minutes /></Page>,
      say: ["이번에는 몇 분인지 숫자로 씁니다. 셋을 세면 손가락으로 듭니다. 어느 눈금이 더 넓게 퍼졌나요?"], expect: [{ q: "“수행평가면 5분, 조회 때면 1분이죠.”", a: "“좋은 말입니다. 상황이 다르면 같은 말도 달라져요. 그런데 부탁에는 상황이 없었죠.”" }],
      tip: ["타이머 15초, [셋, 둘, 하나]. 10분이 넘으면 손을 머리 위로 든다. [다음]을 누르면 0에서 20분까지 눈금이 나온다. 새로 여섯 명이 나온다.", "[앞의 눈금과 나란히]를 누르면 cm 눈금과 분 눈금이 위아래로 놓인다."] },
    { id: "meanings", name: "한 낱말, 여러 뜻", min: 2, view: <Page title="“간단하게” 안에 든 뜻"><div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>{MEAN.map(([t, s], i) => <Flap key={t} id={`m${i}`} label={`뜻 ${i + 1}`} size={64}><p><b style={{ fontSize: 76 }}>{t}</b><br /><span style={{ fontSize: 40 }}>{s}</span></p></Flap>)}</div><Memo id="more" label="우리 반이 찾은 다른 뜻" h={130} /></Page>,
      say: ["숫자만 갈린 게 아니에요. ‘간단하게’가 짧다는 뜻이 아닐 때도 있어요. 어떤 뜻이 또 있을까요?"], expect: [{ q: "“대충?”", a: "“그것도 있네요. ‘간단하게 해’가 ‘대충 해’로 들리면 큰일이죠. 빈 칸에 적을게요.”" }], tip: ["먼저 학생에게 두 개를 듣고 나서 덮개를 하나씩 연다.", "짧게(시간이나 분량), 어려운 말 없이(낱말), 꾸미지 않고(모양), 중요한 것만(내용). 네 뜻은 서로 다른 결과를 만든다."] },
    { id: "answers", name: "어느 대답이면 안심할까", min: 3, view: <Page title="지민이라면 어느 대답에 “맞아, 아니야”를 말할 수 있을까?"><VoteRows id="ans" cols={["손든 수"]} cardW={760} size={42} rows={[
      { t: "“응, 알겠어!”", verdict: "가릴 수 없다.", why: "무엇을 알았는지 나오지 않는다." },
      { t: "“간단하게 봐 달라는 거지?”", verdict: "가릴 수 없다.", why: "들은 말을 그대로 돌려줬다. 뜻은 아직 숨어 있다." },
      { t: "“탐구 질문이 괜찮은지만 봐 달라는 거지? 맞아?”", verdict: "가릴 수 있다.", why: "볼 곳이 정해졌다. 틀렸으면 지민이 바로 고쳐 준다." },
      { t: "“꼼꼼하게 봐 달라는 거지?”", verdict: "갈리는 카드.", why: "“꼼꼼하게”도 여러 뜻이다. 어디를 볼지는 모른다.", split: true }]} /></Page>,
      say: ["태오가 넷 중 하나로 대답했다고 합시다. 지민이 ‘맞아’ 하거나 ‘아니야’ 할 수 있는 대답은 몇 번인가요? 동시에 듭니다. 4번을 든 사람은 까닭을 말해 주세요."], expect: [{ q: "“2번도 물어본 거잖아요.”", a: "“지민이 ‘응’이라고 하면 태오는 무엇을 보게 될까요? 여전히 맞춤법일 수 있죠.”" }],
      tip: ["5초 생각하고 손가락 1, 2, 3, 4로 든다. 수를 넣은 뒤 줄마다 [해설]을 누른다. 해설을 열어도 손든 수는 남는다.", "가릴 수 있는 대답은 3번이다. 볼 곳이 ‘탐구 질문’으로 정해졌다.", "4번은 갈린다. ‘간단하게’의 반대라서 뜻을 조금은 확인해 주지만, 어디를 볼지는 모른다."] },
    { id: "pairs", name: "짝끼리 해 보기", min: 8, steps: 4, view: <Page title="“알겠어”는 쓸 수 없습니다"><Pairs /></Page>,
      say: ["부탁하는 사람은 속뜻을 하나 정하세요. 숫자나 대상을 넣어 구체적으로 씁니다. 듣는 사람은 틀려도 됩니다. ‘아니야’가 나오면 뜻에 한 발 가까워진 거예요."], expect: [{ q: "“그냥 물어보면 안 돼요?”", a: "“묻는 것도 좋습니다. 오늘은 내가 알아들은 것을 먼저 말하고 끝에 ‘맞아?’를 붙여 봅시다.”" }, { q: "“보기 좋게”를 “예쁘게”로만 바꾼 짝", a: "“예쁘게도 뜻이 갈려요. 멀리서 읽히게인가요, 색을 맞춘 건가요?”" }],
      tip: ["1판 3분(창가 쪽이 부탁), 바꿔서 2판 3분(복도 쪽이 부탁). 앞뒤 설명에 2분.", "부탁하는 사람은 자기 뜻을 활동지 3번에 한 줄로 쓰고 손으로 가린다. 부탁은 화면의 문장만 말한다. 듣는 사람이 되말하면 “맞아” 또는 “아니야”만 답한다. 세 번 만에 못 맞히면 뜻을 보여 준다.", "3명인 모둠은 한 명이 “알겠어”가 나오는지 지켜본다."] },
    { id: "which", name: "어느 낱말로 가렸을까", min: 3, view: <Page title="“맞아, 아니야”를 정하게 해 준 낱말은?"><Which /></Page>,
      say: ["방금 쓴 문장을 하나 불러 주세요. 이 중에 ‘맞아, 아니야’를 정하게 해 준 낱말은 무엇인가요? 나와서 밑줄을 그어 주세요."], expect: [{ q: "“숫자요.”", a: "“숫자가 있으면 쉽죠. 숫자가 없는 밑줄도 있나요?”" }],
      tip: ["두 짝의 문장을 받아 적는다. 펜으로 밑줄을 긋거나, [낱말 눌러 밑줄 긋기]를 켜고 낱말을 누른다. 다시 누르면 지워진다. 문장이 안 나오면 예비 문장을 연다.", "예비 문장의 답: “뒷자리에서도 읽히게”, “글자를 크게”, “세 장만”. “크게”는 갈릴 수 있다. “뒷자리에서도 읽히게”가 있어서 가릴 수 있다."] },
    { id: "name", name: "이름은 되말하기", min: 2, view: <Page title="방금 한 일에 이름을 붙이면?"><Flap id="n1" label="이름 열기" size={64} style={{ flex: 1.5 }}><p><b style={{ fontSize: 170, lineHeight: 1.4, color: "var(--unit)" }}>되말하기</b><br /><span style={{ fontSize: 60 }}>내가 알아들은 것을 말하고, 맞는지 묻는다.</span></p></Flap><Flap id="n2" label="하나 더" size={48} style={{ flex: 0.6 }}><p>이렇게 뜻을 맞춰 보는 일을 <b>“뜻 확인”</b>이라고 한다.</p></Flap></Page>,
      say: ["방금 한 일의 이름은 되말하기입니다. 들은 말을 똑같이 따라 하는 것과는 달라요. 내가 떠올린 뜻을 꺼내 놓아야 상대가 고쳐 줄 수 있습니다."], expect: [{ q: "“앵무새 아니에요?”", a: "“2번 대답이 앵무새였죠. 3번 대답에는 무엇이 더 있었나요?”" }], tip: ["‘방금 한 일에 이름을 붙이면?’을 묻고 위 덮개를 연다. 아래 덮개는 그다음에 연다."] },
    { id: "fix", name: "지민의 새 부탁", min: 4, steps: 5, view: <Page title="이번에는 먼저 말해 보라고 했다" sample><Fix /></Page>,
      say: ["AI가 되말했어요. 지민의 과제는 2쪽입니다. 메뉴를 바꾸자는 제안은 하지 않기로 했고요. 어긋난 곳을 찾아 눌러 주세요. 이걸 개요를 다 받은 뒤에 알았다면 어땠을까요?"], expect: [{ q: "“AI가 못 알아들었네요.”", a: "“지민의 첫 부탁에는 쪽수가 없었죠. AI는 짐작해서 말했고, 말해 줬기 때문에 고칠 수 있었어요.”" }],
      tip: ["[다음]을 한 번 눌러 AI의 첫 되말이 나오면 멈춘다. 학생이 나와 점선 칸을 누른다. 잘못 눌렀으면 다시 눌러 지운다.", "어긋난 곳: “줄이는 방법을 제안하는”(지민은 제안하지 않는다), “A4 5쪽”(과제는 2쪽). “잔반”과 “보고서”는 맞다.", "다섯째 줄 뒤에 한 번 더 누르면 ‘개요를 받기 전에 고친 곳: 2군데’가 뜬다."] },
    { id: "write", name: "활동지: 되말한 문장 두 개", min: 7, view: <Page title="뜻이 다르게 두 번 되말하기" center><Row gap={60} align="center"><Col gap={26}><Row gap={24}>{["간단하게", "보기 좋게"].map((t) => <p key={t} style={{ flex: 1, textAlign: "center", fontSize: 60, fontWeight: 700, background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "14px 0" }}>{t}</p>)}</Row><T size={44}>둘 가운데 하나를 고르세요. 상대는 AI도, 친구도 됩니다.</T>{["㉮", "㉯"].map((x) => <p key={x} style={{ fontSize: 46, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "18px 28px", whiteSpace: "nowrap" }}>{x} “내가 알아들은 건, <Blank w={330} /> 맞아?”</p>)}<TimedExample timer="w" sec={360}>“내가 알아들은 건, 어려운 말 없이 1학년도 읽을 수 있게 쓰는 거야. 맞아?”</TimedExample></Col><Timer id="w" sec={360} cues={[{ left: 60, text: "가릴 수 있는 낱말에 밑줄" }]} /></Row></Page>,
      say: ["한 낱말을 골라 뜻이 서로 다른 되말하기를 두 개 씁니다. 두 문장을 받은 사람이 서로 다른 결과를 만들면 잘 쓴 거예요. 다 쓴 사람은 가릴 수 있는 낱말에 밑줄을 그으세요."], expect: [{ q: "“두 번째가 생각이 안 나요.”", a: "“7번 화면의 네 뜻에서 하나 골라 보세요. 짧게, 어려운 말 없이, 꾸미지 않고, 중요한 것만.”" }], tip: ["타이머를 시작하고 1분이 지나면 예시가 저절로 가려진다. [예시 가리기]와 [예시 보기]로 바꿀 수 있다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 1, view: <LastLine q={<>누가 “알겠어”라고만 하면, 나는 이렇게 묻겠다:<br /><Blank w={1300} /></>} after="같은 말을 써도 뜻은 물어봐야 안다." />,
      say: ["활동지 맨 아래에 한 줄 쓰세요. 두 명만 읽어 보겠습니다."], expect: [{ q: "예시 답", a: "“네가 뭘 할 건지 먼저 말해 줄래?” / “어떻게 알아들었는지 한 문장으로 말해 봐.”" }], tip: ["1분 쓰고 두 명이 읽는다. 읽은 뒤 [다음]으로 오늘의 한 문장을 연다."] },
    { id: "next", name: "다음 시간", min: 1, view: <NextTime title="태오가 말하지 않은 다섯 가지">다음 주에는 우리 반이 AI가 됩니다.<br />스무 번만 물을 수 있어요.</NextTime>,
      say: ["오늘은 낱말 하나였습니다. 다음 주에는 부탁 전체에서 빠진 말을 찾아요. 태오 역을 할 사람 한 명이 필요하니 생각해 오세요. 활동지는 걷겠습니다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 지난 시간 활동지.", "활동지는 배율 100%로 인쇄한다. 10cm 눈금이 실제 길이로 나와야 한다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7번 장을 빼고 6번 장 끝에 말로 한다. 그래도 모자라면 9번 장을 한 판만 한다. 12번과 13번은 남긴다.", "남으면 9번 장에서 부탁을 하나 더 한다. “청소 깨끗하게 해 줘.” 또는 두 짝의 문장 ㉮㉯를 읽고 반이 원래 낱말을 맞힌다."] },
    { title: "앉아서 하는 방법", items: ["앞에 나오기 어려운 학생은 자리에서 값을 말하고 짝이나 교사가 찍는다."] },
    { title: "자주 나오는 오해", items: ["“숫자만 넣으면 된다.” 대상(누가 읽나), 뺄 것, 볼 곳도 맞고 틀림을 가리게 해 준다.", "“되말하기는 상대 말을 따라 하는 것이다.” 따라 하면 숨은 뜻이 그대로 숨는다.", "“AI가 이해했다고 했으니 됐다.” 무엇을 어떻게 이해했는지가 나와야 확인할 수 있다.", "“되말하기가 맞으면 내용도 맞다.” 되말하기는 뜻만 맞춘다. 사실이 맞는지는 9차시에 다룬다. 질문이 나오면 이 정도만 답한다."] },
    { title: "활동지 예시 답(4번)", items: ["간단하게 ㉮ “내가 알아들은 건, 3분 안에 끝나게 화면을 세 장만 만드는 거야. 맞아?” ㉯ “내가 알아들은 건, 길이는 그대로 두고 어려운 낱말을 쉬운 말로 바꾸는 거야. 맞아?”", "보기 좋게 ㉮ “내가 알아들은 건, 뒷자리에서도 읽히게 제목을 크게 쓰는 거야. 맞아?” ㉯ “내가 알아들은 건, 색을 두 가지만 써서 맞추는 거야. 맞아?”", "부족한 답: “내가 알아들은 건 잘 정리해 달라는 거야. 맞아?” 이럴 때는 “잘 정리한 것과 아닌 것을 어떻게 가려요?”라고 묻는다."] },
    { title: "조심할 점과 관찰", items: ["머리 길이 이야기가 특정 학생의 외모 이야기로 가지 않게 한다. 점의 주인을 교사가 지목하지 않는다.", "관찰(5~6명): 되말한 문장에 가릴 수 있는 낱말이 있는가."] },
    { title: "기기가 있을 때(5분)", items: ["13번 장 대신이 아니라 끝에 덧붙인다. 교사 화면의 AI에 “간단한 자기소개 글을 써 줄 거야. 쓰기 전에 네가 알아들은 것을 먼저 말해 줘”를 넣는다. 반이 어긋난 곳을 찾아 한 번 고쳐 준다. 학생의 실제 이름과 정보는 넣지 않는다.", "답이 되말하기로 오지 않으면 12번 장의 대화를 쓴다."] },
    { title: "사실 확인", items: ["이 차시에는 외부 사실이나 통계를 쓰지 않았다. 눈금의 값은 그날 우리 반의 답이다. 다른 반의 결과나 “보통은 몇 cm”를 말하지 않는다."] },
  ],
};
export default lesson;
