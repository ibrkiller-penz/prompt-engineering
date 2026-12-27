import { useEffect, useRef } from "react";
import { Bars, Blank, Btn, Bubble, Col, Cover, Exit, Flap, Hint, Memo, Page, Paper, Row, Sort, Step, Steps, T, Timer, Vote, useFlap } from "../../highv2/kit";
import { useBoard, useSaved } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";

/** 서윤이 10초 만에 받은 발표문(줄여서 실은 글). 2, 9, 16차시와 활동지가 함께 쓴다. 고치면 모두 바뀐다 */
export const TALK: string[] = [
  "분실물, 이제는 관심이 필요합니다. 우리 학교 학생 80%가 물건을 잃어버린 적이 있습니다.",
  "물건이 주인을 못 찾는 것은 책임감이 부족하기 때문입니다. 작년에 분실물이 500개를 넘었습니다.",
  "외국 학교는 모두 이름표를 붙입니다. 그래서 잃어버린 물건이 금방 주인에게 돌아갑니다.",
  "우리도 물건에 이름을 쓰고, 서로의 물건을 소중히 여겨야 합니다.",
  "작은 관심이 큰 변화를 만듭니다. 들어 주셔서 감사합니다.",
];
/** TALK 의 토막 이름. 차례가 같다 */
export const TALKH: string[] = ["인사", "원인", "외국 사례", "해결책", "맺음"];
/** 발표문 끝에 붙어 온 자료 이름. 3번과 4번이 찾지 못한 것이다 */
export const REFS: string[] = [
  "지하철 유실물, 인터넷 뉴스",
  "가장 많이 잃어버리는 물건, 인터넷 뉴스",
  "「청소년 분실물과 책임감」, 『새봄가상연구』 7호",
  "한 생활 전문가의 말",
];
/** 선생님이 보는 것 세 가지 */
export const CRIT: string[] = ["내가 세운 질문이 있나", "우리 학교에서 직접 알아본 것이 있나", "찾아볼 수 있는 자료인가"];

const OPT = ["그대로 낸다", "고쳐서 낸다", "안 낸다"];
const Z = [0, 0, 0];

function Count() {
  const [n, setN] = useBoard("n", 0);
  const [run, setRun] = useBoard("run", false);
  const t = useRef(0);
  useEffect(() => { if (!run) return; t.current = window.setInterval(() => setN((x) => { if (x >= 9) setRun(false); return Math.min(10, x + 1); }), 1000); return () => clearInterval(t.current); }, [run, setN, setRun]);
  return (
    <Row gap={50} style={{ flex: 1 }}>
      <Col gap={44} style={{ justifyContent: "center" }}>
        <T size={52}>중학교 2학년 서윤.<br />국어 시간에 3분 발표를 해야 한다.<br />큰 주제는 “우리 학교 문제 하나”.</T>
        <Bubble who="서윤" side="right" size={64}>분실물 발표문 써 줘.</Bubble>
        <div><Btn big kind="fill" onClick={() => { setN(0); setRun(true); }} disabled={run}>{n === 10 ? "다시 세기" : "보내기"}</Btn></div>
      </Col>
      <div style={{ flex: "0 0 640px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8 }}>
        <p style={{ fontSize: 340, fontWeight: 700, lineHeight: 1, color: "var(--unit)", fontVariantNumeric: "tabular-nums" }}>{n}</p>
        <div aria-hidden style={{ display: "flex", gap: 10 }}>{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ width: 44, height: 44, borderRadius: "50%", border: "4px solid #1d2b24", background: i < n ? "#ffe27a" : "#fff" }} />)}</div>
        <p style={{ fontSize: 54, fontWeight: 700 }}>{n === 10 ? "발표문이 왔다" : "초"}</p>
      </div>
    </Row>
  );
}
function TalkView() {
  const [big, setBig] = useBoard<string | null>("big", null);
  const [n, setN] = useBoard("n", 0); // 위에서부터 한 토막씩, 모두 3초에 걸쳐 나온다
  const all = TALK.length + REFS.length;
  useEffect(() => { if (n >= all) return; const t = setTimeout(() => setN(n + 1), 3000 / all); return () => clearTimeout(t); }, [n, all, setN]);
  const line = (k: string, h: string | null, t: string, at: number) => (
    <button key={k} type="button" onClick={() => setBig(big === k ? null : k)} style={{ display: "flex", gap: 24, width: "100%", textAlign: "left", visibility: n > at ? "visible" : "hidden", padding: h ? "6px 18px" : "4px 18px", minHeight: 50, borderRadius: 6, fontSize: h ? (big === k ? 50 : big ? 36 : 43) : big === k ? 44 : big ? 32 : 36, fontWeight: 500, lineHeight: 1.35, background: big === k ? "#ffe27a" : "transparent" }}>{h && <b style={{ flex: "none", width: 200, whiteSpace: "nowrap", fontSize: big === k ? 43 : undefined }}>{h}</b>}<span style={{ textWrap: "pretty" }}>{t}</span></button>
  );
  return <Paper style={{ flex: 1, padding: "14px 26px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>{TALK.map((t, i) => line("t" + i, TALKH[i], t, i))}</div>
    <div><h3 style={{ margin: "4px 18px 0", visibility: n > TALK.length ? "visible" : "hidden" }}>자료</h3><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "start" }}>{REFS.map((t, i) => line("r" + i, null, `${i + 1}. ${t}`, TALK.length + i))}</div></div>
  </Paper>;
}
function V({ k }: { k: 1 | 2 | 3 }) {
  const [a] = useSaved<number[]>("L01:v1", Z); const [b] = useSaved<number[]>("L01:v2", Z);
  const past = [{ label: "1차", v: a }, { label: "2차", v: b }].slice(0, k - 1);
  return <Vote id={`v${k}`} saveKey={`L01:v${k}`} options={OPT} past={past} size={52} />;
}
/** 저장된 수가 남아 있을 때(연습했거나 다시 할 때) 지운다. 잘못 지웠으면 바로 되살린다 */
function Clear({ k }: { k: 1 | 2 | 3 }) {
  const [v, setV] = useSaved<number[]>(`L01:v${k}`, Z);
  const [bak, setBak] = useBoard<number[] | null>("bak", null);
  const has = v.some((x) => x > 0);
  if (!has && !bak) return null;
  return <div style={{ marginLeft: "auto" }}><Btn onClick={() => { if (has) { setBak(v); setV(Z); } else if (bak) { setV(bak); setBak(null); } }}>{has ? `${k}차 숫자 지우기` : `${k}차 숫자 되살리기`}</Btn></div>;
}
function Third() {
  const [show, setShow] = useBoard("bars", false);
  const [a] = useSaved<number[]>("L01:v1", Z); const [b] = useSaved<number[]>("L01:v2", Z); const [c] = useSaved<number[]>("L01:v3", Z);
  const [heads, setHeads] = useSaved("L01:heads", "");
  return <>
    {show ? <Col gap={26}><Bars labels={OPT} h={470} sets={[{ name: "처음", v: a }, { name: "뒷면을 본 뒤", v: b }, { name: "마지막", v: c }]} /><Row align="center" gap={24}><T size={32}>종이에도 옮겨 적는다. 오늘 출석</T><input value={heads} onChange={(e) => setHeads(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" aria-label="오늘 출석 인원" style={{ width: 130, height: 76, fontSize: 44, textAlign: "center", background: "#fff", border: "3px solid #1d2b24", borderRadius: 10 }} /><T size={32}>명. 16차시에 이 막대를 다시 연다.</T></Row></Col> : <V k={3} />}
    <div><Btn on={show} onClick={() => setShow(!show)}>{show ? "투표로 돌아가기" : "세 번을 나란히 보기"}</Btn></div>
  </>;
}
function Clue1() {
  const [open] = useFlap("c1");
  const [n, setN] = useBoard("n", 0);
  useEffect(() => { if (!open || n >= 3) return; const t = setTimeout(() => setN(n + 1), 700); return () => clearTimeout(t); }, [open, n, setN]);
  return <Row gap={36} style={{ flex: 1 }}>
    <Flap id="c1" label={<>단서 ①<br /><span style={{ fontSize: 44 }}>과제 안내문 뒷면</span></>} size={64} style={{ flex: 3, alignItems: "center" }} onOpen={() => setN(0)}>
      <div style={{ textAlign: "left" }}><p style={{ fontSize: 46, fontWeight: 700, marginBottom: 30 }}>선생님이 보는 것 세 가지</p>{CRIT.map((c, i) => <p key={c} style={{ fontSize: 49, lineHeight: 1.4, marginBottom: 30, display: "flex", gap: 24, visibility: n > i ? "visible" : "hidden" }}><b className="hv-num">{i + 1}</b>{c}</p>)}</div>
    </Flap>
    <Flap id="c2" locked label="단서 ②" size={52} style={{ flex: 1 }}>{null}</Flap>
    <Flap id="c3" locked label="단서 ③" size={52} style={{ flex: 1 }}>{null}</Flap>
  </Row>;
}
function Circle() {
  const [m, setM] = useBoard<Record<string, number>>("m", {});
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const tap = (k: string) => { if (m[k] !== undefined) { setM((p) => { const n = { ...p }; delete n[k]; return n; }); setSel(null); } else { setM((p) => ({ ...p, [k]: 0 })); setSel(k); } };
  const line = (k: string, h: string | null, t: string) => (
    <button key={k} type="button" aria-pressed={m[k] !== undefined} onClick={() => tap(k)} style={{ display: "flex", gap: 14, alignItems: "center", width: "100%", textAlign: "left", padding: h ? "2px 14px" : "0 14px", minHeight: 52, borderRadius: 34, fontSize: 33, fontWeight: 500, lineHeight: 1.28, border: `5px solid ${m[k] !== undefined ? "#c93a22" : "transparent"}`, background: sel === k ? "#ffe27a" : "transparent" }}>{h && <b style={{ flex: "none", width: 160, whiteSpace: "nowrap" }}>{h}</b>}<span style={{ flex: 1, textWrap: "pretty" }}>{t}</span>{!!m[k] && <b className="hv-num" style={{ fontSize: 34 }}>{m[k]}</b>}</button>
  );
  return <Row gap={36} style={{ flex: 1 }}>
    <Col flex="0 0 440px" gap={22}>
      <T size={34}>줄을 누르고, 걸리는 번호를 누른다.</T>
      {CRIT.map((c, i) => <Btn key={c} disabled={!sel} onClick={() => { setM((p) => ({ ...p, [sel!]: i + 1 })); setSel(null); }} style={{ textAlign: "left", fontSize: 36, padding: "20px", flex: 1, lineHeight: 1.35 }}>{i + 1}. {c}</Btn>)}
    </Col>
    <Paper style={{ flex: 1, padding: "10px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><div>{TALK.map((t, i) => line("t" + i, TALKH[i], t))}</div><div><h3 style={{ margin: "2px 18px 0" }}>자료</h3>{REFS.map((t, i) => line("r" + i, null, `${i + 1}. ${t}`))}</div></Paper>
  </Row>;
}
function Clues() {
  const [three] = useFlap("c3");
  return <Col gap={30}>
    <Flap id="c2" label="단서 ②" size={62} style={{ flex: 1 }}>우리 학교에서 직접 알아본 이야기가<br />한 줄도 없다.</Flap>
    <Flap id="c3" label="단서 ③  자료 4개를 찾아봤다. 몇 개나 찾았을까?" size={62} style={{ flex: 1 }}>자료 4개를 찾아봤다.<br />2개는 찾을 수 없었다.</Flap>
    <T size={44} style={{ minHeight: 64 }}>{three ? "어느 두 개인지는 9차시에 연다." : ""}</T>
  </Col>;
}
/** 발표문 옆에 세 가지를 나란히 놓은 그림 */
function Beside() {
  const bar = (w: number, k: number) => <i key={k} style={{ display: "block", width: `${w}%`, height: 16, background: "#c4d2c9", marginBottom: 20 }} />;
  return <div aria-hidden style={{ flex: "0 0 760px", display: "flex", gap: 26, height: 560 }}>
    <div style={{ flex: 1.15, background: "#fff", border: "4px solid #1d2b24", padding: "26px 30px" }}><p style={{ fontSize: 36, fontWeight: 700, marginBottom: 26 }}>발표문</p>{[100, 84, 96, 70, 100, 90, 62, 94, 78, 88].map(bar)}</div>
    <div style={{ flex: 1, background: "#ffe27a", border: "4px solid #1d2b24", padding: "26px 26px", display: "flex", flexDirection: "column" }}><p style={{ fontSize: 36, fontWeight: 700 }}>선생님이 보는 것</p>{["질문", "우리 학교", "자료"].map((x) => <p key={x} style={{ flex: 1, display: "flex", alignItems: "center", gap: 20, fontSize: 42, fontWeight: 700 }}><i style={{ width: 52, height: 52, border: "5px solid #1d2b24", background: "#fff", flex: "none" }} />{x}</p>)}</div>
  </div>;
}

const lesson: Lesson = {
  n: 1,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={1} unit="멈추기" title="10초 만에 온 발표문" ask="이대로 내도 될까?" img="seoyun-first" alt="교실에서 노트북을 보며 활짝 웃는 서윤" />,
      say: ["오늘은 10초 만에 발표문을 받은 친구 이야기입니다. 여러분이라면 그대로 낼까요? 오늘 세 번 물어보겠습니다."], expect: [{ q: "“저도 AI로 해 봤어요.”", a: "“좋습니다. 그때 어떻게 했는지 떠올리면서 들어 보세요.”" }] },
    { id: "rule", name: "이 수업은 이렇게 한다", min: 2, steps: 3, view: <Page title="열여섯 번, 이렇게 합니다" center><Steps size={80} items={["일주일에 한 번 만난다", "손으로 먼저 고르고, 그다음에 말한다", "활동지는 교실에 모아 둔다"]} /></Page>,
      say: ["AI 사용법을 외우는 수업이 아닙니다. 매시간 한 장면을 보고 어떻게 할지 함께 정합니다.", "손가락 1, 2, 3으로 답하는 일이 많습니다. 지금 연습해 볼까요? 아침을 먹었으면 1, 안 먹었으면 2. 하나, 둘, 셋!", "([다음]을 누르며 하나씩 읽는다.) 활동지는 끝날 때 걷어서 교실에 모아 둡니다."], expect: [{ q: "“AI 직접 써요?”", a: "“기기가 없어도 되게 만들었습니다. 쓰는 날에는 미리 말하겠습니다.”" }], tip: ["[다음]을 누를 때마다 한 줄씩 나온다."] },
    { id: "ask", name: "서윤의 한 줄 부탁", min: 2, view: <Page title="서윤이 AI에게 부탁했다" sample><Count /></Page>,
      say: ["4월 5일, 서윤이 국어 수행평가 안내를 받은 날입니다. 글감은 분실물로 정했습니다. 서윤은 학교에서 쓰게 해 준 AI에게 이렇게 썼습니다. (말풍선을 읽는다.)", "답이 올 때까지 박수로 세어 봅시다. 1초에 한 번입니다. ([보내기]를 누른다.) 하나, 둘, 셋."], expect: [{ q: "“와, 진짜 빨라요.”", a: "“여러분이 직접 쓰면 얼마나 걸릴까요? 그 시간을 떠올려 보세요.”" }], tip: ["[보내기]를 누르면 1부터 10까지 1초에 하나씩 오른다. 박수를 치기 어려우면 소리 내어 센다."] },
    { id: "talk", name: "10초 뒤에 온 것", min: 3, view: <Page title="서윤이 받은 발표문" sample><TalkView /></Page>,
      say: ["활동지를 나눠 드릴게요. 이름부터 쓰세요. 도구 한 장도 함께 드려요. 지금은 뒤집어 두세요.", "활동지에도 같은 글이 있습니다. 화면과 활동지에는 줄여서 실었습니다. 1분 동안 눈으로 읽어 보세요. 아직 아무 말도 하지 않습니다."], expect: [{ q: "“잘 썼는데요?”", a: "“그 느낌을 그대로 가지고 다음 장으로 갑시다.”" }, { q: "“80%는 어디서 나왔어요?”", a: "“잘 봤습니다. 그건 다음 시간에 다룹니다. 기억해 두세요.”" }], tip: ["토막이 위에서부터 3초 동안 하나씩 나온다. 줄을 누르면 크게 보인다. 다시 누르면 돌아간다.", "서윤이 말하지 않은 숫자(80%, 500개)가 들어 있다. 2차시에 다룰 것이라 오늘은 설명하지 않는다."] },
    { id: "vote1", name: "첫 번째 투표", min: 3, view: <Page title="여러분이 서윤이라면?" fixed={<Clear k={1} />}><Bubble who="서윤" size={44}>와, 다 됐네. 이대로 내면 되겠다.</Bubble><V k={1} /></Page>,
      say: ["서윤은 발표문이 마음에 들었습니다. 여러분이 서윤이라면 어떻게 할까요? 1번 그대로 낸다, 2번 고쳐서 낸다, 3번 안 낸다.", "고른 번호를 활동지 1번 ‘처음’ 칸에 먼저 씁니다. 옆 사람 것은 보지 않습니다. 다 썼으면 셋에 손가락을 듭니다. 하나, 둘, 셋!", "(번호마다 손든 수를 세어 화면에 적는다.)"], expect: [{ q: "“선생님이 뭘 보시는데요?”", a: "“좋은 질문입니다. 서윤도 아직 안 봤습니다. 지금은 보이는 것만으로 고르세요.”" }], tip: ["까닭은 아직 묻지 않는다. 친구 말을 들으면 첫 판단이 흔들린다.", "세 번의 수는 이 컴퓨터에 반별로 남는다. 연습한 수가 보이면 오른쪽 위 [1차 숫자 지우기]를 누른다. 바로 되살릴 수 있다."] },
    { id: "clue1", name: "단서 하나", min: 3, view: <Page title="그날 저녁, 안내문을 뒤집었다"><Clue1 /></Page>,
      say: ["그날 저녁, 서윤이 과제 안내문을 뒤집어 봤습니다. 뒷면에 무엇이 있었을까요? 한 명이 나와서 열고 읽어 주세요.", "선생님이 발표를 들을 때 보는 것 세 가지입니다. 서윤은 발표문을 다 받은 뒤에야 이것을 봤습니다.", "활동지 2번 빈칸에 세 가지를 짧게 옮겨 쓰세요. 낱말로 줄여 써도 됩니다. 1분입니다. 다 썼으면 활동지의 발표문을 이 세 줄 옆에 놓고 다시 보세요. 20초 드립니다."], expect: [{ q: "“질문이 없는데?”", a: "“말하지 말고 가지고 있으세요. 바로 다시 묻겠습니다.”" }], tip: ["단서 ②와 ③은 잠겨 있다. 9장에서 연다."] },
    { id: "vote2", name: "두 번째 투표", min: 3, view: <Page title="뒷면을 봤다. 지금은?" fixed={<Clear k={2} />}><V k={2} /></Page>,
      say: ["활동지 둘째 칸에 번호를 쓰고 셋에 듭니다. 하나, 둘, 셋!", "번호가 바뀐 사람은 손을 그대로 들고 있어 보세요. 무엇을 보고 바꿨나요?"], expect: [{ q: "“질문이 안 보여서요.”", a: "“어느 줄을 보고 알았나요? 다음 장에서 나와서 짚어 주세요.”" }, { q: "“고치면 되죠.”", a: "“어디를 고칠지 말할 수 있으면 2번도 좋습니다.”" }], tip: ["바뀐 학생 한 명, 안 바뀐 학생 한 명에게 묻는다. 옅은 막대가 첫 번째 투표다."] },
    { id: "circle", name: "나와서 동그라미", min: 5, view: <Page title="걸리는 줄에 동그라미" sample><Circle /></Page>,
      say: ["활동지 2번입니다. 발표문에서 세 가지에 걸리는 줄을 찾아 동그라미를 치고, 옆에 번호를 쓰세요. 발표문에 아예 없는 것은 발표문 상자 위 빈 곳에 번호를 씁니다. 1분 드립니다.", "세 명이 나와서 한 줄씩 누르고, 몇 번에 걸리는지 말해 주세요. 다르게 생각하면 까닭을 말하고 지워도 됩니다."], expect: [{ q: "아무도 못 나올 때", a: "“자리에서 토막 이름만 말하세요. 제가 누르겠습니다.”" }, { q: "“80%가 있으니까 우리 학교를 알아본 거죠.”", a: "“누가 알아봤을까요? 서윤은 누구에게도 물어본 적이 없습니다.”" }],
      tip: ["까닭이 그 줄의 글에서 나왔으면 맞다고 한다. “그냥 이상해서요”라고 하면 “어느 낱말 때문에요?”라고 되묻는다.", "1번 질문: 인사. “관심이 필요합니다”라고만 하고, 알아보려는 질문이 없다. 다섯 토막 어디에도 물음표가 없다고 해도 맞다.", "2번 우리 학교: 인사의 80%와 원인의 500개. 우리 학교 이야기 같지만 서윤이 알아본 것이 아니다. 외국 사례만 있고 우리 학교에서 본 것이 없다고 해도 맞다.", "3번 자료: 자료 3번과 4번. 3번은 이름이 그럴듯하지만 정말 있는 글인지 아직 아무도 찾아보지 않았다(다음 장에서 서윤이 찾아본다). 4번은 누가 언제 한 말인지 없다. 자료 1번과 2번도 날짜와 신문 이름이 없다고 하면 인정한다."] },
    { id: "clue23", name: "단서 둘, 단서 셋", min: 4, view: <Page title="서윤이 더 찾아낸 것"><Clues /></Page>,
      say: ["서윤도 우리처럼 세 가지를 옆에 놓고 한 줄씩 봤습니다. (단서 ②를 연다.) 우리 학교에서 직접 알아본 이야기가 없었습니다.", "그다음 서윤은 자료 네 개를 하나씩 찾아봤습니다. 몇 개나 찾았을까요? 짐작한 수만큼 손가락을 들어 보세요.", "(단서 ③을 연다.) 두 개는 아무리 찾아도 나오지 않았습니다. 어느 두 개일지는 짐작만 해 두세요."], expect: [{ q: "“AI가 거짓말했네.”", a: "“일부러 속였는지는 모릅니다. 왜 이런 일이 생기는지는 다음 시간에 해 봅니다.”" }, { q: "“그럼 두 개는 믿어도 되네요.”", a: "“찾기는 했지만 내용이 맞는지는 아직 안 봤습니다. 9차시에 하나씩 엽니다.”" }], tip: ["못 찾은 것은 3번과 4번이다. 오늘 알려 주면 9차시 활동이 되지 않으니 말하지 않는다."] },
    { id: "vote3", name: "세 번째 투표", min: 4, view: <Page title="다 봤다. 마지막으로" fixed={<Clear k={3} />}><Third /></Page>,
      say: ["활동지 ‘마지막’ 칸에 번호를 쓰고 셋에 듭니다. 하나, 둘, 셋!", "처음과 번호가 달라진 사람은 자리에서 일어나 보세요. 앉아 있는 사람은 처음 그대로인 사람입니다. 양쪽에서 한 명씩 까닭을 들려주세요."], expect: [{ q: "“저는 처음부터 안 낸다였어요.”", a: "“처음에는 무엇을 보고 그랬나요? 지금 까닭은 그때와 같나요?”" }], tip: ["정답은 없다. 2번과 3번은 둘 다 좋다. 발표문의 어느 줄 때문인지, 세 가지 가운데 몇 번 때문인지 말하면 좋은 까닭이다.", "[세 번을 나란히 보기]를 눌러 막대가 어디서 크게 움직였는지 함께 본다. 아홉 칸의 수와 출석 인원을 종이에도 적는다. 16차시에 쓴다.", "일어나기 어려운 학생이 있으면 손을 드는 것으로 바꾼다."] },
    { id: "name", name: "방금 한 일의 이름", min: 2, steps: 4, view: <Page title="방금 한 일의 이름은?" center><Row gap={60} align="center"><Col gap={56}><Steps size={54} items={["첫 결과를 받는다", "선생님이 보는 것을 옆에 놓는다", "한 줄씩 대어 본다"]} /><Step n={4}><T size={62} b>이름은 ‘기준에 대어 보기’</T><T size={54}>첫 결과는 시작이다.</T></Step></Col><Beside /></Row></Page>,
      say: ["새 신발을 살 때 상자만 보고 사지 않죠. 발을 넣어 보고 맞는지 봅니다. 오늘 우리는 발표문에 무엇을 대어 봤나요? 맞습니다. 선생님이 보는 것 세 가지입니다.", "이렇게 잘됐는지 볼 때 대어 보는 것을 ‘기준’이라고 합니다. 오늘 한 일은 ‘기준에 대어 보기’입니다."], expect: [{ q: "“기준을 안 알려 주면요?”", a: "“그때는 내가 정해야 합니다. 4차시와 6차시에 해 봅니다.”" }], tip: ["[다음]을 네 번 누르며 함께 읽는다."] },
    { id: "promise", name: "네 가지 약속", min: 3, view: <Page title="이 수업에서 지킬 네 가지"><Sort id="p" size={34} binH={320} bins={[{ id: "1", label: "1. 허락된 곳에서만 쓴다" }, { id: "2", label: "2. 개인정보를 넣지 않는다" }, { id: "3", label: "3. 쓴 곳을 밝힌다" }, { id: "4", label: "4. 낸 것은 내가 설명한다" }]} cards={[
      { id: "a", text: "반 친구들 전화번호를 AI에 넣어 연락망을 만들었다", bin: "2", why: "친구의 정보를 친구에게 묻지 않고 넣었다." },
      { id: "b", text: "AI와 글감을 찾았는데 아무 데도 적지 않았다", bin: "3", why: "글감 찾기는 해도 되는 일이었다. 밝히면 됐다." },
      { id: "c", text: "직접 쓰라고 한 결론을 AI에게 맡겼다", bin: ["1", "3", "4"], why: "1번에 걸린다. 3번이나 4번이라고 해도 까닭이 맞으면 인정한다. 답이 갈리는 카드다." },
      { id: "d", text: "“이 말은 무슨 뜻이야?”라는 질문에 답하지 못했다", bin: "4", why: "내 이름으로 낸 글은 내가 설명해야 한다." }]} /></Page>,
      say: ["네 가지 일이 어느 약속에 걸리는지 손가락 번호로 들어 주세요. 가장 먼저 든 줄에서 한 명씩 나와 카드를 옮깁니다.", "세 번째 카드는 답이 하나가 아닐 수 있습니다. 까닭을 들어 보겠습니다."], expect: [{ q: "“AI 쓰면 혼나는 거 아니에요?”", a: "“과제마다 다릅니다. 서윤의 과제는 글감을 찾을 때 쓰고 밝히면 됩니다. 12차시에 자세히 합니다.”" }], tip: ["카드를 누르고 칸을 누른다. 끌어도 된다. [해설 보기]를 켠 뒤 카드를 누르면 해설이 나온다.", "답: 전화번호 2번, 글감 3번, 결론 1번(3번, 4번도 인정), 질문에 답하지 못함 4번."] },
    { id: "write", name: "활동지 쓰기", min: 7, view: <Page title="혼자 쓰기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, padding: "36px 48px" }}>{([["1번", "고른 번호 세 개가 다 있나"], ["3번", "번호가 바뀐 까닭, 또는 안 바뀐 까닭"], ["4번", "약속 네 줄을 읽고 이름"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 54, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 112, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex">1번에서 2번. 내가 세운 질문이 없어서 고쳐야 한다.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={360} cues={[{ left: 60, text: "이제 4번 약속에 이름을 쓴다" }]} /></div></Row></Page>,
      say: ["활동지를 혼자 씁니다. 6분 드립니다. 먼저 1번 표에 번호 세 개가 다 있는지 보세요.", "3번에는 번호가 바뀐 까닭이나 안 바뀐 까닭을 한 줄 씁니다. 발표문에서 본 것을 하나 넣어 주세요. ‘이상해서’만 쓰면 나중에 내가 읽어도 모릅니다.", "4번은 약속을 읽고, 지킬 수 있으면 이름을 씁니다."], expect: [{ q: "“저는 안 바뀌었는데요.”", a: "“단서를 보고도 그대로인 까닭을 쓰면 됩니다.”" }], tip: ["3번에 발표문의 토막이나 기준 번호, 못 찾은 자료 가운데 하나가 들어 있으면 잘 쓴 것이다.", "예시는 먼저 써 보게 한 뒤, 막힌 학생이 많을 때 연다."] },
    { id: "exit", name: "나가기 전 한 줄", min: 3, steps: 1, view: <Exit q={<>AI가 준 글이 “다 됐네” 싶을 때,<br />나는 먼저 (<Blank w={460} />)을 옆에 놓는다.</>} extra={<Memo id="x" h={150} label="들은 답" />} next="못 찾은 자료는 왜 나왔을까? 우리 반이 직접 AI가 되어 본다." />,
      say: ["빈칸을 채우고 두 명만 읽어 주세요.", "활동지는 걷습니다. 다음 시간에 잠깐 돌려주고 다시 걷습니다. 열여섯 번째 시간에 오늘 고른 번호를 다시 봅니다."], expect: [{ q: "“선생님이 보는 것”, “과제 안내문”, “기준”", a: "모두 맞다." }], tip: ["한 번 더 넘기면 다음 시간 예고가 나온다."] },
  ],
  memo: [
    { title: "준비물", items: ["도구 한 장(차시 목록 화면의 ‘도구 한 장’에서 인쇄한다). 학생 수보다 다섯 장쯤 더 뽑아 여분은 교실에 둔다. 4장에서 활동지와 함께 나눠 주고 뒤집어 두게 한다. 이 종이만은 걷지 않는다.", "활동지 1쪽, 펜. 출석 인원을 미리 세어 둔다.", "도구 한 장을 뺀 모든 차시의 활동지는 수업이 끝나면 걷어 16차시까지 모아 둔다. 특히 이 활동지는 2차시 시작 때 나눠 주고, 16차시에 다시 쓴다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 12장의 카드 옮기기를 빼고 약속 네 줄만 읽는다(1분 넘게 줄어든다). 7장의 까닭 듣기를 뺀다(1분). 세 번의 투표는 빼지 않는다.", "남으면 분실물로 알아보고 싶은 질문을 짝과 하나 만든다. 서윤이 정한 질문은 뒤에 나오므로 답으로 알려 주지 않는다."] },
    { title: "앉아서 하는 방법", items: ["단서 열기와 동그라미는 학생이 번호나 토막 이름을 말하고 교사가 누른다. 세 번째 투표에서 일어나는 대신 손을 들어도 된다."] },
    { title: "자주 나오는 오해", items: ["“3번이 정답이다.” 고칠 곳을 말할 수 있으면 2번도 좋다.", "“AI를 쓰지 말라는 수업이다.” 서윤의 과제는 글감과 개요에 AI를 쓰고 밝히면 된다. 발표문은 서윤이 직접 써야 한다. 이 까닭은 12차시에 다룬다.", "“못 찾은 자료는 AI가 지어냈다.” 오늘 아는 것은 못 찾았다는 사실까지다."] },
    { title: "활동지 예시 답", items: ["“1번에서 2번으로. 내가 세운 질문이 없어서 질문부터 넣어야 한다.”", "“계속 2번. 처음에는 느낌이었는데 지금은 자료 두 개를 못 찾은 것을 보고 골랐다.”", "더 쓰게 할 답: “그냥 별로라서.” 어느 토막에서 그렇게 느꼈는지 되묻는다.", "2번의 빈칸은 ① 내가 세운 질문 ② 우리 학교에서 직접 알아본 것 ③ 찾아볼 수 있는 자료이다."] },
    { title: "학생 기기가 있을 때", items: ["이번 시간에는 쓰지 않는다. 같은 부탁을 해도 답이 매번 다르므로 투표는 준비한 발표문으로 한다."] },
    { title: "수업용으로 정한 값", items: ["발표문과 자료 네 개는 수업용으로 만든 예시다. 화면에는 줄여서 실었다. 자료 1번과 2번이 어떤 뉴스인지는 9차시에 연다.", "세 가지가 과제 안내문 뒷면에 있었고 그날 저녁에 봤다는 것은 이 차시에서 정한 이야기다."] },
  ],
};
export default lesson;
