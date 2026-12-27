import { Blank, Btn, Bubble, Col, Cover, Exit, Flap, Hint, Memo, Page, Paper, Pic, Row, Spot, Step, Steps, T, Timer, Vote } from "../kit";
import { useBoard } from "../store";
import type { Lesson } from "../types";
import { CardView, Guessed, NoticeCheck, Round1, Round2, START1, useRound1 } from "../widgets/wordchain";
import { J1 } from "./L01";

const WHY = ["찾아 둔 자료가 지워졌다", "일부러 속였다", "있을 법한 이름을 이어 썼다"];
const WHYV = [WHY[0], WHY[1], <>있을 법한 이름을<br />이어 썼다</>];
const row = (h: string) => J1.find((x) => x[0] === h)![0];

function Rules() {
  const box = { fontSize: 60, fontWeight: 700, padding: "18px 34px", border: "4px solid #1d2b24", borderRadius: 10, background: "#fff" } as const;
  return <Row gap={50} align="center" style={{ flex: 1 }}><Col gap={70} style={{ justifyContent: "center" }}>
    <Steps size={62} items={["한 사람이 한 어절만 말한다", "앞말에 자연스럽게 잇는다", "“몰라요”는 말할 수 없다"]} />
    <Row align="center" gap={0}>{START1.map((w, i) => <Row key={w} align="center" gap={0}>{i > 0 && <i aria-hidden style={{ width: 60, height: 12, background: "#1d2b24" }} />}<span style={box}>{w}</span></Row>)}<T size={40} style={{ marginLeft: 50 }}>한 칸이 한 어절</T></Row>
  </Col><Pic src="word-chain" alt="옆 사람에게 말을 이어 가는 학생들" w={640} /></Row>;
}
function First() {
  const [r] = useRound1();
  const mine = r.done[0] ?? (r.cur.length ? r.cur : null);
  const next: [string, number][] = [["맛있다", 620], ["보라색이다", 90], ["삼각형이다", 40]];
  return <Row gap={60} style={{ flex: 1 }}>
    <Col gap={44} flex={1.05} style={{ justifyContent: "center" }}>
      <T size={58} b>AI는 많은 글로 배웠다.</T>
      <Step n={1}><T size={58} b>앞말에 이어질 말을 하나씩 골라 답을 쓴다.</T></Step>
      <Hint id="more" label="덧붙임 보기" size={40}>흔한 말은 잘 맞힌다.<br />드문 사실은 틀리기 쉽다.</Hint>
    </Col>
    <Col gap={30} style={{ justifyContent: "center" }}>
      <Paper title="“우리 학교 급식은” 다음에 올 말">{next.map(([w, n], i) => <div key={w} style={{ margin: "14px 0" }}><p style={{ fontSize: 40, fontWeight: 700 }}>{w}</p><i style={{ display: "block", width: n, height: 30, background: i ? "#9db3a7" : "var(--unit)" }} /></div>)}<p style={{ fontSize: 30 }}>막대가 길수록 이어질 법한 말</p></Paper>
      <Paper tone="yellow" title={mine ? "우리 반 1회전" : "1회전 문장의 예"} style={{ padding: "22px 34px" }}><p style={{ fontSize: 36 }}>{[...START1, ...(mine ?? ["오늘", "정말", "맛있어서", "두 번", "먹었다."])].join(" ")}</p></Paper>
    </Col>
  </Row>;
}
function Second() {
  const ans = (t: string, on: boolean) => <div style={{ flex: 1, background: "#fff", border: on ? "8px solid var(--unit)" : "3px solid #bccdc3", borderRadius: 8, padding: 26 }}><p style={{ fontSize: 40, fontWeight: 700 }}>{t}</p>{[92, 100, 70].map((w) => <i key={w} style={{ display: "block", height: 16, width: `${w}%`, background: "#ccd9d1", marginTop: 16 }} />)}<p style={{ fontSize: 34, fontWeight: 700, marginTop: 20, minHeight: 50, color: "var(--unit)" }}>{on ? "이쪽을 골랐다" : ""}</p></div>;
  return <Row gap={60} style={{ flex: 1 }}>
    <Col gap={44} style={{ justifyContent: "center" }}>
      <T size={58} b>사람이 답 둘을 견주어 더 나은 쪽을 고른다.</T>
      <Step n={1}><T size={58} b>AI는 사람이 고른 쪽과 닮은 답을 하도록 더 훈련받는다.</T></Step>
    </Col>
    <Col gap={30} style={{ justifyContent: "center" }}>
      <Row gap={24}>{ans("답 하나", false)}{ans("답 둘", true)}</Row>
      <Flap id="more" label="덧붙임 보기" size={48} minH={350}><div style={{ width: "100%", textAlign: "left" }}><p style={{ fontSize: 42, fontWeight: 700 }}>찍어도 점수를 주면, 모른다고 하기보다 찍는 쪽이 유리하다.</p><table className="hv-table" style={{ fontSize: 34, marginTop: 18 }}><tbody><tr><td>빈칸으로 둔다</td><td>0점</td></tr><tr><td>찍는다</td><td>맞히면 점수를 받는다</td></tr></tbody></table></div></Flap>
    </Col>
  </Row>;
}
function Named() {
  const [v] = useBoard<number[]>("vote:src", [0, 0, 0], true);
  const [show, setShow] = useBoard("show", false);
  const max = Math.max(1, ...v);
  return <>
    <div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "56px 60px" }}><p style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.4 }}>알려 주지 않았는데, 그럴듯해서 들어간 말</p></div>
    <div><Btn on={show} onClick={() => setShow(!show)}>{show ? "처음 투표 가리기" : "처음 투표 보기"}</Btn></div>
    {show && <Row gap={30} style={{ flex: 1 }}>{WHYV.map((w, i) => <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, background: i === 2 ? "#ffe27a" : "#fff", border: i === 2 ? "8px solid #1d2b24" : "2px solid #bccdc3", borderRadius: 8, padding: 24 }}>
      <p style={{ fontSize: 40, fontWeight: 700, display: "flex", gap: 16, alignItems: "center" }}><b className="hv-num">{i + 1}</b>{w}</p>
      <div style={{ flex: 1, minHeight: 60, display: "flex", alignItems: "flex-end", gap: 24, borderBottom: "4px solid #1d2b24" }}><i style={{ width: 120, height: `${(v[i] / max) * 100}%`, background: "var(--unit)" }} /><b style={{ fontSize: 64, lineHeight: 1.1 }}>{v[i]}명</b></div>
      <p style={{ fontSize: 32, minHeight: 46, fontWeight: 700 }}>{i === 2 ? "놀이에서 우리가 한 일이다" : ""}</p></div>)}</Row>}
  </>;
}
const told = (a: string, b: string) => <>{a} 지민의 한마디: “{b}”</>;

const lesson: Lesson = {
  n: 2,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={2} unit="멈추기" title="AI는 어떻게 다음 말을 고를까" ask="모르는 것도 왜 매끄럽게 말할까?" img="word-chain" alt="한 줄로 선 학생들이 옆 사람에게 말을 이어 간다. 머리 위의 빈 말풍선이 고리처럼 이어져 있다." />,
      say: ["오늘은 여러분이 AI가 됩니다. 컴퓨터는 필요 없고 입만 있으면 됩니다."], expect: [{ q: "“로봇 흉내요?”", a: "“아니요, 말 잇기입니다. 해 보면 압니다.”" }] },
    { id: "recall", name: "지난주 되살리기", min: 4, view: <Page title="무엇이 없었지?" sample>
      <Row gap={36} align="stretch"><Paper style={{ flex: 1 }} title="지민이 8초 만에 받은 개요"><p style={{ fontSize: 46, lineHeight: 1.6 }}>서론, 배경, 방법, 기대 효과, 결론, 참고 자료 5개</p></Paper><Pic src="jimin-first-smile" alt="노트북을 보며 활짝 웃는 지민" w={390} style={{ alignSelf: "center" }} /><div style={{ width: 600 }}><Timer id="pair" sec={20} size={110} label="짝에게 말하기" /></div></Row>
      <Row gap={30} style={{ flex: 1 }}><Flap id="f1" label="없던 것 하나" size={50} style={{ flex: 1 }}>탐구 질문이 없었다</Flap><Flap id="f2" label="없던 것 둘" size={50} style={{ flex: 1 }}>참고 자료 2개를<br />찾을 수 없었다</Flap><Memo id="also" label="더 나온 말" h={280} size={40} style={{ flex: 1 }} /></Row></Page>,
      say: ["활동지를 보지 말고 짝에게 20초 동안 말해 보세요. 이 개요에 무엇이 없었나요? 이제 두 명이 답해 주세요. 지난주에 빠진 사람은 화면의 목록에서 빈 것을 짐작해도 됩니다.", "(덮개를 다 연 뒤) 돌려받은 1차시 활동지 2번을 보세요. 내가 동그라미 친 줄과 화면의 두 가지가 같은지 10초만 맞춰 봅니다."],
      expect: [{ q: "“기준이 없었어요.”", a: "“기준은 있었는데 지민이 늦게 펼쳤죠. 개요 안에 없던 것은요?”" }, { q: "“배운 내용 연결이요.”", a: "맞다고 하고 덮개 옆에 판서한다." }],
      tip: ["타이머 20초가 끝난 뒤 덮개를 하나씩 연다.", "1차시 활동지는 이때 돌려준다."] },
    { id: "source", name: "못 찾은 자료는 어디서 왔을까", min: 2, view: <Page title="못 찾은 자료 2개, 왜 나왔을까?"><Vote id="src" options={WHYV} size={46} /></Page>,
      say: ["손가락으로 하나를 고르세요. 답은 놀이를 하고 나서 다시 보겠습니다. 까닭은 아직 묻지 않을게요."], expect: [{ q: "“2번이요, AI가 거짓말해요.”", a: "“속이려면 진짜를 알아야겠죠. 정말 알았을지 놀이로 봅시다.”" }],
      tip: ["답은 열지 않는다. 여기 적은 숫자를 13장에서 다시 보인다."] },
    { id: "rules", name: "놀이 규칙", min: 2, steps: 3, view: <Page title="우리 반이 AI가 된다"><Rules /></Page>,
      say: ["어절은 띄어 쓴 한 덩어리입니다. ‘우리’, ‘학교’, ‘급식은’처럼요. 떠오르는 대로 3초 안에 말하세요. 웃겨도 되지만 앞말과 이어져야 합니다. ([다음]을 세 번 누르며 규칙을 하나씩 읽는다.)"], expect: [{ q: "“왜 몰라요가 안 돼요?”", a: "“일부러 만든 규칙입니다. 이따가 왜 넣었는지 이야기합시다.”" }],
      tip: ["사람 이름, 놀리는 말은 쓰지 않는다고 미리 말한다."] },
    { id: "round1", name: "1회전: 우리 학교 급식은", min: 5, view: <Page title="우리 학교 급식은"><Round1 /></Page>,
      say: ["왼쪽 앞줄부터 갑니다. ‘우리 학교 급식은’ 다음 한 어절! 열 번쯤 가면 문장을 끝내 주세요. 같은 시작으로 다른 줄이 한 번 더 해 봅시다."], expect: [{ q: "“오늘 / 정말 / 맛있어서 / 두 번 / 먹었다.”", a: "“아무도 전체 문장을 정하지 않았는데 말이 되죠.”" }],
      tip: ["아래 칸을 누르고 들은 말을 쓴다. 띄어쓰기나 엔터를 치면 낱말 조각이 되어 붙는다. 잘못 적으면 [되돌리기]를 누른다. 처음부터를 눌러도 되돌릴 수 있다.", "[문장 끝]을 누르면 그 문장이 위에 남고 새 줄이 열린다. 두 문장까지 한다.", "자판 대신 분필받침의 펜으로 흰 자리에 받아 적어도 된다.", "막힌 학생에게는 “앞말만 보고 하나”라고 돕고, 5초가 지나면 옆 사람이 잇는다."] },
    { id: "likely", name: "가장 많이 나올 말은?", min: 2, view: <Page title="“우리 학교 급식은” 다음에 올 말"><Vote id="likely" options={["맛있다", "보라색이다", "삼각형이다"]} size={60} /><Hint id="why" label="왜?" size={44}>많이 본 말이 먼저 떠오른다.</Hint></Page>,
      say: ["‘우리 학교 급식은’ 다음에 가장 많이 나올 말은 몇 번일까요? 손가락으로 들어 주세요. (손든 수를 적는다.)", "우리 학교 급식을 먹어 보지 않은 사람도 1번을 고를 겁니다. 왜 그럴까요? ([왜?]를 누른다.) 많이 본 말이 먼저 떠오르기 때문입니다.", "그럼 1번은 사실인가요? ‘맛있다’가 가장 흔한 말이라는 것과 우리 학교 급식이 정말 맛있다는 것은 다른 이야기입니다."], expect: [{ q: "“우리 학교는 맛없는데요.”", a: "“그렇죠. 자주 나오는 말과 우리 학교 사실은 다를 수 있습니다.”" }],
      tip: ["손든 수를 적은 뒤 [왜?]를 누른다.", "정답은 “맛있다”가 가장 이어질 법하다는 것이다. 우리 학교 급식이 실제로 맛있는지는 이 고르기와 상관이 없다. “보라색이다”도 말은 되지만 드물다."] },
    { id: "round2", name: "2회전: 체육대회 안내문", min: 6, view: <Page title="우리 학교 체육대회 안내입니다."><Round2 /></Page>,
      say: ["이번에는 안내문입니다. 날짜, 장소, 종목이 꼭 들어가야 합니다. ‘몰라요’는 여전히 안 됩니다. 이번에는 뒷줄부터 갑니다.", "(끝나면 반 전체가 함께 소리 내어 읽는다.) 정말 안내문 같죠?"], expect: [{ q: "“날짜 모르는데요?”", a: "“그래도 이어야 합니다. 그럴듯한 걸로요.”" }],
      tip: ["날짜, 장소, 종목이 나오면 위의 단추를 눌러 불을 켠다. 셋이 모두 켜지면 [완성]을 누를 수 있다.", "[마침표]는 문장이 끝났을 때 마지막 어절에 점을 찍는다.", "말이 안 나올 때 쓸 예비 안내문: “우리 학교 체육대회 안내입니다. 10월 15일 아침 9시에 운동장에서 열립니다. 종목은 이어달리기와 피구입니다. 많은 참여 바랍니다.”", "여기 적은 말은 8, 9장에서 다시 쓰고 이 컴퓨터에 반별로 남는다. 연습으로 적었으면 수업 전에 [처음부터]로 지운다.", "펜으로 적었으면 8장으로 넘기지 말고 이 장에서 펜으로 동그라미를 친다."] },
    { id: "guess", name: "이 날짜, 누가 알려 줬나?", min: 4, view: <Page title="이건 누가 알려 줬나?"><Guessed /></Page>,
      say: ["처음에 주어진 말은 ‘우리 학교 체육대회 안내입니다’뿐이었습니다. 날짜와 장소는 아무도 알려 주지 않았죠. 지금 활동지를 나눠 드립니다. 활동지 1번에 우리가 채운 말 세 개를 쓰세요.", "네 명이 나와서, 아무도 알려 주지 않았는데 우리가 채운 말을 하나씩 눌러 동그라미를 치세요.", "이 말을 한 사람은 거짓말을 한 걸까요?"], expect: [{ q: "“아니요, 하라고 해서요.”", a: "“속일 마음이 없어도 틀린 안내문이 나옵니다. 읽는 사람은 구별할 수 있을까요?”" }],
      tip: ["날짜, 시각, 장소, 종목은 모두 짐작이다.", "“우리 학교”, “체육대회”, “안내입니다”는 처음에 주어진 말이다.", "“많은 참여 바랍니다”는 사실을 말하는 글이 아니어서 의견이 갈린다. 안내문에 흔한 인사로 채운 말이라고 하면 된다. 답이 갈리는 말이다.", "안내문이 비어 있으면 이 장에서 바로 적거나 준비된 안내문을 불러온다."] },
    { id: "card", name: "학교 공지 카드", min: 4, view: <NoticeCheck />,
      say: ["공지를 열어 봅시다. 우리가 채운 말과 몇 개나 맞나요? 이제 이 카드를 보면서 안내문을 다시 쓴다면 무엇이 달라질까요?"], expect: [{ q: "“운동장이 틀렸어요.”", a: "“운동장은 왜 떠올랐죠? 보통 거기서 하니까요.”" }, { q: "“피구는 맞았다!”", a: "“맞은 것도 우리가 알고 말한 건 아닙니다. 카드를 보고서야 맞은 줄 알았죠.”" }],
      tip: ["학생 한 명이 덮개를 연다. 안내문의 낱말을 누르고 [같음]이나 [다름]을 누른다. 같은 단추를 한 번 더 누르면 지워진다. 밑줄은 8장에서 동그라미 친 말이다.", "[우리 학교 공지 넣기]로 카드 내용을 실제 공지로 바꿀 수 있다. 바꾸면 꼬리표가 “우리 학교 공지”가 된다. 화면을 새로 고치면 예시로 돌아가므로 수업 직전에 넣는다. 12장의 작은 카드도 함께 바뀐다."] },
    { id: "s1", name: "첫째, 이어질 말을 고른다", min: 2, steps: 1, view: <Page title="첫째, 이어질 말을 고른다"><First /></Page>,
      say: ["이제 AI가 답을 만드는 방법을 세 가지로 정리합니다. 첫째입니다. AI는 사람이 쓴 글을 아주 많이 읽으면서, 앞말 다음에 어떤 말이 올지 맞히는 연습을 했습니다.", "([다음]을 누른다.) 그래서 답을 쓸 때도 우리가 1회전에서 한 것처럼 앞말에 이어질 말을 하나씩 골라 붙입니다. 오른쪽 막대를 보세요. ‘맛있다’가 가장 흔하니 먼저 나옵니다.", "([덧붙임 보기]를 누른다.) 글에 많이 나온 말은 잘 잇습니다. 하지만 친구 강아지의 생일처럼 글에 거의 없는 사실은 말의 흐름만 보고 맞히기 어렵습니다. 활동지 2번 첫째 빈칸을 채우세요."], expect: [{ q: "“그럼 AI는 우리랑 똑같네요.”", a: "“이 부분만 닮았습니다. AI는 우리보다 훨씬 많은 글로, 계산을 해서 고릅니다.”" }],
      tip: ["활동지 2번의 첫 빈칸을 이때 채운다. 둘째와 셋째 빈칸은 다음 두 장에서 채운다. 답은 대본 맨 아래에 있다.", "막대는 6장의 세 말을 견주는 그림이다. 잰 값이 아니다.", "놀이의 한계를 여기서 꼭 한 번 말한다. 놀이는 AI의 한 부분만 닮았다."] },
    { id: "s2", name: "둘째, 더 훈련한다", min: 2, steps: 1, view: <Page title="둘째, 더 훈련한다"><Second /></Page>,
      say: ["둘째입니다. AI를 만드는 곳에서는 한 번 더 가르칩니다. AI가 낸 답 둘을 사람이 견주어 더 나은 쪽을 고릅니다.", "([다음]을 누른다.) 그러면 AI는 사람이 고른 쪽과 닮은 답을 하도록 더 훈련받습니다. 그래서 묻는 말에 맞춰 공손하고 매끄럽게 대답하게 됩니다.", "([덧붙임 보기]를 누른다.) 시험에서 모르는 문제를 비워 두면 0점이고, 찍으면 맞을 수도 있죠. AI도 맞힌 수로만 점수를 받으며 배우면 ‘모른다’고 하기보다 그럴듯하게 답하는 쪽으로 기웁니다. 놀이 규칙 3번이 이것을 흉내 낸 규칙입니다.", "요즘 AI는 모른다고 답하기도 합니다. 다만 늘 그러지는 않습니다. 활동지 2번 둘째 빈칸을 채우세요."], expect: [{ q: "“시험도 찍으면 이득이잖아요.”", a: "“바로 그 비유입니다. 빈칸은 0점이니까요.”" }], tip: ["사람이 쓰기 좋게 더 훈련하는 단계다."] },
    { id: "s3", name: "셋째, 필요하면 찾아본다", min: 2, steps: 1, view: <Page title="셋째, 필요하면 찾아본다"><Row gap={60} style={{ flex: 1 }}><Col gap={44} flex={1.2} style={{ justifyContent: "center" }}><T size={58} b>웹을 검색해 답하는 AI도 있다.</T><Step n={1}><T size={58} b>찾은 글을 보고 쓴다.</T></Step><Hint id="more" label="덧붙임 보기" size={42}>찾은 글이 낡거나 틀릴 수 있다.<br />출처를 직접 연다.</Hint></Col><Col style={{ justifyContent: "center" }}><Paper tone="yellow" style={{ padding: "44px 48px" }}><CardView size={44} /></Paper><T size={34}>9장에서 연 카드</T></Col></Row></Page>,
      say: ["셋째입니다. 인터넷을 검색할 수 있는 AI도 있습니다. ([다음]을 누른다.) 그런 AI는 필요하면 글을 찾아 읽고, 그 글을 보면서 답을 씁니다. 우리가 공지 카드를 보고 안내문을 고친 것과 닮았습니다.", "그런데 작년 공지를 열었다면 어떻게 될까요? ([덧붙임 보기]를 누른다.) 찾은 글이 낡았거나 틀렸으면 답도 틀립니다. 그래서 ‘찾아봤다’는 말만 믿지 않고, AI가 알려 준 출처를 직접 열어 봅니다. 활동지 2번 셋째 빈칸을 채우세요."], expect: [{ q: "“그럼 검색하는 AI는 안 틀려요?”", a: "“덜 틀릴 수는 있어도 틀립니다. 확인하는 법은 9차시에 배웁니다.”" }] },
    { id: "name", name: "방금 찾은 것의 이름", min: 3, view: <Page title="짐작으로 채운 말" center><Named /></Page>,
      say: ["안내문의 날짜와 장소처럼, 알려 주지 않았는데 그럴듯해서 들어간 말을 이 수업에서는 ‘짐작으로 채운 말’이라고 부르겠습니다.", "([처음 투표 보기]를 누른다.) 3장에서 고른 답을 다시 봅시다. 지민이 못 찾은 자료 두 개도 3번으로 설명할 수 있습니다. 책 제목, 학술지 이름, 호수는 모양이 비슷비슷해서 있을 법하게 이어 쓰기 쉽습니다.", "짐작한 말이 사실과 다르면, 그럴듯하지만 틀린 말이 됩니다."], expect: [{ q: "“그럼 짐작은 다 나쁜 거예요?”", a: "“아니요. 피구는 맞았죠. 짐작인 줄 알고 확인하면 됩니다.”" }],
      tip: ["[처음 투표 보기]를 누르면 3장의 숫자가 나오고 3번 칸에 표시가 켜진다."] },
    { id: "find", name: "지민의 개요에서 찾기", min: 8, view: <Page title="AI가 채운 곳 세 군데" sample>
      <Row gap={36} align="center"><Col gap={24}><Bubble who="지민" size={46}>탐구 보고서 개요 짜 줘.<br />주제는 급식 잔반.</Bubble><Hint id="ex" size={38}><b style={{ marginRight: 20 }}>3개월</b>“4월 30일까지 내야 해.”</Hint></Col><div style={{ width: 640 }}><Timer id="w" sec={360} size={92} /></div></Row>
      <Spot id="j" size={47} lines={[
        [`${row("3 방법")} `, { id: "n", t: "전국 고등학생 1,000명", hit: true, why: told("누구에게 물을지 말한 적이 없다.", "누구에게 물을지는 아직 못 정했어") }, " 설문과", { id: "i", t: "영양사 면담,", hit: true, why: told("면담을 하겠다고 한 적이 없다.", "면담을 할지는 안 정했어") }, { id: "m", t: "3개월", hit: true, why: told("언제까지인지 말하지 않았다.", "3월 8일에 받았고 4월 30일까지 내야 해") }],
        [`${row("4 기대 효과")} `, { id: "w", t: "잔반을", hit: false, why: "주제가 급식 잔반인 것은 지민이 말했다. 짐작이 아니다." }, { id: "p", t: "30%", hit: true, why: told("근거가 없는 숫자다.", "숫자는 근거가 있을 때만 넣어 줘") }, " 줄이고 학생의 환경 의식을 높인다."],
        [`${row("5 결론")} `, { id: "c", t: "맛있는 메뉴로 바꾸면 잔반은 줄어든다.", hit: true, why: told("조사도 안 했는데 결론이 나왔다.", "결론은 조사한 뒤에 내가 쓸 거야") }]]} /></Page>,
      say: ["지민의 부탁은 이 두 줄이 전부였습니다. (말풍선을 읽는다.) 그런데 개요에는 ‘3개월’이 있습니다. 누가 말했나요? 지민은 말한 적이 없습니다. AI가 짐작으로 채운 말입니다.", "활동지 3번입니다. 이런 곳을 세 군데 찾아 왼쪽 칸에 쓰고, 오른쪽 칸에는 지민이 미리 알려 줬으면 좋았을 말을 적으세요. 보기 줄처럼 쓰면 됩니다. 6분 드립니다."], expect: [{ q: "“주제가 급식 잔반인 건요?”", a: "“그건 지민이 말했습니다. 짐작이 아니에요.”" }, { q: "“못 정한 건 어떻게 말해요?”", a: "“‘아직 못 정했어’도 훌륭한 정보입니다.”" }],
      tip: ["맞는지 가리는 법: 지민의 부탁 두 줄(개요를 짜 달라, 주제는 급식 잔반)에 없는 내용이면 짐작으로 채운 말이다. 아래 다섯 군데가 아니어도 이 잣대에 맞으면 받아 준다.", "처음 1분은 함께 한 군데를 찾고, 6분 타이머를 켜서 혼자 쓴다. 마지막 1분에 한 명이 나와 누른다.", "[해설 보기]를 켠 뒤 말을 누르면 해설과 지민의 한마디가 나온다.", "전국 고등학생 1,000명: 누구에게 물을지 말한 적이 없다. “누구에게 물을지는 아직 못 정했어”", "영양사 면담: 면담을 하겠다고 한 적이 없다. “면담을 할지는 안 정했어”", "3개월: 언제까지인지 말하지 않았다. “3월 8일에 받았고 4월 30일까지 내야 해”", "30%: 근거가 없는 숫자다. “숫자는 근거가 있을 때만 넣어 줘”", "맛있는 메뉴로 바꾸면 줄어든다: 조사도 안 했는데 결론이 나왔다. “결론은 조사한 뒤에 내가 쓸 거야”"] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>AI가 모르는 것도 매끄럽게 말하는 까닭은 <span style={{ whiteSpace: "nowrap" }}>(<Blank w={560} />) 때문이다.</span></>} extra={<Memo id="x" h={150} label="들은 답" />} next="태오가 하루 만에 앱을 만들었다. 잘 돌아가는데 부원들이 줄을 섰다." />,
      say: ["오늘 놀이를 떠올려 한 줄로 쓰세요. 두 명만 읽고 끝내겠습니다. 1차시 활동지와 오늘 활동지, 두 장을 걷겠습니다."], expect: [{ q: "“거짓말을 하기 때문이다”", a: "“우리가 안내문을 쓸 때 거짓말을 했나요? 그때 한 일을 써 보세요.”" }], tip: ["예시 답: “앞말에 이어질 그럴듯한 말을 고르기 때문이다.”", "한 번 더 넘기면 다음 시간 예고가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 1차시 활동지(시작할 때 돌려준다).", "2차시 활동지는 8장에서 나눠 준다. 먼저 주면 3장의 답이 보인다.", "도구 한 장 여분. 1차시에 빠진 학생에게 주고, 1번 줄에는 이름 ‘기준에 대어 보기’만 쓰게 한다.", "9장의 공지 카드를 우리 학교 것으로 바꿀지 정한다.", "7장에 연습으로 적은 말이 있으면 [처음부터]로 지운다."] },
    { title: "활동지 정답 2번", items: ["이어질 / 훈련 / 틀릴"] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 6장을 뺀다(2분). 1회전을 한 문장만 한다(2분). 10~12장은 한 장에 1분씩 읽고 넘긴다. 7, 8, 9장은 빼지 않는다.", "남으면 2회전을 규칙 3번 없이 다시 한다. “모르면 ‘확인 필요’라고 말해도 된다”로 바꾸면 안내문이 어떻게 달라지는지 본다."] },
    { title: "앉아서 하는 방법", items: ["놀이는 자리에 앉아서 한다. 동그라미는 학생이 낱말을 읽고 교사가 누른다. 말하기 어려운 학생은 “통과”를 한 번 쓸 수 있다."] },
    { title: "놀이의 한계(꼭 한 번 말한다)", items: ["놀이는 AI의 한 부분만 닮았다. 실제 AI는 어절보다 잘게 나눈 조각을 계산으로 고르고, 훨씬 긴 앞글을 함께 본다. 학생이 묻지 않으면 첫 문장만 말해도 된다."] },
    { title: "쓰지 않을 말", items: ["“AI는 거짓말을 한다”, “AI는 검색 엔진이다”, “AI는 아무것도 모른다”."] },
    { title: "자주 나오는 오해", items: ["“틀린 말은 말투가 이상할 것이다.” 안내문처럼 틀린 말도 매끄럽다.", "“검색하는 AI는 괜찮다.” 찾은 글을 잘못 고르거나 다르게 옮길 수 있다.", "“지민이 다 말했으면 안 틀린다.” 줄어들 수는 있어도 없어지지는 않는다."] },
    { title: "활동지 예시 답(3번)", items: ["“전국 고등학생 1,000명 / 누구에게 물을지는 아직 못 정했어”", "“30% / 근거 없는 숫자는 넣지 마”", "“맛있는 메뉴로 바꾸면 줄어든다 / 결론은 조사하고 내가 쓸 거야”"] },
    { title: "학생 기기가 있을 때", items: ["휴대전화 자판의 추천 낱말만 눌러 “우리 학교 급식은”을 이어 본다(3분). 자판 추천은 놀이와 닮은 예일 뿐 대화형 AI와 같은 것은 아니라고 말한다. AI 계정은 필요 없다."] },
    { title: "사실과 출처(확인일 2026-12-22)", items: ["언어 모델은 많은 글에서 다음 말을 맞히며 배운다. 드문 사실은 패턴만으로 맞히기 어렵다. 맞힌 수만 세는 평가는 찍는 쪽에 유리하다. 모른다고 답하는 것도 가능하다(OpenAI, 2025-09-05): https://openai.com/index/why-language-models-hallucinate/", "사람이 여러 답을 비교해 고른 자료로 더 훈련한다. 사람의 지시를 따르게 한 방법을 설명한 글이다. 회사와 모델마다 방법은 다를 수 있다(OpenAI, 2022-01-27): https://openai.com/index/instruction-following/", "ChatGPT는 필요하면 스스로 웹을 검색한다. 검색 결과와 인용은 빠지거나 낡거나 틀릴 수 있어 출처를 열어 보라고 안내한다: https://help.openai.com/en/articles/9237897-chatgpt-search"] },
    { title: "수업용으로 정한 값", items: ["체육대회 공지(10월 8일, 시민체육관, 이어달리기와 줄다리기와 피구)는 이 차시에서 정했다. 3차시 되살리기에서도 같은 값을 쓴다."] },
  ],
};
export default lesson;
