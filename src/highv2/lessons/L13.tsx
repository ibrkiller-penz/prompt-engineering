import { Blank, Col, Flap, Hint, Page, Paper, Pic, Row, Step, T, Table, Timer, useFlap, type Cell } from "../kit";
import { useBoard, useStep } from "../store";
import type { Lesson } from "../types";
import { FlipBoard } from "../widgets/flip";
import { TopicStrip } from "../widgets/projects-ui";
import { Rounds, useRound } from "../widgets/rounds";
import { LABELS, Tag, TagBoard } from "../widgets/tags";
import { TopicPick } from "../widgets/topic-pick";

const FR = { id: "fridge", shared: true, rounds: ["까닭 없이", "좁아서", "전기 요금"], options: [{ n: 1, label: "큰 것으로 바꾼다" }, { n: 2, label: "그대로 쓴다" }] };
const FALT = "왼쪽은 좁은 주방에 꼭 맞게 들어간 작은 냉장고, 오른쪽은 넓은 새 주방에 놓인 같은 냉장고";
function Fridge1() {
  const [, setR] = useRound("fridge");
  const [open] = useFlap("why");
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={28} flex="0 0 760px" style={{ justifyContent: "center" }}><Pic src="small-fridge" alt={FALT} w={530} style={{ alignSelf: "flex-start" }} />
      <T size={44}>지금 냉장고는 작다.<br />작은 것을 산 까닭은</T>
      <Flap id="why" label="처음에는 까닭 없이 정한다. 누르면 까닭이 나온다" size={40} minH={150} onOpen={() => setR(1)}><b style={{ fontSize: 72 }}>“주방이 좁아서”</b></Flap></Col>
    <Col gap={20} style={{ justifyContent: "center" }}><Rounds {...FR} show={open ? [0, 1] : [0]} size={42} barH={300} /></Col>
  </Row>;
}
const Fridge2 = () => <Row gap={44} style={{ flex: 1 }}>
  <Col gap={28} flex="0 0 760px" style={{ justifyContent: "center" }}><Pic src="small-fridge" alt={FALT} w={530} style={{ alignSelf: "flex-start" }} />
    <T size={44}>같은 냉장고다.<br />작은 것을 산 까닭이 이것이었다면?</T><Paper tone="yellow" style={{ textAlign: "center" }}><b style={{ fontSize: 72 }}>“전기 요금 때문에”</b></Paper></Col>
  <Col gap={20} style={{ justifyContent: "center" }}><Rounds {...FR} show={[1, 2]} init={2} size={42} barH={300} /></Col>
</Row>;
function Missing() {
  const [k, setK] = useBoard("k", 0);
  const rows = [["쓴 도구", "학교가 허용한 AI"], ["쓴 곳", "개요, 머리말, 설문 문항, 설문 숫자로 문장 만들기, 결론 점검"], ["AI가 한 일", "개요 초안과 머리말 쓰기, 내 말 되말하기, 문항 다듬기, 문장 세 개 만들기, 반대하는 까닭 말하기, 결론 써 보기(쓰지 않음)"]];
  const cell = { display: "grid", gridTemplateColumns: "400px 1fr", borderTop: "2px solid var(--rule)", fontSize: 40, lineHeight: 1.4 } as const;
  return <Row gap={36} style={{ flex: 1 }} align="center"><Col>
    <div style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 6 }}>
      {rows.map(([a, b]) => <div key={a} style={{ ...cell, minHeight: 112 }}><b style={{ background: "#d4e3da", padding: "18px 28px", display: "flex", alignItems: "center" }}>{a}</b><span style={{ padding: "18px 30px", alignSelf: "center", textWrap: "balance" }}>{b}</span></div>)}
      <button type="button" aria-label="넷째 칸" onClick={() => setK((k + 1) % 3)} style={{ ...cell, width: "100%", minHeight: 260, textAlign: "left", background: k ? "#fff6d0" : "#17402f", color: k ? "#1d2b24" : "#fff" }}>
        {k === 0 ? <b style={{ gridColumn: "1/3", alignSelf: "center", textAlign: "center", fontSize: 130, lineHeight: 1 }}>?</b> : <><b style={{ padding: "18px 28px", alignSelf: "center", fontSize: 44 }}>내가 확인하고 고친 일</b><span style={{ padding: "18px 30px", alignSelf: "center" }}>{k === 2 ? "탐구 질문을 정하고, 자료 다섯 개를 확인해 두 개를 빼고, AI의 문장을 숫자와 맞춰 고치고, 해석과 결론을 직접 썼다." : <span style={{ color: "#5b6e64" }}>한 번 더 누르면 내용이 나온다</span>}</span></>}
      </button>
    </div></Col><Pic src="name-line" alt="이름 칸 앞에서 펜을 든 지민" w={400} /></Row>;
}
function Narrow() {
  const s = useStep();
  return <Col gap={60} style={{ justifyContent: "center" }}>
    <p style={{ fontSize: 110, fontWeight: 700, lineHeight: 1.3 }}><span style={{ position: "relative", color: s ? "#5b6e64" : undefined }}>“고등학생은”{s > 0 && <i aria-hidden style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 14, background: "#c93a22" }} />}</span></p>
    {s > 0 ? <div style={{ borderLeft: "18px solid var(--unit)", paddingLeft: 44 }}><p style={{ fontSize: 42 }}>지민은 이렇게 줄였다.</p><p style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.35 }}>“설문에 답한<br />우리 학교 2학년 120명 가운데”</p></div> : <div style={{ height: 275 }}><p style={{ fontSize: 42 }}>처음 쓰려던 말</p></div>}
  </Col>;
}
const LINE = ["① 고른 것", "② 고른 까닭과 이름표", "③ 고르지 않은 것", "④ 아직 모르는 것", "⑤ 다시 볼 때"];
const D1 = "결론을 설문에 답한 2학년 120명으로 줄인다", D2 = "답한 사람이 모두 우리 학교 2학년이다 (확인한 사실)";
const five = (v: Cell[]) => <Table id="five" size={42} widths={["500px", "auto"]} rows={LINE.map((l, i) => [<b key={l} style={{ display: "flex", alignItems: "center", minHeight: 104 }}>{l}</b>, v[i]])} />;
function Labels() {
  const s = useStep();
  return <Col gap={28} style={{ justifyContent: "center" }}>{LABELS.slice(0, 4).map((l, i) => <div key={l.t} style={{ display: "grid", gridTemplateColumns: "640px 1fr", alignItems: "center", gap: 40, minHeight: 130, visibility: s >= i ? "visible" : "hidden" }}><span style={{ justifySelf: "start" }}><Tag i={i} size={66} /></span><T size={54}>{l.d}</T></div>)}</Col>;
}
const Tags1 = () => <TagBoard shown={useStep() + 1} />;
const Tags2 = () => <TagBoard two shown={useStep() + 5} />;

const lesson: Lesson = {
  n: 13,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <div className="hv-cover"><div className="hv-cover-t"><p className="hv-cover-u">13차시, 남기기</p><h1>이유에 이름표 붙이기</h1><p className="hv-cover-q">상황이 바뀌면 결정도 바뀔까?</p></div><Pic src="small-fridge" alt="좁은 주방 틈에 꼭 맞게 들어간 작은 민트색 냉장고" w={560} style={{ height: 747, objectFit: "cover", objectPosition: "left center" }} /></div>,
      say: ["오늘은 냉장고 이야기로 시작합니다. 그 전에 지난주에 한 것 하나만 떠올려 봅시다."], tip: ["오늘 할 일은 하나다. 무엇을 정했으면 ‘왜 그렇게 정했는지’를 종류별로 적어 둔다. 그래야 나중에 상황이 바뀌었을 때 다시 볼지 말지 안다.", "차시 이름의 뜻은 아직 설명하지 않는다.", "지난 이야기: 지민은 결론을 직접 쓰기로 했다(12차시). 오늘은 결론에서 누구까지 말할지 정한다."] },
    { id: "review", name: "지난주 되살리기: 빠진 칸 하나", min: 3, view: <Page title="지민의 사용 표시문, 어느 칸이 비었을까?" sample><Missing /></Page>,
      say: ["지난주에 지민이 쓴 표시문이에요. AI를 어디에 어떻게 썼는지 밝히는 글이었죠.", "네 칸 가운데 하나가 비었어요. 무엇이 들어갈지 짝에게 20초 동안 말해 보세요."], expect: [{ q: "“언제 썼는지요.”", a: "“그것도 적으면 좋지요. 지난주 네 칸에는 무엇이 있었나요? 힌트는 지민이 한 일이에요.”" }],
      tip: ["짝과 말한 뒤 한 명에게 묻는다. 넷째 칸을 누르면 칸 이름이, 한 번 더 누르면 내용이 나온다. 세 번째 누르면 다시 덮인다.", "정답: 내가 확인하고 고친 일. 이 칸이 비면 읽는 사람은 지민이 무엇을 했는지 알 수 없다."] },
    { id: "fridge1", name: "작은 냉장고, 첫 번째", min: 3, view: <Page title="큰 집으로 이사한다. 냉장고를 바꿀까?"><Fridge1 /></Page>,
      say: ["작은 냉장고를 쓰던 집이 큰 집으로 이사합니다. 냉장고를 큰 것으로 바꿀까요, 그대로 쓸까요?", "왜 작은 것을 샀는지는 아직 모릅니다. 그냥 정해 봅시다. 1번 바꾼다, 2번 그대로 쓴다. 손가락으로 하나, 둘, 셋.", "(수를 적고 노란 덮개를 누른 뒤) 작은 것을 산 까닭이 나왔어요. 주방이 좁아서였네요. 다시 들어 볼까요? 하나, 둘, 셋."], expect: [{ q: "“돈이 없으면 못 바꾸죠.”", a: "“맞아요. 까닭이 하나 더 나왔네요. 그 말을 기억해 둡시다.”" }],
      tip: ["차례: ① 까닭 없이 손을 들고 +1, +5로 수를 적는다. ② 왼쪽 덮개를 누른다. 까닭이 나오고 적는 칸이 [좁아서]로 넘어간다. ③ 다시 손을 들고 수를 적는다.", "정답은 없다. 까닭이 “주방이 좁아서”라면 이사한 뒤 그 까닭이 사라진다. 바꿀지 다시 생각할 만하다."] },
    { id: "fridge2", name: "작은 냉장고, 두 번째", min: 2, view: <Page title="같은 냉장고, 다른 까닭"><Fridge2 /></Page>,
      say: ["이번에는 까닭만 바꿔 봅니다. 주방이 좁아서가 아니라 전기 요금 때문에 작은 것을 샀다면요? 다시 듭니다. 하나, 둘, 셋.", "(수를 적은 뒤) 냉장고도 같고 이사 가는 집도 같습니다. 그런데 손든 수가 달라졌나요? 무엇 때문일까요?", "오늘 배울 것이 이것입니다. 왜 그렇게 정했는지 알아야, 상황이 바뀌었을 때 다시 정할 수 있습니다."], expect: [{ q: "달라졌으면", a: "“까닭이 달라지니 답도 움직였네요.”" }, { q: "비슷하면", a: "“우리 반은 비슷하네요. 그대로 쓰겠다는 사람은 두 번 다 같은 까닭이었나요?” 결과를 억지로 맞추지 않는다." }],
      tip: ["앞 장의 “좁아서” 막대가 옅은 색으로 나란히 보인다.", "집이 커져도 전기 요금은 그대로 신경 쓰인다. 까닭이 남아 있으니 그대로 쓸 만하다."] },
    { id: "narrow", name: "지민이 정한 것", min: 2, steps: 1, view: <Page title="4월 19일, 지민의 결정" sample><Narrow /></Page>,
      say: ["이제 지민의 보고서로 갑니다. 지민은 결론을 ‘고등학생은’으로 시작하려고 했어요. 11차시에 AI와 생각이 갈렸던 그 문장입니다.", "(다음을 누르고) 지민은 이렇게 줄였습니다. 설문에 답한 120명까지만 말하기로 한 거예요. 왜 그랬을지 까닭 하나만 말해 볼 사람?"], expect: [{ q: "“120명한테만 물어봐서요.”", a: "“그게 첫 까닭이에요. 지민에게는 까닭이 여섯 개 있었습니다.”" }], tip: ["[다음]을 누르면 “고등학생은”에 가로줄이 그어지고 새 말이 나온다."] },
    { id: "labels", name: "이름표 네 장", min: 1, steps: 3, view: <Page title="이유에 붙일 이름표"><Labels /></Page>,
      say: ["이유에도 종류가 있습니다. 종류마다 이름표를 붙여 볼게요. 네 가지입니다.", "1번, 직접 확인한 것. 2번, 정해져 있어서 내가 못 바꾸는 것. 3번, 그럴 것 같다고 짐작한 것. 4번, 아직 알아보지 못한 것.", "번호를 같이 봐 두세요. 다음 화면에서 손가락으로 바로 씁니다."], tip: ["[다음]을 세 번 눌러 이름표를 한 장씩 연다. 뜻풀이를 길게 하지 않는다.", "냉장고로 말하면 이렇다. ‘주방 폭을 재 보니 60cm다’는 1번, ‘전세라서 주방을 못 고친다’는 2번, ‘큰 냉장고는 전기를 많이 먹을 것 같다’는 3번, ‘새집 주방이 얼마나 넓은지’는 4번이다. 학생이 헷갈려 하면 이 보기를 말해 준다."] },
    { id: "tags1", name: "이름표 붙이기", min: 6, steps: 3, view: <Page title="이 이유는 몇 번일까?" sample><Tags1 /></Page>,
      say: ["지민이 120명까지만 말하기로 한 이유를 하나씩 보여 줄게요. 몇 번 이름표인지 5초 생각하고 손가락으로 한꺼번에 듭니다.", "한 명이 나와서 이름표를 붙이고, 왜 그 번호인지 한 문장으로 말해 주세요.", "(네 장을 다 붙인 뒤) 맞는지 볼까요? (해설 보기를 누르고 이유를 하나씩 누른다)"], expect: [{ q: "“다른 학교 메뉴가 다른 건 사실이잖아요.”", a: "“메뉴는 찾아보면 확인할 수 있겠네요. 그럼 ‘결과도 다르다’는 어디서 봤나요?”" }, { q: "“3번과 4번이 같은 거 아니에요?”", a: "“짐작은 답을 하나 정해 본 거예요. 아직 모름은 답을 비워 둔 거고요.”" }],
      tip: ["[다음]을 누르면 이유가 한 장씩 나온다. 이유를 누르고 이름표를 누르면 붙는다. 이름표를 먼저 누르거나 끌어 놓아도 된다. 같은 이름표를 다시 누르면 떨어진다.", "해설은 까닭 듣기가 끝난 뒤 교사가 연다. 해설을 켠 뒤 이유를 누른다.", "네 장에 네 명이 나온다. 라 카드에서 멈춘다. “메뉴가 달라”라는 말이 사실처럼 들려서 답이 갈리기 쉽다.", "답: 가 2, 나 4, 다 1, 라 3.", "가르는 물음 세 개. 답이 갈리면 차례로 묻는다. ① “다시 세거나 찾아보면 지금 바로 맞는지 알 수 있나요?” 그렇다면 1번. ② “지민이 마음먹으면 바꿀 수 있나요?” 못 바꾸면 2번. ③ “답을 하나 정해서 말했나요, 비워 뒀나요?” 정해서 말했으면 3번, 비워 뒀으면 4번.", "다른 번호를 고른 학생도 까닭이 위 물음에 맞으면 받아 준다. 화면의 ‘다시 보기’는 틀렸다는 뜻이 아니라 한 번 더 이야기해 보자는 표시다."] },
    { id: "tags2", name: "두 장 더", min: 3, steps: 1, view: <Page title="이름표가 두 장 더 필요하다" sample><Tags2 /></Page>,
      say: ["지민에게는 이유가 두 개 더 있었어요. 그런데 네 장으로는 붙이기 어렵습니다. 이름표를 두 장 더 꺼낼게요.", "5번은 ‘나는 이것이 더 중요하다’는 이유입니다. 6번은 ‘전에 해 보니 그렇더라’는 이유예요.", "마를 봅시다. 자료를 찾으면 맞는지 틀리는지 알 수 있을까요? (듣고) 그럼 몇 번일까요? 손가락으로 듭니다.", "(다음을 누르고) 바는 몇 번일까요?", "활동지 1번 표에 여섯 개의 번호를 옮겨 적으세요."], expect: [{ q: "“그건 자기 생각이죠.”", a: "“그래서 이름표가 필요해요. 내 생각을 사실처럼 말하지 않으려고요.”" }],
      tip: ["시간이 모자라면 이 장을 건너뛴다. 그때는 다음 장에서 [이유 네 개만 쓰기]를 누르고 활동지 1번의 마, 바는 비운다.", "5번을 가르는 물음: “자료를 찾으면 맞고 틀림이 가려지나요?” 가려지지 않고 사람마다 다를 수 있으면 5번이다. 6번을 가르는 물음: “전에 직접 겪은 일에서 나온 이유인가요?”", "답: 마 5, 바 6. 바는 “그런 말을 들은 것은 사실”이라며 1번을 고르는 학생도 있다. 그 까닭이면 받아 준다. 화면도 1번을 맞음으로 본다.", "이름표에는 순위가 없다. 5번도 떳떳한 이유다. 사실인 척하지만 않으면 된다."] },
    { id: "flip", name: "결정 뒤집기", min: 9, view: <Page title="이런 일이 생겼다. 결정은 버틸까?" sample><FlipBoard /></Page>,
      say: ["아까 냉장고는 이사를 가니까 다시 생각했지요. 지민의 결정에도 그런 일이 생기면 어떻게 될까요?", "카드를 한 장 뒤집으면 상황이 하나 바뀝니다. 한 명 나와서 카드를 골라 주세요.", "나온 상황을 활동지 2번에 짧게 적으세요.", "모둠끼리 1분 동안 찾습니다. 여섯 이유 가운데 이 일 때문에 더는 결정을 받쳐 주지 못하는 이유가 무엇인가요?", "(1분 뒤) 한 명 나와서 그 이유를 눌러 주세요. 이제 다 같이 듭니다. 지민의 결정은 그대로 버틸까요, 바꿔야 할까요? 1번 버틴다, 2번 바꾼다.", "(양쪽 까닭을 한 명씩 듣고 해설을 누른다) 활동지 2번에 흔들리는 이유의 기호를 적고, 버틴다와 바꾼다 가운데 내 생각에 ○표 하세요. 다음 카드로 갑니다."],
      expect: [{ q: "ㄱ 카드. “그럼 ‘고등학생은’이라고 써도 돼요?”", a: "“이제 몇 학교에 물었죠? 두 학교 학생으로 고등학생 모두를 말할 수 있을까요?”" }, { q: "ㄴ 카드. “분량이 줄었으니 결정도 바꿔요.”", a: "“2쪽이라서 120명으로 줄였던 건가요? 그 이유가 사라져도 남는 이유를 세어 봅시다.”" }, { q: "ㄷ 카드. “선생님이 읽으면 메뉴 얘기를 더 써야죠.”", a: "“무엇을 앞에 쓸지는 바뀌겠네요. 그럼 누구까지 말할지도 바뀔까요?”" }],
      tip: ["활동지 2번에는 ㄱ, ㄴ, ㄷ 기호만 있다. 카드를 연 뒤 학생이 상황을 짧게 적는다(예: 다른 학교 90명의 답). 뒤집기 전에 내용을 말하지 않는다.", "한 장에 3분. ① 한 명이 카드를 누른다. ② 모둠이 1분 이야기한다(타이머). ③ 다른 학생이 나와 흔들리는 이유를 누른다. 기울고 흐려진다. 다시 누르면 돌아온다. ④ 손가락 1, 2를 들고 두 수를 적는다. ⑤ 양쪽 까닭을 한 명씩 듣고 [해설]을 누른다. ⑥ [다음 카드]를 누르면 이유가 제자리로 돌아온다.", "투표 수와 기울인 이유는 카드마다 남는다. 카드를 다시 누르면 볼 수 있다. [처음부터]를 누르면 모두 지워진다.", "ㄱ: 흔들리는 이유 다, 라. 바꿀 만하다. ㄴ: 흔들리는 이유 가. 버틴다. ㄷ: 정해 두지 않음. 갈리는 카드다.", "판단 기준은 하나다. 흔들린 이유가 이 결정을 받치는 가장 큰 이유인가. ㄱ은 가장 큰 이유 ‘다’가 흔들려서 바꿀 만하다. ㄴ은 ‘가’만 흔들리고 ‘다’는 그대로여서 버틴다. 학생 답이 예시와 달라도 “그 이유가 사라지면 남는 이유는 무엇인가요?”라고 되물어 까닭을 말하면 받아 준다.", "ㄷ은 맞고 틀림이 없다. “무엇이 바뀌고 무엇이 그대로인가요?”만 묻고, 양쪽 다 받아 준다.", "8장을 뺐으면 [이유 네 개만 쓰기]를 누른다. 시간이 모자라면 ㄷ 카드를 뺀다. 활동지 2번의 ㄷ 줄은 비워 둔다."] },
    { id: "five", name: "결정 다섯 줄", min: 3, view: <Page title="결정 다섯 줄" sample><Col style={{ justifyContent: "center" }}>{five([{ flap: "지민의 것 보기", v: D1 }, { flap: "지민의 것 보기", v: D2 }, "", "", ""])}</Col></Page>,
      say: ["방금 한 일을 종이에 남기는 방법이 있습니다. 다섯 줄만 쓰면 됩니다.", "① 무엇을 골랐나. ② 왜 골랐고 그 이유는 몇 번 이름표인가. ③ 고르지 않은 것은 무엇인가. ④ 아직 모르는 것은 무엇인가. ⑤ 어떤 일이 생기면 다시 볼 것인가.", "①과 ②는 지민이 써 두었어요. (두 칸을 눌러 연다) ⑤ 다시 볼 때는 방금 뒤집은 카드 같은 일입니다."], expect: [{ q: "“모든 결정을 이렇게 써요?”", a: "“간식 고를 때는 안 써도 되죠. 되돌리기 어렵거나 여럿에게 영향을 주는 결정에 씁니다.”" }], tip: ["①②의 덮개를 눌러 연다. ③④⑤는 다음 장에서 학생이 쓴다."] },
    { id: "write", name: "혼자 쓰기: 남은 세 줄", min: 7, view: <Page title="지민의 ③④⑤를 써 보자"><Row gap={56} align="center" style={{ flex: 1 }}><Col gap={34}>
      {["③ 고르지 않은 것과 그 까닭", "④ 아직 모르는 것", "⑤ 어떤 일이 생기면 다시 볼까"].map((t) => <div key={t} style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 6, padding: "20px 36px 30px" }}><T size={46} b>{t}</T><i aria-hidden style={{ display: "block", height: 56, borderBottom: "4px solid #8fa398" }} /></div>)}
      <Hint id="h" label="쓰기 도움 보기">⑤는 “~하면”으로 끝내 보세요.</Hint></Col><Timer id="w" sec={420} /></Row></Page>,
      say: ["이제 여러분이 지민이 되어 활동지 3번의 ③④⑤를 씁니다. ②에는 1번에서 붙인 이름표를 옮겨 적으세요. 혼자 씁니다.", "새로 지어내지 않아도 돼요. 오늘 본 이유 여섯 개와 카드 세 장 안에 쓸 거리가 다 있습니다. 7분입니다."], expect: [{ q: "“나중에”라고만 쓴 학생에게", a: "“무슨 일이 생기면요? 카드처럼 써 볼까요?”" }], tip: ["돌면서 ⑤를 먼저 본다.", "봐줄 때의 기준. ③은 버린 것과 그 까닭이 둘 다 있는가(예: ‘고등학생은’이라고 쓰기. 다른 학교에 묻지 않았다). ④는 알아보지 않은 것인가(예: 1학년과 3학년의 답). ⑤는 “~하면”으로 끝나는가(예: 다른 학교 자료를 얻으면).", "막힌 학생에게 읽어 줄 말: “③은 지민이 쓰려다 만 말이 뭐였죠?” “④는 이름표 4번이 붙은 이유를 보세요.” “⑤는 아까 카드 가운데 결정을 바꾸게 한 것을 떠올려 보세요.”"] },
    { id: "compare", name: "짝의 ⑤ 읽고 견주기", min: 2, view: <Page title="지민은 이렇게 썼다" sample><Col gap={24} style={{ justifyContent: "center" }}><T size={42} b>짝의 ⑤가 “~하면”으로 끝나면 ○. 아니면 “어떤 일이 생기면?” 하고 묻는다.</T>{five([D1, D2, { flap: "누르면 열린다", v: "“고등학생은”으로 쓰기. 다른 학교 자료가 없다" }, { flap: "누르면 열린다", v: "1학년과 3학년의 답" }, { flap: "누르면 열린다", v: "다른 학년이나 다른 학교의 자료를 얻으면" }])}</Col></Page>,
      say: ["짝과 바꿔서 ⑤만 읽으세요. ‘~하면’으로 끝나면 ○표, 아니면 ‘어떤 일이 생기면?’ 하고 한 번 물어 주세요. 1분입니다.", "(1분 뒤) 한 명만 ⑤를 읽어 주세요. 지민과 달라도 괜찮습니다. 그 일이 생겼을 때 정말 다시 볼 것 같으면 됩니다."], expect: [{ q: "“설문을 한 번 더 하면요.”", a: "“좋아요. 누구에게 더 하면 결정이 바뀔까요?”" }], tip: ["학생 답을 하나 들은 뒤 그 칸을 연다.", "지민과 글자가 달라도 된다. ③에 까닭이 있고 ⑤가 “~하면”으로 되어 있으면 잘 쓴 것이다."] },
    { id: "topic", name: "우리 모둠 주제 고르기", min: 3, view: <Page title="다음 주에 부탁할 일"><TopicPick /></Page>,
      say: ["다음 주부터 세 시간은 모둠이 작은 일 하나를 맡아서 합니다. 네 가지 가운데 하나를 고릅니다.", "모둠끼리 모여 2분 안에 하나 고르세요. 정했으면 한 명이 나와서 우리 모둠 칸의 글자를 눌러 주세요.", "그 주제를 고른 이유가 여섯 이름표 가운데 무엇인지도 한마디 해 봅시다."], expect: [{ q: "“재밌을 것 같아서요.”", a: "“그건 몇 번 이름표일까요?” (짐작이나 중요하게 여기는 것)" }],
      tip: ["위의 주제 카드를 누르면 커진다. 모둠 칸에서 가, 나, 다, 라를 누른다. 한 번 더 누르면 지워진다. 같은 주제를 여러 모둠이 골라도 된다.", "모둠 수를 먼저 맞춘다. 4명 기본, 20명은 5모둠, 30명은 8모둠.", "이 값은 지금 고른 반에 남고 14, 15, 16차시 화면에서 다시 쓴다.", "1분 30초에도 못 정하면 가위바위보로 정한다. 어느 주제든 하는 일은 같다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Page title="나가기 전 한 줄"><Row gap={48} style={{ flex: 1 }} align="center"><Col gap={34}>
      <T size={42}>요즘 내가 정한 것 하나와 그 까닭, 이름표를 써 보자.</T>
      <p className="hv-exit-q" style={{ fontSize: 54, padding: "34px 44px" }}>“나는 <Blank w={300} />로 정했다.<br />까닭은 <Blank w={380} /> (이름표).”</p>
      <Paper tone="yellow" title="보기" style={{ padding: "18px 34px" }}><p style={{ fontSize: 38 }}>나는 버스 대신 걷기로 정했다.<br />까닭은 버스가 자주 늦어서 (해 본 경험).</p></Paper>
      <Step n={1}><p className="hv-exit-a" style={{ fontSize: 46, lineHeight: 1.4, textWrap: "balance" }}>까닭을 남겨 두면,<br />상황이 바뀌었을 때 무엇부터 볼지 안다.</p></Step></Col><Timer id="x" sec={120} size={150} /></Row></Page>,
      say: ["마지막으로 내 이야기를 한 줄 씁니다. 요즘 내가 정한 것 하나와 그 까닭, 그리고 그 까닭의 이름표를 활동지 4번에 쓰세요.", "남에게 말해도 괜찮은 결정으로 쓰세요. 2분입니다. 읽고 싶은 사람 두 명만 듣겠습니다."], expect: [{ q: "“이름표가 두 개예요.”", a: "“둘 다 써도 됩니다. 더 큰 까닭에 동그라미를 치세요.”" }], tip: ["2분 타이머가 끝나면 [다음]을 눌러 오늘의 한 문장을 연다."] },
    { id: "next", name: "다음 시간", min: 2, view: <Page title="다음 주, 여러분이 AI가 된다"><Col gap={60} style={{ justifyContent: "center" }}>
      <p style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.5, background: "#fff", border: "2px solid var(--rule)", borderRadius: 6, padding: "44px 56px" }}>한 명은 부탁하고, 한 명은 AI가 된다.<br />받은 답은 믿을 만할까?</p>
      <div><T size={36} b style={{ marginBottom: 14 }}>우리 반 모둠 주제</T><TopicStrip /></div></Col></Page>,
      say: ["다음 주에는 모둠에서 네 역할을 나눕니다. 활동지 맨 아래 ‘우리 모둠 주제’에 ○표 하고 내세요."], tip: ["주제가 비었거나 틀렸으면 여기서도 모둠을 누르고 고칠 수 있다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 도구 한 장 여분. 지난주 활동지(12차시)는 걷어 둔 채로 시작한다.", "모둠 명단(4명 기본, 20명은 5모둠, 30명은 8모둠). 수업을 시작하기 전에 모둠끼리 앉아 있게 한다.", "활동지 산출물: 이유 여섯 개의 이름표, 지민의 결정 다섯 줄 가운데 ③④⑤, 우리 모둠 주제."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 8장을 빼고 이름표를 네 장까지만 쓴다. 이때 9장의 이유도 네 개만 띄우고 활동지 1번의 마, 바는 비운다. 9장 첫 화면에서 [이유 네 개만 쓰기]를 누른다.", "더 모자라면 9장의 ㄷ 카드를 뺀다. 13장은 빼지 않는다. 다음 주 활동지를 주제별로 인쇄해야 한다.", "남으면 뒤집기 카드를 학생이 하나 새로 만든다. “어떤 일이 생기면 지민의 결정이 바뀔까?”"] },
    { title: "자주 나오는 오해", items: ["“확인한 사실이 가장 좋은 이유다.” 이름표는 순위가 없다. 중요하게 여기는 것도 떳떳한 이유다. 사실인 척하지 않으면 된다.", "“결정을 바꾸면 처음이 틀린 것이다.” 새 자료가 생겨서 바꾸는 일은 틀린 일과 다르다.", "“짐작은 쓰면 안 된다.” 짐작이라고 밝히고 쓰면 된다."] },
    { title: "예시 답", items: ["1번은 가② 나④ 다① 라③ 마⑤ 바⑥.", "2번은 ㄱ 다, 라 / 바꾼다. ㄴ 가 / 버틴다. ㄷ 까닭이 있으면 둘 다 맞다.", "3번은 12장의 지민 답. ②의 이름표는 ‘확인한 사실’이다."] },
    { title: "앉아서 하는 방법", items: ["나오기 어려운 학생은 이유의 기호와 이름표 번호를 말하고 짝이 옮긴다."] },
    { title: "수업 뒤에 할 일", items: ["모둠별 주제를 보고 14차시 활동지를 주제별로 인쇄한다. 접는 선 아래가 비치지 않게 접어 둔다."] },
    { title: "관찰", items: ["5~6명을 정해 활동지 3번의 ③⑤를 본다. ③에 까닭이 있는가, ⑤가 “~하면”으로 되어 있는가."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 교사 화면의 AI에게 “작은 냉장고를 살지 큰 냉장고를 살지 하나만 추천해 줘. 이유마다 확인한 사실인지 짐작인지 표시해 줘”라고 부탁한다. AI가 붙인 이름표가 맞는지 반이 판정한다. 준비한 카드 활동을 먼저 끝낸 반만 한다."] },
  ],
};
export default lesson;
