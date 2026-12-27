import { Blank, Bubble, Btn, Col, Cover, Exit, Flap, Hint, Match, Memo, Page, Paper, Pic, Row, Spot, Steps, T, Timer, Vote, useFlap } from "../kit";
import { useBoard, useStep } from "../store";
import type { Lesson } from "../types";
import { Measure, RecordTable, Still } from "../widgets/attendance";

const FEAT = ["로그인", "출석 통계", "알림", "관리자 화면"];
function Feats() {
  const step = useStep();
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 26, flex: 1, maxHeight: 560 }}>{FEAT.map((f, i) => { const on = step > i; return <div key={f} style={{ borderRadius: 14, border: on ? "6px solid #1d2b24" : "5px dashed #9db3a7", background: on ? "#ffe27a" : "transparent", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
    <svg width={110} height={62} viewBox="0 0 110 62" aria-hidden><rect x={4} y={4} width={102} height={54} rx={27} fill={on ? "#1b7355" : "#dce8e0"} stroke="#1d2b24" strokeWidth={5} /><circle cx={on ? 79 : 31} cy={31} r={18} fill="#fff" stroke="#1d2b24" strokeWidth={4} /></svg>
    <b style={{ fontSize: 50, minHeight: 72 }}>{on ? f : ""}</b></div>; })}</div>;
}
const ROUTE = ["앱 열기", "아이디", "비밀번호", "알림 닫기", "통계 넘기기", "출석 단추"];
function Wanted() {
  const [btn, setBtn] = useBoard("btn", false);
  const [list, setList] = useBoard("list", false);
  const [a] = useFlap("w1"); const [b] = useFlap("w2");
  const cell = (on: boolean) => ({ flex: 1, minHeight: 176, borderRadius: 8, border: on ? "7px solid #1d2b24" : "3px solid #9db3a7", background: on ? "#ffe27a" : "#fff", display: "grid", placeItems: "center", textAlign: "center", fontSize: 34, fontWeight: 700, lineHeight: 1.25, padding: 8 }) as const;
  return <>
    <Row gap={30}><Flap id="w1" label="부원은 무엇을 원했을까?" size={52} minH={270} style={{ flex: 1 }}><div><p style={{ fontSize: 38, fontWeight: 700 }}>부원</p>“단추 하나로 출석하고 싶어.”</div></Flap><Flap id="w2" label="부장은 무엇을 원했을까?" size={52} minH={270} style={{ flex: 1 }}><div><p style={{ fontSize: 38, fontWeight: 700 }}>부장</p>“누가 왔는지 명단을 보고 싶어.”</div></Flap></Row>
    <Row align="center" gap={26}><T size={48} b style={{ flex: 1 }}>태오의 앱에는 이것이 있었나?</T><Btn big on={btn} disabled={!a} onClick={() => setBtn(!btn)}>출석 단추</Btn><Btn big on={list} disabled={!b} onClick={() => setList(!list)}>명단</Btn></Row>
    <Row gap={12}>{ROUTE.map((r, i) => <div key={r} style={cell(btn && i === 5)}><span><span style={{ display: "block", fontSize: 30 }}>{i + 1}</span>{i === 5 && !btn ? "?" : r}</span></div>)}<div style={{ width: 24 }} /><div style={{ ...cell(list), flex: 1.4 }}>{list ? <span>관리자 화면<br />명단</span> : "?"}</div></Row>
    <T size={44} b style={{ minHeight: 66 }}>{btn && list ? "둘 다 있었다. 그런데 왜 불편했을까?" : btn ? "있었다. 여섯 번째 단계에." : list ? "있었다. 관리자 화면 안에." : ""}</T>
  </>;
}
function Named() {
  const [v] = useBoard<number[]>("vote:look", [0, 0], true);
  const [m] = useBoard("memo:look", "", true);
  return <>
    <T size={62} b>다 된 것처럼 보일 때, 한 가지를 더 묻는다.</T>
    <Row align="center" gap={40}><div style={{ fontSize: 58, fontWeight: 700, background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, padding: "44px 56px" }}>“돌아간다.”</div><Flap id="ask" label="그럼?" size={56} minH={180} style={{ flex: 1 }}>그럼 처음 불편은 없어졌나?</Flap></Row>
    <Paper tone="mint" title="4장에서 고른 까닭. 겉모습이었나, 확인한 것이었나?" style={{ minHeight: 260 }}>{v[0] + v[1] > 0 && <p style={{ fontSize: 42 }}>가 {v[0]}명, 나 {v[1]}명</p>}<p style={{ fontSize: 42, whiteSpace: "pre-wrap", maxHeight: 190, overflow: "hidden" }}>{m || "그때 왜 그것을 골랐는지 다시 말해 본다."}</p></Paper>
  </>;
}
function Login() {
  const [open] = useFlap("case");
  const [one] = useBoard<number[]>("vote:login1", [0, 0], true);
  const [w] = useBoard("memo:worry", "", true);
  const [again, setAgain] = useBoard("again", false);
  const o = ["뺀다", "남긴다"];
  return <>
    <Flap id="case" label="이런 일이 생긴다면?" size={48} minH={140}>“안 온 친구 것도 대신 눌렀다.”</Flap>
    {w && <p style={{ fontSize: 32, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}><b>7장에서 나온 불안한 점</b> {w}</p>}
    {!open ? <Vote key="1" id="login1" options={o} size={56} /> : <><Row gap={16} align="center"><T size={48} b style={{ flex: 1 }}>빼지도 남기지도 않는 셋째 방법은?</T><Btn on={!again} onClick={() => setAgain(false)}>짝과 찾기</Btn><Btn on={again} onClick={() => setAgain(true)}>두 번째 손들기</Btn></Row>{again ? <Vote key="2" id="login2" options={o} past={[{ label: "1차", v: one }]} size={56} /> : <Row gap={36} style={{ flex: 1 }}><Memo id="third" label="셋째 방법" h={380} size={48} style={{ flex: 1 }} /><div style={{ flex: "none", width: 580, alignSelf: "center" }}><Timer id="third" sec={60} size={180} /></div></Row>}</>}
  </>;
}

const lesson: Lesson = {
  n: 3,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={3} unit="멈추기" title="잘 돌아가는데 왜 불편할까" ask="잘 돌아가면 다 된 걸까?" img="app-queue" alt="휴대폰을 들고 동아리방 문 앞에 줄 선 부원들과 노트북을 안고 당황한 태오" />,
      say: ["오늘은 앱 두 개를 칠판에서 직접 눌러 봅니다. 네 명이 나와야 하니 마음의 준비를 해 주세요."], expect: [{ q: "“진짜 앱이에요?”", a: "“칠판에서만 돌아가는 연습용입니다.”" }] },
    { id: "recall", name: "지난주 되살리기", min: 4, view: <Page title="짐작으로 채운 말은?" sample>
      <Row gap={40} align="center"><Col gap={26}><Bubble who="부탁" size={46}>우리 학교 체육대회 안내문 써 줘.</Bubble><T size={36}>부탁에 없던 말이 답에 들어갔다. AI의 답에서 찾아 누른다.</T></Col><Pic src="word-chain" alt="옆 사람에게 말을 이어 가는 학생들" w={360} /></Row>
      <Spot id="g" size={66} lines={[[{ id: "s", t: "우리 학교", hit: false, why: "부탁에 들어 있던 말이다. 짐작이 아니다." }, { id: "e", t: "체육대회가", hit: false, why: "부탁에 들어 있던 말이다. 짐작이 아니다." }, { id: "d", t: "10월 15일", hit: true, why: "날짜를 알려 주지 않았다. 지난주 공지 카드는 10월 8일이었다." }, { id: "p", t: "운동장에서", hit: true, why: "흔히 거기서 하니까 들어갔다. 공지 카드는 시민체육관이었다." }, " 열립니다."], ["종목은", { id: "r", t: "이어달리기", hit: true, why: "공지와 맞았지만 알고 쓴 말은 아니다." }, "와", { id: "b", t: "피구", hit: true, why: "공지와 맞았지만 알고 쓴 말은 아니다." }, "입니다."]]} /></Page>,
      say: ["부탁과 답을 견주어 보세요. 알려 주지 않았는데 들어간 말을 짝에게 20초 동안 말해 봅시다. 나와서 누를 사람 두 명."], expect: [{ q: "“피구는 맞았잖아요.”", a: "“맞았는지는 공지를 본 뒤에 알았죠. 그래서 짐작입니다.”" }],
      tip: ["말을 누르면 동그라미가 쳐지고, [해설 보기]를 켠 뒤 누르면 해설이 나온다.", "짐작이 아닌 말: 우리 학교, 체육대회(부탁에 들어 있던 말).", "짐작: 10월 15일(공지 카드는 10월 8일), 운동장(공지 카드는 시민체육관), 이어달리기와 피구(공지와 맞았지만 알고 쓴 말은 아니다).", "2차시에 우리 학교 공지를 넣은 반은 화면의 답이 그때와 다르다. 화면은 수업용으로 만든 공지로 본다고 알려 준다."] },
    { id: "taeo", name: "태오의 하루", min: 2, steps: 4, view: <Page title="하루 만에 앱이 나왔다" sample><T size={54}>3월, 코딩 동아리 태오.<br />AI와 함께 출석 앱을 만들었다.</T><Feats /></Page>,
      say: ["태오는 학생회 부회장이고 코딩 동아리 부원입니다. 동아리원은 18명이에요. 동아리 출석을 더 편하게 하고 싶어서, AI에게 부탁해 출석 앱을 만들었습니다.", "([다음]을 네 번 누르며 읽는다.) 로그인, 출석 통계, 알림, 관리자 화면. 하루 만에 이만큼 만들었으니 뿌듯했겠죠."], expect: [{ q: "“대박, 진짜 돼요?”", a: "“네, 오류 없이 돌아갑니다. 그런데 오늘 질문이 남습니다.”" }], tip: ["[다음]을 누를 때마다 기능이 하나씩 켜진다. 로그인, 출석 통계, 알림, 관리자 화면."] },
    { id: "look", name: "어느 쪽이 좋아 보여?", min: 3, view: <Page title="어느 앱이 더 좋아 보이나요?"><Row gap={36} style={{ flex: 1, minHeight: 0 }}><div style={{ textAlign: "center" }}><T size={44} b>가 앱</T><Still app="a" w={400} h={680} /></div><Col gap={18}><Vote id="look" options={["가", "나"]} nums={false} size={60} /><Memo id="look" shared label="좋아 보인 까닭" h={150} size={38} /></Col><div style={{ textAlign: "center" }}><T size={44} b>나 앱</T><Still app="b" w={400} h={680} /></div></Row></Page>,
      say: ["겉만 보고 고르세요. 눌러 보기 전입니다. 가에 손든 사람, 무엇이 좋아 보였나요?"], expect: [{ q: "“가는 기능이 많잖아요.”", a: "“좋습니다. 그 까닭을 적어 두고 잰 다음에 다시 보겠습니다.”" }, { q: "“나는 너무 대충 만든 것 같아요.”", a: "이 말도 판서해 둔다." }],
      tip: ["활동지는 이 장이 끝난 뒤에 나눠 준다. 1번 표에 앱의 단계 수가 적혀 있어서 먼저 주면 답이 보인다.", "왼쪽이 가 앱, 오른쪽이 나 앱이다. 아직 눌러도 움직이지 않는다.", "까닭 칸에 자판으로 적은 말은 11장에 다시 나온다. 펜으로 적었으면 11장에서 이 장으로 돌아와 본다."] },
    { id: "how", name: "어떻게 잴까", min: 2, steps: 3, view: <Page title="출석 한 번에 몇 초?" center><Row gap={60} align="center"><Col><Steps size={60} items={["가 앱 두 명, 나 앱 두 명", "“시작” 하면 누른다", "“출석 완료”가 뜨면 멈춘다"]} /></Col><div style={{ width: 560, background: "#fff", border: "5px solid #1d2b24", borderRadius: 14, textAlign: "center", padding: "40px 0 50px" }}><T size={40} b>내 예상부터 쓴다</T><p style={{ fontSize: 210, fontWeight: 700, lineHeight: 1.15 }}>?<span style={{ fontSize: 80 }}> 초</span></p></div></Row></Page>,
      say: ["(활동지를 나눠 준다.) 활동지에 몇 초 걸릴지 예상부터 쓰세요. 나온 사람은 화면을 처음 보는 부원 역할입니다. 앉은 사람은 소리 내어 초를 셉니다."], expect: [{ q: "“빨리 누르기 시합이에요?”", a: "“평소처럼 누르세요. 시합을 하면 앱보다 손이 빠른 사람을 재게 됩니다.”" }] },
    { id: "a", name: "가 앱 재기", min: 4, view: <Page title="가 앱"><Measure app="a" /></Page>,
      say: ["한 명 나와 주세요. 준비, 시작! 하나, 둘, 셋.", "(끝나면 한 가지만 묻는다.) 어디서 멈칫했나요?"], expect: [{ q: "“비밀번호를 틀렸어요.”", a: "“실제로도 틀리죠. 그대로 기록합니다.”" }, { q: "“통계는 왜 봐야 해요?”", a: "“만든 사람은 보여 주고 싶었겠죠. 부원도 보고 싶었을까요?”" }],
      tip: ["두 명이 차례로 한다. 시간이 남으면 한 명 더 한다. [시작]은 교사가 누른다. [시작]을 누른 순간부터 “출석 완료”가 뜨는 순간까지 0.1초 단위로 잰다.", "여섯 단계: “출석” 아이콘 누르기 / 아이디 0318과 [다음] / 비밀번호 2580과 [로그인] / 알림 [닫기] / 통계 [건너뛰기] / “출석” 누르기.", "끝나면 왼쪽에 단계마다 걸린 시간이 막대로 나온다. 멈칫한 곳을 이 막대로 짚는다.", "잘못 시작했으면 [멈추고 다시 재기]. 잘못 잰 기록은 [이번 기록 지우기]. 지운 것은 바로 되살릴 수 있다. 두 칸이 차면 [나 앱 재기]가 함께 나온다. 누르면 7장을 연다. 나 앱까지 잰 뒤에는 [기록 보기]가 되어 8장을 연다.", "고장 났을 때: 휴대폰 초시계로 재고 기록 칸을 눌러 숫자를 직접 넣는다.", "앉아서 할 때: 학생이 “다음, 0, 3, 1, 8”처럼 말하고 짝이 누른다. 말하는 시간이 들어가므로 기록 칸을 눌러 [말로 함]을 켠다."] },
    { id: "b", name: "나 앱 재기", min: 3, view: <Page title="나 앱"><Measure app="b" /></Page>,
      say: ["이번에는 다른 두 명입니다. 준비, 시작!", "(끝나면 묻는다.) 편하기만 했나요? 불안한 점은 없었나요?"], expect: [{ q: "“너무 싱거워요.”", a: "“출석은 싱거워도 되는 일일까요?”" }, { q: "“내가 누른 걸 어떻게 알아요?”", a: "“아주 중요한 말입니다. 조금 뒤 12장에서 다시 묻겠습니다.”" }],
      tip: ["다른 학생 두 명이 한다. 큰 단추 “출석”을 누르면 바로 끝난다.", "불안한 점을 왼쪽 칸에 적으면 12장에 다시 나온다."] },
    { id: "record", name: "우리 반의 기록", min: 3, view: <Page title="우리가 잰 시간"><RecordTable /></Page>,
      say: ["맨 오른쪽은 가운데 값입니다. 두 번 쟀으면 두 수의 한가운데, 세 번 쟀으면 크기 순서로 가운데에 오는 수예요. 활동지 1번 표에도 옮겨 적으세요.", "부원은 18명입니다. 한 줄로 서서 한 사람씩 한다면 얼마나 걸릴까요? (덮개를 연다.)", "앱마다 두 번만 잰 값이니 다른 반에서는 다르게 나올 수 있습니다."], expect: [{ q: "“각자 폰으로 하면 줄 안 서도 되잖아요.”", a: "“맞습니다. 그러면 한 사람이 쓰는 시간으로 견주면 됩니다.”" }],
      tip: ["6장과 7장의 기록이 저절로 들어온다. 칸을 누르면 직접 고친다.", "덮개를 열면 맨 오른쪽 값에 18을 곱해 분으로 보인다. 기록이 두 개면 두 수의 한가운데이고 평균과 같다. 세 개면 크기 순서로 가운데에 오는 수이고 평균과 다를 수 있다.", "나 앱이 더 오래 걸린 기록이 나오면 그대로 두고 까닭을 묻는다."] },
    { id: "want", name: "부원들이 원한 것", min: 3, view: <Page title="부원들에게 물어봤다"><Wanted /></Page>,
      say: ["열기 전에 짐작해 봅시다. 부원은 무엇을 원했을까요? (한두 명 듣고 덮개를 하나씩 연다.)", "([출석 단추]와 [명단]을 차례로 누른다.) 태오의 앱에도 원한 것은 다 있었습니다. 그런데 왜 불편했을까요?"], expect: [{ q: "“앞에 너무 많아요.”", a: "“네. 꼭 필요한 것이 다섯 단계 뒤에 있었습니다.”" }],
      tip: ["덮개를 하나씩 연 뒤 [출석 단추] [명단]을 눌러 확인한다. 둘 다 가 앱에 있었다. 출석 단추는 여섯 번째 단계에, 명단은 관리자 화면에 있었다.", "태오를 탓하는 말이 나오면 “만들어 봤기 때문에 무엇이 필요한지 알게 됐다”고 짚는다."] },
    { id: "match", name: "겉모습 다음에 확인할 것", min: 7, view: <Page title="선으로 이어 보세요"><Match id="m" rowH={134} size={36} gap={200} left={[["문장이 매끄럽다", "내 뜻을 알아들었네"], ["기능이 돌아간다", "문제가 풀렸네"], ["내용이 많다", "중요한 건 다 있네"], ["참고 자료가 있다", "근거가 확실하네"]].map(([x, y], i) => <><b className="hv-num">{i + 1}</b><span><b>{x}</b><br />“{y}”</span></>)} right={["그 자료가 있고 내용이 같나", "꼭 필요한 것이 묻히지 않았나", "과제 기준에 맞나", "처음 불편이 없어졌나"].map((x) => <b>{x}</b>)} answer={[2, [3, 1], [1, 3], 0]} why={["과제 기준에 맞나. 지민의 개요는 매끄러웠지만 탐구 질문이 없었다.", "처음 불편이 없어졌나. 태오의 앱은 오류가 없었지만 출석은 편해지지 않았다.", "꼭 필요한 것이 묻히지 않았나. 출석 단추가 여섯 번째에 있었다. 태오의 앱은 2번과 3번에 모두 걸려서 답이 갈린다.", "그 자료가 있고 내용이 같나. 지민의 자료 5개 가운데 2개는 찾을 수 없었다."]} /></Page>,
      say: ["왼쪽은 결과를 처음 봤을 때 드는 생각입니다. 겉모습이죠. 오른쪽은 그다음에 확인할 것입니다. 활동지 2번에 짝과 1분 동안 먼저 이으세요.", "네 명이 나와 한 줄씩 잇고, 지민이나 태오에게 있었던 일로 까닭을 말합니다.", "([맞춰 보기]를 누르고 왼쪽 카드를 하나씩 눌러 해설을 읽는다.)"], expect: [{ q: "“2번이랑 3번이 바뀌어도 되지 않나요?”", a: "“태오 앱이라면 그렇게 볼 수도 있습니다. 까닭을 말해 주세요. 내용이 많은 긴 글이라면 어디에 이을까요?”" }],
      tip: ["왼쪽 카드를 누르고 오른쪽 카드를 누르면 이어진다. 같은 짝을 다시 누르면 풀린다. [맞춰 보기]를 누른 뒤 왼쪽 카드를 누르면 해설이 하나씩 나온다.", "정답: 매끄럽다는 과제 기준, 돌아간다는 처음 불편, 많다는 묻히지 않았나, 참고 자료는 그 자료가 있고 내용이 같나.", "“내용이 많다”는 답이 갈리는 카드다. 2번과 3번은 서로 바꾸어 이어도 맞은 선으로 나온다."] },
    { id: "name", name: "방금 한 일의 이름", min: 2, view: <Page title="겉모습과 확인할 것" center><Named /></Page>,
      say: ["겉모습이 좋은 것은 나쁜 일이 아닙니다. 다만 거기서 멈추기 쉽습니다. ([그럼?]을 연다.) 아까 4장에서 앱을 고른 까닭을 다시 보세요. 겉모습이었나요, 확인한 것이었나요?"], expect: [{ q: "“그땐 안 눌러 봤으니까요.”", a: "“네, 그래서 직접 해 보는 것이 확인입니다.”" }] },
    { id: "login", name: "로그인은 빼도 될까?", min: 6, view: <Page title="로그인, 뺄까?"><Login /></Page>,
      say: ["가 앱의 여섯 단계 가운데 두 단계가 로그인이었습니다. 아이디와 비밀번호죠. 로그인은 ‘지금 누르는 사람이 누구인지’ 확인하는 단계입니다. 빼자는 사람과 남기자는 사람, 손을 들어 주세요. (손든 수를 적는다.)", "(덮개를 연다.) 로그인이 없으면 이런 일이 생길 수 있습니다. 빼면 남이 대신 눌러 줄 수 있고, 남기면 줄이 길어집니다. 둘 다 싫다면요? 짝과 1분 동안 셋째 방법을 하나 찾아보세요. ([시작]을 누른다.)", "(1분 뒤 [두 번째 손들기]를 누른다.) 다시 묻겠습니다. 뺀다, 남긴다. 양쪽에서 한 명씩 까닭을 말해 주세요.", "([짝과 찾기]를 다시 누른다.) 찾은 셋째 방법을 두 개만 들어 봅시다. (받아 적는다.)"], expect: [{ q: "“처음 한 번만 하면 되죠.”", a: "“그게 바로 셋째 방법이에요. 활동지의 ‘줄이거나 옮길 것’에 쓰세요.”" }],
      tip: ["어떤 셋째 방법이 나와도 두 가지를 묻는다. “그러면 남이 대신 눌러 줄 수 있나요? 줄은 짧아지나요?” 나아지는 쪽과 나빠지는 쪽을 한마디씩 말하게 한다.", "먼저 1차 손든 수를 적고 덮개를 연다. 덮개를 열면 2차 칸으로 바뀌고 1차 막대가 옅게 남는다. 덮개를 닫으면 1차로 돌아간다.", "시간: 첫 번째 손들기 1분, 덮개 열고 짝과 찾기 1분 30초, 두 번째 손들기와 까닭 2분, 셋째 방법 받아 적기 1분 30초.", "정답은 없다. 셋째 방법의 예: 처음 한 번만 로그인한다 / 부장이 명단에서 보고 확인한다 / 그날 동아리방에 적어 둔 번호를 넣는다.", "뺀다: 부원이 원한 것은 단추 하나였다. 이름은 부장이 명단에서 보고 확인하면 된다.", "남긴다: 누가 눌렀는지 알아야 출석이다. 처음 한 번만 로그인하게 줄일 수 있다."] },
    { id: "write", name: "활동지 쓰기", min: 7, view: <Page title="태오에게 알려 주기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, padding: "36px 48px" }}><div className="hv-wrap">{["출석 단추", "명단", "로그인", "통계", "알림"].map((x) => <span key={x} style={{ fontSize: 46, fontWeight: 700, background: "#fff", border: "4px solid #1d2b24", borderRadius: 10, padding: "12px 26px" }}>{x}</span>)}</div>{([["3번", "남길 것, 뺄 것, 줄이거나 옮길 것"], ["까닭", "잰 시간이나 부원의 말을 넣는다"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 54, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 112, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={38}>통계는 뺀다.<br />출석할 때마다 넘겨야 해서 늦어진다.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={360} cues={[{ left: 60, text: "까닭에 시간이나 부원의 말을 넣었나?" }]} /></div></Row></Page>,
      say: ["활동지 3번입니다. 태오가 앱을 다시 만든다면 다섯 가지 가운데 무엇을 남기고 무엇을 뺄지 고르세요. ‘줄이거나 옮길 것’도 하나 꼭 씁니다. 방금 찾은 셋째 방법을 써도 좋습니다. 6분 드립니다.", "까닭에는 오늘 잰 시간이나 부원의 말을 하나 넣으세요. ‘필요 없어서’는 까닭이 덜 된 말입니다. 누구에게 왜 필요 없는지를 씁니다."], expect: [{ q: "“통계는 부장이 볼 텐데요.”", a: "“그럼 부장 화면에만 두자고 쓰면 됩니다. 누구에게 필요한지가 까닭이 됩니다.”" }], tip: ["타이머 6분. 끝나고 한 명이 읽는다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>“잘 돌아가네” 다음에 나는<br />(<Blank w={620} />)를 확인한다.</>} extra={<Memo id="x" h={150} label="들은 답" />} next="태오의 3분 말하기 원고가 7분짜리로 왔다. 무엇을 고치라고 할까?" />,
      say: ["활동지 2번을 손으로 가리고 써 보세요. 두 명이 읽고 마치겠습니다. 활동지는 걷겠습니다."], expect: [{ q: "“오류가 없는지”", a: "“오류가 없는 것이 ‘잘 돌아간다’였죠. 그다음에는요?”" }], tip: ["예시 답: “처음 불편이 없어졌는지”, “쓸 사람이 편한지”", "한 번 더 넘기면 다음 시간 예고가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 교사는 수업 전에 6장과 7장의 앱을 한 번씩 눌러 본다. 눌러 본 기록은 [처음부터]로 지우거나 화면을 새로 고친다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 12장에서 두 번째 손들기를 빼고 셋째 방법만 듣는다.", "남으면 앱마다 한 명씩 더 잰다. 그래도 남으면 우리 학교에서 쓰는 앱이나 신청 절차 가운데 단계가 많은 것을 하나 떠올려 단계를 센다. 특정 선생님이나 부서를 탓하는 말로 흐르지 않게 한다."] },
    { title: "앉아서 하는 방법", items: ["학생이 “다음, 0, 3, 1, 8”처럼 말하고 짝이 누른다. 이 기록은 말하는 시간이 들어가므로 기록 칸을 눌러 “말로 함”을 표시한다. 선 잇기는 번호로 말하고 교사가 누른다."] },
    { title: "재기의 한계", items: ["가 앱과 나 앱을 다른 사람이 눌렀고 두 번씩만 쟀다. 정확한 실험은 아니다. 학생이 이 점을 말하면 크게 칭찬하고 “적어요. 여러 번, 여러 사람이 재야 더 믿을 만해요”라고 답한다."] },
    { title: "자주 나오는 오해", items: ["“기능은 적을수록 좋다.” 명단은 남겨야 한다. 누가 무엇을 하려는지에 따라 다르다.", "“태오가 실패했다.” 써 봤기 때문에 부원이 원하는 것을 알게 됐다.", "“AI가 앱을 못 만들었다.” 앱은 잘 돌아갔다. 부원이 무엇을 원하는지 먼저 묻지 않았다."] },
    { title: "활동지 정답 2번", items: ["매끄럽다는 과제 기준 / 돌아간다는 처음 불편 / 많다는 묻히지 않았나 / 참고 자료는 그 자료가 있고 내용이 같나"] },
    { title: "활동지 예시 답(3번)", items: ["“남길 것: 출석 단추와 명단. 부원과 부장이 원한 것이다.”", "“뺄 것: 통계 화면. 출석할 때마다 넘겨야 해서 한 단계가 늘어난다.”", "“줄일 것: 로그인. 처음 한 번만 하게 한다. 대신 눌러 주는 일을 막아야 한다.”"] },
    { title: "학생 기기가 있을 때", items: ["없어도 된다. 화면 파일을 학생 기기에서 열 수 있으면 모둠마다 재서 기록을 늘린다(5분)."] },
  ],
};
export default lesson;
