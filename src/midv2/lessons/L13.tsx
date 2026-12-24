import { Blank, Col, Cover, Flap, Hint, Page, Paper, Pic, Row, Step, T, Table, Timer, useFlap, type Cell } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Rounds, useRound } from "../../highv2/widgets/rounds";
import { FlipBoard } from "../widgets/flip";
import { LABELS, Tag, TagBoard } from "../widgets/tags";
import { TopicPick } from "../widgets/topic-pick";

const PC = { id: "pencase", shared: true, rounds: ["까닭 없이", "작은 가방", "선물"], options: [{ n: 1, label: "큰 것으로 바꾼다" }, { n: 2, label: "그대로 쓴다" }] };
const Small = () => <div style={{ width: 480, height: 320 }}><Pic src="small-pencase" alt="쌓인 책 옆에 놓인 작은 필통" w={480} /></div>;
function Pen1() {
  const [, setR] = useRound("pencase");
  const [open] = useFlap("why");
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={26} flex="0 0 760px" style={{ justifyContent: "center" }}><Small />
      <T size={44}>책이 많아져 큰 가방을 샀다.<br />지금 필통은 작다. 작은 것을 산 까닭은</T>
      <Flap id="why" label="처음에는 까닭 없이 정한다. 누르면 까닭이 나온다" size={40} minH={150} onOpen={() => setR(1)}><b style={{ fontSize: 68 }}>“가방이 작아서”</b></Flap></Col>
    <Col gap={20} style={{ justifyContent: "center" }}><Rounds {...PC} show={open ? [0, 1] : [0]} size={42} barH={300} /></Col>
  </Row>;
}
const Pen2 = () => <Row gap={44} style={{ flex: 1 }}>
  <Col gap={26} flex="0 0 760px" style={{ justifyContent: "center" }}><Small />
    <T size={44}>같은 필통이다.<br />작은 것을 쓰는 까닭이 이것이었다면?</T><Paper tone="yellow" style={{ textAlign: "center" }}><b style={{ fontSize: 68 }}>“선물받은 거라서”</b></Paper></Col>
  <Col gap={20} style={{ justifyContent: "center" }}><Rounds {...PC} show={[1, 2]} init={2} size={42} barH={300} /></Col>
</Row>;
function Missing() {
  const [k, setK] = useBoard("k", 0);
  const rows = [["쓴 도구", "학교에서 쓰게 해 준 AI"], ["쓴 곳", "자료 찾기, 개요, 설문 문항, 설문 숫자로 문장 만들기, 발표 끝부분"], ["AI가 한 일", "자료를 찾아 줬다. 설문 문항을 다듬었다. 문장 세 개를 만들었다. 내 생각에 반대하는 까닭을 말했다"]];
  const cell = { display: "grid", gridTemplateColumns: "400px 1fr", borderTop: "2px solid var(--rule)", fontSize: 40, lineHeight: 1.4 } as const;
  return <Row gap={36} style={{ flex: 1 }} align="center"><Col>
    <div style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 6 }}>
      {rows.map(([a, b]) => <div key={a} style={{ ...cell, minHeight: 116 }}><b style={{ background: "#d4e3da", padding: "18px 28px", display: "flex", alignItems: "center" }}>{a}</b><span style={{ padding: "18px 30px", alignSelf: "center", textWrap: "balance" }}>{b}</span></div>)}
      <button type="button" aria-label="넷째 칸" onClick={() => setK((k + 1) % 3)} style={{ ...cell, width: "100%", minHeight: 260, textAlign: "left", background: k ? "#fff6d0" : "#17402f", color: k ? "#1d2b24" : "#fff" }}>
        {k === 0 ? <b style={{ gridColumn: "1/3", alignSelf: "center", textAlign: "center", fontSize: 130, lineHeight: 1 }}>?</b> : <><b style={{ padding: "18px 28px", alignSelf: "center", fontSize: 44 }}>내가 확인하고 고친 일</b><span style={{ padding: "18px 30px", alignSelf: "center" }}>{k === 2 ? "자료 네 개를 열어 보고 두 개를 뺐다. AI가 만든 문장에서 틀린 곳을 찾았다. 발표문은 내가 쓴다." : <span style={{ color: "#5b6e64" }}>한 번 더 누르면 내용이 나온다</span>}</span></>}
      </button>
    </div></Col><div style={{ width: 450, height: 300, flex: "none" }}><Pic src="name-card" alt="이름 칸 앞에서 펜을 든 손" w={450} /></div></Row>;
}
function Narrow() {
  const s = useStep();
  return <Col gap={60} style={{ justifyContent: "center" }}>
    <p style={{ fontSize: 110, fontWeight: 700, lineHeight: 1.3 }}><span style={{ position: "relative", color: s ? "#5b6e64" : undefined }}>“중학생은”{s > 0 && <i aria-hidden style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 14, background: "#c93a22" }} />}</span></p>
    {s > 0 ? <div style={{ borderLeft: "18px solid var(--unit)", paddingLeft: 44 }}><p style={{ fontSize: 42 }}>서윤은 여기까지만 말하기로 했다.</p><p style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.35 }}>“설문에 답한<br />2학년 100명 가운데”</p></div> : <div style={{ height: 285 }}><p style={{ fontSize: 42 }}>처음에 하려던 말</p></div>}
  </Col>;
}
const LINE = ["① 고른 것", "② 고른 까닭과 이름표", "③ 고르지 않은 것", "④ 아직 모르는 것", "⑤ 다시 볼 때"];
const D1 = "발표에서 “설문에 답한 2학년 100명”까지만 말한다", D2 = "답한 사람이 모두 우리 학교 2학년이다 (확인한 사실)";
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
    { id: "cover", name: "표지", min: 1, view: <Cover n={13} unit="남기기" title="이유에 이름표 붙이기" ask="상황이 바뀌면 결정도 바뀔까?" img="small-pencase" alt="쌓인 책 옆에 놓인 작은 필통" />,
      say: ["오늘부터 마지막 단원, 남기기입니다. 필통 이야기로 시작할 거예요. 그 전에 지난주에 한 것 하나만 떠올려 봅시다."], tip: ["오늘 할 일은 하나다. 무엇을 정했으면 ‘왜 그렇게 정했는지’를 종류별로 적어 둔다. 그래야 상황이 바뀌었을 때 다시 볼지 말지 안다.", "이름표가 무엇인지는 아직 설명하지 않는다."] },
    { id: "review", name: "지난주 되살리기: 빠진 칸 하나", min: 3, view: <Page title="서윤의 사용 표시문, 무엇이 빠졌지?" sample><Missing /></Page>,
      say: ["지난주에 본 표시문이에요. AI를 어디에 어떻게 썼는지 밝히는 글이었죠.", "네 칸 가운데 하나가 비었어요. 무엇이 들어갈지 짝에게 20초 동안 말해 보세요."], expect: [{ q: "“언제 썼는지요.”", a: "“그것도 적으면 좋지요. 지난주 네 칸에는 무엇이 있었나요? 힌트는 서윤이 한 일이에요.”" }],
      tip: ["짝과 말한 뒤 한 명에게 묻는다. 넷째 칸을 누르면 칸 이름이, 한 번 더 누르면 내용이 나온다. 세 번째 누르면 다시 덮인다.", "정답: 내가 확인하고 고친 일. 이 칸이 비면 듣는 사람은 서윤이 무엇을 했는지 알 수 없다."] },
    { id: "pen1", name: "작은 필통, 첫 번째", min: 3, view: <Page title="새 학년이다. 큰 필통으로 바꿀까?"><Pen1 /></Page>,
      say: ["새 학년이 되니 책이 많아져서 큰 가방을 샀습니다. 필통은 아직 작은 것 그대로예요. 필통도 큰 것으로 바꿀까요, 그대로 쓸까요?", "왜 작은 것을 샀는지는 아직 모릅니다. 그냥 정해 봅시다. 1번 바꾼다, 2번 그대로 쓴다. 손가락으로 하나, 둘, 셋.", "(수를 적고 덮개를 누른 뒤) 까닭이 나왔어요. 가방이 작아서였네요. 다시 들어 볼까요? 하나, 둘, 셋."], expect: [{ q: "“아직 쓸 수 있는데 아깝잖아요.”", a: "“맞아요. 까닭이 하나 더 나왔네요. 그 말을 기억해 둡시다.”" }],
      tip: ["차례: ① 까닭 없이 손을 들고 +1, +5로 수를 적는다. ② 왼쪽 덮개를 누른다. 까닭이 나오고 적는 칸이 [작은 가방]으로 넘어간다. ③ 다시 손을 들고 수를 적는다.", "정답은 없다. 까닭이 “가방이 작아서”라면 큰 가방을 산 지금 그 까닭이 사라졌다. 바꿀지 다시 생각할 만하다."] },
    { id: "pen2", name: "작은 필통, 두 번째", min: 2, view: <Page title="같은 필통, 다른 까닭"><Pen2 /></Page>,
      say: ["이번에는 까닭만 바꿔 봅니다. 가방이 작아서가 아니라 선물받은 거라서 쓰고 있었다면요? 다시 듭니다. 하나, 둘, 셋.", "(수를 적은 뒤) 필통도 같고 가방도 같습니다. 그런데 손든 수가 달라졌나요? 무엇 때문일까요?", "오늘 배울 것이 이것입니다. 왜 그렇게 정했는지 알아야, 상황이 바뀌었을 때 다시 정할 수 있습니다."], expect: [{ q: "달라졌으면", a: "“까닭이 달라지니 답도 움직였네요.”" }, { q: "비슷하면", a: "“우리 반은 비슷하네요. 두 번 다 같은 까닭으로 들었나요?” 결과를 억지로 맞추지 않는다." }],
      tip: ["앞 장의 “작은 가방” 막대가 옅은 색으로 나란히 보인다.", "가방이 커져도 선물이라는 까닭은 그대로다. 까닭이 남아 있으니 그대로 쓸 만하다."] },
    { id: "narrow", name: "서윤이 정한 것", min: 2, steps: 1, view: <Page title="5월 17일, 서윤의 결정" sample><Narrow /></Page>,
      say: ["이제 서윤의 발표로 갑니다. 서윤은 결론을 ‘중학생은’으로 시작하려고 했어요. 11차시에 AI와 생각이 갈렸던 그 문장입니다.", "(다음을 누르고) 서윤은 이렇게 줄였습니다. 설문에 답한 100명까지만 말하기로 한 거예요. 왜 그랬을지 까닭 하나만 말해 볼 사람?"], expect: [{ q: "“100명한테만 물어봐서요.”", a: "“그게 첫 까닭이에요. 서윤에게는 까닭이 여섯 개 있었습니다.”" }], tip: ["[다음]을 누르면 “중학생은”에 가로줄이 그어지고 새 말이 나온다. 까닭은 하나만 듣는다."] },
    { id: "labels", name: "이름표 네 장", min: 1, steps: 3, view: <Page title="이유에 붙일 이름표"><Labels /></Page>,
      say: ["이유에도 종류가 있습니다. 종류마다 이름표를 붙여 볼게요. 네 가지입니다.", "1번, 직접 확인한 것. 2번, 정해져 있어서 내가 못 바꾸는 것. 3번, 그럴 것 같다고 짐작한 것. 4번, 아직 알아보지 못한 것.", "번호를 봐 두세요. 다음 화면에서 손가락으로 바로 씁니다."], tip: ["[다음]을 세 번 눌러 이름표를 한 장씩 연다. 뜻풀이를 길게 하지 않는다.", "헷갈려 하면 필통으로 말해 준다. ‘필통 길이를 재 보니 20cm다’는 1번, ‘학교 사물함 크기는 못 바꾼다’는 2번, ‘큰 필통은 무거울 것 같다’는 3번, ‘새 학년에 무슨 준비물이 필요한지’는 4번이다."] },
    { id: "tags1", name: "이름표 붙이기", min: 5, steps: 3, view: <Page title="이 이유는 몇 번일까?" sample><Tags1 /></Page>,
      say: ["서윤이 100명까지만 말하기로 한 이유를 하나씩 보여 줄게요. 몇 번 이름표인지 5초 생각하고 손가락으로 한꺼번에 듭니다.", "한 명이 나와서 이름표를 붙이고, 왜 그 번호인지 한 문장으로 말해 주세요.", "(네 장을 다 붙인 뒤) 맞는지 볼까요? (해설 보기를 누르고 이유를 하나씩 누른다)"], expect: [{ q: "“1학년은 학교에 온 지 얼마 안 됐으니까 사실이잖아요.”", a: "“얼마 안 된 것은 사실이지요. 그럼 ‘더 모른다’는 어디서 봤나요?”" }, { q: "“3번과 4번이 같은 거 아니에요?”", a: "“짐작은 답을 하나 정해 본 거예요. 아직 모름은 답을 비워 둔 거고요.”" }],
      tip: ["[다음]을 누르면 이유가 한 장씩 나온다. 이유를 누르고 이름표를 누르면 붙는다. 끌어 놓아도 된다. 같은 이름표를 다시 누르면 떨어진다.", "답: 가 1, 나 2, 다 3, 라 4.", "답이 갈리면 차례로 묻는다. ① “다시 세거나 찾아보면 지금 맞는지 알 수 있나요?” 그렇다면 1번. ② “서윤이 바꿀 수 있나요?” 못 바꾸면 2번. ③ “답을 정해서 말했나요, 비워 뒀나요?” 정했으면 3번, 비워 뒀으면 4번.", "다른 번호를 고른 학생도 까닭이 위 물음에 맞으면 받아 준다. 화면의 ‘다시 보기’는 한 번 더 이야기해 보자는 표시다."] },
    { id: "tags2", name: "두 장 더", min: 3, steps: 1, view: <Page title="이름표가 두 장 더 필요하다" sample><Tags2 /></Page>,
      say: ["서윤에게는 이유가 두 개 더 있었어요. 그런데 네 장으로는 붙이기 어렵습니다. 이름표를 두 장 더 꺼낼게요.", "5번은 ‘나는 이것이 더 중요하다’는 이유입니다. 6번은 ‘전에 해 보니 그렇더라’는 이유예요.", "마는 몇 번일까요? 손가락으로 듭니다. (다음을 누르고) 바는 몇 번일까요?", "활동지 1번 표에 여섯 개의 번호를 옮겨 적으세요."], expect: [{ q: "“그건 자기 생각이죠.”", a: "“그래서 이름표가 필요해요. 내 생각을 사실처럼 말하지 않으려고요.”" }],
      tip: ["답: 마 5, 바 6. 바는 “답하지 못한 것은 사실”이라며 1번을 고르는 학생도 있다. 그 까닭이면 받아 준다. 화면도 1번을 맞음으로 본다.", "5번을 가르는 물음: “자료를 찾으면 맞고 틀림이 가려지나요?” 6번을 가르는 물음: “전에 직접 겪은 일인가요?”", "이름표에는 순위가 없다. 5번도 떳떳한 이유다.", "시간이 모자라면 이 장을 건너뛴다. 그때는 다음 장에서 [이유 네 개만 쓰기]를 누르고 활동지 1번의 마, 바는 비운다."] },
    { id: "flip", name: "결정 뒤집기", min: 9, view: <Page title="이런 일이 생겼다. 결정은 버틸까?" sample><FlipBoard /></Page>,
      say: ["아까 필통은 가방이 커지니까 다시 생각했지요. 서윤의 결정에도 그런 일이 생기면 어떻게 될까요?", "카드를 한 장 뒤집으면 상황이 하나 바뀝니다. 한 명 나와서 카드를 골라 주세요.", "모둠끼리 1분 동안 찾습니다. 이 일 때문에 더는 결정을 받쳐 주지 못하는 이유가 무엇인가요?", "(1분 뒤) 한 명 나와서 그 이유를 눌러 주세요. 이제 다 같이 듭니다. 서윤의 결정은 그대로 버틸까요, 바꿔야 할까요? 1번 버틴다, 2번 바꾼다.", "(양쪽 까닭을 한 명씩 듣고 해설을 누른다) 다음 카드로 갑니다."],
      expect: [{ q: "ㄱ 카드. “그럼 ‘중학생은’이라고 해도 돼요?”", a: "“이제 어느 학교에 물었죠? 우리 학교 한 곳으로 중학생 모두를 말할 수 있을까요?”" }, { q: "ㄴ 카드. “발표가 줄었으니 결정도 바꿔요.”", a: "“3분이라서 100명까지만 말하기로 했던 건가요? 그 이유가 사라져도 남는 이유를 세어 봅시다.”" }, { q: "ㄷ 카드. “선생님이 들으면 분실물함 이야기를 더 해야죠.”", a: "“무엇을 앞에 말할지는 바뀌겠네요. 그럼 누구까지 말할지도 바뀔까요?”" }],
      tip: ["활동지 2번의 ㄱ, ㄴ, ㄷ과 같은 카드다. 칠판에는 학생이 한 말로 적혀 있다.", "한 장에 3분. ① 한 명이 카드를 누른다. ② 모둠이 1분 이야기한다(타이머). ③ 다른 학생이 나와 흔들리는 이유를 누른다. 기울고 흐려진다. 다시 누르면 돌아온다. ④ 손가락 1, 2를 들고 두 수를 적는다. ⑤ 양쪽 까닭을 듣고 [해설]을 누른다. ⑥ [다음 카드]를 누른다.", "ㄱ: 흔들리는 이유 가, 다, 라. 바꿀 만하다. “설문에 답한 우리 학교 200명”까지 넓힐 수 있다. ㄴ: 흔들리는 이유 나. 버틴다. ㄷ: 정해 두지 않음.", "판단 기준은 하나다. 흔들린 이유가 이 결정을 받치는 가장 큰 이유인가. ㄱ은 가장 큰 이유 ‘가’가 흔들렸다. ㄴ은 ‘나’만 흔들리고 ‘가’는 그대로다.", "ㄷ은 맞고 틀림이 없다. “무엇이 바뀌고 무엇이 그대로인가요?”만 묻고, 양쪽 다 받아 준다.", "시간이 모자라면 ㄷ 카드를 뺀다. 활동지 2번의 ㄷ 줄은 비워 둔다."] },
    { id: "five", name: "결정 다섯 줄", min: 2, view: <Page title="결정 다섯 줄" sample><Col style={{ justifyContent: "center" }}>{five([{ flap: "서윤의 것 보기", v: D1 }, { flap: "서윤의 것 보기", v: D2 }, "", "", ""])}</Col></Page>,
      say: ["방금 한 일을 종이에 남기는 방법이 있습니다. 다섯 줄만 쓰면 됩니다.", "① 무엇을 골랐나. ② 왜 골랐고 그 이유는 몇 번 이름표인가. ③ 고르지 않은 것은 무엇인가. ④ 아직 모르는 것은 무엇인가. ⑤ 어떤 일이 생기면 다시 볼 것인가.", "①과 ②는 서윤이 써 두었어요. (두 칸을 눌러 연다) ⑤는 방금 뒤집은 카드 같은 일입니다."], expect: [{ q: "“모든 결정을 이렇게 써요?”", a: "“간식 고를 때는 안 써도 되죠. 되돌리기 어렵거나 여럿이 함께 정한 일에 씁니다.”" }], tip: ["①②의 덮개를 눌러 연다. ③④⑤는 다음 장에서 학생이 쓴다."] },
    { id: "write", name: "혼자 쓰기: 남은 세 줄", min: 7, view: <Page title="서윤의 ③④⑤를 써 보자"><Row gap={56} align="center" style={{ flex: 1 }}><Col gap={34}>
      {["③ 고르지 않은 것과 그 까닭", "④ 아직 모르는 것", "⑤ 어떤 일이 생기면 다시 볼까"].map((t) => <div key={t} style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 6, padding: "20px 36px 30px" }}><T size={46} b>{t}</T><i aria-hidden style={{ display: "block", height: 56, borderBottom: "4px solid #8fa398" }} /></div>)}
      <Hint id="h" label="쓰기 도움 보기">⑤는 “~하면”으로 끝내 보세요.</Hint></Col><Timer id="w" sec={420} /></Row></Page>,
      say: ["이제 여러분이 서윤이 되어 ③④⑤를 활동지 3번에 씁니다. 혼자 씁니다.", "새로 지어내지 않아도 돼요. 오늘 본 이유 여섯 개와 카드 세 장 안에 쓸 거리가 다 있습니다. 한 줄씩이면 됩니다. 7분입니다."], expect: [{ q: "“나중에”라고만 쓴 학생에게", a: "“무슨 일이 생기면요? 카드처럼 써 볼까요?”" }], tip: ["돌면서 ⑤를 먼저 본다.", "봐줄 기준. ③은 버린 것과 까닭이 둘 다 있는가(예: ‘중학생은’이라고 말하기. 다른 학교에 묻지 않았다). ④는 알아보지 않은 것인가(예: 1학년과 3학년의 답). ⑤는 “~하면”으로 끝나는가(예: 1학년과 3학년의 답을 얻으면).", "막힌 학생에게 읽어 줄 말: “③은 서윤이 하려다 만 말이 뭐였죠?” “④는 이름표 4번이 붙은 이유를 보세요.” “⑤는 결정을 바꾸게 한 카드를 떠올려 보세요.”"] },
    { id: "compare", name: "두 답 견주기", min: 2, view: <Page title="서윤은 이렇게 썼다" sample><Col style={{ justifyContent: "center" }}>{five([D1, D2, { flap: "누르면 열린다", v: "“중학생은”으로 말하기. 다른 학교에는 묻지 않았다" }, { flap: "누르면 열린다", v: "1학년과 3학년이 어떻게 답할지" }, { flap: "누르면 열린다", v: "1학년과 3학년의 답을 얻으면" }])}</Col></Page>,
      say: ["두 명만 ⑤를 읽어 주세요. 서윤과 달라도 괜찮습니다. 그 일이 생겼을 때 정말 다시 볼 것 같으면 됩니다."], expect: [{ q: "“설문을 한 번 더 하면요.”", a: "“좋아요. 누구에게 더 하면 결정이 바뀔까요?”" }], tip: ["학생 답을 하나 들은 뒤 그 칸을 연다.", "서윤과 글자가 달라도 된다. ③에 까닭이 있고 ⑤가 “~하면”으로 되어 있으면 잘 쓴 것이다."] },
    { id: "topic", name: "우리 모둠 주제 고르기", min: 3, view: <Page title="다음 주에 부탁할 일"><TopicPick /></Page>,
      say: ["다음 주부터 세 시간은 모둠이 작은 일 하나를 맡아서 합니다. 네 가지 가운데 하나를 고릅니다.", "모둠끼리 2분 안에 하나 고르세요. 정했으면 한 명이 나와서 우리 모둠 칸의 글자를 눌러 주세요.", "그 주제를 고른 이유가 여섯 이름표 가운데 무엇인지도 한마디 해 봅시다."], expect: [{ q: "“재밌을 것 같아서요.”", a: "“그건 몇 번 이름표일까요?” (짐작이나 중요하게 여기는 것)" }],
      tip: ["모둠 수를 먼저 맞춘다. 위의 주제 카드를 누르면 커진다. 모둠 칸에서 가, 나, 다, 라를 누른다. 한 번 더 누르면 지워진다. 같은 주제를 여러 모둠이 골라도 된다.", "이 값은 지금 고른 반에 남고 14, 15, 16차시 화면에서 다시 쓴다.", "1분 30초에도 못 정하면 가위바위보로 정한다. 어느 주제든 하는 일은 같다.", "이름표는 두세 모둠에게만 묻는다. 나머지 모둠은 글자만 누르고 들어간다. 모두 들으면 3분을 넘긴다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Page title="나가기 전 한 줄"><Row gap={48} style={{ flex: 1 }} align="center"><Col gap={30}>
      <T size={42}>요즘 내가 정한 것 하나와 까닭, 이름표를 써 보자.</T>
      <p className="hv-exit-q" style={{ fontSize: 54, padding: "30px 44px" }}>“나는 <Blank w={300} />로 정했다.<br />까닭은 <Blank w={380} /> (이름표).”</p>
      <Paper tone="yellow" title="보기" style={{ padding: "16px 34px" }}><p style={{ fontSize: 38 }}>나는 우산을 사물함에 두기로 정했다.<br />까닭은 비를 맞고 간 적이 있어서 (해 본 경험).</p></Paper>
      <Step n={1}><p className="hv-exit-a" style={{ fontSize: 44, lineHeight: 1.4 }}>까닭을 남겨 두면, 상황이 바뀌어도 다시 정할 수 있다.</p></Step>
      <Step n={2}><p className="hv-exit-n"><b>다음 시간</b>한 명은 부탁하고, 한 명은 AI가 된다.</p></Step></Col><Timer id="x" sec={60} size={150} /></Row></Page>,
      say: ["마지막으로 내 이야기를 한 줄 씁니다. 요즘 내가 정한 것 하나와 까닭, 그 까닭의 이름표를 활동지 4번에 쓰세요. 남에게 말해도 괜찮은 결정으로 씁니다. 1분입니다.", "(한 명만 듣고) 다음 주에는 모둠에서 네 역할을 나눕니다. 활동지에 우리 모둠 주제를 표시하고 내세요."], expect: [{ q: "“이름표가 두 개예요.”", a: "“둘 다 써도 됩니다. 더 큰 까닭에 동그라미를 치세요.”" }], tip: ["1분 타이머가 끝나면 [다음]을 눌러 오늘의 한 문장을, 한 번 더 눌러 다음 시간을 연다.", "읽기를 억지로 시키지 않는다. 활동지는 꼭 걷는다. 모둠 주제를 확인해야 한다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 지난주 활동지(12차시)는 걷어 둔 채로 시작한다.", "모둠 명단(한 모둠 4명이 좋다. 20명은 5모둠, 30명은 8모둠).", "학생이 남기는 것: 이유 여섯 개의 이름표, 서윤의 결정 다섯 줄 가운데 ③④⑤, 우리 모둠 주제."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 8장을 빼고 이름표를 네 장까지만 쓴다. 9장 첫 화면에서 [이유 네 개만 쓰기]를 누른다. 활동지 1번의 마, 바는 비운다.", "더 모자라면 9장의 ㄷ 카드를 뺀다. 13장은 빼지 않는다. 다음 주 활동지를 주제별로 인쇄해야 한다.", "남으면 뒤집기 카드를 학생이 하나 새로 만든다. “어떤 일이 생기면 서윤의 결정이 바뀔까?”"] },
    { title: "자주 나오는 오해", items: ["“확인한 사실이 가장 좋은 이유다.” 이름표는 순위가 없다. 사실인 척하지 않으면 된다.", "“결정을 바꾸면 처음이 틀린 것이다.” 새 자료가 생겨서 바꾸는 일은 틀린 일과 다르다.", "“짐작은 쓰면 안 된다.” 짐작이라고 밝히고 쓰면 된다."] },
    { title: "예시 답", items: ["1번은 가① 나② 다③ 라④ 마⑤ 바⑥.", "2번은 ㄱ 가, 다, 라 / 바꾼다. ㄴ 나 / 버틴다. ㄷ 까닭이 있으면 둘 다 맞다.", "3번은 12장의 서윤 답."] },
    { title: "앉아서 하는 방법", items: ["나오기 어려운 학생은 이유의 기호와 이름표 번호를 말하고 짝이나 교사가 누른다."] },
    { title: "수업 뒤에 할 일", items: ["모둠별 주제를 보고 14차시 활동지를 주제별로 인쇄한다."] },
    { title: "관찰", items: ["5~6명을 정해 활동지 3번의 ③⑤를 본다. ③에 까닭이 있는가, ⑤가 “~하면”으로 되어 있는가."] },
    { title: "학생 기기가 있을 때 (선택, 5분)", items: ["교사 화면의 AI에게 “작은 필통과 큰 필통 가운데 하나만 추천해 줘. 이유마다 확인한 사실인지 짐작인지 표시해 줘”라고 부탁한다. AI가 붙인 이름표가 맞는지 반이 판정한다."] },
  ],
};
export default lesson;
