import { TOPICS, useTopics, type Topic } from "../../highv2/groups";
import { Blank, Btn, Bubble, Col, Cover, Flap, Hi, Page, Pic, Row, Sort, Step, T, Timer, Vote } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import type { Lesson } from "../../highv2/types";
import { WriteThen } from "../../highv2/widgets/write-then";
import { FOUR_LINES, PROJECTS, SIX_LINES } from "../widgets/projects";
import { Mark, Side, TC, TopicStrip, TopicTabs, seq, useGroups, usePeek, useTimer } from "../widgets/projects-ui";
import { Collect, Echo, RoleCards, Search, Unfold } from "../widgets/roleplay";

/** 4장. 주제 카드를 열어 보고 네 줄을 쓴다. 도현의 보기는 30초만 보인다 */
function FourLines() {
  const [n] = useGroups(); const [tp] = useTopics(); const [t, setT] = useBoard<Topic | null>("t", null);
  const k = usePeek("dohyun", 30); const p = t && PROJECTS[t];
  const gs = t ? seq(n).filter((g) => tp[g] === t) : [];
  const box = (h: string, v: string, bg: string, flex: number) => <div style={{ flex, background: bg, borderRadius: 8, padding: "12px 22px" }}><b style={{ fontSize: 30 }}>{h}</b><p style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.35, textWrap: "balance" }}>{v}</p></div>;
  return <>
    <TopicTabs value={t} onPick={setT} />
    {p && t && <div style={{ background: "#fff", border: `5px solid ${TC[t]}`, borderRadius: 10, padding: 12, display: "flex", gap: 12 }}>
      {box(gs.length ? `상황 (${gs.join(", ")}모둠)` : "상황", p.situation, "#fff", 1.7)}{box("꼭 넣을 것", p.must, "#dcefe4", 1)}{box("안 할 것", p.not, "#fff6d0", .7)}
    </div>}
    <Row gap={44} style={{ flex: 1, minHeight: 0 }}>
      <Col gap={18}>
        <table className="hv-table" style={{ fontSize: p ? 38 : 44, flex: 1 }}><colgroup><col style={{ width: 400 }} /><col /></colgroup><tbody>{FOUR_LINES.map((l, i) => <tr key={l.h} style={{ height: p ? 78 : 118 }}><th style={{ padding: "6px 20px" }}>{l.h}</th><td style={{ padding: "6px 22px", background: k.on ? "#fff6d0" : "#fff" }}>{k.on ? <span style={{ fontSize: p ? 34 : 40 }}>{l.ex}</span> : <span style={{ color: i === 3 ? undefined : "#41574b" }}>{l.q}{i === 3 && <Blank w={260} />}</span>}</td></tr>)}</tbody></table>
        <Row gap={24} align="center"><Btn on={k.on} onClick={k.toggle}>{k.on ? "보기 가리기" : "도현의 보기"}</Btn><T size={34}>{k.on ? `6차시 점심 계획이다. ${k.left}초 뒤에 사라진다.` : "주제를 누르면 카드가 열린다. 활동지 맨 위와 같다."}</T></Row>
      </Col>
      <Side><Timer id="four" sec={420} size={p ? 130 : 200} cues={[{ left: 420, text: "1분은 카드를 읽는다" }, { left: 360, text: "이제 네 줄을 쓴다" }]} /></Side>
    </Row></>;
}
/** 7장. 네 가지 질문과 세 칸 연습 */
function Practice() {
  return <Row gap={44} style={{ flex: 1 }}>
    <Col flex="0 0 790px" gap={0} style={{ justifyContent: "space-between" }}>
      {["내가 하려던 것을 알아들었나", "가장 중요한 것이 살아 있나", "시키지 않은 것이 들어왔나", "어디까지 되면 끝인가"].map((q, i) => <Step key={q} n={i + 1} style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, height: 164, padding: "0 32px", fontSize: 48, fontWeight: 700 }}><b className="hv-num" style={{ fontSize: 48 }}>{i + 1}</b>{q}</Step>)}
    </Col>
    <Col gap={14}>
      <T size={36}>도현은 점심 계획만 부탁했다. 받은 글의 이 줄은 어느 칸일까?</T>
      <Sort id="pr" size={46} binH={240} cards={[{ id: "a", text: "과학관의 역사를 소개한다", bin: "2", why: <span style={{ display: "block", textWrap: "balance" }}>덧붙음. 도현은 점심 계획만 부탁했다. 3번 질문에 걸린다.</span> }]} bins={[{ id: "1", label: "빠짐", hint: "부탁했는데 없다" }, { id: "2", label: "덧붙음", hint: "시키지 않았는데 있다" }, { id: "3", label: "확인 필요", hint: "맞는지 아직 모른다" }]} />
    </Col>
  </Row>;
}
/** 10장. 두 칸은 답이 열리고, 확인 필요는 문장만 열린다. 판정은 잠겨 있다 */
function Later() {
  const c = { padding: "6px 14px", height: 118 };
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "290px 1fr 1fr 1.1fr 210px", gap: 12, alignContent: "space-between" }}>
    {["주제", "빠짐", "덧붙음", "확인 필요", "정말 그럴까?"].map((h) => <b key={h} style={{ fontSize: 34, textAlign: "center" }}>{h}</b>)}
    {TOPICS.map((t) => { const p = PROJECTS[t]; return [
      <span key={t} style={{ display: "flex", gap: 14, alignItems: "center", fontWeight: 700, fontSize: 34 }}><Mark t={t} size={32} />{p.short}</span>,
      ...[p.miss, p.extra, p.doubt].map((x, i) => <Flap key={t + i} id={`l${t}${i}`} label="열기" size={36} style={c}><span style={{ display: "block", wordBreak: "keep-all", textWrap: "balance" }}>{x}</span></Flap>),
      <Flap key={t + "k"} id={`lock${t}`} locked size={30} style={c} label={<span style={{ display: "flex", gap: 12, alignItems: "center" }}><svg width="34" height="40" viewBox="0 0 34 40" aria-hidden><path d="M8 18v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#fff" strokeWidth="5" /><rect x="2" y="17" width="30" height="22" rx="4" fill="#fff" /></svg>다음 주</span>}>{null}</Flap>]; })}
  </div>;
}
/** 12장. 서윤의 여섯 줄을 보고 지운 뒤 자기 것을 쓴다 */
function Six() {
  const [open, setOpen] = useBoard<number[]>("open", []);
  const [mine, setMine] = useBoard("mine", false);
  const tm = useTimer("six", 240); const look = useTimer("look", 60);
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={14}>
      {SIX_LINES.map((l, i) => { const on = !mine && open.includes(i), last = i === 5; return <div key={l.h} style={{ display: "grid", gridTemplateColumns: "476px 1fr", gap: 14, flex: 1 }}>
        <div style={{ background: "#d4e3da", borderRadius: 6, padding: "0 22px", display: "flex", gap: 16, alignItems: "center", fontSize: 35, fontWeight: 700, lineHeight: 1.25 }}><b className="hv-num">{i + 1}</b>{l.h}</div>
        {mine ? <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 36, color: "#41574b" }}>{last && "다음 화면에서 쓴다"}</div>
          : <button type="button" aria-expanded={on} onClick={() => setOpen((p) => (on ? p.filter((x) => x !== i) : [...p, i]))} style={{ borderRadius: 6, padding: "0 26px", textAlign: "left", fontSize: 38, lineHeight: 1.3, fontWeight: on ? 500 : 700, background: on ? "#fff6d0" : "#17402f", color: on ? "#1d2b24" : "#fff" }}>{on ? <span style={{ display: "block", textWrap: "balance" }}>{l.ex}</span> : "서윤이 쓴 것"}</button>}
      </div>; })}
      <Row gap={20} align="center" style={{ minHeight: 80 }}>
        {mine ? <><Btn onClick={() => { setMine(false); tm.reset(); }}>서윤의 것 다시 보기</Btn><T size={34}>혼자 쓴다. 낱말로 써도 된다.</T></>
          : <><Btn onClick={() => { setOpen(open.length === 6 ? [] : [0, 1, 2, 3, 4, 5]); if (open.length < 6 && !look.running) look.start(); }}>{open.length === 6 ? "모두 닫기" : "모두 열기"}</Btn><Btn kind="fill" onClick={() => { setMine(true); look.reset(); tm.start(); }}>지우고 4분 쓰기</Btn></>}
      </Row>
    </Col>
    <Side>{mine ? <Timer key="six" id="six" sec={240} size={200} label="내 메모 쓰기" cues={[{ left: 60, text: "⑤까지 쓴다" }]} /> : <Timer key="look" id="look" sec={60} size={200} label="서윤의 것 보기" />}</Side>
  </Row>;
}

const ANS = TOPICS.map((t) => `${t}. 빠짐: ${PROJECTS[t].miss} / 덧붙음: ${PROJECTS[t].extra} / 확인 필요: ${PROJECTS[t].doubt}`);
const lesson: Lesson = {
  n: 14,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <div style={{ position: "relative", height: "100%" }}><Cover n={14} unit="남기기" title="부탁하고 받아 보기" ask="우리가 바란 것과 어디가 다를까?" /><div style={{ position: "absolute", left: 80, right: 80, bottom: 28 }}><TopicStrip dark /></div></div>,
      say: ["오늘은 모둠이 AI에게 일을 부탁합니다. 받은 답이 부탁한 것과 맞는지 한 문장씩 맞춰 볼 거예요. 진짜 AI 대신 모둠의 한 사람이 AI가 됩니다.", "화면 아래에서 우리 모둠 주제를 확인하세요. 활동지 아래쪽은 접힌 채로 둡니다. 펴도 될 때 제가 말할게요."], tip: ["오늘의 흐름: 부탁을 네 줄로 쓴다, AI 역이 되말한다, 접힌 답을 편다, 어긋난 곳 세 가지를 찾는다, 다음 주의 나에게 메모를 남긴다.", "화면 아래에 13차시에 고른 주제가 보인다. 비었거나 틀렸으면 모둠을 누르고 주제를 누른다. 모둠 수도 여기서 바꾼다.", "시작 전에 모둠으로 앉힌다. 네 명이 기본이다. 세 명이면 확인하는 사람이 적는 일도 한다. 다섯 명이면 확인하는 사람을 두 명 둔다."] },
    { id: "recall", name: "지난주 되살리기: 이름표 하나", min: 2, view: <Page title="이 이유에 붙일 이름표는?" sample><Row gap={36} align="center"><Col><Bubble who="도현" size={50}>앱에 사진만 올리면 다들 물건을 찾으러 올 거야.</Bubble></Col><Pic src="small-pencase" alt="책상 위의 작은 필통과 옆에 높이 쌓인 책" w={250} /></Row><Vote id="r" options={["확인한 사실", "정해진 조건", "짐작", "아직 모름"]} answer={2} why="짐작이다. 친구들에게 아직 물어보지 않았다. 물어보고 세면 확인한 사실이 된다." /></Page>,
      say: ["지난주에 이유에 이름표를 붙였지요. 하나만 해 봅시다. 도현이 한 말입니다. 몇 번 이름표일까요?", "손가락으로 하나, 둘, 셋. 3번을 든 사람, 어떤 말을 보고 골랐나요?"], expect: [{ q: "“‘올 거야’라고 했으니까요.”", a: "“말끝이 단서네요. 오늘 받을 글에도 짐작이 숨어 있어요. 그런데 말끝이 단정해서 찾기가 더 어렵습니다.”" }, { q: "1번을 든 학생", a: "“도현이 몇 명에게 물어봤다고 했나요?”" }], tip: ["손가락 수를 넣고 [답 보기]를 누른다. 정답은 3 짐작이다. 도현은 아직 아무에게도 물어보지 않았다.", "시간이 모자라면 이 장을 건너뛴다."] },
    { id: "roles", name: "네 역할", min: 2, steps: 4, view: <Page title="오늘은 우리가 AI도 한다"><RoleCards /></Page>,
      say: ["모둠에서 네 사람이 역할을 하나씩 맡습니다. (다음을 눌러 하나씩 보여 주며) 부탁하는 사람, AI, 확인하는 사람, 적는 사람.", "30초 안에 정하세요. 못 정하면 앉은 차례대로 맡습니다.", "AI를 맡은 사람은 제가 신호하면 혼자 활동지 아래쪽을 폅니다. 다른 사람은 그때까지 보지 않기로 해요."], expect: [{ q: "“AI는 무슨 말을 해야 해요?”", a: "“되말하기는 자기 말로 하고, 답은 종이에 적힌 대로 읽으면 됩니다.”" }], tip: ["[다음]을 누를 때마다 역할이 하나씩 나온다.", "세 명 모둠은 확인하는 사람이 적는 일도 한다. 다섯 명 모둠은 확인하는 사람을 두 명 둔다."] },
    { id: "four", name: "부탁하기 전 네 줄", min: 7, view: <Page title="부탁할 일을 네 줄로 쓰자" fixed={<span className="hv-sample">수업용으로 만든 상황</span>}><FourLines /></Page>,
      say: ["먼저 1분 동안 활동지 맨 위 카드를 읽습니다. 상황, 꼭 넣을 것, 안 할 것이 적혀 있어요.", "이제 네 줄을 씁니다. 6차시에 도현의 점심 계획으로 해 봤지요. 왜 하나, 꼭 지킬 것, 안 할 것, 어디까지 하면 끝. 이번에는 우리 것입니다.", "모둠이 함께 정하고 각자 활동지 1번에 적으세요. 카드의 ‘꼭 넣을 것’은 하나도 빠지면 안 됩니다. 6분입니다."], expect: [{ q: "마지막 줄에 “잘 쓰면 끝”이라고 쓴 모둠", a: "“다른 모둠이 읽고도 끝났는지 알 수 있을까요? 셀 수 있는 말로 바꿔 봅시다.”" }, { q: "“카드를 그대로 베껴도 돼요?”", a: "“돼요. ‘왜 하나’만 우리 말로 써 보세요. 누가 편해지나요?”" }], tip: ["위의 주제를 누르면 카드가 열린다. 한 번 더 누르면 닫힌다. 모든 주제를 읽어 주지 않는다.", "[도현의 보기]를 누르면 6차시의 네 줄이 30초 동안 나오고 저절로 사라진다.", "돌면서 두 가지만 본다. ① 카드의 ‘꼭 넣을 것’이 네 줄 안에 다 있는가. 빠졌으면 “카드에서 아직 안 옮긴 것이 있나요?”라고 묻는다. ② 마지막 줄이 셀 수 있는 말인가. ‘잘’, ‘충분히’라면 “무엇이 몇 개 들어가면 끝인가요?”라고 묻는다.", "주제별 예시 네 줄은 교사 메모에 있다. 예시와 달라도 위 두 가지가 맞으면 된다."] },
    { id: "echo", name: "AI가 되말한다", min: 4, view: <Page title="만들기 전에 되말하기"><Echo /></Page>,
      say: ["이제 부탁합니다. AI 역만 활동지를 두고 번호가 하나 큰 모둠으로 갑니다. 마지막 모둠의 AI 역은 1모둠으로 가요.", "부탁하는 사람이 새로 온 AI 역에게 네 줄을 읽어 줍니다. AI 역은 처음 듣는 부탁이에요.", "AI 역은 바로 만들지 않고 자기 말로 다시 말합니다. “내가 알아들은 건 이거야. 맞아?” 그대로 따라 읽으면 안 되고, ‘알겠어’도 쓸 수 없어요.", "나머지는 듣다가 다르면 바로 말해 주세요. 다르면 네 줄의 말을 고치고 밑줄을 칩니다. 2분입니다.", "(시간이 끝나면) AI 역은 우리 모둠으로 돌아오세요. 모둠에서 고친 말이 있으면 내 활동지에도 옮겨 적습니다."], expect: [{ q: "“다 맞대요.”", a: "“그럼 AI에게 ‘안 할 것이 뭐야?’라고 물어보세요. 거기서도 같은 말이 나오나요?”" }], tip: ["AI 역은 네 줄을 함께 썼으므로 옆 모둠에 가서 처음 듣는 네 줄을 되말한다. 다음 장의 접힌 답은 우리 모둠에 돌아와서 읽는다.", "옮기기 어려우면 4장에서 AI 역은 네 줄 쓰기에 끼지 않고 5장에서 처음 듣는다.", "화면의 세 칸을 짚으며 말로 차례를 알려 주고 바로 타이머를 켠다. 오가는 데 1분, 되말하기에 2분이다. 시간이 남을 때만 [읽었다], [되말했다]를 눌러 시범을 보인다. [다르다. 고친다]를 누르면 처음으로 돌아간다.", "되말하기는 식당에서 “짜장 둘, 짬뽕 하나 맞으시죠?” 하고 되묻는 것과 같다.", "잘된 되말하기는 낱말은 다르고 뜻은 같다. 그대로 읽은 모둠에는 “한 문장으로 줄여 말해 볼까요?”라고 한다."] },
    { id: "first", name: "첫 결과가 왔다", min: 3, view: <Unfold />,
      say: ["첫 결과가 왔습니다. AI 역만 활동지 아래 접힌 곳을 펴세요. 다섯 문장을 하나씩 천천히 읽어 줍니다. 나머지는 듣습니다.", "(다 읽으면 모두 펴기를 누르고) 이제 모두 펴세요.", "어떤 모둠이 어떻게 부탁했든 오늘은 이 답이 옵니다. 진짜 AI라면 부탁에 따라 달라지겠지요. 오늘은 부탁과 답을 맞춰 보는 연습을 합니다."], expect: [{ q: "“우리가 부탁한 게 하나 없어요.”", a: "“벌써 하나 찾았네요. 조금 뒤에 적읍시다.”" }], tip: ["AI 역이 다 읽으면 [모두 펴기]를 누른다. 주제를 누르면 답이 칠판에도 나온다. 한 번 더 누르면 닫히고 [다시 접기]가 나온다."] },
    { id: "ask4", name: "네 가지 질문과 세 칸", min: 2, steps: 4, view: <Page title="한 문장씩 이렇게 묻는다" sample><Practice /></Page>,
      say: ["받은 답을 한 문장씩 보면서 네 가지를 묻습니다. 4차시에 네 구역이 하나씩 맡았던 질문이에요. 오늘은 모둠이 다 묻습니다.", "찾은 것은 세 칸에 나눕니다. 부탁했는데 없으면 빠짐. 시키지 않았는데 있으면 덧붙음. 그럴듯한데 맞는지 아직 모르면 확인 필요. 확인 필요는 틀렸다는 뜻이 아니에요.", "하나만 연습해 봅시다. 도현이 받은 점심 계획에 이 줄이 있었어요. 어느 칸일까요? 손가락으로 1, 2, 3."], tip: ["[다음]을 네 번 눌러 질문을 하나씩 연다.", "세 칸은 주문한 음식으로 말하면 쉽다. 시킨 반찬이 안 왔으면 빠짐, 안 시킨 음식이 왔으면 덧붙음, ‘국내산’이라고 적혀 있는데 맞는지 모르겠으면 확인 필요다.", "연습 문장의 정답은 덧붙음이다. 도현은 점심 계획만 부탁했다. 카드를 누르고 칸을 누른 뒤 [해설 보기]를 켜고 카드를 누른다."] },
    { id: "find", name: "모둠에서 찾기", min: 8, view: <Page title="어긋난 곳은 적어도 세 군데다"><Search /></Page>,
      say: ["이제 우리 모둠의 답에서 찾습니다. 빠짐, 덧붙음, 확인 필요가 적어도 하나씩 있어요.", "먼저 1분은 혼자 밑줄을 칩니다. 그다음 모둠에서 모아 활동지 2번에 적습니다. 문장 번호나 낱말을 쓰고, 까닭도 씁니다. 8분입니다.", "(돌면서 한 모둠에 1분씩 묻는다) 이건 빠진 거예요, 덧붙은 거예요?"], expect: [{ q: "두 개만 찾은 모둠", a: "“딱 잘라 말한 문장이 있나요? 누가 세어 봤는지 나와 있나요?”" }, { q: "“2번은 맞는 말 같은데요.”(가 주제)", a: "“맞을 수도 있어요. 무엇을 보면 알 수 있을까요?” 답은 말하지 않는다." }],
      tip: [...ANS, "찾는 법은 네 주제가 같다. 빠짐은 카드의 ‘꼭 넣을 것’을 하나씩 짚어 답에 있는지 본다. 덧붙음은 ‘안 할 것’에 걸리는 문장이다. 확인 필요는 ‘가장’, ‘거의’, ‘하루 종일’, ‘12시’처럼 딱 잘라 말했는데 어디서 알았는지 없는 문장이다.", "확인 필요가 맞는 말인지 틀린 말인지는 오늘 말해 주지 않는다.", "다른 답도 까닭이 카드나 네 줄에서 나왔으면 받는다. 예: 라의 1번 인사말을 덧붙음으로 본 모둠에는 “안 할 것에 있나요?”라고 되묻는다.", "도움말이 4분과 6분 30초에 화면에 저절로 나온다."] },
    { id: "collect", name: "칠판에 모으기", min: 4, view: <Page title="우리 반이 찾은 것"><Collect /></Page>,
      say: ["찾은 것을 칠판에 모읍니다. 적는 사람이 나와서 우리 모둠 줄의 세 칸에 문장 번호나 낱말을 하나씩 적어 주세요.", "같은 주제를 고른 모둠은 서로 견주어 보세요. 빈칸이 있는 모둠을 도와줄 사람?"], expect: [{ q: "“독서왕은 재밌을 것 같은데 왜 빼요?”", a: "“재밌을 수 있죠. 8차시에는 그런 것을 어디에 두었나요?” (따로 적어 둘 것)" }], tip: ["칸을 누르고 문장 번호나 낱말을 적는다. 두 모둠이 함께 쓸 때는 아래의 펜을 쓴다.", "다른 모둠이 보탤 때는 [우리 모둠이 적음]을 눌러 [+ 다른 모둠이 보탬]으로 바꾸고 적는다. 파랑, 밑줄, +로 남는다.", "모둠 칸을 누르면 같은 주제의 모둠만 진하게 보인다."] },
    { id: "later", name: "지금 아는 것, 다음 주에 알 것", min: 2, view: <Page title="정말 그런지는 다음 주에 안다"><T size={42}>빠진 것과 덧붙은 것은 지금 안다. <Hi>“정말 그럴까?”는 자료가 있어야 답한다.</Hi></T><Later /></Page>,
      say: ["맞춰 봅시다. 빠진 것과 덧붙은 것은 지금 알 수 있어요. 부탁한 네 줄만 보면 되니까요. (빠짐, 덧붙음 칸을 눌러 연다)", "확인 필요는 다릅니다. (확인 필요 칸을 연다) 이 문장이 맞을 것 같은 사람? 틀릴 것 같은 사람?", "답은 다음 주에 자료 카드로 확인합니다."], tip: ["시간이 모자라면 칸을 열지 않고 말로만 한다. “빠짐과 덧붙음은 네 줄을 보면 압니다. 확인 필요는 다음 주에 자료로 봅니다.”", "맨 오른쪽 칸은 잠겨 있다. 가 주제의 문장이 맞는 말로 나온다는 것을 미리 알려 주지 않는다."] },
    { id: "seoyun", name: "수학여행에서 돌아온 서윤", min: 2, view: <Page title="사흘을 놀고 왔다" sample><Row gap={56} align="center" style={{ flex: 1 }}><div style={{ width: 700, minHeight: 467, flex: "none" }}><Pic src="memo-back" alt="여행 가방 옆에 앉아 작은 메모를 읽는 서윤" w={700} /></div><Col gap={34}><T size={44}>발표문을 쓰다가 메모 여섯 줄을 남겼다. 그리고 사흘 동안 수학여행을 다녀왔다.</T><T size={52} b style={{ textWrap: "balance" }}>돌아와서 다시 앉은 서윤은 무엇부터 할지 알았을까?</T><Flap id="mem" label="생각한 뒤에 열기" size={44} minH={200}><span>바로 알았다. 메모 마지막 줄에<br /><b>“마지막 문장 쓰기”</b>라고 적혀 있었다.</span></Flap></Col></Row></Page>,
      say: ["이 일은 다음 주에 이어서 합니다. 일주일 뒤에 오늘 한 일이 다 기억날까요?", "서윤은 발표문을 쓰다가 수학여행을 갔어요. 사흘 뒤 돌아왔을 때 무엇부터 할지 알았을까요? 알았다, 몰랐다. 손을 들어 봅시다. (덮개를 연다)", "우리도 한 주 뒤에 잊습니다. 지금 여섯 줄을 써 두면 다음 주의 내가 편합니다."], expect: [{ q: "“AI랑 나눈 대화를 다시 읽으면 되잖아요.”", a: "“읽어도 되죠. 그런데 처음부터 다 읽을까요? 왜 그렇게 정했는지도 거기 있을까요?”" }], tip: ["손만 들고 바로 덮개를 연다. 길게 이야기하지 않는다.", "시간이 모자라면 질문을 빼고 이야기만 읽는다."] },
    { id: "six", name: "다시 시작 여섯 줄", min: 6, view: <Page title="다음 주의 나에게 남기는 메모" sample><Six /></Page>,
      say: ["서윤이 쓴 여섯 줄을 1분만 봅시다. (모두 열기를 누른다)", "(1분 뒤 [지우고 4분 쓰기]를 누르고) 이제 우리 모둠 일로 씁니다. 활동지 3번입니다. 모둠 일이지만 메모는 각자 써요. 다음 주에 누가 빠질지 모르니까요.", "④ 남은 문제는 아직 확인하지 못한 것, ⑤ 아직 안 정한 것은 아직 고르지 못한 것이에요. ①부터 ⑤까지 4분입니다. 낱말로 써도 됩니다. ⑥은 다음 화면에서 씁니다."], expect: [{ q: "“③에 쓸 게 없어요.”", a: "“빼기로 한 것이 있죠? 왜 뺐나요?”" }, { q: "“④와 ⑤가 헷갈려요.”", a: "“④는 아직 확인하지 못한 것, ⑤는 아직 고르지 못한 것이에요.”" }], tip: ["[모두 열기]를 누르면 서윤의 것이 나오고 1분이 간다. [지우고 4분 쓰기]를 누르면 이름만 남고 시간이 가기 시작한다.", "오늘 한 일로 채우면 이렇게 된다. ① 맡은 주제의 다섯 문장 만들기 ② 네 줄 쓰기, 어긋난 곳 찾기 ③ 빼기로 한 것과 까닭 ④ 확인 필요에 둔 문장 ⑤ 모둠에서 아직 못 정한 것. 교사 메모에 나 주제의 예시가 있다.", "④만 본다. 확인 필요 문장의 번호가 적혀 있으면 다음 주에 바로 시작할 수 있다. 빈칸이 있어도 다그치지 않는다."] },
    { id: "exit", name: "나가기 전 한 줄과 다음 시간", min: 2, steps: 2, view: <WriteThen title="여섯째 줄을 쓰고 끝내자" id="x14" sec={60} q={<>⑥ 다음에 가장 먼저 할 일은<br /><Blank w={900} />.</>} note="앉자마자 할 수 있게 쓴다." after={[{ h: "오늘의 한 문장", t: "받은 답은 부탁한 것과 맞춰 본다." }, { h: "다음 주", t: "자료 카드가 열린다. 끝낸 모둠은 칠판의 종을 울린다." }]} />,
      say: ["마지막 ⑥번 줄입니다. 다음 주에 앉자마자 무엇부터 할지 씁니다. 1분입니다.", "‘이어서 하기’라고 쓴 사람은 한 번만 더 고쳐 봅시다. 무엇을 이어서 하나요? 두 명만 읽어 주세요."], expect: [{ q: "“3번 문장이 맞는지 확인하기요.”", a: "“그 줄이면 다음 주에 바로 시작하겠네요.”" }], tip: ["1분이 끝나면 아래 글이 저절로 나온다. [다음]으로 먼저 열어도 된다.", "활동지는 모둠별로 걷어 교실 파일에 둔다. 다음 주에 바로 나눠 주지 않는다."] },
  ],
  memo: [
    { title: "준비물", items: ["주제별 활동지(가, 나, 다, 라 네 판. 모둠이 고른 주제로 한 사람에 한 장), 펜. 활동지는 접는 선에서 뒤로 접어 나눠 준다.", "6차시 활동지(네 줄)가 있으면 모둠에 한 장씩."] },
    { title: "자리", items: ["시작 전에 모둠으로 앉힌다. 네 명이 기본이다. 세 명이면 확인하는 사람이 적는 일도 한다. 다섯 명이면 확인하는 사람을 두 명 둔다."] },
    { title: "시간이 모자라면", items: ["2장을 빼고 바로 역할로 간다. 10장은 말로만 한다. 8장이 길어지면 6분 30초에 끊는다. 여섯 줄(12, 13장)은 빼지 않는다. 다음 주가 여기서 시작한다."] },
    { title: "시간이 남으면", items: ["다른 주제의 AI 답을 화면에 띄우고 반이 함께 덧붙은 문장을 찾는다."] },
    { title: "자주 나오는 오해", items: ["“부탁을 잘하면 어긋나지 않는다.” 잘 부탁해도 답은 어긋날 수 있다. 그래서 받은 뒤에 맞춰 본다.", "“확인 필요는 틀린 말이다.” 아직 모르는 말이다. 가 주제에서는 다음 주에 맞는 말로 밝혀진다. 미리 알려 주지 않는다."] },
    { title: "예시 네 줄", items: ["가. 왜: 체육 선생님이 도우미 세울 때를 고르도록 / 꼭 지킬 것: 알아볼 질문, 조사하는 날, 무엇을 셀지 / 안 할 것: 물건을 사자는 제안 / 끝: 다섯 문장에 세 가지가 다 들어가면 끝", "나. 왜: 친구들이 책장의 책을 마음 놓고 빌리도록 / 꼭 지킬 것: 빌리는 방법, 돌려주는 날, 관리하는 사람 / 안 할 것: 순위나 상품 / 끝: 다섯 문장에 세 가지가 다 들어가면 끝", "다. 왜: 물건을 잃어버린 친구가 분실물함에 바로 가도록 / 꼭 지킬 것: 있는 곳, 여는 시간, 찾아가는 방법 / 안 할 것: 옛날이야기나 긴 설명 / 끝: 다섯 문장에 세 가지가 다 들어가면 끝", "라. 왜: 전학생이 첫날에 헤매지 않도록 / 꼭 지킬 것: 점심시간 시작 시각, 가장 궁금해하는 것의 답 / 안 할 것: 학교 자랑 / 끝: 다섯 문장에 두 가지가 다 들어가면 끝"] },
    { title: "예시 여섯 줄(나 주제)", items: ["① 책 빌려주기 제안 다섯 문장 ② 네 줄, 어긋난 곳 세 군데 찾기 ③ 독서왕 순위는 뺀다. 안 하기로 한 것이다 ④ 4번, 책이 정말 거의 돌아오는지 모른다 ⑤ 언제까지 돌려줄지 ⑥ 4번 문장을 자료와 맞춰 보기"] },
    { title: "결석한 학생", items: ["다음 주 시작 때 모둠의 여섯 줄 한 장을 함께 읽는다. 빈칸을 뒤늦게 채우게 하지 않는다."] },
    { title: "모둠에 한 명씩 말로 묻기(15차시까지 나눠서)", items: ["“이 문장은 왜 ‘확인 필요’에 두었나요?”"] },
    { title: "앉아서 하는 방법", items: ["칠판에 모으기는 모둠이 문장 번호나 낱말을 말하고 교사가 칸을 눌러 적는다. 되말하기 차례도 교사가 누른다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 한 모둠의 네 줄을 교사 화면의 AI에 넣고 답을 받아 준비된 답과 견준다. 답이 매번 다르므로 8장까지는 준비된 답으로 한다. 학생 이름은 넣지 않는다."] },
  ],
};
export default lesson;
