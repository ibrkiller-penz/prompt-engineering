import type { ReactNode } from "react";
import { Col, Cover, Exit, Flap, Page, Paper, Row, Step, Steps, T, Timer, Vote } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { MiniCount } from "../../highv2/widgets/mini-count";
import { CutChart, PullChart } from "../widgets/axis26";
import { Count80 } from "../widgets/count80";

const Q3 = ["어디서부터 그렸나?", "누구 중의 몇 명인가?", "누구에게 물었나?"];
function Two() {
  const [v, setV] = useBoard("two", [0, 0]);
  return <>{["1. 맞다", "2. 이상하다"].map((t, i) => <div key={t} style={{ background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: "12px 26px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 52, fontWeight: 700 }}>{t}<MiniCount label={t} value={v[i]} onChange={(n) => setV((p) => p.map((x, j) => (j === i ? n : x)))} /></div>)}</>;
}
function Asked() {
  return <Row gap={44} align="center" style={{ flex: 1 }}>
    <Col gap={36} style={{ justifyContent: "center" }}><T size={60} b>5학년 80명에게 물었다.<br />“지난주에 학교 도서관에<br />갔나요?”</T>
      <Row gap={24}>{[["갔다", "32명"], ["안 갔다", "48명"]].map(([a, b], i) => <Step key={a} n={i + 1} style={{ flex: 1 }}><Paper style={{ textAlign: "center", padding: "22px 0" }}><p style={{ fontSize: 54 }}>{a}</p><p style={{ fontSize: 124, fontWeight: 700, lineHeight: 1.15 }}>{b}</p></Paper></Step>)}</Row></Col>
    <Step n={3} style={{ flex: "0 0 800px" }}><div style={{ background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 8, padding: "26px 36px", fontSize: 54, lineHeight: 1.75 }}><b>안 간 48명의 까닭</b>{[["놀 시간이 모자라서", 24], ["읽고 싶은 책이 없어서", 12], ["멀어서", 8], ["기타", 4]].map(([a, b]) => <p key={a} style={{ display: "flex", justifyContent: "space-between" }}>{a}<b>{b}명</b></p>)}</div></Step></Row>;
}
function Stand() {
  const s = useStep();
  const L = ["초등학생은 일어서기", "5학년이 아니면 앉기", "하늘이네 학교가 아니면 앉기"];
  return <Col gap={26}><Paper tone="yellow" style={{ textAlign: "center" }}><T size={58} b>“<span style={{ background: s > 3 ? "#ffb3a3" : undefined }}>초등학생은</span> 놀 시간이 모자라<br />도서관에 안 간다.”</T></Paper>
    <Row gap={30} style={{ flex: 1 }}><Col gap={18}>{L.map((t, i) => <Step key={t} n={i + 1}><p style={{ background: "#fff", borderLeft: "16px solid var(--unit)", padding: "18px 28px", fontSize: 54, fontWeight: 700 }}>{i + 1}. {t}</p></Step>)}</Col>
      <Step n={4} style={{ width: 700 }}><div style={{ height: "100%", background: "#17402f", color: "#fff", borderRadius: 10, display: "grid", placeItems: "center", textAlign: "center", fontSize: 58, fontWeight: 700, lineHeight: 1.45 }}><span>하늘이는 한 학교<br />5학년에게만 물었다.</span></div></Step></Row></Col>;
}
function Fix() {
  const [k, setK] = useBoard("k", false);
  const F: [string, ReactNode][] = [["동화책을 역사책보다 두 배나 많이 빌렸다.", "동화책을 역사책보다 8권 더 많이 빌렸다."], ["5학년의 절반은 놀 시간이 모자라 안 간다.", "안 간 48명 중 24명은 놀 시간이 모자랐다."], ["초등학생은 놀 시간이 모자라 안 간다.", "우리 학교 5학년 80명에게 물었다. 안 간 48명 중 24명은 놀 시간이 모자랐다."]];
  return <Row gap={36} style={{ flex: 1 }}><Col gap={18}>{F.map(([a, b], i) => <div key={i} style={{ flex: 1, background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: "8px 28px", display: "flex", gap: 22, alignItems: "center", fontSize: 48 }}><b style={{ fontSize: 56, color: "var(--unit)" }}>{"㉠㉡㉢"[i]}</b><p style={{ fontSize: 48, fontWeight: 500, lineHeight: 1.35 }}>{a}{k && <b style={{ display: "block", color: "#1b7355" }}>{b}</b>}</p></div>)}</Col>
    <Col flex="0 0 580px" gap={30} style={{ justifyContent: "center" }}><Timer id="w" sec={300} size={150} cues={[{ left: 60, text: "짝과 바꿔 읽기" }]} /><button type="button" onClick={() => setK(!k)} style={{ minHeight: 90, fontSize: 44, fontWeight: 700, border: "4px solid #1d2b24", borderRadius: 10, background: k ? "#ffe27a" : "#fff" }}>{k ? "보기 가리기" : "다 쓰고 보기"}</button></Col></Row>;
}

const lesson: Lesson = {
  n: 10,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={10} unit="따지기" title={<>숫자는 맞는데<br />말이 이상하다</>} ask="이 숫자로 이렇게 말해도 될까?" img="count-kids" alt="복도에서 종이판을 든 하늘이가 묻고, 한 친구는 머리를 긁적이고 도윤이는 뛰어간다" />,
      say: ["(여는 글을 읽고 [다음]을 누른다.) 오늘은 까치발 든 숫자를 찾아요.", "그림을 봐요. 하늘이가 복도에서 친구들에게 무언가 묻고 있어요. 뛰어가 버리는 친구도 있네요. 무엇을 물었는지는 조금 뒤에 나와요."], tip: ["까치발을 한번 들어 보게 해도 좋다. 4장의 그래프에서 다시 떠올린다."] },
    { id: "review", name: "지난 시간 되살리기", min: 3, view: <Page title="빈칸에 들어갈 말은?"><Col gap={36} style={{ justifyContent: "center" }}>{[["자료에 같은 말이 있다", "확인함: 쓴다"], ["자료와 말이 다르다", "내용이 다름: 고친다"], ["자료가 안 나온다", "찾지 못함: 뺀다"]].map(([a, b], i) => <Row key={a} gap={30} align="center"><T size={56} b style={{ flex: "0 0 760px" }}>{a}</T><Flap id={`r${i}`} label="?" size={58} minH={160} style={{ flex: 1 }}><b>{b}</b></Flap></Row>)}</Col></Page>,
      say: ["지난 시간의 몸짓을 기억하나요? 제가 읽으면 몸으로 보여 주고 이름을 외쳐요.", "“자료에 같은 말이 있다!” (기다린다. 덮개를 연다.) 그러면 쓸까요, 고칠까요, 뺄까요?", "찾지 못한 자료는 거짓말이라는 뜻이었나요? 아니지요. 쓸 수 없다는 뜻이었어요."],
      expect: [{ q: "이름을 잊어버렸다", a: "“괜찮아요. 몸짓만 먼저 해 봐요. 두 팔로 동그라미!”" }], tip: ["답: 확인함과 쓴다, 내용이 다름과 고친다, 찾지 못함과 뺀다.", "몸짓: 두 팔 동그라미, 한 손 높이, 두 팔 엇갈리기."] },
    { id: "graph", name: "두 배나 많이", min: 3, view: <Page title="“두 배나 많이 빌렸다!”" sample><Row gap={44} align="center" style={{ flex: 1 }}><CutChart w={860} h={720} /><Col gap={34}><T size={54}>지난달 5학년이 빌린 책이다.<br />AI가 이 그래프를 보고 말했다.</T><Paper tone="yellow"><T size={54} b>“동화책을 역사책보다<br />두 배나 많이 빌렸다.”</T></Paper><Two /></Col></Row></Page>,
      say: ["하늘이가 도서관 선생님께 받은 숫자로, 선생님과 함께 AI에게 그래프를 부탁했어요. AI가 이렇게 말했어요. 함께 읽어요.", "한 팔을 들어 동화 막대만큼, 다른 팔은 역사 막대만큼 만들어 봐요. 정말 두 배 같나요?", "맞는 말이면 손가락 하나, 이상하면 둘을 들어요. 까닭은 다음 장에서 찾아요.", "(이 장이 끝나면) 활동지를 나눠 줄게요. 이름을 쓰고 반으로 접어 둬요. 조금 뒤에 펴요."],
      expect: [{ q: "“맨 밑이 0이 아니에요!”", a: "“오, 좋은 눈이에요! 그게 왜 중요할까요? 곧 끌어내려 봐요.”" }],
      tip: ["그래프는 10에서 시작한다. 막대가 16칸과 8칸이라 두 배로 보인다. 아직 알려 주지 않는다.", "빌린 책을 만화까지 다 보여 달라고 하면 교사 메모의 다섯 가지 수를 읽어 준다."] },
    { id: "pull", name: "그래프 내리기", min: 5, view: <Page title="바닥을 0까지 내려 보자" sample><PullChart /></Page>,
      say: ["그래프가 까치발을 들고 있어요. 발뒤꿈치를 내려 줄 사람? 한 명이 나와서 [한 칸 내리기]를 눌러요. 나머지는 함께 세어요. 9, 8, 7!", "앉은 친구는 까치발로 서 있다가, 한 칸 내려갈 때마다 발뒤꿈치를 조금씩 내려요.", "0이 됐어요. 동화는 몇 권, 역사는 몇 권이지요? 두 배인가요? 몇 권 더 많은지 손가락으로 보여 줘요. 활동지 2번부터는 뒤로 접어 둬요. 나중에 펴요. 1번 첫 줄에 써요."],
      expect: [{ q: "“그래프가 거짓말했어요.”", a: "“숫자는 맞아요. 바닥이 0이 아니라서 크게 달라 보인 거예요. 그래서 어디서부터 그렸는지 먼저 봐요.”" }],
      tip: ["답: 26권과 18권. 두 배가 되려면 36권이어야 한다. 8권 더 많다.", "왼쪽 까만 손잡이를 끌어내려도 된다. 중간에 오른쪽 흰 칸을 누르면 어떻게 보이는지 나온다.", "서 있기 어려운 아이는 손을 들었다가 내린다."] },
    { id: "asked", name: "하늘이가 물어봤다", min: 3, steps: 3, view: <Page title="왜 도서관에 잘 안 갈까?" sample><Asked /></Page>,
      say: ["처음에 본 그림을 떠올려요. 하늘이가 복도에서 묻고 있었지요? 뛰어가 버리는 친구도 있었지만 끝까지 물어서 80명의 답을 모았어요. 무엇을 물었는지 함께 읽어요.", "([다음]을 두 번 누른다.) 간 사람이 몇 명, 안 간 사람이 몇 명인가요? 더하면 80명이 맞나요?", "([다음]을 누른다.) 안 간 48명에게는 까닭도 물었어요. 가장 많은 까닭은 무엇인가요?"],
      expect: [{ q: "“저도 놀 시간이 없어요.”", a: "“그럴 수 있지요. 이건 하늘이네 학교 숫자예요. 우리 학교는 물어봐야 알아요.”" }],
      tip: ["32와 48을 더하면 80. 24, 12, 8, 4를 더하면 48.", "안 간 아이를 나무라지 않는다. 누가 갔는지 우리 반에 묻지 않는다."] },
    { id: "count", name: "80명 세기", min: 5, view: <Page title="24명은 누구의 절반일까?" sample><Count80 /></Page>,
      say: ["사람 그림이 80명이에요. 하늘이네 5학년이 다 모였어요. 한 명씩 나와서 단추를 눌러 줘요.", "1번을 눌러요. 노란 칸은 안 간 사람, 48명이에요. 2번을 눌러요. 보라색은 놀 시간이 모자란 사람, 24명이에요.", "[48명만]을 누르고 [절반 금 긋기]를 눌러요. 보라색이 금까지 꽉 찼나요? 이번에는 [80명 다]를 누르고 금을 그어요. 어떤가요?", "같은 24명인데 누구 중에서 보느냐에 따라 절반이기도 하고 아니기도 해요. 활동지 1번 둘째 줄에 두 수를 써요."],
      expect: [{ q: "“둘 다 24명인데 왜 달라요?”", a: "“피자 두 조각을 생각해 봐요. 네 조각 피자에서는 절반인데, 여덟 조각 피자에서도 절반일까요?”" }],
      tip: ["답: 48명의 절반은 24명, 80명의 절반은 40명이다.", "네 명이 차례로 나와 하나씩 누른다. 앞 단추를 눌러야 다음 단추가 켜진다. 세로 한 줄은 8명이다."] },
    { id: "say", name: "바른 말 고르기", min: 3, view: <Page title="하늘이는 어떻게 말해야 할까?" sample><T size={52}>누구 중의 24명인지 말해 주는 문장을 고른다.</T><Vote id="s" size={52} answer={1} options={[<>5학년의 절반은<br />놀 시간이 모자란다</>, <>안 간 48명 중 24명은<br />놀 시간이 모자란다</>]} why="24명은 안 간 48명 중의 24명이다." /></Page>,
      say: ["두 문장을 함께 읽어요. 1번이 맞으면 왼쪽 벽을, 2번이 맞으면 오른쪽 벽을 봐요. 하나, 둘, 셋!", "왜 그쪽인가요? 보라색 사람들을 떠올리며 말해 줘요. (두 명을 듣고 [답 보기]를 누른다.)"],
      expect: [{ q: "“1번도 절반이니까 맞잖아요.”", a: "“5학년은 모두 몇 명이지요? 80명의 절반은 몇 명일까요?”" }], tip: ["답: 2번. 1번은 80명의 절반이라는 말이 되므로 틀렸다."] },
    { id: "who", name: "일어서고 앉기", min: 4, steps: 4, view: <Page title="누구에게 물었나" sample><Stand /></Page>,
      say: ["AI가 이런 말도 했어요. “초등학생은 놀 시간이 모자라 도서관에 안 간다.” 여러분도 초등학생이지요?", "([다음]을 누르며 한 줄씩 읽는다.) 초등학생은 모두 일어서요! 5학년이 아니면 앉아요. 하늘이네 학교가 아니면 앉아요.", "누가 서 있나요? 아무도 없네요! 하늘이는 우리에게 물어본 적이 없어요. 그런데 ‘초등학생은’이라고 말하면 우리까지 들어가 버려요. ([다음]을 누른다.)"],
      expect: [{ q: "“저도 진짜 놀 시간이 모자라요.”", a: "“그렇군요. 그런데 하늘이가 물어봐서 안 걸까요? 안 물어봤으면 아직 몰라요.”" }],
      tip: ["답: 하늘이는 한 학교 5학년 80명에게만 물었다. 그래서 ‘초등학생은’이라고 하면 안 된다.", "6학년 반이면 두 번째에 모두 앉는다. 그대로 세 번째까지 읽는다.", "일어서기 어려운 아이는 손을 들었다가 내린다. 이 문장은 11차시에 다시 나온다."] },
    { id: "name", name: "숫자에게 묻는 세 질문", min: 2, steps: 3, view: <Page title="숫자에게 묻는 세 질문"><Col style={{ justifyContent: "center" }}><Steps items={Q3.map((q, i) => <span key={q}>{q}<span style={{ display: "block", fontSize: 46, fontWeight: 400, color: "#3f5248" }}>{["까치발 든 그래프", "사람 그림 80명", "일어서고 앉기"][i]}에서 물었다.</span></span>)} size={80} /></Col></Page>,
      say: ["오늘 숫자에게 세 가지를 물었어요. 손가락을 하나씩 펴며 따라 해요. ([다음]을 누르며 읽는다.)", "어디서부터 그렸나, 누구 중의 몇 명인가, 누구에게 물었나! 이번에는 눈을 감고 한 번 더 해 봐요."],
      expect: [{ q: "“세 개를 다 물어야 해요?”", a: "“이상하다 싶은 것부터 하나만 물어도 좋아요.”" }], tip: ["① 까치발 그래프, ② 사람 그림 80명, ③ 일어서고 앉기를 떠올리게 한다."] },
    { id: "write", name: "활동지 쓰기", min: 6, view: <Page title="이상한 말을 고치자" sample><Fix /></Page>,
      say: ["접어 둔 곳을 펴요. 활동지 2번에서 이상한 말과 질문을 줄로 이어요. 3번에서는 하나만 골라 바르게 고쳐 써요. 한 문장이면 돼요.", "5분이에요. ([시작]을 누른다.) 숫자는 활동지 맨 위 상자에 있어요."],
      expect: [{ q: "“어떻게 고쳐요?”", a: "“이상한 낱말 하나만 찾아요. ‘두 배’ 대신 무엇이라고 할까요?”" }, { q: "“5학년은 안 간다.”(㉢)", a: "“5학년이 모두 그렇게 말했나요? 몇 명이었지요?”" }],
      tip: ["선 잇기 답: ㉠은 ‘어디서부터 그렸나’, ㉡은 ‘누구 중의 몇 명인가’, ㉢은 ‘누구에게 물었나’.", "봐줄 기준: ㉠은 ‘두 배’가 없다. ㉡은 ‘48명 중’이나 ‘안 간 친구 중’이 있다. ㉢은 누구에게 물었는지(5학년 80명)와 몇 명인지(48명 중 24명)가 다 있다.", "[다 쓰고 보기]는 다 쓴 뒤에 누른다. 표현이 달라도 된다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 5, steps: 2, view: <Exit q={<>광고: “친구들의 절반이 이 과자를 좋아해요!”<br />세 질문 가운데 무엇을 물어볼까?</>} after="숫자를 보면 누구 이야기인지 묻는다." next="엉뚱한 공을 가져온 친구를 만난다." />,
      say: ["먼저 고친 문장을 두 명이 읽어 줄래요? 듣는 친구는 몇 번 질문을 썼는지 손가락으로 들어요.", "활동지 4번이에요. 과자 광고를 보고 물어볼 말을 하나 써요. (1분 뒤 한두 명을 듣는다.)", "([다음]을 눌러 함께 읽는다. 한 번 더 누른다.) 다음 시간에는 연극을 해요. 대본을 읽고 싶은 사람은 말해 주세요. 활동지는 걷을게요."],
      expect: [{ q: "예시 답", a: "“누구에게 물었어요?” “몇 명 중의 절반이에요?”" }], tip: ["광고는 수업용으로 만든 말이다. 두 질문 모두 좋은 답이다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 연필. 활동지는 3장 끝에 나눠 준다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장(바른 말 고르기)을 손가락으로만 하고 넘어간다.", "남으면 만화 22권과 시 14권으로 “몇 권 더 많을까?”를 짝과 묻는다. 답: 8권."] },
    { title: "앉아서 하는 방법", items: ["까치발과 일어서기는 손을 들었다 내리는 것으로 바꾼다. 단추는 아이가 말하고 교사가 누른다."] },
    { title: "자주 나오는 오해", items: ["“0에서 시작하지 않은 그래프는 다 나쁘다.” 달라진 것을 자세히 보려고 그렇게 그리기도 한다. 막대는 길이로 견주니 바닥을 꼭 본다.", "“80명이면 많으니까 초등학생이라고 해도 된다.” 몇 명인지와 누구에게 물었는지는 다른 질문이다."] },
    { title: "숫자 확인표(수업용으로 만든 값)", items: ["지난달 5학년이 빌린 책: 동화 26, 만화 22, 과학 20, 역사 18, 시 14. 모두 100권.", "26에서 18을 빼면 8. 10에서 시작하면 16칸과 8칸이라 두 배로 보인다. 18의 두 배는 36.", "80명 = 간 32명 + 안 간 48명. 안 간 까닭 24 + 12 + 8 + 4 = 48명."] },
    { title: "활동지 예시 답", items: ["1번: 8권 / 24명, 40명.", "2번: ㉠은 ‘어디서부터 그렸나?’, ㉡은 ‘누구 중의 몇 명인가?’, ㉢은 ‘누구에게 물었나?’.", "3번 ㉠: 동화책을 역사책보다 8권 더 많이 빌렸다.", "3번 ㉡: 도서관에 안 간 48명 중 24명은 놀 시간이 모자라다고 했다.", "3번 ㉢: 우리 학교 5학년 80명에게 물었더니, 안 간 48명 중 24명이 놀 시간이 모자라다고 했다.", "4번: 누구에게 물었어요?"] },
    { title: "조심할 점", items: ["우리 반 아이가 도서관에 갔는지 묻거나 세지 않는다. 새 책을 사 달라는 이야기로 넓히지 않는다."] },
    { title: "사실 확인", items: ["모두 수업용으로 정한 숫자다. 바깥 사실은 쓰지 않았다. 확인일 2026-12-23."] },
  ],
};
export default lesson;
