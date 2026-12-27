import { Blank, Btn, Bubble, Col, Cover, Exit, Flap, Hint, Match, Memo, Page, Paper, Pic, Row, Spot, Steps, T, Timer, Vote, useFlap } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Measure, RecordTable, STEPS, Still } from "../widgets/lostfound";

const FEAT = ["로그인", "출석 도장", "오늘의 명언", "사진 목록"];
function Feats() {
  const step = useStep();
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 26, flex: 1, maxHeight: 520 }}>{FEAT.map((f, i) => { const on = step > i; return <div key={f} style={{ borderRadius: 14, border: on ? "6px solid #1d2b24" : "5px dashed #9db3a7", background: on ? "#ffe27a" : "transparent", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
    <svg width={110} height={62} viewBox="0 0 110 62" aria-hidden><rect x={4} y={4} width={102} height={54} rx={27} fill={on ? "#1b7355" : "#dce8e0"} stroke="#1d2b24" strokeWidth={5} /><circle cx={on ? 79 : 31} cy={31} r={18} fill="#fff" stroke="#1d2b24" strokeWidth={4} /></svg>
    <b style={{ fontSize: 50, minHeight: 72 }}>{on ? f : ""}</b></div>; })}</div>;
}
/** 두 사람이 원한 것이 여섯 번 가운데 어디에 있었나 */
function Wanted() {
  const [list, setList] = useBoard("list", false);
  const [log, setLog] = useBoard("log", false);
  const [a] = useFlap("w1"); const [b] = useFlap("w2");
  const cell = (on: boolean) => ({ flex: 1, minHeight: 220, borderRadius: 8, border: on ? "7px solid #1d2b24" : "3px solid #9db3a7", background: on ? "#ffe27a" : "#fff", display: "grid", placeItems: "center", textAlign: "center", fontSize: 34, fontWeight: 700, lineHeight: 1.25, padding: 8 }) as const;
  return <>
    <Row gap={30}><Flap id="w1" label="물건을 잃어버린 학생은?" size={50} minH={290} style={{ flex: 1 }}><div><p style={{ fontSize: 36, fontWeight: 700 }}>물건을 잃어버린 학생</p>“내 우산이 있는지 사진부터 볼래.”</div></Flap><Flap id="w2" label="분실물을 맡은 선생님은?" size={50} minH={290} style={{ flex: 1 }}><div><p style={{ fontSize: 36, fontWeight: 700 }}>분실물을 맡은 선생님</p>“누가 봤는지는 알아야 해.”</div></Flap></Row>
    <Row align="center" gap={26}><T size={46} b style={{ flex: 1 }}>가 앱에서는 몇 번째에 있었나?</T><Btn big on={list} disabled={!a} onClick={() => setList(!list)}>사진 목록</Btn><Btn big on={log} disabled={!b} onClick={() => setLog(!log)}>누가 봤나</Btn></Row>
    <Row gap={14}>{STEPS.a.map((r, i) => <div key={r} style={cell((list && i === 5) || (log && (i === 1 || i === 2)))}><span><span style={{ display: "block", fontSize: 32 }}>{i + 1}</span>{r}</span></div>)}</Row>
    <T size={44} b style={{ minHeight: 66 }}>{list && log ? "둘 다 있었다. 그런데 사진은 맨 뒤였다." : list ? "사진 목록은 여섯 번째에 나왔다." : log ? "아이디와 비밀번호로 누가 봤는지 남는다." : ""}</T>
  </>;
}
function Named() {
  const [v] = useBoard<number[]>("vote:look", [0, 0], true);
  const [m] = useBoard("memo:look", "", true);
  return <>
    <T size={62} b>다 된 것처럼 보일 때, 한 가지를 더 묻는다.</T>
    <Row align="center" gap={40}><div style={{ fontSize: 58, fontWeight: 700, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "44px 56px" }}>“잘 돌아가네.”</div><Flap id="ask" label="그럼?" size={56} minH={180} style={{ flex: 1 }}>그럼 처음 불편은 없어졌나?</Flap></Row>
    <Paper tone="mint" title="4장에서 고른 까닭. 겉모습이었나, 확인한 것이었나?" style={{ minHeight: 260 }}>{v[0] + v[1] > 0 && <p style={{ fontSize: 42 }}>가 {v[0]}명, 나 {v[1]}명</p>}<p style={{ fontSize: 42, whiteSpace: "pre-wrap", maxHeight: 190, overflow: "hidden" }}>{m || "그때 왜 그것을 골랐는지 다시 말해 본다."}</p></Paper>
  </>;
}
function Login() {
  const [open] = useFlap("case");
  const [one] = useBoard<number[]>("vote:login1", [0, 0], true);
  const [w] = useBoard("memo:worry", "", true);
  const o = ["뺀다", "남긴다"];
  return <>
    <Flap id="case" label="그런데 이런 일이 생긴다면?" size={48} minH={140}>남의 우산을 “내 거예요” 하고 가져갔다.</Flap>
    {w && <p style={{ fontSize: 32, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}><b>7장에서 나온 불안한 점</b> {w}</p>}
    {open ? <Vote key="2" id="login2" options={o} past={[{ label: "1차", v: one }]} size={56} /> : <Vote key="1" id="login1" options={o} size={56} />}
  </>;
}

const lesson: Lesson = {
  n: 3,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={3} unit="멈추기" title="돌아가는데 왜 불편할까" ask="잘 돌아가면 다 된 걸까?" img="lost-umbrella" alt="분실물 선반 앞에서 휴대폰을 누르며 줄 선 학생들" />,
      say: ["오늘은 앱 두 개를 칠판에서 직접 눌러 봅니다. 여섯 명이 나옵니다. 마음의 준비를 해 주세요."], expect: [{ q: "“진짜 앱이에요?”", a: "“칠판에서만 돌아가는 연습용입니다.”" }] },
    { id: "recall", name: "지난주 되살리기", min: 3, view: <Page title="짐작으로 채운 말은?" sample>
      <Row gap={40} align="center"><Col gap={26}><Bubble who="부탁" size={46}>우리 학교 현장체험학습 안내문 써 줘.</Bubble><T size={36}>부탁에 없던 말이 들어갔다. AI의 답에서 찾아 누른다.</T></Col><div style={{ width: 360, height: 240, flex: "none" }}><Pic src="bus-notice" alt="버스 앞에 선 학생들" w={360} /></div></Row>
      <Spot id="g" size={64} lines={[[{ id: "s", t: "우리 학교", hit: false, why: "부탁에 들어 있던 말이다. 짐작이 아니다." }, { id: "e", t: "현장체험학습은", hit: false, why: "부탁에 들어 있던 말이다. 짐작이 아니다." }, { id: "d", t: "10월 20일", hit: true, why: "날짜를 알려 주지 않았다. 지난주 안내장은 10월 14일이었다." }], [{ id: "p", t: "놀이공원", hit: true, why: "흔히 가는 곳이라 들어갔다. 안내장은 과학관이었다." }, "으로 갑니다."], ["준비물은", { id: "r", t: "도시락", hit: true, why: "흔히 싸 가서 들어갔다. 안내장은 점심값이었다." }, "과", { id: "b", t: "물", hit: true, why: "안내장과 같았지만 알고 쓴 말은 아니다." }, "입니다."]]} /></Page>,
      say: ["부탁과 답을 견주어 보세요. 알려 주지 않았는데 들어간 말을 짝에게 20초 동안 말해 봅시다. 두 명이 나와서 눌러 주세요."], expect: [{ q: "“물은 맞았잖아요.”", a: "“맞았는지는 안내장을 보고 알았죠. 그래서 짐작입니다.”" }],
      tip: ["말을 누르면 동그라미가 쳐지고, [해설 보기]를 켠 뒤 누르면 해설이 나온다.", "짐작이 아닌 말: 우리 학교, 현장체험학습(부탁에 있던 말).", "짐작: 10월 20일(안내장은 10월 14일), 놀이공원(안내장은 과학관), 도시락(안내장은 점심값), 물(안내장과 같았지만 알고 쓴 말은 아니다).", "2차시에 우리 학교 안내장을 넣은 반은 화면의 답이 그때와 다르다. 화면은 수업용으로 만든 안내장으로 본다고 알려 준다."] },
    { id: "dohyun", name: "도현의 하루", min: 2, steps: 4, view: <Page title="하루 만에 앱이 나왔다" sample><T size={52}>서윤과 같은 반 도현. 만들기를 좋아한다.<br />AI와 함께 분실물 찾기 앱을 만들었다.</T><Feats /></Page>,
      say: ["4월 7일, 도현이 AI에게 부탁해 분실물 찾기 앱을 만들었습니다. 잃어버린 물건을 쉽게 찾게 하고 싶었습니다.", "([다음]을 네 번 누르며 읽는다.) 로그인, 출석 도장, 오늘의 명언, 분실물 사진 목록. 하루 만에 이만큼 만들었습니다. 도현은 뿌듯했겠죠?"], expect: [{ q: "“우와, 진짜 돼요?”", a: "“네, 고장 없이 돌아갑니다. 그런데 오늘 질문이 남아 있습니다.”" }], tip: ["[다음]을 누를 때마다 기능이 하나씩 켜진다."] },
    { id: "look", name: "어느 쪽이 좋아 보여?", min: 2, view: <Page title="어느 앱이 더 좋아 보이나요?"><Row gap={36} style={{ flex: 1, minHeight: 0 }}><div style={{ textAlign: "center" }}><T size={44} b>가 앱</T><Still app="a" w={400} h={680} /></div><Col gap={18}><Vote id="look" options={["가", "나"]} nums={false} size={60} /><Memo id="look" shared label="좋아 보인 까닭" h={150} size={38} /></Col><div style={{ textAlign: "center" }}><T size={44} b>나 앱</T><Still app="b" w={400} h={680} /></div></Row></Page>,
      say: ["아직 눌러 보지 않았습니다. 겉만 보고 고르세요. 가 앱은 왼손, 나 앱은 오른손입니다. 하나, 둘, 셋!", "(손든 수를 적는다.) 무엇이 좋아 보였나요?", "(까닭을 적은 뒤) 이제 활동지를 나눠 드릴게요. 이름부터 써 주세요."], expect: [{ q: "“가는 기능이 많잖아요.”", a: "“좋습니다. 그 까닭을 적어 두고, 재 본 다음에 다시 보겠습니다.”" }, { q: "“나는 너무 대충 만든 것 같아요.”", a: "이 말도 적어 둔다." }],
      tip: ["활동지는 이 장이 끝난 뒤에 나눠 준다. 1번 표에 앱의 단계 수가 적혀 있어서 먼저 주면 답이 보인다. 시간을 아끼려면 시작할 때 뒤집어서 나눠 두고 이때 펴게 한다.", "아직 눌러도 움직이지 않는다. 왼쪽이 가 앱, 오른쪽이 나 앱이다.", "까닭 칸에 자판으로 적은 말은 11장에 다시 나온다."] },
    { id: "how", name: "어떻게 잴까", min: 2, steps: 3, view: <Page title="우산을 찾는 데 몇 초?" center><Row gap={60} align="center"><Col><Steps size={60} items={["가 앱 세 명, 나 앱 세 명", "“시작” 하면 앱을 열고 찾는다", "우산 사진이 나오면 멈춘다"]} /></Col><div style={{ width: 560, background: "#fff", border: "5px solid #1d2b24", borderRadius: 14, textAlign: "center", padding: "40px 0 50px" }}><T size={40} b>내 예상부터 쓴다</T><p style={{ fontSize: 210, fontWeight: 700, lineHeight: 1.15 }}>?<span style={{ fontSize: 80 }}> 초</span></p></div></Row></Page>,
      say: ["비가 오는데 우산을 잃어버렸습니다. 분실물 앱에서 내 우산이 있는지 찾아야 합니다. 활동지 1번에 몇 초 걸릴지 예상부터 쓰세요.", "나온 사람은 이 앱을 처음 보는 학생입니다. 앉은 사람은 소리 내어 초를 세다가, 답답해지는 순간 손을 듭니다."], expect: [{ q: "“빨리 누르기 시합이에요?”", a: "“평소처럼 누르세요. 우리는 손이 아니라 앱을 재는 겁니다.”" }], tip: ["[다음]을 세 번 누르며 읽는다. 그사이 나올 사람 여섯 명을 정한다."] },
    { id: "a", name: "가 앱 재기", min: 6, view: <Page title="가 앱"><Measure app="a" /></Page>,
      say: ["첫 번째 사람 나와 주세요. 준비, 시작! 하나, 둘, 셋.", "(끝나면 묻는다.) 어디서 멈칫했나요? 앉은 사람은 언제 손을 들었나요?"], expect: [{ q: "“비밀번호를 틀렸어요.”", a: "“실제로도 틀리죠. 그대로 기록합니다.”" }, { q: "“명언은 왜 나와요?”", a: "“만든 사람은 보여 주고 싶었겠죠. 우산을 찾는 사람도 보고 싶었을까요?”" }],
      tip: ["세 명이 차례로 한다. [시작]은 교사가 누른다. [시작]을 누른 순간부터 우산 사진이 나오는 순간까지 0.1초까지 잰다.", "여섯 단계: ‘분실물’ 그림 누르기 / 아이디 0407과 [다음] / 비밀번호 3691과 [로그인] / 출석 도장 창 [닫기] / 오늘의 명언 [넘기기] / [분실물 보기].", "끝나면 왼쪽에 걸린 시간이 막대로 나온다. 가장 긴 막대를 함께 짚는다.", "잘못 시작했으면 [멈추고 다시 재기], 잘못 잰 기록은 [이번 기록 지우기]. 지운 것은 바로 되살릴 수 있다. 세 칸이 차면 [나 앱 재기]를 누른다.", "화면이 말을 듣지 않으면 휴대전화 초시계로 재고, 기록 칸을 눌러 숫자를 직접 넣는다.", "앉아서 할 때는 학생이 “다음, 0, 4, 0, 7”처럼 말하고 교사가 누른다. 기록 칸을 눌러 [말로 함]을 켜 둔다."] },
    { id: "b", name: "나 앱 재기", min: 4, view: <Page title="나 앱"><Measure app="b" /></Page>,
      say: ["이번에는 다른 세 명입니다. 찾을 것은 똑같이 우산입니다. 준비, 시작!", "(끝나면 묻는다.) 편하기만 했나요? 불안한 점은 없었나요?"], expect: [{ q: "“벌써 끝났어요?”", a: "“네. 앱을 열자마자 사진이 나왔습니다.”" }, { q: "“아무나 다 볼 수 있잖아요.”", a: "“아주 중요한 말입니다. 적어 두고 12장에서 다시 묻겠습니다.”" }],
      tip: ["가 앱을 누르지 않은 세 명이 한다. ‘분실물’ 그림을 누르면 바로 사진 목록이 나오고 끝난다.", "불안한 점을 왼쪽 칸에 적으면 12장에 다시 나온다. 다 재면 [기록 보기]를 누른다."] },
    { id: "record", name: "우리 반의 기록", min: 3, view: <Page title="우리가 잰 시간"><RecordTable /></Page>,
      say: ["세 기록을 작은 것부터 늘어놓으면 가운데에 오는 값이 있습니다. ‘가운데 값’입니다. 유난히 느린 기록이 하나 있어도 덜 흔들립니다. 활동지 1번 표에 옮겨 적으세요.", "분실물 선반 앞에 휴대전화가 한 대뿐이라고 해 봅시다. 쉬는 시간 10분에 몇 명이 찾을 수 있을까요? (짐작을 듣고 덮개를 연다.)"], expect: [{ q: "“각자 휴대폰으로 하면 되잖아요.”", a: "“맞습니다. 그러면 한 사람이 쓰는 시간으로 견주면 됩니다.”" }, { q: "“세 번만 재도 돼요?”", a: "“좋은 질문입니다. 세 번은 적어요. 여러 번, 여러 사람이 잴수록 더 믿을 만합니다. 오늘은 ‘우리 반이 세 번 쟀을 때’라고만 말합시다.”" }],
      tip: ["6장과 7장의 기록이 저절로 들어온다. 칸을 누르면 직접 고친다.", "덮개를 열면 600초를 가운데 값으로 나눈 수가 나온다. 소수점 아래는 버린다. 기록이 두 개면 두 값의 가운데를 쓴다."] },
    { id: "want", name: "두 사람이 원한 것", min: 2, view: <Page title="쓰는 사람은 무엇을 원했을까?" sample><Wanted /></Page>,
      say: ["먼저 짐작해 보세요. 물건을 잃어버린 학생은 무엇을 원했을까요? 분실물을 맡은 선생님은요? (덮개를 하나씩 연다.)", "가 앱에도 사진은 있었습니다. 그런데 왜 불편했을까요?"], expect: [{ q: "“앞에 쓸데없는 게 많아요.”", a: "“네. 가장 보고 싶은 것이 맨 뒤에 있었습니다.”" }],
      tip: ["덮개를 연 뒤 [사진 목록]과 [누가 봤나]를 눌러 위치를 확인한다. 사진 목록은 여섯 번째, 누가 봤는지는 아이디와 비밀번호(두 번째, 세 번째)에서 남는다.", "도현을 흉보는 말이 나오면 “만들어 봤기 때문에 무엇이 필요한지 알게 됐다”고 말해 준다."] },
    { id: "match", name: "겉모습 다음에 확인할 것", min: 5, view: <Page title="선으로 이어 보세요"><Match id="m" rowH={134} size={36} gap={200} left={[["글이 술술 읽힌다", "잘 썼네"], ["고장 없이 돌아간다", "다 됐네"], ["기능이 많다", "좋은 앱이네"], ["자료 이름이 있다", "믿어도 되겠네"]].map(([x, y], i) => <><b className="hv-num">{i + 1}</b><span><b>{x}</b><br />“{y}”</span></>)} right={["그 자료가 정말 있나", "꼭 필요한 것이 뒤에 숨지 않았나", "선생님이 보는 것에 맞나", "처음 불편이 없어졌나"].map((x) => <b>{x}</b>)} answer={[2, [3, 1], [1, 3], 0]} why={["선생님이 보는 것에 맞나. 서윤의 발표문은 술술 읽혔지만 내가 세운 질문이 없었다.", "처음 불편이 없어졌나. 도현의 앱은 고장이 없었지만 우산을 찾기는 불편했다.", "꼭 필요한 것이 뒤에 숨지 않았나. 사진 목록이 여섯 번째에 있었다. 2번과 바꾸어 이어도 맞다.", "그 자료가 정말 있나. 서윤의 자료 4개 가운데 2개는 찾을 수 없었다."]} /></Page>,
      say: ["왼쪽은 결과를 처음 봤을 때 드는 생각, 겉모습입니다. 오른쪽은 그다음에 확인할 것입니다. 활동지 2번을 짝과 1분 동안 먼저 이으세요.", "네 명이 나와 한 줄씩 잇습니다. 서윤이나 도현에게 있었던 일로 까닭을 말해 주세요. ([맞춰 보기]를 누르고 왼쪽 카드를 하나씩 누른다.)"], expect: [{ q: "“2번이랑 3번은 바꿔도 되지 않아요?”", a: "“네, 도현의 앱이라면 둘 다 맞습니다. 까닭을 말해 주세요.”" }],
      tip: ["왼쪽 카드를 누르고 오른쪽 카드를 누르면 이어진다. 같은 짝을 다시 누르면 풀린다.", "정답: 술술 읽힌다는 선생님이 보는 것, 돌아간다는 처음 불편, 기능이 많다는 뒤에 숨지 않았나, 자료 이름은 정말 있나.", "2번과 3번은 서로 바꾸어 이어도 맞은 선으로 나온다."] },
    { id: "name", name: "방금 한 일의 이름", min: 2, view: <Page title="겉모습과 확인할 것" center><Named /></Page>,
      say: ["겉모습이 좋은 것은 나쁜 일이 아닙니다. 다만 거기서 멈추기 쉽습니다. ([그럼?]을 연다.)", "아까 앱을 고른 까닭을 다시 봅시다. 겉모습이었나요, 확인한 것이었나요?"], expect: [{ q: "“그때는 안 눌러 봤으니까요.”", a: "“맞습니다. 그래서 직접 해 보는 것이 확인입니다.”" }], tip: ["4장에서 가 앱을 고른 학생을 탓하지 않는다. 눌러 보기 전이었으니 그렇게 보이는 것이 자연스럽다."] },
    { id: "login", name: "비밀번호는 빼도 될까?", min: 3, view: <Page title="아이디와 비밀번호, 뺄까?"><Login /></Page>,
      say: ["가 앱에서 아이디와 비밀번호를 넣느라 시간이 걸렸습니다. 이 두 가지는 지금 보는 사람이 누구인지 확인하는 단계입니다. 뺄까요, 남길까요? 손을 들어 주세요.", "(손든 수를 적고 덮개를 연다.) 비밀번호를 빼면 남의 물건을 가져갈 수도 있지 않을까요? 다시 묻겠습니다. 바뀐 사람은 까닭을 말해 주세요."], expect: [{ q: "“볼 때는 그냥 보고, 가져갈 때만 확인해요.”", a: "“둘 다 살리는 방법이네요. 활동지에 그렇게 써도 됩니다.”" }],
      tip: ["1차 수를 적은 뒤 덮개를 연다. 덮개를 열면 2차 칸으로 바뀌고 1차 막대가 옅게 남는다.", "정답은 없다.", "뺀다: 학생은 사진부터 보고 싶어 했다. 주인인지는 선생님이 물건을 줄 때 물어보면 된다.", "남긴다: 누가 봤는지 남아야 나중에 찾을 수 있다. 처음 한 번만 넣게 줄일 수 있다."] },
    { id: "write", name: "활동지 쓰기", min: 7, view: <Page title="도현에게 알려 주기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, padding: "36px 48px" }}><div className="hv-wrap">{["사진 목록", "로그인", "출석 도장", "오늘의 명언"].map((x) => <span key={x} style={{ fontSize: 44, fontWeight: 700, background: "#fff", border: "4px solid #1d2b24", borderRadius: 10, padding: "12px 24px" }}>{x}</span>)}</div>{([["3번", "남길 것과 뺄 것을 고른다"], ["까닭", "잰 시간이나 쓰는 사람의 말을 넣는다"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 52, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 112, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={38}>오늘의 명언은 뺀다.<br />우산을 찾는 사람이 넘기느라 늦어진다.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={360} cues={[{ left: 60, text: "까닭에 시간이나 쓰는 사람의 말을 넣었나?" }]} /></div></Row></Page>,
      say: ["활동지 3번입니다. 도현이 앱을 다시 만든다면 네 가지 가운데 무엇을 남기고 무엇을 뺄까요? 6분 드립니다.", "까닭에는 오늘 잰 시간이나 쓰는 사람의 말을 하나 넣으세요. ‘필요 없어서’만 쓰지 말고, 누구에게 왜 필요 없는지 씁니다."], expect: [{ q: "“출석 도장은 재미있는데요.”", a: "“누구에게 재미있을까요? 급하게 우산을 찾는 사람이라면요?”" }], tip: ["사진 목록은 남겨야 한다. 로그인은 남겨도 빼도 된다. 까닭이 맞는지만 본다.", "끝나고 한 명이 읽는다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>“잘 돌아가네” 다음에 나는<br />(<Blank w={620} />)를 확인한다.</>} extra={<Memo id="x" h={150} label="들은 답" />} next="1분짜리를 부탁했는데 3분짜리 대본이 왔다. 무엇을 고치라고 할까?" />,
      say: ["활동지 2번을 손으로 가리고, 4번에 떠올려 써 보세요. 두 명이 읽고 마치겠습니다. 활동지는 걷겠습니다."], expect: [{ q: "“고장이 없는지”", a: "“고장이 없는 것이 ‘잘 돌아간다’였죠. 그다음에는요?”" }], tip: ["예시 답: “처음 불편이 없어졌는지”, “쓰는 사람이 편한지”", "한 번 더 넘기면 다음 시간 예고가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지는 4장이 끝난 뒤 나눠 준다. 수업 전에 6장과 7장의 앱을 한 번씩 눌러 본다. 눌러 본 기록은 [처음부터]로 지우거나 화면을 새로 고친다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 가 앱과 나 앱을 두 명씩만 잰다(3분). 12장은 투표를 한 번만 한다(1분).", "남으면 우리가 쓰는 앱 가운데 여러 번 눌러야 하는 것을 하나 떠올려 몇 번 누르는지 센다. 특정 사람을 흉보는 말로 흐르지 않게 한다."] },
    { title: "앉아서 하는 방법", items: ["학생이 “다음, 0, 4, 0, 7”처럼 말하고 교사나 짝이 누른다. 말하는 시간이 들어가므로 기록 칸을 눌러 “말로 함”을 표시한다. 선 잇기는 번호로 말하고 교사가 누른다."] },
    { title: "재기의 한계", items: ["가 앱과 나 앱을 다른 사람이 눌렀고 세 번씩만 쟀다. 정확한 실험은 아니다. 학생이 이 점을 말하면 크게 칭찬하고, 여러 번, 여러 사람이 잴수록 더 믿을 만하다고 말한다."] },
    { title: "자주 나오는 오해", items: ["“기능은 적을수록 좋다.” 사진 목록은 꼭 있어야 한다. 누가 무엇을 하려는지에 따라 다르다.", "“도현이 실패했다.” 써 봤기 때문에 무엇이 필요한지 알게 됐다.", "“AI가 앱을 못 만들었다.” 앱은 잘 돌아갔다. 쓰는 사람이 무엇을 원하는지 먼저 묻지 않았다.", "“비밀번호가 있으면 주인이 확실하다.” 비밀번호로는 누가 봤는지만 알 수 있다. 물건 주인인지는 따로 물어봐야 한다."] },
    { title: "활동지 정답 2번", items: ["술술 읽힌다는 선생님이 보는 것에 맞나 / 돌아간다는 처음 불편이 없어졌나 / 기능이 많다는 뒤에 숨지 않았나 / 자료 이름은 정말 있나"] },
    { title: "활동지 예시 답(3번)", items: ["“남길 것: 사진 목록. 학생이 가장 먼저 보고 싶어 했다.”", "“뺄 것: 출석 도장. 닫느라 시간이 걸리고 우산 찾기와 상관없다.”", "“줄일 것: 로그인. 볼 때는 빼고 가져갈 때만 확인한다.”"] },
    { title: "학생 기기가 있을 때", items: ["없어도 된다. 화면을 학생 기기에서 열 수 있으면 모둠마다 재서 기록을 늘린다(5분)."] },
    { title: "수업용으로 정한 값", items: ["앱의 아이디 0407, 비밀번호 3691, 명언 “천 리 길도 한 걸음부터”, 두 사람이 원한 것, 쉬는 시간 10분은 이 차시에서 정했다. 앱은 사진 목록에 우산이 나올 때까지를 잰다."] },
  ],
};
export default lesson;
