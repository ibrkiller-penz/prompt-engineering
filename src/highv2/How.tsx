import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Brief } from "./briefs/types";
import { loadBrief, loadLesson, loadMethod } from "./load";
import { LESSONS, unitOf } from "./meta";
import shots from "./methods/shots.json";
import { UNIT_WHY, type Method } from "./methods/types";
import type { Lesson } from "./types";
import "./hv2.css";

const V2 = "/prompt/high/v2";
const SHOTS = shots as Record<string, Record<string, string[]>>;

/** 수업 방법. 교사가 수업 전에 읽는 공부 자료: 취지, 방향, 꼭 알 것, 장별 화면과 이끄는 법. 같은 내용의 A4 PDF 는 scripts/make-highv2-how.mjs 로 만든다 */
export default function How() {
  const n = Number(useParams().n);
  const [d, setD] = useState<{ b: Brief; m: Method; l: Lesson } | null>();
  useEffect(() => {
    let ok = true; setD(undefined); document.title = `수업 방법 ${n}차시`; scrollTo(0, 0);
    Promise.all([loadBrief(n), loadMethod(n), loadLesson(n)]).then(([b, m, l]) => ok && setD(b && m && l ? { b, m, l } : null), () => ok && setD(null));
    return () => { ok = false; };
  }, [n]);
  if (d === undefined) return <p className="hs-wait">불러오는 중</p>;
  if (d === null) return <p className="hs-wait">수업 방법을 열지 못했다. <Link to={V2}>차시 목록으로</Link></p>;
  const { b, m, l } = d, u = unitOf(n), nn = String(n).padStart(2, "0");
  let t = 0;
  return (
    <div className="hc hr hw">
      <nav className="no-print"><Link to={V2}>차시 목록</Link>{n > 1 && <Link to={`${V2}/${n - 1}/how`}>{n - 1}차시</Link>}{n < 16 && <Link to={`${V2}/${n + 1}/how`}>{n + 1}차시</Link>}<Link to={`${V2}/${n}/script`}>교사 대본</Link><Link to={`${V2}/${n}/sheet`}>활동지</Link><Link to={`${V2}/${n}`}>수업 열기</Link><a className="hw-pdf" href={`/pdf/high-v2/${nn}.pdf`} download={`수업방법_${nn}차시.pdf`}>A4 PDF 내려받기</a></nav>
      <h1><small>수업 방법, 선생님 공부용</small>{n}차시 {LESSONS[n - 1].title}</h1>
      <p className="hr-one">{b.one}</p>
      <section><h2>수업 취지</h2>{m.why.map((x) => <p key={x}>{x}</p>)}<h3>{u.n}단원 ‘{u.name}’에서 이 시간의 자리</h3><p>{UNIT_WHY[u.n]}</p><p>{m.link}</p></section>
      <section><h2>수업 방향</h2>{m.way.map((x) => <div key={x.h}><h3>{x.h}</h3><p>{x.p}</p></div>)}</section>
      <section><h2>이것만 알면 된다</h2>{b.know.map((x) => <div key={x.h}><h3>{x.h}</h3><p>{x.p}</p></div>)}</section>
      <section><h2>학생이 물으면 이렇게 답한다</h2>{b.qa.map((x) => <div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>)}</section>
      <section><h2>이런 모습이 보이면 잘된 수업이다</h2><ul>{m.good.map((x) => <li key={x}>{x}</li>)}</ul></section>
      {b.words.length > 0 && <section><h2>어려운 말 풀이</h2><dl className="hw-words">{b.words.map((x) => <div key={x.w}><dt>{x.w}</dt><dd>{x.m}</dd></div>)}</dl></section>}
      <section><h2>몰라도 괜찮다</h2><p>{b.skip}</p></section>
      <section><h2>50분은 이렇게 흐른다</h2><ul>{b.flow.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="hw-slides"><h2>화면마다 이렇게 이끈다</h2>
        {l.slides.map((s, i) => { const from = t; t += s.min; const x = m.slides[s.id]; const pics = SHOTS[n]?.[s.id] ?? []; return (
          <article key={s.id} className={pics.length > 1 ? "two" : ""}>
            <h3><b>{i + 1}</b>{s.name}<em>{from}~{t}분</em></h3>
            <div className="hw-pics">{pics.map((p, j) => <figure key={p}><img src={`/img/high-v2/how/${p}.jpg`} alt={`${i + 1}장 화면${j ? ", 다음 모습" : ""}`} width={960} height={503} />{j > 0 && <figcaption>{s.id === "cover" ? "[다음]을 누르면" : "덮개나 답을 연 모습"}</figcaption>}</figure>)}</div>
            {x && <dl><dt>왜 하나</dt><dd>{x.why}</dd><dt>이렇게 이끈다</dt><dd>{x.how}</dd>{x.next && <><dt>살필 것</dt><dd>{x.next}</dd></>}</dl>}
          </article>); })}
      </section>
    </div>
  );
}
