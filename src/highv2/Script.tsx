import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { channel } from "./Deck";
import { loadLesson } from "./load";
import { LESSONS } from "./meta";
import type { Lesson } from "./types";
import "./hv2.css";

/** 교사 대본. 칠판 화면과 같은 컴퓨터에서 열면 지금 장을 따라간다. 인쇄해서 써도 된다 */
export default function Script() {
  const n = Number(useParams().n);
  const [l, setL] = useState<Lesson | null>();
  const [at, setAt] = useState<{ i: number; step: number } | null>(null);
  const bc = useRef<BroadcastChannel | null>(null);
  useEffect(() => { let ok = true; loadLesson(n).then((x) => ok && setL(x ?? null), () => ok && setL(null)); document.title = `교사 대본 ${n}차시`; return () => { ok = false; }; }, [n]);
  useEffect(() => { if (typeof BroadcastChannel === "undefined") return; const c = new BroadcastChannel(channel(n)); bc.current = c; c.onmessage = (e) => { if (typeof e.data?.i === "number") setAt(e.data); }; c.postMessage("hello"); return () => c.close(); }, [n]);
  useEffect(() => { if (at) document.getElementById(`s${at.i}`)?.scrollIntoView({ block: "start", behavior: "smooth" }); }, [at?.i, l]); // eslint-disable-line
  if (l === undefined) return <p className="hs-wait">불러오는 중</p>;
  if (l === null) return <p className="hs-wait">대본을 열지 못했다. <Link to="/prompt/high/v2">차시 목록으로</Link></p>;
  let t = 0;
  return (
    <div className="hc">
      <nav className="no-print"><Link to="/prompt/high/v2">차시 목록</Link><Link to={`/prompt/high/v2/${n}/read`}>먼저 읽기</Link>{at ? <><button type="button" onClick={() => bc.current?.postMessage("prev")}>◀ 이전</button><b>{at.i + 1} / {l.slides.length}</b><button type="button" onClick={() => bc.current?.postMessage("next")}>다음 ▶</button></> : <span>칠판 화면을 열면 지금 장을 따라간다</span>}<button type="button" onClick={() => print()}>인쇄</button></nav>
      <h1>{n}차시 {LESSONS[n - 1].title}</h1><p>오늘의 질문: {LESSONS[n - 1].ask}</p>
      {l.slides.map((s, i) => { const from = t; t += s.min; return (
        <section key={s.id} id={`s${i}`} className={at?.i === i ? "now" : ""}>
          <h2><button type="button" onClick={() => bc.current?.postMessage({ go: i })}>{i + 1}. {s.name}</button><em>{from}~{t}분</em></h2>
          {s.say.map((x, j) => <p key={j} className="say">{x}</p>)}
          {s.expect?.map((x, j) => <p key={j} className="ex"><b>{x.q}</b> {x.a}</p>)}
          {!!s.tip?.length && <ul>{s.tip.map((x, j) => <li key={j}>{x}</li>)}</ul>}
        </section>); })}
      {l.memo.map((m) => <section key={m.title} className="memo"><h2>{m.title}</h2><ul>{m.items.map((x, j) => <li key={j}>{x}</li>)}</ul></section>)}
    </div>
  );
}
