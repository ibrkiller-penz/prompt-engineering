import { Blank, Btn, Col, Cover, Flap, Page, Paper, Pic, Row, Step, T, Talk, Timer } from "../../highv2/kit";
import { useBoard, useSaved, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Rounds } from "../../highv2/widgets/rounds";
import { BOXES, FourBoxes, JUDGE, NOTICE, NoticeBar, SwapTask, Trial } from "../widgets/court";

function Review() {
  const [open, setOpen] = useBoard("open", false);
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={18} flex="1 1 0"><Talk size={42} right={["유나"]} lines={[{ who: "유나", text: "교실 청소는 5분만 하자." }, { who: "준서", text: "시간을 줄이자는 거지?" }, { who: "유나", text: "맞아." }, { who: "준서", text: "나는 바닥은 다 닦아야 한다고 봐." }]} />
      <Step n={4} style={{ marginTop: "auto" }}><T size={44} b>유나는 다음에 뭐라고 하면 좋을까?</T><Flap id="next" label="예시 보기" size={38} minH={100} style={{ marginTop: 16 }}>“바닥을 다 닦아야 한다고 보는 까닭이 뭐야?”</Flap></Step></Col>
    <Col gap={20} flex="0 0 640px"><Pic src="two-on-bench" alt="벤치에 앉아 이야기하는 두 학생" w={230} style={{ alignSelf: "center" }} />
      <Rounds bare id="lr" rounds={["1차"]} barH={112} size={38} options={[{ label: <>못 알아들음<br />왼손</> }, { label: <>생각이 다름<br />오른손</> }]} />
      <Btn on={open} onClick={() => setOpen(!open)}>{open ? "답 가리기" : "답 보기"}</Btn>{open && <T size={34}><b>생각이 다름.</b> 준서가 되말했고 유나가 “맞아”라고 했다.</T>}</Col>
  </Row>;
}
function Two() {
  const step = useStep();
  const [v, setV] = useBoard<number[]>("v", [0, 0, 0, 0]);
  const cell = (k: number) => <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", border: "2px solid var(--rule)", borderRadius: 8, padding: "10px 18px" }}>
    <div style={{ flex: 1, height: 64 }}><i aria-hidden style={{ display: "block", height: "100%", width: `${(v[k] / Math.max(1, v[k - (k % 2)], v[k - (k % 2) + 1])) * 100}%`, background: "var(--unit)", opacity: .35, transition: "width .3s" }} /></div>
    <b style={{ fontSize: 60, width: 84, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{v[k]}</b>
    {[-1, 1, 5].map((d) => <button key={d} type="button" aria-label={`${k + 1}번 칸 ${d > 0 ? "+" : "−"}${Math.abs(d)}`} onClick={() => setV((p) => p.map((x, i) => (i === k ? Math.max(0, x + d) : x)))} style={{ width: 80, height: 76, fontSize: 34, fontWeight: 700, border: "3px solid #1d2b24", borderRadius: 10, background: "#fff" }}>{d > 0 ? `+${d}` : "−1"}</button>)}
  </div>;
  const q = { fontSize: 36, fontWeight: 700, lineHeight: 1.3, textWrap: "balance" } as const;
  return <Col gap={24}>
    <div style={{ display: "grid", gridTemplateColumns: "270px 1fr 1fr", gap: "20px 26px", alignItems: "center" }}>
      <span /><Paper title="서윤이 쓴 것" style={{ alignSelf: "stretch", padding: "22px 30px" }}><p style={{ fontSize: 40, textWrap: "balance" }}>분실물함에 안 가 본 36명 가운데 18명은 분실물함이 어디 있는지 몰랐다.</p></Paper>
      <Paper title="AI가 쓴 것" style={{ alignSelf: "stretch", padding: "22px 30px" }}><p style={{ fontSize: 40 }}>본 조사는 분실물 문제가 정보 부족과 소유 의식 약화의 복합적 결과임을 시사한다.</p></Paper>
      <b style={q}>더 멋져 보이는 쪽</b>{cell(0)}{cell(1)}
      {step >= 1 ? <><b style={q}>질문을 받으면 답할 수 있는 쪽</b>{cell(2)}{cell(3)}</> : <span style={{ gridColumn: "1/4", height: 100 }} />}
    </div>
    <Flap id="why" label="해설 보기" size={36} minH={100}>왼쪽은 설문 숫자를 보면 답할 수 있다.<br />오른쪽의 “소유 의식”은 서윤이 물어본 적이 없다. 무슨 뜻인지도 말하지 못했다.</Flap>
  </Col>;
}
/** 저장은 글 하나로 한다. 다른 차시에서 그대로 보여 줘도 읽힌다 */
const RULE = ["써도 되는 일", "안 되는 일", "밝히는 방법"];
const unpack = (s: string) => { const m = s.match(/^써도 되는 일: ([\s\S]*)\n안 되는 일: ([\s\S]*)\n밝히는 방법: ([\s\S]*)$/); return m ? m.slice(1, 4) : [s, "", ""]; };
function School() {
  const [rule, setRule] = useSaved("L12:rule", "");
  const [edit, setEdit] = useBoard("edit", false);
  const v = unpack(rule), empty = v.every((x) => !x.trim());
  const put = (i: number, t: string) => { const n = v.map((x, j) => (j === i ? t : x)); setRule(n.every((x) => !x) ? "" : RULE.map((l, j) => `${l}: ${n[j]}`).join("\n")); };
  return <Col gap={26} style={{ justifyContent: "center" }}>
    {empty && !edit ? <div style={{ border: "5px dashed #8fa398", borderRadius: 10, background: "#fff", padding: "70px 60px", textAlign: "center" }}><p style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.5 }}>아직 정해지지 않음<br />과제마다 선생님께 묻기</p></div>
      : RULE.map((l, i) => <div key={l} style={{ display: "grid", gridTemplateColumns: "330px 1fr", background: "#fff", border: "2px solid var(--rule)", borderRadius: 8, minHeight: 140 }}><b style={{ fontSize: 44, display: "grid", placeItems: "center", background: "#d4e3da" }}>{l}</b>
        {edit ? <textarea aria-label={l} value={v[i]} onChange={(e) => put(i, e.target.value)} placeholder="눌러서 자판으로 쓴다" spellCheck={false} style={{ height: 136, resize: "none", fontSize: 38, lineHeight: 1.4, padding: "14px 26px", background: "#fff6d0", userSelect: "text", WebkitUserSelect: "text" }} /> : <p style={{ fontSize: v[i].length > 80 ? 34 : 42, lineHeight: 1.4, padding: "14px 26px", alignSelf: "center", whiteSpace: "pre-wrap" }}>{v[i] || "정해지지 않음. 선생님께 묻기"}</p>}</div>)}
    <Row gap={30} align="center"><T size={46} b style={{ flex: 1 }}>안내가 없으면 선생님께 묻는다.</T><Btn on={edit} onClick={() => setEdit(!edit)}>{edit ? "다 적었다" : empty ? "교사가 적기" : "고치기"}</Btn></Row>
  </Col>;
}
function Boxes() { return <FourBoxes step={useStep()} />; }
const Finger = ({ n, t }: { n: number; t: string }) => { const g = { fill: "#fff0b8", stroke: "#1d2b24", strokeWidth: 5 }; return <div style={{ flex: 1, background: "#fff", border: "4px solid var(--unit)", borderRadius: 12, padding: "24px 20px", textAlign: "center" }}><svg width={300} height={240} viewBox="0 0 200 160" aria-hidden style={{ margin: "0 auto", display: "block" }}>{/* 집게손가락부터 n 개를 편 손 */}
  {Array.from({ length: n }, (_, i) => <rect key={i} x={48 + i * 27} y={[12, 5, 14][i]} width={25} height={110} rx={12.5} transform={`rotate(${n === 1 ? 0 : [-9, 1, 10][i]} ${60 + i * 27} 100)`} {...g} />)}
  <rect x={45} y={84} width={112} height={70} rx={24} {...g} />{Array.from({ length: 4 - n }, (_, k) => <rect key={k} x={48 + (n + k) * 27} y={78} width={25} height={42} rx={11} {...g} />)}<rect x={36} y={118} width={70} height={25} rx={12.5} transform="rotate(-10 70 130)" {...g} /></svg><b style={{ display: "block", fontSize: 100, lineHeight: 1.1, color: "var(--unit)" }}>{n}</b><b style={{ fontSize: 54 }}>{t}</b></div>; };
const trial = (n: number, text: string, answer: number | null, why: string) => <Page title={`사건 ${n}`} sample><Trial id={`t${n}`} text={text} answer={answer} why={why} /></Page>;
const TT = "1차 수를 적고 [1분 이야기하고 다시 들기]를 누르면 2차 칸과 1분 타이머가 나온다. 답은 모두 손을 내린 뒤 [해설 보기]로 연다.";

const lesson: Lesson = {
  n: 12,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={12} unit="따지기" title="어디까지가 내 것일까" ask="도움을 받은 걸까, 대신 시킨 걸까?" img="name-card" alt="이름 칸 앞에서 펜을 든 손" />,
      say: ["오늘은 여러분이 심의 위원입니다. 사건을 듣고 괜찮은지 안 되는지 판정하는 사람이에요. 벌을 정하는 자리는 아닙니다. 사건은 네 개예요."],
      tip: ["수업 전에 11장의 “우리 학교 규정” 칸을 채웠는지 확인한다."] },
    { id: "review", name: "지난 시간 되살리기", min: 3, steps: 4, view: <Page title="못 알아들은 걸까, 생각이 다른 걸까" sample><Review /></Page>,
      say: ["지난주에 한 멈춤 연극 기억나죠? 두 사람의 대화를 하나 더 봅시다. ([다음]을 누르며 한 줄씩 읽는다.)", "준서가 유나의 말을 못 알아들었으면 왼손, 알아들었는데 생각이 다르면 오른손. 하나, 둘, 셋. (수를 적고 [답 보기]를 누른다.)", "([다음]을 누른다.) 그럼 유나는 뭐라고 하면 좋을까요? 짝에게 20초 동안 말해 보세요."],
      expect: [{ q: "“5분만 하자고 다시 말해요.”", a: "“준서는 그 말을 벌써 알아들었어요. 그럼 무엇을 물어볼까요?”" }],
      tip: ["답은 생각이 다름이다. 준서가 되말했고 유나가 “맞아”라고 했다.", "다음 말의 예: “바닥을 다 닦아야 한다고 보는 까닭이 뭐야?”"] },
    { id: "two", name: "발표의 끝부분 두 개", min: 3, steps: 1, view: <Page title="어느 쪽을 발표할까" sample><Two /></Page>,
      say: ["5월 14일입니다. 서윤은 발표 끝부분을 직접 썼어요. 그리고 AI에게도 한번 써 보게 했습니다. (두 글을 읽는다.) 더 멋져 보이는 쪽에 손들어 봅시다. (수를 적는다.)", "([다음]을 누른다.) 이번에는 발표하고 질문을 받는다고 생각하세요. ‘소유 의식은 어떻게 알아봤어요?’ 어느 쪽이면 답할 수 있을까요? (수를 적고 해설을 연다.)"],
      expect: [{ q: "“AI한테 뜻을 물어보고 외우면 되죠.”", a: "“물어본 적 없는 것까지 외워서 답할 수 있을까요?”" }],
      tip: ["첫 줄의 수를 적고 [다음]을 누르면 둘째 물음이 나온다. 두 줄의 막대를 견준다.", "“소유 의식”은 내 것이라고 여기는 마음이다. 설문에는 없던 말이다."] },
    { id: "notice", name: "과제 안내를 다시 읽다", min: 2, steps: 3, view: <Page title="서윤의 과제 안내" sample><Col gap={44} style={{ justifyContent: "center" }}>
      <div style={{ background: "#fff", border: "2px solid var(--rule)", borderTop: "18px solid var(--unit)", borderRadius: 6, padding: "44px 56px", display: "flex", flexDirection: "column", gap: 34 }}>{NOTICE.map((t, i) => <Step key={t} n={i + 1} style={{ display: "flex", gap: 28, fontSize: 54, fontWeight: 700, lineHeight: 1.35 }}><b className="hv-num">{i + 1}</b><span style={{ textWrap: "balance" }}>{t}</span></Step>)}</div>
      <Step n={3}><Row gap={36} align="center"><T size={52} b style={{ flex: "none" }}>그럼 AI가 쓴 끝부분은?</T><Flap id="ans" label="다 함께 말한 뒤 연다" size={50} minH={140} style={{ flex: 1 }}><b style={{ fontSize: 64 }}>발표할 수 없다.</b></Flap></Row></Step>
    </Col></Page>,
      say: ["멋진지보다 먼저 볼 것이 있습니다. 선생님이 처음에 주신 과제 안내예요. ([다음]을 누르며 두 줄을 함께 읽는다.)", "([다음]을 누른다.) 그럼 AI가 쓴 끝부분은 발표해도 될까요? 다 같이 말해 봅시다. (덮개를 연다.) 둘째 줄에 발표문은 내가 쓴다고 되어 있죠.", "안내에 맞춤법 이야기는 있나요? 없네요. 조금 뒤에 그 사건이 나옵니다."],
      tip: ["답은 “발표할 수 없다.” 둘째 줄 때문이다. 맞춤법 이야기가 없다는 것만 짚고 판정은 6장에서 한다."] },
    { id: "open", name: "심의를 시작합니다", min: 1, view: <Page title="모의 심의"><Col gap={36} style={{ justifyContent: "center" }}><NoticeBar /><Row gap={32}>{JUDGE.map((t, i) => <Finger key={t} n={i + 1} t={t} />)}</Row></Col></Page>,
      say: ["판정은 손가락으로 합니다. 1은 괜찮다, 2는 밝히면 괜찮다, 3은 안 된다. 다 같이 한 번씩 들어 볼까요?", "사건을 듣고 5초 생각한 다음 동시에 듭니다. 갈리면 1분 이야기하고 다시 들어요. 바꿔도 되고 그대로여도 됩니다.", "손을 들 때마다 내가 든 숫자를 활동지 1번 표에 적습니다."],
      tip: ["과제 안내 두 줄은 6장부터 9장까지 위에 계속 보인다. 줄을 누르면 노랗게 짚인다.", "교사만 아는 판정 순서: ① 한 일이 사실인가. 하지 않은 일이면 3이다. ② 안내가 써도 된다고 했는가. 안 된다고 했으면 밝혀도 3이다. ③ 밝혔는가. 써도 되는 일을 밝혔으면 2다. 안내에 없는 일은 선생님께 묻는다."] },
    { id: "t1", name: "사건 1. 맞춤법", min: 4, view: trial(1, "한 학생이 발표문을 직접 썼다. AI로는 맞춤법만 고쳤다. 그\u00a0일을 어디에도 적지 않았다.", null, "안내에 맞춤법 이야기가 없다. 된다는 말도, 안 된다는 말도 아니다. 선생님께 묻고, 쓴 것은 밝히는 편이 안전하다."),
      say: ["(사건을 읽는다.) 서윤과 같은 과제를 하는 학생이에요. 5초 생각하고, 하나, 둘, 셋.", "갈렸네요. 1을 든 사람 한 명, 2를 든 사람 한 명, 까닭을 말해 주세요. (1분 이야기하고 다시 든다.)", "(해설을 연다.) 안내에 없으면 된다는 뜻일까요? 안 된다는 뜻도, 된다는 뜻도 아닙니다. 그래서 물어봅니다."],
      expect: [{ q: "“맞춤법 검사기는 원래 써도 되잖아요.”", a: "“좋은 까닭이에요. AI가 문장까지 바꿨다면 어떨까요? 무엇이 바뀌었는지 이 학생은 알고 있을까요?”" }],
      tip: ["생각이 갈리는 사건이다. 답을 하나로 정하지 않는다. “묻고, 쓴 것은 적어 둔다”로 맺는다.", TT] },
    { id: "t2", name: "사건 2. 설문 문항", min: 3, view: trial(2, "서윤이 만든 설문 문항을 AI가 읽기 쉽게 다듬었다. 서윤은 발표 자료 끝에 그 일을 적었다.", 1, "안내가 써도 된다고 했고, 서윤이 밝혔다. 적지 않았다면 안내를 어긴 것이 된다."),
      say: ["(사건을 읽는다.) 하나, 둘, 셋.", "이 일이 안내의 몇째 줄에 있나요? 한 명이 나와서 그 줄을 눌러 주세요."],
      expect: [{ q: "“밝혔으니까 이제 1 아니에요?”", a: "“좋은 말이에요. 밝혔기 때문에 괜찮은 거니까 2에 둡니다.”" }],
      tip: ["답은 2 밝히면 괜찮다. 안내의 첫째 줄이다.", "갈리지 않으면 2차 없이 바로 해설을 연다.", TT] },
    { id: "t3", name: "사건 3. AI가 쓴 발표문", min: 4, view: trial(3, "한 학생이 AI가 쓴 발표문을 그대로 읽었다. AI를 썼다고 밝혔다. 친구가 뜻을 묻자 설명하지 못했다.", 2, "발표문은 내가 쓴다고 했다. 밝혔다고 해서 안 되는 일이 되는 일로 바뀌지는 않는다. 설명도 하지 못했다."),
      say: ["(사건을 읽는다.) 하나, 둘, 셋.", "2를 든 사람도 있네요. 솔직하게 밝혔으니까요. 솔직한 것은 잘한 일입니다. 그럼 안내의 둘째 줄도 함께 볼까요?", "설명을 잘했다면 괜찮을까요? 1분 이야기해 봅시다. (다시 들고 해설을 연다.)"],
      expect: [{ q: "“설명할 수 있으면 자기 거죠.”", a: "“이 과제의 안내는 ‘발표문은 내가 쓴다’예요. 그래서 이 과제에서는 안 됩니다. 과제가 다르면 달라질 수 있어요.”" }],
      tip: ["답은 3 안 된다. 안내의 둘째 줄이다.", "읽어 줄 말: “책을 보면 안 되는 시험에서 ‘저 책 봤어요’ 하고 말한다고 괜찮아지지는 않죠. 밝히기는 써도 되는 일을 알리는 것입니다.”", TT] },
    { id: "t4", name: "사건 4. 하지 않은 설문", min: 2, view: trial(4, "한 학생은 설문을 하지 않았다. AI에게 설문을 한 것처럼 결과를 써 달라고 했다. 그것을 발표했다.", 2, "하지 않은 일을 한 것처럼 말했다. AI 없이 손으로 지어 써도 안 된다. AI를 썼다고 밝혀도 같다."),
      say: ["(사건을 읽는다.) 하나, 둘, 셋.", "이 사건에서 AI를 빼 봅시다. 손으로 지어 썼다면 괜찮을까요? 네, 그래도 안 됩니다. 문제는 하지 않은 일을 했다고 한 거예요. (해설을 연다.)"],
      expect: [{ q: "“진짜로 한 설문을 AI가 표로 만들어 준 건요?”", a: "“한 일은 사실이네요. 그럼 안내를 다시 봐야죠. 써도 된다고 했는지, 밝혔는지.”" }],
      tip: ["답은 3 안 된다. 안내를 볼 것도 없다. 거의 갈리지 않으니 2차 없이 넘어간다."] },
    { id: "swap", name: "과제가 바뀌었다", min: 5, view: <Page title="과제가 바뀌었다" sample><SwapTask /></Page>,
      say: ["([과제 바꾸기]를 누르고 새 안내를 읽는다.) 이번에는 맞춤법과 표현도 보는 평가예요. AI는 글감을 찾을 때만 쓰고 밝힙니다. 사건은 그대로예요. 1번부터 다시 판정합니다. 하나, 둘, 셋.", "5번은 새 사건입니다. AI와 이야기하며 글감을 찾았고, 그 일을 밝혔어요. 하나, 둘, 셋. (카드마다 한 명이 나와 옮긴다.)", "자리가 바뀐 카드는 몇 번인가요? 일은 똑같은데 왜 바뀌었을까요?"],
      expect: [{ q: "“그럼 과제마다 물어봐야겠네요.”", a: "“네. 과제마다 안내를 읽고, 없으면 묻습니다. 그게 오늘 배울 것이에요.”" }],
      tip: ["카드를 누르고 칸을 누른다. 까닭을 들은 뒤 왼쪽 번호 단추를 누르면 해설이 나온다. 카드의 작은 글씨는 앞 과제에서의 판정이다.", "답: 1번부터 4번까지 모두 3 안 된다. 5번은 2 밝히면 괜찮다. 3번과 4번은 손만 들고 바로 옮긴다.", "자리를 옮긴 카드는 1번과 2번이다. 맞춤법과 표현 실력을 보는 평가라서, 그 일을 AI가 하면 안 된다.", "읽어 줄 말: “계산기와 같아요. 과학 실험에서는 써도 되지만 암산 시험에서는 안 되죠. 무엇을 보는 시험인지가 다르니까요.”"] },
    { id: "school", name: "우리 학교는", min: 2, view: <Page title="우리 학교 규정"><School /></Page>,
      say: ["지금까지는 연습이었습니다. 진짜 과제를 낼 때는 우리 학교 규정과 그 과목 선생님의 안내를 따릅니다. (화면을 읽는다.)"],
      expect: [{ q: "“AI로 쓴 건지 선생님이 어떻게 알아요?”", a: "“가려내는 프로그램 이야기는 하지 않을게요. 어떻게 썼는지 남기고, 물으면 설명할 수 있으면 됩니다.”" }],
      tip: ["수업 전에 [교사가 적기]를 눌러 채운다. 반마다 따로 남으니 반을 바꾸면 다시 적는다.", "비어 있으면 “아직 정해지지 않음. 과제마다 선생님께 묻기”가 나온다. 그대로 읽어도 된다."] },
    { id: "boxes", name: "표시문 네 칸", min: 4, steps: 4, view: <Page title="사용 표시문" sample><Boxes /></Page>,
      say: ["AI를 어떻게 썼는지 밝히는 글을 ‘사용 표시문’이라고 합니다. 칸은 네 개예요. ([다음]을 네 번 누르며 칸 이름을 읽는다.)", "서윤이 한 일 카드가 여섯 장 있어요. 세 명이 나와서 두 장씩 옮겨 주세요.", "([그런데 이게 다일까?]를 누른다.) 서윤이 AI에게 부탁한 일이 더 있었어요. 떠오르는 것을 말해 보세요. (말한 것부터 덮개를 연다.)"],
      expect: [{ q: "“안 쓴 글도 적어요?”", a: "“읽는 사람이 나중에 알면 놀랄 일인가요? 그렇다면 적는 편이 낫습니다.”" }],
      tip: ["답: 가 쓴 도구. 나 쓴 곳. 다, 라 AI가 한 일. 마, 바 내가 확인하고 고친 일.", "여섯 장을 다 옮기면 오른쪽 위에 [그런데 이게 다일까?]가 나온다. 한 칸에는 세 장까지 놓는다.", "빠진 일 다섯: 4월 5일 발표문을 통째로 부탁했다. 4월 29일 자료를 찾아 달라고 했다. 5월 10일 설문 숫자로 문장 세 개를 만들게 했다. 5월 12일 반대하는 까닭을 물었다. 5월 14일 끝부분을 써 보게 했다. 막히면 [힌트]를 누른다.", "맨 아래 물음의 답: 옮기지 않았어도 생각에 도움을 받았으면 적는다.", "시간이 모자라면 빠진 일은 학생이 말한 두세 개만 연다. 나머지는 활동지의 일지에서 찾는다."] },
    { id: "write", name: "혼자 쓰기", min: 8, view: <Page title="서윤의 표시문 쓰기"><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={30}>
      <div style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 6 }}>{BOXES.map((b, i) => <div key={b} style={{ display: "flex", alignItems: "center", gap: 24, padding: "0 34px", minHeight: 124, borderTop: i ? "2px solid var(--rule)" : 0, fontSize: 42, fontWeight: 700 }}><span style={{ flex: "none", width: 440 }}>{b}</span><Blank w={580} /></div>)}</div>
      <T size={42} b>누가 무엇을 했는지 남이 읽고 알 수 있게</T></Col><Timer id="w" sec={420} cues={[{ left: 60, text: "넷째 칸을 다시 읽어 본다" }]} /></Row></Page>,
      say: ["활동지 2번에 서윤의 일지가 있습니다. 서윤이 되어 ‘나는’으로 네 칸을 채우세요. 앞의 두 칸은 낱말만 써도 됩니다.", "‘AI를 참고했다’라고 쓰면 무엇을 했는지 모릅니다. AI가 무엇을 만들었는지, 내가 무엇을 고쳤는지 써 주세요. 7분 드립니다. ([시작]을 누른다.)"],
      expect: [{ q: "“일지를 다 옮겨 써요?”", a: "“문장으로 옮겨 쓰지 않아도 돼요. 대신 AI에게 부탁한 일은 낱말로라도 빠짐없이 적습니다. ‘자료 찾기, 되말하기, 문항 다듬기, 문장 세 개’처럼요.”" }],
      tip: ["타이머 7분. 앞 장의 카드는 보이지 않는다. 활동지의 일지를 보고 쓴다.", "잘 쓴 답: ‘AI가 한 일’에 일지에 나온, AI에게 부탁한 일이 낱말로라도 빠짐없이 들어 있다(발표문, 되말하기, 자료 찾기, 문항 다듬기, 문장 세 개, 반대하는 까닭, 끝부분). 빠졌으면 일지의 날짜를 하나씩 짚게 한다. ‘내가 확인하고 고친 일’에 무엇을 확인했고 무엇을 직접 썼는지 나와 있다. 예시 답은 교사 메모에 있다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 3, view: <Page title="나가기 전 한 줄"><Col gap={34}>
      <p className="hv-exit-q">“밝혔으니까 괜찮아.”<br />이 말이 틀릴 때는 언제일까?</p>
      <Step n={1}><p className="hv-exit-a" style={{ fontSize: 50 }}>써도 되는 만큼 쓰고, 밝히고, 물으면 내가 설명한다.</p></Step>
      <Step n={2}><T size={34} b c="var(--unit)">3단원에서 얻은 것</T><Row gap={18} style={{ marginTop: 10 }}>{["자료 열어 보기", "숫자 세 질문", "까닭 묻기", "사용 표시문"].map((t) => <b key={t} style={{ flex: "1 1 auto", textAlign: "center", background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "18px 20px", fontSize: 40 }}>{t}</b>)}</Row></Step>
      <Step n={3}><p className="hv-exit-n"><b>다음 시간</b>상황이 바뀌면 결정도 바뀔까? 작은 필통 이야기로 시작한다.</p></Step>
    </Col></Page>,
      say: ["표시문의 넷째 칸을 한 명만 읽어 주세요. (듣는다.) 활동지 3번에 한 줄을 씁니다. ‘밝혔으니까 괜찮아.’ 이 말이 틀릴 때는 언제일까요? 1분 드립니다.", "두 명 읽어 보겠습니다. ([다음]을 누르고 오늘의 한 문장을 같이 읽는다.)", "([다음]을 누른다.) 3단원이 끝났습니다. 얻은 것 네 가지를 같이 읽어 봅시다.", "([다음]을 한 번 더 누른다.) 서윤은 발표에서 누구까지 말할지 아직 정하지 못했어요. 다음 시간에 정합니다. 활동지는 걷겠습니다."],
      expect: [{ q: "“밝히면 다 괜찮은 거 아니에요?”", a: "“사건 3을 떠올려 보세요. 밝혔는데 왜 안 됐죠?”" }],
      tip: ["답의 예: 안내가 안 된다고 한 곳에 썼을 때. 하지 않은 일을 했다고 했을 때.", "오늘의 한 문장은 학생이 다 쓴 뒤에 연다."] },
  ],
  memo: [
    { title: "수업 전에 꼭 할 일", items: ["우리 학교 평가 계획과 과목 안내문에서 AI를 써도 되는 일, 안 되는 일, 밝히는 방법을 찾아 11장에 적는다. 못 찾았으면 비워 둔다.", "학교에 정해진 표시 양식이 있으면 네 칸 대신 그 양식을 쓴다. AI에게 한 질문까지 적게 하는 학교라면 ‘AI가 한 일’ 칸에 질문도 쓰게 한다."] },
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지에는 서윤의 사용 표시문 네 칸이 남는다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 사건 2는 한 번만 들고 바로 해설을 연다. 10장은 1번과 5번 카드만 다시 판정한다.", "남으면 과제를 하나 더 바꾼다. “AI에게 발표문을 쓰게 하고, 고칠 곳을 찾아 까닭을 쓰는 과제.” 이때는 AI가 쓴 글을 함께 내는 것이 과제가 시킨 일이다. 그래도 고친 까닭은 내가 설명해야 한다."] },
    { title: "앉아서 하는 방법", items: ["손가락 판정은 자리에서 한다. 카드는 학생이 “안 된다 칸으로요”라고 말하고 교사가 옮긴다."] },
    { title: "자주 나오는 오해", items: ["“밝히면 다 괜찮다.” 안 된다고 한 곳에 썼으면 밝혀도 안 된다.", "“안내에 없으면 써도 된다.” 없으면 묻는다.", "“수행평가에서 AI는 무조건 안 된다.” 과제마다 다르다.", "“그대로 옮기지 않았으면 안 적어도 된다.” 생각에 도움을 받은 일도 적는 편이 안전하다."] },
    { title: "지킬 것", items: ["학생이 실제로 낸 과제를 심의에 올리지 않는다. “너도 그랬지?”라고 묻지 않는다.", "프로그램으로 가려낸다고 말하지 않는다. 그런 프로그램은 충분히 믿을 만하지 않다.", "많이 든 쪽이 정답이라고 하지 않는다. 안내에 비추어 본다."] },
    { title: "예시 답 (표시문)", items: ["쓴 도구: 학교에서 쓰게 해 준 AI", "쓴 곳: 자료 찾기, 개요, 설문 문항, 설문 숫자로 문장 만들기, 반대 의견 듣기, 발표 끝부분", "AI가 한 일: 자료를 찾아 줬다. 개요를 부탁할 때 내 말을 되말했고 설문 문항을 다듬었다. 설문 숫자로 문장 세 개를 만들었고, 내 생각에 반대하는 까닭을 말했다. 발표문과 끝부분도 써 보게 했지만 쓰지 않았다.", "내가 확인하고 고친 일: AI가 찾아 준 다섯 문장을 자료와 맞춰 봤다. 둘은 고치고, 자료를 못 찾은 둘은 뺐다. AI가 만든 문장은 숫자를 다시 보고 틀린 곳을 찾았다. 발표문은 내가 쓴다.", "선생님께 여쭤볼 것: 설문 숫자로 문장을 만들게 한 일이 “자료 풀이는 내가 쓴다”에 어긋나는지. 안내에 없는 자료 찾기와 반대하는 까닭 묻기는 써도 되는지"] },
    { title: "수업용으로 만든 값", items: ["발표 끝부분에 나온 AI의 문장과 사건 네 개는 수업용으로 만든 예시다. 서윤의 설문 숫자(36명, 18명)는 10차시와 같다."] },
    { title: "결석, 관찰", items: ["결석한 학생은 활동지 2번만 채운다.", "관찰(5~6명): 판정할 때 안내의 줄을 대는가. AI가 한 일과 내가 한 일을 나눠 썼는가. 15차시에 모둠 결과물로 다시 쓴다."] },
    { title: "기기가 있을 때(5분)", items: ["우리 학교 누리집에서 AI 안내를 찾아 11장의 칸과 맞춰 본다. AI 계정은 필요하지 않다."] },
    { title: "확인한 사실과 출처 (교사용. 학생 화면에는 띄우지 않는다. 고등 12차시에서 2026-12-22에 확인한 것을 옮김)", items: ["2025년 12월 교육부 「수행평가 시 AI 활용 관리 방안」. 한꺼번에 금지하기보다 안전하고 교육적으로 쓰게 한다. 써도 되는 범위, 쓴 과정 밝히기, 미리 알리기, 개인정보 보호를 다룬다. https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=104984&lev=0&searchType=null&statusYN=W&page=1&s=moe&m=020402&opType=N", "2026학년도 경기도 중등 학생평가 자료 52쪽. AI 종류, 입력한 질문, 반영한 방식과 부분을 적게 하고 필요하면 말로 설명하게 한다. https://www.goe.go.kr/resource/goe/na/bbs_2675/2026/02/58bdfa90-f02e-41dc-b6a5-f03a65f81e61.pdf", "AI가 썼는지 가려내는 프로그램은 충분히 믿을 만하지 않다. https://help.openai.com/ko-kr/articles/8313351"] },
  ],
};
export default lesson;
