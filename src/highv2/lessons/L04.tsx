import type { ReactNode } from "react";
import { Blank, Bubble, Btn, Col, Cover, Exit, Flap, Hint, Page, Paper, Pic, Row, Step, T, Timer, Vote } from "../kit";
import { useBoard } from "../store";
import type { Lesson } from "../types";
import { CutScript, Judge, Left, LeftTitle, QS, ReadCuts, TagCuts, Zones } from "../widgets/scriptcutter";

function Better() {
  const [n, setN] = useBoard("n", 0);
  return <Row gap={70} align="center" style={{ flex: 1 }}>
    <Col gap={40} flex="0 0 760px">
      <button type="button" disabled={n >= 3} onClick={() => setN(n + 1)} style={{ opacity: 1, height: 330, borderRadius: 24, background: n >= 3 ? "#8fa398" : "var(--unit)", color: "#fff", fontSize: 120, fontWeight: 700 }}>더 좋게</button>
      <div><Btn disabled={!n} onClick={() => setN(0)}>처음부터</Btn></div>
    </Col>
    <Col gap={30} style={{ alignItems: "center" }}>
      <Row gap={30}>{[1, 2, 3].map((k) => <span key={k} style={{ width: 200, height: 240, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 170, fontWeight: 700, lineHeight: 1, border: n >= k ? "6px solid #1d2b24" : "5px dashed #9db3a7", background: n >= k ? "#ffe27a" : "transparent" }}>{n >= k ? k : ""}</span>)}</Row>
      <div style={{ minHeight: 190, display: "grid", placeItems: "center" }}>{n >= 3 && <p style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.4, textAlign: "center" }}>무엇을 바꾸라는<br />말이었을까?</p>}</div>
    </Col>
  </Row>;
}
const PARTS: [string, string, string][] = [["내 ", "문제", "를 제대로 알아들었나"], ["가장 중요한 ", "기준", "을 지켰나"], ["", "시키지 않은 것", "이 들어왔나"], ["무엇이 되면 ", "끝", "인가"]];
const Tools = () => <Col gap={26}>{PARTS.map(([a, w, b], i) => <Step key={w} n={i} style={{ display: "flex", alignItems: "center", gap: 36, background: "#fff", borderLeft: `26px solid ${QS[i].c}`, borderRadius: 8, padding: "20px 36px", minHeight: 158 }}><b style={{ fontSize: 88, lineHeight: 1, color: QS[i].c, width: 60 }}>{i + 1}</b><div style={{ fontSize: 60, fontWeight: 700, display: "flex", alignItems: "center", whiteSpace: "pre" }}>{a}<Flap id={"w" + i} label="?" size={60} minH={104} style={{ minWidth: w.length > 3 ? 460 : 180, padding: "6px 22px", margin: "0 8px", fontWeight: 700 }}>{w}</Flap>{b}</div></Step>)}</Col>;

const ASK: [string, ReactNode][] = [
  ["더 좋게 써 줘.", "무엇을 바꿀지 없다. 더 길어질 수도 있다."],
  ["짧고 감동적으로 고쳐 줘.", "“짧고”는 몇 분인지, “감동적”은 어떤 모습인지 사람마다 다르다."],
  ["해외 사례와 정책 제안을 빼고 3분으로 줄여 줘.", "뺄 것과 시간이 분명하다. 3번 질문을 쓴 부탁이다. 할 일 하나는 아직 없다."],
  ["3분으로 줄이고, 끝에서 “오늘 밤 휴대폰을 30분 먼저 내려놓자” 하나만 말해 줘.", "시간과 할 일이 분명하다. 2번 질문을 쓴 부탁이다. 뺄 것까지 말하면 더 분명하다. 3과 4는 갈릴 수 있고 둘 다 좋다."],
];
function Asks() {
  const [look, setLook] = useBoard<number | null>("look", null);
  const [v, setV] = useBoard<number[]>("votes", [0, 0, 0, 0]);
  const add = (i: number, d: number) => setV((p) => p.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  const max = Math.max(1, ...v);
  return <>
    {ASK.map(([t], i) => <Row key={i} gap={24} align="center"><button type="button" aria-pressed={look === i} onClick={() => setLook(look === i ? null : i)} style={{ flex: 1, minWidth: 0, height: 128, borderRadius: 8, border: `4px solid ${look === i ? "#1d2b24" : "#5d7568"}`, background: look === i ? "#ffe27a" : "#fff", padding: "8px 26px", textAlign: "left", fontSize: 40, fontWeight: 700, lineHeight: 1.28, display: "flex", alignItems: "center", gap: 24 }}><b className="hv-num">{i + 1}</b><span>{t}</span></button>
      <div style={{ width: 250, height: 70, borderLeft: "4px solid #1d2b24", display: "flex", alignItems: "center", gap: 14 }}><i style={{ height: 56, width: (v[i] / max) * 150, background: "var(--unit)" }} /><b style={{ fontSize: 60, lineHeight: 1 }}>{v[i]}</b></div>
      <Row gap={8}>{[-1, 1, 5].map((d) => <Btn key={d} onClick={() => add(i, d)} style={{ width: 100, minHeight: 84, padding: 0, fontSize: 38 }}>{d > 0 ? `+${d}` : "−1"}</Btn>)}</Row></Row>)}
    <div style={{ minHeight: 128, display: "flex", alignItems: "center", background: look === null ? "transparent" : "#fff6d0", border: `2px solid ${look === null ? "transparent" : "#e4cd74"}`, borderRadius: 6, padding: "8px 26px", fontSize: 38, lineHeight: 1.35 }}>{look === null ? "손든 수를 적은 뒤 카드를 누르면 해설이 열린다." : <span><b>{look + 1}번</b> {ASK[look][1]}</span>}</div>
  </>;
}

const lesson: Lesson = {
  n: 4,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={4} unit="멈추기" title={<>“더 좋게” 말고<br />네 가지 질문</>} ask="무엇을 고치라고 해야 할까?" img="long-script" alt="마이크 앞에 앉은 태오가 바닥까지 늘어진 긴 원고를 들고 있다. 원고에는 줄무늬만 있다." />,
      say: ["결과가 마음에 안 들 때 여러분은 뭐라고 하나요? 오늘은 그 한마디를 바꿔 봅니다."], expect: [{ q: "“다시 해 줘요.”", a: "“다시 하면 무엇이 달라질까요? 오늘 확인해 봅시다.”" }] },
    { id: "recall", name: "지난주 되살리기", min: 3, view: <Page title="내용이 많다. 그다음은?" sample><Row gap={40} align="center"><T size={44} style={{ flex: 1 }}>태오의 출석 앱에는 기능이 많았다.<br />출석 단추는 여섯 번째에 있었다.</T><Pic src="app-queue" alt="휴대폰을 들고 줄 선 부원들과 당황한 태오" w={225} /></Row><Vote id="r" size={36} options={["글자가 예쁜가", <>꼭 필요한 것이<br />묻히지 않았나</>, "기능이 더 필요한가"]} answer={1} why={<>2번. 내용이 많으면 중요한 것도 다 있다고 생각하기 쉽다.<br />1번은 겉모습이다. 3번은 부원에게 물어본 다음 정할 일이다.</>} /></Page>,
      say: ["지난주에 앱 두 개를 눌러 봤죠. ‘내용이 많다’ 다음에 확인할 것은 무엇이었나요? 손가락으로 답해 주세요. (수를 본 뒤 [답 보기]를 누른다.)", "오늘은 앱이 아니라 글에서 같은 일이 생깁니다."], expect: [{ q: "“2번이요.”", a: "“앱에서 묻힌 것은 무엇이었죠? 맞습니다, 출석 단추.”" }],
      tip: ["답은 2번이다. 내용이 많으면 중요한 것도 다 있다고 생각하기 쉽다. 1번은 겉모습이다. 3번은 부원에게 물어본 다음 정할 일이다."] },
    { id: "stand", name: "더 좋게 서 보세요", min: 3, view: <Page title="더 좋게 서 보세요"><Better /></Page>,
      say: ["하고 싶은 사람 한 명 나와서 서 주세요. 우리는 ‘더 좋게 서 보세요’만 세 번 말합니다. 자, 나온 사람은 무엇을 바꿨나요? 우리가 원한 것이 그거였나요?", "(앉은 학생에게) 콕 집어 한마디만 해 주세요."], expect: [{ q: "나온 학생: “뭘 하라는 건지 모르겠어요.”", a: "“그래도 뭔가 바꿨죠. 짐작해서요. 2차시에 우리가 한 일과 같습니다.”" }],
      tip: ["말할 때마다 [더 좋게]를 누른다. 세 번째 뒤에 질문이 나온다.", "콕 집은 말의 예: “두 발을 어깨너비로 벌려 주세요.” 그대로 되는지 본다.", "자원하는 학생만 나온다. 몸이나 외모에 관한 말은 하지 않는다. 자원자가 없으면 교사가 선다."] },
    { id: "ask", name: "태오의 부탁", min: 2, view: <Page title="3분을 부탁하려다" sample center><Bubble who="태오" side="right" size={60}>청소년의 잠에 대해 아침 방송 원고 써 줘.</Bubble><Flap id="un" label="태오가 말하지 않은 것" size={60} minH={420}><div style={{ textAlign: "left", width: "100%", padding: "0 20px" }}><p style={{ fontSize: 38, fontWeight: 700, marginBottom: 20 }}>태오가 말하지 않은 것</p><p style={{ fontSize: 56 }}><b>시간</b> 3분</p><p style={{ fontSize: 56, marginTop: 14 }}><b>목표</b> 듣는 친구가 오늘 밤 휴대폰을<br />30분 먼저 내려놓게 하기</p></div></Flap></Page>,
      say: ["태오는 학생회 아침 방송에서 말합니다. 방송은 3월 17일이고 3분입니다. 태오가 AI에게 한 부탁을 읽어 봅시다. (말풍선을 읽는다.)", "이 부탁에 3분이라는 말이 있나요? 없습니다. 태오가 마음속으로만 알고 말하지 않은 것을 열어 봅시다. (덮개를 연다.)"], expect: [{ q: "“그럼 태오 잘못이네요.”", a: "“말하지 않은 것도 있고, 온 것을 안 읽어 볼 수도 있죠. 지금 할 일은 온 원고를 살리는 것입니다.”" }], tip: ["말풍선을 먼저 읽고 덮개는 교사가 연다."] },
    { id: "seven", name: "7분짜리가 왔다", min: 3, view: <Page title="7분 00초" sample><ReadCuts /></Page>,
      say: ["(활동지를 나눠 준다.) 다 읽으면 7분이니 ‘바’ 토막 하나만 들어 봅시다. 나머지는 활동지의 한 줄 요약으로 훑어보세요. ‘[통계 1]’ 같은 자리에는 원래 숫자가 있었는데 가려 두었습니다."], expect: [{ q: "“길어서 아침에 아무도 안 들을 것 같아요.”", a: "“어디쯤에서 안 듣게 될까요? 그 감각을 기억하세요.”" }, { q: "“통계가 진짜예요?”", a: "“확인하지 않았으니 가렸습니다. 확인하는 법은 9차시에 합니다.”" }],
      tip: ["카드를 누르면 전문이 크게 뜬다. 아직 옮길 수 없다. 카드의 막대 길이는 초에 맞춘 것이다."] },
    { id: "zones", name: "네 구역이 하나씩", min: 2, view: <Page title="한 구역이 질문 하나"><Zones /></Page>,
      say: ["‘더 좋게’ 대신 쓸 질문 네 개입니다. 교실을 넷으로 나눠 한 구역이 질문 하나를 맡습니다. 창가 앞은 1번, 창가 뒤는 2번, 복도 앞은 3번, 복도 뒤는 4번입니다.", "자기 질문에 ‘그렇다, 아니다’로 답하고, 그렇게 답한 증거가 되는 토막을 원고에서 한 개 이상 찾으세요. 태오가 원한 것은 3분, 그리고 오늘 밤 휴대폰을 30분 먼저 내려놓게 하는 것이었습니다.", "4번 구역은 원고에서 못 찾으면 ‘3분, 그리고 무엇’이 되면 끝인지 직접 정해 주세요."], expect: [{ q: "“4번은 뭘 하라는 거예요?”", a: "“태오가 원고를 받고 ‘됐다, 끝’ 하려면 무엇이 있어야 할지 정하는 겁니다.”" }],
      tip: ["칸을 누르면 그 질문이 크게 뜨고, 다시 누르면 네 칸으로 돌아간다. 구역을 손으로 가리켜 맡긴다."] },
    { id: "judge", name: "구역 심사", min: 5, view: <Page title="증거 토막 찾기"><Judge /></Page>,
      say: ["가까운 네 명씩 이야기하고, 판정은 ‘그렇다, 아니다, 모르겠다’로 활동지 1번 표의 내 구역 줄에 적습니다. 전문이 필요한 토막은 글자를 말하면 제가 띄우겠습니다. 구역마다 나올 사람 한 명을 정해 주세요."], expect: [{ q: "“다 좋은 내용인데요.”", a: "“좋은 내용인지와 태오의 목표에 필요한지를 따로 보세요.”" }],
      tip: ["돌아다니며 묻는다. “그 판정의 증거는 어느 토막이에요?”", "구역마다 나올 만한 답은 다음 장(8장) 도움말에 있다. 미리 읽어 둔다. 판정이 예시와 달라도 증거 토막을 대면 받아 준다.", "남은 시간이 1분이 되면 화면 둘레에 빨간 테가 생기고 안내가 나온다.", "카드를 누르면 전문을 볼 수 있다. 타이머는 계속 간다."] },
    { id: "tag", name: "앞에 나와 표시하기", min: 7, view: <Page title="여기가 증거입니다"><TagCuts /></Page>,
      say: ["1번 구역부터 1분 30초씩입니다. 토막을 누르고 까닭을 한 문장 말해 주세요. 다른 구역은 ‘그 토막은 필요하다’고 반대해도 됩니다. 다른 구역이 말하는 동안 활동지 1번 표의 그 줄에 판정과 증거 토막 글자를 받아 적으세요."], expect: [{ q: "“뇌 이야기는 왜 빼요? 근거잖아요.”", a: "“‘마’에도 까닭이 있습니다. 둘 다 필요할까요? 다음 장에서 직접 정합시다.”" }],
      tip: ["구역 대표가 자기 색 단추를 누르고 카드를 누르면 띠가 붙는다. 다시 누르면 떨어진다. 카드 하나에 여러 색이 붙는다. 돋보기를 누르면 전문이 뜨고, 그 위에 펜으로 밑줄을 그어도 된다. 닫은 뒤에는 도구줄의 [판서 지움]으로 펜 자국을 지운다.", "아래 칸에는 4번 구역이 정한 끝을 적는다.", "1번 예: 아니다. 증거 나, 다, 아. “청소년이 잠이 모자란 것은 사회 문제다”로 알아들었다. 태오는 오늘 밤의 휴대폰을 말하고 싶었다.", "2번 예: 아니다. 증거 7분 전체, 차. 3분을 넘었다. 휴대폰 이야기는 ‘차’의 다섯 가지 가운데 셋째에 묻혔고 “30분 먼저”가 없다.", "3번 예: 그렇다. 증거 바, 사, 아, 자. 해외 사례, 뇌 이야기, 정책 제안. ‘사’는 까닭을 설명하니 필요하다는 의견도 있다. 답이 갈리는 토막이다.", "4번 예: 정해지지 않았다. 증거 없음. 예: 3분 안, 휴대폰 이야기 하나, 까닭 하나, 오늘 밤 할 일 하나."] },
    { id: "cut", name: "3분에 맞추기", min: 7, view: <CutScript />,
      say: ["먼저 활동지의 원고 요약에서 남길 토막의 □에 표시하세요. 30초입니다.", "한 명씩 나와 한 장만 옮깁니다. 까닭을 한 문장 말해 주세요. 옮기기 전에 모두 엄지를 위나 아래로 들어 의견을 냅니다. 3분 금 안으로 들어올 때까지 합니다."], expect: [{ q: "“‘라’는 이야기니까 빼요.”", a: "“반대하는 사람? 듣는 친구가 자기 얘기라고 느낄 토막은 어느 것일까요?”" }, { q: "“‘카’는 25초밖에 안 돼요.”", a: "“짧아서 남기는 건가요, 필요해서 남기는 건가요?”" }],
      tip: ["카드를 누르거나 끌면 두 칸을 오간다. 다음 사람은 까닭을 대고 되돌릴 수 있고, 되돌린 카드에는 굽은 화살표가 남는다. [한 번 되돌리기]는 방금 한 일을 없던 일로 한다. [처음부터]를 잘못 눌러도 [한 번 되돌리기]로 살린다.", "카드의 색 숫자는 앞 장에서 붙인 띠다. 돋보기를 누르면 전문이 뜬다.", "보통 6장쯤 옮기고 되돌리기도 나오므로 6명 이상이 나온다. 답은 여러 가지다.", "3분 안에 드는 예. 이야기 중심: 가 라 마 차 카 타(2분 50초). 까닭을 더한 것: 가 라 마 사 차 타(3분 00초). 짧게: 라 마 차 카(2분 15초).", "어느 조합이든 ‘차’에는 “30분 먼저”가 없다. 다음 장의 핵심이다.", "토막의 차례는 바꾸지 않는다. 차례 바꾸기는 7차시에서 한다."] },
    { id: "enough", name: "이제 됐을까?", min: 2, view: <Page title={<LeftTitle />} sample><Left /></Page>,
      say: ["시간은 맞았습니다. 그런데 태오의 목표가 들어 있나요? 다섯 가지를 한꺼번에 들으면 오늘 밤 무엇을 할까요?"], expect: [{ q: "“뭘 할지 모르겠어요.”", a: "“그래서 덜어낸 다음에 부탁을 한 번 더 해야 합니다.”" }],
      tip: ["앞 장에서 ‘차’를 남겼으면 그 전문이, 뺐으면 “할 일을 말하는 토막이 없다”가 나온다.", "[해설 보기]를 켜고 “휴대폰 사용도 줄입시다”를 누르면 “얼마나? 언제? ‘30분 먼저’가 없다.”가 나온다."] },
    { id: "tools", name: "방금 쓴 도구의 이름", min: 2, steps: 3, view: <Page title="네 가지 질문"><Tools /></Page>,
      say: ["구역마다 자기 질문을 소리 내어 읽어 주세요. 이 네 줄은 AI가 쓴 글에도, 내가 쓴 글에도 쓸 수 있습니다."], expect: [{ q: "“매번 네 개를 다 해요?”", a: "“급하면 2번부터 보세요. 중요한 일일수록 네 개를 다 봅니다.”" }],
      tip: ["[다음]을 누르면 한 줄씩 나온다. 덮인 낱말은 반이 말하면 눌러 연다. 문제 / 기준 / 시키지 않은 것 / 끝."] },
    { id: "again", name: "어느 부탁이 알아듣기 쉬울까", min: 4, view: <Page title="태오가 다시 부탁한다" sample><Asks /></Page>,
      say: ["듣는 사람이 바로 고칠 수 있는 부탁은 몇 번인가요? 3번과 4번을 고른 사람은 까닭을 한 명씩 말해 주세요. 둘을 합치면 어떻게 될까요?"], expect: [{ q: "“2번도 괜찮은데요?”", a: "“옆 사람과 ‘짧게’가 몇 분인지 동시에 손가락으로 들어 보세요. 다르죠? 이 이야기는 다음 시간에 합니다.”" }],
      tip: ["손든 수를 적은 뒤 카드를 누르면 해설이 열린다.", "3번과 4번은 갈릴 수 있고 둘 다 좋다. 3번은 네 질문의 3번을, 4번은 2번을 쓴 부탁이다."] },
    { id: "write", name: "활동지 쓰기", min: 6, view: <Page title="콕 집은 부탁 한 문장"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, padding: "36px 48px" }}>{([["1번", "네 질문의 판정과 증거 토막"], ["2번", "“더 좋게”를 콕 집은 부탁 한 문장으로"], ["2번", "내가 쓴 질문 번호에 동그라미"]] as const).map(([k, t], i) => <div key={i} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 54, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 112, color: "var(--unit)", visibility: i === 2 ? "hidden" : "visible" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={38}>정책 제안 다섯 개를 빼고,<br />휴대폰 이야기부터 시작해 줘.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={300} cues={[{ left: 60, text: "짝과 바꿔 읽고 별표" }]} /></div></Row></Page>,
      say: ["활동지에 씁니다. 5분 드립니다. 1번 표에 빈 줄이 있으면 마저 채웁니다.", "2번에는 ‘더 좋게 써 줘’를 콕 집은 부탁 한 문장으로 바꿔 씁니다. 짝이 읽고 바로 손댈 수 있으면 됩니다. 화면의 예시와 같은 문장은 쓰지 않습니다.", "다 썼으면 네 질문 가운데 내가 쓴 질문 번호에 동그라미를 칩니다."], expect: [{ q: "“하나만 써도 돼요?”", a: "“네. 한 문장에 고칠 곳 하나면 충분합니다.”" }], tip: ["타이머 5분. 짝과 바꿔 읽고, 바로 고칠 수 있으면 별표를 붙인다.", "칠판의 색 띠를 보며 채우게 하려면 8장으로 돌아간다. 타이머는 계속 간다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 2, view: <Exit q={<>네 가지 질문 가운데 내가 자주 빠뜨릴 것 같은<br />질문은 (<Blank w={80} />)번. 왜냐하면 (<Blank w={620} />).</>} after={<><span style={{ display: "block", fontSize: 34, marginBottom: 12 }}>1단원에서 얻은 것</span><span style={{ display: "flex", gap: 16 }}>{["기준에 대어 보기", "짐작 찾기", "겉모습과 확인할 것", "네 가지 질문"].map((x) => <span key={x} style={{ fontSize: 42, background: "#ffe27a", borderRadius: 8, padding: "12px 26px" }}>{x}</span>)}</span></>} next="“앞머리 조금만 잘라 주세요.” 조금은 몇 cm일까?" />,
      say: ["두 명이 읽어 주세요. 네 시간 동안 도구 네 개가 생겼습니다. 다음 단원에서는 처음부터 뜻을 맞춰 부탁하는 법을 배웁니다. 활동지는 걷겠습니다."], expect: [{ q: "“4번이요, 끝을 안 정해서 계속 고쳐요.”", a: "“그 고민은 6차시와 15차시에 다시 만납니다.”" }], tip: ["문제, 1단원 정리, 예고가 차례로 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지 사례에 4장의 답(휴대폰, 3분)이 적혀 있으니 5장에서 나눠 준다. 교실을 네 구역으로 나눌 자리표(말로 나눠도 된다).", "14차시에 네 가지 질문을 화면에서 다시 쓴다. 판정표 종이는 다시 쓰지 않으니 걷어 둔다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 9장에서 토막 세 장을 한 번에 옮긴다(아, 자, 바. 2분 줄어든다). 12장은 1번과 4번만 견준다(2분). 7, 8장은 빼지 않는다.", "남으면 덜어낸 원고를 한 명이 ‘차’ 대신 새 문장으로 읽고 끝을 맺어 본다. 예: “오늘 밤, 휴대폰을 30분 먼저 책상 위에 올려 두세요.”"] },
    { title: "앉아서 하는 방법", items: ["대표가 토막 글자와 까닭을 말하고 교사가 누른다. 엄지 신호는 자리에서 한다."] },
    { title: "잠 문제를 다룰 때", items: ["학생의 실제 수면 시간이나 집안 사정을 묻지 않는다. 태오의 원고에 대해서만 이야기한다."] },
    { title: "자주 나오는 오해", items: ["“짧으면 좋은 글이다.” 3분으로 줄여도 목표가 빠져 있을 수 있다(10장).", "“통계가 많으면 설득력이 있다.” 듣는 친구가 오늘 밤 할 일은 통계로 정해지지 않는다. 확인하지 않은 숫자는 쓸 수도 없다.", "“네 질문은 AI에게 묻는 말이다.” AI에게 물어도 되지만 판정은 내가 증거를 보고 한다."] },
    { title: "활동지 예시 답", items: ["증거는 하나만 적어도 된다.", "①: 아니다. 다. 잠이 모자란 것을 사회 문제로 알아들었다.", "②: 아니다. 7분이다. ‘차’에서 휴대폰이 셋째로 나온다.", "③: 그렇다. 아, 자. 학생이 오늘 밤 할 수 없는 정책이다.", "④: 3분 안에 끝나고, 할 일이 하나만 있으면 끝이다.", "부탁: “실천 당부 다섯 가지를 ‘오늘 밤 휴대폰을 30분 먼저 내려놓기’ 하나로 바꿔 줘.”", "더 고치게 할 답: “짧게 줄여 줘.” “몇 분이면 짧은 거야?”라고 되묻는다."] },
    { title: "토막의 초", items: ["수업용으로 정한 값이다. 실제로 읽으면 사람마다 다르다. 학생이 재 보고 싶어 하면 한 토막만 재고, 화면의 숫자는 그대로 쓴다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 교사 화면의 AI에 “더 좋게 써 줘”와 교사가 미리 적어 둔 부탁(예: “꼭 필요한 토막만 남기고 줄여 줘”)을 차례로 넣어 견줄 수 있다. 학생의 이름과 부탁은 넣지 않는다. 답은 매번 다르므로 “이렇게 나온다”고 미리 말하지 않는다."] },
  ],
};
export default lesson;
