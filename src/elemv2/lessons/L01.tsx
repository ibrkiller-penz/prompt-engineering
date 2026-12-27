import { useEffect, useRef } from "react";
import { Bars, Blank, Btn, Bubble, Col, Cover, Exit, Flap, Hint, Memo, Page, Paper, Row, Sort, Step, Steps, T, Timer, Vote, useFlap } from "../../highv2/kit";
import { useBoard, useSaved } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";

/** 하늘이 3초 만에 받은 기사. 2, 9, 16차시와 활동지가 함께 쓴다. 고치면 모두 바뀐다 */
export const TALK: string[] = [
  "책은 마음의 양식",
  "우리 학교 도서관에는 책이 5만 권 있습니다. 하루에 200명이 찾아옵니다. 3층에 있어 전망이 좋습니다.",
  "한 유명한 작가는 “책 속에 길이 있다”고 말했습니다.",
  "우리 모두 도서관에서 책을 읽읍시다.",
];
/** TALK 의 토막 이름. 차례가 같다 */
export const TALKH: string[] = ["제목", "도서관", "유명한 말", "맺음"];
/** 기사 끝에 붙어 온 자료 이름. 2번과 3번이 찾지 못한 것이다 */
export const REFS: string[] = [
  "학생이 일 년에 읽는 책, 인터넷 뉴스",
  "「도서관과 어린이의 꿈」, 『무지개가상연구』 3호",
  "한 유명한 작가의 말",
];
/** 선생님이 보는 것 세 가지 */
export const CRIT: string[] = ["내가 궁금한 것이 들어 있나", "우리 학교 이야기인가", "진짜 있는 자료인가"];

const OPT = ["그대로 낸다", "고쳐서 낸다", "안 낸다"];
const Z = [0, 0, 0];

function Count() {
  const [n, setN] = useBoard("n", 0);
  const [run, setRun] = useBoard("run", false);
  const t = useRef(0);
  useEffect(() => { if (!run) return; t.current = window.setInterval(() => setN((x) => { if (x >= 2) setRun(false); return Math.min(3, x + 1); }), 1000); return () => clearInterval(t.current); }, [run, setN, setRun]);
  return (
    <Row gap={50} style={{ flex: 1 }}>
      <Col gap={48} style={{ justifyContent: "center" }}>
        <T size={54}>5학년 하늘이는 우리 반 신문에 낼<br />기사를 맡았다. 글감은 학교 도서관이다.<br />선생님과 함께 AI에게 부탁했다.</T>
        <Bubble who="하늘" side="right" size={72}>도서관 기사 써 줘.</Bubble>
        <div><Btn big kind="fill" onClick={() => { setN(0); setRun(true); }} disabled={run}>{n === 3 ? "다시 세기" : "보내기"}</Btn></div>
      </Col>
      <div style={{ flex: "0 0 640px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8 }}>
        <p style={{ fontSize: 340, fontWeight: 700, lineHeight: 1, color: "var(--unit)", fontVariantNumeric: "tabular-nums" }}>{n}</p>
        <div aria-hidden style={{ display: "flex", gap: 24 }}>{[0, 1, 2].map((i) => <i key={i} style={{ width: 90, height: 90, borderRadius: "50%", border: "5px solid #1d2b24", background: i < n ? "#ffe27a" : "#fff" }} />)}</div>
        <p style={{ fontSize: 60, fontWeight: 700 }}>{n === 3 ? "기사가 왔다" : "초"}</p>
      </div>
    </Row>
  );
}
function TalkView() {
  const [big, setBig] = useBoard<string | null>("big", null);
  const [n, setN] = useBoard("n", 0); // 위에서부터 한 토막씩 나온다
  const all = TALK.length + REFS.length;
  useEffect(() => { if (n >= all) return; const t = setTimeout(() => setN(n + 1), 400); return () => clearTimeout(t); }, [n, all, setN]);
  const line = (k: string, h: string | null, t: string, at: number) => (
    <button key={k} type="button" onClick={() => setBig(big === k ? null : k)} style={{ display: "flex", gap: 24, width: "100%", textAlign: "left", visibility: n > at ? "visible" : "hidden", padding: "6px 18px", borderRadius: 6, fontSize: big === k ? 58 : 50, fontWeight: big === k ? 700 : 500, lineHeight: 1.35, background: big === k ? "#ffe27a" : "transparent" }}>{h && <b style={{ flex: "none", width: 230, whiteSpace: "nowrap", fontSize: 50 }}>{h}</b>}<span style={{ textWrap: "pretty" }}>{t}</span></button>
  );
  return <Paper style={{ flex: 1, padding: "18px 26px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>{TALK.map((t, i) => line("t" + i, TALKH[i], t, i))}</div>
    <div><h3 style={{ margin: "4px 18px 0", visibility: n > TALK.length ? "visible" : "hidden" }}>자료</h3>{REFS.map((t, i) => line("r" + i, null, `${i + 1}. ${t}`, TALK.length + i))}</div>
  </Paper>;
}
function V({ k }: { k: 1 | 2 | 3 }) {
  const [a] = useSaved<number[]>("L01:v1", Z); const [b] = useSaved<number[]>("L01:v2", Z);
  const past = [{ label: "처음", v: a }, { label: "둘째", v: b }].slice(0, k - 1);
  return <Vote id={`v${k}`} saveKey={`L01:v${k}`} options={OPT} past={past} size={58} />;
}
/** 저장된 수가 남아 있을 때(연습했거나 다시 할 때) 지운다. 잘못 지웠으면 바로 되살린다 */
function Clear({ k }: { k: 1 | 2 | 3 }) {
  const [v, setV] = useSaved<number[]>(`L01:v${k}`, Z);
  const [bak, setBak] = useBoard<number[] | null>("bak", null);
  const has = v.some((x) => x > 0);
  if (!has && !bak) return null;
  return <div style={{ marginLeft: "auto" }}><Btn onClick={() => { if (has) { setBak(v); setV(Z); } else if (bak) { setV(bak); setBak(null); } }}>{has ? "숫자 지우기" : "숫자 되살리기"}</Btn></div>;
}
function Third() {
  const [show, setShow] = useBoard("bars", false);
  const [a] = useSaved<number[]>("L01:v1", Z); const [b] = useSaved<number[]>("L01:v2", Z); const [c] = useSaved<number[]>("L01:v3", Z);
  const [heads, setHeads] = useSaved("L01:heads", "");
  return <>
    {show ? <Col gap={26}><Bars labels={OPT} h={470} sets={[{ name: "처음", v: a }, { name: "둘째", v: b }, { name: "마지막", v: c }]} /><Row align="center" gap={24}><T size={36}>오늘 우리 반에 온 사람</T><input value={heads} onChange={(e) => setHeads(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" aria-label="오늘 출석 인원" style={{ width: 130, height: 76, fontSize: 48, textAlign: "center", background: "#fff", border: "3px solid #1d2b24", borderRadius: 10 }} /><T size={36}>명. 마지막 시간에 이 막대를 다시 연다.</T></Row></Col> : <V k={3} />}
    <div><Btn on={show} onClick={() => setShow(!show)}>{show ? "투표로 돌아가기" : "세 번을 나란히 보기"}</Btn></div>
  </>;
}
function Clue1() {
  const [open] = useFlap("c1");
  const [n, setN] = useBoard("n", 0);
  useEffect(() => { if (!open || n >= 3) return; const t = setTimeout(() => setN(n + 1), 700); return () => clearTimeout(t); }, [open, n, setN]);
  return <Row gap={36} style={{ flex: 1 }}>
    <Flap id="c1" label={<>단서 ①<br /><span style={{ fontSize: 54 }}>안내 쪽지 뒷면</span></>} size={76} style={{ flex: 3, alignItems: "center" }} onOpen={() => setN(0)}>
      <div style={{ textAlign: "left" }}><p style={{ fontSize: 52, fontWeight: 700, marginBottom: 36 }}>선생님이 보는 것 세 가지</p>{CRIT.map((c, i) => <p key={c} style={{ fontSize: 62, lineHeight: 1.4, marginBottom: 34, display: "flex", gap: 24, visibility: n > i ? "visible" : "hidden" }}><b className="hv-num">{i + 1}</b>{c}</p>)}</div>
    </Flap>
    <Flap id="c2" locked label="단서 ②" size={56} style={{ flex: 1 }}>{null}</Flap>
    <Flap id="c3" locked label="단서 ③" size={56} style={{ flex: 1 }}>{null}</Flap>
  </Row>;
}
/** 도서관 토막은 세 문장이라 한 줄씩 나누어 누르게 한다 */
const ROWS = TALK.flatMap((t, i) => (i === 1 ? t.split(/(?<=\.) /) : [t]).map((x, j) => ({ k: `t${i}${j}`, h: j ? "" : TALKH[i], t: x })));
function Circle() {
  const [m, setM] = useBoard<Record<string, number>>("m", {});
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const tap = (k: string) => { if (m[k] !== undefined) { setM((p) => { const n = { ...p }; delete n[k]; return n; }); setSel(null); } else { setM((p) => ({ ...p, [k]: 0 })); setSel(k); } };
  const line = (k: string, h: string, t: string) => (
    <button key={k} type="button" aria-pressed={m[k] !== undefined} onClick={() => tap(k)} style={{ display: "flex", gap: 14, alignItems: "center", width: "100%", textAlign: "left", padding: "0 22px", height: 65, borderRadius: 34, fontSize: 48, fontWeight: 500, lineHeight: 1.1, whiteSpace: "nowrap", border: `6px solid ${m[k] !== undefined ? "#c93a22" : "transparent"}`, background: sel === k ? "#ffe27a" : "transparent" }}><b style={{ flex: "none", width: 220 }}>{h}</b><span style={{ flex: 1 }}>{t}</span>{!!m[k] && <b className="hv-num" style={{ fontSize: 36 }}>{m[k]}</b>}</button>
  );
  return <>
    <Row gap={18}>{CRIT.map((c, i) => <Btn key={c} disabled={!sel} onClick={() => { setM((p) => ({ ...p, [sel!]: i + 1 })); setSel(null); }} style={{ flex: "1 1 auto", fontSize: 44, padding: "16px 14px" }}>{i + 1}. {c}</Btn>)}</Row>
    <Paper style={{ flex: 1, padding: "8px 14px", display: "flex", flexDirection: "column", justifyContent: "space-around" }}>{ROWS.map((r) => line(r.k, r.h, r.t))}{REFS.map((t, i) => line("r" + i, `자료 ${i + 1}`, t))}</Paper>
  </>;
}
function Clues() {
  const [three] = useFlap("c3");
  return <Col gap={30}>
    <Flap id="c2" label="단서 ②  도서관에 가 봤다. 몇 층일까?" size={66} style={{ flex: 1 }}>도서관은 1층이다.<br />기사에는 3층이라고 쓰여 있다.</Flap>
    <Flap id="c3" label="단서 ③  자료 세 개를 찾아봤다. 몇 개 있었을까?" size={66} style={{ flex: 1 }}>한 개만 있었다.<br />두 개는 찾지 못했다.</Flap>
    <T size={48} style={{ minHeight: 70 }}>{three ? "어느 두 개인지는 9차시에 연다." : ""}</T>
  </Col>;
}
/** 기사 옆에 세 가지를 나란히 놓은 그림 */
function Beside() {
  const bar = (w: number, k: number) => <i key={k} style={{ display: "block", width: `${w}%`, height: 18, background: "#c4d2c9", marginBottom: 24 }} />;
  return <div aria-hidden style={{ flex: "0 0 740px", display: "flex", gap: 26, height: 540 }}>
    <div style={{ flex: 1, background: "#fff", border: "4px solid #1d2b24", padding: "26px 30px" }}><p style={{ fontSize: 48, fontWeight: 700, marginBottom: 30 }}>기사</p>{[100, 84, 96, 70, 100, 90, 62, 94].map(bar)}</div>
    <div style={{ flex: 1.1, background: "#ffe27a", border: "4px solid #1d2b24", padding: "26px 26px", display: "flex", flexDirection: "column" }}>{["궁금한 것", "우리 학교", "진짜 자료"].map((x) => <p key={x} style={{ flex: 1, display: "flex", alignItems: "center", gap: 20, fontSize: 50, fontWeight: 700 }}><i style={{ width: 56, height: 56, border: "5px solid #1d2b24", background: "#fff", flex: "none" }} />{x}</p>)}</div>
  </div>;
}

const lesson: Lesson = {
  n: 1,
  slides: [
    { id: "cover", name: "표지", min: 2, view: <Cover n={1} unit="멈추기" title="3초 만에 온 기사" ask="이대로 내도 될까?" img="sky-news" alt="선생님 컴퓨터 앞에서 두 손을 번쩍 든 하늘과 턱을 괸 선생님" />,
      say: ["하늘이가 왜 만세를 불렀는지 같이 볼까요?", "(활동지와 도구 한 장을 나눠 준다.) 활동지예요. 도구 한 장도 함께 드려요. 지금은 뒤집어 두세요.", "이 시간에는 컴퓨터를 켜지 않아요. 칠판을 보고, 일어서고, 이야기해요.", "일어서기로 대답하는 연습을 해 볼게요. 아침에 밥을 먹은 사람, 일어나세요! 앉으세요. 빵을 먹은 사람, 일어나세요!"],
      expect: [{ q: "“우리도 AI 써 봐요?”", a: "“AI는 선생님이 다뤄요. 우리는 AI가 준 것을 살펴볼 거예요.”" }], tip: ["일어서기 어려운 학생이 있으면 모두 손을 드는 것으로 바꾼다.", "아침을 안 먹은 학생도 있으니 “먹지 않은 사람”은 부르지 않는다."] },
    { id: "ask", name: "하늘이의 부탁", min: 2, view: <Page title="하늘이가 AI에게 부탁했다" sample><Count /></Page>,
      say: ["하늘이는 5학년이에요. 우리 반 신문에 낼 기사를 맡았어요. 선생님 컴퓨터로, 선생님과 함께 AI에게 이렇게 부탁했어요. 다 같이 읽어 볼까요?", "답이 올 때까지 손뼉으로 세어 봐요. ([보내기]를 누른다.) 하나, 둘, 셋!"],
      expect: [{ q: "“와, 진짜 빨라요!”", a: "“여러분이 직접 쓰면 얼마나 걸릴까요?”" }], tip: ["[보내기]를 누르면 1초에 하나씩 셋까지 오른다."] },
    { id: "talk", name: "3초 뒤에 온 것", min: 3, view: <Page title="하늘이가 받은 기사" sample><TalkView /></Page>,
      say: ["활동지에도 같은 글이 있어요. 줄마다 한 명씩 소리 내어 읽어 볼까요?", "(다 읽은 뒤) 이제 눈으로 한 번 더 읽어요. 생각은 아직 말하지 않아요."],
      expect: [{ q: "“잘 썼는데요?”", a: "“그렇게 보이죠? 그 느낌을 기억해 두세요.”" }, { q: "“3층이래요. 우리는 아닌데요?”", a: "“하늘이네 학교 이야기예요. 하늘이네 도서관은 몇 층일까요? 조금 뒤에 알 수 있어요.”" }],
      tip: ["줄을 누르면 크게 보인다. 다시 누르면 돌아간다.", "양식: 먹을 것. ‘책은 마음의 양식’은 책이 마음을 자라게 한다는 뜻이다. 전망: 멀리 보이는 경치.", "책 5만 권, 하루 200명, 3층은 하늘이가 말해 준 적이 없는 말이다. 2차시에 다루니 오늘은 설명하지 않는다."] },
    { id: "vote1", name: "첫 번째 일어서기", min: 3, view: <Page title="내가 하늘이라면?" fixed={<Clear k={1} />}><V k={1} /></Page>,
      say: ["여러분이 하늘이라면 이 기사를 어떻게 할까요? 1번 그대로 낸다, 2번 고쳐서 낸다, 3번 안 낸다.", "활동지 1번 ‘처음’ 칸에 번호를 먼저 써요. 친구 것은 보지 않아요.", "1번을 쓴 사람, 일어나세요! (수를 세어 적는다.) 앉으세요. 2번, 일어나세요! 3번, 일어나세요!"],
      expect: [{ q: "“선생님은 뭐가 좋아요?”", a: "“지금은 여러분 생각이 궁금해요. 정답은 없어요.”" }], tip: ["까닭은 아직 묻지 않는다. 친구 말을 들으면 첫 생각이 흔들린다.", "[+1], [+5]로 수를 적는다. 이 컴퓨터에 반별로 남는다. 연습한 수가 보이면 오른쪽 위 [숫자 지우기]를 누른다."] },
    { id: "clue1", name: "단서 하나", min: 3, view: <Page title="안내 쪽지를 뒤집었다"><Clue1 /></Page>,
      say: ["하늘이가 기사 안내 쪽지를 뒤집어 봤어요. 뒷면에 무엇이 있었을까요? 한 명이 나와서 열어 주세요.", "선생님이 기사를 볼 때 보는 것 세 가지예요. 다 같이 읽어 볼까요?", "활동지의 기사를 다시 봐요. 세 가지가 다 있나요? 말하지 말고 20초만 살펴봐요."],
      expect: [{ q: "“궁금한 게 없어요!”", a: "“좋은 눈이에요. 조금만 가지고 있다가 말해 줘요.”" }], tip: ["단서 ②와 ③은 잠겨 있다. 8장에서 연다."] },
    { id: "vote2", name: "두 번째 일어서기", min: 3, view: <Page title="뒷면을 봤다. 지금은?" fixed={<Clear k={2} />}><V k={2} /></Page>,
      say: ["활동지 ‘둘째’ 칸에 번호를 써요. 바꿔도 되고 그대로여도 돼요.", "1번, 일어나세요! 2번! 3번! (번호마다 수를 적는다.)", "번호를 바꾼 사람 한 명, 안 바꾼 사람 한 명. 무엇을 보고 골랐나요?"],
      expect: [{ q: "“궁금한 게 안 써 있어서요.”", a: "“어느 줄을 보고 알았어요? 다음 장에서 짚어 주세요.”" }], tip: ["옅은 막대가 첫 번째 일어서기다.", "2번과 3번 가운데 무엇이 맞는지 따지지 않는다."] },
    { id: "circle", name: "나와서 동그라미", min: 4, view: <Page title="이상한 줄에 동그라미" sample><Circle /></Page>,
      say: ["활동지 2번이에요. 세 가지에 안 맞는 것 같은 줄을 찾아 동그라미를 쳐요. 옆에 몇 번인지도 써요. 기사에 아예 없는 것은 제목 옆에 번호를 써요. 1분 줄게요.", "세 명이 나와 볼까요? 줄을 누르고, 위에서 번호를 눌러요. 왜 그렇게 생각했는지도 말해 줘요."],
      expect: [{ q: "“도서관 이야기가 있으니까 2번은 맞아요.”", a: "“그럴 수 있어요. 그런데 하늘이가 AI에게 도서관 이야기를 해 준 적이 있나요?”" }, { q: "아무도 나오지 않을 때", a: "“자리에서 줄 이름만 말해 줘요. 선생님이 누를게요.”" }],
      tip: ["까닭이 그 줄의 글에서 나왔으면 받아 준다. “그냥 이상해요”라고 하면 “어느 말이 이상해요?”라고 묻는다.", "1번: 하늘이가 궁금한 것을 묻는 문장이 하나도 없다. 제목이나 맺음에 동그라미를 치면 된다.", "2번: 책 5만 권, 하루 200명, 3층. 우리 학교 이야기 같지만 하늘이가 알려 준 것이 아니다.", "3번: 자료 2와 3, 유명한 말. 누가 언제 한 말인지 없다. 자료 1을 골라도 까닭이 있으면 받아 준다. 어느 자료가 없는지는 이 장에서 말하지 않는다. “진짜 있는지 아직 몰라요”까지만 말한다."] },
    { id: "clue23", name: "단서 둘, 단서 셋", min: 4, view: <Page title="하늘이가 더 알아냈다"><Clues /></Page>,
      say: ["하늘이가 도서관에 직접 가 봤어요. 몇 층이었을까요? 손가락으로 들어 봐요. (단서 ②를 연다.) 기사에는 몇 층이라고 쓰여 있었죠?", "이번에는 선생님과 함께 자료 세 개를 찾아봤어요. 몇 개가 있었을까요? 손가락으로 들어 봐요. (단서 ③을 연다.)", "두 개는 아무리 찾아도 없었어요. 어느 것일지 마음속으로만 짐작해 봐요."],
      expect: [{ q: "“AI가 거짓말했네!”", a: "“일부러 그랬을까요? 왜 그런지는 다음 시간에 놀이로 알아봐요.”" }], tip: ["못 찾은 것은 2번과 3번이다. 9차시에 여니 오늘은 알려 주지 않는다."] },
    { id: "vote3", name: "세 번째 일어서기", min: 3, view: <Page title="다 봤다. 마지막으로" fixed={<Clear k={3} />}><Third /></Page>,
      say: ["활동지 ‘마지막’ 칸에 번호를 써요. 1번, 일어나세요! 2번! 3번! (번호마다 수를 적는다.)", "처음과 번호가 달라진 사람, 일어나 볼까요? 왜 바뀌었는지 한 명만 말해 줘요. 안 바뀐 사람도 한 명 말해 줘요."],
      expect: [{ q: "“저는 계속 3번이에요.”", a: "“그럴 수 있어요. 지금은 까닭이 하나 더 생겼나요?”" }], tip: ["바꾼 학생이 잘하고 안 바꾼 학생이 못한 것이 아니라고 말해 준다.", "[세 번을 나란히 보기]를 눌러 막대가 어떻게 움직였는지 본다. 아홉 칸의 수와 온 사람 수를 종이에도 적어 둔다. 16차시에 쓴다."] },
    { id: "name", name: "방금 한 일의 이름", min: 3, steps: 3, view: <Page title="옆에 놓고 대어 보기" center><Row gap={50} align="center"><Col gap={60}><Steps size={58} items={["받으면 잠깐 멈춘다", "보는 것을 옆에 놓고 대어 본다"]} /><Step n={3}><T size={68} b>첫 번째 답은 시작이다.</T></Step></Col><Beside /></Row></Page>,
      say: ["새 신발을 살 때 상자만 보고 사나요? 발을 넣어 보죠. 우리는 오늘 기사를 무엇에 대어 봤나요?", "맞아요. 선생님이 보는 것 세 가지예요. 이렇게 하는 것을 ‘옆에 놓고 대어 보기’라고 불러요.", "마지막 줄은 다 같이 크게 읽어요."],
      expect: [{ q: "“세 가지를 안 알려 주면요?”", a: "“그때는 내가 정해요. 4차시에 해 볼 거예요.”" }], tip: ["[다음]을 누를 때마다 한 줄씩 나온다."] },
    { id: "promise", name: "네 가지 약속", min: 2, view: <Page title="우리가 지킬 네 가지"><Sort id="p" size={46} binH={330} bins={[{ id: "1", label: "1. 선생님과 함께 쓴다" }, { id: "2", label: "2. 이름, 주소, 사진은 넣지 않는다" }, { id: "3", label: "3. 도움받은 곳을 말한다" }, { id: "4", label: "4. 내가 설명할 수 있는 것만 낸다" }]} cards={[
      { id: "a", text: "친구 사진을 AI에 넣었다", bin: "2", why: "사진을 보면 누구인지 알 수 있다." },
      { id: "b", text: "뜻을 모르는 글을 냈다", bin: "4", why: "누가 물으면 대답할 수 없다." },
      { id: "c", text: "선생님 몰래 AI를 켰다", bin: "1", why: "AI는 선생님과 함께 쓴다." },
      { id: "d", text: "도움받고 말하지 않았다", bin: "3", why: "도움받아도 괜찮은 일이 있다. 말하면 된다." }]} /></Page>,
      say: ["약속 네 줄을 다 같이 읽어요.", "이제 카드 두 장만 옮겨 봐요. ‘친구 사진을 AI에 넣었다’는 몇 번 약속을 어긴 걸까요? 손가락으로 들어 봐요. 한 명이 나와서 카드를 누르고, 칸을 눌러요.", "‘도움받고 말하지 않았다’는 몇 번일까요? 이번에도 손가락으로 들고, 한 명이 나와서 옮겨요."],
      expect: [{ q: "“AI 쓰면 혼나요?”", a: "“아니요. 약속을 지키며 쓰면 돼요. 12차시에 더 이야기해요.”" }], tip: ["카드는 두 장만 옮긴다. 남은 두 장은 시간이 남을 때 한다.", "답: 친구 사진 2번, 뜻을 모르는 글 4번, 선생님 몰래 1번, 말하지 않음 3번.", "[해설 보기]를 켠 뒤 카드를 누르면 해설이 나온다."] },
    { id: "write", name: "활동지 쓰기", min: 5, view: <Page title="혼자 쓰기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 40, padding: "36px 48px" }}>{([["1번", "번호 세 개가 다 있나"], ["3번", "왜 그렇게 골랐나"], ["4번", "약속을 읽고 표시하고 이름 쓰기"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 60, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 130, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex" size={48}>나는 2번이다. 도서관은 1층인데 3층이라고 쓰여 있기 때문이다.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={240} cues={[{ left: 60, text: "4번 약속을 읽는다" }]} /></div></Row></Page>,
      say: ["이제 혼자 써요. 4분 줄게요. 1번에 번호가 세 개 다 있는지 먼저 봐요.", "3번에는 마지막에 왜 그 번호를 골랐는지 한 문장을 써요. 기사에서 본 것을 하나 넣어요.", "4번은 약속을 읽고 네모에 표시해요. 지킬 수 있으면 이름을 써요."],
      expect: [{ q: "“뭐라고 써요?”", a: "“아까 어느 줄에 동그라미를 쳤어요? 그 줄을 쓰면 돼요.”" }], tip: ["3번에 기사에서 본 것(3층, 못 찾은 자료, 궁금한 것이 없음)이 하나 들어 있으면 잘 쓴 것이다.", "예시는 먼저 써 보게 한 뒤, 막힌 학생이 많을 때 연다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>“다 됐다!” 하는 마음이 들 때,<br />나는 먼저 (<Blank w={460} />).</>} extra={<Memo id="x" h={150} size={48} label="들은 답" />} next="못 찾은 자료는 왜 나왔을까? 우리 반이 AI가 되어 본다." />,
      say: ["빈칸을 채워 볼까요? 두 명만 읽어 줘요.", "활동지는 선생님이 모아 둘게요. 마지막 시간에 오늘 고른 번호를 다시 볼 거예요.", "([다음]을 눌러 다음 시간 이야기를 보여 준다.)"],
      expect: [{ q: "“멈춘다”, “다시 읽는다”, “세 가지를 본다”", a: "모두 좋은 답이다." }], tip: ["한 번 더 넘기면 다음 시간 이야기가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["도구 한 장(차시 목록 화면의 ‘도구 한 장’에서 인쇄한다). 수업을 시작할 때 활동지와 함께 나눠 주고 뒤집어 두게 한다. 10장에서 편다. 학생 수보다 다섯 장쯤 더 뽑아 여분은 교실에 둔다. 이 종이만은 걷지 않는다.", "활동지 1쪽, 연필. 온 사람 수를 미리 세어 둔다.", "도구 한 장을 뺀 모든 차시의 활동지는 수업이 끝나면 걷어 16차시까지 모아 둔다. 특히 이 활동지는 16차시에 다시 쓴다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 11장의 카드 옮기기를 빼고 약속 네 줄만 함께 읽는다(1분). 세 번의 일어서기는 빼지 않는다.", "남으면 도서관에 대해 진짜 궁금한 것을 짝과 하나씩 말한다. 하늘이가 정한 질문은 뒤에 나오므로 답으로 알려 주지 않는다."] },
    { title: "일어서기 어려운 학생이 있으면", items: ["모두 손을 드는 것으로 바꾼다. 한 명만 다르게 하지 않는다."] },
    { title: "자주 나오는 오해", items: ["“3번이 정답이다.” 고칠 곳을 말할 수 있으면 2번도 좋다.", "“AI는 나쁘다.” 하늘이는 선생님과 함께 AI를 썼다. 받은 것을 그대로 낼지가 오늘의 물음이다.", "“못 찾은 자료는 AI가 지어냈다.” 오늘 아는 것은 못 찾았다는 것까지다."] },
    { title: "활동지 예시 답", items: ["3번: “나는 2번이다. 자료 두 개를 못 찾았기 때문이다.” “나는 3번이다. 내가 궁금한 것이 없기 때문이다.”", "더 쓰게 할 답: “이상해서.” 어느 줄이 이상한지 묻는다."] },
    { title: "수업용으로 정한 값", items: ["기사와 자료 세 개는 수업용으로 만든 예시다.", "유명한 작가가 했다는 말 “책 속에 길이 있다”는 이 차시에서 정했다. 누가 한 말인지 찾지 못한 말로 다룬다.", "세 가지가 기사 안내 쪽지 뒷면에 있었다는 것도 이 차시에서 정한 이야기다."] },
  ],
};
export default lesson;
