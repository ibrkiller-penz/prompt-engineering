import { useEffect, useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LESSONS, UNITS } from "./meta";
import { Icon, type IconName } from "./icons";
import { Btn } from "./kit";
import { clearClass, getClasses, setClass, setClasses, useClass, useSaved } from "./store";
import "./hv2.css";

const V2 = "/prompt/high/v2";
const small = () => innerWidth < 900;
export default function Home() {
  const [phone, setPhone] = useState(small);
  useEffect(() => { const f = () => setPhone(small()); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  return phone ? <Phone /> : <Board />;
}

const OPEN: { id: string; name: string; ic: IconName; tag?: string; say?: string }[] = [{ id: "", name: "수업", ic: "board" }, { id: "/read", name: "먼저 읽기", ic: "book", tag: "읽기", say: "선생님 먼저 읽기(5분). 읽을 차시를 누르세요" }, { id: "/script", name: "대본", ic: "memo", tag: "대본", say: "교사 대본. 볼 차시를 누르세요" }, { id: "/sheet", name: "활동지", ic: "print", tag: "활동지", say: "활동지. 인쇄할 차시를 누르세요" }];
/** 닫는 따옴표 바로 뒤에서 줄이 갈리지 않게 */
const glue = (t: string) => t.replace(/”(?=\S)/g, "”\u2060");
/** 전자칠판 첫 화면. 수업 화면과 같은 1920×1080 무대를 쓴다 */
function Board() {
  const klass = useClass(); const classes = getClasses();
  const [last] = useSaved<number>("last", 0);
  const [open, setOpen] = useState("");
  const mode = OPEN.find((o) => o.id === open)!;
  const [panel, setPanel] = useState(false);
  const [name, setName] = useState(""); const [sure, setSure] = useState(false);
  const [k, setK] = useState(1);
  useLayoutEffect(() => { const f = () => setK(Math.min(innerWidth / 1920, innerHeight / 1080)); f(); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  useEffect(() => { document.title = "다시 묻는 AI 교실 고등 v2: 전자칠판 16차시"; }, []);
  useEffect(() => { setSure(false); }, [klass, panel]);
  const add = () => { const c = name.trim().slice(0, 8); if (!c) return; if (!classes.includes(c)) setClasses([...classes, c]); setClass(c); setName(""); setPanel(false); };
  const full = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); };
  return (
    <div className="hv-root">
      <div className="hv-stage" style={{ transform: `translate(-50%,-50%) scale(${k})` }}>
        <main className="hv-screen hb">
          <header className={"hb-top" + (mode.say ? " pick" : "")}><h1>{mode.say ?? <>첫 결과는 시작이다<small>고등학교 AI 수업 16차시</small></>}</h1>
            <button type="button" className="hb-class" aria-expanded={panel} onClick={() => setPanel(!panel)}>{klass}<small>반 바꾸기</small></button></header>
          <div className="hb-grid">{UNITS.map((u) => <section key={u.n} className="hb-unit" style={{ ["--unit" as string]: u.color }}>
            <header><h2>{u.name}</h2><p>{u.ask}</p></header>
            {LESSONS.slice((u.n - 1) * 4, u.n * 4).map((l) => <Link key={l.n} draggable={false} onContextMenu={(e) => e.preventDefault()} className={"hb-card" + (last === l.n ? " last" : "")} to={`${V2}/${l.n}${open}`} aria-label={`${l.n}차시 ${l.title}${last === l.n ? ", 지난번에 연 차시" : ""}`}>
              <b>{l.n}{mode.tag ? <em>{mode.tag}</em> : last === l.n && <em>지난번</em>}</b><span>{glue(l.title)}</span></Link>)}
          </section>)}</div>
        </main>
        {panel && <><div className="hb-shade" onClick={() => setPanel(false)} /><div className="hv-panel hb-panel"><h3>어느 반 수업인가요?</h3>
          <div className="hv-wrap">{classes.map((c) => <Btn key={c} on={c === klass} onClick={() => { setClass(c); setPanel(false); }}>{c}</Btn>)}</div>
          <form onSubmit={(e) => { e.preventDefault(); add(); }}><input value={name} onChange={(e) => setName(e.target.value)} placeholder="새 반 이름 (예: 2-3)" aria-label="더할 반 이름" maxLength={8} /><Btn kind="fill" onClick={add}>반 더하기</Btn></form>
          <p>투표 수와 모둠 주제는 이 컴퓨터에 반마다 따로 남는다. 학생 이름은 넣지 않는다.</p>
          <div className="hv-wrap">{sure ? <><Btn kind="red" onClick={() => { clearClass(); setSure(false); }}>기록만 지운다</Btn>{classes.length > 1 && <Btn kind="red" onClick={() => { const rest = classes.filter((c) => c !== klass); clearClass(); setClasses(rest); setClass(rest[0]); setSure(false); }}>{klass}까지 뺀다</Btn>}<Btn onClick={() => setSure(false)}>그만두기</Btn></> : <Btn onClick={() => setSure(true)}>{klass} 지우기</Btn>}</div>
        </div></>}
        <footer className="hv-ledge hb-ledge">
          <div className="hv-tools"><p>차시를 누르면 열 것</p>{OPEN.map((o) => <button key={o.id} type="button" className={open === o.id ? "on" : ""} aria-pressed={open === o.id} onClick={() => setOpen(o.id)}><Icon n={o.ic} /><span>{o.name}</span></button>)}</div>
          <div className="hv-tools"><Link to={`${V2}/guide`}><Icon n="info" /><span>수업 안내</span></Link><a href={`${V2}/sheets`} target="_blank" rel="noreferrer"><Icon n="print" /><span>모두 인쇄</span></a><Link to="/prompt/high"><Icon n="old" /><span>지난 자료</span></Link><button type="button" onClick={full}><Icon n="full" /><span>전체 화면</span></button></div>
        </footer>
      </div>
    </div>
  );
}

/** 휴대폰에서는 아래로 넘겨 보는 목록 */
function Phone() {
  const klass = useClass(); const classes = getClasses();
  const [name, setName] = useState("");
  useEffect(() => { document.title = "다시 묻는 AI 교실 고등 v2: 전자칠판 16차시"; }, []);
  const add = () => { const c = name.trim().slice(0, 8); if (!c) return; if (!classes.includes(c)) setClasses([...classes, c]); setClass(c); setName(""); };
  return (
    <div className="hh">
      <header className="hh-top"><div>
        <p>다시 묻는 AI 교실, 고등학교 v2</p>
        <h1>첫 결과는 시작이다</h1>
        <p className="hh-lead">AI가 준 첫 결과를 그대로 내지 않고, 뜻을 맞추고 사실을 따져서, 내가 설명할 수 있는 결과로 끝낸다. 일주일에 한 시간, 열여섯 번. 학생 기기 없이 전자칠판과 활동지로 수업한다.</p>
        <p className="hh-links"><Link to="/prompt/high/v2/guide">수업 안내</Link><a href="/prompt/high/v2/sheets">활동지 모두 인쇄</a><Link to="/prompt/high">혼자 읽는 13차시(v1)</Link></p>
      </div><img src="/img/high-v2/asked-question.webp" alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} /></header>
      <section className="hh-class"><h2>어느 반 수업인가요?</h2>
        <div>{classes.map((c) => <button key={c} type="button" aria-pressed={c === klass} onClick={() => setClass(c)}>{c}</button>)}
          <form onSubmit={(e) => { e.preventDefault(); add(); }}><input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 2-3" aria-label="더할 반 이름" maxLength={8} /><button type="submit">반 더하기</button></form></div>
        <p>투표 수와 모둠 주제는 이 컴퓨터에 반마다 따로 남는다. 학생 이름은 넣지 않는다. <button type="button" className="hh-del" onClick={() => { if (confirm(`${klass}의 기록을 모두 지울까요? 되돌릴 수 없습니다.`)) clearClass(); }}>{klass} 기록 지우기</button></p>
      </section>
      {UNITS.map((u) => <section key={u.n} className="hh-unit" style={{ ["--unit" as string]: u.color }}>
        <div className="hh-u"><h2>{u.name}</h2><p>{u.ask}</p></div>
        <ol>{LESSONS.slice((u.n - 1) * 4, u.n * 4).map((l) => <li key={l.n}>
          <Link className="hh-go" to={`/prompt/high/v2/${l.n}`}><b>{l.n}</b><span><strong>{l.title}</strong><em>{l.act}</em></span></Link>
          <div><Link to={`/prompt/high/v2/${l.n}/read`}>먼저 읽기</Link><Link to={`/prompt/high/v2/${l.n}/script`}>교사 대본</Link><Link to={`/prompt/high/v2/${l.n}/sheet`}>활동지</Link></div>
        </li>)}</ol>
      </section>)}
    </div>
  );
}
