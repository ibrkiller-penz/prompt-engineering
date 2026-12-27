import type { ReactNode } from "react";
import { Blank, Btn, Bubble, Col, Cover, Flap, Hint, Memo, Page, Pic, Row, Sort, Spot, Step, T, Timer } from "../../highv2/kit";
import { useBoard, useStep } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { AxisPlot } from "../../highv2/widgets/axis-chart";
import { MiniCount } from "../../highv2/widgets/mini-count";
import { AxisChart } from "../widgets/axis-chart";
import { Count100 } from "../widgets/count-100";

/** 지난달 분실물함에 들어온 물건(개). 합계 91. 11차시도 같은 값이다 */
export const BOX = [{ label: "체육복", v: 27 }, { label: "필통", v: 20 }, { label: "물병", v: 18 }, { label: "우산", v: 14 }, { label: "이어폰", v: 12 }];
export const AI3 = ["우산은 이어폰의 두 배나 된다.", "학생의 절반은 분실물함이 어디 있는지 모른다.", "중학생은 분실물함이 어디 있는지 몰라서 물건을 안 찾는다."];
export const NUMQ = ["어디서부터 그렸나", "누구 중의 몇 명인가", "누구에게 물었나"];
const CIRC = ["①", "②", "③"];
export const FIX: { k: string; t: string; q: number; why: string; ex: string }[] = [
  { k: "가", t: "물병은 우산의 두 배나 된다.", q: 0, why: "그래프가 10에서 시작하면 8과 4로 보인다.", ex: "물병이 우산보다 4개 많았다." },
  { k: "나", t: "학생 열 명 중 네 명은 분실물함에 가 봤다.", q: 1, why: "24명은 물건을 잃어버린 60명 중의 24명이다.", ex: "물건을 잃어버린 적 있는 60명 중 24명이 분실물함에 가 봤다." },
  { k: "다", t: "우리 학교 학생의 60%가 물건을 잃어버린 적이 있다.", q: 2, why: "2학년 100명에게만 물었다.", ex: "설문에 답한 2학년 100명 중 60명이 지난 학기에 물건을 잃어버린 적이 있다." },
];
const Cut = ({ children }: { children: ReactNode }) => <p style={{ fontSize: 44, fontWeight: 500, lineHeight: 1.4 }}><b style={{ fontSize: 34, color: "#c93a22", marginRight: 20 }}>지울 문장</b><s style={{ textDecorationThickness: 5, textDecorationColor: "#c93a22" }}>{children}</s></p>;

const BACK = [["자료를 열었더니 같은 말이 있었다.", "확인함"], ["“전국”이라고 썼는데 자료는 서울교통공사만 셌다.", "내용이 다름"], ["책 이름으로 찾아도 나오지 않았다.", "찾지 못함"]];
function Reply() {
  return <>
    <Row gap={30} style={{ flex: 1 }}>{BACK.map(([q, a], i) => <div key={a} style={{ flex: 1, background: "#fff", border: "3px solid #bccdc3", borderRadius: 8, padding: "16px 28px", display: "flex", flexDirection: "column", gap: 12 }}><p style={{ flex: 1, display: "grid", alignItems: "center", fontSize: 44, fontWeight: 500, lineHeight: 1.45, textWrap: "balance" }}>{q}</p><Flap id={`k${i}`} label="무슨 칸일까?" size={44} minH={110}><b style={{ fontSize: 56 }}>{a}</b></Flap></div>)}</Row>
    <Step n={1}><Row gap={36} align="center"><Col gap={22}><Bubble who="도현" side="right" size={48}>찾아도 없으면 거짓말이네!</Bubble><Flap id="say" label="서윤은 뭐라고 할까?" size={40} minH={120}><span>거짓이라고는 못 해.<br />아는 건 <b>찾아봤는데 나오지 않았다</b>까지야.</span></Flap></Col><div style={{ width: 420, height: 280, flex: "none" }}><Pic src="empty-shelf" alt="도서관의 빈 책꽂이를 가리키는 서윤" w={420} /></div></Row></Step>
  </>;
}
function Data() {
  const big = (l: string, v: string, c?: string) => <p style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", fontSize: 42, whiteSpace: "nowrap", borderTop: "2px solid #bccdc3", paddingTop: 8 }}>{l}<b style={{ fontSize: 84, lineHeight: 1.15, color: c }}>{v}</b></p>;
  return <Row gap={36} style={{ flex: 1 }}>
    <Step n={1} style={{ flex: 1.15, display: "flex" }}><div className="hv-paper" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <p style={{ fontSize: 46, fontWeight: 700 }}>설문. 2학년 4개 반, 100명</p><p style={{ fontSize: 38 }}>지난 학기에 학교에서 물건을 잃어버린 적이 있나요?</p>
      <Row gap={50}><Col gap={0}>{big("있다", "60명", "var(--unit)")}</Col><Col gap={0}>{big("없다", "40명")}</Col></Row>
      <p style={{ fontSize: 38 }}>있다고 한 60명에게. 분실물함에 가 봤나요?</p>
      <Row gap={50}><Col gap={0}>{big("가 봤다", "24명")}</Col><Col gap={0}>{big("안 가 봤다", "36명", "var(--unit)")}</Col></Row></div></Step>
    <Step n={2} style={{ flex: 1, display: "flex" }}><div className="hv-paper" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}><p style={{ fontSize: 46, fontWeight: 700 }}>지난달 분실물함</p><div style={{ flex: 1, display: "flex", flexDirection: "column" }}>{BOX.map((d) => <p key={d.label} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px solid #bccdc3", fontSize: 48 }}><span>{d.label}</span><b style={{ fontSize: 64, fontVariantNumeric: "tabular-nums" }}>{d.v}개</b></p>)}</div></div></Step>
  </Row>;
}
type Pair = [number, number][];
const H0: Pair = [[0, 0], [0, 0], [0, 0]];
const useFirst = () => useBoard<Pair>("first", H0, true);
function First() {
  const [v, set] = useFirst();
  const put = (i: number, j: 0 | 1, n: number) => set((p) => p.map((r, k) => (k === i ? (j ? [r[0], n] : [n, r[1]]) : r)) as Pair);
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>{AI3.map((t, i) => <div key={t} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "14px 26px", display: "flex", gap: 24, alignItems: "center" }}><b className="hv-num" style={{ fontSize: 48 }}>{i + 1}</b><p style={{ flex: 1, fontSize: 48, fontWeight: 700, lineHeight: 1.35, textWrap: "balance" }}>{t}</p>{(["써도 된다", "이상하다"] as const).map((l, j) => <div key={l} style={{ textAlign: "center", borderLeft: "3px solid #bccdc3", paddingLeft: 22 }}><p style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>{l} (명)</p><MiniCount label={`문장 ${i + 1} ${l}`} value={v[i][j]} onChange={(n) => put(i, j as 0 | 1, n)} /></div>)}</div>)}</div>;
}
const CAND = [
  { k: "가", t: "분실물함에 안 가 본 36명 중 18명이 어디 있는지 몰랐다.", r: "써도 된다.", w: "누구 중인지, 몇 명인지 다 있다." },
  { k: "나", t: "설문에 답한 100명의 절반이 어디 있는지 몰랐다.", r: "틀렸다.", w: "100명의 절반은 50명인데 18명이다." },
  { k: "다", t: "분실물함에 안 가 본 학생의 절반은 어디 있는지 몰랐다.", r: "이것도 맞는 말이다.", w: "다만 몇 명인지 없어서 크기를 모른다." },
];
function Half() {
  const [v, set] = useBoard("half", [0, 0, 0]);
  return <><Cut>{AI3[1]}</Cut><p style={{ fontSize: 44, fontWeight: 700 }}>가장 좋은 것은?</p><div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26 }}>{CAND.map((c, i) => <div key={c.k} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: "20px 26px", display: "flex", flexDirection: "column", gap: 16 }}><p style={{ flex: 1, fontSize: 42, fontWeight: 700, lineHeight: 1.38 }}><b className="hv-num" style={{ marginRight: 14 }}>{i + 1}</b>{c.t}</p><MiniCount label={c.k} value={v[i]} onChange={(n) => set((p) => p.map((x, j) => (j === i ? n : x)))} /><Flap id={`c${i}`} label="해설 보기" size={36} minH={190} style={{ padding: "12px 16px" }}><span style={{ textWrap: "balance" }}><b>{c.r}</b> {c.w}</span></Flap></div>)}</div></>;
}
function UpDown() {
  const [v, set] = useBoard("ud", [0, 0, 0, 0]); const [open, setOpen] = useBoard("right", false);
  const hands = (o: number) => <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{["늘었다", "줄었다"].map((l, i) => <div key={l} style={{ textAlign: "center" }}><p style={{ fontSize: 40, fontWeight: 700, marginBottom: 8 }}>{l}</p><MiniCount label={l} value={v[o + i]} onChange={(n) => set((p) => p.map((x, j) => (j === o + i ? n : x)))} /></div>)}</div>;
  const box = { flex: 1, minWidth: 0, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 18 } as const;
  const nums = (a: [string, string][]) => <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>{a.map(([y, n]) => <p key={n} style={{ display: "flex", alignItems: "baseline", gap: 26, fontSize: 42 }}>{y}<b style={{ fontSize: 84, lineHeight: 1.2 }}>{n}</b></p>)}</div>;
  return <>
    <Row gap={32} style={{ flex: 1, minHeight: 0 }}>
      <section style={box}><p style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.35 }}>주인에게 바로 돌려준 물건의 수</p>{nums([["2022년", "80,191건"], ["2025년", "86,224건"]])}{hands(0)}</section>
      {open ? <section style={box}><p style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.35 }}>들어온 물건 가운데 돌려준 비율</p>{nums([["2022년", "63%"], ["2025년", "51.4%"]])}{hands(2)}</section> : <button type="button" onClick={() => setOpen(true)} style={{ flex: 1, background: "#17402f", color: "#fff", borderRadius: 8, fontSize: 56, fontWeight: 700 }}>다른 숫자 하나 더 열기</button>}
    </Row>
    <Row gap={24} align="center" style={{ minHeight: 100 }}><Hint id="w" label="해설 보기" size={34}>돌려준 수는 늘었고, 비율은 줄었다. 들어온 물건이 더 많이 늘어서다(127,387건에서 167,738건). 무엇이 늘었는지 꼭 쓴다.</Hint></Row>
    <p style={{ fontSize: 28, color: "#41574b" }}>서울교통공사 집계. 서울시 미디어허브 2023-02-10, 헤럴드경제 2026-03-28. 확인일 2026-12-23</p>
  </>;
}
function ThreeQ() {
  const [v] = useFirst(); const step = useStep();
  return <><Sort id="q" size={42} binH={260} bins={NUMQ.map((q, i) => ({ id: String(i), label: <Step n={i + 1}><span style={{ fontSize: 46 }}>{CIRC[i]} {q}</span></Step> }))} cards={[
    { id: "a", text: "이어폰의 두 배", bin: "0", why: "그래프가 10에서 시작했다." }, { id: "b", text: "학생의 절반", bin: "1", why: "안 가 본 36명의 절반이었다." }, { id: "c", text: "중학생은", bin: "2", why: "한 학교 2학년 100명에게 물었다." }]} />
    {step >= 4 && <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{["두 배", "학생의 절반", "중학생은"].map((t, i) => <p key={t} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "16px 10px", textAlign: "center", fontSize: 36, lineHeight: 1.35 }}>처음에 “{t}”<br /><b style={{ color: "#ffe27a", fontSize: v[i][0] + v[i][1] ? 44 : 36 }}>{v[i][0] + v[i][1] ? `써도 된다 ${v[i][0]}명` : "4장에서 센 수가 없다"}</b></p>)}</div>}
  </>;
}
function Fix() {
  const [show, setShow] = useBoard<"" | "data" | "ex">("show", "");
  const tog = (k: "data" | "ex") => setShow(show === k ? "" : k);
  return <Row gap={36} style={{ flex: 1, minHeight: 0 }}>
    <Col gap={14}>
      {FIX.map((f) => <div key={f.k} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: show ? "14px 26px" : "34px 26px" }}><p style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.3 }}>{f.k}. {f.t}</p>{show === "ex" && <p style={{ fontSize: 32, lineHeight: 1.32, marginTop: 6 }}><b style={{ color: "#c93a22" }}>{CIRC[f.q]}</b> {f.why} <b>고친 문장: {f.ex}</b></p>}</div>)}
      {show !== "ex" && <T size={42} b style={{ margin: show ? "8px 0" : "28px 0" }}>하나만 골라 고친다.</T>}
      {show === "data" && <div className="hv-paper yellow" style={{ padding: "12px 26px", fontSize: 34, lineHeight: 1.38 }}><p>설문: 2학년 4개 반 100명. 잃어버린 적 있다 60명, 없다 40명</p><p>그 60명: 분실물함에 가 봤다 24명, 안 가 봤다 36명</p><p>지난달 분실물함: 물병 18개, 우산 14개</p></div>}
      <Row gap={16} style={{ marginTop: "auto" }}><Btn on={show === "data"} onClick={() => tog("data")}>{show === "data" ? "자료 가리기" : "자료 다시 보기"}</Btn><Btn on={show === "ex"} onClick={() => tog("ex")}>{show === "ex" ? "예시 가리기" : "예시 보기"}</Btn></Row>
    </Col>
    <Col flex="0 0 600px" gap={18} style={{ whiteSpace: "nowrap" }}><Timer id="w" sec={420} size={130} /><div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "10px 20px 0" }}><p style={{ fontSize: 32, fontWeight: 700 }}>가의 그래프</p><AxisPlot bars={[BOX[2], BOX[3]]} start={10} top={20} w={556} h={330} unit="개" /></div></Col>
  </Row>;
}

const lesson: Lesson = {
  n: 10,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={10} unit="따지기" title="숫자는 맞는데 말이 이상하다" ask="이 숫자로 이렇게 말해도 될까?" img="lost-box" alt="분실물 상자의 물건을 세는 서윤" />,
      say: ["지난 시간에는 자료가 있는지 열어 봤습니다. 오늘 나오는 숫자는 모두 서윤이 직접 모은 거예요. 숫자는 다 맞습니다. 그런데도 말이 이상해져요."] },
    { id: "review", name: "지난 시간 되살리기", min: 3, steps: 1, view: <Page title="무슨 칸이었지?"><Reply /></Page>,
      say: ["활동지를 보지 말고 떠올려 보세요. 지난 시간에 자료를 열고 나서 세 칸으로 나눴지요. 이 셋은 각각 무슨 칸일까요?", "(다음을 누르고) 도현이 이렇게 말했습니다. 서윤은 뭐라고 할까요? 짝에게 20초 동안 말해 보세요."], expect: [{ q: "“발표에 안 쓰는 건 똑같잖아요.”", a: "“맞아요. 빼는 건 같습니다. 그런데 ‘거짓말이다’라고 하려면 그 말도 증명해야 해요.”" }],
      tip: ["학생이 답한 뒤 덮개를 하나씩 연다.", "답: 확인함, 내용이 다름, 찾지 못함.", "[다음]을 누르면 도현의 말이 나온다. 짝과 말한 뒤 덮개를 연다. 답: 찾아봤는데 나오지 않았다까지만 말할 수 있다."] },
    { id: "data", name: "서윤이 모은 숫자", min: 2, steps: 2, view: <Page title="서윤이 직접 모았다" sample><Data /></Page>,
      say: ["5월 3일부터 7일까지 2학년 네 반에 설문을 돌렸습니다. 이름은 받지 않았어요. 100명이 답했고, 60명이 잃어버린 적이 있다고 했습니다.", "그 60명에게 분실물함에 가 봤냐고 한 번 더 물었어요. 36명이 안 가 봤다고 했습니다.", "([다음]을 누른다.) 분실물함도 열어서 세어 봤습니다."], expect: [{ q: "“우리 학교랑 비슷해요.”", a: "“우리 학교 숫자는 세어 봐야 압니다. 이건 서윤네 학교 이야기예요.”" }], tip: ["왼쪽, 오른쪽을 차례로 드러낸다. 안 가 본 까닭은 7장에서 처음 나온다. 미리 말하지 않는다."] },
    { id: "three", name: "AI가 만든 문장 세 개", min: 3, view: <Page title="이 말, 써도 될까" sample><First /></Page>,
      say: ["5월 10일, 서윤이 숫자를 AI에게 주고 문장을 만들어 보게 했습니다. 한 문장씩 읽을게요. 그대로 발표해도 되면 ‘써도 된다’, 어딘가 걸리면 ‘이상하다’에 손을 듭니다. 오래 따지지 말고 첫 느낌으로 들어요.", "(세 문장에 손을 다 든 뒤) 이제 활동지를 나눠 주겠습니다."], expect: [{ q: "“1번은 표 보니까 아닌데요.”", a: "“벌써 찾았네요. 그럼 왜 두 배처럼 보였을까요? 조금만 기다려 주세요.”" }, { q: "“자료 풀이는 자기가 해야 한다고 했잖아요.”", a: "“잘 기억했네요. 그래서 서윤은 이 문장을 그대로 내지 않아요. 오늘 하나씩 따져 보고, 풀이와 결론은 직접 씁니다.”" }],
      tip: ["문장마다 두 갈래로 손을 들고 수를 넣는다. 정답은 아직 말하지 않는다. 이 수는 11장에서 다시 나온다."] },
    { id: "axis", name: "눈금 내리기", min: 5, view: <Page title="우산은 이어폰의 두 배?" sample><AxisChart ask fire={BOX[3].v} wood={BOX[4].v} labels={["우산", "이어폰"]} start={10} top={15} w={1760} h={748} week={BOX} /></Page>,
      say: ["AI가 문장과 함께 준 그래프입니다. 한 명 나와서 손이나 펜으로 막대 높이를 재 주세요. 몇 배인가요?", "정말 두 배로 보이지요. 그런데 세로 눈금의 맨 아래에 무엇이 쓰여 있나요?", "이제 맨 아래를 0으로 내려 봅시다. 내리기 전에, 막대가 어떻게 될지 손으로 높이를 보여 주세요. 5에서 한 번 멈춰 주세요."],
      expect: [{ q: "“10이요!”", a: "“그러면 이 막대는 어디가 잘려 나간 걸까요?”" }, { q: "“AI가 속인 거예요?”", a: "“일부러 그랬는지는 알 수 없습니다. 잘린 그래프는 사람도 그려요. 우리가 할 일은 맨 아래를 보는 것입니다.”" }, { q: "“그럼 0에서 시작 안 하면 다 틀린 거예요?”", a: "“작은 변화를 보려고 일부러 자를 때도 있어요. 막대는 길이로 견주니까 0에서 시작하는 것이 안전합니다.”" }],
      tip: ["막대 높이는 우산 4칸, 이어폰 2칸이다. 재고 나서 오른쪽 흰 칸을 누르면 2.0배가 나온다.", "왼쪽 손잡이를 끌어내리거나 [−1 내리기]를 누른다. 0까지 내리면 막대 위에 14개와 12개가 나타나고 [다섯 가지 모두 보기]가 켜진다. [되돌리기]를 누르면 처음으로 돌아간다.", "보이는 막대 길이의 비: 시작 눈금 10이면 2.0배, 5이면 1.3배, 0이면 1.2배.", "읽어 줄 말: “키가 160과 170인 두 사람의 사진을 가슴 위로만 자르면 키 차이가 훨씬 커 보이지요. 이 그래프도 아래 10개를 잘라서 4칸과 2칸만 보였어요. 0부터 그리면 14와 12입니다.”"] },
    { id: "fix1", name: "첫째 문장 고치기", min: 2, view: <Page title="숫자에 맞게 고치기"><Cut>{AI3[0]}</Cut><p style={{ fontSize: 66, fontWeight: 700 }}>우산이 이어폰보다 <Blank w={300} /> 많았다.</p><Memo id="m" h={290} size={64} /><Hint id="e" size={36}><b>우산이 이어폰보다 2개 많았다.</b><br />“약 1.2배”도 계산은 맞는다. 다만 2개라고 쓰면 바로 견줄 수 있다.</Hint></Page>,
      say: ["두 배라는 말을 빼고, 자료에 있는 숫자로 다시 써 봅시다.", "활동지 1번 표의 첫째 줄에 이상한 곳을 짧게 쓰세요. 30초입니다."], expect: [{ q: "“2개면 별 차이 없는 거 아니에요?”", a: "“그 말을 하려면 다른 달도 세어 봐야겠지요. 지금은 2개라고만 씁니다.”" }], tip: ["학생이 나와 쓴 다음 [예시 보기]를 누른다. 답: 2개.", "활동지 표는 문장 하나를 끝낼 때마다 한 줄씩 쓴다(6장, 8장, 9장). 낱말로 써도 된다. 질문 번호는 11장에서 표시한다."] },
    { id: "count", name: "100명 세기", min: 5, view: <Page title="절반은 누구의 절반일까" sample><p style={{ fontSize: 48, fontWeight: 700 }}>{AI3[1]}</p><Count100 /></Page>,
      say: ["100명이 서 있습니다. 물건을 잃어버린 적 있는 60명에게 테두리를 칩니다. 그 가운데 분실물함에 안 가 본 36명을 색칠합니다.", "36명에게 까닭을 물었더니 18명이 ‘어디 있는지 몰라서’라고 했어요. 문장은 ‘학생의 절반’이라고 했습니다. 그림을 보고 손들어 봅시다. 100명의 절반으로 보이나요?", "([36명 중에서]와 [100명 중에서]를 차례로 누른 다음 [다른 까닭 보기]를 누른다.) 36명이 답한 까닭이 모두 나왔습니다. 활동지 맨 위 ‘안 가 본 까닭’의 빈칸 네 개에 숫자를 적으세요."], expect: [{ q: "“36의 절반은 맞잖아요.”", a: "“맞습니다. 그럼 문장에 무엇을 더 써야 할까요?”" }],
      tip: ["세 명이 차례로 나와 1, 2, 3 단추를 누르고 결과를 읽는다. 앞 단추를 눌러야 다음 단추가 켜진다.", "[36명 중에서]와 [100명 중에서]를 번갈아 누른다. 50%와 18%가 나온다. 둘 다 보면 [다른 까닭 보기]가 켜진다. 그때 학생은 활동지 빈칸에 18, 9, 6, 3을 적는다.", "직접 세어 볼 때는 [한 명], [한 줄]을 누르거나 사람 그림을 누른다. 한 줄은 10명이다.", "까닭은 분실물함에 안 가 본 36명에게만 물었다. 나머지 64명이 아는지 모르는지는 묻지 않았다.", "읽어 줄 말: “우리 반 30명 가운데 안경 쓴 사람이 10명이고 그중 5명이 검은 테라면, ‘안경 쓴 사람의 절반이 검은 테’는 맞아요. ‘우리 반의 절반이 검은 테’는 틀리지요.”"] },
    { id: "fix2", name: "둘째 문장 고치기", min: 3, view: <Page title="누구의 절반인지 쓰기"><Half /></Page>,
      say: ["맞는 문장이 두 개 있습니다. 가장 좋은 것을 손가락 1, 2, 3으로 골라 주세요. 왜 골랐는지도 말해 봅시다.", "활동지 1번 표의 둘째 줄에 이상한 곳을 쓰세요. 30초입니다."], expect: [{ q: "“퍼센트가 더 있어 보여요.”", a: "“퍼센트를 써도 됩니다. ‘36명 중’만 빠뜨리지 마세요.”" }], tip: ["수를 넣은 뒤 카드마다 해설을 연다.", "1번: 써도 된다. 2번: 틀렸다. 3번: 맞지만 몇 명인지 없다.", "판단 기준: ‘누구 중에서’와 ‘몇 명’이 둘 다 있으면 가장 좋다. 1번과 3번 가운데 하나만 정답이라고 하지 않는다."] },
    { id: "who", name: "누구에게 물었나", min: 3, view: <Page title="셋째 문장" sample><Spot id="s" size={64} lines={[[{ id: "a", t: "중학생은", hit: true, why: "다른 학교에는 묻지 않았다. 그런데 모든 중학생을 말한다." }, " ", { id: "b", t: "분실물함이 어디 있는지 몰라서", why: "다시 볼 말이다. 이렇게 답한 사람은 안 가 본 36명 중 18명이다." }], [{ id: "c", t: "물건을", why: "설문에서 물은 것이다." }, " ", { id: "d", t: "안 찾는다", why: "24명은 분실물함에 가 봤다." }, "."]]} /><T size={42} b>물어본 사람은 누구인가?</T><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{[["어느 학교?", "서윤네 학교 한 곳"], ["몇 학년?", "2학년만"], ["몇 명?", "100명"]].map(([q, a]) => <Flap key={q} id={q} label={q} size={52} minH={190}>{a}</Flap>)}</div></Page>,
      say: ["이 문장에서 가장 많은 사람을 가리키는 말은 무엇인가요? 정하고 한 명이 나와 누릅니다.", "서윤은 이 문장이 마음에 듭니다. 그래서 AI와 생각이 갈려요. 어떻게 고칠지는 정하지 말고 다음 시간까지 남겨 둡니다.", "활동지 1번 표의 셋째 줄에 이상한 곳만 쓰세요. 30초입니다."], expect: [{ q: "“다른 학교도 비슷할 것 같은데요.”", a: "“그럴 수 있어요. 그건 물어본 것인가요, 짐작한 것인가요?”" }],
      tip: ["누를 곳은 “중학생은”이다. 이어 덮개 세 개를 연다. [해설 보기]를 켠 뒤 낱말을 누르면 해설이 나온다.", "다른 낱말을 고른 학생도 까닭이 맞으면 받아 준다. “몰라서”는 36명 중 18명의 답이고, “안 찾는다”도 24명은 가 봤으니 다시 볼 말이다."] },
    { id: "updown", name: "늘었을까, 줄었을까", min: 3, view: <Page title="서울 지하철, 늘었을까 줄었을까"><UpDown /></Page>,
      say: ["이번에는 진짜 숫자입니다. 서울 지하철에서 주인에게 바로 돌려준 물건이 늘었는지 줄었는지 손들어 봅시다.", "같은 일을 다르게 센 숫자가 하나 더 있습니다. 열어 보고 다시 듭니다. 무엇이 늘었고 무엇이 줄었나요?"], expect: [{ q: "“그럼 둘 중 하나가 틀린 거예요?”", a: "“둘 다 맞아요. 하나는 몇 개를 돌려줬는지, 하나는 들어온 것 가운데 얼마나 돌려줬는지예요.”" }], tip: ["왼쪽을 보고 손을 들고, 오른쪽을 연 뒤 다시 든다.", "답: 돌려준 수는 늘었고, 비율은 줄었다. 들어온 물건이 127,387건에서 167,738건으로 더 많이 늘었기 때문이다.", "읽어 줄 말: “어제 10문제를 풀어 6개를 맞고, 오늘 20문제를 풀어 10개를 맞았어요. 맞은 수는 늘었지만 맞은 비율은 60%에서 50%로 줄었지요.”", "지난 시간 기사에는 2025년 비율이 51.5%였다. 기사마다 반올림이 조금 다르다. 86,224를 167,738로 나누면 51.4%다."] },
    { id: "q3", name: "숫자 세 질문", min: 3, steps: 4, view: <Page title="숫자 세 질문"><ThreeQ /></Page>,
      say: ["오늘 여러분이 던진 질문에 이름을 붙이겠습니다. 숫자 세 질문이에요.", "처음에 ‘써도 된다’고 손든 사람이 이만큼 있었습니다. 어느 질문이 있었으면 멈췄을까요?", "활동지 1번 표에 빠진 줄이 있으면 채우고, 줄마다 쓴 질문 번호에 ○표 하세요. 아래 빈칸 세 개도 씁니다. 1분입니다."],
      tip: ["[다음]으로 질문 세 개를 연 다음, 한 명이 나와 문장 카드를 질문에 붙인다. 네 번째 [다음]에 4장에서 손든 수가 나온다.", "답: “이어폰의 두 배”는 ①, “학생의 절반”은 ②, “중학생은”은 ③.", "시간이 남으면 도구줄의 [가리기]를 누르고 짝에게 세 질문을 외워 말하게 한다."] },
    { id: "write", name: "혼자 쓰기", min: 8, view: <Page title="한 문장 고치기" sample><Fix /></Page>,
      say: ["세 문장 모두 새 문장입니다. 활동지의 자료를 보고 하나만 골라 고치세요. 몇 번 질문을 썼는지도 표시합니다. 7분입니다."], expect: [{ q: "“다는 60% 맞는데요?”", a: "“퍼센트는 맞아요. ‘우리 학교 학생’에 1학년도 들어 있나요?”" }],
      tip: ["타이머는 7분이다. [예시 보기]는 다 쓴 뒤에 연다.", "봐줄 기준: 가는 ‘두 배’가 없고 몇 개 차이인지 있다. 나는 ‘60명 중’이 있다. 다는 ‘2학년’이나 ‘설문에 답한 100명’이 있다. 표현이 예시와 달라도 된다.", "가: ①. 고친 문장: 물병이 우산보다 4개 많았다.", "나: ②. 24명은 60명 중의 24명(40%)이다. 100명 중에서는 24%다. 고친 문장: 물건을 잃어버린 적 있는 60명 중 24명이 분실물함에 가 봤다.", "다: ③. 고친 문장: 설문에 답한 2학년 100명 중 60명이 지난 학기에 물건을 잃어버린 적이 있다."] },
    { id: "hear", name: "짝과 바꿔 보기", min: 2, steps: 1, view: <Page title="짝의 고친 문장만 읽는다"><T size={46} b>몇 번 질문을 썼을까? 화면의 말이 들어 있으면 ○</T><Row gap={44} style={{ flex: 1 }}><Col gap={18}>{[["가", "‘몇 개 많았다’가 있나"], ["나", "‘60명 중’이 있나"], ["다", "‘2학년’이나 ‘설문에 답한 100명’이 있나"]].map(([k, t], i) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 26, background: "#fff", border: "3px solid #1d2b24", borderRadius: 8, padding: "14px 26px" }}><b style={{ fontSize: 60, color: "var(--unit)" }}>{k}</b><div style={{ flex: 1 }}><b style={{ fontSize: 44 }}>{t}</b><Step n={1} style={{ fontSize: 34 }}>{i + 1}번 {NUMQ[i]}</Step></div></div>)}<Memo id="a" label="한 명의 고친 문장" h={150} size={44} /></Col><div style={{ flex: "none", width: 580, alignSelf: "center" }}><Timer id="pair" sec={60} size={200} label="짝이 본다" /></div></Row></Page>,
      say: ["짝과 활동지를 바꾸고 고친 문장만 읽으세요. 내가 쓴 질문 번호는 손으로 가리고, 몇 번 질문을 썼는지 맞혀 본 다음 손을 떼고 확인합니다. 화면의 말이 들어 있으면 ○표 합니다. 1분입니다. ([시작]을 누른다.)", "(1분 뒤) 한 명만 읽어 주세요. 앉은 사람은 1, 2, 3 가운데 하나를 들어 주세요. (손을 든 뒤 [다음]을 눌러 번호를 보인다.)"], tip: ["답: 가를 고친 문장이면 1, 나를 고친 문장이면 2, 다를 고친 문장이면 3이다.", "말이 조금 달라도 뜻이 같으면 ○다. ○가 없으면 무엇을 넣을지 짝이 한마디 해 준다.", "짝이 없으면 셋이 돌려 본다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Page title="나가기 전 한 줄" sample center><p className="hv-exit-q">광고: “중학생 90%가 고른 샤프!”<br />가장 먼저 물어볼 것은?</p><Step n={1} style={{ marginTop: 40 }}><p className="hv-exit-a">숫자를 말할 때는 누구의 숫자인지도 말한다.</p></Step><Step n={2} style={{ marginTop: 40 }}><p className="hv-exit-n"><b>다음 시간</b>서윤은 “중학생은”을 지우기 싫다. AI는 반대한다.</p></Step></Page>,
      say: ["광고 문장은 수업용으로 만든 것입니다. 한 줄로 쓰세요.", "다음 시간에는 두 명씩 나와 대본을 읽습니다. 읽고 싶은 사람은 저에게 말해 주세요. 활동지는 걷겠습니다."], tip: ["답을 쓴 뒤 [다음]을 눌러 오늘의 한 문장을 연다.", "답 예: 누구에게 물었나. 몇 명 중의 90%인가. 둘 다 좋은 답이다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지는 4장에서 세 문장에 손을 든 다음 나눠 준다. 질문 이름이 인쇄돼 있어 먼저 주면 답이 보인다.", "학생이 남기는 것은 고친 문장 하나와 그때 쓴 질문 표시다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 10장(늘었을까, 줄었을까)을 뺀다. 8장은 손들기 없이 해설만 연다.", "남으면 5장의 [다섯 가지 모두 보기]를 다시 열고 “가장 많은 물건과 가장 적은 물건의 차이”를 문장으로 쓴다. 답: 체육복이 이어폰보다 15개 많았다."] },
    { title: "앉아서 하는 방법", items: ["손잡이를 끄는 대신 자리에서 “한 칸 내려 주세요”라고 말한다. 교사가 [−1 내리기]를 누른다."] },
    { title: "자주 나오는 오해", items: ["“0에서 시작하지 않은 그래프는 거짓이다.” 변화를 보려고 자르기도 한다. 막대는 길이로 견주므로 조심한다.", "“퍼센트가 사람 수보다 정확하다.” 몇 명 중의 퍼센트인지 있어야 크기를 안다.", "“100명이면 많으니까 중학생 전체를 말해도 된다.” 수가 많은 것과 누구에게 물었는지는 다른 문제다."] },
    { title: "계산 확인표", items: ["60+40=100, 24+36=60, 18+9+6+3=36", "18÷36=50%, 18÷100=18%, 24÷60=40%, 24÷100=24%, 60÷100=60%", "14-10=4, 12-10=2(2.0배), 14-5=9, 12-5=7(약 1.3배), 14÷12는 약 1.2배, 18-10=8, 14-10=4", "분실물함 27+20+18+14+12=91개", "80,191÷127,387은 약 63%, 86,224÷167,738은 약 51.4%"] },
    { title: "활동지 답", items: ["“안 가 본 까닭” 빈칸: 18, 9, 6, 3. 활동지에는 인쇄하지 않았다.", "1번 표 첫째 줄: 그래프가 10에서 시작, ①", "1번 표 둘째 줄: 36명의 절반인데 학생의 절반이라고 씀, ②", "1번 표 셋째 줄: 2학년 100명에게만 물음, ③", "숫자 세 질문 빈칸: 그렸, 누구, 누구"] },
    { title: "말할 때 지킬 것", items: ["지난달 분실물함 숫자에는 날짜를 붙이지 않는다.", "지하철 물건 가운데 바로 돌려주지 못한 것을 “주인을 못 찾은 것”이라고 말하지 않는다. 경찰로 넘기거나 보관한 것이 들어 있다."] },
    { title: "학생 기기가 있을 때(5분)", items: ["표 계산 프로그램에 다섯 물건의 수를 넣고 세로축의 가장 작은 값을 0, 10으로 바꿔 두 그래프를 나란히 놓는다. AI 계정은 필요하지 않다."] },
    { title: "확인한 사실과 출처(확인일 2026-12-23)", items: ["10장, 2022년: 서울교통공사 유실물 접수 127,387건, 주인에게 바로 돌려줌 80,191건(63%). 서울시 미디어허브 2023-02-10. https://mediahub.seoul.go.kr/archives/2006929", "10장, 2025년: 접수 167,738건, 주인에게 돌려줌 86,224건(51.4%). 헤럴드경제 2026-03-28. https://www.heraldk.com/article/2026032814150440189"] },
  ],
};
export default lesson;
