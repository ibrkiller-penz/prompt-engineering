import { Col, Btn, Cover, Match, Memo, Page, Pic, Row, Step, T, Table, Timer, Vote } from "../kit";
import { useBoard, useStep } from "../store";
import type { Lesson } from "../types";
import { Bets, CLAIMS, Gather, KIND, OpenSources } from "../widgets/open-source";

const FOUR = [
  { q: "“간단하게”라고 했더니 짧게 줄여 왔다. 나는 쉬운 말로 써 달라는 뜻이었다.", a: 0, why: "되말해 보면 드러난다. 6차시 태오의 “간단하게”다." },
  { q: "안내문에 박람회가 3월 27일로 적혀 있다. 학교 공지는 3월 26일이다.", a: 1, why: "되말해서는 못 찾는다. 공지를 열어 봐야 한다." },
  { q: "“보기 좋게”라고 했더니 그림을 가득 넣었다. 나는 글자를 키워 달라는 뜻이었다.", a: 0, why: "“보기 좋게”가 서로 달랐다." },
  { q: "참고 자료 이름을 도서관에서 찾았는데 나오지 않는다.", a: 1, why: "내 뜻을 잘 알아들었어도 생기는 일이다." },
];
function Hands() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("open", {});
  return <>
    <Row gap={36} align="center"><Pic src="too-many-leaflets" alt="두 팔 가득 안내 책자를 안은 학생" w={210} /><p style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.45 }}>뜻이 어긋났으면 <span style={{ color: "#1f66a8" }}>왼손</span>, 사실을 확인해야 하면 <span style={{ color: "#74459f" }}>오른손</span>.</p></Row>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 22 }}>{FOUR.map((x, i) => <Step key={i} n={i} style={{ minHeight: 0, display: "flex" }}>
      <button type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ flex: 1, textAlign: "left", background: open[i] ? "#fff6d0" : "#fff", border: "4px solid #5d7568", borderRadius: 8, padding: "18px 28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <span style={{ fontSize: open[i] ? 32 : 42, lineHeight: 1.4, fontWeight: 500 }}><b>{i + 1}.</b> {x.q}</span>
        {open[i] && <span style={{ display: "flex", gap: 24, alignItems: "center", fontSize: 36, lineHeight: 1.35 }}><b style={{ flex: "none", fontSize: 56, color: "#fff", background: x.a ? "#74459f" : "#1f66a8", borderRadius: 8, padding: "2px 24px" }}>{x.a ? "사실" : "뜻"}</b>{x.why}</span>}
      </button></Step>)}</div>
  </>;
}
function Law() {
  return <><p style={{ fontSize: 42, lineHeight: 1.45, fontWeight: 500 }}><b>2023년 미국.</b> 변호사가 AI가 알려 준 재판 사건을 법원에 냈다. 그는 AI에게 진짜 사건인지 물어보기도 했다.</p><p style={{ fontSize: 56, fontWeight: 700 }}>AI는 뭐라고 했을까?</p><Vote id="law" size={50} options={["진짜 있다", "잘 모르겠다", "사실은 없다"]} /></>;
}
function LawAnswer() {
  const [v] = useBoard<number[]>("vote:law", [0, 0, 0], true);
  const line = (n: number, c: React.ReactNode, hot?: boolean) => <Step n={n}><p style={{ fontSize: hot ? 76 : 50, fontWeight: hot ? 700 : 500, lineHeight: 1.4, color: hot ? "#c93a22" : undefined }}>{c}</p></Step>;
  return <>
    {v.some(Boolean) && <p style={{ fontSize: 34 }}>우리 반 짐작: 진짜 있다 {v[0]}명, 잘 모르겠다 {v[1]}명, 사실은 없다 {v[2]}명</p>}
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 48 }}>{line(1, "AI는 진짜 사건이라고 답했다. 법률 자료 사이트에서 찾을 수 있다고도 했다.")}{line(2, "그 사건은 없었다.", true)}{line(3, <>2023년 6월 22일, 법원은 변호사들과 법률사무소에 <b>5,000달러</b>를 내라고 했다.</>)}</div>
    <p style={{ fontSize: 28, color: "#41574b" }}>Mata v. Avianca, 미국 뉴욕 남부 연방법원 명령문(2023-06-22). 확인일 2026-12-22</p>
  </>;
}
function Preface() {
  const [big, setBig] = useBoard<number | null>("big", null);
  return <div className="hv-paper" style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px" }}>{CLAIMS.map((t, i) => <Step key={i} n={i + 1} style={{ flex: big === i ? 1.7 : 1, minHeight: 0, display: "flex" }}><button type="button" aria-pressed={big === i} onClick={() => setBig(big === i ? null : i)} style={{ width: "100%", display: "flex", gap: 26, alignItems: "center", textAlign: "left", borderRadius: 8, padding: "0 20px", fontSize: big === i ? 56 : 46, fontWeight: big === i ? 700 : 500, lineHeight: 1.3, background: big === i ? "#ffe27a" : "transparent" }}><b className="hv-num">{i + 1}</b><span>{t}</span></button></Step>)}</div>;
}
const MEAN = ["자료에 같은 내용이 있다", "자료는 있는데 글과 다르다", "자료가 나오지 않는다"];
function Guess() {
  return <><Row gap={36} align="stretch">
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, justifyContent: "space-between" }}><T size={46} b>맡은 주장 하나. 자료를 찾으면 어떻게 나올까?</T><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>{KIND.map((k, i) => <p key={k} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "14px 8px 16px", textAlign: "center", fontSize: 44, fontWeight: 700, whiteSpace: "nowrap" }}>{i + 1} {k}<span style={{ display: "block", fontSize: 28, fontWeight: 500, color: "#dcefe4", marginTop: 4 }}>{MEAN[i]}</span></p>)}</div></div>
    <div style={{ width: 600, flex: "none", whiteSpace: "nowrap" }}><Timer id="bet" sec={150} size={100} /></div>
  </Row><Bets /></>;
}
function Name() {
  const three = useStep() >= 2;
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40, justifyContent: "center" }}>
    <Step n={1}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>{[["뜻 확인", "서로 같은 뜻인지 물어본다.", "#1f66a8"], ["사실 확인", "자료를 열어 맞춰 본다.", "#74459f"]].map(([k, d, c]) => <div key={k} style={{ background: "#fff", borderTop: `16px solid ${c}`, borderRadius: 6, padding: "34px 44px" }}><p style={{ fontSize: 72, fontWeight: 700, color: c }}>{k}</p><p style={{ fontSize: 48, marginTop: 10 }}>{d}</p></div>)}</div></Step>
    <Step n={2}><p style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>확인 세 칸</p><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{KIND.map((k, i) => <p key={k} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "40px 10px", textAlign: "center", fontSize: 60, fontWeight: 700 }}>{three && i + 1} {k}</p>)}</div></Step>
  </div>;
}
function Write() {
  const [show, setShow] = useBoard("show", false);
  return <>
    <Table id="w" size={38} widths={["9%", "27%", "15%", "21%", "28%"]} head={["번호", "열어 볼 곳", "결과", "쓴다, 고친다, 뺀다", "고친 문장이나 뺀 까닭"]} rows={[["(예) 1", "경기도교육청 자료, 기사", "확인함", "쓴다", "출처를 함께 적는다"]]} />
    <Row gap={32} align="stretch" style={{ flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 18, justifyContent: show ? "flex-start" : "center" }}><T size={show ? 40 : 60} b>2~5번 가운데 세 개를 고른다.<br />2번이나 3번은 꼭 넣는다.</T><div><Btn on={show} onClick={() => setShow(!show)}>{show ? "자료 가리기" : "자료 다시 보기"}</Btn></div>
        {show && <ul className="hv-paper yellow" style={{ flex: 1, padding: "14px 28px", fontSize: 32, lineHeight: 1.36, listStyle: "none", display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}><li>뉴시스 2025-06-16, 경기도교육청 자료 인용</li><li>2024년 경기도 학교 2503곳과 유치원 281곳: 잔반 6만 3063톤, 처리 비용 112억 3018만 원</li><li>잔반 총량: 2022년 6만 3997톤, 2023년 6만 3991톤</li><li>4번 검색 결과 0건, 5번 이름과 날짜와 자리 없음</li></ul>}</div>
      <div style={{ width: 600, flex: "none", alignSelf: "center", whiteSpace: "nowrap" }}><Timer id="w" sec={480} size={150} /></div>
    </Row>
  </>;
}
/** 14장. 짝이 본 다음에야 고친 문장의 예시를 연다 */
function Hear() {
  const [ex, setEx] = useBoard("ex", false);
  return <Row gap={50} style={{ flex: 1 }}><Col gap={30} style={{ justifyContent: "center" }}><T size={56} b>고친 문장에 자료에 없는<br />숫자나 낱말이 있나?</T><Row gap={24}>{[["있으면", "밑줄"], ["없으면", "○"]].map(([a, b]) => <div key={a} style={{ flex: 1, background: "#fff", border: "3px solid #1d2b24", borderRadius: 8, padding: "26px 0", textAlign: "center", fontSize: 50 }}>{a} <b>{b}</b></div>)}</Row>
    {ex ? <div className="hv-paper yellow" style={{ padding: "16px 28px", fontSize: 34, lineHeight: 1.4, display: "flex", flexDirection: "column", gap: 12 }}><p><b>2번</b> 2024년 경기도 학교와 유치원의 급식 잔반은 약 6만 3천 톤이다.</p><p><b>3번</b> 경기도 급식 잔반 총량은 2022년 6만 3997톤에서 2024년 6만 3063톤으로 조금 줄었다. 빼도 된다.</p></div> : <Memo id="a" label="한 명의 고친 문장" h={190} size={46} />}
    <div><Btn on={ex} onClick={() => setEx(!ex)}>{ex ? "예시 가리기" : "예시 보기"}</Btn></div></Col><div style={{ flex: "none", width: 580, alignSelf: "center" }}><Timer id="pair" sec={60} size={200} label="짝이 본다" /></div></Row>;
}

const lesson: Lesson = {
  n: 9,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={9} unit="따지기" title="그 자료, 정말 있을까" ask={"자료 이름이 적혀 있으면 믿어도\u00A0될까?"} img="empty-book" alt="펼친 책의 가운데가 비어 있는 모습" />,
      say: ["오늘부터 3단원입니다. 지난 네 시간은 내 뜻을 맞추는 연습이었어요. 오늘은 받은 글이 맞는지 따져 봅니다."] },
    { id: "review", name: "지난 시간 되살리기", min: 4, steps: 3, view: <Page title="뜻이 어긋났나, 사실을 확인해야 하나"><Hands /></Page>,
      say: ["지난주에 축제 카드에서 무엇을 뺐는지 짝에게 하나만 말해 보세요. 20초.", "이제 네 문제입니다. 속으로 정하고, 제가 ‘하나 둘 셋’ 하면 동시에 듭니다. 뜻이 어긋났으면 왼손, 사실을 확인해야 하면 오른손이에요."], expect: [{ q: "“2번은 AI가 제 말을 못 알아들은 거 아니에요?”", a: "“부탁은 알아들었어요. 날짜가 틀렸지요. 다시 설명하면 고쳐질까요, 공지를 봐야 할까요?”" }],
      tip: ["[다음]마다 카드가 한 장씩 나온다. 손을 든 뒤 카드를 누르면 답이 나온다.", "1번: 뜻. 되말해 보면 드러난다. 6차시 태오의 “간단하게”다.", "2번: 사실. 되말해서는 못 찾는다. 공지를 열어 봐야 한다.", "3번: 뜻. “보기 좋게”가 서로 달랐다.", "4번: 사실. 내 뜻을 잘 알아들었어도 생기는 일이다."] },
    { id: "law", name: "변호사가 AI에게 물었다", min: 2, view: <Page title="“이거 진짜 사건이야?”"><Law /></Page>,
      say: ["실제로 있었던 일입니다. AI의 대답을 짐작해 보세요. 5초 생각하고 동시에 듭니다."], expect: [{ q: "“물어보면 없다고 했을 것 같아요.”", a: "“그럴 수도 있겠네요. 다음 장에서 봅시다.”" }], tip: ["손가락 1, 2, 3을 동시에 들고 수를 넣는다. 답은 다음 장에서 연다."] },
    { id: "lawans", name: "AI의 대답", min: 2, steps: 3, view: <Page title="“실제로 있습니다.”"><LawAnswer /></Page>,
      say: ["AI에게 ‘진짜야?’라고 묻는 것은 확인이 아니었습니다. 답을 쓴 사람에게 ‘맞게 썼지?’ 하고 다시 묻는 것과 같아요. 자료를 열어 봐야 했습니다.", "벌을 받은 까닭은 AI를 써서가 아닙니다. 없는 사건을 확인하지 않고 냈고, 문제가 된 뒤에도 바로 바로잡지 않았기 때문입니다."], expect: [{ q: "“다른 AI한테 물어보면요?”", a: "“그 AI도 같은 말을 할 수 있어요. 두 AI의 답이 같아도 자료를 본 것은 아닙니다.”" }], tip: ["세 줄을 하나씩 드러낸다."] },
    { id: "preface", name: "지민이 받은 머리말", min: 2, steps: 5, view: <Page title="지민이 받은 머리말" sample><Preface /></Page>,
      say: ["4월 2일입니다. 지민은 탐구 질문을 정했고, AI에게 머리말을 부탁했어요. 지민의 뜻은 잘 전해졌습니다.", "읽어 보면 어떤가요? 숫자도 있고 자료 이름도 있지요. 1차시에 못 찾은 자료 두 개, 기억나요? 오늘 그게 어느 것인지 나옵니다."], expect: [{ q: "“4번 이름이 수상해요.”", a: "“이름만 보고 정하지 말고 이따 열어 봅시다. 1번은 믿을 만해 보이나요? 왜요?”" }], tip: ["다섯 줄이 한 줄씩 나온다. 줄을 누르면 크게 보인다."] },
    { id: "bet", name: "열기 전에 먼저 걸기", min: 4, view: <Page title="우리 모둠은 어디에 걸까"><Guess /></Page>,
      say: ["모둠 번호와 주장 번호가 같습니다. 1모둠은 1번, 2모둠은 2번을 맡아요.", "자료를 찾아 열면 셋 가운데 어떻게 나올지 모둠에서 정하세요. 1 확인함은 자료에 같은 내용이 있다, 2 내용이 다름은 자료는 있는데 글과 다르다, 3 찾지 못함은 자료가 안 나온다는 뜻입니다. 왜 그렇게 보는지도 한마디 준비합니다.", "정했으면 활동지 표의 ‘짐작’ 칸에 숫자를 쓰세요. 다른 모둠이 맡은 주장도 각자 짐작을 적어 둡니다."], expect: [{ q: "“다 가짜 같아요.”", a: "“그렇게 걸어도 됩니다. 까닭을 한마디 붙여 주세요.”" }], tip: ["세 칸의 뜻(교사용 기준): 자료에 같은 내용이 있으면 확인함. 자료는 있는데 곳, 해, 대상, 크기 가운데 하나라도 다르면 내용이 다름. 자료 자체를 찾을 수 없으면 찾지 못함.", "타이머는 2분 30초다. 끝나면 모둠마다 손가락 1, 2, 3을 들고, 교사가 모둠 칸의 숫자를 누른다. 같은 숫자를 다시 누르면 지워진다.", "여기서 넣은 짐작이 7장부터 10장까지 따라 나온다."] },
    { id: "one", name: "1번 열기", min: 3, view: <Page title="1번. 112억 원"><OpenSources ids={[0]} /></Page>,
      say: ["나온 사람이 자료를 소리 내어 읽어 주세요. 앉은 사람은 네 가지를 맞춰 봅니다. 어디, 언제, 무엇, 얼마.", "맞았습니다. AI가 쓴 말에는 맞는 것도 있어요. 다 버리면 쓸 수 있는 자료까지 잃습니다.", "활동지 1번 표의 1번 줄에 결과 번호를 쓰고, 다른 낱말이나 없는 것을 적으세요. 없으면 ‘없음’이라고 씁니다. 10초입니다."], expect: [{ q: "“진짜였어요?”", a: "“실제 기사입니다. 그래서 열어 봐야 압니다.”" }],
      tip: ["1모둠 학생이 나와 [자료 열기]를 누른다. 주장의 낱말을 누르면 자료의 같은 자리가 밝아지고, [같다]나 [다르다]로 표시를 남긴다. 읽은 뒤 세 칸 가운데 하나를 고른다.", "정답: 확인함. 곳(경기도), 해(2024년), 대상(학교와 유치원), 금액이 모두 맞는다. 답과 까닭은 [해설 보기]를 누르면 화면에도 나온다.", "판정 기준: 주장의 낱말을 하나씩 자료에서 찾는다. 모두 같으면 확인함이다. “112억 원 넘게”와 자료의 “112억 3018만 원”은 같은 말로 본다.", "잘못 눌렀으면 [덮고 다시]를 누른다."] },
    { id: "twothree", name: "2번과 3번 열기", min: 5, view: <Page title="같은 기사인데 어디가 다를까"><OpenSources ids={[1, 2]} /></Page>,
      say: ["2번은 숫자만 찾으면 맞아 보입니다. 숫자 옆에 있는 낱말까지 맞춰 보세요.", "3번은 세 해의 숫자를 순서대로 읽어 봅시다. 늘었나요?", "(하나씩 다 본 뒤) 활동지 1번 표의 2번, 3번 줄에도 결과 번호와 다른 낱말을 적으세요."], expect: [{ q: "“6만 3천은 맞으니까 확인함 아니에요?”", a: "“보고서에 ‘전국’이라고 쓰면 읽는 사람은 무엇을 믿게 될까요?”" }, { q: "“그럼 잔반이 줄고 있다고 써도 돼요?”", a: "“이 기사의 총량은 그렇습니다. 다른 방법으로 재면 어떤지는 다음 시간에 봅니다.”" }],
      tip: ["위의 2번, 3번을 눌러 바꾼다. 한 번에 주장 하나만 크게 보인다. 2모둠이 2번을, 3모둠이 3번을 연다.", "2번 정답: 내용이 다름. 다른 낱말은 “전국”. 숫자는 맞고 곳이 다르다. “학교”도 정확히는 “학교와 유치원”이다.", "3번 정답: 내용이 다름. 다른 낱말은 “크게 늘고”. 자료의 총량은 조금 줄었다.", "판정 기준: 자료가 있고 숫자도 나오지만 낱말 하나라도 다르면 내용이 다름이다. 읽어 줄 말: “2번은 숫자는 맞고 ‘전국’이 틀렸어요. 3번은 세 해의 숫자를 읽어 보면 늘지 않고 조금 줄었어요.”"] },
    { id: "fourfive", name: "4번과 5번 열기", min: 5, view: <Page title="열어 보려고 했는데"><OpenSources ids={[3, 4]} hands /></Page>,
      say: ["찾지 못했다는 말은 우리가 어디까지 해 봤는지 알려 줍니다. 거짓이라고 하려면 또 다른 증거가 필요해요.", "그래도 보고서에는 못 씁니다. 읽는 사람이 열어 볼 수 없으니까요.", "활동지 1번 표의 4번, 5번 줄에도 결과 번호와 없는 것을 적으세요."], expect: [{ q: "“가짜 이름이니까 당연히 거짓이죠.”", a: "“이 예시는 수업용으로 지어낸 것이에요. 지민은 그걸 모르고 검색 결과만 봤어요. 지민이 말할 수 있는 건 어디까지일까요?”" }],
      tip: ["4모둠이 4번, 5모둠이 5번을 연다. 둘 다 열면 [손들기]가 켜진다. 누르면 “1차시에 지민이 찾지 못한 두 개가 이것이다”와 물음이 나온다.", "4번 정답: 찾지 못함. 이름과 호수가 있어도 나오지 않았다.", "5번 정답: 찾지 못함. 누가 언제 말했는지 없어서 찾기를 시작할 수 없다.", "손들기 해설: “거짓”이라고 쓰지 않는다. 우리가 한 일은 찾아본 것까지다. 근거로 쓰지 않으면 된다.", "읽어 줄 말: “교실에서 지갑을 못 찾았다고 지갑이 없다고 말할 수는 없지요. ‘찾아봤는데 나오지 않았다’까지만 말할 수 있어요.”"] },
    { id: "gather", name: "세 칸에 모으기", min: 4, view: <Page title="이제 어떻게 할까"><Gather /></Page>,
      say: ["짐작과 결과가 달랐던 모둠은 어디인가요? 무엇을 보고 그렇게 걸었는지 말해 주세요.", "4번은 생각이 갈리네요. 더 찾아보자는 사람, 어디를 찾을까요?"], expect: [{ q: "“3번은 그냥 빼는 게 편해요.”", a: "“그래도 됩니다. 머리말에 꼭 필요한지 생각해 보고 정하세요.”" }],
      tip: ["판정 기준: 확인함이면 쓴다. 내용이 다름이면 자료에 맞게 고치거나 뺀다. 찾지 못함이면 뺀다. 카드를 누르고 [해설 보기]를 누르면 답과 까닭이 화면에 나온다.", "학생 두 명이 나와 카드를 칸으로 옮긴다. 이어 카드를 누르고 반 전체가 손가락 1(쓴다), 2(고친다), 3(뺀다)을 들면 많은 쪽을 누른다. 카드에 도장이 찍힌다.", "1번: 확인함, 쓴다. 출처를 함께 적는다.", "2번: 내용이 다름, 고친다.", "3번: 내용이 다름, 고친다. 빼도 된다.", "여기서는 쓴다, 고친다, 뺀다까지만 정한다. 고친 문장은 읽어 주지 않는다. 활동지에서 각자 쓰고, 예시는 14장에서 연다.", "4번: 찾지 못함, 뺀다. 갈리는 카드. “더 찾아본다”도 좋은 답이다. 다만 찾을 때까지는 근거로 쓰지 않는다.", "5번: 찾지 못함, 뺀다. 급식실 선생님께 직접 물어 새 자료를 만드는 것도 방법이다. 그때는 이름을 써도 되는지 여쭙고 날짜를 적는다."] },
    { id: "name", name: "오늘 한 일의 이름", min: 3, steps: 2, view: <Page title="사실 확인"><Name /></Page>,
      say: ["지민의 AI는 뜻을 잘 알아들었습니다. 그런데 다섯 문장 가운데 그대로 쓸 수 있는 것은 하나였어요. 둘은 고쳐야 했고, 둘은 찾지 못했습니다. 뜻이 잘 전해진 것과 내용이 맞는 것은 따로 확인해야 합니다.", "2차시에 AI가 이어질 말을 고른다고 했지요. 자료 이름도 그럴듯하게 이어 쓸 수 있습니다. 웹을 검색해 주는 AI도 자료를 잘못 옮길 때가 있어요."], expect: [{ q: "“링크를 주면 믿어도 돼요?”", a: "“링크를 열고, 그 안에 같은 말이 있는지까지 봅니다.”" }], tip: ["먼저 “뜻 확인”과 “사실 확인”을 나란히, 다음에 세 칸을 드러낸다."] },
    { id: "where", name: "어디를 열어야 할까", min: 2, view: <Page title="어디를 열까"><Match id="where" size={40} left={["숫자와 통계", "논문", "누가 한 말", "학교 일정"]} right={["학교 공지", "말한 사람의 이름, 날짜, 자리", "숫자를 낸 기관의 자료", "도서관과 학술 검색"]} answer={[2, 3, 1, 0]} why={["숫자를 낸 기관의 자료. 기사를 봤다면 기사가 인용한 기관까지 간다.", "도서관과 학술 검색. 제목이 나오면 내용도 본다.", "말한 사람의 이름, 날짜, 자리.", "학교 공지. 가장 최근 것을 본다."]} /></Page>,
      say: ["우리가 오늘 본 것은 기사였습니다. 그 기사는 경기도교육청 자료를 인용했어요. 그 자료가 처음 나온 자료입니다.", "처음 나온 자료를 찾기 어려우면, 어디까지 봤는지 적습니다. 지금부터 활동지로 갑니다."],
      tip: ["자리에서 말하면 교사가 왼쪽을 누르고 오른쪽을 누른다. 같은 짝을 다시 누르면 선이 지워진다. [맞춰 보기]를 켠 뒤 왼쪽 카드를 누르면 해설이 나온다.", "숫자와 통계: 숫자를 낸 기관의 자료. 논문: 도서관과 학술 검색. 누가 한 말: 말한 사람의 이름, 날짜, 자리. 학교 일정: 학교 공지."] },
    { id: "write", name: "혼자 쓰기", min: 9, view: <Page title="지민의 머리말, 내가 정리한다"><Write /></Page>,
      say: ["앞의 표는 다 같이 채웠습니다. 이제 2번부터 5번 가운데 세 개를 골라 처리를 쓰고, 고친 문장도 스스로 만드세요. 1번은 예시로 썼습니다.", "고친 문장은 자료에 있는 말로만 쓰세요. 새 숫자를 넣지 않습니다."], tip: ["타이머는 8분이다. [자료 다시 보기]를 눌러 표 아래에 계속 띄워 둔다.", "돌아다니며 볼 것: “거짓”이라고 쓴 학생에게 “무엇을 해 봤나요?”라고 묻는다.", "잘 쓴 답의 기준: 고친 문장에 자료에 없는 새 숫자나 새 낱말이 없다. 2번은 “전국”이 “경기도”로, 3번은 “크게 늘고”가 “조금 줄었다”로 바뀌었거나 뺐다. 예시 답은 아래 교사 메모에 있다."] },
    { id: "hear", name: "짝과 바꿔 보기", min: 2, view: <Page title="짝과 활동지를 바꾼다"><Hear /></Page>,
      say: ["짝과 활동지를 바꾸세요. 고친 문장만 봅니다. 자료에 없는 숫자나 낱말이 있으면 밑줄을 긋고, 없으면 ○표 합니다. 고친 문장이 없으면 뺀 까닭을 봅니다. 자료의 무엇과 다른지, 무엇을 못 찾았는지 적혀 있으면 ○입니다. 1분입니다. ([시작]을 누른다.)", "(1분 뒤) 밑줄을 받은 사람 가운데 한 명이 읽어 주세요. 어디를 바꾸면 될까요?", "(예시 보기를 누르고) 이렇게 고칠 수도 있습니다. 내 문장과 견주어 보세요."], expect: [{ q: "“경기도가 전국에서 제일 많다”처럼 새 말이 붙는다", a: "“그 말도 자료에 있었나요? 없으면 하나 더 확인해야 하네요.”" }, { q: "밑줄을 받은 사람이 없다", a: "“그러면 ○를 받은 문장 하나를 들어 봅시다.”" }], tip: ["읽은 문장을 교사가 받아 적거나 학생이 나와 쓴다. [예시 보기]는 한 명의 문장을 들은 뒤에 누른다. 받아 적은 글은 [예시 가리기]를 누르면 다시 나온다.", "짝이 없으면 셋이 돌려 본다. 읽기가 느린 학생은 한 문장만 본다. ○와 밑줄은 점수가 아니라 고칠 곳 표시다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Page title="나가기 전 한 줄" center><p className="hv-exit-q">친구가 말한다. “AI한테 진짜냐고 물어봤어. 진짜래.”<br />뭐라고 답할까?</p><Step n={1} style={{ marginTop: 40 }}><p className="hv-exit-a">이름이 있어도, 열어서 맞춰 본 것만 근거로 쓴다.</p></Step><Step n={2} style={{ marginTop: 40 }}><p className="hv-exit-n"><b>다음 시간</b>숫자가 다 맞는데 말이 틀릴 수 있을까?</p></Step></Page>,
      say: ["활동지 맨 아래에 한 줄로 답을 쓰세요.", "다음 시간에는 지민의 설문 결과가 나옵니다. 숫자는 맞는데 문장이 틀린 것을 찾아요. 활동지는 걷겠습니다."], tip: ["학생이 활동지에 쓴 다음 [다음]을 눌러 오늘의 한 문장을 연다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 도구 한 장 여분. 모둠은 5개(한 모둠 4~6명). 수업 전에 모둠 번호 1~5를 정해 둔다.", "활동지 산출물은 주장 다섯 개의 확인표, 그 가운데 세 개의 확인할 곳과 처리(쓴다, 고친다, 뺀다)이다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 12장(어디를 열까)을 뺀다. 11장에서 말로 한 번 짚는다. 9장의 “거짓이라고 써도 될까?” 손들기를 다음 시간 되살리기로 넘긴다. 10차시 첫 문제가 같은 내용이다.", "남으면 1번 자료를 다시 띄우고 “이 기사를 믿어도 되는 까닭과 더 확인할 것”을 하나씩 말한다. 답: 기관 자료를 인용했다. 경기도교육청의 처음 자료를 직접 본 것은 아니다."] },
    { title: "앉아서 하는 방법", items: ["나오기 어려운 학생은 자리에서 “열어 주세요”라고 말하고 결과를 읽는다. 짝이 덮개를 누른다."] },
    { title: "자주 나오는 오해", items: ["“AI가 준 자료는 다 가짜다.” 1번은 맞았다. 열어 봐서 안 것이다.", "“찾지 못함은 거짓이다.” 찾아본 범위에서 나오지 않았다는 뜻이다.", "“숫자가 같으면 확인한 것이다.” 어디, 언제, 누구의 숫자인지도 같아야 한다.", "“AI 두 개가 같은 답을 하면 맞다.” 자료를 연 것이 아니다."] },
    { title: "활동지 예시 답", items: ["2번: 경기도교육청 자료, 기사 / 내용이 다름 / 고친다 / 2024년 경기도 학교와 유치원의 급식 잔반은 약 6만 3천 톤이다.", "3번: 경기도교육청 자료, 기사 / 내용이 다름 / 고친다 / 경기도 급식 잔반 총량은 2022년보다 2024년에 조금 줄었다.", "4번: 도서관과 학술 검색 / 찾지 못함 / 뺀다 / 제목과 학술지 이름이 나오지 않았다.", "5번: 말한 사람을 모른다 / 찾지 못함 / 뺀다 / 누가 언제 말했는지 없다.", "나가기 전 한 줄: “AI 말고 자료를 열어 봤어? 거기에 같은 말이 있어?”"] },
    { title: "수업에서 지킬 말", items: ["3번을 두고 “총량과 한 사람이 남긴 양이 모순”이라고 하지 않는다. 재는 대상이 다르다. 10차시에서 다룬다.", "기사 사진이나 화면을 띄우지 않는다. 숫자와 출처만 쓴다. 수업 중에 기사를 직접 열지 않아도 된다.", "자료의 숫자는 활동지에 인쇄하지 않았다. 미리 읽으면 짐작하는 활동이 되지 않는다."] },
    { title: "학생 기기가 있을 때(5분)", items: ["모둠이 12장에서 한 줄을 골라 실제 공식 누리집이나 도서관 검색에서 자료 하나를 찾는다. 자료 이름, 낸 곳, 날짜를 적는다. 찾지 못하면 “찾지 못함”과 찾아본 곳을 적는다. 학생 이름과 과제는 넣지 않는다."] },
    { title: "확인한 사실과 출처(확인일 2026-12-22)", items: [
      "3, 4장: 변호사가 ChatGPT에게 Varghese 사건이 진짜인지 묻자 실제로 있고 법률 자료 사이트에서 찾을 수 있다고 답했다. 법원은 2023-06-22에 변호사들과 법률사무소에 함께 5,000달러를 내게 했다(명령문 19~20쪽 등을 읽음). 언제 물었는지는 변호사의 설명이 서로 달랐고 명령문에도 날짜가 없다. 그래서 “낸 뒤에 의심이 들어 물었다”고 말하지 않는다. https://www.nhd.uscourts.gov/sites/default/files/pdf/Mata-v-Avianca-sanctions-order.PDF",
      "7, 8장: 2024년 경기도 학교 2503곳(분교 제외)과 유치원 281곳(공립 단설 142곳, 200명 이상 사립 139곳)의 잔반과 처리 비용, 2022~2024년 총량. 경기도교육청 자료 인용 보도. https://www.newsis.com/view/NISX20250611_0003209746",
      "11장: ChatGPT의 웹 검색 결과와 인용도 틀릴 수 있다는 안내. https://help.openai.com/en/articles/9237897-chatgpt-search"] },
  ],
};
export default lesson;
