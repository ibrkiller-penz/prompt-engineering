import { TOPICS, useTopics, type Topic } from "../groups";
import { Blank, Btn, Bubble, Col, Cover, Flap, Hi, Page, Pic, Row, Sort, Step, T, Timer, Vote } from "../kit";
import { useBoard } from "../store";
import type { Lesson } from "../types";
import { FOUR_LINES, PROJECTS, SIX_LINES } from "../widgets/projects";
import { Mark, TC, TopicStrip, Side, seq, useGroups, usePeek, useTimer } from "../widgets/projects-ui";
import { Collect, Echo, RoleCards, Search, Unfold } from "../widgets/roleplay";
import { WriteThen } from "../widgets/write-then";

/** 4장. 우리 주제 카드 한 장만 크게 연다 */
function Situations() {
  const [n] = useGroups(); const [tp] = useTopics(); const [t, setT] = useBoard<Topic | null>("t", null);
  const p = t && PROJECTS[t];
  return <Row gap={36} style={{ flex: 1 }}>
    <Col flex={`0 0 ${t ? 560 : 1760}px`} gap={20} style={{ display: "grid", gridTemplateColumns: t ? "1fr" : "1fr 1fr" }}>
      {TOPICS.map((k) => { const gs = seq(n).filter((g) => tp[g] === k); return <button key={k} type="button" aria-pressed={t === k} onClick={() => setT(t === k ? null : k)} style={{ display: "flex", gap: 24, alignItems: "center", textAlign: "left", padding: "18px 28px", borderRadius: 10, border: `5px solid ${t === k ? TC[k] : "#bccdc3"}`, background: t === k ? "#fff6d0" : "#fff" }}><Mark t={k} size={t ? 44 : 80} /><span><b style={{ display: "block", fontSize: t ? 38 : 54, lineHeight: 1.3 }}>{PROJECTS[k].name}</b><span style={{ fontSize: t ? 30 : 36, color: "#41574b" }}>{gs.length ? gs.join(", ") + "모둠" : "고른 모둠 없음"}</span></span></button>; })}
    </Col>
    {p && t && <div style={{ flex: 1, background: "#fff", border: `5px solid ${TC[t]}`, borderRadius: 10, padding: "36px 46px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
      <div><b style={{ fontSize: 34, color: TC[t] }}>상황</b><p style={{ fontSize: 48, lineHeight: 1.42, fontWeight: 500 }}>{p.situation}</p></div>
      <div style={{ background: "#dcefe4", borderRadius: 8, padding: "20px 30px" }}><b style={{ fontSize: 34 }}>꼭 넣을 것</b><p style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.4 }}>{p.must}</p></div>
      <div style={{ border: "4px dashed #6d8477", borderRadius: 8, padding: "20px 30px" }}><b style={{ fontSize: 34 }}>안 할 것</b><p style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.4 }}>{p.not}</p></div>
    </div>}
  </Row>;
}
/** 5장. 네 줄과 30초 보기 */
function FourLines() {
  const k = usePeek("taeo", 30);
  return <Row gap={44} style={{ flex: 1 }}>
    <Col gap={24}>
      <table className="hv-table" style={{ fontSize: 42, flex: 1 }}><colgroup><col style={{ width: 280 }} /><col /></colgroup><tbody>{FOUR_LINES.map((l) => <tr key={l.h} style={{ height: 136 }}><th>{l.h}</th><td style={{ background: k.on ? "#fff6d0" : "#fff" }}>{k.on ? <span style={{ display: "block", textWrap: "balance" }}>{l.ex}</span> : <>{l.q || <span className="hv-mute" style={{ fontSize: 36 }}>이번에는 빼기로 한 것</span>}{l.h === "끝나는 기준" && <Blank w={300} />}</>}</td></tr>)}</tbody></table>
      <Row gap={26} align="center"><Btn on={k.on} onClick={k.toggle}>{k.on ? "보기 가리기" : "보기"}</Btn><T size={36}>{k.on ? `태오의 네 줄이다. ${k.left}초 뒤에 사라진다.` : "‘꼭 넣을 것’이 네 줄 어디엔가 다 들어가야 한다."}</T></Row>
    </Col>
    <Side><Timer id="four" sec={360} size={230} /></Side>
  </Row>;
}
function Practice() {
  return <Row gap={44} style={{ flex: 1 }}>
    <Col flex="0 0 790px" gap={0} style={{ justifyContent: "space-between" }}>
      {["내 문제를 제대로 알아들었나", "가장 중요한 기준을 지켰나", "시키지 않은 것이 들어왔나", "무엇이 되면 끝인가"].map((q, i) => <Step key={q} n={i + 1} style={{ display: "flex", gap: 26, alignItems: "center", background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, height: 164, padding: "0 32px", fontSize: 48, fontWeight: 700 }}><b className="hv-num" style={{ fontSize: 48 }}>{i + 1}</b>{q}</Step>)}
    </Col>
    <Col gap={14}>
      <T size={34}>태오는 동아리 하나하나는 소개하지 않기로 했다. 받은 글의 이 문장은 어느 칸일까?</T>
      <Sort id="pr" size={42} binH={240} cards={[{ id: "a", text: "인기 동아리를 자세히 소개한다", bin: "2", why: <span style={{ display: "block", textWrap: "balance" }}>덧붙음. 태오의 <span style={{ whiteSpace: "nowrap" }}>‘안 할 것’에</span> 있다. 3번 질문에 걸린다.</span> }]} bins={[{ id: "1", label: "빠짐", hint: "넣어 달라고 했는데 없다" }, { id: "2", label: "덧붙음", hint: "시키지 않았는데 들어왔다" }, { id: "3", label: "확인 필요", hint: "맞는지 아직 모른다" }]} />
    </Col>
  </Row>;
}
/** 13장. 지민의 여섯 줄을 보고 지운 뒤 자기 것을 쓴다 */
function Six() {
  const [open, setOpen] = useBoard<number[]>("open", []);
  const [mine, setMine] = useBoard("mine", false);
  const tm = useTimer("six", 240); const look = useTimer("look", 60);
  return <Row gap={40} style={{ flex: 1 }}>
    <Col gap={14}>
      {SIX_LINES.map((l, i) => { const on = !mine && open.includes(i), last = i === 5; return <div key={l.h} style={{ display: "grid", gridTemplateColumns: "476px 1fr", gap: 14, flex: 1 }}>
        <div style={{ background: "#d4e3da", borderRadius: 6, padding: "0 22px", display: "flex", gap: 16, alignItems: "center", fontSize: 35, fontWeight: 700, lineHeight: 1.25 }}><b className="hv-num">{i + 1}</b>{l.h}</div>
        {mine ? <div style={{ background: "#fff", border: "2px solid #bccdc3", borderRadius: 6, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 36, color: "#41574b" }}>{last && "다음 화면에서 쓴다"}</div>
          : <button type="button" aria-expanded={on} onClick={() => setOpen((p) => (on ? p.filter((x) => x !== i) : [...p, i]))} style={{ borderRadius: 6, padding: "0 26px", textAlign: "left", fontSize: 38, lineHeight: 1.3, fontWeight: on ? 500 : 700, background: on ? "#fff6d0" : "#17402f", color: on ? "#1d2b24" : "#fff" }}>{on ? <span style={{ display: "block", textWrap: "balance" }}>{l.ex}</span> : "지민이 쓴 것"}</button>}
      </div>; })}
      <Row gap={20} align="center" style={{ minHeight: 80 }}>
        {mine ? <><Btn onClick={() => { setMine(false); tm.reset(); }}>지민의 것 다시 보기</Btn><T size={34}>각자 쓴다. 짧게, 낱말로 써도 된다.</T></>
          : <><Btn onClick={() => { setOpen(open.length === 6 ? [] : [0, 1, 2, 3, 4, 5]); if (open.length < 6 && !look.running) look.start(); }}>{open.length === 6 ? "모두 닫기" : "모두 열기"}</Btn><Btn kind="fill" onClick={() => { setMine(true); look.reset(); tm.start(); }}>지우고 4분 쓰기</Btn></>}
      </Row>
    </Col>
    <Side>{mine ? <Timer key="six" id="six" sec={240} size={200} label="내 메모 쓰기" cues={[{ left: 60, text: "⑤까지 쓴다" }]} /> : <Timer key="look" id="look" sec={60} size={200} label="지민의 것 보기" />}</Side>
  </Row>;
}

/** 11장. 두 칸은 답이 열리고, 확인 필요는 문장만 열린다. 판정은 잠겨 있다 */
function Later() {
  const c = { padding: "6px 14px", height: 118 };
  return <div style={{ flex: 1, display: "grid", gridTemplateColumns: "300px 1fr 1fr 1fr 220px", gap: 12, alignContent: "space-between" }}>
    {["주제", "빠짐", "덧붙음", "확인 필요", "정말 그럴까?"].map((h) => <b key={h} style={{ fontSize: 34, textAlign: "center" }}>{h}</b>)}
    {TOPICS.map((t) => { const p = PROJECTS[t]; return [
      <span key={t} style={{ display: "flex", gap: 14, alignItems: "center", fontWeight: 700, fontSize: 34 }}><Mark t={t} size={32} />{p.short}</span>,
      ...[p.miss, p.extra, p.doubt].map((x, i) => <Flap key={t + i} id={`l${t}${i}`} label="열기" size={36} style={c}><span style={{ wordBreak: "keep-all" }}>{x}</span></Flap>),
      <Flap key={t + "k"} id={`lock${t}`} locked size={30} style={c} label={<span style={{ display: "flex", gap: 12, alignItems: "center" }}><svg width="34" height="40" viewBox="0 0 34 40" aria-hidden><path d="M8 18v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#fff" strokeWidth="5" /><rect x="2" y="17" width="30" height="22" rx="4" fill="#fff" /></svg>다음 주</span>}>{null}</Flap>]; })}
  </div>;
}

const ANS = TOPICS.map((t) => `${t}. 빠짐: ${PROJECTS[t].miss} / 덧붙음: ${PROJECTS[t].extra} / 확인 필요: ${PROJECTS[t].doubt}`);
const lesson: Lesson = {
  n: 14,
  slides: [
    { id: "cover", name: "표지", min: 1, view: <div style={{ position: "relative", height: "100%" }}><Cover n={14} unit="남기기" title="부탁하고 받아 보기" ask="우리가 원한 것과 받은 것은 어디가 다를까?" /><div style={{ position: "absolute", left: 80, right: 80, bottom: 28 }}><TopicStrip dark /></div></div>,
      say: ["오늘은 모둠이 AI에게 일을 부탁하고, 받은 답이 부탁한 것과 맞는지 대어 봅니다. 진짜 AI 대신 모둠의 한 사람이 AI 역할을 합니다.", "화면 아래에서 우리 모둠 주제를 확인하세요. 활동지는 접힌 채로 둡니다. 펴도 되는 때를 제가 말하겠습니다."], tip: ["오늘의 흐름: 부탁을 네 줄로 쓴다, AI 역이 되말한다, 접힌 답을 편다, 어긋난 곳 세 가지를 찾는다, 다음 주의 나에게 메모를 남긴다.", "아래에 13차시에 고른 모둠별 주제가 보인다. 비어 있거나 틀렸으면 모둠을 누르고 주제를 누른다. 모둠 수도 여기서 바꾼다.", "시작 전에 모둠으로 앉힌다. 네 명 기본. 세 명이면 확인하는 사람이 적는 일도 한다. 다섯 명이면 확인하는 사람을 두 명 둔다."] },
    { id: "recall", name: "지난주 되살리기: 이름표 하나", min: 2, view: <Page title="이 이유에 붙일 이름표는?" sample><Row gap={36} align="center"><Col><Bubble who="태오" size={50}>작은 단추 하나면 부원들이 다 좋아할 거야.</Bubble></Col></Row><Vote id="r" options={["확인한 사실", "정해진 조건", "짐작", "아직 모름"]} answer={2} why="짐작이다. 아직 부원에게 물어보지 않았다. 물어보고 센 다음에는 확인한 사실이 된다." /></Page>,
      say: ["지난주에 이유에 이름표를 붙였지요. 하나만 해 봅시다. 태오가 한 말입니다. 몇 번 이름표일까요?", "손가락으로 하나, 둘, 셋. 3번을 든 사람, 어떤 말을 보고 골랐나요?"], expect: [{ q: "“‘~할 거야’요.”", a: "“말끝이 단서가 되네요. 오늘 받을 글에도 그런 말이 숨어 있습니다. 말끝이 단정해서 더 찾기 어려울 거예요.”" }], tip: ["손가락 수를 넣은 뒤 [답 보기]를 누른다. 정답은 3 짐작이다. 아직 부원에게 물어보지 않았다.", "시간이 모자라면 이 장을 건너뛰고 표지에서 바로 다음 장으로 간다."] },
    { id: "roles", name: "네 역할", min: 2, steps: 4, view: <Page title="오늘은 AI도 우리가 한다"><RoleCards /></Page>,
      say: ["모둠에서 네 사람이 역할을 하나씩 맡습니다. (다음을 눌러 하나씩 보여 주며) 부탁하는 사람, AI, 확인하는 사람, 적는 사람.", "30초 안에 역할을 정하세요.", "AI를 맡은 사람은 이따가 제가 신호하면 혼자 활동지 아래쪽을 폅니다. 다른 사람은 그때까지 보지 않기로 해요."], expect: [{ q: "“AI가 할 말이 없으면요?”", a: "“되말하기는 직접 하고, 답은 적힌 대로 읽으면 됩니다.”" }], tip: ["[다음]을 누를 때마다 역할이 하나씩 나온다.", "세 명 모둠은 확인하는 사람이 적는 일도 한다. 다섯 명 모둠은 확인하는 사람을 두 명 둔다."] },
    { id: "task", name: "우리가 부탁할 일", min: 2, view: <Page title="무엇이 필요한 상황일까?" fixed={<span className="hv-sample">수업용으로 만든 상황</span>}><Situations /></Page>,
      say: ["우리 모둠이 부탁할 일입니다. 활동지 맨 위에 같은 글이 있어요. 상황, 꼭 넣을 것, 안 할 것을 읽어 보세요.", "읽었으면 모둠에서 한마디씩 해 보세요. 이 일이 끝났다는 걸 무엇을 보고 알 수 있을까요?"], tip: ["고른 주제만 연다. 모든 카드를 읽어 주지 않는다. 자기 모둠 것은 활동지 위쪽에 있다.", "같은 카드를 한 번 더 누르면 네 장이 다시 보인다."] },
    { id: "four", name: "부탁하기 전 네 줄", min: 6, view: <Page title="네 줄을 함께 쓰자"><FourLines /></Page>,
      say: ["AI에게 부탁하기 전에 네 줄을 먼저 씁니다. 6차시에 태오가 쓴 네 줄, 기억나죠. 이번에는 우리 것을 씁니다.", "문제는 누구의 어떤 일을 돕는지, 기준은 무엇이 가장 중요한지, 안 할 것은 이번에 빼기로 한 것, 끝나는 기준은 무엇이 되면 끝인지입니다.", "모둠이 함께 정하고 각자 활동지 1번에 적으세요. 카드의 ‘꼭 넣을 것’이 네 줄 어디엔가 다 들어가야 해요. 6분입니다."], expect: [{ q: "끝나는 기준에 “잘 쓰면 끝”이라고 쓴 모둠", a: "“다른 모둠이 읽고도 끝났는지 알 수 있을까요? 셀 수 있는 말로 바꿔 봅시다.”" }], tip: ["[보기]를 누르면 태오의 네 줄(6차시)이 30초 동안 나오고 저절로 사라진다.", "6장에서 AI 역은 옆 모둠으로 가서 네 줄을 처음 듣는다. 자리를 옮기기 어려운 교실이면 이 장에서 AI 역은 네 줄 쓰기에 끼지 않는다. 그동안 태오의 네 줄([보기])을 읽거나 6차시 활동지를 본다.", "주제별 예시 네 줄은 교사 메모에 있다.", "돌면서 볼 것은 두 가지다. ① 카드의 ‘꼭 넣을 것’ 세 가지(라 주제는 두 가지)가 네 줄 안에 다 있는가. 빠졌으면 “카드의 꼭 넣을 것 가운데 아직 안 들어간 게 있나요?”라고 묻는다. ② 끝나는 기준이 셀 수 있는 말인가. ‘잘’, ‘충분히’ 같은 말이면 “무엇이 몇 개 들어가면 끝인가요?”라고 묻는다.", "네 줄이 예시와 달라도 된다. 위 두 가지만 맞으면 넘어간다."] },
    { id: "echo", name: "AI가 되말한다", min: 5, view: <Page title="만들기 전에 되말하기"><Echo /></Page>,
      say: ["이제 부탁합니다. AI 역만 자리를 옮깁니다. 번호가 하나 큰 모둠으로 가세요. 마지막 모둠의 AI 역은 1모둠으로 갑니다. 활동지는 자기 자리에 두고 갑니다.", "부탁하는 사람이 우리 모둠에 온 AI 역에게 네 줄을 읽어 줍니다. AI 역은 이 네 줄을 처음 듣습니다.", "AI 역은 바로 만들지 않고, 들은 것을 자기 말로 다시 말합니다. “내가 알아들은 건 이거야. 맞아?” 이것이 되말하기예요. 네 줄을 그대로 따라 읽으면 안 되고, ‘알겠어’도 쓸 수 없습니다.", "나머지는 듣고, 우리가 뜻한 것과 다르면 바로 말해 주세요. 다르면 네 줄의 말을 고칩니다. 3분입니다.", "(3분 뒤) AI 역은 자기 모둠으로 돌아가세요. 모둠은 돌아온 AI 역에게 고친 말을 한마디로 알려 줍니다."], expect: [{ q: "“다 맞대요.”", a: "“그럼 AI에게 ‘안 할 것이 뭐야?’라고 물어보세요. 거기서도 같은 말이 나오나요?”" }], tip: ["옮기기 어려우면 5장에서 AI 역은 네 줄 쓰기에 끼지 않고 6장에서 처음 듣는다. 이때는 이 장이 끝난 뒤 AI 역이 네 줄을 자기 활동지에 옮겨 적는다.", "AI 역은 이 장에서만 옮긴다. 다음 장에서는 자기 모둠에서 자기 활동지의 접힌 답을 펴서 읽으므로, 다 돌아왔는지 보고 넘어간다.", "화면의 세 칸을 짚으며 말로 차례를 알려 주고 바로 타이머를 켠다. 시간이 남을 때만 한 모둠과 먼저 한 바퀴 돌며 단추로 보여 준다. [다르다]를 누르면 다시 네 줄로 돌아간다. 칸을 직접 눌러도 그 차례로 간다.", "1분이 남으면 “고친 말에 밑줄”이 나온다.", "되말하기는 식당에서 주문을 받은 사람이 “짜장 둘, 짬뽕 하나 맞으시죠?” 하고 되묻는 것과 같다. 만들기 전에 서로 다르게 알아들은 곳을 찾는 일이다.", "잘된 되말하기는 네 줄과 낱말이 다르고 뜻은 같다. 네 줄을 그대로 읽은 모둠에는 “한 문장으로 줄여서 말해 볼까요?”라고 한다."] },
    { id: "first", name: "첫 결과가 왔다", min: 3, view: <Unfold />,
      say: ["첫 결과가 왔습니다. AI 역만 활동지 아래 접힌 곳을 펴세요. 거기 적힌 다섯 문장을 한 문장씩 천천히 읽어 줍니다. 나머지는 듣습니다.", "(다 읽으면 모두 펴기를 누르고) 이제 모두 펴세요.", "어떤 모둠이 어떻게 부탁했든 오늘은 이 답이 옵니다. 진짜 AI라면 부탁에 따라 달라지겠지요. 오늘은 우리 네 줄과 받은 답을 대어 보는 연습을 합니다."], expect: [{ q: "“우리가 넣어 달라고 한 게 없어요.”", a: "“좋아요, 벌써 하나 찾았네요. 다음 화면에서 적읍시다.”" }], tip: ["AI 역이 다 읽으면 [모두 펴기]를 누른다. 그 뒤에 주제를 누르면 답 전문이 칠판에도 나온다. 주제를 한 번 더 누르면 닫히고 [다시 접기]가 나온다."] },
    { id: "ask4", name: "네 가지 질문으로 보기", min: 2, steps: 4, view: <Page title="한 문장씩 이렇게 묻는다" sample><Practice /></Page>,
      say: ["받은 답을 한 문장씩 보면서 네 가지를 묻습니다. 4차시에 네 구역이 하나씩 맡았던 질문이에요. 오늘은 모둠이 네 개를 다 묻습니다.", "찾은 것은 세 칸으로 나눕니다. 넣어 달라고 했는데 없으면 빠짐. 시키지 않았는데 들어왔으면 덧붙음. 그럴듯하지만 맞는지 아직 모르면 확인 필요입니다. 확인 필요는 틀렸다는 뜻이 아니에요.", "하나만 연습해 봅시다. 태오가 받은 답에 이 문장이 있었어요. 어느 칸일까요? 손가락으로 1, 2, 3."], tip: ["[다음]을 네 번 눌러 질문을 하나씩 연다.", "세 칸은 주문한 음식으로 말하면 쉽다. 시킨 반찬이 안 왔으면 빠짐, 안 시킨 음식이 왔으면 덧붙음, ‘국내산’이라고 적혀 있는데 맞는지 모르겠으면 확인 필요다.", "연습 문장의 정답은 덧붙음이다. 태오의 “안 할 것”에 있다(질문 ③). 카드를 누르고 칸을 누른 뒤 [해설 보기]를 켜고 카드를 누른다."] },
    { id: "find", name: "모둠에서 찾기", min: 10, view: <Page title="어긋난 곳은 세 군데 이상이다"><Search /></Page>,
      say: ["이제 우리 모둠이 받은 답에서 찾습니다. 어긋난 곳은 세 군데 이상입니다. 빠짐, 덧붙음, 확인 필요가 적어도 하나씩 있어요.", "먼저 1분은 혼자 밑줄을 칩니다. 그다음 모둠에서 모아 활동지 2번에 적습니다. 문장 번호나 낱말, 어느 칸인지, 까닭을 씁니다. 빠진 것은 문장이 없으니 낱말로 씁니다. 10분입니다.", "(돌면서 한 모둠에 1분씩 묻는다) 이건 빠진 거예요, 덧붙은 거예요?"], expect: [{ q: "두 개만 찾은 모둠", a: "“2번이나 4번처럼 딱 잘라 말한 문장이 있나요? 그걸 누가 세어 봤죠?”" }, { q: "“2번은 맞는 말 같은데요.”(가 주제)", a: "“맞을 수도 있어요. 무엇을 보면 알 수 있을까요?” 답을 말하지 않는다." }],
      tip: [...ANS, "다른 답도 까닭이 있으면 받는다. 예: 라의 1번 축하 인사를 덧붙음으로 본 모둠. “안 할 것에 있나요, 없나요?”로 되묻는다.", "5분과 8분에 도움말이 화면에 저절로 나온다. 길어지면 8분에 끊는다.", "모둠마다 찾는 법이 같다. 빠짐은 카드의 ‘꼭 넣을 것’을 하나씩 짚어 답에 있는지 본다. 덧붙음은 카드의 ‘안 할 것’에 걸리는 문장을 찾는다. 확인 필요는 ‘가장’, ‘모두’, ‘거의’처럼 딱 잘라 말했는데 누가 세어 봤는지 알 수 없는 문장이다.", "확인 필요가 맞는 말인지 틀린 말인지는 오늘 말해 주지 않는다. “무엇을 보면 알 수 있을까요?”까지만 묻는다."] },
    { id: "collect", name: "칠판에 모으기", min: 5, view: <Page title="우리 반이 찾은 것"><Collect /></Page>,
      say: ["찾은 것을 칠판에 모읍니다. 적는 사람이 나와서 우리 모둠 줄의 세 칸에 문장 번호나 낱말을 하나씩 적어 주세요. 한 칸에 하나면 됩니다.", "같은 주제를 고른 모둠은 서로 견주어 보세요. 빈칸이 있는 모둠을 도와줄 사람?"], expect: [{ q: "“앱은 좋은 생각 같은데 왜 빼요?”", a: "“좋은 생각일 수 있죠. 8차시에는 그런 것을 어디에 두었나요?” (따로 적어 두기)" }], tip: ["모둠마다 적는 사람이 나와 칸을 누르고 문장 번호나 낱말을 적는다. 두 모둠씩 동시에 쓸 때는 아래 펜을 쓴다.", "다른 모둠이 “하나 더”를 말하면 [우리 모둠이 적음]을 눌러 [+ 다른 모둠이 보탬]으로 바꾸고 적는다. 파랑, 밑줄, +로 남는다. 다른 칸을 누르면 [우리 모둠이 적음]으로 돌아온다.", "모둠 칸을 누르면 같은 주제의 모둠만 진하게 보인다.", "이 표는 15차시 진행 표의 앞부분이 된다. 다음 주에는 활동지로 본다.", "이 표는 다음 주 화면에 다시 나오지 않는다. 다음 주에는 활동지 2번으로 본다."] },
    { id: "later", name: "지금 알 수 있는 것, 다음 주에 알 것", min: 2, view: <Page title="정말 그런지는 다음 주에 안다"><T size={42}>빠진 것은 채우고 덧붙은 것은 덜어낼 수 있다. <Hi>“정말 그럴까?”는 자료가 있어야 답한다.</Hi><br />자료는 다음 주에 나온다.</T>
<Later /></Page>,
      say: ["답을 맞춰 봅시다. 빠진 것과 덧붙은 것은 지금 알 수 있어요. 부탁한 네 줄과 대어 보면 되니까요. (빠짐, 덧붙음 칸을 눌러 연다)", "확인 필요는 다릅니다. 정말 그런지는 자료가 있어야 알 수 있어요. (확인 필요 칸을 연다) 이 문장이 맞을지 틀릴지 지금 짐작만 해 보세요. 맞을 것 같은 사람? 틀릴 것 같은 사람?", "다음 주에 자료 카드를 열어 보겠습니다."], tip: ["시간이 모자라면 칸을 열지 않고 말로만 한다. “빠짐과 덧붙음은 네 줄과 대어 보면 지금 압니다. 확인 필요는 다음 주에 자료로 봅니다.”", "판정 칸은 잠겨 있다. 가 주제의 문장이 맞는 말로 밝혀진다는 것을 미리 알려 주지 않는다."] },
    { id: "jimin", name: "일주일 뒤의 지민", min: 2, view: <Page title="시험이 끝나고 돌아온 지민" sample><Row gap={56} align="center" style={{ flex: 1 }}><Pic src="memo-restart" alt="저녁 책상에서 작은 메모를 읽으며 펜을 다시 드는 지민" w={700} /><Col gap={34}><T size={42}>4월 19일에 여섯 줄을 남겼다. 시험을 보고 4월 26일에 다시 앉았다. 메모를 읽고 바로 이어 썼다.</T><T size={50} b style={{ textWrap: "balance" }}>AI가 지난 대화를 기억하면 메모는 없어도 될까?</T><Flap id="mem" label="생각한 뒤에 열기" size={40} minH={250}><span>기억하는 기능이 있는 AI도 있다. 하지만 지난 대화의 모든 내용을 담아 두지는 않는다.<br /><small style={{ fontSize: 28 }}>OpenAI 도움말 Memory FAQ, 2026-12-22 확인</small></span></Flap></Col></Row></Page>,
      say: ["이 일은 다음 주에 이어서 합니다. 일주일 뒤에 오늘 한 일이 다 기억날까요?", "지민도 그랬습니다. 보고서를 쓰다가 시험 때문에 일주일을 쉬었어요. 쉬기 전에 메모 여섯 줄을 남겨 두어서, 돌아와서 바로 이어 썼습니다.", "하나 물어볼게요. AI가 지난 대화를 기억해 준다면 이런 메모는 없어도 될까요? (몇 명의 말을 듣고 덮개를 연다)", "우리도 한 주 뒤에 잊습니다. 지금 써 두면 다음 주의 내가 편합니다."], expect: [{ q: "“대화를 다 저장하면 되잖아요.”", a: "“저장해도 되죠. 그런데 다음 주에 그걸 처음부터 다 읽을까요?”" }], tip: ["특정 제품의 설명이므로 “모든 AI가 그렇다”고 말하지 않는다. 이렇게만 말한다. “기억해 주는 AI도 있지만 전부 담아 두지는 않습니다. 무엇을 정했고 왜 그랬는지는 내가 적어 두는 쪽이 확실합니다.”", "시간이 모자라면 질문과 덮개를 빼고 지민의 이야기만 읽는다."] },
    { id: "six", name: "다시 시작 여섯 줄", min: 6, view: <Page title="다음 나에게 남기는 메모"><Six /></Page>,
      say: ["다음 주의 나에게 남기는 메모는 여섯 줄입니다. 지민이 쓴 것을 1분만 봅시다. (모두 열기를 누른다)", "(1분 뒤 지우고 4분 쓰기를 누르고) 이제 우리 모둠 일로 씁니다. 활동지 3번입니다. 모둠 일이지만 메모는 각자 써요. 다음 주에 누가 빠질지 모르니까요.", "①부터 ⑤까지 4분입니다. 짧게, 낱말로 써도 됩니다. ⑥은 다음 화면에서 씁니다."], expect: [{ q: "“③에 쓸 게 없어요.”", a: "“빼기로 한 것이 있죠? 그걸 왜 뺐나요?”" }, { q: "“④와 ⑤가 헷갈려요.”", a: "“④는 확인하지 못한 것, ⑤는 골라야 하는 것이에요.”" }], tip: ["[모두 열기]를 누르면 지민의 것이 나오고 1분이 간다. 한 칸씩 눌러 열어도 된다. [지우고 4분 쓰기]를 누르면 이름만 남고 4분이 시작된다. ⑥은 다음 화면에서 쓴다.", "오늘 한 일로 채우면 이렇게 된다. ① 맡은 주제의 다섯 문장 만들기 ② 네 줄 쓰기, 어긋난 곳 찾기 ③ 덧붙은 것을 빼기로 한 것과 그 까닭 ④ 남은 문제에는 확인 필요에 둔 문장 ⑤ 모둠에서 아직 못 정한 것. 교사 메모에 나 주제의 예시가 있다.", "봐줄 때는 ④ 남은 문제만 본다. ‘확인 필요’에 둔 문장 번호가 적혀 있으면 다음 주에 바로 시작할 수 있다. 빈칸이 있어도 다그치지 않는다."] },
    { id: "exit", name: "나가기 전 한 줄과 다음 시간", min: 2, steps: 2, view: <WriteThen title="여섯째 줄을 쓰고 끝내자" id="x14" sec={60} q={<>⑥ 다음에 가장 먼저 할 일은<br /><Blank w={900} />.</>} note="앉자마자 할 수 있게 쓴다." after={[{ h: "오늘의 한 문장", t: "받은 답은 우리가 부탁한 것과 대어 본다." }, { h: "다음 주", t: "자료 카드가 열린다. 끝낸 모둠은 칠판의 종을 울린다." }]} />,
      say: ["마지막 ⑥번 줄입니다. 다음 주에 자리에 앉자마자 무엇부터 할지 씁니다. 1분입니다.", "‘이어서 하기’라고 쓴 사람은 한 번만 더 고쳐 봅시다. 무엇을 이어서 하나요? 두 명만 읽어 주세요."], expect: [{ q: "“2번 문장이 맞는지 확인하기요.”", a: "“그 문장이면 다음 주에 바로 시작하겠네요.”" }], tip: ["1분이 끝나면 아래 글이 저절로 드러난다. [다음]으로 먼저 열어도 된다.", "활동지는 모둠별로 걷어 교실 파일에 둔다."] },
  ],
  memo: [
    { title: "준비물", items: ["주제별 활동지(가, 나, 다, 라 네 판. 모둠이 고른 주제로 한 사람에 한 장), 펜. 활동지는 접는 선에서 뒤로 접어 나눠 준다.", "6차시 활동지(네 줄)가 있으면 모둠에 한 장씩."] },
    { title: "자리", items: ["시작 전에 모둠으로 앉힌다. 네 명 기본. 세 명이면 확인하는 사람이 적는 일도 한다. 다섯 명이면 확인하는 사람을 두 명 둔다."] },
    { title: "시간이 모자라면", items: ["2장을 빼고 표지에서 바로 역할로 간다. 11장은 말로만 한다. 12장은 질문 부분을 뺀다. 9장이 길어지면 8분에 끊는다. 여섯 줄(13, 14장)은 빼지 않는다. 다음 주가 여기서 시작한다."] },
    { title: "시간이 남으면", items: ["다른 주제의 AI 답을 화면에 띄우고 반이 함께 덧붙은 문장을 찾는다."] },
    { title: "자주 나오는 오해", items: ["“부탁을 잘하면 어긋나지 않는다.” 부탁을 잘 써도 답은 어긋날 수 있다. 그래서 받은 뒤에 대어 본다.", "“확인 필요는 틀린 말이다.” 아직 모르는 말이다. 가 주제에서는 다음 주에 맞는 말로 밝혀진다. 미리 알려 주지 않는다.", "“새 대화를 열면 AI는 아무것도 모른다.” 도구와 설정에 따라 다르다. 그렇게 단정해 말하지 않는다."] },
    { title: "예시 네 줄", items: ["가. 문제: 사서 선생님이 도우미 세울 때를 고르게 돕기 / 기준: 언제, 무엇을 세는지 분명하게 / 안 할 것: 책이나 시설 제안 / 끝나는 기준: 다섯 문장, 질문, 날과 시간, 셀 것 포함", "나. 문제: 우산 없는 학생이 비를 덜 맞게 돕기 / 기준: 학교가 바로 할 수 있게 / 안 할 것: 돈과 시간이 많이 드는 일 / 끝나는 기준: 다섯 문장, 빌리는 곳, 돌려주는 날, 관리하는 사람 포함", "다. 문제: 물건을 누가 가졌는지 부원이 알게 돕기 / 기준: 빌릴 때 바로 적을 수 있게 / 안 할 것: 새 기능, 경쟁 / 끝나는 기준: 다섯 문장, 빌린 사람, 물건, 돌려주는 날 포함", "라. 문제: 신입생이 첫 주에 헤매지 않게 돕기 / 기준: 가장 많이 묻는 것부터 / 안 할 것: 학교 자랑 / 끝나는 기준: 다섯 문장, 1교시 시각, 많이 묻는 것의 답 포함"] },
    { title: "예시 여섯 줄(나 주제)", items: ["① 우산 빌려주기 제안 다섯 문장 ② 네 줄, 어긋난 곳 세 군데 찾기 ③ 앱은 뺀다. 돈과 시간이 많이 든다 ④ 우산이 정말 거의 돌아오는지 모른다 ⑤ 누가 관리할지 ⑥ 4번 문장을 자료와 맞춰 보기"] },
    { title: "결석한 학생", items: ["다음 주 시작 때 모둠의 여섯 줄 한 장을 함께 읽는다. 빈칸을 뒤늦게 채우게 하지 않는다."] },
    { title: "모둠에 한 명씩 말로 묻기(15차시까지 나눠서)", items: ["“이 문장은 왜 ‘확인 필요’에 두었나요?”"] },
    { title: "앉아서 하는 방법", items: ["칠판에 모으기는 모둠이 문장 번호나 낱말을 말하고 교사가 칸을 눌러 적는다. 되말하기 차례도 교사가 누른다."] },
    { title: "출처", items: ["12장의 기억 기능 설명: https://help.openai.com/en/articles/8590148-memory-faq (2026-12-22 직접 확인. 모든 대화의 모든 세부를 담아 두지는 않는다고 적혀 있다). 특정 제품의 설명이므로 “모든 AI가 그렇다”고 말하지 않는다."] },
    { title: "AI를 보여 주고 싶을 때 (선택, 3분)", items: ["학생은 켜지 않고 교사 화면에서만 한다. 한 모둠의 네 줄을 교사 화면의 AI에 넣고 답을 받아, 준비된 답과 견준다. 답이 매번 다르므로 9장까지는 준비된 답으로 한다. 학생 이름은 넣지 않는다."] },
  ],
};
export default lesson;
