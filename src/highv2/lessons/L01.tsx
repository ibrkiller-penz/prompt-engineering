import { useEffect, useRef } from "react";
import { Bars, Btn, Col, Cover, Exit, Flap, Hint, Memo, Page, Paper, Pic, Row, Sort, Step, Steps, T, Timer, Vote, Bubble, useFlap, Blank } from "../kit";
import { useBoard, useSaved } from "../store";
import type { Lesson } from "../types";

const OPT = ["낸다", "고쳐서 낸다", "안 낸다"];
const Z = [0, 0, 0];
/** 16차시 2장과 같은 자료다. 고치면 두 곳을 함께 고친다 */
export const J1 = [
  ["1 서론", "급식 잔반은 중요한 환경 문제이다. 이 보고서는 급식 잔반을 여러 면에서 살펴본다."],
  ["2 배경", "급식 제도의 역사, 잔반이 환경에 미치는 영향, 나라별 사례"],
  ["3 방법", "전국 고등학생 1,000명 설문과 영양사 면담, 3개월"],
  ["4 기대 효과", "잔반을 30% 줄이고 학생의 환경 의식을 높인다."],
  ["5 결론", "맛있는 메뉴로 바꾸면 잔반은 줄어든다."],
];
export const J1REF = ["경기도 급식 잔반 처리 비용, 인터넷 기사", "2024년 급식 잔반의 양, 인터넷 기사", "해마다 달라지는 급식 잔반, 인터넷 기사", "「급식 만족도와 잔반의 관계」, 『가온가상학술지』 12호", "급식 전문가의 말, “메뉴가 전부”"];
const CRIT = ["스스로 세운 탐구 질문", "배운 내용과 연결", "확인할 수 있는 자료"];

function Count() {
  const [n, setN] = useBoard("n", 0);
  const [run, setRun] = useBoard("run", false);
  const t = useRef(0);
  useEffect(() => { if (!run) return; t.current = window.setInterval(() => setN((x) => { if (x >= 7) setRun(false); return Math.min(8, x + 1); }), 1000); return () => clearInterval(t.current); }, [run, setN, setRun]);
  const start = () => { setN(0); setRun(true); };
  return (
    <Row gap={50} style={{ flex: 1 }}>
      <Col gap={40} style={{ justifyContent: "center" }}>
        <T size={54}>고등학교 2학년 지민.<br />사회문제 탐구 보고서를 써야 한다.</T>
        <Bubble who="지민" side="right" size={58}>탐구 보고서 개요 짜 줘.<br />주제는 급식 잔반.</Bubble>
        <div><Btn big kind="fill" onClick={start} disabled={run}>{n === 8 ? "다시 세기" : "보내기"}</Btn></div>
      </Col>
      <div style={{ flex: "0 0 640px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#fff", border: "2px solid #bccdc3", borderRadius: 8 }}>
        <p style={{ fontSize: 400, fontWeight: 700, lineHeight: 1, color: "var(--unit)", fontVariantNumeric: "tabular-nums" }}>{n}</p>
        <p style={{ fontSize: 56, fontWeight: 700 }}>{n === 8 ? "개요가 왔다" : "초"}</p>
      </div>
    </Row>
  );
}
function Outline() {
  const [big, setBig] = useBoard<string | null>("big", null);
  const [n, setN] = useBoard("n", 0); // 위에서부터 한 줄씩, 모두 3초에 걸쳐 나온다
  const all = J1.length + J1REF.length;
  useEffect(() => { if (n >= all) return; const t = setTimeout(() => setN(n + 1), 3000 / all); return () => clearTimeout(t); }, [n, all, setN]);
  const line = (k: string, h: string | null, t: string, at: number) => (
    <button key={k} type="button" onClick={() => setBig(big === k ? null : k)} style={{ display: "flex", gap: 24, width: "100%", textAlign: "left", visibility: n > at ? "visible" : "hidden", padding: "6px 18px", borderRadius: 6, fontSize: h ? (big === k ? 54 : big ? 38 : 46) : big === k ? 46 : big ? 32 : 38, fontWeight: 500, lineHeight: 1.35, background: big === k ? "#ffe27a" : "transparent" }}>{h && <b style={{ flex: "none", width: 250 }}>{h}</b>}<span>{t}</span></button>
  );
  return <Paper style={{ flex: 1, padding: "14px 26px" }}>{J1.map(([h, t], i) => line(h, h, t, i))}<h3 style={{ margin: "6px 18px 0", visibility: n > J1.length ? "visible" : "hidden" }}>참고 자료</h3><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "start" }}>{J1REF.map((t, i) => line("r" + i, null, `${i + 1}. ${t}`, J1.length + i))}</div></Paper>;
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
    {show ? <Col gap={26}><Bars labels={OPT} h={470} sets={[{ name: "처음", v: a }, { name: "기준을 본 뒤", v: b }, { name: "마지막", v: c }]} /><Row align="center" gap={24}><T size={32}>종이에도 옮겨 적는다. 오늘 출석</T><input value={heads} onChange={(e) => setHeads(e.target.value.replace(/\D/g, "").slice(0, 2))} inputMode="numeric" aria-label="오늘 출석 인원" style={{ width: 130, height: 76, fontSize: 44, textAlign: "center", background: "#fff", border: "3px solid #1d2b24", borderRadius: 10 }} /><T size={32}>명. 16차시에 이 막대를 다시 연다.</T></Row></Col> : <V k={3} />}
    <div><Btn on={show} onClick={() => setShow(!show)}>{show ? "투표로 돌아가기" : "세 번을 나란히 보기"}</Btn></div>
  </>;
}
function Clue1() {
  const [open] = useFlap("c1");
  const [n, setN] = useBoard("n", 0);
  useEffect(() => { if (!open || n >= 3) return; const t = setTimeout(() => setN(n + 1), 700); return () => clearTimeout(t); }, [open, n, setN]);
  return <Row gap={36} style={{ flex: 1 }}>
    <Flap id="c1" label={<>단서 ①</>} size={64} style={{ flex: 2.4, alignItems: "center" }} onOpen={() => setN(0)}>
      <div style={{ textAlign: "left" }}><p style={{ fontSize: 44, fontWeight: 700, marginBottom: 30 }}>평가 기준</p>{CRIT.map((c, i) => <p key={c} style={{ fontSize: 60, lineHeight: 1.75, visibility: n > i ? "visible" : "hidden" }}>{i + 1}. {c}</p>)}</div>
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
    <button key={k} type="button" aria-pressed={m[k] !== undefined} onClick={() => tap(k)} style={{ display: "flex", gap: 18, alignItems: "center", width: "100%", textAlign: "left", padding: "3px 16px", borderRadius: 40, fontSize: 32, fontWeight: 500, lineHeight: 1.32, border: `5px solid ${m[k] !== undefined ? "#c93a22" : "transparent"}`, background: sel === k ? "#ffe27a" : "transparent" }}>{h && <b style={{ flex: "none", width: 196, whiteSpace: "nowrap" }}>{h}</b>}<span style={{ flex: 1 }}>{t}</span>{!!m[k] && <b className="hv-num" style={{ fontSize: 34 }}>{m[k]}</b>}</button>
  );
  return <Row gap={36} style={{ flex: 1 }}>
    <Col flex="0 0 440px" gap={22}>
      <T size={34}>줄을 누르고, 걸리는 기준을 누른다.</T>
      {CRIT.map((c, i) => <Btn key={c} disabled={!sel} onClick={() => { if (!sel) return; setM((p) => ({ ...p, [sel!]: i + 1 })); setSel(null); }} style={{ textAlign: "left", fontSize: 36, padding: "20px", flex: 1, opacity: 1, color: "#1d2b24", borderColor: sel ? "#1d2b24" : "#bccdc3" }}>{i + 1}. {c}</Btn>)}
    </Col>
    <Paper style={{ flex: 1, padding: "12px 14px" }}>{J1.map(([h, t]) => line(h, h, t))}<h3 style={{ margin: "6px 18px 0" }}>참고 자료</h3>{J1REF.map((t, i) => line("r" + i, null, `${i + 1}. ${t}`))}</Paper>
  </Row>;
}
function Clues() {
  const [three] = useFlap("c3");
  return <Col gap={30}>
    <Flap id="c2" label="단서 ②" size={68} style={{ flex: 1 }}>탐구 질문이 없다.</Flap>
    <Flap id="c3" label="단서 ③  참고 자료 5개를 찾아봤다. 몇 개나 찾았을까?" size={60} style={{ flex: 1.3 }}>참고 자료 5개를 찾아봤다.<br />2개는 찾을 수 없었다.</Flap>
    <T size={44} style={{ minHeight: 64 }}>{three ? "어느 두 개인지는 9차시에 연다." : ""}</T>
  </Col>;
}

const lesson: Lesson = {
  n: 1,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <Cover n={1} unit="멈추기" title="8초 만에 온 보고서" ask="이대로 내도 될까?" img="jimin-first-smile" alt="노트북 화면을 보며 활짝 웃는 지민. 책상 끝에 펼치지 않은 살구색 종이가 있다." />,
      say: ["오늘은 보고서 개요를 8초 만에 받은 친구 이야기입니다. 여러분이 그 친구라면 냈을지 안 냈을지, 세 번 물어보겠습니다.", "활동지를 나눠 드립니다. 도구 한 장도 함께 드립니다. 지금은 뒤집어 두세요."], expect: [{ q: "“8초요? 저도 그래요.”", a: "“좋습니다. 그 경험이 오늘 필요합니다.”" }] },
    { id: "rule", name: "이 수업은 이렇게 한다", min: 2, steps: 3, view: <Page title="열여섯 번, 이렇게 합니다" center><Steps size={80} items={["일주일에 한 번 만난다", "먼저 손으로 고르고, 그다음에 말한다", "활동지는 교실에 모아 둔다"]} /></Page>,
      say: ["AI를 잘 다루는 비법을 외우는 수업은 아닙니다. 매시간 한 장면을 보고 같이 정합니다. 손가락 1, 2, 3으로 답하는 일이 많으니 지금 한번 들어 볼까요? 하나, 둘, 셋. ([다음]을 세 번 누르며 하나씩 읽는다.)"], expect: [{ q: "“AI 직접 써요?”", a: "“기기가 없어도 되게 만들었습니다. 쓸 수 있는 날에는 따로 말하겠습니다.”" }] },
    { id: "ask", name: "지민의 한 줄 부탁", min: 3, view: <Page title="지민이 AI에게 부탁했다" sample><Count /></Page>,
      say: ["3월 8일, 지민이 과제를 받은 날입니다. 지민은 학교가 써도 된다고 한 AI에게 이렇게 썼습니다. (말풍선을 읽는다.)", "답이 올 때까지 같이 세어 봅시다. ([보내기]를 누른다.) 하나, 둘, 셋."], expect: [{ q: "“진짜 빠르다.”", a: "“여러분이 개요를 직접 짜면 얼마나 걸리나요? 그 시간을 기억해 두세요.”" }], tip: ["[보내기]를 누르면 1부터 8까지 1초에 하나씩 오른다."] },
    { id: "outline", name: "8초 뒤에 온 것", min: 3, view: <Page title="급식 잔반의 실태와 해결 방안" sample><Outline /></Page>,
      say: ["활동지에도 같은 개요가 있습니다. 1분 동안 눈으로 읽어 보세요. 아직 아무 말도 하지 않습니다."], expect: [{ q: "“잘 썼는데요?”", a: "“그 느낌을 그대로 가지고 다음 장으로 갑시다.”" }], tip: ["줄이 위에서부터 3초 동안 하나씩 나온다. 줄을 누르면 크게 보인다. 다시 누르면 제자리로 간다.", "부탁에 없던 숫자(1,000명, 3개월, 30%)가 들어 있다. 학생이 먼저 말하면 “잘 봤다. 다음 시간에 그걸 다룬다”고만 답한다."] },
    { id: "vote1", name: "첫 번째 투표", min: 3, view: <Page title="여러분이 지민이라면?" fixed={<Clear k={1} />}><Bubble who="지민" size={44}>구조가 완벽하네. 이대로 쓰면 되겠다.</Bubble><V k={1} /></Page>,
      say: ["지민은 이 개요가 마음에 들었습니다. 여러분이 지민이라면 어떻게 할까요? 1번 낸다, 2번 고쳐서 낸다, 3번 안 낸다.", "고른 숫자를 활동지 1번 표의 ‘처음’ 칸에 먼저 적으세요. 옆 사람은 보지 않습니다. 다 적었으면 셋에 손가락을 듭니다. 하나, 둘, 셋.", "(번호마다 손든 수를 세어 화면에 적는다.)"], expect: [{ q: "“평가 기준이 뭔데요?”", a: "“좋은 질문입니다. 지민도 아직 안 봤습니다. 지금은 보이는 것만으로 고르세요.”" }], tip: ["까닭은 아직 묻지 않는다. 첫 판단이 친구 말에 흔들리지 않게 한다.", "세 번의 수는 이 컴퓨터에 반별로 남는다. 수업 전에 연습한 수가 보이면 그 장 오른쪽 위의 [숫자 지우기]를 누른다. 바로 되살릴 수 있다."] },
    { id: "clue1", name: "단서 하나", min: 3, view: <Page title="다음 날, 지민이 이것을 펼쳤다"><Clue1 /></Page>,
      say: ["다음 날 지민이 펼친 것이 있습니다. 단서를 열 사람 한 명 나와 주세요. 읽어 주고 들어가면 됩니다.", "평가 기준입니다. 선생님이 과제를 내면서 같이 준, 무엇을 보고 점수를 매길지 적은 종이죠. 지민은 이것을 개요를 받은 다음 날에야 펼쳤습니다.", "활동지 2번 빈칸에 세 가지를 짧게 옮겨 쓰세요. 1분입니다. 다 썼으면 활동지의 개요를 이 세 줄과 나란히 놓고 보세요."], expect: [{ q: "“질문이 없는데?”", a: "“말하지 말고 가지고 있으세요. 바로 다시 묻겠습니다.”" }], tip: ["단서 ②와 ③은 잠겨 있다. 9장에서 연다."] },
    { id: "vote2", name: "두 번째 투표", min: 3, view: <Page title="기준을 봤다. 지금은?" fixed={<Clear k={2} />}><V k={2} /></Page>,
      say: ["고른 숫자를 활동지 1번 표의 ‘기준을 본 뒤’ 칸에 먼저 적으세요. 다 적었으면 셋에 다시 듭니다. 하나, 둘, 셋.", "바뀐 사람만 손을 그대로 들고 있어 보세요. 무엇 때문에 바뀌었나요?"], expect: [{ q: "“질문이 안 보여서요.”", a: "“어느 줄을 보고 알았나요? 다음 장에서 나와서 짚어 주세요.”" }, { q: "“그래도 고치면 되죠.”", a: "“무엇을 고칠지 말할 수 있으면 2번입니다.”" }], tip: ["바뀐 학생 한 명, 바뀌지 않은 학생 한 명에게 묻는다."] },
    { id: "circle", name: "나와서 동그라미", min: 5, view: <Page title="걸리는 줄에 동그라미" sample><Circle /></Page>,
      say: ["활동지 2번입니다. 개요에서 평가 기준에 걸리는 줄을 찾아 동그라미를 치고, 옆에 기준 번호를 쓰세요. 개요에 아예 없는 것은 제목 옆에, 맞는 번호가 없으면 ‘그 밖’이라고 씁니다. 1분 드립니다.", "세 명이 나와서 한 줄씩 누르고, 몇 번 기준에 걸리는지 말해 주세요. 다르게 생각하는 사람은 까닭을 말하고 지워도 됩니다."], expect: [{ q: "아무도 못 나올 때", a: "“자리에서 줄 번호만 말하세요. 제가 누르겠습니다.”" }, { q: "“설문이 있으니 2번은 됐어요.”", a: "“선생님이 읽으면 배운 내용이 보일까요? 보인다, 안 보인다로 손들어 봅시다.”" }],
      tip: ["학생이 누른 줄이 아래 네 가지 가운데 하나이고 까닭이 그 줄의 글에서 나왔으면 맞다고 한다. 다른 줄을 눌렀으면 “어느 낱말 때문에 그렇게 봤나요?”라고 되묻고, 까닭이 서면 받아 준다.", "기준 1: 서론. ‘여러 면에서 살펴본다’만 있고 물음표로 끝나는 문장이 없다.", "기준 2: 방법. 설문은 있지만 배운 내용과 어떻게 이어지는지 적지 않았다. 답이 갈리는 줄이다.", "기준 3: 참고 자료 4, 5. 4번은 아직 찾아보지 않았다. 5번은 누가 언제 한 말인지 없다.", "그 밖: 결론. 조사하기 전에 결론이 나와 있다. 기준에는 없지만 좋은 발견이다.", "제목 옆에 번호를 쓴 학생이 나오면 화면에서는 ‘1 서론’ 줄을 누르고 기준을 누른다."] },
    { id: "clue23", name: "단서 둘, 단서 셋", min: 5, view: <Page title="지민이 찾아낸 것"><Clues /></Page>,
      say: ["지민도 우리처럼 개요를 기준에 대어 봤습니다. (단서 ②를 연다.) 첫째, 탐구 질문이 없었습니다.", "그다음 지민은 개요 끝의 참고 자료 다섯 개를 하나씩 찾아봤습니다. 다섯 개 가운데 몇 개를 찾았을까요? 찾았을 것 같은 수만큼 손가락을 들어 보세요.", "(단서 ③을 연다.) 두 개는 제목으로 찾아도 나오지 않았습니다. 어느 두 개일지는 짐작만 해 두세요."], expect: [{ q: "“AI가 거짓말했네.”", a: "“일부러 속였다고 할 근거는 없습니다. 왜 이런 일이 생기는지는 다음 시간에 합니다.”" }, { q: "“세 개는 믿어도 되네요.”", a: "“나오긴 했지만 내용이 맞는지는 아직 안 봤습니다. 이 다섯 개를 9차시에 하나씩 엽니다.”" }], tip: ["못 찾은 것은 4번과 5번이다. 여기서 알려 주면 9차시 활동이 되지 않는다."] },
    { id: "vote3", name: "세 번째 투표", min: 4, view: <Page title="다 봤다. 마지막으로" fixed={<Clear k={3} />}><Third /></Page>,
      say: ["활동지 ‘마지막’에 숫자를 적고 셋에 듭니다. (수를 넣고 [세 번을 나란히 보기]를 누른다.) 막대가 어디서 가장 많이 움직였나요? 1번에서 3번으로 온 사람, 끝까지 2번인 사람 한 명씩 까닭을 들려주세요."], expect: [{ q: "“처음부터 안 낸다였어요.”", a: "“처음에는 무엇을 보고 그랬나요? 지금 까닭은 그때와 같나요?”" }], tip: ["2번과 3번은 둘 다 말이 된다. 까닭이 구체적인지를 본다. 개요의 어느 줄인지, 몇 번 기준인지, 못 찾은 자료 두 개인지가 들어 있으면 구체적인 까닭이다.", "아홉 칸의 수와 출석 인원을 종이에도 옮겨 적는다. 16차시에 쓴다."] },
    { id: "name", name: "방금 한 일의 이름", min: 3, steps: 4, view: <Page title="기준에 대어 보기" center><Row gap={60} align="center"><Col gap={60}><Steps size={54} items={["첫 결과를 받는다", "기준을 옆에 펼친다", "한 줄씩 대어 본다"]} /><Step n={4}><T size={62} b>첫 결과는 시작이다.</T></Step></Col><Pic src="/img/prompt/brick-level.webp" alt="벽돌 한 층에 수평자를 대는 모습" w={860} /></Row></Page>,
      say: ["벽돌을 빨리 쌓는 것과 똑바로 쌓는 것은 다릅니다. 한 층 쌓을 때마다 수평자를 대죠. 오늘 그 수평자는 무엇이었나요? 맞습니다, 평가 기준입니다. ([다음]을 누르며 하나씩 보인다. 마지막에 ‘첫 결과는 시작이다’를 같이 읽는다.)"], expect: [{ q: "“기준이 없는 일은요?”", a: "“그럴 때는 내가 정해야 합니다. 4차시와 6차시에 해 봅니다.”" }] },
    { id: "promise", name: "네 가지 약속", min: 4, view: <Page title="이 수업에서 지킬 네 가지"><Sort id="p" size={34} binH={320} bins={[{ id: "1", label: "1. 허용된 범위에서 쓴다" }, { id: "2", label: "2. 개인정보를 넣지 않는다" }, { id: "3", label: "3. 쓴 곳을 밝힌다" }, { id: "4", label: "4. 낸 것은 내가 설명한다" }]} cards={[
      { id: "a", text: "반 친구들의 전화번호를 AI에 넣고 표로 정리했다", bin: "2", why: "친구의 정보를 친구에게 묻지 않고 넣었다." },
      { id: "b", text: "개요를 AI로 짰는데 아무 데도 적지 않았다", bin: "3", why: "써도 되는 일이었다. 밝히면 됐다." },
      { id: "c", text: "결론은 직접 쓰라고 했는데 AI에게 맡겼다", bin: ["1", "3", "4"], why: "1번에 걸린다. 3번이나 4번이라고 해도 까닭이 맞으면 인정한다. 답이 갈리는 카드다." },
      { id: "d", text: "“이 문단은 무슨 뜻이니?”라는 질문에 답하지 못했다", bin: "4", why: "내 이름으로 낸 글은 내가 설명해야 한다." }]} /></Page>,
      say: ["네 상황이 어느 약속에 걸리는지 손가락으로 들어 주세요. 한 명씩 나와 붙입니다. 세 번째는 답이 하나가 아닐 수 있습니다."], expect: [{ q: "“AI 쓰면 혼나는 거 아니에요?”", a: "“과제마다 다릅니다. 선생님이 정한 범위를 먼저 확인하세요. 12차시에 자세히 다룹니다.”" }], tip: ["카드를 누르고 칸을 누른다. 끌어도 된다. [해설 보기]를 켠 뒤 카드를 누르면 해설이 나온다."] },
    { id: "write", name: "활동지 쓰기", min: 7, view: <Page title="혼자 쓰기"><Row gap={50} style={{ flex: 1 }}><Paper style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36, padding: "36px 48px" }}>{([["1번", "고른 숫자 세 개가 다 있나"], ["3번", "바뀐 까닭, 또는 안 바뀐 까닭 한 줄"], ["4번", "약속 네 줄을 읽고 이름"]] as const).map(([k, t]) => <div key={k} style={{ display: "flex", gap: 30, alignItems: "baseline", fontSize: 54, lineHeight: 1.35 }}><b style={{ flex: "none", minWidth: 112, color: "var(--unit)" }}>{k}</b><span>{t}</span></div>)}<Hint id="ex">1번에서 3번. 기준을 보니 탐구 질문이 없었다.</Hint></Paper><div style={{ flex: "none", alignSelf: "center" }}><Timer id="w" sec={360} cues={[{ left: 60, text: "이제 4번 약속에 이름을 쓴다" }]} /></div></Row></Page>,
      say: ["활동지에 혼자 씁니다. 6분 드립니다. 먼저 1번 표에 숫자 세 개가 다 있는지 보세요.", "3번에는 판단이 바뀐 까닭이나 바뀌지 않은 까닭을 한 줄 씁니다. 개요에서 본 것을 하나 넣어 주세요. ‘이상해서’만으로는 나중에 내가 읽어도 모릅니다.", "4번 약속은 읽고 지킬 수 있을 때 이름을 씁니다."], expect: [{ q: "“안 바뀌었는데요.”", a: "“그럼 단서를 보고도 그대로인 까닭을 쓰면 됩니다.”" }] },
    { id: "exit", name: "나가기 전 한 줄", min: 4, steps: 1, view: <Exit q={<>AI의 첫 결과를 받으면,<br />나는 먼저 (<Blank w={420} />)을 옆에 펼친다.</>} extra={<Memo id="x" h={150} label="들은 답" />} next="못 찾은 자료가 왜 나왔을까? 우리 반이 직접 AI가 되어 본다." />,
      say: ["빈칸을 채우고 두 명만 읽어 주세요. 활동지는 걷습니다. 다음 시간에 잠깐 돌려주고 다시 걷습니다. 열여섯 번째 시간에 오늘 고른 숫자를 다시 봅니다."], expect: [{ q: "“평가 기준”, “과제 안내문”, “선생님 말씀”", a: "모두 맞다." }] },
  ],
  memo: [
    { title: "준비물", items: ["도구 한 장(차시 목록 화면의 ‘도구 한 장’에서 인쇄한다). 수업을 시작할 때 활동지와 함께 나눠 주고 뒤집어 두게 한다. 학생 수보다 다섯 장쯤 더 뽑아 여분은 교실에 둔다. 이 종이만은 걷지 않는다.", "활동지 1쪽, 펜. 교사는 출석 인원을 미리 세어 둔다.", "도구 한 장을 뺀 모든 차시의 활동지는 수업이 끝나면 걷어 16차시까지 모아 둔다. 특히 이 활동지는 2차시 시작 때 나눠 주고, 16차시에 다시 쓴다."] },
    { title: "시간이 모자라거나 남으면", items: ["모자라면 12장의 카드 분류를 빼고 약속 네 줄만 읽는다(2분). 7장의 까닭 듣기를 뺀다(1분). 세 번의 투표는 빼지 않는다.", "남으면 개요에 넣을 탐구 질문을 짝과 하나 만든다. 지민이 정한 질문은 5차시에 나오므로 답으로 알려 주지 않는다."] },
    { title: "앉아서 하는 방법", items: ["덮개 열기와 동그라미는 학생이 번호를 말하고 교사가 누른다."] },
    { title: "자주 나오는 오해", items: ["“3번이 정답이다.” 고칠 곳을 말할 수 있으면 2번도 좋다.", "“AI를 쓰지 말라는 수업이다.” 지민은 개요에 AI를 써도 된다. 그다음 할 일이 남아 있을 뿐이다.", "“못 찾은 자료는 AI가 지어냈다.” 오늘 아는 것은 못 찾았다는 사실까지다."] },
    { title: "활동지 예시 답", items: ["“1번에서 2번으로. 결론은 있는데 질문이 없어서 질문부터 써야 한다.”", "“계속 2번. 처음에는 느낌이었는데 지금은 자료 두 개를 못 찾은 것을 보고 골랐다.”", "더 쓰게 할 답: “그냥 별로라서.” 개요의 몇 번째 줄에서 그렇게 느꼈는지 되묻는다.", "2번 빈칸의 답은 ① 스스로 세운 탐구 질문 ② 배운 내용과 연결 ③ 확인할 수 있는 자료이다."] },
    { title: "학생 기기가 있을 때", items: ["이번 시간에는 쓰지 않는다. 같은 부탁을 해도 답이 매번 다르므로 투표는 준비한 개요로 한다."] },
  ],
};
export default lesson;
