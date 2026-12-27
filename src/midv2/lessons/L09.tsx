import type { ReactNode } from "react";
import { Col, Btn, Cover, Memo, Page, Pic, Row, Step, T, Table, Timer, Vote } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { Bets, CLAIMS, Gather, KIND, OpenSources } from "../widgets/open-source";

const FOUR = [
  { q: "“깔끔하게”라고 했더니 색을 다 지웠다. 나는 줄을 맞춰 달라는 뜻이었다.", a: 0, why: "“깔끔하게”가 서로 달랐다. 되말해 보면 드러난다." },
  { q: "안내문에 현장체험학습이 10월 15일로 적혀 있다. 진짜 안내장은 10월 14일이다.", a: 1, why: "내 말은 알아들었다. 날짜는 안내장을 열어야 안다." },
  { q: "“줄여 줘”라고 했더니 끝부분을 잘라 냈다. 나는 짧게 간추려 달라는 뜻이었다.", a: 0, why: "“줄여 줘”가 서로 달랐다." },
  { q: "책 이름을 도서관에서 찾았는데 나오지 않는다.", a: 1, why: "뜻이 잘 통해도 생기는 일이다." },
];
/** 그림 자리. 파일이 없어도 3:2 로 비워 둔다 */
const Spot32 = ({ w, children }: { w: number; children: ReactNode }) => <div style={{ width: w, height: Math.round((w * 2) / 3), flex: "none" }}>{children}</div>;
function Hands() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("open", {});
  return <>
    <Row gap={36} align="center"><p style={{ flex: 1, fontSize: 52, fontWeight: 700, lineHeight: 1.5 }}>뜻이 어긋났으면 <span style={{ color: "#1f66a8" }}>왼손</span>,<br />사실을 확인해야 하면 <span style={{ color: "#74459f" }}>오른손</span>.</p><Spot32 w={260}><Pic src="shirt-box" alt="상자와 종이에 파묻힌 도현" w={260} /></Spot32></Row>
    <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 22 }}>{FOUR.map((x, i) => <Step key={i} n={i} style={{ minHeight: 0, display: "flex" }}>
      <button type="button" aria-expanded={!!open[i]} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ flex: 1, textAlign: "left", background: open[i] ? "#fff6d0" : "#fff", border: "4px solid #5d7568", borderRadius: 8, padding: "18px 28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <span style={{ fontSize: open[i] ? 34 : 42, lineHeight: 1.4, fontWeight: 500 }}><b>{i + 1}.</b> {x.q}</span>
        {open[i] && <span style={{ display: "flex", gap: 24, alignItems: "center", fontSize: 36, lineHeight: 1.35 }}><b style={{ flex: "none", fontSize: 52, color: "#fff", background: x.a ? "#74459f" : "#1f66a8", borderRadius: 8, padding: "2px 24px" }}>{x.a ? "사실" : "뜻"}</b>{x.why}</span>}
      </button></Step>)}</div>
  </>;
}
function Law() {
  return <><p style={{ fontSize: 44, lineHeight: 1.5, fontWeight: 500 }}><b>2023년 미국.</b> 한 변호사가 AI가 알려 준 재판 이야기를 법원에 냈다.<br />변호사는 AI에게 진짜 있었던 재판이냐고 물어보기도 했다.</p><p style={{ fontSize: 58, fontWeight: 700 }}>AI는 뭐라고 했을까?</p><Vote id="law" size={50} options={["진짜 있다", "잘 모르겠다", "사실은 없다"]} /></>;
}
function LawAnswer() {
  const [v] = useBoard<number[]>("vote:law", [0, 0, 0], true);
  const line = (n: number, c: ReactNode, hot?: boolean) => <Step n={n}><p style={{ fontSize: hot ? 80 : 52, fontWeight: hot ? 700 : 500, lineHeight: 1.4, color: hot ? "#c93a22" : undefined }}>{c}</p></Step>;
  return <>
    {v.some(Boolean) && <p style={{ fontSize: 34 }}>우리 반 짐작: 진짜 있다 {v[0]}명, 잘 모르겠다 {v[1]}명, 사실은 없다 {v[2]}명</p>}
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 48 }}>{line(1, <>AI는 진짜라고 답했다.<br />법률 자료 사이트에서 찾을 수 있다고도 했다.</>)}{line(2, "그런 재판은 없었다.", true)}{line(3, <>법원은 변호사들과 법률사무소에 <b>5,000달러</b>를 내라고 했다.</>)}</div>
    <p style={{ fontSize: 28, color: "#41574b" }}>Mata v. Avianca, 미국 뉴욕 남부 연방법원 명령문(2023-06-22). 확인일 2026-12-22</p>
  </>;
}
function Five() {
  const [big, setBig] = useBoard<number | null>("big", null);
  return <div className="hv-paper" style={{ flex: 1, display: "flex", flexDirection: "column", padding: "16px 24px" }}>{CLAIMS.map((t, i) => <Step key={i} n={i + 1} style={{ flex: big === i ? 1.7 : 1, minHeight: 0, display: "flex" }}><button type="button" aria-pressed={big === i} onClick={() => setBig(big === i ? null : i)} style={{ width: "100%", display: "flex", gap: 26, alignItems: "center", textAlign: "left", borderRadius: 8, padding: "0 20px", fontSize: big === i ? 54 : 44, fontWeight: big === i ? 700 : 500, lineHeight: 1.3, background: big === i ? "#ffe27a" : "transparent" }}><b className="hv-num">{i + 1}</b><span>{t}</span></button></Step>)}</div>;
}
const MEAN = ["자료에 같은 말이 있다", "자료는 있는데 말이 다르다", "자료가 나오지 않는다"];
function Guess() {
  return <><Row gap={36} align="stretch">
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, justifyContent: "space-between" }}><T size={46} b>맡은 문장 하나. 자료를 찾으면 어떻게 나올까?</T><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>{KIND.map((k, i) => <p key={k} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "14px 8px 16px", textAlign: "center", fontSize: 44, fontWeight: 700, whiteSpace: "nowrap" }}>{i + 1} {k}<span style={{ display: "block", fontSize: 28, fontWeight: 500, color: "#dcefe4", marginTop: 4 }}>{MEAN[i]}</span></p>)}</div></div>
    <div style={{ width: 600, flex: "none", whiteSpace: "nowrap" }}><Timer id="bet" sec={120} size={100} /></div>
  </Row><Bets /></>;
}
function Name() {
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 44, justifyContent: "center" }}>
    <Step n={1}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>{[["뜻 확인", "같은 뜻인지 물어본다.", "#1f66a8"], ["사실 확인", "자료를 열어 맞춰 본다.", "#74459f"]].map(([k, d, c]) => <div key={k} style={{ background: "#fff", borderTop: `16px solid ${c}`, borderRadius: 6, padding: "34px 44px" }}><p style={{ fontSize: 76, fontWeight: 700, color: c }}>{k}</p><p style={{ fontSize: 50, marginTop: 10 }}>{d}</p></div>)}</div></Step>
    <Step n={2}><p style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>확인 세 칸</p><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{KIND.map((k, i) => <p key={k} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "34px 10px", textAlign: "center", fontSize: 60, fontWeight: 700 }}>{k}<span style={{ display: "block", fontSize: 38, fontWeight: 500, color: "#ffe27a", marginTop: 8 }}>{["그대로 쓴다", "고치거나 뺀다", "뺀다"][i]}</span></p>)}</div></Step>
  </div>;
}
function Write() {
  const [show, setShow] = useBoard("show", false);
  return <>
    <Table id="w" size={40} widths={["11%", "20%", "24%", "45%"]} head={["번호", "결과", "쓴다, 고친다, 뺀다", "고친 문장이나 뺀 까닭"]} rows={[["(예) 1", "확인함", "쓴다", "어디에서 본 자료인지 함께 적는다"]]} />
    <Row gap={32} align="stretch" style={{ flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 18, justifyContent: show ? "flex-start" : "center" }}><T size={show ? 40 : 60} b>두 개를 골라 정리한다.<br />2번이나 3번은 꼭 넣는다.</T><div><Btn on={show} onClick={() => setShow(!show)}>{show ? "자료 가리기" : "자료 다시 보기"}</Btn></div>
        {show && <ul className="hv-paper yellow" style={{ flex: 1, padding: "14px 28px", fontSize: 32, lineHeight: 1.36, listStyle: "none", display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}><li>1, 2번. 2025년 서울교통공사에 들어온 지하철 유실물 167,738건. 가장 많은 것은 지갑 36,387건</li><li>3번. 바로 돌려준 비율: 2021년 65.6%, 2022년 63%, 2023년 60%, 2024년 56.9%, 2025년 51.5%</li><li>4번. 검색 결과 0건</li><li>5번. 이름, 날짜, 말한 자리 없음</li></ul>}</div>
      <div style={{ width: 600, flex: "none", alignSelf: "center", whiteSpace: "nowrap" }}><Timer id="w" sec={420} size={150} /></div>
    </Row>
  </>;
}

const SAMPLE = ["2025년 서울교통공사에 들어온 지하철 유실물 가운데 가장 많은 것은 지갑이다.", "서울 지하철 유실물을 주인에게 바로 돌려준 비율은 2021년 65.6%에서 2025년 51.5%로 낮아졌다."];
function Hear() {
  const [ex, setEx] = useBoard("ex", false);
  return <Row gap={50} style={{ flex: 1 }}>
    <Col gap={20} style={{ justifyContent: "center" }}><T size={50} b>고친 문장에 자료에 없는<br />숫자나 낱말이 있나?</T>
      <Row gap={24}>{[["있으면", "밑줄"], ["없으면", "○"]].map(([a, b]) => <div key={a} style={{ flex: 1, background: "#fff", border: "3px solid #1d2b24", borderRadius: 8, padding: "16px 0", textAlign: "center", fontSize: 48 }}>{a} <b>{b}</b></div>)}</Row>
      <p style={{ background: "#fff", border: "3px solid #1d2b24", borderRadius: 8, padding: "12px 28px", fontSize: 44 }}>뺐다면: 까닭이 있나? 있으면 <b>○</b></p>
      {ex ? <div className="hv-paper yellow" style={{ minHeight: 250, padding: "14px 28px", fontSize: 36, lineHeight: 1.4, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>{SAMPLE.map((t, i) => <p key={t}><b>{i + 2}번.</b> {t}</p>)}</div> : <Memo id="a" label="한 명의 고친 문장" h={200} size={44} />}
      <div><Btn on={ex} onClick={() => setEx(!ex)}>{ex ? "예시 문장 가리기" : "예시 문장 보기"}</Btn></div></Col>
    <div style={{ flex: "none", width: 580, alignSelf: "center" }}><Timer id="pair" sec={60} size={200} label="짝이 본다" /></div>
  </Row>;
}

const lesson: Lesson = {
  n: 9,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={9} unit="따지기" title="그 자료, 진짜 있을까" ask="자료 이름이 있으면 믿어도 될까?" img="empty-shelf" alt="도서관의 빈 책꽂이를 가리키는 서윤" />,
      say: ["오늘부터 3단원, 따지기입니다. 지난 네 시간은 내 뜻을 맞추는 연습이었어요. 오늘은 받은 글이 맞는지 따져 봅니다."], tip: ["표지에서는 설명하지 않는다. 1분 안에 넘어간다."] },
    { id: "review", name: "지난 시간 되살리기", min: 3, steps: 3, view: <Page title="뜻이 어긋났나, 사실을 확인해야 하나"><Hands /></Page>,
      say: ["지난주에 반티 카드에서 무엇을 뺐는지 짝에게 하나만 말해 보세요. 20초.", "이제 네 문제입니다. 속으로 정하고, 제가 ‘하나 둘 셋’ 하면 동시에 손을 듭니다. 뜻이 어긋났으면 왼손, 사실을 확인해야 하면 오른손이에요."], expect: [{ q: "“2번은 AI가 제 말을 못 알아들은 거 아니에요?”", a: "“부탁은 알아들었어요. 날짜가 틀렸지요. 다시 설명하면 고쳐질까요, 안내장을 봐야 할까요?”" }],
      tip: ["[다음]마다 문제가 한 장씩 나온다. 손을 든 뒤 카드를 누르면 답이 나온다.", "1번: 뜻(왼손). “깔끔하게”가 서로 달랐다.", "2번: 사실(오른손). 되말해서는 못 찾는다. 안내장을 열어 봐야 한다.", "3번: 뜻(왼손). “줄여 줘”가 서로 달랐다.", "4번: 사실(오른손). 내 뜻을 잘 알아들었어도 생기는 일이다."] },
    { id: "law", name: "변호사가 AI에게 물었다", min: 2, view: <Page title="“이거 진짜 있었던 일이야?”"><Law /></Page>,
      say: ["실제로 있었던 일입니다. AI가 뭐라고 했을지 짐작해 보세요. 5초 생각하고 손가락 1, 2, 3을 동시에 듭니다."], expect: [{ q: "“물어보면 없다고 했을 것 같아요.”", a: "“그럴 수도 있겠네요. 다음 장에서 봅시다.”" }], tip: ["손든 수를 넣는다. 답은 다음 장에서 연다."] },
    { id: "lawans", name: "AI의 대답", min: 2, steps: 3, view: <Page title="“실제로 있습니다.”"><LawAnswer /></Page>,
      say: ["AI에게 ‘진짜야?’라고 묻는 것은 확인이 아니었습니다. 시험지를 낸 친구에게 ‘너 맞게 썼지?’ 하고 다시 묻는 것과 같아요. 정답지를 펴 봐야 했지요.", "벌을 받은 까닭은 AI를 써서가 아닙니다. 없는 재판을 확인하지 않고 냈고, 문제가 된 뒤에도 바로 바로잡지 않았기 때문입니다."], expect: [{ q: "“다른 AI한테 물어보면요?”", a: "“그 AI도 같은 말을 할 수 있어요. 두 AI의 답이 같아도 자료를 본 것은 아닙니다.”" }], tip: ["[다음]을 세 번 누르며 한 줄씩 드러낸다. 둘째 줄이 나온 뒤 잠깐 말을 멈춘다."] },
    { id: "five", name: "AI가 찾아 준 다섯 문장", min: 2, steps: 5, view: <Page title="AI가 찾아 준 다섯 문장" sample><Five /></Page>,
      say: ["4월 29일입니다. 서윤은 AI에게 ‘분실물 이야기에 쓸 자료를 찾아 줘’라고 부탁했어요. AI가 서윤의 뜻은 잘 알아들었습니다.", "읽어 보면 어떤가요? 숫자도 있고 자료 이름도 있지요. 1차시에 못 찾은 자료가 두 개 있었어요. 그 두 개도 이 안에 있습니다."], expect: [{ q: "“4번 이름이 수상해요.”", a: "“이름만 보고 정하지 말고 이따 열어 봅시다. 1번은 믿을 만해 보이나요? 왜요?”" }], tip: ["다섯 줄이 한 줄씩 나온다. 줄을 누르면 크게 보인다.", "유실물은 잃어버린 물건, 곧 분실물과 같은 말이라고 한마디 해 준다.", "어느 것이 못 찾은 둘인지는 말하지 않는다."] },
    { id: "bet", name: "열기 전에 먼저 걸기", min: 4, view: <Page title="우리 모둠은 어디에 걸까"><Guess /></Page>,
      say: ["모둠 번호와 문장 번호가 같습니다. 1모둠은 1번, 2모둠은 2번을 맡아요.", "자료를 찾아 열면 셋 가운데 어떻게 나올지 모둠에서 정하세요. 1 확인함은 자료에 같은 말이 있다, 2 내용이 다름은 자료는 있는데 말이 다르다, 3 찾지 못함은 자료가 안 나온다는 뜻입니다. 왜 그렇게 보는지도 한마디 준비합니다.", "정했으면 활동지 표의 ‘짐작’ 칸에 숫자를 쓰세요. 다른 모둠의 문장도 각자 짐작을 적어 둡니다."], expect: [{ q: "“다 가짜 같아요.”", a: "“그렇게 걸어도 됩니다. 까닭을 한마디 붙여 주세요.”" }], tip: ["타이머는 2분이다. 끝나면 모둠마다 손가락 1, 2, 3을 들고, 교사가 모둠 칸의 숫자를 누른다. 같은 숫자를 다시 누르면 지워진다.", "모둠이 여섯이면 6모둠은 2번, 일곱이면 7모둠은 3번을 함께 맡는다. 같은 번호를 맡은 모둠끼리 다르면 많은 쪽을 누른다.", "여기서 넣은 짐작이 7장부터 10장까지 따라 나온다."] },
    { id: "one", name: "1번 열기", min: 3, view: <Page title="1번. 16만 건이 넘는다"><OpenSources ids={[0]} /></Page>,
      say: ["나온 사람이 자료를 소리 내어 읽어 주세요. 앉은 사람은 네 가지를 맞춰 봅니다. 언제, 어디, 무엇, 얼마.", "결과가 나오면 활동지 표의 ‘결과’ 칸에 숫자를 적으세요. 다른 낱말이나 없는 것이 있으면 옆 칸에 적습니다. 5번까지 이렇게 합니다.", "맞았습니다. AI가 쓴 말에는 맞는 것도 있어요. 다 버리면 쓸 수 있는 자료까지 잃습니다."], expect: [{ q: "“진짜였어요?”", a: "“실제 기사입니다. 그래서 열어 봐야 압니다.”" }],
      tip: ["1모둠 학생이 나와 [자료 열기]를 누른다. 문장의 낱말을 누르면 자료의 같은 자리가 밝아진다. [같다]나 [다르다]로 표시한다. 다 읽으면 세 칸 가운데 하나를 고른다.", "정답: 확인함. 해, 곳, 물건, 수가 모두 맞는다. 167,738건은 16만 건이 넘는다. [해설 보기]를 누르면 답과 까닭이 나온다.", "잘못 눌렀으면 [덮고 다시]를 누른다."] },
    { id: "twothree", name: "2번과 3번 열기", min: 5, view: <Page title="같은 말 같은데 어디가 다를까"><OpenSources ids={[1, 2]} /></Page>,
      say: ["2번은 지갑만 찾으면 맞아 보입니다. 지갑 앞에 있는 낱말까지 맞춰 보세요.", "3번은 다섯 해의 숫자를 차례로 읽어 봅시다. 높아졌나요?", "활동지 표의 2번, 3번 줄에도 결과와 다른 낱말을 적으세요."], expect: [{ q: "“지갑이 1등은 맞으니까 확인함 아니에요?”", a: "“발표에서 ‘전국’이라고 하면 듣는 사람은 무엇을 믿게 될까요? 이 숫자는 누가 센 것이지요?”" }, { q: "“그럼 나머지는 다 못 찾은 거예요?”", a: "“아니요. 경찰로 넘기거나 보관한 것도 있어요. 이 비율은 주인에게 바로 돌려준 것만 셉니다.”" }],
      tip: ["위의 2번, 3번을 눌러 바꾼다. 2모둠이 2번을, 3모둠이 3번을 연다.", "2번 정답: 내용이 다름. 다른 낱말은 “전국 지하철”. 서울교통공사에 들어온 것만 센 숫자다. 전국에서도 지갑이 가장 많은지는 이 자료로는 모른다.", "3번 정답: 내용이 다름. 다른 낱말은 “높아졌다”. 65.6, 63, 60, 56.9, 51.5로 해마다 낮아졌다.", "판단 기준: 낱말이 하나라도 다르면 내용이 다름이다.", "“절반은 주인을 못 찾았다”고 말하지 않는다. 바로 돌려주지 못한 물건은 경찰로 넘기거나 보관한다."] },
    { id: "fourfive", name: "4번과 5번 열기", min: 5, view: <Page title="열어 보려고 했는데"><OpenSources ids={[3, 4]} hands /></Page>,
      say: ["찾지 못했다는 말은 우리가 어디까지 해 봤는지 알려 줍니다. 거짓이라고 하려면 증거가 더 필요해요.", "그래도 발표에는 못 씁니다. 선생님이 보는 것 셋째가 ‘찾아볼 수 있는 자료인가’였지요. 듣는 사람이 열어 볼 수 없으니까요.", "활동지 표의 4번, 5번 줄도 채우세요."], expect: [{ q: "“가짜 이름이니까 당연히 거짓이죠.”", a: "“수업용으로 만든 이름이라는 건 우리만 알아요. 서윤은 검색 결과만 봤습니다. 서윤이 말할 수 있는 건 어디까지일까요?”" }],
      tip: ["4모둠이 4번, 5모둠이 5번을 연다. 둘 다 열면 [손들기]가 켜진다. 누르면 “1차시에 서윤이 찾지 못한 두 개가 이것이다”와 물음이 나온다.", "4번 정답: 찾지 못함. 이름과 호수가 있어도 나오지 않았다.", "5번 정답: 찾지 못함. 누가 언제 말했는지 없어서 찾기를 시작할 수 없다.", "손들기 답: “거짓”이라고 쓰면 안 된다. 우리가 한 일은 찾아본 것까지다.", "읽어 줄 말: “교실에서 지우개를 못 찾았다고 지우개가 없다고 말할 수는 없지요. ‘찾아봤는데 나오지 않았다’까지만 말할 수 있어요.”"] },
    { id: "gather", name: "세 칸에 모으기", min: 4, view: <Page title="이제 어떻게 할까"><Gather /></Page>,
      say: ["짐작과 결과가 달랐던 모둠은 어디인가요? 무엇을 보고 그렇게 걸었는지 말해 주세요.", "4번은 어떻게 할까요? 더 찾아보자는 사람이 있으면, 어디를 찾을까요?"], expect: [{ q: "“3번은 그냥 빼는 게 편해요.”", a: "“그래도 됩니다. 발표에 꼭 필요한 말인지 생각해 보고 정하세요.”" }],
      tip: ["학생 두 명이 나와 카드를 칸으로 옮긴다. 이어 카드를 누르고 반 전체가 손가락 1(쓴다), 2(고친다), 3(뺀다)을 들면 많은 쪽을 누른다. 카드에 도장이 찍힌다.", "여기서는 쓴다, 고친다, 뺀다까지만 정한다. 고친 문장은 읽어 주지 않는다. 12장에서 각자 쓰고 13장에서 예시를 연다.", "1번: 확인함, 쓴다. 어디에서 본 자료인지 적는다.", "2번: 내용이 다름, 고친다.", "3번: 내용이 다름, 고친다. 빼도 된다.", "4번: 찾지 못함, 뺀다. “더 찾아본다”도 좋은 답이다. 다만 찾을 때까지는 쓰지 않는다.", "5번: 찾지 못함, 뺀다. 우리 학교에서 분실물을 맡은 선생님께 직접 여쭤 새 자료를 만드는 방법도 있다."] },
    { id: "name", name: "오늘 한 일의 이름", min: 2, steps: 2, view: <Page title="사실 확인"><Name /></Page>,
      say: ["AI는 서윤의 뜻을 잘 알아들었습니다. 그런데 다섯 문장 가운데 그대로 쓸 수 있는 것은 하나였어요. 둘은 고쳐야 했고, 둘은 찾지 못했습니다. 뜻이 통한 것과 내용이 맞는 것은 따로 확인해야 합니다.", "2차시에 AI가 이어질 말을 고른다고 했지요. 자료 이름도 그럴듯하게 이어 쓸 수 있습니다."], expect: [{ q: "“링크를 주면 믿어도 돼요?”", a: "“링크를 열고, 그 안에 같은 말이 있는지까지 봅니다.”" }], tip: ["먼저 “뜻 확인”과 “사실 확인”을 나란히, 다음에 세 칸을 드러낸다. 2장의 왼손과 오른손을 떠올리게 한다.", "어디를 열어야 하는지 묻는 학생이 있으면 이렇게 답한다. 숫자는 그 숫자를 센 곳, 책과 연구는 도서관, 학교 일정은 학교 안내장."] },
    { id: "write", name: "혼자 쓰기", min: 8, view: <Page title="서윤의 자료, 내가 정리한다"><Write /></Page>,
      say: ["이제 두 개를 골라 어떻게 할지 정하세요. 1번은 화면에 예시로 썼으니 다른 것을 고릅니다. 2번이나 3번을 하나는 꼭 넣어요.", "고친 문장은 자료에 있는 말로만 쓰세요. 새 숫자를 넣지 않습니다. 7분입니다."], expect: [{ q: "“뭘 어떻게 고쳐요?”", a: "“자료와 다른 낱말이 무엇이었지요? 그 낱말만 바꿔 보세요.”" }], tip: ["타이머는 7분이다. [자료 다시 보기]를 눌러 띄워 둔다.", "돌아다니며 볼 것: “거짓”이라고 쓴 학생에게 “무엇을 해 봤나요?”라고 묻는다.", "봐줄 기준: 고친 문장에 자료에 없는 숫자나 낱말이 없다. 2번은 “전국”이 “서울교통공사”나 “서울 지하철”로, 3번은 “높아졌다”가 “낮아졌다”로 바뀌었거나 뺐다."] },
    { id: "hear", name: "짝과 바꿔 보기", min: 2, view: <Page title="짝과 활동지를 바꾼다"><Hear /></Page>,
      say: ["짝과 활동지를 바꾸세요. 고친 문장만 봅니다. 자료에 없는 숫자나 낱말이 있으면 밑줄을 긋고, 없으면 ○표 합니다.", "고친 문장이 없으면 뺀 까닭을 봅니다. 자료의 무엇과 다른지, 또는 자료를 찾지 못했다고 적혀 있으면 ○입니다. 1분입니다. ([시작]을 누른다.)", "(1분 뒤) 밑줄을 받은 사람 가운데 한 명이 읽어 주세요. 어디를 바꾸면 될까요?"], expect: [{ q: "“서울이 전국에서 유실물이 제일 많다”처럼 새 말이 붙는다", a: "“그 말도 자료에 있었나요? 없으면 하나 더 확인해야 하네요.”" }, { q: "밑줄을 받은 사람이 없다", a: "“그러면 ○를 받은 문장 하나를 들어 봅시다.”" }], tip: ["읽은 문장을 교사가 받아 적거나 학생이 나와 쓴다. 다 들은 뒤 [예시 문장 보기]를 눌러 2번과 3번의 고친 문장을 보인다.", "짝이 없으면 셋이 돌려 본다. 읽기가 느린 학생은 한 문장만 본다. ○와 밑줄은 점수가 아니라 고칠 곳 표시다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Page title="나가기 전 한 줄" center><p className="hv-exit-q">친구가 말한다.<br />“AI한테 진짜냐고 물어봤어. 진짜래.”<br />뭐라고 답할까?</p><Step n={1} style={{ marginTop: 40 }}><p className="hv-exit-a">이름이 있어도, 열어서 맞춰 본 것만 쓴다.</p></Step><Step n={2} style={{ marginTop: 40 }}><p className="hv-exit-n"><b>다음 시간</b>숫자가 다 맞는데 말이 이상할 수 있을까?</p></Step></Page>,
      say: ["활동지 아래에 한 줄로 답을 쓰세요.", "다음 시간에는 서윤이 한 설문 결과가 나옵니다. 숫자는 맞는데 말이 이상한 곳을 찾아요. 활동지는 걷겠습니다."], tip: ["학생이 활동지에 쓴 다음 [다음]을 눌러 오늘의 한 문장을 연다.", "좋은 답의 예: “AI 말고 자료를 열어 봤어? 거기에 같은 말이 있어?”"] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜, 도구 한 장 여분. 모둠은 다섯 개 이상(한 모둠 4~6명). 수업 전에 모둠 번호를 정해 둔다.", "학생이 남기는 것: 다섯 문장의 짐작과 결과, 두 문장을 고치거나 뺀 까닭."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 9장의 “거짓이라고 써도 될까?” 손들기를 뺀다. 10차시 2장에서 같은 내용을 다시 다룬다. 13장은 한 명만 듣는다.", "남으면 1번 자료를 다시 띄우고 “이 기사를 믿어도 되는 까닭과 더 확인할 것”을 하나씩 말한다. 답: 서울교통공사가 센 숫자를 옮겼다. 공사가 낸 자료를 직접 본 것은 아니다."] },
    { title: "앉아서 하는 방법", items: ["나오기 어려운 학생은 자리에서 “열어 주세요”라고 말하고 결과를 읽는다. 짝이나 교사가 누른다."] },
    { title: "자주 나오는 오해", items: ["“AI가 준 자료는 다 가짜다.” 1번은 맞았다. 열어 봐서 안 것이다.", "“찾지 못함은 거짓이다.” 찾아봤는데 나오지 않았다는 뜻이다.", "“숫자가 같으면 확인한 것이다.” 언제, 어디의 숫자인지도 같아야 한다.", "“AI 두 개가 같은 답을 하면 맞다.” 자료를 연 것이 아니다."] },
    { title: "활동지 예시 답", items: ["결과 칸: 1번 1, 2번 2, 3번 2, 4번 3, 5번 3.", "다른 낱말이나 없는 것: 2번 전국, 3번 높아졌다, 4번 책 이름이 안 나온다, 5번 이름과 날짜가 없다.", "2번: 내용이 다름 / 고친다 / 2025년 서울교통공사에 들어온 지하철 유실물 가운데 가장 많은 것은 지갑이다.", "3번: 내용이 다름 / 고친다 / 서울 지하철 유실물을 주인에게 바로 돌려준 비율은 2021년보다 2025년에 낮아졌다.", "4번: 찾지 못함 / 뺀다 / 제목으로도 학술지 이름으로도 나오지 않았다.", "5번: 찾지 못함 / 뺀다 / 누가 언제 말했는지 없다."] },
    { title: "수업에서 지킬 말", items: ["기사 화면을 띄우지 않는다. 숫자와 출처만 쓴다. 수업 중에 기사를 직접 열지 않아도 된다.", "자료의 숫자는 활동지에 인쇄하지 않았다. 미리 읽으면 짐작하는 활동이 되지 않는다.", "4번과 5번은 수업용으로 만든 이름과 말이다. 실제로 있는 연구나 사람이 아니다."] },
    { title: "학생 기기가 있을 때(5분)", items: ["모둠마다 서울교통공사 누리집이나 도서관 검색에서 분실물 자료 하나를 찾는다. 자료 이름, 낸 곳, 날짜를 적는다. 찾지 못하면 “찾지 못함”과 찾아본 곳을 적는다."] },
    { title: "확인한 사실과 출처", items: [
      "3, 4장(확인일 2026-12-22): 변호사가 ChatGPT에게 그 사건이 진짜인지 묻자 실제로 있고 법률 자료 사이트에서 찾을 수 있다고 답했다. 법원은 2023-06-22에 변호사들과 법률사무소에 함께 5,000달러를 내게 했다. 언제 물었는지는 변호사의 설명이 서로 달랐다. 그래서 “낸 뒤에 의심이 들어 물었다”고 말하지 않는다. https://www.nhd.uscourts.gov/sites/default/files/pdf/Mata-v-Avianca-sanctions-order.PDF",
      "7, 8장 1번과 2번(확인일 2026-12-23): 2025년 서울교통공사 유실물 접수 167,738건. 지갑 36,387건, 의류 27,226건, 가방 20,662건, 휴대전화 19,966건. 헤럴드경제 2026-03-28. https://www.heraldk.com/article/2026032814150440189",
      "8장 3번(확인일 2026-12-23): 주인에게 바로 돌려준 비율 2021년 65.6%, 2022년 63%, 2023년 60%, 2024년 56.9%, 2025년 51.5%. 서울신문 2026-10-16. https://m.seoul.co.kr/news/society/2026/10/16/20261016500010",
      "2025년 비율은 헤럴드경제 기사에는 51.4%로 나온다. 반올림이 다른 것으로 보인다. 10차시에서는 건수로 직접 나눈 51.4%를 쓴다."] },
  ],
};
export default lesson;
