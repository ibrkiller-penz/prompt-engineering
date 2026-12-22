import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Brief } from "./briefs/types";
import { loadBrief } from "./load";
import { LESSONS } from "./meta";
import "./hv2.css";

/** 선생님 먼저 읽기. 배경지식 없이도 수업할 수 있게 수업 전 5분에 읽는 쪽 */
export default function Read() {
  const n = Number(useParams().n);
  const [b, setB] = useState<Brief | null>();
  useEffect(() => { let ok = true; setB(undefined); loadBrief(n).then((x) => ok && setB(x ?? null), () => ok && setB(null)); document.title = `선생님 먼저 읽기 ${n}차시`; scrollTo(0, 0); return () => { ok = false; }; }, [n]);
  if (b === undefined) return <p className="hs-wait">불러오는 중</p>;
  if (b === null) return <p className="hs-wait">쉬운 설명을 열지 못했다. <Link to="/prompt/high/v2">차시 목록으로</Link></p>;
  return (
    <div className="hc hr">
      <nav className="no-print"><Link to="/prompt/high/v2">차시 목록</Link>{n > 1 && <Link to={`/prompt/high/v2/${n - 1}/read`}>{n - 1}차시</Link>}{n < 16 && <Link to={`/prompt/high/v2/${n + 1}/read`}>{n + 1}차시</Link>}<Link to={`/prompt/high/v2/${n}/script`}>교사 대본</Link><Link to={`/prompt/high/v2/${n}/sheet`}>활동지</Link><Link to={`/prompt/high/v2/${n}`}>수업 열기</Link><button type="button" onClick={() => print()}>인쇄</button></nav>
      <h1>{n}차시 {LESSONS[n - 1].title}</h1>
      <p className="hr-one">{b.one}</p>
      <section><h2>이것만 알면 된다</h2>{b.know.map((x) => <div key={x.h}><h3>{x.h}</h3><p>{x.p}</p></div>)}</section>
      <section><h2>수업은 이렇게 흐른다</h2><ul>{b.flow.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section><h2>학생이 물으면 이렇게 답한다</h2>{b.qa.map((x) => <div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>)}</section>
      {b.words.length > 0 && <section><h2>어려운 말 풀이</h2><dl>{b.words.map((x) => <div key={x.w}><dt>{x.w}</dt><dd>{x.m}</dd></div>)}</dl></section>}
      <section><h2>몰라도 괜찮다</h2><p>{b.skip}</p></section>
    </div>
  );
}
