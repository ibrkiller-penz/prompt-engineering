import { useRef, type ReactNode, type PointerEvent as RPE } from "react";
import { Blank, Btn, Col, Cover, Flap, Hint, Page, Paper, Pic, Row, Step, T, Timer, Vote, useFlap } from "../kit";
import { useBoard, useStep } from "../store";
import type { Lesson } from "../types";
import { LastLine, NextTime } from "../widgets/bits567";
import { MoveBoard, RichBoard, RuleStrip, SplitCards } from "../widgets/move-back";

/** AI 가 준 여덟 가지. 활동지도 같은 순서로 쓴다 */
export const EIGHT: [string, string][] = [
  ["반별 부스 아이디어", "제기차기 기록판, 추억의 뽑기판, 1분\u00a0사진관"],
  ["예산 계획", "재료 30만 원, 꾸미기 15만 원, 남겨 둘 돈 5만 원"],
  ["비 올 때 계획", "체육관이나 복도로 옮기고, 전날 저녁에 알리기"],
  ["SNS 홍보 달력", "축제 2주 전부터 날마다 올릴 글과 사진"],
  ["축제 주제 세\u00a0가지", "기록의 날, 옛날 놀이터, 색깔 축제"],
  ["연예인 섭외 방법", "소속사에 연락하는 순서와 물어볼 것"],
  ["굿즈 업체 목록", "티셔츠, 배지, 손수건을 만드는 업체 고르는 법"],
  ["가게 협찬 부탁서", "학교 앞 가게에 보낼 편지 양식"],
];
const TAKE = ["다 받는다", "골라 받는다", "부탁한 것만 받는다"];

function Poster() {
  return <>
    <Row gap={40} align="center"><Pic src="back-to-back" alt="등을 맞대고 앉아 한 사람이 말하고 한 사람이 그리는 두 학생" w={230} /><T size={42}>지난 시간에는 등지고 그렸다.<br /><b>다 그리기 전에 한 번 보여 준 것</b>이 도움이 됐다.</T></Row>
    <Vote id="poster" size={40} options={["완성된 포스터", "제목과 그림 자리만 잡은 밑그림", "인쇄한 포스터 30장"]} answer={1} why={<>1 다 만든 뒤다. 자리를 바꾸려면 처음부터 다시 한다.<br />2 작아서 금방 보고, 틀리면 나머지를 다 고쳐야 하는 부분이다.<br />3 되돌리기 가장 어렵다.</>} />
  </>;
}
function CityHall() {
  const on = useStep() >= 1;
  if (!on) return <div style={{ height: "100%", display: "grid", placeItems: "center" }}><p style={{ fontSize: 150, fontWeight: 700, letterSpacing: "-.02em" }}>“시청이 어디예요?”</p></div>;
  return <Page title="그래서 첫 사거리에서 왼쪽? 오른쪽?"><Row gap={44} style={{ flex: 1, minHeight: 0 }}><Pic src="/img/prompt/lesson-04.webp" alt="길을 묻는 사람에게 여러 이야기를 한꺼번에 들려주는 모습" w={700} style={{ alignSelf: "center" }} /><Vote id="way" size={64} nums={false} options={["왼쪽", "오른쪽"]} answer={0} why="길은 왼쪽이었다. ‘오른쪽’은 부탁하지 않은 말에서 세 번 나왔다." /></Row></Page>;
}
const NOTE = [["문제", "우리 반이 할 부스를 고르기"], ["기준", "50만 원 안에서 할 수 있는 것"], ["안 할 것", "학교 밖 사람을 부르거나 부탁하는 일"], ["끝나는 기준", "부스 아이디어가 한 장에 정리됨"]];
function TaeoAsk() {
  const step = useStep();
  if (step >= 5) return <>
    <Row gap={30} align="center"><RuleStrip /><p style={{ flex: 1, textAlign: "center", fontSize: 48, fontWeight: 700 }}>AI의 답: 8가지</p></Row>
    <Vote id="take" size={48} options={TAKE} />
  </>;
  return <Paper style={{ flex: 1, padding: "34px 60px", display: "flex", flexDirection: "column" }} title="태오가 공책에 적어 둔 네 줄">
    {NOTE.map(([k, v], i) => <div key={k} style={{ flex: 1, borderBottom: "3px solid #a9c0d6", display: "flex", alignItems: "center" }}><Step n={i + 1} style={{ display: "flex", gap: 40, alignItems: "baseline" }}><b style={{ width: 300, flex: "none", fontSize: 50, color: "var(--unit)" }}>{k}</b><span style={{ fontSize: 58, fontWeight: 500 }}>{v}</span></Step></div>)}
  </Paper>;
}
function Eight() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("open", {});
  return <>
    <p style={{ fontSize: 38, fontWeight: 500, background: "#dfe9f3", border: "2px solid #a9c0d6", borderRadius: 6, padding: "12px 28px" }}><b>AI</b>&nbsp; 반 대항 축제 부스에 도움이 될 내용을 정리했습니다.</p>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridTemplateRows: "1fr 1fr", gap: 22 }}>{EIGHT.map(([t, d], i) => (
      <button key={t} type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ background: open[i] ? "#fff" : "#1f66a8", color: open[i] ? "#1d2b24" : "#fff", border: "4px solid #1f66a8", borderRadius: 8, padding: open[i] ? "14px 22px" : "24px 26px", textAlign: "left", display: "flex", flexDirection: "column", gap: open[i] ? 10 : 18, justifyContent: open[i] ? "flex-start" : "center" }}>
        <b style={{ fontSize: open[i] ? 38 : 48, lineHeight: 1.25 }}>{i + 1}. {t}</b>{open[i] && <span style={{ fontSize: 38, lineHeight: 1.35, fontWeight: 500 }}>{d}</span>}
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
const FIRST = ["부스 아이디어", "예산", "비", "홍보", "주제", "연예인", "굿즈", "협찬"];
function TwoAnswers() {
  const [at, setAt] = useBoard("at", 36);
  const [hot, setHot] = useBoard<0 | 1 | 2>("hot", 0);
  const box = useRef<HTMLDivElement>(null); const drag = useRef(false);
  const pull = (e: RPE) => { const r = box.current!.getBoundingClientRect(); setAt(Math.max(6, Math.min(94, Math.round(((e.clientX - r.left) / r.width) * 100)))); };
  const mark = (n: 1 | 2): React.CSSProperties => ({ background: hot === n ? "#ffe27a" : "transparent", outline: hot === n ? "4px solid #1d2b24" : "none", opacity: hot && hot !== n ? 0.35 : 1, borderRadius: 6, padding: "4px 12px", margin: "0 -12px" });
  const key = (n: 1 | 2, t: string) => <button type="button" aria-pressed={hot === n} onClick={() => { setHot(hot === n ? 0 : n); if (at > 60) setAt(36); }} style={{ fontWeight: 700, fontSize: 38, minHeight: 64, padding: "4px 16px", borderRadius: 8, border: "3px solid #1d2b24", background: hot === n ? "#ffe27a" : "#fff" }}>{t}</button>;
  // 한쪽만 볼 때는 다른 쪽 글을 숨기고, 보는 쪽 글을 키운다
  const onlyR = at <= 12, onlyL = at >= 88;
  const li: React.CSSProperties = { fontSize: onlyR ? 46 : 38, lineHeight: 1.36 };
  return <>
    <Paper tone="yellow" style={{ padding: "10px 30px", fontSize: 36, lineHeight: 1.75 }}><b>바꾼 부탁</b>&nbsp; 50만 원 안에서 할 반 대항 축제 부스 아이디어를 정리해 줘. {key(1, "부탁한 것부터")} 만들고, 다른 생각은 {key(2, "맨 아래에 따로")} 적어 줘. 내가 고르기 전에는 본문에 넣지 마.</Paper>
    <div ref={box} style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `calc(${at}% - 32px) 64px minmax(0,1fr)` }}>
      <section style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: "6px 0 0 6px", overflow: "hidden", display: "flex" }}><div style={{ width: onlyL ? 1550 : 598, flex: "none", padding: "18px 34px", visibility: onlyR ? "hidden" : "visible" }}>
        <h3 style={{ fontSize: 36, fontWeight: 700, marginBottom: 14 }}>처음 답</h3>
        <p style={{ fontSize: onlyL ? 72 : 50, lineHeight: 1.5, fontWeight: 500 }}>{FIRST.join(", ")}</p>
        <p style={{ fontSize: 34, marginTop: 18, color: "#41574b" }}>한 줄로 섞여 있다.</p>
      </div></section>
      <div role="slider" tabIndex={0} aria-label="두 답 사이 막대" aria-valuemin={6} aria-valuemax={94} aria-valuenow={at} onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => drag.current && pull(e)} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }} style={{ background: "#1d2b24", color: "#fff", display: "grid", placeItems: "center", fontSize: 28, whiteSpace: "nowrap", lineHeight: 1, touchAction: "none", cursor: "ew-resize" }}>◀▶</div>
      <section style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: "0 6px 6px 0", overflow: "hidden", display: "flex", justifyContent: "flex-end" }}><div style={{ width: onlyR ? 1590 : 1092, flex: "none", padding: onlyR ? "14px 34px" : "12px 34px", visibility: onlyL ? "hidden" : "visible" }}>
        {!onlyR && <h3 style={{ fontSize: 36, fontWeight: 700 }}>바꾼 부탁의 답</h3>}
        <div style={mark(1)}><p style={{ ...li, fontWeight: 700, color: "var(--unit)" }}>부스 아이디어</p><p style={{ ...li, fontWeight: 700, display: "flex", gap: 30, whiteSpace: "nowrap" }}>{["제기차기 기록판", "추억의 뽑기판", "1분 사진관"].map((t, i) => <span key={t}>{i + 1}. {t}</span>)}</p></div>
        <hr style={{ border: 0, borderTop: "4px solid #1d2b24", margin: "8px 0" }} />
        <div style={mark(2)}><p style={{ ...li, fontWeight: 700, color: "var(--unit)" }}>따로 적은 생각</p>{["바깥에서 한다면 비 올 때 옮길 곳을 정해 두면 좋습니다. 넣을까요?", "부스를 고르면 예산을 나눠 볼 수 있습니다. 만들까요?"].map((t) => <p key={t} style={{ ...li, paddingLeft: 26, textIndent: -26 }}>- {t}</p>)}</div>
      </div></section>
    </div>
    <Row gap={16} align="center"><Btn on={at === 94} onClick={() => setAt(94)}>처음 답만</Btn><Btn on={at === 36} onClick={() => setAt(36)}>나란히</Btn><Btn on={at === 6} onClick={() => setAt(6)}>바꾼 부탁의 답만</Btn><p style={{ fontSize: 34 }}>막대를 끌어 견준다. 부탁의 흰 칸을 누르면 답의 그 자리가 밝아진다.</p></Row>
  </>;
}
const TOOLS = ["되말하기", "네 줄", "먼저 볼 것", "따로 받기"];
/** 장면 차례를 도구 차례와 다르게 둔다. 같은 줄에 두면 덮개를 열기 전에 답이 보인다. tool 은 TOOLS 번호 */
const SCENES: { t: string; tool: number; why: ReactNode }[] = [
  { t: "㉠ 설문지를 전교에 돌리기 직전이다", tool: 2, why: "돌리고 나면 되돌리기 어렵다. 문항 두 개를 먼저 본다." },
  { t: "㉡ “알겠습니다”만 왔다", tool: 0, why: "무엇을 알아들었는지 말하게 한다. 네 줄을 다시 주자는 답도 맞다." },
  { t: "㉢ 묻지 않은 것까지 길게 왔다", tool: 3, why: "네 줄의 “안 할 것”을 더하자는 답도 맞다." },
  { t: "㉣ 부탁할 일의 조건이 머릿속에만 있다", tool: 1, why: "문제, 기준, 안 할 것, 끝나는 기준을 적는다." },
];
const mid = (i: number) => `${((i + 0.5) * 25 + (i - 1.5) * 0.7).toFixed(2)}%`;
function Line({ i }: { i: number }) { const [on] = useFlap(`t${i}`); return on ? <line x1={4} x2={146} y1={mid(SCENES[i].tool)} y2={mid(i)} stroke="#1d2b24" strokeWidth={8} strokeLinecap="round" /> : null; }
function Tools() {
  const col: React.CSSProperties = { display: "grid", gridTemplateRows: "repeat(4,minmax(0,1fr))", gap: 20 };
  return <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
    <div style={{ ...col, width: 380, flex: "none" }}>{TOOLS.map((t, i) => <div key={t} style={{ background: "var(--unit)", color: "#fff", borderRadius: 8, display: "flex", alignItems: "center", gap: 22, padding: "0 28px", fontSize: 48, fontWeight: 700 }}><span style={{ fontSize: 76 }}>{i + 1}</span>{t}</div>)}</div>
    <svg width={150} style={{ flex: "none", height: "100%" }} aria-hidden>{SCENES.map((_, i) => <Line key={i} i={i} />)}</svg>
    <div style={{ ...col, flex: 1, minWidth: 0 }}>{SCENES.map((c, i) => <Step key={i} n={i} style={{ display: "flex", gap: 20, minHeight: 0 }}><p style={{ flex: 1, background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "0 20px", display: "flex", alignItems: "center", fontSize: 42, fontWeight: 700, lineHeight: 1.35 }}>{c.t}</p><Flap id={`t${i}`} label="몇 번을 쓸까?" size={34} minH={0} style={{ width: 590, flex: "none" }}><span style={{ textAlign: "left" }}><b>{c.tool + 1} {TOOLS[c.tool]}.</b> {c.why}</span></Flap></Step>)}</div>
  </div>;
}

const lesson: Lesson = {
  n: 8,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={8} unit="맞추기" title="길만 물었는데" ask="받을까, 미룰까, 뺄까?" img="too-many-leaflets" alt="갈림길에 선 학생이 두 팔 가득 안내 책자와 지도, 풍선, 쿠폰 모양 종이를 안고 있다. 앞의 길은 종이에 가려 잘 보이지 않는다." />,
      say: ["지난주에는 부탁한 것과 다르게 온 결과를 봤습니다. 오늘은 부탁한 것보다 너무 많이 온 날의 이야기입니다.", "칠판에 나와서 카드를 옮기는 활동이 있어요. 다음 사람은 앞 사람이 놓은 카드를 되돌릴 수 있습니다. 활동지에 이름부터 써 주세요."] },
    { id: "review", name: "지난 시간: 먼저 볼 것은?", min: 3, view: <Page title="축제 포스터를 맡긴다면 먼저 볼 것은?"><Poster /></Page>,
      say: ["지난주에 등지고 그림을 그렸죠. 다 그리기 전에 한 번 보여 준 것이 도움이 됐습니다. 그것을 뭐라고 불렀죠? (답을 듣는다.) 네, ‘먼저 볼 것’입니다.", "축제 포스터를 AI에게 맡긴다면 셋 가운데 무엇을 먼저 볼까요? 5초 생각하고, 셋에 손가락으로 듭니다. 하나, 둘, 셋.", "(손을 보고 까닭을 한 명에게 듣는다. [답 보기]를 누른다.) 작아서 금방 볼 수 있고, 틀리면 나머지를 다 고쳐야 하는 것부터 봅니다."], expect: [{ q: "“1번도 고치면 되잖아요.”", a: "“고칠 수 있죠. 고치는 데 드는 시간이 2번과 얼마나 다를까요?”" }],
      tip: ["손가락 1, 2, 3으로 동시에 든다. 까닭을 한 명 듣고 [답 보기]를 누른다.", "1번: 다 만든 뒤다. 자리를 바꾸려면 처음부터 다시 한다.", "2번: 권하는 답. 작아서 금방 보고, 틀리면 나머지를 다 고쳐야 하는 부분이다.", "3번: 되돌리기 가장 어렵다."] },
    { id: "way", name: "길을 묻는 사람", min: 3, steps: 1, view: <CityHall />,
      say: ["여러분은 길에서 시청을 찾는 사람입니다. 저에게 길을 물었어요. 제 대답을 끝까지 들으세요. 받아 적지는 않습니다.", "(40초 동안 읽는다) “아, 시청이요? 이 길로 쭉 가시다가 첫 사거리에서 왼쪽으로 가시면 돼요. 그런데 점심은 드셨어요? 사거리 오른쪽에 국밥집이 있는데 정말 맛있어요. 차 가져오셨어요? 시청 주차장은 늘 꽉 차요. 오른쪽 골목에 넓은 주차장이 있어요. 아, 토요일이면 시청 앞마당에서 장터도 열려요. 거기 떡볶이도 맛있고요. 건물은 최근에 새로 칠해서 사진 찍기도 좋아요. 오른쪽 공원에서 보면 더 예뻐요. 조심히 가세요!”", "([다음]을 누른다.) 자, 첫 사거리에서 어느 쪽이죠? 셋에 손으로 가리킵니다. 하나, 둘, 셋.", "(손을 보고 [답 보기]를 누른다.) 길은 왼쪽이었습니다. 제가 틀린 말을 했나요? 아니죠. 다 맞는 말이고 친절한 말이었어요. 그런데 묻지 않은 말이 많아서 물은 것이 묻혔습니다. AI의 답도 이럴 때가 있어요."],
      expect: [{ q: "“오른쪽이요!”", a: "“‘오른쪽’이 세 번 나왔죠. 길은 왼쪽이었어요. 제가 틀린 말을 했나요?”" }, { q: "모두 왼쪽을 맞히면", a: "“잘 들었네요. 왼쪽 말고 기억나는 것도 말해 볼까요? 그건 부탁한 건가요?”" }],
      tip: ["대사를 다 읽은 다음 [다음]을 누른다. 그 전에는 화면에 물음만 보인다.", "왼쪽이나 오른쪽을 손으로 가리키게 한 뒤 [답 보기]를 누른다. 답은 왼쪽이다."] },
    { id: "taeo", name: "태오의 부탁", min: 3, steps: 5, view: <Page sample title={<span style={{ fontSize: 50 }}>“50만 원 안에서 반 대항 축제 부스 아이디어를 정리해 줘.”</span>}><TaeoAsk /></Page>,
      say: ["태오네 반이 축제에서 부스를 하나 엽니다. 태오는 이제 부탁하기 전에 네 줄을 적어요. ([다음]을 누르며 한 줄씩 읽는다.)", "그런데 이번에는 바빠서, 네 줄은 공책에만 두고 AI에게 맨 위의 한 문장만 보냈습니다.", "([다음]을 한 번 더 누른다.) 답이 왔는데 여덟 가지나 됩니다. 아직 내용은 안 봤어요. 여러분이라면 어떻게 할까요? 다 받는다 하나, 골라 받는다 둘, 부탁한 것만 받는다 셋. 손가락으로 듭니다."],
      expect: [{ q: "“많으면 좋죠, 공짜인데.”", a: "“읽는 시간도 공짜일까요? 일단 1번에 적어 두겠습니다.”" }, { q: "“네 줄도 보냈으면 됐잖아요.”", a: "“줄어들 수 있죠. 그래도 다 막지는 못합니다. 지난주 태오의 목차를 떠올려 보세요. 받은 다음에 대어 보는 일은 남습니다.”" }],
      tip: ["네 줄을 하나씩 드러낸다. 다섯 번째 [다음]에 “AI의 답: 8가지”와 투표가 나온다.", "첫 판단의 수를 넣어 둔다. 9장 끝에서 다시 본다."] },
    { id: "eight", name: "AI가 준 여덟 가지", min: 2, view: <Page title="여덟 가지가 왔다" sample><Eight /></Page>,
      say: ["여덟 가지를 하나씩 눌러서 읽어 볼게요. 활동지 1번에도 같은 순서로 있습니다. (카드를 차례로 누르고 읽는다.)", "틀린 말이나 쓸모없는 말이 있나요? 하나하나는 다 그럴듯합니다. 그래서 고르기가 어려워요."], expect: [{ q: "“연예인은 50만 원으로 안 되죠.”", a: "“그 까닭을 기억해 두세요. 곧 옮깁니다.”" }], tip: ["카드를 누르면 AI가 쓴 글이 나온다. 다시 누르면 닫힌다. 해설은 아직 말하지 않는다."] },
    { id: "move", name: "옮기고 되돌리기", min: 12, view: <MoveBoard />,
      say: ["이제 우리 반이 함께 정합니다. 칸은 셋입니다. 1번 부탁한 것, 2번 따로 적어 둘 것, 3번 이번엔 뺄 것. 2번은 버리는 것이 아니라 나중에 보려고 적어 두는 칸이에요.", "어느 칸인지는 화면 위 태오의 네 줄에 대어 보고 정합니다. 첫 카드는 ‘반별 부스 아이디어’예요. 활동지 1번 ‘50만 원일 때’ 칸에 내 번호를 먼저 적고, 손가락으로 칸을 듭니다. 하나, 둘, 셋. 한 명 나와서 옮기고 까닭을 말해 주세요. 나머지 카드도 이 순서로 합니다.", "다음 카드는 ‘예산 계획’입니다. 5초 생각하고 손가락으로 칸을 듭니다. 갈렸네요. 1번을 든 사람이 나와서 옮겨 주세요.", "다음 사람은 자기 카드를 옮기기 전에, 앞에 놓인 카드 가운데 되돌리고 싶은 것이 있으면 하나 되돌릴 수 있어요. 네 줄 가운데 어느 줄 때문인지 말해 주세요."],
      expect: [{ q: "“좋은 거니까 넣어요.”", a: "“좋은지와 지금 필요한지를 따로 볼까요? 네 줄 가운데 어느 줄에 맞나요?”" }, { q: "“다 빼면 편하잖아요.”", a: "“비 올 때 계획을 빼고 축제 날 비가 오면요? 버리는 것과 적어 두는 것은 다릅니다.”" }, { q: "되돌리기가 장난으로 이어지면", a: "“같은 카드는 두 번까지만 되돌립니다.”" }],
      tip: ["칸을 가리는 물음 세 가지를 차례로 묻는다. 첫째, ‘안 할 것’에 걸리나? 걸리면 3번. 둘째, 지금 부스를 고르는 데 필요한가? 필요하면 1번. 셋째, 지금은 아니어도 우리 반 부스를 준비할 때 나중에 쓸모가 있나? 있으면 2번, 없으면 3번. 학생의 까닭이 네 줄 가운데 하나에서 나왔으면 아래 해설과 달라도 받아 준다.", "카드 하나에 1분 30초쯤 쓴다. 모두 손가락으로 칸을 먼저 들고, 한 명이 나와 옮기고 까닭을 말한다. 다음 사람은 자기 카드를 옮기기 전에 앞 카드 하나를 되돌릴 수 있다.", "카드를 누르고 칸을 누른다. 끌어도 된다. 이미 놓은 카드를 다른 칸으로 옮기면 까닭이 된 줄을 묻고, 카드에 그 줄 이름이 붙는다. 한 카드는 두 번까지다.", "잘못 눌렀으면 [방금 것 취소]를 누른다. 되돌린 횟수로 세지 않는다.", "여덟 장을 다 놓으면 [해설]이 켜진다. 켠 뒤 카드를 누른다.",
        "반별 부스 아이디어: 1. 부탁한 그대로다.", "예산 계획: 정해 두지 않음. 50만 원 안인지 가리려면 필요하다(1). 부스를 고른 뒤에 짜도 된다(2).", "비 올 때 계획: 2가 무난함. 부스를 고를 때는 급하지 않다. 바깥 부스라면 나중에 꼭 본다. 고르는 까닭이 되면 1에 두자는 말도 맞다.", "SNS 홍보 달력: 정해 두지 않음. 부스를 정한 뒤 할 일이다(2). 부탁하지 않았고 한 장에 안 들어간다(3).", "축제 주제 세 가지: 2 또는 3. 주제가 있으면 부스를 고르기 쉽다(2). 주제를 태오네 반이 정하는 일이 아니라면 뺀다(3).", "연예인 섭외 방법: 3. 학교 밖 사람을 부르는 일이다. 안 할 것에 있다.", "굿즈 업체 목록: 3이 무난함. 부스를 고르는 일이 아니고 돈도 더 든다. 부스에서 굿즈를 팔 생각이면 2번도 된다.", "가게 협찬 부탁서: 3. 학교 밖 사람에게 부탁하는 일이다. 안 할 것에 있다."] },
    { id: "split", name: "끝까지 갈린 카드", min: 4, view: <SplitCards />,
      say: ["우리 반이 가장 많이 되돌린 카드 두 장입니다. 양쪽 까닭을 한 줄씩 들어 볼게요. (듣고 적는다.)", "둘 다 말이 됩니다. 이 두 카드는 정답을 정해 두지 않았어요. 정하려면 우리가 모르는 것을 더 알아야 합니다.", "태오에게 하나만 물을 수 있다면 무엇을 물을까요? 짝과 1분 이야기하세요. ([시작]을 누른다.)"],
      expect: [{ q: "예시 답", a: "“부스를 오늘 고르나요?” “홍보는 누가 맡았어요?” “선생님께 돈 쓸 곳도 같이 내야 하나요?”" }, { q: "“그냥 투표로 정해요.”", a: "“투표는 할 수 있죠. 까닭이 남아야 나중에 바꿀 수도 있어요.”" }],
      tip: ["6장에서 가장 많이 되돌린 카드 두 장이 나온다. 되돌린 카드가 없으면 예산 계획과 SNS 홍보 달력이 나온다.", "양쪽 까닭을 한 줄씩 적는다. 정답 단추는 없다. 연예인처럼 권하는 칸이 있는 카드가 나왔다면 “정답을 정해 두지 않았다”는 말은 빼고 묻는다.", "좋은 물음인지 보는 법: 태오의 답에 따라 카드의 칸이 달라지는 물음이다. “부스를 오늘 고르나요?”에 “예”면 예산 계획은 2번, “돈 쓸 곳도 같이 내야 해요”면 1번이 된다. 답을 들어도 칸이 그대로면 “그 답을 들으면 카드가 어디로 가나요?”라고 되묻는다."] },
    { id: "rich", name: "100만 원이 됐다", min: 4, view: <RichBoard />,
      say: ["태오가 소식을 하나 들었습니다. ([얼마로 바뀌었는지 열기]를 누른다.) 쓸 수 있는 돈이 50만 원에서 100만 원이 됐어요.", "네 줄 가운데 어느 줄이 바뀌었나요? 네, ‘기준’ 한 줄입니다. 나머지 세 줄은 그대로예요.", "그럼 움직일 카드가 있을까요? 활동지 1번 오른쪽 칸 이름의 빈칸에 100을 쓰고, 달라지는 카드만 번호를 적어 보세요. 두세 명 나와서 옮겨 주세요. 무엇이 바뀌어서 옮기는지 말해 줍니다.", "([바뀌기 전과 나란히]를 누른다.) 연예인 섭외는 왜 그대로일까요? 돈이 늘어도 ‘안 할 것’은 바뀌지 않았기 때문입니다."], expect: [{ q: "“돈이 있으니까 다 넣어요.”", a: "“문제는 여전히 ‘부스 고르기’입니다. 돈이 는 것과 할 일이 는 것은 다르죠.”" }],
      tip: ["옮겨도 되는지 가리는 법: 그 카드를 처음 그 칸에 둔 까닭이 ‘돈’이었나. 돈 때문에 그 칸에 둔 카드만 움직인다. ‘안 할 것’이나 ‘문제’ 때문에 뺀 카드는 돈이 늘어도 그대로다.", "[얼마로 바뀌었는지 열기]를 누르면 기준이 100만 원으로 바뀌고 되돌린 횟수를 0부터 다시 센다. 두세 명이 나와 카드를 하나씩 옮긴다.", "[바뀌기 전과 나란히]를 누르면 두 판이 보이고 옮긴 카드에 테두리와 “옮김”이 붙는다. [50만 원으로]를 누르면 바뀌기 전 판으로 돌아간다.",
        "반별 부스 아이디어: 그대로. 고를 수 있는 부스가 늘 수 있다.", "예산 계획: 1로 옮기자는 말이 나올 수 있다. 쓸 돈이 커졌다.", "비 올 때 계획, SNS 홍보 달력: 그대로. 돈과 상관이 적다.", "축제 주제 세 가지: 그대로.", "연예인 섭외 방법: 그대로 3. 돈이 늘어도 “안 할 것”에 걸린다.", "굿즈 업체 목록: 2로 옮길 수 있다. 돈 때문에 뺐다면 까닭이 바뀌었다. 부스 아이디어가 아니라서 뺐다면 그대로다.", "가게 협찬 부탁서: 그대로 3. 돈이 늘어 협찬을 받을 까닭은 오히려 줄었다."] },
    { id: "names", name: "덜어내기와 따로 받기", min: 3, steps: 3, view: <Page title="방금 한 일의 이름"><Names /></Page>,
      say: ["방금 여덟 가지를 네 줄에 대어 보고 뺐죠. 이 일의 이름이 ‘덜어내기’입니다. ([다음]을 누른다.)", "그런데 받을 때마다 이렇게 고르려면 힘듭니다. 처음부터 AI에게 ‘부탁한 것’과 ‘네가 더 생각한 것’을 자리를 나눠서 달라고 하면 돼요. 이것이 ‘따로 받기’입니다. ([다음]을 누른다.) 식당에서 ‘소스는 따로 주세요’ 하는 것과 같아요.", "([다음]을 누른다.) 아까 한 투표를 다시 해 봅시다. 다 받는다, 골라 받는다, 부탁한 것만 받는다. 옅은 막대가 처음 수입니다. 생각이 바뀐 사람은 까닭을 말해 주세요."], expect: [{ q: "“전 그대로 1번인데요.”", a: "“좋아요. 까닭이 달라졌는지만 말해 주세요.”" }], tip: ["두 이름을 하나씩 열고, 세 번째 [다음]에 4장의 투표가 다시 나온다. 옅은 막대가 처음 수다."] },
    { id: "two", name: "부탁을 바꾸면 자리가 생긴다", min: 2, view: <Page title="부탁을 바꾸면 자리가 생긴다" sample><TwoAnswers /></Page>,
      say: ["태오가 부탁을 이렇게 바꿨습니다. (노란 칸의 ‘바꾼 부탁’을 읽는다.)", "왼쪽이 처음 답, 오른쪽이 바꾼 부탁의 답입니다. 오른쪽은 굵은 줄을 사이에 두고 위아래 두 자리로 나뉘어 있죠. 위는 부탁한 것, 아래는 AI가 더 생각한 것입니다.", "오른쪽 답 아래에도 비 올 때 이야기가 있습니다. 사라지지 않았어요. 자리가 달라졌을 뿐입니다. 어느 쪽이 고르기 쉬운가요?"], expect: [{ q: "“그냥 ‘딴소리하지 마’라고 하면 안 돼요?”", a: "“그러면 비 올 때 계획도 못 들어요. 내가 몰라서 못 물은 것은 듣고 싶을 때가 있죠.”" }], tip: ["가운데 막대를 좌우로 끌거나 아래 단추를 눌러 두 답을 견준다.", "부탁에서 “부탁한 것부터”와 “맨 아래에 따로”를 누르면 오른쪽 답의 해당 자리가 밝아진다."] },
    { id: "write", name: "활동지: 빼고, 따로 받기", min: 7, view: <Page title={<span style={{ fontSize: 56 }}>하나를 빼고, 부탁을 고쳐 쓰기</span>} fixed={<RuleStrip />} center><Row gap={70} align="center"><Col gap={34}><Paper style={{ padding: "6px 40px" }}>{["뺀 카드와 까닭 한 줄", "따로 받는 부탁은 내 말로"].map((t, i) => <p key={t} style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 60, fontWeight: 700, padding: "38px 0", borderTop: i ? "3px solid #bccdc3" : 0 }}><b className="hv-num">{i + 2}</b>{t}</p>)}</Paper><Hint id="ex" size={40}>연예인 섭외를 뺐다. ‘안 할 것’에 있는 학교 밖 사람 부르기다.</Hint><T size={38}>예시와 같은 카드는 고를 수 없다.</T></Col><Timer id="w" sec={360} /></Row></Page>,
      say: ["활동지 2번과 3번을 씁니다. 2번에는 여덟 가지 가운데 내가 뺄 것 하나와 까닭을 씁니다. 까닭은 화면 위 네 줄 가운데 하나와 이어지게 쓰세요. 칠판에서 놓은 자리와 달라도 됩니다.", "3번에는 따로 받는 부탁을 내 말로 씁니다. 두 가지가 들어가면 돼요. 먼저 만들 것, 그리고 다른 생각을 둘 자리. 외우지 말고 친구에게 말하듯 쓰세요. 6분 드립니다. ([시작]을 누른다.)"], expect: [{ q: "“빼고 싶은 게 없어요.”", a: "“그럼 ‘따로 적어 둘 것’ 하나와 언제 다시 볼지를 쓰세요.”" }], tip: ["타이머는 6분이다. 10장의 부탁은 이 장에 보이지 않는다. 까닭을 이어 쓸 수 있게 태오의 네 줄은 위에 남겨 두었다. 예시 카드(연예인 섭외)는 고를 수 없다고 알린다.", "돌아다니며 볼 것 두 가지. 2번의 까닭에 네 줄의 낱말(부스 고르기, 50만 원, 학교 밖 사람, 한 장)이 들어 있는가. 3번의 부탁에 ‘먼저 만들 것’과 ‘따로 둘 자리’가 둘 다 있는가. “필요한 것만 줘”라고 썼으면 “무엇이 필요한지는 누가 정하나요?”라고 묻는다."] },
    { id: "tools", name: "네 도구를 한 장에", min: 3, steps: 3, view: <Page title="이럴 때 무엇을 쓸까?"><Tools /></Page>,
      say: ["네 주 동안 도구가 네 개 생겼습니다. 되말하기, 네 줄, 먼저 볼 것, 따로 받기. 활동지 4번에 먼저 선으로 이어 보세요. 1분 드립니다.", "화면으로 맞춰 봅시다. 장면을 보고 쓸 도구의 번호를 손가락으로 듭니다. (덮개를 열고, [다음]을 눌러 다음 장면을 띄운다.)", "둘 다 쓰고 싶은 사람은 까닭을 말해 주세요. 도구는 이어서 쓸 수 있습니다."], expect: [{ q: "“㉡은 2번 아니에요?”", a: "“네 줄을 줬는데도 ‘알겠습니다’만 오면 어떻게 할까요? 둘을 이어 쓸 수 있어요.”" }],
      tip: ["장면이 하나씩 나오면 손가락으로 도구 번호를 든다. 덮개를 열면 도구와 장면이 선으로 이어진다.", "덮개의 답과 다른 번호를 들어도 까닭이 서면 맞다고 한다. 도구를 가리는 물음: 상대가 알아들었는지 모르겠다(되말하기), 내 조건을 아직 말하지 않았다(네 줄), 되돌리기 어려운 일이다(먼저 볼 것), 묻지 않은 것이 섞여 온다(따로 받기).", "㉠ 3 먼저 볼 것. 돌리고 나면 되돌리기 어렵다. 문항 두 개를 먼저 본다.", "㉡ 1 되말하기. 무엇을 알아들었는지 말하게 한다. 네 줄을 다시 주자는 답도 맞다.", "㉢ 4 따로 받기. 네 줄의 “안 할 것”을 더하자는 답도 맞다.", "㉣ 2 네 줄. 문제, 기준, 안 할 것, 끝나는 기준을 적는다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 1, view: <LastLine q={<>네 도구 가운데 이번 주에 하나를 쓴다면 <Blank w={360} />.<br />쓸 곳은 <Blank w={620} /></>} after="좋은 것도 문제에 대어 보고 받는다." />,
      say: ["마지막입니다. 네 도구 가운데 이번 주에 하나를 쓴다면 무엇을 어디에 쓸까요? 활동지 5번에 씁니다. AI가 아니어도 됩니다. 친구나 가족에게 부탁할 때 써도 좋아요. 1분 드립니다.", "두 명 읽어 보겠습니다. ([다음]을 누르고 오늘의 한 문장을 같이 읽는다.)"], expect: [{ q: "예시 답", a: "“되말하기. 조별 과제에서 역할을 나눌 때.”" }], tip: ["1분 쓰고 두 명이 읽는다. [다음]을 누르면 오늘의 한 문장이 나온다."] },
    { id: "next", name: "다음 시간", min: 1, view: <NextTime title="그 자료, 정말 있을까">지민의 첫 개요에는 못 찾은 자료가 두 개 있었다.<br />다음 주에 직접 열어 봅니다.</NextTime>,
      say: ["지금까지 네 주 동안은 부탁한 사람과 AI의 뜻을 맞췄습니다. 그런데 뜻이 맞으면 내용도 맞을까요?", "첫 시간에 지민이 받은 개요에는 찾을 수 없는 참고 자료가 두 개 있었죠. 다음 주에는 그 자료를 하나씩 직접 열어 봅니다. 활동지는 걷겠습니다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜", "활동지 산출물은 뺀 것 하나와 까닭, 추가 제안을 따로 받는 부탁 한 문장이다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장을 1분으로 줄이고 갈린 까닭만 한 줄씩 적는다. 12장은 활동지 4번으로 대신한다. 6장이 길어지면 축제 주제와 비 올 때 계획은 손가락으로만 정한다.", "남으면 조건을 하나 더 바꾼다. “축제가 강당 안에서 열린다.” 비 올 때 계획이 어디로 가는지 본다. 답은 3으로 옮길 까닭이 생긴다는 것이다."] },
    { title: "앉아서 하는 방법과 조심할 점", items: ["되돌리기는 카드에 하는 것이고 사람에게 하는 것이 아니라고 먼저 말한다. 되돌린 학생은 앞 사람의 까닭을 한 번 되말하고 옮기게 하면 좋다.", "나오기 어려운 학생은 자리에서 말하고 짝이 옮긴다."] },
    { title: "자주 나오는 오해", items: ["“덧붙은 것은 다 나쁘다.” 비 올 때 계획처럼 몰라서 못 물은 것도 있다. 자리를 나누면 된다.", "“돈이 있으면 다 한다.” 문제와 안 할 것은 그대로다.", "“뺀 것은 틀린 것이다.” 이번 문제에 맞지 않을 뿐이다. 다른 날에는 부탁한 것이 될 수 있다.", "“따로 달라고 하면 AI가 꼭 지킨다.” 지키지 않을 수 있다. 받은 뒤에 네 가지 질문의 ③으로 다시 본다."] },
    { title: "활동지 예시 답", items: ["2번: 굿즈 업체 목록. 부스를 고르는 데 필요하지 않고 50만 원에서 쓸 돈이 줄어든다.", "2번: 가게 협찬 부탁서. 학교 밖 사람에게 부탁하는 일은 안 하기로 했다.", "2번: SNS 홍보 달력. 끝나는 기준이 아이디어 한 장인데 2주치 글은 들어갈 수 없다.", "3번: “부스 아이디어만 먼저 정리해 줘. 더 생각난 게 있으면 맨 아래에 ‘따로’라고 쓰고 두 개까지만 적어 줘. 넣을지는 내가 정할게.”", "예시로 부족한 답: “필요한 것만 줘.” “무엇이 필요한지는 누가 정하나요?”라고 묻는다."] },
    { title: "수업용으로 만든 값", items: ["4장의 축제용 네 줄, 예산 나누기(30만, 15만, 5만 원), 부스 이름은 수업용으로 지어낸 예시다. 실제 학교 축제의 값이라고 말하지 않는다."] },
    { title: "결석, 관찰, 시험", items: ["결석한 학생은 활동지 1번의 50만 원 칸, 2번, 3번만 채운다.", "관찰(5~6명): 뺀 까닭이 네 줄과 이어지는가. 따로 받는 부탁에 “먼저 만들 것”과 “따로 둘 자리”가 모두 있는가.", "1차 시험은 이 차시를 마친 뒤에 보는 것이 좋다. 12장은 시험 뒤 9차시 처음에 다시 띄워도 된다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 교사 화면의 AI에 태오의 처음 부탁과 10장의 바꾼 부탁을 차례로 넣는다. 묻지 않은 것이 몇 가지 왔는지, 따로 적은 자리가 있는지 견준다. 답은 매번 다르다.", "처음 부탁에도 덧붙은 것이 없으면 “이번에는 없네요”라고 그대로 말하고 준비한 카드로 돌아간다."] },
    { title: "사실 확인", items: ["이 차시에는 외부 사실을 쓰지 않았다. 실제 업체, 연예인, 가게 이름과 가격을 말하지 않는다."] },
  ],
};
export default lesson;
