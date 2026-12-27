import type { ReactNode } from "react";
import { Blank, Bubble, Btn, Col, Cover, Exit, Flap, Hint, Page, Paper, Pic, Row, Step, T, Timer } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { CHEER, CutScript, Judge, Left, LeftTitle, QS, ReadCuts, TagCuts, Zones } from "../widgets/script60";

const APP = ["앱 열기", "아이디 넣기", "비밀번호 넣기", "출석 도장 창 닫기", "오늘의 명언 넘기기", "분실물 보기"];
function SixTaps() {
  const [on, setOn] = useBoard<number | null>("pick", null);
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>{APP.map((t, i) => <button key={t} type="button" aria-pressed={on === i} onClick={() => setOn(on === i ? null : i)} style={{ height: 138, borderRadius: 10, border: `5px solid ${on === i ? "#1d2b24" : "#8fa398"}`, background: on === i ? "#ffe27a" : "#fff", display: "flex", alignItems: "center", gap: 24, padding: "0 28px", fontSize: 44, fontWeight: 700, textAlign: "left" }}><b className="hv-num">{i + 1}</b>{t}</button>)}</div>;
}
function Funnier() {
  const [n, setN] = useBoard("n", 0);
  const [spot, setSpot] = useBoard("spot", false);
  return <Row gap={70} align="center" style={{ flex: 1 }}>
    <Col gap={36} flex="0 0 760px">
      <button type="button" disabled={n >= 3} onClick={() => setN(n + 1)} style={{ opacity: 1, height: 330, borderRadius: 24, background: n >= 3 ? "#8fa398" : "var(--unit)", color: "#fff", fontSize: 104, fontWeight: 700 }}>더 재밌게</button>
      <Row gap={20}><Btn disabled={!n} onClick={() => { setN(0); setSpot(false); }}>처음부터</Btn>{n >= 3 && <Btn on={spot} onClick={() => setSpot(!spot)}>{spot ? "콕 집은 말 닫기" : "콕 집은 말로 해 보기"}</Btn>}</Row>
    </Col>
    <Col gap={36} style={{ alignItems: "center" }}>
      <Row gap={30}>{[1, 2, 3].map((k) => <span key={k} style={{ width: 200, height: 240, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 170, fontWeight: 700, lineHeight: 1, border: n >= k ? "6px solid #1d2b24" : "5px dashed #9db3a7", background: n >= k ? "#ffe27a" : "transparent" }}>{n >= k ? k : ""}</span>)}</Row>
      <div style={{ minHeight: 210, display: "grid", placeItems: "center" }}>{spot ? <p style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.4, textAlign: "center", background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 10, padding: "20px 44px" }}>손가락 두 개만 펴서<br />귀 옆에 붙여 주세요.</p> : n >= 3 && <p style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.4, textAlign: "center" }}>무엇을 바꾸라는<br />말이었을까?</p>}</div>
    </Col>
  </Row>;
}
/** 먼저 질문을 맡기고, [다음]을 누르면 증거를 찾는다 */
const ZoneJudge = () => useStep() >= 1 ? <Judge /> : <Zones />;

const PARTS: [string, string, string][] = [["내가 ", "하려던 것", "을 알아들었나"], ["가장 ", "중요한 것", "이 살아 있나"], ["", "시키지 않은 것", "이 들어왔나"], ["어디까지 되면 ", "끝", "인가"]];
const Tools = () => <Col gap={26}>{PARTS.map(([a, w, b], i) => <Step key={w} n={i} style={{ display: "flex", alignItems: "center", gap: 36, background: "#fff", borderLeft: `26px solid ${QS[i].c}`, borderRadius: 8, padding: "20px 36px", minHeight: 158 }}><b style={{ fontSize: 88, lineHeight: 1, color: QS[i].c, width: 60 }}>{i + 1}</b><div style={{ fontSize: 60, fontWeight: 700, display: "flex", alignItems: "center", whiteSpace: "pre" }}>{a}<Flap id={"w" + i} label="?" size={60} minH={104} style={{ minWidth: w.length > 6 ? 460 : w.length > 2 ? 330 : 180, padding: "6px 22px", margin: "0 8px", fontWeight: 700 }}>{w}</Flap>{b}</div></Step>)}</Col>;

const ASK: [string, ReactNode][] = [
  ["더 재밌게 써 줘.", "무엇을 바꿀지 없다. 웃긴 말을 넣어 더 길어질 수도 있다."],
  ["짧고 신나게 고쳐 줘.", "“짧게”가 몇 초인지, “신나게”가 어떤 모습인지 사람마다 다르다."],
  ["체육대회의 역사와 선수의 말을 빼고 1분으로 줄여 줘.", "뺄 것과 시간이 분명하다. 3번 질문을 쓴 부탁이다. 구호는 아직 없다."],
  [`끝에서 “${CHEER}”를 외치고, 보는 사람도 따라 하게 해 줘.`, "꼭 살릴 것이 분명하다. 2번 질문을 쓴 부탁이다. 3번과 합치면 더 좋다."],
];
function Asks() {
  const [look, setLook] = useBoard<number | null>("look", null);
  const [v, setV] = useBoard<number[]>("votes", [0, 0, 0, 0]);
  const add = (i: number, d: number) => setV((p) => p.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  const max = Math.max(1, ...v);
  return <>
    {ASK.map(([t], i) => <Row key={i} gap={24} align="center"><button type="button" aria-pressed={look === i} onClick={() => setLook(look === i ? null : i)} style={{ flex: 1, minWidth: 0, height: 132, borderRadius: 8, border: `4px solid ${look === i ? "#1d2b24" : "#5d7568"}`, background: look === i ? "#ffe27a" : "#fff", padding: "8px 26px", textAlign: "left", fontSize: 42, fontWeight: 700, lineHeight: 1.28, display: "flex", alignItems: "center", gap: 24 }}><b className="hv-num">{i + 1}</b><span>{t}</span></button>
      <div style={{ width: 250, height: 70, borderLeft: "4px solid #1d2b24", display: "flex", alignItems: "center", gap: 14 }}><i style={{ height: 56, width: (v[i] / max) * 150, background: "var(--unit)" }} /><b style={{ fontSize: 60, lineHeight: 1 }}>{v[i]}</b></div>
      <Row gap={8}>{[-1, 1, 5].map((d) => <Btn key={d} onClick={() => add(i, d)} style={{ width: 100, minHeight: 84, padding: 0, fontSize: 38 }}>{d > 0 ? `+${d}` : "−1"}</Btn>)}</Row></Row>)}
    <div style={{ minHeight: 128, display: "flex", alignItems: "center", background: look === null ? "transparent" : "#fff6d0", border: `2px solid ${look === null ? "transparent" : "#e4cd74"}`, borderRadius: 6, padding: "8px 26px", fontSize: 40, lineHeight: 1.35 }}>{look === null ? "손든 수를 적은 뒤 카드를 누르면 해설이 열린다." : <span><b>{look + 1}번</b> {ASK[look][1]}</span>}</div>
  </>;
}

const lesson: Lesson = {
  n: 4,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={4} unit="멈추기" title={<>“더 재밌게” 말고<br />네 가지 질문</>} ask="무엇을 고치라고 해야 할까?" img="long-clip" alt="도현이 바닥까지 늘어진 아주 긴 대본 종이를 들고 있다." />,
      say: ["받은 것이 마음에 안 들 때 여러분은 뭐라고 말하나요? “다시 해 줘”, “더 재밌게 해 줘”라고 하죠.", "오늘은 그 한마디 대신 쓸 수 있는 질문 네 개를 얻어 갑니다."],
      expect: [{ q: "“다시 해 달라고 해요.”", a: "“다시 하면 무엇이 달라질까요? 오늘 확인해 봅시다.”" }] },
    { id: "recall", name: "지난주 되살리기", min: 3, view: <Page title="우산 하나 찾는 데 여섯 번" sample><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={26}><T size={46} b>우산을 찾는 사람이 보고 싶었던 것은 몇 번일까?</T><SixTaps /><Hint id="a" label="답 보기" size={42}><b>6번 분실물 보기.</b> 맨 끝에 묻혀 있었다.</Hint></Col><div style={{ flex: "none", width: 480, aspectRatio: "3/2" }}><Pic src="lost-umbrella" alt="분실물 선반 앞에서 휴대폰을 누르며 줄 선 학생들" w={480} /></div></Row></Page>,
      say: ["지난주에 도현이 만든 분실물 앱을 눌러 봤습니다. 가 앱은 여섯 번을 눌러야 했어요. 여섯 번을 같이 읽어 봅시다. (1번부터 함께 읽는다.)", "우산을 찾는 사람이 정말 보고 싶었던 것은 몇 번이었나요? 하나, 둘, 셋에 손가락으로 듭니다. 하나, 둘, 셋.", "([답 보기]를 누른다.) 6번이죠. 가장 중요한 것이 맨 끝에 묻혀 있었습니다. 오늘은 앱이 아니라 글에서 같은 일이 생깁니다."],
      expect: [{ q: "“비밀번호도 있어야 해요. 남의 것을 가져가잖아요.”", a: "“지난주에 나온 이야기를 기억하네요. 비밀번호는 필요할 수 있어요. 그래도 보고 싶었던 것은 무엇이죠?”" }],
      tip: ["답은 6번이다. 칸을 누르면 노랗게 바뀐다. 학생이 많이 든 번호를 눌러 두고 [답 보기]를 누른다.", "여섯 손가락은 두 손으로 든다."] },
    { id: "hands", name: "손을 더 재밌게 들어 보세요", min: 2, view: <Page title="오른손을 “더 재밌게” 들어 보세요"><Funnier /></Page>,
      say: ["모두 오른손을 들어 주세요. 자, 이제 더 재밌게 들어 주세요. ([더 재밌게]를 누른다.) 아니요, 더 재밌게. (한 번 더 누른다.) 더, 더 재밌게요. (한 번 더 누른다.)", "그대로 멈추고 주위를 둘러보세요. 모두 다르죠? 제가 무엇을 바꾸라고 했는지 알았나요?", "이번에는 이렇게 말해 볼게요. ([콕 집은 말로 해 보기]를 누르고 읽는다.) 다시 둘러보세요. 이제 모두 같습니다."],
      expect: [{ q: "“뭘 하라는 건지 모르겠어요.”", a: "“그래도 손을 바꿨죠. 짐작해서요. AI도 이렇게 짐작해서 바꿉니다.”" }],
      tip: ["말할 때마다 [더 재밌게]를 누른다. 세 번을 누르면 물음과 [콕 집은 말로 해 보기]가 나온다.", "앉은 채로 한다. 옆 사람을 치지 않게 팔 간격만 본다. 누가 우스운지 뽑지 않는다."] },
    { id: "ask", name: "도현의 부탁", min: 2, view: <Page title="도현이 AI에게 부탁했다" sample center><Bubble who="도현" side="right" size={58}>체육대회 때 틀 우리 반 소개 영상 대본 써 줘. 1분짜리로.</Bubble><Flap id="un" label="도현이 말하지 않은 것" size={60} minH={420}><div style={{ textAlign: "left", width: "100%", padding: "0 20px" }}><p style={{ fontSize: 38, fontWeight: 700, marginBottom: 20 }}>도현이 말하지 않은 것</p><p style={{ fontSize: 56 }}><b>목표</b> 보는 사람이 우리 반 응원 구호를<br />따라 하게 하기</p><p style={{ fontSize: 56, marginTop: 18 }}><b>구호</b> “{CHEER}”</p></div></Flap></Page>,
      say: ["도현이네 반은 체육대회 때 반 소개 영상을 틉니다. 도현이 AI에게 한 부탁을 읽어 봅시다. (말풍선을 읽는다.)", "시간은 말했어요. 그런데 도현의 마음속에는 있는데 말하지 않은 것이 있습니다. 무엇일까요? (한 명 듣고 덮개를 연다.)", "영상을 보는 사람이 구호를 따라 외치게 하고 싶었대요. 우리도 한번 외쳐 봅시다. “한 발 더! 끝까지!”"],
      expect: [{ q: "“그걸 말했어야죠.”", a: "“맞아요. 부탁을 잘하는 법은 6차시에 배웁니다. 오늘은 이미 온 대본을 살려 봅시다.”" }],
      tip: ["말풍선을 먼저 읽고 덮개는 교사가 연다.", "구호를 모두 함께 한 번 외친다. 9장에서 이 구호가 대본에 없다는 것을 찾게 된다. 여기서는 미리 말하지 않는다."] },
    { id: "long", name: "3분짜리가 왔다", min: 2, view: <Page title="3분 00초" sample><ReadCuts /></Page>,
      say: ["활동지를 나눠 줄게요. 1분을 부탁했는데 3분짜리가 왔습니다. AI는 길이를 말해 줘도 못 맞출 때가 있어요.", "토막은 가부터 차까지 열 장입니다. 하나만 크게 읽어 볼게요. (‘바’를 눌러 읽는다.) 나머지는 활동지의 짧은 설명으로 훑어보세요.", "이대로 체육대회에서 틀어도 될까요? 된다 손, 안 된다 손."],
      expect: [{ q: "“길어서 아무도 안 볼 것 같아요.”", a: "“어디쯤에서 안 보게 될까요? 그 자리를 기억해 두세요.”" }, { q: "“글은 멋있는데요?”", a: "“멋있죠. 도현이 바라던 것이 들어 있는지도 함께 봅시다.”" }],
      tip: ["활동지는 이 장에서 나눠 준다. 사례에 4장의 답이 적혀 있어서 먼저 주면 안 된다.", "카드를 누르면 글이 크게 뜬다. 막대 길이는 초에 맞춘 것이다. 열 장을 더하면 180초, 3분이다."] },
    { id: "judge", name: "네 구역이 증거 찾기", min: 6, steps: 1, view: <Page title="한 구역이 질문 하나"><ZoneJudge /></Page>,
      say: ["“더 재밌게” 대신 쓸 질문 네 개입니다. 창가 앞은 1번, 창가 뒤는 2번, 복도 앞은 3번, 복도 뒤는 4번을 맡습니다. 가운데 줄은 가까운 쪽 구역에 붙습니다. (칸을 하나씩 가리키며 읽는다.)", "맡은 질문에 “그렇다, 아니다”로 답하고, 그렇게 답한 증거가 되는 토막을 찾으세요. 도현이 바란 것은 1분, 그리고 보는 사람이 구호를 따라 하는 것입니다.", "4번 구역은 대본에서 찾지 못하면 “무엇이 되면 끝”인지 직접 정해 주세요.", "([다음]을 누르고 타이머를 켠다.) 가까운 네 명씩 이야기합니다. 4분 드릴게요. 앞에 나올 사람도 한 명 정하세요."],
      expect: [{ q: "“4번은 뭘 하라는 거예요?”", a: "“도현이 대본을 받고 ‘됐다, 끝’ 하려면 무엇이 있어야 할지 정하는 겁니다.”" }, { q: "“다 좋은 내용인데요.”", a: "“좋은 내용인지, 구호를 따라 하게 하는 데 필요한지를 따로 보세요.”" }],
      tip: ["칸을 누르면 그 질문이 크게 뜨고, 다시 누르면 네 칸으로 돌아간다. 맡긴 뒤 [다음]을 누르면 타이머와 토막이 나온다.", "돌아다니며 하나만 묻는다. “증거는 어느 토막이에요?”", "구역마다 나올 만한 답은 다음 장(7장) 도움말에 있다. 미리 읽어 둔다. 예시와 달라도 증거를 대면 받아 준다.", "1분이 남으면 화면 둘레에 빨간 테가 생긴다."] },
    { id: "tag", name: "앞에 나와 표시하기", min: 5, view: <Page title="여기가 증거입니다"><TagCuts /></Page>,
      say: ["1번 구역부터 1분씩입니다. 나와서 토막을 누르고, 까닭을 한 문장 말해 주세요.", "다른 구역은 “그 토막은 필요하다”고 반대해도 됩니다. 반대할 때는 자리에서 일어나 말해 주세요.", "(4번 구역 차례에) 4번 구역은 어디까지 되면 끝이라고 정했나요? 제가 아래 칸에 적겠습니다."],
      expect: [{ q: "“구호가 뭔지 안 나와요!”", a: "“중요한 걸 찾았네요. 적어 두고, 1분으로 줄인 다음에 다시 봅시다.”" }, { q: "“‘라’는 왜 빼요? 진짜 우리 모습 같은데.”", a: "“아직 빼는 게 아닙니다. 증거만 붙여요. 뺄지는 다음 장에서 함께 정합니다.”" }],
      tip: ["대표가 자기 색 단추를 누르고 카드를 누르면 띠가 붙는다. 다시 누르면 떨어진다. 카드 하나에 여러 색이 붙는다. 돋보기를 누르면 글이 크게 뜬다.", "1번 예: 아니다. 증거 나, 다. “우리 반을 자랑해 달라”로 알아들었다. 도현은 구호를 따라 하게 하고 싶었다.", "2번 예: 아니다. 증거 마. 구호를 외친다고만 하고 어떤 구호인지 없다. 3분이라 시간도 넘었다.", "3번 예: 그렇다. 증거 바, 사, 아. 역사, 선수의 말, 학교에 바라는 것은 부탁한 적이 없다.", "4번 예: 정해지지 않았다. 증거 없음. 예: 1분 안이고, 구호가 나오고, 보는 사람이 한 번 따라 외치면 끝."] },
    { id: "cut", name: "1분에 맞추기", min: 6, view: <CutScript />,
      say: ["이제 3분을 1분으로 줄입니다. 먼저 활동지에서 남길 토막의 □에 표시하고, 60초가 되는지 더해 보세요. 30초 드립니다.", "이제 칠판에서 함께 정합니다. 한 명씩 나와서 한 장만 옮겨 주세요. 까닭도 한 문장 말합니다.", "옮기기 전에 모두가 몸으로 투표합니다. 빼자는 사람은 일어서고, 남기자는 사람은 앉아 있습니다. 하나, 둘, 셋.", "1분 금 안으로 들어올 때까지 합니다. 까닭을 대면 뺀 것을 되돌려도 됩니다."],
      expect: [{ q: "“‘차’는 10초밖에 안 돼요.”", a: "“짧아서 남기나요, 필요해서 남기나요?”" }, { q: "“‘마’도 빼요.”", a: "“도현이 바란 것이 무엇이었죠? 그래도 빼고 싶으면 빼 봅시다. 다음 장에서 어떻게 되는지 볼게요.”" }],
      tip: ["□에 표시하는 30초 동안은 카드를 옮기지 않는다. 60초를 딱 맞추지 못해도 넘어간다.", "카드를 누르거나 끌면 두 칸을 오간다. 되돌린 카드에는 굽은 화살표가 남는다. [한 번 되돌리기]는 방금 한 일을 없던 일로 한다.", "카드의 색 숫자는 앞 장에서 붙인 띠다.", "답은 여러 가지다. 1분 안이면 된다. 딱 60초가 되는 예. 가 라 마 차 / 라 마 자 차 / 가 마 사 자.", "보통 여섯 장쯤 옮긴다. 한 명에 30초에서 50초쯤이다.", "어느 조합이든 구호의 말은 대본에 없다. 교사가 먼저 말하지 않는다. 다음 장에서 찾는다."] },
    { id: "enough", name: "이제 됐을까?", min: 2, view: <Page title={<LeftTitle />} sample><Left /></Page>,
      say: ["시간은 맞았습니다. 그럼 이 영상을 보는 사람이 우리 반 구호를 따라 할 수 있을까요? 짝과 10초 이야기해 보세요.", "문장을 하나씩 눌러 봅시다. 따라 할 말이 있는 문장은 어느 것인가요?", "구호를 외친다고만 하고, 무슨 구호인지는 없네요. 덜어 내기만 해서는 채울 수 없습니다. 그래서 부탁을 한 번 더 해야 합니다."],
      expect: [{ q: "“구호가 뭔지 안 나와요!”", a: "“바로 그거예요. AI가 알 수 있었을까요? 도현이 말해 준 적이 없죠.”" }],
      tip: ["앞 장에서 ‘마’를 남겼으면 그 글이, 뺐으면 “응원 이야기가 아예 없다”가 나온다.", "[해설 보기]를 켜고 “구호도 외칩니다”를 누르면 “무슨 구호인가? 따라 해 달라는 말도 없다.”가 나온다.", "7장에서 이미 나왔다면 2번 구역에게 아까 찾은 것을 다시 말하게 하고, 어떻게 부탁하면 채울 수 있을지 묻는다."] },
    { id: "tools", name: "방금 쓴 네 가지 질문", min: 2, steps: 3, view: <Page title="네 가지 질문"><Tools /></Page>,
      say: ["구역마다 맡았던 질문을 소리 내어 읽어 주세요. 물음표에 들어갈 말은 반이 먼저 말합니다. (덮개를 열고 [다음]을 누른다.)", "이 네 줄은 AI가 쓴 글에도, 내가 쓴 글에도, 친구와 함께 만든 것에도 쓸 수 있습니다."],
      expect: [{ q: "“매번 네 개를 다 해요?”", a: "“급하면 2번부터 보세요. 중요한 일일수록 네 개를 다 봅니다.”" }],
      tip: ["[다음]을 누르면 한 줄씩 나온다. 덮인 말은 하려던 것 / 중요한 것 / 시키지 않은 것 / 끝."] },
    { id: "again", name: "어느 부탁이 알아듣기 쉬울까", min: 2, view: <Page title="도현이 다시 부탁한다" sample><Asks /></Page>,
      say: ["도현이 다시 부탁하려고 합니다. 듣는 쪽이 바로 고칠 수 있는 부탁은 몇 번인가요? 하나, 둘, 셋에 손가락으로 듭니다.", "3번과 4번을 고른 사람은 까닭을 한 명씩 말해 주세요. 둘을 합치면 어떨까요?"],
      expect: [{ q: "“2번도 괜찮은데요?”", a: "“짧게가 몇 초인지 옆 사람과 동시에 말해 보세요. 다르죠? 이 이야기는 다음 시간에 합니다.”" }],
      tip: ["시간이 모자라면 가장 많은 번호에만 수를 넣고, 해설은 1번과 가장 많이 고른 번호만 연다. 카드를 누르면 해설이 열린다.", "3번과 4번은 갈릴 수 있고 둘 다 좋다. 3번은 네 질문의 3번을, 4번은 2번을 쓴 부탁이다."] },
    { id: "write", name: "활동지 쓰기", min: 8, view: <Page title="콕 집은 부탁 한 문장"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, padding: "36px 48px" }}>{([["1번", "내 구역 질문과 다른 질문 하나"], ["2번", "“더 재밌게”를 콕 집은 부탁으로"], ["2번", "내가 쓴 질문 번호에 동그라미"]] as const).map(([k, t], i) => <div key={i} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 54, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 112, color: "var(--unit)", visibility: i === 2 ? "hidden" : "visible" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={40}>학교에 바라는 것을 빼고,<br />연습하는 모습부터 시작해 줘.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={420} cues={[{ left: 90, text: "짝과 바꿔 읽고 별표" }]} /></div></Row></Page>,
      say: ["활동지에 씁니다. 7분 드립니다. 1번 표는 두 줄만 채우면 됩니다. 내 구역 질문 하나, 그리고 다른 구역 질문 가운데 하나를 고르세요.", "2번에는 “더 재밌게 써 줘”를 콕 집은 부탁 한 문장으로 바꿔 씁니다. 화면의 예시와 똑같은 문장은 쓰지 않습니다.", "다 썼으면 내가 쓴 질문 번호에 동그라미를 치고, 짝과 바꿔 읽으세요. 읽고 바로 고칠 수 있으면 별표를 붙여 줍니다."],
      expect: [{ q: "“하나만 고쳐 달라고 해도 돼요?”", a: "“네. 한 문장에 고칠 곳 하나면 충분합니다.”" }],
      tip: ["타이머 7분에 앞뒤 설명 1분이다. [예시 보기]는 막힌 학생이 많을 때만 연다.", "잘 쓴 답: 읽은 사람이 되묻지 않고 바로 고칠 수 있다. 뺄 것, 시간, 꼭 넣을 말 가운데 하나가 들어 있다.", "더 고칠 답: “짧게 해 줘.” “몇 초면 짧은 거예요?”라고 묻는다.", "색 띠를 다시 보려면 7장으로 돌아간다. 타이머는 계속 간다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 4, steps: 2, view: <Exit q={<>네 가지 질문 가운데 내가 자주 빠뜨릴 것 같은<br />질문은 (<Blank w={80} />)번. 왜냐하면 (<Blank w={620} />).</>} after={<><span style={{ display: "block", fontSize: 34, marginBottom: 12 }}>1단원에서 얻은 것</span><span style={{ display: "flex", gap: 16 }}>{["기준에 대어 보기", "짐작 찾기", "겉모습과 확인할 것", "네 가지 질문"].map((x) => <span key={x} style={{ fontSize: 42, background: "#ffe27a", borderRadius: 8, padding: "12px 26px" }}>{x}</span>)}</span></>} next="“떡볶이 조금 맵게 해 주세요.” 조금은 몇 단계일까?" />,
      say: ["활동지 3번에 한 줄 씁니다. 1분 드릴게요. 다 쓴 사람 가운데 두 명이 읽어 주세요.", "([다음]을 누른다.) 네 시간 동안 도구 네 개가 생겼습니다. 함께 읽어 봅시다. 기준에 대어 보기, 짐작 찾기, 겉모습과 확인할 것, 네 가지 질문.", "([다음]을 누른다.) 다음 단원에서는 처음부터 뜻을 맞춰 부탁하는 법을 배웁니다. 활동지는 걷겠습니다."],
      expect: [{ q: "“4번이요. 끝을 안 정해서 계속 고쳐요.”", a: "“그 고민은 6차시와 15차시에 다시 만납니다.”" }],
      tip: ["정답은 없다. 번호와 까닭이 이어지면 된다. 문제, 1단원 정리, 예고가 차례로 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지 사례에 4장의 답(목표)이 적혀 있으니 5장에서 나눠 준다.", "활동지는 걷어 둔다. 14차시에는 네 가지 질문을 화면으로 다시 보므로 종이는 꺼내지 않아도 된다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 8장에서 바, 사, 아 세 장을 한 번에 옮긴다(1분 줄어든다). 11장은 1번과 4번만 견준다. 6장과 7장은 빼지 않는다.", "남으면 한 명이 줄인 대본의 끝을 새로 지어 읽고, 반이 구호를 따라 외친다."] },
    { title: "앉아서 하는 방법", items: ["대표가 토막 글자와 까닭을 말하고 교사가 누른다. 일어서기 투표는 손들기로 바꾼다."] },
    { title: "자주 나오는 오해", items: ["“짧으면 좋은 글이다.” 1분으로 줄여도 하려던 말이 빠져 있을 수 있다(9장).", "“AI가 1분을 안 지켰으니 AI가 나쁘다.” 길이가 어긋나는 일은 흔하다. 그래서 받은 뒤에 살핀다.", "“네 질문은 AI에게 묻는 말이다.” AI에게 물어도 되지만 답은 내가 증거를 보고 정한다."] },
    { title: "활동지 예시 답", items: ["증거는 하나만 적어도 된다.", "①: 아니다. 다. 우리 반을 자랑해 달라는 것으로 알아들었다.", "②: 아니다. 마. 구호를 외친다고만 하고 어떤 구호인지 없다.", "③: 그렇다. 바, 사. 체육대회의 역사와 선수의 말은 부탁하지 않았다.", "④: 1분 안에 끝나고, 보는 사람이 구호를 한 번 따라 외치면 끝이다.", "부탁: “응원하는 모습에서 “한 발 더! 끝까지!”를 두 번 외치게 바꿔 줘.”"] },
    { title: "토막의 초와 구호", items: ["수업용으로 정한 값이다. 실제로 읽으면 사람마다 다르다. 재 보고 싶어 하면 한 토막만 재고, 화면의 숫자는 그대로 쓴다.", "‘사’에 나오는 선수의 말도 수업용으로 지은 것이다. 누가 한 말인지 물으면 “누구인지 안 적혀 있죠? 그런 말을 확인하는 법은 9차시에 합니다”라고 답한다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 시간이 남으면 교사 화면의 AI에 “더 재밌게 써 줘”와 “체육대회의 역사와 선수의 말을 빼고 1분으로 줄여 줘”를 차례로 넣어 견준다. 학생의 이름과 부탁은 넣지 않는다. 답은 매번 다르므로 “이렇게 나온다”고 미리 말하지 않는다."] },
    { title: "사실 확인", items: ["이 차시에는 외부 사실이나 통계를 쓰지 않았다. 대본과 구호는 수업용으로 만든 예시다."] },
  ],
};
export default lesson;
