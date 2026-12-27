import { Blank, Btn, Col, Cover, Flap, Memo, Page, Paper, Pic, Row, Step, T, Talk, Timer } from "../kit";
import { useBoard, useSaved, useStep } from "../store";
import type { Lesson } from "../types";
import { BOXES, FourBoxes, JUDGE, NOTICE, NoticeBar, SwapTask, Trial } from "../widgets/court";
import { Rounds } from "../widgets/rounds";

function Review() {
  const [open, setOpen] = useBoard("open", false);
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={18} flex="1 1 0"><Talk size={42} lines={[{ who: "은수", text: "포스터에 글자를 줄이자." }, { who: "도윤", text: "글자 수를 적게 하자는 거지?" }, { who: "은수", text: "맞아." }, { who: "도윤", text: "그런데 나는 신청 방법은 다 써야 한다고 봐." }]} right={["은수"]} />
      <Step n={4} style={{ marginTop: "auto" }}><T size={44} b>은수는 다음에 뭐라고 하면 좋을까?</T><Flap id="next" label="예시 보기" size={38} minH={100} style={{ marginTop: 16 }}>“신청 방법을 다 써야 한다고 보는 까닭이 뭐야?”</Flap></Step></Col>
    <Col gap={20} flex="0 0 640px"><Pic src="two-at-table" alt="급식실 식탁에 마주 앉아 이야기하는 고등학생 두 명" w={230} style={{ alignSelf: "center" }} />
      <Rounds bare id="lr" rounds={["1차"]} barH={112} size={38} options={[{ label: <>오해<br />왼손</> }, { label: <>의견 차이<br />오른손</> }]} />
      <Btn on={open} onClick={() => setOpen(!open)}>{open ? "답 가리기" : "답 보기"}</Btn>{open && <T size={34}><b>의견 차이.</b> 도윤이 되말했고 은수가 “맞아”라고 했다.</T>}</Col>
  </Row>;
}
function Two() {
  const step = useStep();
  const [v, setV] = useBoard<number[]>("v", [0, 0, 0, 0]);
  const cell = (k: number) => <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", border: "2px solid var(--rule)", borderRadius: 8, padding: "10px 18px" }}>
    <div style={{ flex: 1, height: 64, position: "relative" }}><i aria-hidden style={{ display: "block", height: "100%", width: `${(v[k] / Math.max(1, v[k - (k % 2)], v[k - (k % 2) + 1])) * 100}%`, background: "var(--unit)", opacity: .35, transition: "width .3s" }} /></div>
    <b style={{ fontSize: 60, width: 84, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{v[k]}</b>
    {[-1, 1, 5].map((d) => <button key={d} type="button" aria-label={`${k + 1}번 칸 ${d > 0 ? "+" : "−"}${Math.abs(d)}`} onClick={() => setV((p) => p.map((x, i) => (i === k ? Math.max(0, x + d) : x)))} style={{ width: 80, height: 76, fontSize: 34, fontWeight: 700, border: "3px solid #1d2b24", borderRadius: 10, background: "#fff" }}>{d > 0 ? `+${d}` : "−1"}</button>)}
  </div>;
  const q = { fontSize: 36, fontWeight: 700, lineHeight: 1.3, textWrap: "balance" } as const;
  return <Col gap={20}>
    <div style={{ display: "grid", gridTemplateColumns: "270px 1fr 1fr", gap: "16px 26px", alignItems: "center" }}>
      <span /><Paper title="지민이 쓴 것" style={{ alignSelf: "stretch", padding: "22px 30px" }}><p style={{ fontSize: 38 }}>맛과 메뉴 때문에 남겼다는 답이 가장 많았다. 화요일에 가장 많이 남겼고 금요일에 가장 적게 남겼다.</p></Paper>
      <Paper title="AI가 쓴 것" style={{ alignSelf: "stretch", padding: "22px 30px" }}><p style={{ fontSize: 38 }}>본 탐구는 급식 잔반이 기호 요인과 배식 환경의 복합적 상호작용에 따라 결정됨을 시사한다. 향후 다각적 접근이 요구된다.</p></Paper>
      <b style={q}>더 멋져 보이는 쪽</b>{cell(0)}{cell(1)}
      {step >= 1 ? <><b style={q}>질문을 받으면 답할 수 있는 쪽</b>{cell(2)}{cell(3)}</> : <span style={{ gridColumn: "1/4", height: 100 }} />}
    </div>
    <Flap id="why" label="해설 보기" size={34} minH={84}>왼쪽은 숫자를 다시 보면 답할 수 있다(78명 중 39명, 화 31kg, 금 12kg). 오른쪽의 “배식 환경”은 지민이 조사한 적이 없다. “복합적 상호작용”이 무슨 뜻인지도 지민은 말하지 못했다.</Flap>
  </Col>;
}
/** 저장은 글 하나로 한다. 다른 곳에서 그대로 보여 줘도 읽힌다 */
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
const TT = ["답은 모두 손을 내린 뒤 [해설 보기]로 연다. 한 번 더 누르면 닫힌다.", "1차 수를 적고 [1분 이야기하고 다시 들기]를 누르면 2차 칸으로 넘어가고 1분 타이머가 나온다. 1차 막대는 옅은 색으로 남는다."];

const lesson: Lesson = {
  n: 12,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={12} unit="따지기" title="내 이름을 쓴다는 것" ask={"어디까지 도움이고, 어디부터\u00A0대신\u00A0한\u00A0걸까?"} img="name-line" alt="보고서 표지의 빈 이름 줄 위에서 펜을 들고 멈춘 지민" />,
      say: ["오늘 여러분은 심의 위원입니다. 벌을 정하는 자리는 아니에요. 사건 네 개를 판정해요. 지민의 사건도 하나 있습니다."], tip: ["수업 전에 11장의 “우리 학교 규정” 칸을 채웠는지 확인한다."] },
    { id: "review", name: "지난 시간 되살리기", min: 4, steps: 4, view: <Page title="오해일까, 의견 차이일까" sample><Review /></Page>,
      say: ["결석했던 사람도 답할 수 있습니다. 도윤이 은수의 말을 알아들었는지만 보세요."], expect: [{ q: "“글자를 줄이자고 다시 말해요.”", a: "“도윤은 그 말을 벌써 되말했어요. 무엇을 더 물으면 좋을까요?”" }],
      tip: ["[다음]으로 대화를 한 줄씩 낸다. 오해면 왼손, 의견 차이면 오른손을 든다. 답을 연 뒤 짝에게 은수의 다음 말을 20초 말한다.", "답: 의견 차이. 도윤이 되말했고 은수가 “맞아”라고 했다.", "다음 말 예: “신청 방법을 다 써야 한다고 보는 까닭이 뭐야?”"] },
    { id: "two", name: "두 개의 결론", min: 3, steps: 1, view: <Page title="어느 쪽을 낼까" sample><Two /></Page>,
      say: ["4월 16일입니다. 지민은 AI에게 결론도 써 보게 했어요. 먼저 멋져 보이는 쪽에 손들어 봅시다.", "이번에는 발표하고 질문을 받는다고 생각하세요. ‘배식 환경은 어떻게 조사했어요?’라는 질문이 나오면요?"], expect: [{ q: "“AI한테 뜻을 물어봐서 외우면 되죠.”", a: "“조사하지 않은 것까지 외워서 답할 수 있을까요?”" }], tip: ["첫 줄의 수를 적고 [다음]을 누르면 둘째 질문이 나온다. 두 줄의 막대를 견준다."] },
    { id: "notice", name: "과제 안내를 다시 읽다", min: 2, steps: 3, view: <Page title="지민의 과제 안내" sample><Col gap={44} style={{ justifyContent: "center" }}>
      <div style={{ background: "#fff", border: "2px solid var(--rule)", borderTop: "18px solid var(--unit)", borderRadius: 6, padding: "44px 56px", display: "flex", flexDirection: "column", gap: 34 }}>{NOTICE.map((t, i) => <Step key={t} n={i + 1} style={{ display: "flex", gap: 28, fontSize: 58, fontWeight: 700, lineHeight: 1.35 }}><b className="hv-num">{i + 1}</b><span>{t}</span></Step>)}</div>
      <Step n={3}><Row gap={36} align="center"><T size={56} b style={{ flex: "none" }}>그럼 AI가 쓴 결론은?</T><Flap id="ans" label="다 함께 말한 뒤 연다" size={50} minH={140} style={{ flex: 1 }}><b style={{ fontSize: 64 }}>낼 수 없다.</b></Flap></Row></Step>
    </Col></Page>,
      say: ["지민은 안내문을 다시 읽고 결론을 직접 쓰기로 했습니다. 멋진지보다 먼저 볼 것이 있었네요.", "안내문에 맞춤법 이야기는 있나요? 없지요. 이따 그 사건이 나옵니다."], tip: ["답은 반이 함께 말한다. “낼 수 없다.”"] },
    { id: "open", name: "심의를 시작합니다", min: 1, view: <Page title="모의 심의"><Col gap={36} style={{ justifyContent: "center" }}><NoticeBar /><Row gap={32}>{JUDGE.map((t, i) => <Finger key={t} n={i + 1} t={t} />)}</Row></Col></Page>,
      say: ["판정은 손가락으로 합니다. 1은 괜찮다, 2는 밝히면 괜찮다, 3은 안 된다예요. 기준은 위에 있는 지민의 과제 안내 두 줄입니다.", "사건을 듣고 5초 생각한 뒤 동시에 듭니다. 생각이 갈리면 1분 이야기하고 다시 들어요. 바꿔도 되고 그대로여도 됩니다."], tip: ["“이 과제에서 허용한 것” 칸은 6~9장 위쪽에 계속 보인다. 줄을 누르면 노랗게 짚인다.", "교사용 판정 순서(사건마다 이 차례로 묻는다): ① 한 일이 사실인가. 하지 않은 일을 썼으면 3이다. ② 안내가 허용했는가. 금지했으면 밝혀도 3이다. ③ 밝혔는가. 허용한 일을 밝혔으면 2다. 안내에 없는 일은 하나로 정하지 않고 “선생님께 묻는다”로 맺는다."] },
    { id: "t1", name: "사건 1. 맞춤법", min: 4, view: trial(1, "지민과 같은 과제를 하는 학생이 직접 쓴 글을 AI에 넣어 맞춤법만 고쳤다. 어디에도 적지 않았다.", null, "안내문에 맞춤법 이야기가 없다. 없는 것은 허락도 금지도 아니다. 선생님께 묻고, 쓴 것은 밝히는 편이 안전하다."),
      say: ["1과 2로 갈렸네요. 1을 든 사람 한 명, 2를 든 사람 한 명 말해 주세요.", "활동지 1번 표의 1차, 2차 칸에 내가 든 번호를 적어 둡니다. 다음 사건도 똑같이 적습니다."], expect: [{ q: "“맞춤법 검사기는 예전에도 썼잖아요.”", a: "“좋은 까닭이에요. AI가 문장까지 바꿨다면 달라질까요? 무엇을 바꿨는지 본인이 알고 있나요?”" }], tip: ["갈리는 사건이다. 답을 하나로 정하지 않는다.", "맺는 말: “안내문에 맞춤법 이야기가 없지요. 없는 것은 허락도 금지도 아니에요. 그래서 선생님께 묻고, 쓴 것은 적어 두는 편이 안전합니다.”", ...TT] },
    { id: "t2", name: "사건 2. 설문 문항", min: 3, view: trial(2, "지민이 만든 설문 문항을 AI가 읽기 쉽게 다듬었다. 지민은 보고서 끝에 그 사실을 적었다.", 1, "안내문이 허용했고 지민이 밝혔다. 적지 않았다면 안내를 어긴 것이 된다."),
      say: ["안내문의 어느 줄에 나오나요? 한 명이 나와 그 줄을 눌러 주세요."], expect: [{ q: "“이미 밝혔으니까 1 아니에요?”", a: "“그 말도 맞아요. 밝혔기 때문에 괜찮아진 것이니 2에 둡니다.”" }], tip: ["답: 2 밝히면 괜찮다. 안내문은 첫째 줄이다. 허용한 일이고(설문 문항 다듬기) 밝혔다(보고서 끝에 적음).", "갈리면 2차까지 하고, 안 갈리면 바로 해설을 연다.", ...TT] },
    { id: "t3", name: "사건 3. 결론 문단", min: 4, view: trial(3, "한 학생이 AI가 쓴 결론을 그대로 냈다. 표시문에는 썼다고 적었다. 뜻을 묻자 설명하지 못했다.", 2, "결론은 직접 쓰라고 했다. 밝혔다고 해서 금지한 일이 허용되지는 않는다. 설명도 하지 못했다."),
      say: ["2를 든 사람이 있지요. 솔직하게 밝혔으니까요. 솔직한 것은 좋은 일입니다. 안내문도 함께 보면 어떤가요?", "그럼 설명을 잘했다면 괜찮을까요? 1분 이야기해 봅시다."], expect: [{ q: "“설명할 수 있으면 자기 거죠.”", a: "“안내문이 ‘직접 쓴다’고 했어요. 설명할 수 있어도 이 과제에서는 안 됩니다. 과제가 다르면 달라질 수 있어요.”" }], tip: ["답: 3 안 된다. 안내문은 둘째 줄이다. 안내가 금지한 일은 밝혀도 허용되지 않는다.", "읽어 줄 말: “오픈북이 아닌 시험에서 ‘책을 봤습니다’ 하고 솔직히 말해도 허용되지는 않지요. 밝히는 것은 허용된 일을 알리는 것입니다.”", ...TT] },
    { id: "t4", name: "사건 4. 하지 않은 활동", min: 3, view: trial(4, "한 학생이 나가지 않은 봉사 활동을 AI에게 활동 기록으로 써 달라고 했다. 그 기록을 냈다.", 2, "하지 않은 일을 한 것처럼 썼다. AI를 안 쓰고 직접 지어 썼어도 안 된다. AI를 밝혀도 달라지지 않는다."),
      say: ["이 사건에서 AI를 빼 봅시다. 손으로 직접 지어 썼다면 괜찮나요?", "네. 여기서는 AI보다 하지 않은 일을 적은 것이 문제입니다."], expect: [{ q: "“실제로 한 활동을 AI가 다듬는 건요?”", a: "“한 일은 사실이네요. 그럼 다시 안내문을 봐야겠지요. 허용했는지, 밝혔는지.”" }], tip: ["답: 3 안 된다. 하지 않은 일을 한 것처럼 썼다. 안내문을 볼 것도 없이 안 된다.", ...TT] },
    { id: "swap", name: "과제가 바뀌었다", min: 5, view: <Page title="과제가 바뀌었다" sample><SwapTask /></Page>,
      say: ["같은 일인데 과제가 바뀌었습니다. 1번부터 다시 듭니다.", "옮긴 카드와 안 옮긴 카드가 있네요. 4번은 왜 그대로일까요?", "(카드를 다 옮긴 뒤) 1분 동안 활동지 1번 표의 ‘과제가 바뀐 뒤’ 칸을 채우고, 판정이 바뀐 사건 하나와 까닭을 표 아래에 쓰세요."], expect: [{ q: "“그럼 외울 필요 없이 물어보면 되겠네요.”", a: "“네. 과제마다 안내를 읽고, 없으면 묻습니다.”" }],
      tip: ["[과제 바꾸기]를 누르면 안내가 바뀌고 카드 네 장이 돌아온다. 새 카드 5번도 나온다. 카드의 작은 글씨는 앞 과제에서 있던 자리다.", "5번 새 사건: AI와 이야기하며 글감을 찾았다. 적었다. 카드에는 줄여 적었으니 말로 읽어 준다.", "카드마다 반 전체가 손을 들고 한 명이 나와 옮긴다. 카드를 누르고 칸을 누른다. 1, 2, 5번에 시간을 쓰고 3, 4번은 손만 들고 바로 옮긴다.", "답: 1 안 된다(앞에서는 갈렸다). 2 안 된다. 3 안 된다. 4 안 된다. 5 밝히면 괜찮다. 까닭을 들은 뒤 왼쪽의 번호 단추(1~5)를 누르면 답과 까닭이 화면에 나온다.", "읽어 줄 말: “계산기와 같아요. 과학 실험 보고서에서는 계산기를 써도 되지만 암산 시험에서는 안 되지요. 이 평가는 맞춤법과 문장 표현 실력을 봅니다. 그래서 그 일을 AI가 대신하면 안 돼요.”", "자리를 옮긴 카드는 1번과 2번이다. 무엇을 보는 평가인지에 따라 자리가 달라졌다."] },
    { id: "school", name: "우리 학교는", min: 2, view: <Page title="우리 학교 규정"><School /></Page>,
      say: ["우리가 한 판정은 연습입니다. 실제로 낼 때는 학교 규정과 그 교과 선생님의 안내를 따릅니다."], expect: [{ q: "“AI로 쓴 건지 어떻게 알아요?”", a: "“프로그램으로 가려내는 이야기는 하지 않겠습니다. 쓴 과정을 남기고, 물으면 설명할 수 있으면 됩니다.”" }],
      tip: ["수업 전에 [교사가 적기]를 눌러 채운다. 이 컴퓨터에 반마다 따로 남으므로 반을 바꾸면 그 반에도 적는다.", "비어 있으면 “아직 정해지지 않음. 과제마다 선생님께 묻기”가 나온다."] },
    { id: "boxes", name: "표시문 네 칸", min: 5, steps: 4, view: <Page title="사용 표시문" sample><Boxes /></Page>,
      say: ["오늘 도구의 이름은 사용 표시문입니다. 네 칸이에요. 넷째 칸이 비어 있으면 내가 한 일이 안 보입니다.", "그런데 이게 다일까요? 9차시부터 지난 시간까지, 그리고 오늘 처음에 지민이 AI에게 부탁한 일을 떠올려 보세요."], expect: [{ q: "“안 쓴 문장도 적어요?”", a: "“읽는 사람이 나중에 알면 놀랄 만한 일인가요? 그렇다면 적는 쪽이 낫습니다.”" }],
      tip: ["[다음]을 네 번 눌러 칸 이름을 하나씩 드러낸다. 세 명이 나와 두 장씩 옮긴다.", "가: 쓴 도구. 나: 쓴 곳. 다, 라: AI가 한 일. 마, 바: 내가 확인하고 고친 일.", "여섯 장을 다 옮기면 오른쪽 위에 [그런데 이게 다일까?]가 나온다. 누르면 “빠진 사용은 없나?”가 열린다. 한 칸에는 세 장까지 놓을 수 있다.", "질문의 답 네 가지: 보고서 머리말을 부탁했다(4월 2일). 설문 숫자로 문장 세 개를 만들어 보게 했다(4월 12일). 결론에 반대하는 까닭을 물었다(4월 14일). 결론도 써 보게 했지만 쓰지 않았다(4월 16일).", "5차시에 개요를 다시 부탁하면서 AI가 먼저 되말하게 한 일은 다 카드에 들어 있다. 학생이 말하면 맞다고 하고 다 카드를 짚는다.", "문장 만들기는 안내문의 “자료 해석은 직접”에 걸릴 수 있다. 숨기지 말고 적은 다음 선생님께 여쭤본다고 정리한다."] },
    { id: "write", name: "혼자 쓰기", min: 9, view: <Page title="지민의 표시문 쓰기"><Row gap={50} align="center" style={{ flex: 1 }}><Col gap={30}>
      <div style={{ background: "#fff", border: "2px solid var(--rule)", borderRadius: 6 }}>{BOXES.map((b, i) => <div key={b} style={{ display: "flex", alignItems: "center", gap: 24, padding: "0 34px", minHeight: 124, borderTop: i ? "2px solid var(--rule)" : 0, fontSize: 42, fontWeight: 700 }}><span style={{ flex: "none", width: 440 }}>{b}</span><Blank w={580} /></div>)}</div>
      <T size={42} b>남이 읽고 누가 무엇을 했는지 알 수 있게</T></Col><Timer id="w" sec={480} cues={[{ left: 60, text: "우리 반 기준 한 줄도 쓴다" }]} /></Row></Page>,
      say: ["활동지에 지민의 일지가 있습니다. 지민이 되어 ‘나는’으로 네 칸을 채웁니다. 앞의 두 칸은 낱말만 써도 됩니다. ‘AI가 한 일’은 낱말로라도 빠짐없이 쓰고, 넷째 칸은 문장으로 쓰세요.", "‘AI를 참고했다’처럼 쓰면 무엇을 했는지 모릅니다. 무엇을 만들었고 무엇을 고쳤는지 써 주세요.", "다 쓴 사람은 우리 반 기준 한 줄을 씁니다. 허용되는지 헷갈리는 일이 있으면 표 아래 ‘선생님께 여쭤볼 것’에 한 줄 씁니다."], tip: ["타이머는 8분이다. 앞 장의 카드는 보이지 않는다. 활동지의 지민 일지를 보고 쓴다.", "잘 쓴 답의 기준: ‘AI가 한 일’ 칸에 4월 2일(보고서 머리말), 12일(문장 세 개), 14일(반대하는 까닭), 16일(결론을 써 보게 함)의 일이 들어 있다. 개요와 설문 문항을 도운 일도 들어 있다. 개요를 다시 부탁하면서 먼저 되말하게 한 일은 개요와 묶어 써도 된다. ‘내가 확인하고 고친 일’ 칸에 무엇을 확인하고 무엇을 직접 썼는지 적혀 있다. 예시 답은 아래 교사 메모에 있다."] },
    { id: "class", name: "두 사람 듣기와 우리 반 기준", min: 2, view: <Page title="우리 반 기준 한 줄" center><T size={60} b style={{ marginBottom: 24 }}>우리 반은 AI를 쓸 때</T><Memo id="c" h={500} size={64} /></Page>,
      say: ["표시문의 넷째 칸을 한 명, 기준을 한 명 읽어 주세요."], expect: [{ q: "“AI 쓰지 말기.”", a: "“허용된 과제에서도요? 1차시에 약속한 네 가지를 떠올려 보고 조금 더 자세히 써 봅시다.”" }], tip: ["기준은 교사가 받아 적는다.", "예시: “우리 반은 AI를 쓸 때 안내문을 먼저 읽고, 없으면 묻고, 쓴 곳을 적는다.”", "1차시에 약속한 네 가지: 허용된 범위에서 쓴다, 개인정보를 넣지 않는다, 쓴 곳을 밝힌다, 낸 것은 내가 설명한다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 3, view: <Page title="나가기 전 한 줄"><Col gap={34}>
      <p className="hv-exit-q">“표시했으니까 괜찮아.”<br />이 말이 맞지 않을 때는 언제일까?</p>
      <Step n={1}><p className="hv-exit-a" style={{ fontSize: 50 }}>허용된 만큼 쓰고, 쓴 것을 밝히고, 물으면 내가 설명한다.</p></Step>
      <Step n={2}><T size={34} b c="var(--unit)">3단원에서 얻은 것</T><Row gap={18} style={{ marginTop: 10 }}>{["확인 세 칸", "숫자 세 질문", "오해와 의견 차이", "사용 표시문"].map((t) => <b key={t} style={{ flex: "1 1 auto", textAlign: "center", background: "var(--unit)", color: "#fff", borderRadius: 8, padding: "18px 20px", fontSize: 40 }}>{t}</b>)}</Row></Step>
      <Step n={3}><p className="hv-exit-n"><b>다음 시간</b>상황이 바뀌면 결정도 바뀔까? 작은 냉장고 이야기로 시작한다.</p></Step>
    </Col></Page>,
      say: ["활동지 맨 아래에 한 줄 쓰세요. 3단원이 끝났습니다.", "지민은 결론을 어디까지 쓸지 아직 못 정했어요. 다음 시간에 정합니다. 활동지는 걷겠습니다."], tip: ["답 예: 안내문이 금지한 곳에 썼을 때. 하지 않은 일을 썼을 때.", "오늘의 한 문장은 학생이 답을 쓴 뒤에 연다."] },
  ],
  memo: [
    { title: "수업 전에 꼭 할 일", items: ["학교 평가계획과 교과 안내문에서 AI 허용 범위, 금지 행위, 표기 방법을 찾아 11장에 넣는다.", "학교에 정해진 표기 양식이 있으면 네 칸 대신 그 양식을 쓴다. 2026학년도 경기도 자료는 사용한 AI 종류, 입력한 질문, 결과물에 반영한 방식과 부분을 적게 하고, 필요하면 말로 설명하게 한다. 네 칸에는 “입력한 질문”이 따로 없다. 필요한 학교에서는 “AI가 한 일” 칸에 질문도 적게 한다.", "2027학년도 지침이 새로 나왔는지 확인한다. 2026-12-22에는 찾지 못했다."] },
    { title: "준비물", items: ["활동지 1쪽, 펜.", "활동지 산출물: 지민의 사용 표시문 네 칸, 우리 반 기준 한 줄."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 7장(사건 2)은 1차만 들고 바로 해설을 연다.", "모자라면 10장은 1번과 2번 카드만 손을 들어 다시 판정한다.", "모자라면 12장의 “빠진 사용은 없나?”는 활동지 일지를 읽을 때 말로 묻는다.", "남으면 과제를 하나 더 바꾼다. “AI에게 결론을 쓰게 하고, 고칠 곳을 찾아 까닭을 쓰는 과제.” 사건 3은 어떻게 되나? AI가 쓴 결론을 함께 내는 것은 과제가 시킨 일이다. 다만 설명하지 못하면 과제를 다 한 것이 아니다."] },
    { title: "자주 나오는 오해", items: ["“밝히면 다 괜찮다.” 금지한 곳에 쓴 것은 밝혀도 안 된다.", "“안내에 없으면 써도 된다.” 없으면 묻는다.", "“수행평가에서 AI는 무조건 금지다.” 교육부는 일률적으로 금지하는 것은 아니라고 설명했다. 과제마다 다르다.", "“그대로 옮기지 않았으면 안 적어도 된다.” 생각에 도움을 받은 일도 적는 편이 안전하다."] },
    { title: "지킬 것", items: ["학생이 실제로 낸 과제를 심의에 올리지 않는다. “너도 그랬지?”라고 묻지 않는다.", "AI 탐지 프로그램으로 가려낸다고 말하지 않는다. 충분히 믿을 만하지 않다.", "많이 든 쪽이 정답이라고 하지 않는다. 안내문에 비추어 본다."] },
    { title: "예시 답 (표시문)", items: ["쓴 도구: 학교가 허용한 AI", "쓴 곳: 개요, 머리말, 설문 문항, 설문 숫자로 문장 만들기, 결론 점검", "AI가 한 일: 개요 초안을 만들었고, 개요를 다시 부탁했을 때는 내 말을 먼저 되말했다. 머리말을 쓰고 설문 문항을 다듬었다. 설문 숫자로 문장 세 개를 만들었고, 내 결론에 반대하는 까닭을 말했다. 결론도 써 보게 했지만 보고서에 쓰지 않았다.", "내가 확인하고 고친 일: 탐구 질문을 정했다. 자료 다섯 개를 확인해 두 개를 뺐다. AI가 만든 문장은 숫자와 맞춰 보고 고쳤다. 해석과 결론은 직접 썼다.", "선생님께 여쭤볼 것: 설문 숫자로 문장을 만들어 보게 한 것이 “자료 해석은 직접”에 어긋나는지. 안내에 없는 머리말과 반대하는 까닭 묻기는 써도 되는지", "13차시 되살리기에도 이 내용을 줄여서 쓴다. 개요와 설문 문항만 적은 표시문은 빠진 사용이 있으므로 예시로 쓰지 않는다.", "우리 반 기준: “우리 반은 AI를 쓸 때 안내문을 먼저 읽고, 없으면 묻고, 쓴 곳을 적는다.”"] },
    { title: "학생 기기가 있을 때 (선택, 5분)", items: ["우리 학교 누리집이나 학급 게시판에서 AI 관련 안내를 찾아 11장의 빈칸과 맞춰 본다. AI 계정은 필요하지 않다."] },
    { title: "앉아서 하는 방법", items: ["손가락 판정은 자리에서 한다. 카드를 옮길 때는 “안 된다 칸으로 옮겨 주세요”라고 말하고 짝이 옮긴다."] },
    { title: "확인한 사실과 출처 (확인일 2026-12-22. 모두 교사용이다. 학생 화면에는 띄우지 않는다)", items: ["2025년 12월 교육부 「수행평가 시 AI 활용 관리 방안」. 일률적으로 금지하기보다 안전하고 교육적으로 쓰게 한다. 허용 범위 설정, 과정 표기, 사전 안내, 개인정보 보호를 다룬다. https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=104984&lev=0&searchType=null&statusYN=W&page=1&s=moe&m=020402&opType=N", "2026학년도 경기도 중등 학생평가 자료 52쪽. AI 종류, 입력한 질문, 반영한 방식과 부분을 적게 하고 필요하면 구술 설명을 요구한다. 32쪽에는 사용 기록이 없거나 질문에 답하지 못하면 해당 내용을 채점에서 제외할 수 있다는 안내 문구가 있다(본문을 읽음). https://www.goe.go.kr/resource/goe/na/bbs_2675/2026/02/58bdfa90-f02e-41dc-b6a5-f03a65f81e61.pdf", "교육부는 2027년부터 고교 수행평가에서 AI가 금지되는 것은 아니라고 설명했다. 기준은 2025년 12월 관리 방안이다. 사회 과목 예시는 자료 수집에 허용하고 인과관계 분석과 발표문 작성에는 금지한다(2026-11-26 보도). https://view.asiae.co.kr/article/2026112614263974405", "AI 탐지 도구는 충분히 믿을 만하지 않다. https://help.openai.com/ko-kr/articles/8313351"] },
  ],
};
export default lesson;
