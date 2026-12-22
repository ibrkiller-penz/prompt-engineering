import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LESSONS, UNITS } from "./meta";
import { clearClass, getClasses, setClass, setClasses, useClass } from "./store";
import "./hv2.css";

export default function Home() {
  const klass = useClass(); const classes = getClasses();
  const [name, setName] = useState("");
  useEffect(() => { document.title = "다시 묻는 AI 교실 고등 v2: 전자칠판 16차시"; }, []);
  const add = () => { const c = name.trim().slice(0, 12); if (!c) return; if (!classes.includes(c)) setClasses([...classes, c]); setClass(c); setName(""); };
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
          <form onSubmit={(e) => { e.preventDefault(); add(); }}><input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 2-3" aria-label="더할 반 이름" maxLength={12} /><button type="submit">반 더하기</button></form></div>
        <p>투표 수와 모둠 주제는 이 컴퓨터에 반마다 따로 남는다. 학생 이름은 넣지 않는다. <button type="button" className="hh-del" onClick={() => { if (confirm(`${klass}의 기록을 모두 지울까요? 되돌릴 수 없습니다.`)) clearClass(); }}>{klass} 기록 지우기</button></p>
      </section>
      {UNITS.map((u) => <section key={u.n} className="hh-unit" style={{ ["--unit" as string]: u.color }}>
        <div className="hh-u"><h2>{u.name}</h2><p>{u.ask}</p></div>
        <ol>{LESSONS.slice((u.n - 1) * 4, u.n * 4).map((l) => <li key={l.n}>
          <Link className="hh-go" to={`/prompt/high/v2/${l.n}`}><b>{l.n}</b><span><strong>{l.title}</strong><em>{l.act}</em></span></Link>
          <div><Link to={`/prompt/high/v2/${l.n}/script`}>교사 대본</Link><Link to={`/prompt/high/v2/${l.n}/sheet`}>활동지</Link></div>
        </li>)}</ol>
      </section>)}
    </div>
  );
}
