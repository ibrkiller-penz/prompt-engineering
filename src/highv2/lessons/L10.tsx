import type { ReactNode } from "react";
import { Blank, Btn, Bubble, Col, Cover, Flap, Hint, Memo, Page, Pic, Row, Sort, Spot, Step, T, Timer } from "../kit";
import { useBoard, useStep } from "../store";
import type { Lesson } from "../types";
import { AxisChart, AxisPlot } from "../widgets/axis-chart";
import { Count120 } from "../widgets/count-120";
import { MiniCount } from "../widgets/mini-count";

/** 지민이 잰 2학년 잔반통의 무게(kg). 11차시도 같은 값이다 */
export const WEEK = [{ label: "월", v: 18, menu: "카레" }, { label: "화", v: 31, menu: "생선구이" }, { label: "수", v: 14, menu: "스파게티" }, { label: "목", v: 27, menu: "나물비빔밥" }, { label: "금", v: 12, menu: "돈가스" }];
export const AI3 = ["수요일 잔반은 금요일의 두 배다.", "학생의 절반은 맛과 메뉴 때문에 남긴다.", "고등학생은 맛 때문에 급식을 남긴다."];
export const NUMQ = ["어디서부터 그렸나", "무엇 중의 몇 %인가", "누구에게 물었나"];
const CIRC = ["①", "②", "③"];
export const FIX: { k: string; t: string; q: number; why: string; ex: string }[] = [
  { k: "가", t: "월요일 잔반은 수요일의 두 배다.", q: 0, why: "그래프가 10에서 시작하면 8과 4로 보인다.", ex: "월요일이 수요일보다 4kg 많았다." },
  { k: "나", t: "학생 열 명 중 세 명은 양이 많아서 급식을 남긴다.", q: 1, why: "23명은 남긴 적 있는 78명 중의 23명(약 29.5%)이다. 120명 중에서는 약 19%.", ex: "남긴 적 있는 78명 중 23명이 양이 많아서를 골랐다." },
  { k: "다", t: "우리 학교 학생의 65%가 급식을 남긴 적이 있다.", q: 2, why: "2학년 5개 반 120명에게 물었다.", ex: "설문에 답한 우리 학교 2학년 120명 중 78명이 지난 한 주 급식을 남긴 적이 있다." },
];
const Cut = ({ children }: { children: ReactNode }) => <p style={{ fontSize: 44, fontWeight: 500, lineHeight: 1.4 }}><b style={{ fontSize: 34, color: "#c93a22", marginRight: 20 }}>지울 문장</b><s style={{ textDecorationThickness: 5, textDecorationColor: "#c93a22" }}>{children}</s></p>;

function Reply() {
  const [open, setOpen] = useBoard<Record<number, boolean>>("blank", {});
  const gap = (i: number, t: string, w: number) => <button type="button" aria-expanded={!!open[i]} aria-label={`빈칸 ${i + 1}`} onClick={() => setOpen((p) => ({ ...p, [i]: !p[i] }))} style={{ minWidth: w, minHeight: 72, padding: "2px 16px", margin: "4px 4px", borderRadius: 8, background: open[i] ? "#fff" : "#1d2b24", color: open[i] ? "#c93a22" : "#fff", fontWeight: 700 }}>{open[i] ? t : "?"}</button>;
  return <>
    <Row gap={30} align="center" style={{ justifyContent: "space-between" }}><Bubble who="태오" size={50}>그 논문 검색해도 안 나와. 그럼 거짓말이네!</Bubble><Pic src="empty-book" alt="가운데가 빈 책을 펼쳐 보는 학생" w={270} /></Row>
    <Step n={1} style={{ display: "flex", flexDirection: "column" }}><Bubble who="지민" side="right" size={50}>{gap(0, "찾지 못함", 240)}은 거짓이랑 달라. 우리가 아는 건 {gap(1, "찾아봤는데 나오지 않은 것", 420)}까지야.</Bubble></Step>
    <div style={{ marginTop: "auto" }}><T size={46} b style={{ marginBottom: 20 }}>지난 시간 세 칸의 이름은?</T><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{["확인함", "내용이 다름", "찾지 못함"].map((k, i) => <Flap key={k} id={`k${i}`} label={i + 1} size={56} minH={150}>{k}</Flap>)}</div></div>
  </>;
}
function Data() {
  return <Row gap={44} style={{ flex: 1 }}>
    <Step n={1} style={{ width: 640, flex: "none", display: "flex" }}><div className="hv-paper" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}><p style={{ fontSize: 46, fontWeight: 700 }}>설문. 2학년 5개 반, 120명</p><p style={{ fontSize: 40 }}>급식을 남긴 적</p><p style={{ display: "flex", alignItems: "baseline", gap: 30, fontSize: 48 }}>있다 <b style={{ fontSize: 150, lineHeight: 1, color: "var(--unit)" }}>78명</b></p><p style={{ display: "flex", alignItems: "baseline", gap: 30, fontSize: 48 }}>없다 <b style={{ fontSize: 150, lineHeight: 1 }}>42명</b></p></div></Step>
    <Step n={2} style={{ flex: 1, display: "flex" }}><div className="hv-paper" style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}><p style={{ fontSize: 46, fontWeight: 700 }}>2학년 잔반통의 무게</p><div style={{ flex: 1, display: "flex", flexDirection: "column" }}>{WEEK.map((d) => <p key={d.label} style={{ flex: 1, display: "flex", alignItems: "center", borderTop: "2px solid #bccdc3", fontSize: 48 }}><b style={{ width: 130 }}>{d.label}</b><span style={{ flex: 1 }}>{d.menu}</span><b style={{ fontSize: 64, fontVariantNumeric: "tabular-nums" }}>{d.v}kg</b></p>)}</div></div></Step>
  </Row>;
}
type Hands = [number, number][];
const H0: Hands = [[0, 0], [0, 0], [0, 0]];
const useFirst = () => useBoard<Hands>("first", H0, true);
function First() {
  const [v, set] = useFirst();
  const put = (i: number, j: 0 | 1, n: number) => set((p) => p.map((r, k) => (k === i ? (j ? [r[0], n] : [n, r[1]]) : r)) as Hands);
  return <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>{AI3.map((t, i) => <div key={t} style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "14px 26px", display: "flex", gap: 24, alignItems: "center" }}><b className="hv-num" style={{ fontSize: 48 }}>{i + 1}</b><p style={{ flex: 1, fontSize: 50, fontWeight: 700, lineHeight: 1.35 }}>{t}</p>{(["써도 된다", "고쳐야 한다"] as const).map((l, j) => <div key={l} style={{ textAlign: "center", borderLeft: "3px solid #bccdc3", paddingLeft: 22 }}><p style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>{l} (명)</p><MiniCount label={`문장 ${i + 1} ${l}`} value={v[i][j]} onChange={(n) => put(i, j as 0 | 1, n)} /></div>)}</div>)}</div>;
}
const TWO = [WEEK[2], WEEK[4]].map((d) => ({ label: d.label, v: d.v }));
const CAND = [
  { t: "남긴 적 있는 78명 중 39명이 맛과 메뉴를 골랐다.", r: "써도 된다.", w: "숫자와 기준이 다 있다." },
  { t: "설문에 답한 120명의 절반이 맛과 메뉴를 골랐다.", r: "틀렸다.", w: "120명의 절반은 60명인데 39명이다." },
  { t: "급식을 남긴 적 있다고 한 학생의 절반이 맛과 메뉴를 골랐다.", r: "이것도 맞는 말이다.", w: "기준이 있다. 다만 몇 명인지 없어서 읽는 사람이 크기를 모른다." },
];
/** 9장. 먼저 틀린 문장을 고르고, [다음]을 누르면 남은 둘에서 고른다. 두 번의 수는 따로 남는다 */
function Half() {
  const second = useStep() >= 1;
  const [wrong, setWrong] = useBoard("wrong", [0, 0, 0]); const [mine, setMine] = useBoard("half", [0, 0, 0]);
  const v = second ? mine : wrong, set = second ? setMine : setWrong;
  return <><Cut>{AI3[1]}</Cut><p style={{ fontSize: 52, fontWeight: 700 }}>{second ? "남은 둘 가운데 나라면?" : "틀린 문장은 어느 것일까?"}</p><div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26 }}>{CAND.map((c, i) => { const off = second && i === 1; return <div key={c.t} style={{ background: off ? "#e3ece6" : "#fff", color: off ? "#5b6e64" : undefined, border: `3px ${off ? "dashed #8fa398" : "solid #5d7568"}`, borderRadius: 8, padding: "20px 26px", display: "flex", flexDirection: "column", gap: 16 }}><p style={{ flex: 1, fontSize: 42, fontWeight: 700, lineHeight: 1.38 }}><b className="hv-num" style={{ marginRight: 14 }}>{i + 1}</b>{c.t}</p>{off ? <div style={{ height: 84 }} /> : <MiniCount label={`${i + 1}번`} value={v[i]} onChange={(n) => set((p) => p.map((x, j) => (j === i ? n : x)))} />}<Flap id={`c${i}`} label="해설 보기" size={34} minH={210} style={{ padding: "12px 16px" }}><span style={{ textWrap: "balance" }}><b>{c.r}</b> {c.w}</span></Flap></div>; })}</div></>;
}
function UpDown() {
  const [v, set] = useBoard("ud", [0, 0, 0, 0]); const [open, setOpen] = useBoard("right", false);
  const hands = (o: number) => <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{["늘었다", "줄었다"].map((l, i) => <div key={l} style={{ textAlign: "center" }}><p style={{ fontSize: 40, fontWeight: 700, marginBottom: 8 }}>{l}</p><MiniCount label={l} value={v[o + i]} onChange={(n) => set((p) => p.map((x, j) => (j === o + i ? n : x)))} /></div>)}</div>;
  const box = { flex: 1, minWidth: 0, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 18 } as const;
  const nums = (a: [string, string][], u?: string) => <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>{u && <p style={{ fontSize: 36 }}>{u}</p>}{a.map(([y, n]) => <p key={n} style={{ display: "flex", alignItems: "baseline", gap: 26, fontSize: 42 }}>{y}<b style={{ fontSize: 80, lineHeight: 1.2 }}>{n}</b></p>)}</div>;
  return <>
    <Row gap={32} style={{ flex: 1, minHeight: 0 }}>
      <section style={box}><p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.35 }}>경기도 학교와 유치원의 급식 잔반 총량</p>{nums([["2022년", "6만 3997톤"], ["2024년", "6만 3063톤"]])}{hands(0)}</section>
      {open ? <section style={box}><p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.35 }}>한 사람이 한 끼에 남긴 순수 잔반</p>{nums([["", "145g에서 151g"]], "최근 3년 사이")}{hands(2)}</section> : <button type="button" onClick={() => setOpen(true)} style={{ flex: 1, background: "#17402f", color: "#fff", borderRadius: 8, fontSize: 56, fontWeight: 700 }}>다른 숫자 하나 더 열기</button>}
    </Row>
    <Row gap={24} align="center" style={{ minHeight: 100 }}><Hint id="w" label="해설 보기" size={34}>총량은 줄었고, 한 사람이 한 끼에 남긴 양은 늘었다. 재는 것이 다르므로 둘 다 쓸 수 있다. “늘었다” 앞에 무엇이 늘었는지 써야 한다.</Hint></Row>
    <p style={{ fontSize: 28, color: "#41574b" }}>뉴시스 2025-06-16, 경기도교육청 자료 인용. 확인일 2026-12-22</p>
  </>;
}
function ThreeQ() {
  const [v] = useFirst(); const step = useStep();
  return <><Sort id="q" size={42} binH={260} bins={NUMQ.map((q, i) => ({ id: String(i), label: <Step n={i + 1}><span style={{ fontSize: 46 }}>{CIRC[i]} {q}</span></Step> }))} cards={[
    { id: "a", text: "수요일은 금요일의 두 배", bin: "0", why: "그래프가 10에서 시작했다." }, { id: "b", text: "학생의 절반", bin: "1", why: "78명의 절반이었다." }, { id: "c", text: "고등학생은", bin: "2", why: "한 학교 2학년 120명에게 물었다." }]} />
    {step >= 4 && <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{["두 배", "학생의 절반", "고등학생은"].map((t, i) => <p key={t} style={{ background: "#17402f", color: "#fff", borderRadius: 8, padding: "16px 10px", textAlign: "center", fontSize: 36, lineHeight: 1.35 }}>처음에 “{t}”<br /><b style={{ color: "#ffe27a", fontSize: v[i][0] + v[i][1] ? 44 : 36 }}>{v[i][0] + v[i][1] ? `써도 된다 ${v[i][0]}명` : "4장에서 센 수가 없다"}</b></p>)}</div>}
  </>;
}
function Fix() {
  const [show, setShow] = useBoard<"" | "data" | "ex">("show", "");
  const tog = (k: "data" | "ex") => setShow(show === k ? "" : k);
  return <Row gap={36} style={{ flex: 1, minHeight: 0 }}>
    <Col gap={14}>
      {FIX.map((f) => <div key={f.k} style={{ background: "#fff", border: "3px solid #5d7568", borderRadius: 8, padding: show ? "16px 26px" : "34px 26px" }}><p style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.3 }}>{f.k}. {f.t}</p>{show === "ex" && <p style={{ fontSize: 32, lineHeight: 1.32, marginTop: 6 }}><b style={{ color: "#c93a22" }}>{CIRC[f.q]}</b> {f.why} <b>고친 문장: {f.ex}</b></p>}</div>)}
      {show !== "ex" && <T size={42} b style={{ margin: show ? "8px 0" : "28px 0" }}>하나를 골라 고친다. 어떤 질문을 썼는지 표시한다.</T>}
      {show === "data" && <div className="hv-paper yellow" style={{ padding: "12px 26px", fontSize: 34, lineHeight: 1.38 }}><p>설문: 2학년 5개 반 120명. 남긴 적 있다 78명, 없다 42명</p><p>까닭(78명): 맛과 메뉴 39명, 양이 많아서 23명, 시간이 모자라서 10명, 기타 6명</p></div>}
      <Row gap={16} style={{ marginTop: "auto" }}><Btn on={show === "data"} onClick={() => tog("data")}>{show === "data" ? "자료 가리기" : "자료 다시 보기"}</Btn><Btn on={show === "ex"} onClick={() => tog("ex")}>{show === "ex" ? "예시 가리기" : "예시 보기"}</Btn></Row>
    </Col>
    <Col flex="0 0 600px" gap={18} style={{ whiteSpace: "nowrap" }}><Timer id="w" sec={480} size={130} /><div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "10px 20px 0" }}><p style={{ fontSize: 32, fontWeight: 700 }}>가의 그래프</p><AxisPlot bars={[WEEK[0], WEEK[2]]} start={10} top={20} w={556} h={330} /></div></Col>
  </Row>;
}

const lesson: Lesson = {
  n: 10,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={10} unit="따지기" title="숫자는 맞는데 말이 틀렸다" ask="이 숫자로 이 말을 해도 될까?" img="leftover-scale" alt="잔반통을 저울에 올려 무게를 재는 모습" />,
      say: ["지난 시간에는 자료가 있는지 열어 봤습니다. 오늘 숫자는 모두 지민이 직접 모은 진짜 숫자예요. 그런데도 문장이 틀립니다."] },
    { id: "review", name: "지난 시간 되살리기", min: 4, steps: 1, view: <Page title="태오에게 뭐라고 할까"><Reply /></Page>,
      say: ["활동지를 보지 말고 먼저 떠올려 보세요. 짝에게 지민의 대사를 말해 줍니다."], expect: [{ q: "“근거로 안 쓰는 건 똑같잖아요.”", a: "“맞아요. 보고서에서 빼는 건 같습니다. 그런데 ‘거짓이다’라고 쓰면 그 말도 증명해야 해요.”" }],
      tip: ["[다음]을 누르면 지민의 말이 나온다. 짝에게 30초 말하고, 한 명이 빈칸을 말하면 물음표를 누른다.", "빈칸 답: “찾지 못함”, “찾아봤는데 나오지 않은 것”.", "세 칸 답: 확인함, 내용이 다름, 찾지 못함. 덮개를 하나씩 연다."] },
    { id: "data", name: "지민이 모은 숫자", min: 2, steps: 2, view: <Page title="지민이 직접 모았다" sample><Data /></Page>,
      say: ["4월 5일부터 9일까지 한 주 동안 모았습니다. 이름은 받지 않았어요. 설문은 ‘지난 한 주 급식을 남긴 적이 있나요’라고 물었습니다."], expect: [{ q: "“우리 학교랑 비슷해요.”", a: "“우리 학교 숫자는 재 봐야 압니다. 이건 지민네 학교 이야기예요.”" }], tip: ["왼쪽, 오른쪽을 차례로 드러낸다. 남긴 까닭은 8장에서 처음 나온다."] },
    { id: "three", name: "AI가 만든 문장 세 개", min: 3, view: <Page title="이 말, 써도 될까" sample><First /></Page>,
      say: ["4월 12일, 지민이 설문과 무게를 AI에게 주고 문장을 만들어 보게 했습니다. 문장을 하나씩 읽을게요. 이대로 보고서에 써도 되면 ‘써도 된다’, 어딘가 걸리면 ‘고쳐야 한다’에 손을 듭니다. 깊이 따지지 말고 첫 느낌으로 들어요.", "(첫 문장을 읽기 전에 활동지를 편다) 활동지 1번 표 ‘처음 생각’ 칸에 문장마다 ○나 △를 적습니다."], expect: [{ q: "“1번은 표 보니까 아닌데요.”", a: "“벌써 찾았네요. 그럼 왜 두 배처럼 보였을까요? 조금만 기다려 주세요.”" }, { q: "“자료 해석은 직접 하라고 했잖아요.”", a: "“잘 기억했네요. 지민이 이걸 시켜도 됐는지는 12차시에 따집니다. 오늘은 나온 문장이 맞는지만 봅니다.”" }],
      tip: ["문장마다 두 갈래로 손을 들고 수를 넣는다. 정답은 아직 말하지 않는다. 이 수는 12장에서 다시 나온다.", "지민의 과제 안내를 아직 못 본 학생이 많으므로 먼저 꺼내지는 않는다."] },
    { id: "double", name: "그래프는 두 배로 보인다", min: 2, view: <Page title="수요일은 금요일의 두 배?" sample><Row gap={40} align="center" style={{ flex: 1 }}><AxisPlot bars={TWO} start={10} top={15} w={1200} h={740} /><T size={56} b style={{ flex: 1 }}>막대의 높이를<br />손이나 펜으로<br />재 보자.<br /><br />몇 배인가?</T></Row></Page>,
      say: ["AI가 문장과 함께 준 그래프입니다. 한 명 나와서 막대 높이를 재 주세요. 몇 배인가요?", "정말 두 배로 보이지요. 그런데 세로 눈금의 맨 아래에 무엇이 쓰여 있나요?"], expect: [{ q: "“10이요!”", a: "“그러면 이 막대는 어디가 잘려 나간 걸까요?”" }], tip: ["막대 위 숫자는 가려 두었다. 막대 높이는 수요일 4칸, 금요일 2칸이다."] },
    { id: "axis", name: "눈금 내리기", min: 5, view: <Page title="맨 아래를 0으로 내리면" sample><AxisChart fire={WEEK[2].v} wood={WEEK[4].v} labels={["수", "금"]} start={10} top={15} w={1760} h={748} week={WEEK} /></Page>,
      say: ["내리기 전에 짐작해 보세요. 수요일 막대가 금요일보다 얼마나 커 보일까요? 손으로 높이를 보여 주세요.", "이제 천천히 내립니다. 5에서 한 번 멈춰 주세요. 지금은 어떻게 보이나요?", "활동지 1번 표의 이 문장 줄에 ‘문제가 된 곳’을 짧게 적으세요."],
      expect: [{ q: "“AI가 속인 거예요?”", a: "“일부러 그랬는지는 알 수 없습니다. 잘린 그래프는 사람도 그려요. 우리가 할 일은 맨 아래를 보는 것입니다.”" }, { q: "“그럼 0에서 시작 안 하면 다 틀린 거예요?”", a: "“작은 변화를 보려고 일부러 자를 때도 있어요. 막대그래프는 길이로 비교하니까 0에서 시작하는 것이 안전합니다. 잘랐다면 잘랐다고 적습니다.”" }],
      tip: ["왼쪽 손잡이를 끌어내리거나 [−1 내리기]를 누른다. 0까지 내리면 막대 위에 14kg과 12kg이 나타나고 [다섯 요일 모두 보기]가 켜진다. [되돌리기]를 누르면 10으로 돌아간다.", "보이는 막대 길이의 비: 시작 눈금 10이면 2.0배, 5이면 1.3배, 0이면 1.2배.", "해설: 시작 눈금이 10이면 막대에는 14-10=4와 12-10=2만 보인다. 그래서 두 배처럼 보인다. 0에서 시작하면 14와 12이고, 차이는 2kg이다.", "읽어 줄 말: “키가 160과 170인 두 사람의 사진을 가슴 위로만 자르면 키 차이가 훨씬 커 보이지요. 이 그래프도 아래 10kg을 잘라서 4칸과 2칸만 보였어요. 0부터 그리면 14와 12입니다.”", "판단 기준은 하나다. 막대그래프의 맨 아래 눈금이 0인가."] },
    { id: "fix1", name: "첫째 문장 고치기", min: 2, view: <Page title="숫자에 맞게 고치기"><Cut>{AI3[0]}</Cut><p style={{ fontSize: 66, fontWeight: 700 }}>수요일이 금요일보다 <Blank w={300} /> 많았다.</p><Memo id="m" h={290} size={64} /><Hint id="e" size={36}><b>수요일이 금요일보다 2kg 많았다.</b><br />“약 1.2배”도 계산은 맞는다. 다만 kg으로 쓰면 읽는 사람이 바로 견줄 수 있다.</Hint></Page>,
      say: ["두 배라는 말을 빼고, 표에 있는 숫자로 다시 써 봅시다."], expect: [{ q: "“2kg이면 별 차이 없는 거 아니에요?”", a: "“크다, 작다를 말하려면 다른 주의 숫자도 있어야겠지요. 지민은 한 주만 재었어요. 지금은 2kg이라고만 씁니다.”" }], tip: ["학생이 나와 쓴 다음 [예시 보기]를 누른다."] },
    { id: "count", name: "120명 세기", min: 5, view: <Page title="절반은 누구의 절반일까" sample><p style={{ fontSize: 48, fontWeight: 700 }}>{AI3[1]}</p><Count120 /></Page>,
      say: ["먼저 120명이 다 서 있습니다. 급식을 남긴 적 있는 78명에게 테두리를 칩니다.", "맛과 메뉴를 고른 사람은 39명이에요. 문장은 ‘학생의 절반’이라고 했습니다. 그림을 보고 손들어 봅시다. 전체의 절반으로 보이나요?", "([78명 중에서]와 [120명 중에서]를 차례로 누른 다음 [다른 까닭 보기]를 누른다.) 까닭마다 몇 명인지 나왔습니다. 활동지 빈칸에 네 숫자를 적으세요."], expect: [{ q: "“78의 절반은 맞잖아요.”", a: "“맞습니다. 그럼 문장에 무엇을 더 써야 할까요?”" }],
      tip: ["두 명이 차례로 나와 [남긴 적 있는 사람], [맛과 메뉴를 고른 사람]을 누르고 결과를 읽는다. 앞 단추를 눌러야 다음 단추가 켜진다.", "직접 세어 볼 때는 [한 명], [한 줄]을 누르거나 사람 그림을 누른다. 한 줄은 12명이고, 줄 끝에 센 수가 나온다.", "[78명 중에서]와 [120명 중에서]를 번갈아 누른다. 둘 다 본 뒤 [다른 까닭 보기]가 켜진다. 그때 학생은 활동지 빈칸에 39, 23, 10, 6을 적는다.", "해설: 남긴 까닭은 “남긴 적 있다”고 한 78명에게만 물었다. 39명은 78명의 50%, 120명의 32.5%다. “학생의 절반”이라고 하면 120명의 절반인 60명으로 읽힌다.", "읽어 줄 말: “우리 반 30명 가운데 안경 쓴 사람이 10명이고 그중 5명이 뿔테라면, ‘안경 쓴 사람의 절반이 뿔테’는 맞아요. ‘우리 반의 절반이 뿔테’는 틀리지요. 지민의 39명도 78명의 절반이지 120명의 절반이 아닙니다.”"] },
    { id: "fix2", name: "둘째 문장 고치기", min: 3, steps: 1, view: <Page title="누구의 절반인지 쓰기"><Half /></Page>,
      say: ["틀린 문장이 하나 있습니다. 몇 번일까요? 손가락으로 듭니다. 하나, 둘, 셋.", "(2번 해설을 열고 [다음]을 누른다) 남은 둘은 다 맞습니다. 나라면 1번과 3번 가운데 어느 쪽을 낼지 손가락으로 들고 까닭을 말해 주세요.", "활동지 1번 표의 이 문장 줄에 ‘문제가 된 곳’을 짧게 적으세요."], expect: [{ q: "“퍼센트가 더 있어 보여요.”", a: "“퍼센트를 써도 됩니다. ‘78명 중’만 빠뜨리지 마세요.”" }], tip: ["첫 화면에서는 틀린 문장만 고른다. 수를 넣고 2번의 해설을 연다. [다음]을 누르면 물음이 바뀌고 2번이 흐려진다. 수는 0부터 새로 센다. 다 들은 뒤 1번과 3번의 해설을 연다.", "1번: 써도 된다. 2번: 틀렸다. 3번: 갈리는 카드. 1번과 3번 중 무엇을 고를지는 읽을 사람을 생각해 정한다.", "판단 기준: ‘누구 중에서’(기준)와 ‘몇 명’(수)이 둘 다 있으면 읽는 사람이 알기 쉽다. 1번은 둘 다 있다. 3번은 기준만 있다. 2번은 기준이 틀렸다. 1번과 3번 가운데 하나를 정답으로 정하지 않는다."] },
    { id: "who", name: "누구에게 물었나", min: 3, view: <Page title="셋째 문장" sample><Spot id="s" size={88} lines={[[{ id: "a", t: "고등학생은", hit: true, why: "1학년, 3학년, 다른 학교에는 묻지 않았다. 그런데 문장은 모든 고등학생을 말한다." }, " ", { id: "b", t: "맛 때문에", why: "다시 볼 말이다. 고른 답은 “맛과 메뉴”였고 78명 중 39명이다." }, " ", { id: "c", t: "급식을", why: "설문에서 물은 것이다." }, " ", { id: "d", t: "남긴다", why: "설문은 지난 한 주에 남긴 적이 있는지 물었다." }, "."]]} /><T size={42} b>물어본 사람은 누구인가?</T><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{[["어느 학교?", "지민네 학교 한 곳"], ["몇 학년?", "2학년만"], ["몇 명?", "120명"]].map(([q, a]) => <Flap key={q} id={q} label={q} size={52} minH={190}>{a}</Flap>)}</div></Page>,
      say: ["이 문장에서 가장 넓은 말은 무엇인가요? 정하고 한 명이 나와 누릅니다.", "지민은 이 문장이 마음에 듭니다. AI와 다투게 돼요. 고친 문장은 아직 정하지 말고 11차시까지 남겨 둡니다.", "활동지 1번 표의 이 문장 줄에 ‘문제가 된 곳’을 짧게 적으세요."], expect: [{ q: "“다른 학교도 비슷할 것 같은데요.”", a: "“그럴 수 있어요. 그건 물어본 것인가요, 짐작한 것인가요?”" }],
      tip: ["누를 곳은 “고등학생은”이다. 이어 덮개 세 개를 연다. [해설 보기]를 켠 뒤 낱말을 누르면 해설이 나온다.", "해설: 1학년, 3학년, 다른 학교에는 묻지 않았다. 그런데 문장은 모든 고등학생을 말한다.", "더 찾은 학생이 있으면: “맛 때문에”도 다시 볼 말이다. 고른 답은 “맛과 메뉴”였고 78명 중 39명이다."] },
    { id: "updown", name: "늘었을까, 줄었을까", min: 2, view: <Page title="늘었을까, 줄었을까"><UpDown /></Page>,
      say: ["지난 시간 3번 문장 기억나지요? ‘해마다 크게 늘고 있다’였습니다. 먼저 왼쪽 숫자만 보고 늘었는지 줄었는지 손들어 봅시다.", "같은 기사에 숫자가 하나 더 있습니다. 열어 보고 다시 듭니다. 무엇이 늘었고 무엇이 줄었나요?"], expect: [{ q: "“그럼 기사가 틀린 거예요?”", a: "“하나는 전체 무게, 하나는 한 사람이 한 끼에 남긴 무게예요. 다른 것을 잰 숫자입니다. 왜 그렇게 됐는지는 이 숫자만으로는 모릅니다.”" }], tip: ["왼쪽을 보고 손을 들고, 오른쪽을 연 뒤 다시 든다.", "해설: 총량은 줄었고, 한 사람이 한 끼에 남긴 양은 늘었다. 재는 것이 다르므로 둘 다 쓸 수 있다. “늘었다” 앞에 무엇이 늘었는지 써야 한다.", "145g과 151g이 어느 해인지는 기사에 없다. 연도를 붙여 말하지 않는다."] },
    { id: "q3", name: "숫자 세 질문", min: 5, steps: 4, view: <Page title="숫자 세 질문"><ThreeQ /></Page>,
      say: ["오늘 여러분이 던진 질문에 이름을 붙이겠습니다. 숫자 세 질문이에요.", "처음에 ‘써도 된다’고 손든 사람이 이만큼 있었습니다. 어느 질문이 있었으면 멈췄을까요?", "활동지 1번 아래 ‘숫자 세 질문’의 빈칸 세 개를 채우세요. 1번 표에는 문장마다 쓴 질문 번호에 ○표 합니다.", "활동지를 덮고 짝에게 세 질문을 보지 않고 말해 보세요. 30초."],
      tip: ["[다음]으로 질문 세 개를 연 다음, 한 명이 나와 문장 카드를 질문에 붙인다. 네 번째 [다음]에 4장에서 손든 수가 나온다.", "“수요일은 금요일의 두 배”: ①. 그래프가 10에서 시작했다.", "“학생의 절반”: ②. 78명의 절반이었다.", "“고등학생은”: ③. 한 학교 2학년 120명에게 물었다.", "활동지 답: 빈칸은 그렸, 무엇, 누구. 쓴 질문은 첫째 줄 ①, 둘째 줄 ②, 셋째 줄 ③.", "짝에게 말할 때는 아래 [가리기]를 누르면 화면이 가려진다."] },
    { id: "write", name: "혼자 쓰기", min: 9, view: <Page title="한 문장 고치기" sample><Fix /></Page>,
      say: ["세 문장 모두 새 문장입니다. 활동지의 자료를 보고 하나만 고르세요. 고친 다음에는 쓴 질문 번호에 ○표 합니다. 빨리 끝나면 하나 더 합니다. ‘왜 고쳤나’에도 한 줄을 씁니다."], expect: [{ q: "“다는 65% 맞는데요?”", a: "“퍼센트는 맞아요. ‘우리 학교 학생’에 1학년도 들어 있나요?”" }],
      tip: ["타이머는 8분이다. [예시 보기]는 끝난 뒤에 연다.", "잘 고친 문장의 기준: 가는 ‘두 배’가 없고 kg 차이가 있다. 나는 ‘78명 중’이 있다. 다는 ‘2학년’과 ‘설문에 답한’이 있다. 표현이 예시와 달라도 이 기준에 맞으면 된다.", "가: ①. 그래프가 10에서 시작하면 8과 4로 보인다. 고친 문장: 월요일이 수요일보다 4kg 많았다.", "나: ②. 23명은 남긴 적 있는 78명 중의 23명(약 29.5%)이다. 120명 중에서는 약 19%. 고친 문장: 남긴 적 있는 78명 중 23명이 양이 많아서를 골랐다.", "다: ③. 2학년 5개 반 120명에게 물었다. 고친 문장: 설문에 답한 우리 학교 2학년 120명 중 78명이 지난 한 주 급식을 남긴 적이 있다."] },
    { id: "hear", name: "짝과 바꿔 보기", min: 2, steps: 1, view: <Page title="짝의 고친 문장만 읽는다"><T size={46} b>몇 번 질문을 썼을까? 화면의 말이 들어 있으면 ○</T><Row gap={44} style={{ flex: 1 }}><Col gap={18}>{[["가", "‘두 배’ 대신 kg 차이가 있나"], ["나", "‘78명 중’이 있나"], ["다", "‘2학년’과 ‘설문에 답한’이 있나"]].map(([k, t], i) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 26, background: "#fff", border: "3px solid #1d2b24", borderRadius: 8, padding: "14px 26px" }}><b style={{ fontSize: 60, color: "var(--unit)" }}>{k}</b><div style={{ flex: 1 }}><b style={{ fontSize: 44 }}>{t}</b><Step n={1} style={{ fontSize: 34 }}>{i + 1}번 {NUMQ[i]}</Step></div></div>)}<Memo id="a" label="한 명의 고친 문장" h={150} size={44} /></Col><div style={{ flex: "none", width: 580, alignSelf: "center" }}><Timer id="pair" sec={60} size={200} label="짝이 본다" /></div></Row></Page>,
      say: ["짝과 활동지를 바꾸고 고친 문장만 읽으세요. ‘내가 쓴 질문’ 줄은 손으로 가리고, 몇 번 질문을 썼는지 맞혀 본 다음 손을 떼고 확인합니다. 화면의 말이 들어 있으면 ○표 합니다. 1분입니다. ([시작]을 누른다.)", "(1분 뒤) 한 명만 읽어 주세요. 앉은 사람은 1, 2, 3 가운데 하나를 들어 주세요. (손을 든 뒤 [다음]을 눌러 번호를 보인다.)"], tip: ["답: 가를 고친 문장이면 1, 나를 고친 문장이면 2, 다를 고친 문장이면 3이다.", "말이 조금 달라도 뜻이 같으면 ○다. ○가 없으면 무엇을 넣을지 짝이 한마디 해 준다.", "짝이 없으면 셋이 돌려 본다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 2, steps: 2, view: <Page title="나가기 전 한 줄" sample center><p className="hv-exit-q">“만족한 학생이 80%”라는 광고를 봤다.<br />가장 먼저 물어볼 것은?</p><Step n={1} style={{ marginTop: 40 }}><p className="hv-exit-a">숫자를 쓸 때는 무엇의 숫자인지도 쓴다.</p></Step><Step n={2} style={{ marginTop: 40 }}><p className="hv-exit-n"><b>다음 시간</b>지민은 “고등학생은”을 지우기 싫다. AI는 반대한다.</p></Step></Page>,
      say: ["광고 문장은 제가 만든 것입니다. 한 줄로 쓰세요.", "다음 시간에는 두 명씩 나와 대본을 읽습니다. 읽고 싶은 사람은 저에게 말해 주세요. 활동지는 걷겠습니다."], tip: ["답을 쓴 뒤 [다음]을 눌러 오늘의 한 문장을 연다.", "답 예: 누구에게 물었나. 몇 명 중의 80%인가. 둘 다 좋은 답이다."] },
  ],
  memo: [
    { title: "준비물", items: ["활동지 1쪽, 펜. 활동지 산출물은 고친 문장 하나와 그때 쓴 질문 표시다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 11장(늘었을까, 줄었을까)을 뺀다. 9장은 후보 투표 없이 1번 카드만 읽고 넘어간다.", "남으면 6장의 [다섯 요일 모두 보기]를 다시 열고 “가장 많이 남긴 날과 적게 남긴 날의 차이”를 문장으로 쓴다. 답: 화요일이 금요일보다 19kg 많았다.", "“화요일에 많이 남긴 까닭은 생선구이 때문이다”를 써도 되는지 묻는다. 답: 한 주만 재었고 다른 까닭을 알 수 없어서 아직 말할 수 없다."] },
    { title: "앉아서 하는 방법", items: ["손잡이를 끄는 대신 자리에서 “한 칸 내려 주세요”라고 말한다. 교사가 [−1 내리기]를 누른다."] },
    { title: "자주 나오는 오해", items: ["“0에서 시작하지 않은 그래프는 거짓이다.” 꺾은선그래프에서는 변화를 보려고 자르기도 한다. 막대는 길이로 견주므로 조심한다.", "“퍼센트가 사람 수보다 정확하다.” 몇 명 중의 퍼센트인지 있어야 크기를 안다.", "“120명이면 많으니까 고등학생 전체를 말해도 된다.” 수가 많은 것과 누구에게 물었는지는 다른 문제다.", "“경기도 자료의 두 숫자는 서로 모순이다.” 전체 무게와 한 사람이 한 끼에 남긴 양이다."] },
    { title: "계산 확인표", items: ["39÷78=50%, 39÷120=32.5%, 23÷78≒29.5%, 23÷120≒19.2%, 78÷120=65%", "18-10=8, 14-10=4, 12-10=2"] },
    { title: "활동지 답", items: ["“남긴 까닭” 빈칸: 39, 23, 10, 6. 활동지에는 인쇄하지 않았다.", "1번 표 첫째 줄: △, 그래프가 10kg에서 시작, ①", "1번 표 둘째 줄: △, 78명의 절반인데 학생의 절반이라고 씀, ②", "1번 표 셋째 줄: △, 2학년 120명에게만 물음, ③", "숫자 세 질문 빈칸: 그렸, 무엇, 누구"] },
    { title: "학생 기기가 있을 때(5분)", items: ["표 계산 프로그램에 다섯 요일의 무게를 넣고 세로축의 가장 작은 값을 0, 10으로 바꿔 두 그래프를 나란히 놓는다. AI 계정은 필요하지 않다."] },
    { title: "확인한 사실과 출처(확인일 2026-12-22)", items: ["11장: 경기도 학교와 유치원 급식 잔반 총량 2022년 6만 3997톤, 2024년 6만 3063톤. 1인 1식 순수 잔반은 최근 3년간 145g에서 151g. 기사에 145g과 151g이 어느 해인지는 적혀 있지 않으므로 화면에 연도를 붙이지 않는다. 기사의 처리 단가는 단위가 없어 쓰지 않는다. https://www.newsis.com/view/NISX20250611_0003209746"] },
  ],
};
export default lesson;
