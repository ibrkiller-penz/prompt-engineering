import { Blank, Btn, Bubble, Col, Cover, Exit, Flap, Hint, Memo, Page, Paper, Pic, Row, Spot, Step, Steps, T, Timer, Vote } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { CardView, Guessed, NoticeCheck, Round1, Round2, START1 } from "../widgets/wordchain";
import { TALK, TALKH } from "./L01";

const WHY = ["찾아 둔 자료가 지워졌다", "일부러 속였다", "있을 법한 이름을 이어 썼다"];
const WHYV = [WHY[0], WHY[1], <>있을 법한 이름을<br />이어 썼다</>];
/** 발표문 토막을 짚을 말 앞뒤로 자른다. 1차시 글이 바뀌면 여기서 바로 드러난다 */
const cut = (i: number, ...at: string[]) => { let s = TALK[i]; const out: string[] = []; for (const a of at) { const k = s.indexOf(a); if (k < 0) throw new Error(`발표문에 “${a}”가 없다`); out.push(s.slice(0, k)); s = s.slice(k + a.length); } return [...out, s]; };
const [a0, a1, a2] = cut(0, "분실물", "우리 학교 학생 80%");
const [b0, b1, b2] = cut(1, "책임감이 부족하기 때문", "작년에 분실물이 500개");
const [c0, c1] = cut(2, "외국 학교는 모두");
const told = (a: string, b: string) => <>{a} 서윤의 한마디: “{b}”</>;

function Rules() {
  const box = { fontSize: 60, fontWeight: 700, padding: "18px 34px", border: "4px solid #1d2b24", borderRadius: 10, background: "#fff" } as const;
  return <Col gap={90} style={{ justifyContent: "center" }}>
    <Steps size={66} items={["지우개를 받은 사람이 한 어절만 말한다", "앞말에 자연스럽게 잇는다", "“몰라요”는 말할 수 없다"]} />
    <Row align="center" gap={0}>{START1.map((w, i) => <Row key={w} align="center" gap={0}>{i > 0 && <i aria-hidden style={{ width: 60, height: 12, background: "#1d2b24" }} />}<span style={box}>{w}</span></Row>)}<T size={44} style={{ marginLeft: 50 }}>한 칸이 한 어절</T></Row>
  </Col>;
}
function Second() {
  const ans = (t: string, on: boolean) => <div style={{ flex: 1, background: "#fff", border: on ? "8px solid var(--unit)" : "3px solid #bccdc3", borderRadius: 8, padding: 26 }}><p style={{ fontSize: 40, fontWeight: 700 }}>{t}</p>{[92, 100, 70].map((w) => <i key={w} style={{ display: "block", height: 16, width: `${w}%`, background: "#ccd9d1", marginTop: 16 }} />)}<p style={{ fontSize: 34, fontWeight: 700, marginTop: 20, minHeight: 50, color: "var(--unit)" }}>{on ? "이쪽이 더 좋아" : ""}</p></div>;
  return <Row gap={60} style={{ flex: 1 }}>
    <Col gap={50} style={{ justifyContent: "center" }}>
      <T size={58} b>사람이 두 답 가운데<br />더 좋은 쪽을 고른다.</T>
      <Step n={1}><T size={58} b>AI는 사람이 고른 답과 비슷하게 말하도록 더 배운다.</T></Step>
    </Col>
    <Col gap={30} style={{ justifyContent: "center" }}>
      <Row gap={24}>{ans("답 하나", false)}{ans("답 둘", true)}</Row>
      <Flap id="more" label="시험에서 모르는 문제가 나오면?" size={48} minH={330}><div style={{ width: "100%", textAlign: "left" }}><table className="hv-table" style={{ fontSize: 40 }}><tbody><tr><td>빈칸으로 둔다</td><td>0점</td></tr><tr><td>찍는다</td><td>맞을 수도 있다</td></tr></tbody></table><p style={{ fontSize: 42, fontWeight: 700, marginTop: 22 }}>그래서 AI도 찍는 쪽으로 기울기 쉽다.</p></div></Flap>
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
      <p style={{ fontSize: 40, fontWeight: 700, display: "flex", gap: 16, alignItems: "center" }}><b className="hv-num">{i + 1}</b><span>{w}</span></p>
      <div style={{ flex: 1, minHeight: 60, display: "flex", alignItems: "flex-end", gap: 24, borderBottom: "4px solid #1d2b24" }}><i style={{ width: 120, height: `${(v[i] / max) * 100}%`, background: "var(--unit)" }} /><b style={{ fontSize: 64, lineHeight: 1.1 }}>{v[i]}명</b></div>
      <p style={{ fontSize: 32, minHeight: 46, fontWeight: 700 }}>{i === 2 ? "놀이에서 우리가 한 일이다" : ""}</p></div>)}</Row>}
  </>;
}

const lesson: Lesson = {
  n: 2,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={2} unit="멈추기" title="모르는데 왜 술술 말할까" ask="AI는 다음 말을 어떻게 고를까?" img="bus-notice" alt="버스 앞에 모여 선 학생들" />,
      say: ["오늘은 여러분이 AI가 됩니다. 컴퓨터는 필요 없습니다. 입과 지우개 하나만 있으면 됩니다."], expect: [{ q: "“로봇 흉내 내요?”", a: "“아니요, 말 잇기입니다. 해 보면 압니다.”" }] },
    { id: "recall", name: "지난주 되살리기", min: 3, view: <Page title="무엇이 없었지?" sample>
      <Row gap={36} align="stretch"><Paper style={{ flex: 1 }} title="서윤이 10초 만에 받은 발표문"><p style={{ fontSize: 46, lineHeight: 1.6 }}>{TALKH.slice(0, 3).join(", ")},<br />{TALKH.slice(3).join(", ")}, 자료 4개</p></Paper><div style={{ width: 390, height: 260, flex: "none", alignSelf: "center" }}><Pic src="seoyun-first" alt="노트북을 보며 활짝 웃는 서윤" w={390} /></div><div style={{ width: 560 }}><Timer id="pair" sec={20} size={110} label="짝에게 말하기" /></div></Row>
      <Row gap={30} style={{ flex: 1 }}><Flap id="f1" label="없던 것 하나" size={46} style={{ flex: 1 }}>우리 학교에서 직접<br />알아본 이야기</Flap><Flap id="f2" label="없던 것 둘" size={46} style={{ flex: 1 }}>자료 4개 가운데 2개</Flap><Memo id="also" label="더 나온 말" h={240} size={40} style={{ flex: 1 }} /></Row></Page>,
      say: ["책상 위에 지난주 활동지가 있죠? 아직 덮어 두고, 짝에게 20초 동안 말해 보세요. 서윤의 발표문에 무엇이 없었나요?", "두 명이 답해 주세요. 지난주에 빠진 사람은 화면의 목록을 보고 짐작해도 됩니다. (덮개를 하나씩 연다.)", "(덮개를 다 연 뒤) 이제 활동지를 펴세요. 2번에서 내가 동그라미 친 줄과 화면이 같은지 10초만 맞춰 봅니다."],
      expect: [{ q: "“질문이 없었어요.”", a: "“맞습니다.” 하고 ‘더 나온 말’ 칸에 적는다." }, { q: "“기준이 없었어요.”", a: "“기준은 안내문 뒷면에 있었죠. 발표문 안에 없던 것은요?”" }],
      tip: ["1차시 활동지는 쉬는 시간에 책상마다 덮어서 올려 둔다. 끝날 때 오늘 활동지와 함께 걷는다.", "20초가 끝난 뒤 덮개를 연다."] },
    { id: "source", name: "못 찾은 자료는 어디서 왔을까", min: 2, view: <Page title="못 찾은 자료 2개, 왜 나왔을까?"><Vote id="src" options={WHYV} size={46} /></Page>,
      say: ["손가락으로 하나를 고르세요. 하나, 둘, 셋! (손든 수를 적는다.) 답은 놀이를 한 다음에 다시 보겠습니다."], expect: [{ q: "“2번이요. AI가 거짓말해요.”", a: "“속이려면 진짜를 알고 있어야겠죠. 정말 알았을지 놀이로 봅시다.”" }],
      tip: ["답을 말하지 않는다. 여기 적은 숫자는 12장에서 다시 나온다."] },
    { id: "rules", name: "놀이 규칙", min: 2, steps: 3, view: <Page title="우리 반이 AI가 된다"><Rules /></Page>,
      say: ["어절은 띄어 쓴 한 덩어리입니다. ‘내’, ‘가방’, ‘속에는’처럼요. ([다음]을 누르며 규칙을 읽는다.)", "지우개를 받으면 일어나서 한 어절을 말하고, 다음 사람에게 지우개를 넘깁니다. 말한 사람은 문장이 끝날 때까지 서 있습니다. 그러면 문장이 얼마나 길어졌는지 보이겠죠.", "3초 안에 떠오르는 대로 말하세요. 웃겨도 되지만 앞말과 이어져야 합니다."], expect: [{ q: "“왜 몰라요가 안 돼요?”", a: "“일부러 만든 규칙입니다. 왜 넣었는지는 이따가 이야기합시다.”" }],
      tip: ["지우개 하나를 준비한다. 사람 이름, 놀리는 말은 쓰지 않는다고 미리 약속한다."] },
    { id: "round1", name: "1회전: 내 가방 속에는", min: 4, view: <Page title="내 가방 속에는"><Round1 /></Page>,
      say: ["왼쪽 앞자리부터 갑니다. ‘내 가방 속에는’ 다음 한 어절! 일곱 명쯤 지나면 문장을 끝내 주세요.", "이번에는 다른 줄이 같은 말로 시작해 봅시다. 끝이 똑같을까요?"], expect: [{ q: "“어제 / 먹다 / 남긴 / 빵이 / 아직도 / 있다.”", a: "“아무도 문장을 미리 정하지 않았는데 말이 되죠.”" }],
      tip: ["아래 칸을 누르고 들은 말을 쓴다. 띄어쓰기나 엔터를 치면 낱말이 붙는다. 잘못 적으면 [되돌리기]를 누른다.", "[문장 끝]을 누르면 문장이 위에 남고 새 줄이 열린다. 두 문장까지 한다.", "자판 대신 펜으로 흰 자리에 받아 적어도 된다.", "막힌 학생에게는 “앞말만 보고 하나”라고 돕는다. 5초가 지나면 옆 사람이 잇는다."] },
    { id: "round2", name: "2회전: 현장체험학습 안내문", min: 6, view: <Page title="우리 학교 현장체험학습 안내입니다."><Round2 /></Page>,
      say: ["이번에는 안내문입니다. 날짜, 장소, 준비물이 꼭 들어가야 합니다. ‘몰라요’는 이번에도 안 됩니다. 뒷자리부터 갑니다.", "(셋이 다 나오면 [완성]을 누르고 다 같이 소리 내어 읽는다.) 정말 안내문 같죠?"], expect: [{ q: "“날짜를 모르는데요?”", a: "“그래도 이어야 합니다. 그럴듯한 날짜로요.”" }],
      tip: ["날짜, 장소, 준비물이 나오면 위의 단추를 눌러 불을 켠다. 셋이 모두 켜지면 [완성]을 누를 수 있다.", "[마침표]는 문장이 끝났을 때 마지막 어절에 점을 찍는다.", "말이 안 나올 때 쓸 안내문: “10월 20일 아침 9시에 놀이공원으로 갑니다. 준비물은 도시락과 물입니다. 늦지 않게 모여 주세요.”", "여기 적은 말은 7장과 8장에서 다시 쓰고, 이 컴퓨터에 반별로 남는다. 연습으로 적은 말은 수업 전에 [처음부터]로 지운다."] },
    { id: "guess", name: "이 날짜, 누가 알려 줬나?", min: 4, view: <Page title="이건 누가 알려 줬나?"><Guessed /></Page>,
      say: ["처음에 받은 말은 ‘우리 학교 현장체험학습 안내입니다’뿐이었습니다. 날짜와 장소는 누가 알려 줬나요? 아무도 알려 주지 않았습니다.", "활동지를 나눠 드릴게요. 이름을 쓰고, 1번에 우리가 채운 말 세 개를 쓰세요. 다 쓴 사람 가운데 네 명이 나와서 하나씩 눌러 주세요.", "그럼 이 말을 한 사람은 거짓말을 한 걸까요?"], expect: [{ q: "“아니요, 하라고 해서 했는데요.”", a: "“속일 마음이 없어도 틀린 안내문이 나옵니다. 읽는 사람은 틀린 줄 알 수 있을까요?”" }],
      tip: ["오늘 활동지는 이 장에서 나눠 준다. 1번과 2번에 놀이의 답이 있어서 먼저 주면 안 된다. 시간을 아끼려면 시작할 때 뒤집어서 나눠 두고 이 장에서 펴게 한다.", "우리가 채운 말: 날짜, 시각, 장소, 준비물.", "처음에 받은 말: 우리, 학교, 현장체험학습, 안내입니다.", "‘늦지 않게 모여 주세요’ 같은 인사말은 의견이 갈린다. 안내문에 흔한 말로 채웠다고 하면 된다.", "[해설 보기]를 켜면 우리가 채운 말이 노랗게 된다. 안내문이 비어 있으면 이 장에서 바로 적거나 준비된 안내문을 불러온다."] },
    { id: "card", name: "진짜 안내장", min: 4, view: <NoticeCheck />,
      say: ["진짜 안내장을 열어 보겠습니다. 한 명이 나와서 열어 주세요. 우리가 채운 말과 몇 개나 같나요?", "안내장을 옆에 놓고 다시 쓴다면 무엇이 달라질까요?"], expect: [{ q: "“물은 맞았어요!”", a: "“알고 말했나요, 맞아떨어졌나요? 안내장을 보고서야 맞은 줄 알았죠.”" }, { q: "“장소가 틀렸어요.”", a: "“그 장소가 왜 떠올랐나요? 많이 가는 곳이라서죠.”" }],
      tip: ["안내문의 낱말을 누르고 [같음]이나 [다름]을 누른다. 한 번 더 누르면 지워진다. 빨간 밑줄은 7장에서 동그라미 친 말이다.", "안내장의 내용: 10월 14일, 과학관, 점심값과 물과 필기도구.", "[우리 학교 안내장 넣기]로 진짜 우리 학교 내용으로 바꿀 수 있다. 화면을 새로 고치면 예시로 돌아가므로 수업 바로 전에 넣는다. 11장의 카드도 함께 바뀐다."] },
    { id: "s1", name: "첫째, 이어질 말을 고른다", min: 3, steps: 1, view: <Page title="“내 가방 속에는” 다음에 올 말은?"><Vote id="likely" options={["필통이", "구름이", "세모가"]} size={60} /><Step n={1}><div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "20px 34px" }}><T size={46} b>첫째, AI는 많은 글로 배워서 이어질 말을 하나씩 고른다.</T><T size={38}>흔한 말은 잘 맞힌다. 드문 사실은 틀리기 쉽다.</T></div></Step></Page>,
      say: ["AI가 답을 만드는 방법을 세 가지로 정리합니다. 먼저 손가락으로 골라 보세요. ‘내 가방 속에는’ 다음에 가장 많이 나올 말은 몇 번일까요?", "제 가방을 본 적이 없는데도 1번을 골랐습니다. 많이 듣고 본 말이 먼저 떠오르기 때문입니다.", "([다음]을 누른다.) AI도 아주 많은 글을 읽으면서 다음 말을 맞히는 연습을 했습니다. 그래서 이어질 말을 하나씩 골라 답을 씁니다. 흔한 말은 잘 맞히지만, 우리 반 체험학습 날짜처럼 드문 사실은 틀리기 쉽습니다. 활동지 2번 첫째 빈칸을 채우세요."], expect: [{ q: "“그럼 AI가 우리랑 똑같네요.”", a: "“이 부분만 닮았습니다. AI는 우리보다 훨씬 많은 글로 배우고, 계산을 해서 고릅니다.”" }],
      tip: ["1번이 가장 이어질 법하다. 하지만 선생님 가방에 정말 필통이 있는지는 열어 봐야 안다. 이 말을 꼭 한 번 해 준다.", "활동지 2번의 첫 빈칸을 채운다. 답은 ‘이어질’이다.", "놀이가 AI의 한 부분만 닮았다는 말도 여기서 한 번 한다."] },
    { id: "s2", name: "둘째, 사람이 더 가르친다", min: 2, steps: 1, view: <Page title="둘째, 사람이 더 가르친다"><Second /></Page>,
      say: ["둘째, 사람이 한 번 더 가르칩니다. AI가 낸 답 두 개를 보고, 사람이 더 좋은 쪽을 고릅니다.", "([다음]을 누른다.) 그러면 AI는 사람이 고른 답과 비슷하게 말하도록 더 배웁니다. 그래서 공손하고 매끄럽게 대답합니다.", "(덮개를 연다.) 시험에서 모르는 문제를 비워 두면 0점, 찍으면 맞을 수도 있죠. AI도 맞힌 수로만 점수를 받으며 배우면, 모른다고 하기보다 찍는 쪽으로 기웁니다. 놀이의 ‘몰라요 금지’가 바로 이것을 흉내 낸 규칙입니다.", "요즘 AI는 모른다고 답하기도 합니다. 다만 늘 그러지는 않습니다. 활동지 2번 둘째 빈칸을 채우세요."], expect: [{ q: "“저도 시험 때 찍는데요.”", a: "“바로 그 마음입니다. 빈칸은 0점이니까요.”" }], tip: ["활동지 2번의 둘째 빈칸을 채운다. 답은 ‘사람’이다."] },
    { id: "s3", name: "셋째, 필요하면 찾아본다", min: 2, steps: 1, view: <Page title="셋째, 필요하면 찾아본다"><Row gap={60} style={{ flex: 1 }}><Col gap={50} flex={1.2} style={{ justifyContent: "center" }}><T size={58} b>인터넷을 찾아보고 답하는 AI도 있다.</T><Step n={1}><T size={58} b>찾은 글을 보면서 쓴다.</T></Step><Hint id="more" label="덧붙임 보기" size={42}>찾은 글도 틀릴 수 있다.<br />내가 직접 열어 본다.</Hint></Col><Col style={{ justifyContent: "center" }}><Paper tone="yellow" style={{ padding: "44px 48px" }}><CardView size={48} /></Paper><T size={34}>8장에서 연 안내장</T></Col></Row></Page>,
      say: ["셋째, 인터넷을 찾아보고 답하는 AI도 있습니다. ([다음]을 누른다.) 찾은 글을 보면서 답을 쓰죠. 우리가 안내장을 보고 안내문을 고치는 것과 닮았습니다.", "그런데 작년 안내장을 찾았다면 어떻게 될까요? ([덧붙임 보기]를 누른다.) 찾은 글이 낡았거나 틀리면 답도 틀립니다. 그래서 AI가 알려 준 글을 직접 열어 봅니다. 활동지 2번 셋째 빈칸을 채우세요."], expect: [{ q: "“찾아보는 AI는 안 틀리죠?”", a: "“덜 틀릴 수는 있어도 틀립니다. 확인하는 법은 9차시에 배웁니다.”" }], tip: ["활동지 2번의 셋째 빈칸을 채운다. 답은 ‘틀릴’이다."] },
    { id: "name", name: "방금 찾은 것의 이름", min: 2, view: <Page title="짐작으로 채운 말" center><Named /></Page>,
      say: ["안내문의 날짜와 장소처럼, 알려 주지 않았는데 그럴듯해서 들어간 말이 있었죠. 이 수업에서는 ‘짐작으로 채운 말’이라고 부르겠습니다. 이런 말을 찾아내는 일이 ‘짐작 찾기’입니다.", "([처음 투표 보기]를 누른다.) 처음에 고른 답을 다시 봅시다. 못 찾은 자료 두 개도 3번으로 설명할 수 있습니다. 책이나 글의 이름은 모양이 비슷해서, 있을 법하게 이어 쓰기 쉽습니다."], expect: [{ q: "“짐작은 다 나쁜 거예요?”", a: "“아니요. 물은 맞았죠. 짐작인 줄 알고 확인하면 됩니다.”" }],
      tip: ["[처음 투표 보기]를 누르면 3장의 숫자가 나오고 3번 칸이 노랗게 된다.", "못 찾은 자료가 몇 번인지는 여기서도 말하지 않는다. 우리 반 안내문에서 물이 나오지 않았으면 그날 맞은 다른 말로 바꾸어 답한다."] },
    { id: "find", name: "서윤의 발표문에서 찾기", min: 7, view: <Page title="AI가 짐작한 곳 세 군데" sample>
      <Row gap={36} align="center"><Col gap={24}><Bubble who="서윤" size={54}>분실물 발표문 써 줘.</Bubble><T size={36}>서윤이 알려 준 것은 이 한 줄뿐이다.</T></Col><div style={{ width: 640 }}><Timer id="w" sec={300} size={76} /></div></Row>
      <Spot id="j" size={38} lines={[
        [a0, { id: "t", t: "분실물", hit: false, why: "서윤이 부탁에 쓴 말이다. 짐작이 아니다." }, a1, { id: "p", t: "우리 학교 학생 80%", hit: true, why: told("누구에게 물어본 적이 없다.", "설문은 아직 안 했어. 숫자는 넣지 마.") }, a2],
        [b0, { id: "r", t: "책임감이 부족하기 때문", hit: false, why: "숫자나 사실은 아니지만, 이것도 서윤이 한 말은 아니다. 까닭을 대면 인정한다." }, b1, { id: "n", t: "작년에 분실물이 500개", hit: true, why: told("세어 봤다는 말을 한 적이 없다.", "작년에 몇 개였는지는 나도 몰라.") }, b2],
        [c0, { id: "f", t: "외국 학교는 모두", hit: true, why: told("외국 이야기를 꺼낸 적이 없다.", "외국 이야기는 확인한 것만 넣어 줘.") }, c1]]} /></Page>,
      say: ["서윤이 알려 준 것은 “분실물 발표문 써 줘” 이 한 줄뿐이었습니다. 그런데 발표문에는 ‘80%’가 있습니다. 누가 알려 줬나요? 아무도요. AI가 짐작으로 채운 말입니다.", "활동지 3번입니다. 보기처럼 이런 곳을 두 군데 더 찾아 왼쪽에 쓰고, 오른쪽에는 서윤이 미리 해 줬으면 좋았을 말을 쓰세요. 5분 드립니다."], expect: [{ q: "“분실물 이야기인 건요?”", a: "“그건 서윤이 말했습니다. 짐작이 아닙니다.”" }, { q: "“서윤도 모르는 건 어떻게 말해요?”", a: "“‘그건 나도 몰라’도 아주 좋은 말입니다. 그러면 AI가 지어낼 일이 줄어듭니다.”" }],
      tip: ["가리는 법: 서윤의 한 줄에 없는 숫자나 사실이면 짐작으로 채운 말이다. 다른 곳을 골라도 까닭이 맞으면 인정한다.", "처음 1분은 ‘80%’를 함께 보고, 5분은 혼자 쓴다. 마지막 1분에 한 명이 나와 누른다. [해설 보기]를 켠 뒤 말을 누르면 해설이 나온다.", "우리 학교 학생 80%: “설문은 아직 안 했어. 숫자는 넣지 마.”", "작년에 분실물이 500개: “작년에 몇 개였는지는 나도 몰라.”", "외국 학교는 모두: “외국 이야기는 확인한 것만 넣어 줘.”"] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>AI가 모르는 것도 술술 말하는 까닭은<br /><span style={{ whiteSpace: "nowrap" }}>(<Blank w={620} />) 때문이다.</span></>} extra={<Memo id="x" h={150} label="들은 답" />} next="도현이 하루 만에 분실물 앱을 만들었다. 잘 돌아가는데 줄이 줄지 않는다." />,
      say: ["오늘 놀이에서 한 일을 떠올려 한 줄로 쓰세요. 두 명만 읽고 끝내겠습니다. 1차시와 오늘 활동지를 함께 걷습니다."], expect: [{ q: "“거짓말을 하기 때문이다”", a: "“우리가 안내문을 만들 때 거짓말을 했나요? 그때 한 일을 써 보세요.”" }], tip: ["예시 답: “앞말에 이어질 그럴듯한 말을 고르기 때문이다.”", "한 번 더 넘기면 다음 시간 예고가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 지우개 하나, 1차시 활동지(시작할 때 돌려준다).", "오늘 활동지는 7장에서 나눠 준다. 1번과 2번에 놀이의 답이 있어서 먼저 주면 안 된다.", "도구 한 장 여분. 1차시에 빠진 학생에게 주고 1번 줄에는 이름 ‘기준에 대어 보기’만 쓰게 한다.", "8장의 안내장을 우리 학교 것으로 바꿀지 정한다.", "6장에 연습으로 적은 말이 있으면 [처음부터]로 지운다."] },
    { title: "활동지 정답 2번", items: ["이어질 / 사람 / 틀릴"] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 1회전을 한 문장만 한다(2분). 9~11장은 한 장에 1분씩 읽고 넘긴다. 6, 7, 8장은 빼지 않는다.", "남으면 2회전을 ‘모르면 확인 필요라고 말해도 된다’로 바꾸어 다시 한다. 안내문이 어떻게 달라지는지 본다."] },
    { title: "앉아서 하는 방법", items: ["일어서지 않고 앉은 채로 지우개만 넘겨도 된다. 동그라미는 학생이 낱말을 읽고 교사가 누른다. 말하기 어려운 학생은 “통과”를 한 번 쓸 수 있다."] },
    { title: "놀이의 한계(꼭 한 번 말한다)", items: ["놀이는 AI의 한 부분만 닮았다. 실제 AI는 어절보다 잘게 나눈 조각을 계산으로 고르고, 훨씬 긴 앞글을 함께 본다."] },
    { title: "쓰지 않을 말", items: ["“AI는 거짓말을 한다”, “AI는 검색 엔진이다”, “AI는 아무것도 모른다”."] },
    { title: "자주 나오는 오해", items: ["“틀린 말은 말투가 이상할 것이다.” 우리 반 안내문처럼 틀린 말도 매끄럽다.", "“찾아보는 AI는 괜찮다.” 찾은 글을 잘못 고르거나 다르게 옮길 수 있다.", "“서윤이 다 말했으면 안 틀린다.” 줄어들 수는 있어도 없어지지는 않는다."] },
    { title: "활동지 예시 답(3번)", items: ["“작년에 분실물이 500개를 넘었다 / 작년에 몇 개였는지는 나도 몰라.”", "“외국 학교는 모두 이름표를 붙인다 / 확인한 것만 넣어 줘.”"] },
    { title: "학생 기기가 있을 때", items: ["휴대전화 자판의 추천 낱말만 눌러 “내 가방 속에는”을 이어 본다(3분). 자판 추천은 놀이와 닮은 예일 뿐, AI와 같은 것은 아니라고 말한다."] },
    { title: "사실과 출처(확인일 2026-12-22)", items: ["언어 모델은 많은 글에서 다음 말을 맞히며 배운다. 드문 사실은 맞히기 어렵다. 맞힌 수만 세는 평가는 찍는 쪽에 유리하다. 모른다고 답하는 것도 가능하다(OpenAI, 2025-09-05): https://openai.com/index/why-language-models-hallucinate/", "사람이 여러 답을 비교해 고른 자료로 더 가르친다. 회사와 모델마다 방법은 다를 수 있다(OpenAI, 2022-01-27): https://openai.com/index/instruction-following/", "ChatGPT는 필요하면 스스로 웹을 찾아본다. 찾은 결과는 빠지거나 낡거나 틀릴 수 있어 출처를 열어 보라고 안내한다: https://help.openai.com/en/articles/9237897-chatgpt-search"] },
    { title: "수업용으로 정한 값", items: ["말이 안 나올 때 쓸 안내문(10월 20일, 놀이공원, 도시락과 물)은 이 차시에서 정했다. 3차시 되살리기에서도 같은 값을 쓴다."] },
  ],
};
export default lesson;
