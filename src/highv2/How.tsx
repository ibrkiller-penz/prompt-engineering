import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Brief } from "./briefs/types";
import { loadBrief, loadLesson, loadMethod } from "./load";
import { base, lv, unitOf } from "./level";
import type { Method } from "./methods/types";
import type { Lesson } from "./types";
import { Doc } from "./Doc";

type Shots = Record<string, Record<string, string[]>>;
const SH = import.meta.glob<Shots>("../*v2/methods/shots.json", { eager: true, import: "default" });
const shotsOf = () => SH[`${{ high: ".", middle: "../midv2", elementary: "../elemv2" }[lv().id]}/methods/shots.json`] ?? {};

/** 수업 방법. 교사가 수업 전에 읽는 공부 자료: 취지, 방향, 꼭 알 것, 장별 화면과 이끄는 법. 같은 내용의 A4 PDF 는 scripts/make-highv2-how.mjs 로 만든다 */
export default function How() {
  const n = Number(useParams().n);
  const V2 = base(), SHOTS = shotsOf();
  const [d, setD] = useState<{ b: Brief; m: Method; l: Lesson } | null>();
  useEffect(() => {
    let ok = true; setD(undefined); document.title = `수업 방법 ${n}차시`; if (!location.hash) scrollTo(0, 0);
    Promise.all([loadBrief(n), loadMethod(n), loadLesson(n)]).then(([b, m, l]) => ok && setD(b && m && l ? { b, m, l } : null), () => ok && setD(null));
    return () => { ok = false; };
  }, [n]);
  if (d === undefined) return <p className="hs-wait">불러오는 중</p>;
  if (d === null) return <p className="hs-wait">수업 방법을 열지 못했다. <Link to={V2}>차시 목록으로</Link></p>;
  const { b, m, l } = d, u = unitOf(n), nn = String(n).padStart(2, "0");
  let t = 0;
  return (
    <Doc nav={<><Link to={V2}>차시 목록</Link>{n > 1 && <Link to={`${V2}/${n - 1}/how`}>{n - 1}차시</Link>}{n < 16 && <Link to={`${V2}/${n + 1}/how`}>{n + 1}차시</Link>}<Link to={`${V2}/guide`}>수업 안내</Link><Link to={`${V2}/${n}/script`}>교사 대본</Link><Link to={`${V2}/${n}/sheet`}>활동지</Link><Link to={`${V2}/${n}`}>수업 열기</Link><a className="hw-pdf" href={`${lv().pdf}/${nn}.pdf`} download={`${lv().short}_수업방법_${nn}차시.pdf`}>A4 PDF 내려받기</a></>}
      toc={[{ id: "why", t: "수업 취지" }, { id: "way", t: "수업 방향" }, { id: "know", t: "이것만 알면 된다" }, { id: "qa", t: "학생이 물으면" }, { id: "good", t: "잘된 수업의 모습" }, { id: "flow", t: `${lv().min}분의 흐름` }, { id: "words", t: "어려운 말 풀이" }, ...l.slides.map((s, i) => ({ id: `s${i + 1}`, sub: true, t: <><b>{i + 1}</b>{s.name}</> }))]}>
      <h1><small>수업 방법, {lv().name} 선생님 공부용</small>{n}차시 {lv().lessons[n - 1].title}</h1>
      <p className="hr-one">{b.one}</p>
      <div className="hd-two">
        <section id="why"><h2>수업 취지</h2>{m.why.map((x) => <p key={x}>{x}</p>)}<h3>{u.n}단원 ‘{u.name}’에서 이 시간의 자리</h3><p>{lv().unitWhy[u.n]}</p><p>{m.link}</p></section>
        <section id="way"><h2>수업 방향</h2>{m.way.map((x) => <div key={x.h}><h3>{x.h}</h3><p>{x.p}</p></div>)}</section>
      </div>
      <div className="hd-two">
        <section id="know"><h2>이것만 알면 된다</h2>{b.know.map((x) => <div key={x.h}><h3>{x.h}</h3><p>{x.p}</p></div>)}</section>
        <section id="qa"><h2>학생이 물으면 이렇게 답한다</h2>{b.qa.map((x) => <div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>)}</section>
      </div>
      <div className="hd-two">
        <div><section id="good"><h2>이런 모습이 보이면 잘된 수업이다</h2><ul>{m.good.map((x) => <li key={x}>{x}</li>)}</ul></section>
          <section id="flow"><h2>{lv().min}분은 이렇게 흐른다</h2><ul>{b.flow.map((x) => <li key={x}>{x}</li>)}</ul></section></div>
        <div><section id="words"><h2>어려운 말 풀이</h2><dl className="hw-words">{b.words.map((x) => <div key={x.w}><dt>{x.w}</dt><dd>{x.m}</dd></div>)}</dl></section>
          <section><h2>몰라도 괜찮다</h2><p>{b.skip}</p></section></div>
      </div>
      <section className="hw-slides"><h2>장마다 이렇게 수업한다</h2>
        {l.slides.map((s, i) => { const from = t; t += s.min; const x = m.slides[s.id]; const pics = SHOTS[n]?.[s.id] ?? []; return (
          <article key={s.id} id={`s${i + 1}`}>
            <h3><b>{i + 1}</b>{s.name}<em>{from}~{t}분</em></h3>
            <div className={"hw-pics" + (pics.length > 1 ? " two" : "")}>{pics.map((p, j) => <figure key={p}><img src={`${lv().img}/how/${p}.jpg`} alt={`${i + 1}장 화면${j ? ", 다음 모습" : ""}`} width={960} height={503} />{j > 0 && <figcaption>{s.id === "cover" ? "[다음]을 누르면" : p.endsWith("c") ? "한 번 더 누르면 나오는 닫는 물음" : "덮개나 답을 연 모습"}</figcaption>}</figure>)}</div>
            <div className="hw-txt">
              {x && <dl><dt>왜 하나</dt><dd>{x.why}</dd><dt>이렇게 이끈다</dt><dd>{x.how}</dd>{x.next && <><dt>살필 것</dt><dd>{x.next}</dd></>}</dl>}
              <div className="hw-say"><h4>이렇게 말한다</h4>{s.say.map((y, j) => <p key={j}>{y}</p>)}</div>
              {!!s.expect?.length && <div className="hw-ex"><h4>학생이 이렇게 하면</h4>{s.expect.map((y, j) => <p key={j}><b>{y.q}</b> {y.a}</p>)}</div>}
              {!!s.tip?.length && <div className="hw-tip"><h4>조작, 정답, 봐줄 기준</h4><ul>{s.tip.map((y, j) => <li key={j}>{y}</li>)}</ul></div>}
            </div>
          </article>); })}
      </section>
      <section className="hw-memo"><h2>교사 메모</h2><div className="hd-two">{l.memo.map((y) => <div key={y.title}><h3>{y.title}</h3><ul>{y.items.map((z, j) => <li key={j}>{z}</li>)}</ul></div>)}</div></section>
    </Doc>
  );
}
