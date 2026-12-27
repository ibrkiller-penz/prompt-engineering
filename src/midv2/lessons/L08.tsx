import type { CSSProperties, ReactNode } from "react";
import { Blank, Col, Cover, Exit, Flap, Hint, Page, Paper, Pic, Row, Step, T, Timer, Vote, useFlap } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { MoveBoard, RichBoard, RuleStrip, SplitCards } from "../widgets/move-back";

/** AI 가 준 여덟 가지. 활동지도 같은 순서로 쓴다 */
export const EIGHT: [string, string][] = [
  ["반티 색 후보 세 개", "하늘색, 노란색, 연두색"],
  ["등번호 정하기", "출석 번호나 좋아하는 숫자로 정하는 방법"],
  ["치수 조사표", "친구마다 옷 치수를 적는 표"],
  ["응원가 가사", "반 이름이 들어간 네 줄짜리 노랫말"],
  ["반티 가게 비교표", "가게마다 값과 걸리는 날을 적는 표"],
  ["단체\u00a0사진 포즈", "하트, 비행기, 다 같이 뛰기"],
  ["비\u00a0오는\u00a0날 대비 겉옷", "반티 위에 입을 비옷"],
  ["학부모께 보낼 후원 편지", "반티 값을 보태 달라는 편지"],
];
const TAKE = ["다 받는다", "골라 받는다", "부탁한 것만 받는다"];

function Newspaper() {
  return <>
    <Row gap={40} align="center"><Pic src="back-to-back" alt="등지고 앉아 한 명은 말하고 한 명은 그리는 두 학생" w={230} /><T size={42}>지난 시간에는 등지고 그렸다.<br /><b>다 그리기 전에 한 번 보여 줬다.</b></T></Row>
    <Vote id="paper" size={40} options={["다 쓴 신문 네 쪽", "기사 제목만 적은 한 장", "인쇄한 신문 25부"]} answer={1} why={<>1 다 쓴 뒤다. 고칠 것이 많다.<br />2 작아서 금방 본다. 제목이 바뀌면 기사도 다 바뀐다.<br />3 인쇄하면 다시 하기 가장 어렵다.</>} />
  </>;
}
function WhereIs() {
  const on = useStep() >= 1;
  if (!on) return <div style={{ height: "100%", display: "grid", placeItems: "center" }}><p style={{ fontSize: 150, fontWeight: 700, letterSpacing: "-.02em" }}>“떡볶이집 어디야?”</p></div>;
  return <Page title="그래서 어느 골목으로 가야 할까?"><Vote id="way" size={64} nums options={["문구점 옆 골목", "빵집 옆 골목"]} answer={0} why="문구점 옆 골목이다. ‘빵집’은 묻지 않은 말에서 세 번 나왔다." /></Page>;
}
const NOTE = [["왜 하나", "반 아이들이 함께 입을 옷을 맞추려고"], ["꼭 지킬 것", "한 벌에 만 원까지"], ["안 할 것", "검정"], ["어디까지 하면 끝", "색 후보 세 개가 정해지면 끝"]];
function DohyunAsk() {
  const step = useStep();
  if (step >= 5) return <>
    <RuleStrip wide />
    <p style={{ textAlign: "center", fontSize: 52, fontWeight: 700 }}>AI의 답: 여덟 가지</p>
    <Vote id="take" size={48} options={TAKE} />
  </>;
  return <Paper style={{ flex: 1, padding: "34px 60px", display: "flex", flexDirection: "column" }} title="도현이 공책에 적어 둔 네 줄">
    {NOTE.map(([k, v], i) => <div key={k} style={{ flex: 1, borderBottom: "3px solid #a9c0d6", display: "flex", alignItems: "center" }}><Step n={i + 1} style={{ display: "flex", gap: 40, alignItems: "baseline" }}><b style={{ width: 400, flex: "none", fontSize: 50, color: "var(--unit)" }}>{k}</b><span style={{ fontSize: 58, fontWeight: 500 }}>{v}</span></Step></div>)}
  </Paper>;
}
function Eight() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("open", {});
  return <>
    <p style={{ fontSize: 38, fontWeight: 500, background: "#dfe9f3", border: "2px solid #a9c0d6", borderRadius: 6, padding: "12px 28px" }}><b>AI</b>&nbsp; 반티 준비에 도움이 될 내용을 정리했습니다.</p>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridTemplateRows: "1fr 1fr", gap: 22 }}>{EIGHT.map(([t, d], i) => (
      <button key={t} type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ background: open[i] ? "#fff" : "#1f66a8", color: open[i] ? "#1d2b24" : "#fff", border: "4px solid #1f66a8", borderRadius: 8, padding: open[i] ? "18px 24px" : "24px 26px", textAlign: "left", display: "flex", flexDirection: "column", gap: 18, justifyContent: open[i] ? "flex-start" : "center" }}>
        <b style={{ fontSize: open[i] ? 40 : 48, lineHeight: 1.25, textWrap: "balance" }}>{i + 1}. {t}</b>{open[i] && <span style={{ fontSize: 40, lineHeight: 1.4, fontWeight: 500, textWrap: "balance" }}>{d}</span>}
      </button>))}</div>
  </>;
}
function Names() {
  const [v] = useBoard<number[]>("vote:take", [0, 0, 0], true);
  return <>
    <Row gap={32}>{[["덜어내기", "네 줄에 대어 보고 뺀다."], ["따로 받기", "부탁한 것과 다른 생각을 나눠 받는다."]].map(([k, d], i) => <Step key={k} n={i + 1} style={{ flex: 1 }}><div style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "20px 34px" }}><p style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.25, color: "#ffe27a" }}>{k}</p><p style={{ fontSize: 42 }}>{d}</p></div></Step>)}</Row>
    <Step n={3} style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}><Vote id="take2" size={44} options={TAKE} past={[{ label: "처음", v }]} /></Step>
  </>;
}
function TwoAnswers() {
  const [hot, setHot] = useBoard<0 | 1 | 2>("hot", 0);
  const mark = (n: 1 | 2): CSSProperties => ({ background: hot === n ? "#ffe27a" : "#fff", border: `4px solid ${hot === n ? "#1d2b24" : "#bccdc3"}`, opacity: hot && hot !== n ? 0.4 : 1, borderRadius: 8, padding: "16px 28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 });
  const key = (n: 1 | 2, t: string) => <button type="button" aria-pressed={hot === n} onClick={() => setHot(hot === n ? 0 : n)} style={{ fontWeight: 700, fontSize: 40, minHeight: 70, padding: "4px 18px", borderRadius: 8, border: "3px solid #1d2b24", background: hot === n ? "#ffe27a" : "#fff" }}>{t}</button>;
  const h: CSSProperties = { fontSize: 36, fontWeight: 700, color: "var(--unit)" };
  return <>
    <Paper tone="yellow" style={{ padding: "14px 34px", fontSize: 40, lineHeight: 2.05 }}><b>바꾼 부탁</b>&nbsp; 우리 반 반티 색 후보 {key(1, "세 개부터")} 골라 줘.<br />다른 생각이 있으면 {key(2, "맨 아래에 따로")} 적어 줘. 넣을지는 내가 정할게.</Paper>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 32 }}>
      <Paper title="처음 답" style={{ display: "flex", flexDirection: "column" }}><p style={{ fontSize: 48, lineHeight: 1.5, flex: 1 }}>색 후보, 등번호, 치수, 응원가, 가게, 포즈, 겉옷, 후원 편지</p><p style={{ fontSize: 36, color: "#41574b" }}>한 줄로 섞여 있다.</p></Paper>
      <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 18, minHeight: 0 }}>
        <div style={mark(1)}><p style={h}>부탁한 것</p><p style={{ fontSize: 48, fontWeight: 700 }}>하늘색, 노란색, 연두색</p></div>
        <div style={mark(2)}><p style={h}>따로 적은 생각</p><p style={{ fontSize: 40, lineHeight: 1.4 }}>- 색을 정하면 치수를 조사해야 합니다. 표를 만들까요?<br />- 비가 오면 겉옷이 필요할 수 있습니다.</p></div>
      </div>
    </div>
  </>;
}
const TOOLS = ["되말하기", "네 줄", "먼저 볼 것", "따로 받기"];
/** 장면 차례를 도구 차례와 다르게 둔다. tool 은 TOOLS 번호 */
const SCENES: { t: string; tool: number; why: ReactNode }[] = [
  { t: "㉠ 내 조건이 머릿속에만 있다", tool: 1, why: "부탁하기 전에 조건을 적는다." },
  { t: "㉡ 반티를 주문하기 바로 전이다", tool: 2, why: "만들면 다시 하기 어렵다." },
  { t: "㉢ “알겠습니다”만 왔다", tool: 0, why: "알아들은 것을 말하게 한다." },
  { t: "㉣ 묻지 않은 것까지 길게 왔다", tool: 3, why: "다른 생각은 나눠 받는다." },
];
const mid = (i: number) => `${((i + 0.5) * 25 + (i - 1.5) * 0.7).toFixed(2)}%`;
function Line({ i }: { i: number }) { const [on] = useFlap(`t${i}`); return on ? <line x1={4} x2={146} y1={mid(SCENES[i].tool)} y2={mid(i)} stroke="#1d2b24" strokeWidth={8} strokeLinecap="round" /> : null; }
function Tools() {
  const col: CSSProperties = { display: "grid", gridTemplateRows: "repeat(4,minmax(0,1fr))", gap: 20 };
  return <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
    <div style={{ ...col, width: 380, flex: "none" }}>{TOOLS.map((t, i) => <div key={t} style={{ background: "var(--unit)", color: "#fff", borderRadius: 8, display: "flex", alignItems: "center", gap: 22, padding: "0 28px", fontSize: 48, fontWeight: 700 }}><span style={{ fontSize: 76 }}>{i + 1}</span>{t}</div>)}</div>
    <svg width={150} style={{ flex: "none", height: "100%" }} aria-hidden>{SCENES.map((_, i) => <Line key={i} i={i} />)}</svg>
    <div style={{ ...col, flex: 1, minWidth: 0 }}>{SCENES.map((c, i) => <Step key={i} n={i} style={{ display: "flex", gap: 20, minHeight: 0 }}><p style={{ flex: 1, background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "0 20px", display: "flex", alignItems: "center", fontSize: 42, fontWeight: 700, lineHeight: 1.35 }}>{c.t}</p><Flap id={`t${i}`} label="몇 번을 쓸까?" size={36} minH={0} style={{ width: 520, flex: "none" }}><span style={{ display: "block", textWrap: "balance" }}><b>{c.tool + 1} {TOOLS[c.tool]}</b><br />{c.why}</span></Flap></Step>)}</div>
  </div>;
}

const lesson: Lesson = {
  n: 8,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={8} unit="맞추기" title="떡볶이집만 물었는데" ask="받을까, 미룰까, 뺄까?" img="shirt-box" alt="상자와 종이에 파묻힌 도현" />,
      say: ["지난주에는 부탁과 다르게 온 것을 봤습니다. 오늘은 부탁한 것보다 너무 많이 온 날의 이야기예요.", "칠판에 나와서 카드를 옮기는 활동이 있습니다. 다음 사람이 앞사람의 카드를 되돌릴 수도 있어요."] },
    { id: "review", name: "지난 시간: 먼저 볼 것은?", min: 3, view: <Page title="AI에게 반 신문을 맡긴다면 무엇부터 볼까?"><Newspaper /></Page>,
      say: ["지난주에 등지고 그림을 그렸죠. 다 그리기 전에 한 번 보여 준 것을 뭐라고 불렀죠? (답을 듣는다.) 네, ‘먼저 볼 것’입니다.", "AI에게 우리 반 신문을 맡긴다고 합시다. 셋 가운데 무엇을 먼저 볼까요? 5초 생각하고 손가락으로 듭니다. 하나, 둘, 셋.", "(수를 넣고 한 명에게 까닭을 듣는다. [답 보기]를 누른다.) 작아서 금방 볼 수 있고, 틀리면 나머지도 다 고쳐야 하는 것부터 봅니다."],
      expect: [{ q: "“다 쓴 신문을 보고 고치면 되잖아요.”", a: "“고칠 수 있죠. 제목 한 장을 고치는 것과 시간이 얼마나 다를까요?”" }],
      tip: ["답은 2번 기사 제목만 적은 한 장이다.", "1번은 다 쓴 뒤라 고칠 것이 많다. 3번은 인쇄한 뒤라 다시 하기 가장 어렵다."] },
    { id: "way", name: "떡볶이집을 묻는 친구", min: 3, steps: 1, view: <WhereIs />,
      say: ["여러분은 전학 온 학생입니다. 저는 같은 반 친구예요. 여러분이 떡볶이집이 어디냐고 물었습니다. 제 대답을 끝까지 들으세요. 받아 적지는 않습니다.", "(40초 동안 읽는다) “떡볶이집? 정문으로 나가서 문구점 옆 골목으로 들어가면 바로 있어. 근데 너 빵집은 가 봤어? 거기 크림빵이 진짜 맛있거든. 점심시간 끝나면 다 팔려. 아, 빵집 옆 골목에는 고양이가 살아. 이름이 두부야. 사람을 안 무서워해. 너 고양이 좋아해? 나는 강아지가 더 좋은데 우리 엄마가 안 된대. 참, 빵집 건너편에 사진 찍는 데도 새로 생겼어. 다음에 같이 가자. 떡볶이 맛있게 먹어!”", "([다음]을 누른다.) 자, 떡볶이집은 어느 골목이죠? 문구점이면 손가락 하나, 빵집이면 둘. 하나, 둘, 셋.", "(수를 넣고 [답 보기]를 누른다.) 문구점 옆 골목이었습니다. 제가 틀린 말을 했나요? 아니죠. 묻지 않은 말이 많아서 물은 것이 묻힌 거예요. AI의 답도 이럴 때가 있습니다."],
      expect: [{ q: "“빵집이요!”", a: "“빵집이 세 번 나왔죠. 떡볶이집은 문구점 옆이었어요.”" }, { q: "모두 문구점을 맞히면", a: "“잘 들었네요. 떡볶이집 말고 또 무엇이 기억나나요? 그건 물어본 건가요?”" }],
      tip: ["말을 다 읽은 다음 [다음]을 누른다. 그 전에는 화면에 물음만 보인다.", "답은 1번 문구점 옆 골목이다. 빠르게, 신나게 읽을수록 재미있다."] },
    { id: "ask", name: "도현의 부탁", min: 3, steps: 5, view: <Page sample title={<span style={{ fontSize: 54 }}>“우리 반 반티 색 후보 세 개만 골라 줘.”</span>}><DohyunAsk /></Page>,
      say: ["도현네 반이 반티를 맞춥니다. 도현은 이제 부탁하기 전에 네 줄을 적어요. ([다음]을 누르며 한 줄씩 읽는다.) ‘꼭 지킬 것’은 6차시에 ‘기준’이라고 이름 붙인 줄이에요.", "그런데 이번에는 네 줄을 공책에만 두고, AI에게는 맨 위의 한 문장만 보냈습니다.", "([다음]을 한 번 더 누른다.) 색 후보 세 개를 부탁했는데, 여덟 가지가 왔어요. 여러분이라면 어떻게 할까요? 다 받는다 하나, 골라 받는다 둘, 부탁한 것만 받는다 셋. 손가락으로 듭니다.", "(손을 보고) 활동지를 나눠 드릴게요. 이름부터 써 주세요."],
      expect: [{ q: "“많이 주면 좋죠. 공짜잖아요.”", a: "“읽는 시간도 공짜일까요? 1번에 한 명 적어 둘게요.”" }, { q: "“네 줄도 보냈으면 됐잖아요.”", a: "“조금 줄었을 거예요. 그래도 지난주 도현의 차례를 떠올려 보세요. 네 줄을 줘도 다르게 올 수 있었죠.”" }],
      tip: ["네 줄을 하나씩 드러낸다. 다섯 번째 [다음]에 “AI의 답: 여덟 가지”와 투표가 나온다.", "여기서 넣은 수는 9장에서 다시 나온다. 어느 쪽이 좋다고 말하지 않는다."] },
    { id: "eight", name: "AI가 준 여덟 가지", min: 2, view: <Page title="여덟 가지가 왔다" sample><Eight /></Page>,
      say: ["하나씩 눌러서 읽어 볼게요. 활동지 1번에도 같은 순서로 있습니다. (카드를 차례로 누르고 읽는다.)", "쓸모없어 보이는 것이 있나요? 하나하나는 다 그럴듯합니다. 그래서 고르기가 어려워요."],
      expect: [{ q: "“응원가는 왜 줘요?”", a: "“그 까닭을 기억해 두세요. 곧 카드를 옮깁니다.”" }],
      tip: ["활동지는 앞 장의 손들기가 끝난 뒤에 나눠 준다. 1번 표에 여덟 카드의 이름이 있어서 먼저 주면 안 된다.", "카드를 누르면 AI가 쓴 글이 나온다. 다시 누르면 닫힌다. 어느 칸에 갈지는 아직 말하지 않는다."] },
    { id: "move", name: "옮기고 되돌리기", min: 10, view: <MoveBoard />,
      say: ["이제 우리 반이 정합니다. 칸은 셋이에요. 1번 지금 받을 것, 2번 따로 적어 둘 것, 3번 이번엔 뺄 것. 2번은 버리는 칸이 아니라 나중에 다시 보는 칸입니다.", "어느 칸인지는 화면 위 네 줄에 대어 보고 정합니다. 첫 카드는 ‘반티 색 후보 세 개’예요. 활동지 1번에 내 번호를 먼저 적고, 손가락으로 칸을 듭니다. 하나, 둘, 셋. 한 명 나와서 옮기고 까닭을 말해 주세요.", "(카드마다 같은 순서로 한다. 다음은 ‘등번호 정하기’다.)", "다음 사람부터는 앞에 놓인 카드 하나를 되돌릴 수 있어요. 네 줄 가운데 어느 줄 때문인지 말해 주세요. 되돌리는 것은 카드예요. 친구가 틀렸다는 뜻이 아닙니다."],
      expect: [{ q: "“좋은 거니까 넣어요.”", a: "“좋은 것과 지금 필요한 것은 다를 수 있어요. 네 줄 가운데 어느 줄에 맞나요?”" }, { q: "“귀찮아요. 다 빼요.”", a: "“치수 조사표를 빼면 옷을 살 때 어떻게 할까요? 버리는 것과 적어 두는 것은 다릅니다.”" }, { q: "장난으로 계속 되돌리면", a: "“같은 카드는 두 번까지만 되돌립니다.”" }],
      tip: ["칸을 정하는 물음 셋을 차례로 묻는다. 지금 색을 고르는 데 필요한가? 그러면 1번. 반티를 맞추는 동안 나중에 쓸 데가 있나? 그러면 2번. 둘 다 아니면 3번.", "학생이 든 까닭이 네 줄 가운데 하나와 이어지면 아래 해설과 달라도 받아 준다.", "카드 하나에 1분쯤 쓴다. 시간이 모자라면 응원가, 포즈, 후원 편지는 손가락만 들고 교사가 바로 옮긴다.", "카드를 누르고 칸을 누른다. 끌어도 된다. 놓은 카드를 다른 칸으로 옮기면 까닭이 된 줄을 묻는다. 잘못 눌렀으면 [방금 것 취소]를 누른다.", "여덟 장을 다 놓으면 [해설]이 켜진다. 켠 뒤 카드를 누르면 해설이 나온다.",
        "답이 분명한 카드. 반티 색 후보: 1번. 응원가, 단체 사진 포즈, 후원 편지: 3번. 색을 고르는 일과 상관이 없다. 만 원 안에서 사기로 했으니 후원을 부탁할 까닭도 없다.", "갈리는 카드. 등번호: 색을 정한 뒤 할 일이다(2). 부탁하지 않았고 돈이 더 들 수 있다(3).", "갈리는 카드. 치수 조사표: 반티를 살 때 꼭 필요하다(2). 색을 고르는 데는 필요 없다(3).", "갈리는 카드. 반티 가게 비교표: 만 원까지인지 알려면 필요하다(1). 색을 정한 뒤에 봐도 된다(2).", "갈리는 카드. 비 오는 날 대비 겉옷: 비가 오면 필요하다(2). 부탁하지 않았고 만 원을 넘을 수 있다(3)."] },
    { id: "split", name: "끝까지 갈린 카드", min: 3, view: <SplitCards />,
      say: ["우리 반이 가장 많이 되돌린 카드 두 장입니다. 양쪽 까닭을 한 줄씩 들어 볼게요. (듣고 적는다.)", "둘 다 말이 됩니다. 정하려면 무엇을 더 알아야 할까요? 도현에게 하나만 물을 수 있다면 무엇을 물을지 짝과 1분 이야기하세요. ([시작]을 누른다.)"],
      expect: [{ q: "예시 답", a: "“반티를 언제까지 사야 해?” “등번호를 넣으면 돈이 더 들어?” “가게는 누가 알아봐?”" }, { q: "“그냥 투표로 정해요.”", a: "“투표해도 됩니다. 다만 까닭을 남겨야 나중에 바꿀 수 있어요.”" }],
      tip: ["되돌린 카드가 없으면 반티 가게 비교표와 겉옷이 나온다. 정답 단추는 없다.", "응원가처럼 답이 분명한 카드가 나왔으면 “둘 다 말이 됩니다”를 빼고, 색을 고르는 데 필요한지만 묻는다.", "좋은 물음은 도현의 답에 따라 카드의 칸이 달라지는 물음이다. “그 답을 들으면 카드가 어디로 가나요?”라고 되묻는다."] },
    { id: "rich", name: "만 오천 원이 됐다", min: 4, view: <RichBoard />,
      say: ["도현이 소식을 하나 들었습니다. ([얼마로 바뀌었는지 열기]를 누른다.) 반티 한 벌에 만 오천 원까지 쓸 수 있게 됐어요.", "네 줄 가운데 어느 줄이 바뀌었나요? 네, ‘꼭 지킬 것’ 한 줄입니다. 나머지 세 줄은 그대로예요.", "그럼 움직이는 카드가 있을까요? 활동지 1번 ‘한 줄이 바뀐 뒤’ 칸의 괄호에 바뀐 값을 적고, 달라지는 카드만 번호를 쓰세요. 두 명 나와서 옮기고 까닭을 말해 주세요.", "([바뀌기 전과 나란히]를 누른다.) 응원가는 왜 그대로일까요? 돈 때문에 뺀 것이 아니었기 때문입니다."],
      expect: [{ q: "“돈이 늘었으니까 다 넣어요.”", a: "“지금 하는 일은 여전히 색 고르기예요. 돈이 늘었다고 할 일도 느는 걸까요?”" }],
      tip: ["돈 때문에 그 칸에 둔 카드만 움직인다. 다른 까닭으로 둔 카드는 그대로다.", "움직일 수 있는 카드: 반티 가게 비교표(1번으로. 새 값으로 가게를 다시 봐야 한다), 등번호와 겉옷(돈 때문에 3번에 뒀다면 2번으로).", "그대로인 카드: 색 후보, 치수 조사표, 응원가, 포즈, 후원 편지. 후원 편지는 쓸 돈이 늘어서 부탁할 까닭이 더 줄었다.", "움직이는 카드가 하나도 없어도 된다. 까닭이 돈이 아니었다면 맞는 말이다.", "[바뀌기 전과 나란히]를 누르면 두 판이 보이고 옮긴 카드에 “옮김”이 붙는다. [만 원으로]를 누르면 바뀌기 전으로 돌아간다."] },
    { id: "names", name: "덜어내기와 따로 받기", min: 2, steps: 3, view: <Page title="방금 한 일의 이름"><Names /></Page>,
      say: ["여덟 가지를 네 줄에 대어 보고 뺐죠. 이 일의 이름이 ‘덜어내기’입니다. ([다음]을 누르며 읽는다.)", "그런데 받을 때마다 고르려면 힘들어요. 처음부터 자리를 나눠 달라고 하면 됩니다. 이것이 ‘따로 받기’예요. ([다음]을 누른다.) 탕수육 소스를 따로 달라고 하는 것과 같습니다. 소스를 버리는 게 아니라, 넣을지 내가 정하는 거죠.", "([다음]을 누른다.) 아까 한 투표를 다시 해 봅시다. 옅은 막대가 처음 수입니다. 생각이 바뀐 사람은 까닭을 말해 주세요."],
      expect: [{ q: "“저는 그대로 1번이요.”", a: "“좋아요. 까닭도 그대로인지만 말해 주세요.”" }],
      tip: ["[다음]을 세 번 누른다. 이름 둘이 차례로 나오고, 세 번째에 4장의 투표가 다시 나온다.", "시간이 모자라면 다시 투표하지 않고, 생각이 바뀐 사람만 손을 들게 한다."] },
    { id: "two", name: "부탁을 바꾸면 자리가 생긴다", min: 2, view: <Page title="부탁을 바꾸면 자리가 생긴다" sample><TwoAnswers /></Page>,
      say: ["도현이 부탁을 이렇게 바꿨습니다. (노란 칸을 읽는다. 흰 칸을 하나씩 누른다.)", "오른쪽 답은 두 자리로 나뉘었어요. 위는 부탁한 것, 아래는 AI가 더 생각한 것입니다. 겉옷 이야기도 사라지지 않았죠. 어느 쪽이 고르기 쉬운가요?"],
      expect: [{ q: "“그냥 딴소리하지 말라고 하면 안 돼요?”", a: "“그러면 치수 조사 이야기도 못 들어요. 내가 몰라서 못 물은 것은 듣고 싶을 때가 있죠.”" }],
      tip: ["부탁 속 흰 칸 “세 개부터”와 “맨 아래에 따로”를 누르면 답의 그 자리가 노랗게 밝아진다."] },
    { id: "write", name: "활동지: 빼고, 따로 받기", min: 7, view: <Page title={<span style={{ fontSize: 60 }}>하나를 빼고, 부탁을 고쳐 쓰기</span>}><RuleStrip wide /><Row gap={70} align="center" style={{ flex: 1 }}><Col gap={30}><Paper style={{ padding: "6px 40px" }}>{["뺀 카드와 까닭 한 줄", "따로 받는 부탁은 내 말로"].map((t, i) => <p key={t} style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 58, fontWeight: 700, padding: "30px 0", borderTop: i ? "3px solid #bccdc3" : 0 }}><b className="hv-num">{i + 2}</b>{t}</p>)}</Paper><Hint id="ex" size={40}>응원가 가사를 뺐다.<br />지금은 반티 색을 고르는 중이다.</Hint><T size={38}>응원가 가사는 예시라서 고를 수 없다.</T></Col><Timer id="w" sec={360} /></Row></Page>,
      say: ["활동지 2번과 3번을 씁니다. 2번에는 내가 뺄 것 하나와 까닭을 씁니다. 까닭은 화면 위 네 줄 가운데 하나와 이어지게 쓰세요. 칠판과 달라도 됩니다. 응원가 가사는 예시라서 고를 수 없어요.", "3번에는 따로 받는 부탁을 내 말로 씁니다. 먼저 만들 것, 그리고 다른 생각을 둘 자리. 이 두 가지가 들어가면 돼요. 6분 드립니다. ([시작]을 누른다.)"],
      expect: [{ q: "“빼고 싶은 게 없어요.”", a: "“그럼 따로 적어 둘 것 하나와, 언제 다시 볼지를 쓰세요.”" }],
      tip: ["타이머 6분. 앞 장의 부탁은 보이지 않는다. 예시로 나온 응원가는 고를 수 없다고 알린다.", "돌아다니며 볼 것 두 가지. 2번의 까닭이 네 줄과 이어지는가. 3번에 ‘먼저 만들 것’과 ‘따로 둘 자리’가 둘 다 있는가.", "“필요한 것만 줘”라고 썼으면 “무엇이 필요한지는 누가 정하나요?”라고 묻는다. 예시 답은 교사 메모에 있다."] },
    { id: "tools", name: "네 도구를 한 장에", min: 3, steps: 3, view: <Page title="이럴 때 무엇을 쓸까?"><Tools /></Page>,
      say: ["네 주 동안 도구가 네 개 생겼습니다. 되말하기, 네 줄, 먼저 볼 것, 따로 받기.", "장면을 보고 쓸 도구의 번호를 손가락으로 듭니다. 하나, 둘, 셋. (덮개를 열고, [다음]을 눌러 다음 장면을 띄운다.)", "다른 번호를 든 사람은 까닭을 말해 주세요. 두 개를 이어 써도 됩니다."],
      expect: [{ q: "“㉢은 2번 아니에요?”", a: "“네 줄을 줬는데도 ‘알겠습니다’만 오면요? 네 줄을 주고 되말하게 하면 더 좋겠네요.”" }],
      tip: ["장면 하나에 30초쯤 쓴다. 덮개를 열면 도구와 장면이 선으로 이어진다.", "답: ㉠ 2 네 줄, ㉡ 3 먼저 볼 것, ㉢ 1 되말하기, ㉣ 4 따로 받기.", "다른 번호를 들어도 까닭이 맞으면 받아 준다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Exit q={<>이번 주에 쓸 도구 하나는 <Blank w={380} />.<br />쓸 곳은 <Blank w={620} />.</>} after="좋아 보여도 네 줄에 대어 보고 받는다." next="서윤의 발표문에는 못 찾은 자료가 두 개 있었다. 다음 주에 직접 열어 본다." />,
      say: ["네 도구 가운데 이번 주에 하나를 쓴다면 무엇을 어디에 쓸까요? 활동지 4번에 씁니다. 친구나 가족에게 부탁할 때 써도 좋아요. 30초 드립니다.", "한 명 읽어 보겠습니다. ([다음]을 누르고 오늘의 한 문장을 같이 읽는다.)", "([다음]을 한 번 더 누른다.) 이제 AI와 뜻을 맞추는 법을 알았어요. 그런데 뜻이 맞으면 내용도 맞을까요? 다음 주에 알아봅니다. 활동지는 걷겠습니다."],
      expect: [{ q: "예시 답", a: "“되말하기. 모둠에서 할 일을 나눌 때.”" }],
      tip: ["[다음] 한 번에 오늘의 한 문장, 두 번에 다음 시간이 나온다. 못 찾은 자료가 무엇인지는 말하지 않는다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지는 4장의 손들기가 끝난 뒤에 나눠 준다. 1번 표에 여덟 카드의 이름이 있어서 먼저 주면 안 된다.", "활동지에는 뺀 것 하나와 까닭, 따로 받는 부탁 한 문장이 남는다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장은 갈린 까닭만 한 줄씩 듣고 넘어간다. 12장은 두 장면만 한다. 6장이 길어지면 응원가, 포즈, 후원 편지는 손가락으로만 정한다.", "남으면 조건을 하나 더 바꾼다. “체육대회를 체육관 안에서 한다.” 겉옷 카드가 어디로 가는지 본다. 3번으로 옮길 까닭이 생긴다."] },
    { title: "앉아서 하는 방법", items: ["나오기 어려운 학생은 자리에서 말하고 짝이 옮긴다.", "되돌리는 학생은 앞사람의 까닭을 한 번 되말하고 옮기게 하면 좋다."] },
    { title: "자주 나오는 오해", items: ["“덧붙은 것은 다 나쁘다.” 치수 조사표처럼 몰라서 못 물은 것도 있다. 자리를 나누면 된다.", "“돈이 늘면 다 해도 된다.” 바뀐 줄은 하나뿐이다.", "“뺀 것은 틀린 것이다.” 이번 일에 맞지 않을 뿐이다. 다른 날에는 부탁한 것이 될 수 있다.", "“따로 달라고 하면 AI가 꼭 지킨다.” 안 지킬 때도 있다. 받은 뒤에 4차시의 ‘시키지 않은 것이 들어왔나’로 다시 본다."] },
    { title: "활동지 예시 답", items: ["2번: 단체 사진 포즈. 지금은 반티 색을 고르는 중이다.", "2번: 비 오는 날 대비 겉옷. 반티와 겉옷을 다 사면 만 원을 넘을 수 있다.", "2번: 후원 편지. 만 원 안에서 사기로 했으니 돈을 부탁하지 않아도 된다.", "3번: “반티 색 세 개만 먼저 골라 줘. 더 생각난 게 있으면 맨 아래에 ‘따로’라고 쓰고 두 개까지만 적어 줘. 넣을지는 내가 정할게.”", "부족한 답: “필요한 것만 줘.” “무엇이 필요한지는 누가 정하나요?”라고 묻는다."] },
    { title: "수업용으로 만든 값", items: ["색 이름 셋(하늘색, 노란색, 연두색)과 카드마다 붙은 한 줄 설명은 수업용으로 만든 예시다. 실제 반티 값이나 가게 이름을 말하지 않는다.", "길 안내에 나오는 문구점, 빵집, 고양이도 지어낸 이야기다. 학교 둘레의 진짜 가게 이름으로 바꾸지 않는다."] },
    { title: "결석, 관찰", items: ["결석한 학생은 활동지 1번의 ‘만 원일 때’ 칸과 2번, 3번만 채운다.", "관찰(5~6명): 뺀 까닭이 네 줄과 이어지는가. 부탁에 ‘먼저 만들 것’과 ‘따로 둘 자리’가 모두 있는가."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 교사 화면의 AI에 도현의 처음 부탁과 바꾼 부탁을 차례로 넣는다. 묻지 않은 것이 몇 가지 왔는지 견준다. 답은 매번 다르다.", "덧붙은 것이 없으면 “이번에는 없네요”라고 그대로 말하고 카드로 돌아간다."] },
    { title: "사실 확인", items: ["이 차시에는 외부 사실을 쓰지 않았다."] },
  ],
};
export default lesson;
