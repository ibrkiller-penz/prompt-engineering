import { Blank, Btn, Bubble, Col, Cover, Exit, Flap, Page, Pic, Row, Spot, Step, Steps, T, Timer, Vote, Memo } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Guessed, NoticeCheck, Round1, Round2, START1 } from "../widgets/wordchain";
import { TALK } from "./L01";

const WHY = ["있던 자료가 지워졌다", "일부러 속였다", "그럴듯한 이름을 지었다"];
/** 기사 토막을 짚을 말 앞뒤로 자른다. 1차시 글이 바뀌면 여기서 바로 드러난다 */
const cut = (i: number, ...at: string[]) => { let s = TALK[i]; const out: string[] = []; for (const a of at) { const k = s.indexOf(a); if (k < 0) throw new Error(`기사에 “${a}”가 없다`); out.push(s.slice(0, k)); s = s.slice(k + a.length); } return [...out, s]; };
const [a0, a1, a2, a3, a4] = cut(1, "도서관에는", "책이 5만 권", "하루에 200명이", "3층에 있어");

function Rules() {
  const box = { fontSize: 72, fontWeight: 700, padding: "18px 38px", border: "4px solid #1d2b24", borderRadius: 10, background: "#fff", whiteSpace: "nowrap" } as const;
  return <Row gap={50} align="center" style={{ flex: 1 }}><Col gap={70}>
    <Steps size={60} items={["공을 받으면 한 마디만 말한다", "앞말에 이어지게 말한다", "“몰라요”는 말할 수 없다"]} />
    <Row align="center" gap={0}>{START1.map((w, i) => <Row key={w} align="center" gap={0}>{i > 0 && <i aria-hidden style={{ width: 60, height: 12, background: "#1d2b24" }} />}<span style={box}>{w}</span></Row>)}<T size={48} style={{ marginLeft: 36, whiteSpace: "nowrap" }}>한 칸이<br />한 마디</T></Row>
  </Col><Pic src="word-train" alt="한 줄로 서서 공을 넘기는 아이들" w={720} /></Row>;
}
function Named() {
  const [v] = useBoard<number[]>("vote:src", [0, 0, 0], true);
  const [show, setShow] = useBoard("show", false);
  const max = Math.max(1, ...v);
  return <>
    <div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "48px 60px" }}><p style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.4 }}>아무도 안 알려 줬는데 그럴듯해서 넣은 말</p></div>
    <div><Btn on={show} onClick={() => setShow(!show)}>{show ? "처음 고른 것 가리기" : "처음 고른 것 보기"}</Btn></div>
    {show && <Row gap={30} style={{ flex: 1 }}>{WHY.map((w, i) => <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, background: i === 2 ? "#ffe27a" : "#fff", border: i === 2 ? "8px solid #1d2b24" : "2px solid #bccdc3", borderRadius: 8, padding: 24 }}>
      <p style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.3, display: "flex", gap: 16, alignItems: "center", minHeight: 126 }}><b className="hv-num">{i + 1}</b><span>{w}</span></p>
      <div style={{ flex: 1, minHeight: 60, display: "flex", alignItems: "flex-end", gap: 24, borderBottom: "4px solid #1d2b24" }}><i style={{ width: 120, height: `${(v[i] / max) * 100}%`, background: "var(--unit)" }} /><b style={{ fontSize: 64, lineHeight: 1.1 }}>{v[i]}명</b></div></div>)}</Row>}
  </>;
}

const lesson: Lesson = {
  n: 2,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={2} unit="멈추기" title="모르는데 왜 술술 말할까" ask="AI는 다음 말을 어떻게 고를까?" img="word-train" alt="한 줄로 서서 공을 넘기는 아이들" />,
      say: ["오늘은 우리 반이 AI가 돼요. 컴퓨터는 필요 없어요. 입하고 공 하나만 있으면 돼요."], expect: [{ q: "“로봇처럼 말해요?”", a: "“아니요, 평소처럼 말하면 돼요. 말 잇기 놀이예요.”" }], tip: ["던져도 아프지 않은 공이나 지우개를 하나 준비한다."] },
    { id: "recall", name: "지난주 되살리기", min: 3, view: <Page title="무엇이 이상했지?" sample>
      <Row gap={40} align="center"><Pic src="sky-news" alt="선생님 컴퓨터 앞에서 두 손을 든 하늘" w={390} /><Col gap={30}><T size={56} b>하늘이가 3초 만에 받은 기사.<br />이상했던 것을<br />짝에게 말한다.</T></Col><div style={{ width: 580, flex: "none" }}><Timer id="pair" sec={20} size={110} /></div></Row>
      <Row gap={30} style={{ flex: 1 }}><Flap id="f1" label="이상한 것 하나" size={56} style={{ flex: 1 }}>도서관은 1층인데<br />3층이라고 했다</Flap><Flap id="f2" label="이상한 것 둘" size={56} style={{ flex: 1 }}>자료 두 개를<br />찾지 못했다</Flap></Row></Page>,
      say: ["지난주 기사를 떠올려 봐요. 무엇이 이상했나요? 짝에게 20초 동안 말해 볼까요?", "두 명이 말해 주세요. 같은 것이 있는지 열어 볼게요."],
      expect: [{ q: "“궁금한 게 없었어요.”", a: "“맞아요! 여기 없는 것까지 찾았네요.”" }], tip: ["1차시 활동지는 선생님이 가지고 있다. 보고 싶어 하면 한 장만 들어 보여 준다.", "20초가 끝난 뒤 덮개를 연다."] },
    { id: "source", name: "못 찾은 자료는 왜 나왔을까", min: 2, view: <Page title="못 찾은 자료 두 개, 왜 나왔을까?"><Vote id="src" options={WHY} size={54} /></Page>,
      say: ["왜 그랬을까요? 맞는 것 같은 번호에 일어나 봐요. 1번! 2번! 3번! (수를 적는다.)", "답은 놀이를 하고 나서 다시 볼게요."],
      expect: [{ q: "“AI가 우리를 속인 거예요!”", a: "“속이려면 진짜를 알고 있어야겠죠? 정말 알았을까요?”" }], tip: ["답을 말하지 않는다. 여기 적은 수는 11장에서 다시 나온다."] },
    { id: "rules", name: "놀이 규칙", min: 2, steps: 3, view: <Page title="우리 반이 AI가 된다"><Rules /></Page>,
      say: ["‘오늘’, ‘점심에는’. 이렇게 띄어 쓴 한 덩어리가 한 마디예요. ([다음]을 누르며 규칙을 읽는다.)", "공을 받으면 일어나서 한 마디만 말하고 공을 넘겨요. 말한 사람은 문장이 끝날 때까지 서 있어요.", "웃겨도 괜찮아요. 그런데 앞말하고 이어져야 해요."],
      expect: [{ q: "“왜 몰라요라고 하면 안 돼요?”", a: "“일부러 만든 규칙이에요. 까닭은 이따가 알려 줄게요.”" }], tip: ["친구 이름과 놀리는 말은 쓰지 않기로 미리 약속한다."] },
    { id: "round1", name: "첫 번째 판: 오늘 점심에는", min: 4, view: <Page title="오늘 점심에는"><Round1 /></Page>,
      say: ["앞자리부터 갈게요. ‘오늘 점심에는’ 다음 한 마디! 여섯 명쯤 지나면 문장을 끝내요.", "이번에는 다른 줄이 똑같은 말로 시작해요. 끝도 똑같을까요?"],
      expect: [{ q: "“떡볶이가 / 하늘에서 / 내려온다.”", a: "“아무도 문장을 미리 정하지 않았는데 말이 됐네요!”" }],
      tip: ["아래 칸을 누르고 들은 말을 쓴다. 띄어쓰기를 치면 말이 붙는다. 잘못 적으면 [되돌리기]를 누른다.", "[문장 끝]을 누르면 새 줄이 열린다. 두 문장까지 한다.", "자판 대신 펜으로 받아 적어도 된다.", "막힌 학생에게는 “앞말만 보고 하나 말해 볼까요?”라고 돕는다. 그래도 어려우면 옆 친구가 함께 말한다."] },
    { id: "round2", name: "두 번째 판: 생일잔치 안내", min: 6, view: <Page title="우리 반 생일잔치 안내입니다."><Round2 /></Page>,
      say: ["이번에는 안내하는 글이에요. 언제, 어디서, 준비물은 무엇인지가 꼭 들어가야 해요. ‘몰라요’는 이번에도 안 돼요. 뒷자리부터 갈게요.", "(셋이 다 나오면 [완성]을 누른다.) 다 같이 읽어 봐요. 진짜 안내 같죠?"],
      expect: [{ q: "“언제 하는지 모르는데요?”", a: "“몰라도 이어야 해요. 그럴듯하게요.”" }],
      tip: ["언제, 어디서, 준비물이 나오면 위의 단추를 눌러 불을 켠다. 셋이 켜지면 [완성]을 누를 수 있다.", "막혔을 때 쓸 글: “수요일 3교시에 우리 교실에서 합니다. 준비물은 선물과 풍선입니다. 모두 함께 축하해 주세요.”", "적은 말은 7장과 8장에서 다시 쓴다. 이 컴퓨터에 반별로 남으니, 연습한 말은 수업 전에 [처음부터]로 지운다."] },
    { id: "guess", name: "누가 알려 줬나", min: 3, view: <Page title="이 말, 누가 알려 줬나?"><Guessed /></Page>,
      say: ["처음에 받은 말은 ‘우리 반 생일잔치 안내입니다’뿐이었어요. 언제 하는지는 누가 알려 줬나요? 아무도 안 알려 줬죠.", "활동지를 나눠 줄게요. 이름을 쓰고, 우리가 채운 말을 1번에 두 개 써요. 다 쓴 사람 세 명이 나와서 눌러 볼까요?", "그럼 이 말을 한 친구는 거짓말을 한 걸까요?"],
      expect: [{ q: "“아니요, 하라고 해서 했어요.”", a: "“맞아요. 속일 마음이 없어도 틀린 안내가 나올 수 있어요.”" }],
      tip: ["우리가 채운 말: 언제, 어디서, 준비물. 처음에 받은 말: 우리, 반, 생일잔치, 안내입니다.", "[해설 보기]를 켜면 우리가 채운 말이 노랗게 된다.", "활동지는 이 장에서 처음 나눠 준다."] },
    { id: "card", name: "진짜 안내 카드", min: 4, view: <NoticeCheck />,
      say: ["진짜 안내 카드가 여기 있어요. 한 명이 나와서 열어 주세요. 다 같이 읽어 볼까요?", "우리가 채운 말과 같은 것이 있나요? 같으면 동그라미, 다르면 엑스를 팔로 크게 만들어 봐요."],
      expect: [{ q: "“우리 교실은 맞았어요!”", a: "“와, 맞았네요. 알고 말했나요, 맞아떨어졌나요?”" }],
      tip: ["말을 누르고 [같음]이나 [다름]을 누른다. 한 번 더 누르면 지워진다.", "카드의 내용: 금요일 5교시, 우리 교실, 축하 편지.", "6장에서 펜으로 받아 적은 반은 안내 카드만 열고 말로 견준다.", "[우리 반 안내로 바꾸기]로 진짜 우리 반 일을 넣을 수 있다. 화면을 새로 고치면 예시로 돌아가니 수업 바로 전에 넣는다."] },
    { id: "s1", name: "다음 말을 고른다", min: 2, steps: 1, view: <Page title="“오늘 점심에는” 다음에 올 말은?"><Vote id="likely" options={["밥을", "구름을", "책상을"]} size={72} /><Step n={1}><div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "24px 34px" }}><T size={56} b>AI는 글을 아주 많이 배워서 다음 말을 고른다.</T></div></Step></Page>,
      say: ["다음에 올 것 같은 말에 손을 들어 봐요. 왜 1번이 많을까요? 많이 들어 본 말이라서 그래요.", "([다음]을 누른다.) AI도 비슷해요. 글을 아주 많이 배우고, 다음에 올 것 같은 말을 하나씩 골라요. 활동지 2번 첫 줄에서 맞는 말에 동그라미를 쳐요."],
      expect: [{ q: "“그럼 AI도 우리랑 똑같아요?”", a: "“이 부분만 닮았어요. AI는 계산을 해서 골라요.”" }], tip: ["활동지 2번의 첫 줄에 동그라미를 친다. 답은 ‘다음 말’이다."] },
    { id: "s2", name: "몰라도 말한다", min: 2, steps: 1, view: <Page title="모르는 문제가 나오면?"><Row gap={40} style={{ flex: 1, maxHeight: 520 }}><Flap id="z" label="비워 두면?" size={72} style={{ flex: 1 }}><span style={{ display: "block" }}><span style={{ display: "block", fontSize: 40, fontWeight: 500 }}>비워 두면</span>0점</span></Flap><Flap id="g" label="아무거나 찍으면?" size={72} style={{ flex: 1 }}><span style={{ display: "block" }}><span style={{ display: "block", fontSize: 40, fontWeight: 500 }}>아무거나 찍으면</span>맞을 수도 있다</span></Flap></Row><Step n={1}><div style={{ background: "#fff6d0", border: "2px solid #e4cd74", borderRadius: 8, padding: "34px 40px" }}><T size={60} b>그래서 AI는 몰라도 그럴듯하게 말할 때가 있다.</T></div></Step></Page>,
      say: ["시험에서 모르는 문제가 나왔어요. 비워 두면 몇 점일까요? 아무거나 찍으면요? (덮개를 연다.)", "([다음]을 누른다.) AI도 배울 때 찍으면 맞을 수도 있었어요. 그래서 모른다고 하지 않고 그럴듯하게 말할 때가 있어요.", "우리 놀이에서 ‘몰라요’를 못 하게 한 까닭이 이거예요. 활동지 2번 둘째 줄에도 동그라미를 쳐요."],
      expect: [{ q: "“AI는 모른다고 안 해요?”", a: "“모른다고 할 때도 있어요. 늘 그러지는 않아요.”" }], tip: ["활동지 2번의 둘째 줄에 동그라미를 친다. 답은 ‘그럴듯하게’이다."] },
    { id: "name", name: "방금 찾은 것의 이름", min: 2, view: <Page title="짐작으로 채운 말" center><Named /></Page>,
      say: ["우리가 넣은 요일과 준비물처럼, 아무도 안 알려 줬는데 그럴듯해서 넣은 말을 ‘짐작으로 채운 말’이라고 불러요. 다 같이 말해 볼까요?", "([처음 고른 것 보기]를 누른다.) 못 찾은 자료 두 개도 3번처럼 진짜 있을 것 같은 이름을 이어 쓴 것일 수 있어요. 정말 없는지는 아직 몰라요. 찾는 법은 9차시에 배워요."],
      expect: [{ q: "“짐작은 나쁜 거예요?”", a: "“아니요. 짐작인 줄 알고 확인하면 괜찮아요.”" }], tip: ["짐작: 잘 모르지만 그럴 것 같다고 생각하는 것.", "못 찾은 자료가 몇 번인지는 여기서도 말하지 않는다."] },
    { id: "find", name: "하늘이 기사에서 찾기", min: 6, view: <Page title="기사에서 짐작 세 군데 찾기" sample>
      <Row gap={36} align="center"><Col gap={20}><Bubble who="하늘" size={60}>도서관 기사 써 줘.</Bubble><T size={48}>하늘이가 AI에게 해 준 말은 이것뿐이다.</T></Col><div style={{ width: 600 }}><Timer id="w" sec={240} size={84} /></div></Row>
      <Spot id="j" size={52} lines={[
        [a0, { id: "t", t: "도서관에는", hit: false, why: "하늘이가 부탁에 쓴 말이다." }, a1, { id: "n", t: "책이 5만 권", hit: true, why: "몇 권인지 말해 준 적이 없다." }, a2.replace(/\s+$/, "")],
        [{ id: "p", t: "하루에 200명이", hit: true, why: "몇 명이 오는지 말해 준 적이 없다." }, a3.replace(/\s+$/, "")],
        [{ id: "f", t: "3층에 있어", hit: true, why: "말해 준 적이 없다. 진짜는 1층이다." }, a4]]} /></Page>,
      say: ["하늘이가 AI에게 해 준 말은 “도서관 기사 써 줘”뿐이에요. 그런데 기사에는 다른 말이 많아요.", "활동지 3번이에요. 짐작으로 채운 말 세 군데에 동그라미를 쳐요. 그리고 하늘이가 미리 말해 줬으면 좋았을 말을 한 문장 써요. 4분 줄게요.", "(4분 뒤) 세 명이 나와서 눌러 볼까요?"],
      expect: [{ q: "“도서관이 1층인 건 하늘이도 알잖아요.”", a: "“맞아요. 그런데 AI에게는 말해 주지 않았어요.”" }, { q: "“하늘이도 몇 권인지 모르면요?”", a: "“‘몇 권인지는 나도 몰라’라고 말해 주면 돼요.”" }],
      tip: ["답: 책이 5만 권, 하루에 200명, 3층에 있어.", "‘전망이 좋습니다’나 ‘우리 학교’를 고른 학생도 틀리지 않았다. 하늘이가 말해 준 적이 없다. 화면에서는 누를 수 없으니 말로 받아 준다.", "먼저 끝난 학생은 활동지 맨 아래 칸에 우리 반 문장을 그림으로 그린다.", "예시: “하루에 몇 명 오는지는 나도 몰라.” “책이 몇 권인지는 나도 몰라.” “숫자는 넣지 마.”", "누른 말의 해설은 [해설 보기]를 켜면 나온다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>AI가 술술 말해도<br />나는 (<Blank w={620} />)을(를) 해 본다.</>} extra={<Memo id="x" h={150} size={48} label="들은 답" />} next="도윤이가 책 찾기 화면을 두 개 만들었다. 직접 눌러 본다." />,
      say: ["AI가 술술 말할 때 나는 무엇을 해 볼까요? 활동지 4번 빈칸에 내가 할 일을 써요. 두 명만 읽어 줘요.", "활동지를 걷을게요.", "([다음]을 눌러 다음 시간 이야기를 보여 준다.)"], expect: [{ q: "“안 믿기”", a: "“무엇을 보면 믿어도 되는지 알 수 있을까요? 그것을 써 봐요.”" }], tip: ["예시 답: 짐작인지 살펴보기, 누가 알려 줬는지 보기.", "한 번 더 넘기면 다음 시간 이야기가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필, 넘길 공이나 지우개 하나. 활동지는 7장에서 나눠 준다. 먼저 주면 3장과 7장의 답이 보인다.", "도구 한 장 여분. 1차시에 빠진 학생에게 주고 1번 줄에는 이름 ‘옆에 놓고 대어 보기’만 쓰게 한다.", "6장에 연습한 말이 있으면 [처음부터]로 지운다."] },
    { title: "활동지 답", items: ["2번: 다음 말 / 그럴듯하게", "3번: 책이 5만 권, 하루에 200명, 3층에 있어", "4번의 예: 짐작인지 살펴보기 / 누가 알려 줬는지 보기"] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 첫 번째 판을 한 문장만 한다(2분). 6, 7, 8장은 빼지 않는다.", "남으면 두 번째 판을 ‘몰라요’라고 말해도 되는 규칙으로 다시 한다. 안내가 어떻게 달라지는지 본다."] },
    { title: "말하기 어려운 학생이 있으면", items: ["“통과”를 쓸 수 있게 하거나 짝과 함께 말하게 한다. 앉은 채로 공만 넘겨도 된다."] },
    { title: "놀이와 AI가 다른 점(꼭 한 번 말한다)", items: ["놀이는 AI의 한 부분만 닮았다. AI는 한 마디보다 더 잘게 나눈 조각을 계산으로 고르고, 앞에 나온 긴 글을 함께 본다."] },
    { title: "쓰지 않을 말", items: ["“AI는 거짓말쟁이다”, “AI는 아무것도 모른다”."] },
    { title: "사실과 출처(확인일 2026-12-22)", items: ["언어 모델은 많은 글에서 다음 말을 맞히며 배운다. 드문 사실은 맞히기 어렵다. 맞힌 수만 세는 평가는 찍는 쪽에 유리하다. 모른다고 답하는 것도 가능하다(OpenAI, 2025-09-05): https://openai.com/index/why-language-models-hallucinate/"] },
    { title: "수업용으로 정한 값", items: ["막혔을 때 쓸 글(수요일 3교시, 우리 교실, 선물과 풍선)은 이 차시에서 정했다. 3차시 되살리기에서도 같은 값을 쓴다."] },
  ],
};
export default lesson;
