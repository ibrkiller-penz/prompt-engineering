import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Icon, type IconName } from "./icons";
import { Btn, Counter } from "./kit";
import { loadLesson } from "./load";
import { LESSONS, unitOf } from "./meta";
import { SlideCtx, getClasses, getMem, resetSlide, setClass, setMem, useClass, useSaved, useVersion } from "./store";
import type { Lesson } from "./types";
import "./hv2.css";

export const channel = (n: number) => `hv2-${n}`;
type Stroke = { c: string; w: number; m?: 1; p: [number, number][] };
// 수업 중에 인터넷이 끊겨도 그림이 나오게, 화면이 뜬 뒤 모두 미리 받아 둔다
const PICS = ["jimin-first-smile", "word-chain", "app-queue", "long-script", "taeo-blank-note", "back-to-back", "too-many-leaflets", "empty-book", "leftover-scale", "two-at-table", "name-line", "small-fridge", "memo-restart", "asked-question"].map((x) => `/img/high-v2/${x}.webp`).concat(["brick-level", "lesson-04", "lesson-05", "lesson-12"].map((x) => `/img/prompt/${x}.webp`));
const keep: HTMLImageElement[] = [];
const PENS = [{ c: "#c93a22", n: "빨강" }, { c: "#1f66a8", n: "파랑" }, { c: "#1d2b24", n: "검정" }, { c: "#1b7355", n: "초록" }];
const MARKS = [{ c: "#ffc400", n: "노랑" }, { c: "#5fd35a", n: "연두" }, { c: "#ff6fa5", n: "분홍" }, { c: "#4db4ff", n: "하늘" }];

/** 도구줄을 뺀 수업 화면 높이. hv2.css 의 --bar 와 함께 바꾼다 */
const H = 1006;
type Tool = "" | "pen" | "mark" | "erase";
const MODES: [Tool, IconName, string][] = [["", "hand", "선택"], ["pen", "pen", "펜"], ["mark", "mark", "형광펜"], ["erase", "erase", "지우개"]];

export default function Deck() {
  const n = Number(useParams().n);
  const [lesson, setLesson] = useState<Lesson | null>();
  useEffect(() => { let ok = true; setLesson(undefined); loadLesson(n).then((l) => ok && setLesson(l ?? null), () => ok && setLesson(null)); return () => { ok = false; }; }, [n]);
  useEffect(() => { document.title = `${n}차시 ${LESSONS[n - 1]?.title ?? ""}`; }, [n]);
  if (lesson === undefined) return <p className="hv-msg">불러오는 중</p>;
  if (lesson === null) return <p className="hv-msg">이 차시를 열지 못했다. 인터넷 연결을 확인하고 새로 고친다. <Link to="/prompt/high/v2">차시 목록으로</Link></p>;
  return <Player key={n} lesson={lesson} />;
}

function Player({ lesson }: { lesson: Lesson }) {
  const { n, slides } = lesson;
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  useVersion(); const klass = useClass();
  const i = Math.min(slides.length - 1, Math.max(0, (Number(sp.get("s")) || 1) - 1));
  const s = slides[i], total = s.steps ?? 0;
  const sk = (k: number) => `step:${n}:${slides[k].id}`;
  useState(() => { const q = Number(sp.get("step")); if (q) setTimeout(() => setMem(sk(i), q)); });
  const step = Math.min(total, getMem<number>(sk(i), 0));
  // 주소가 바뀌기 전에 또 눌러도 한 장씩 정확히 넘어가게, 지금 장 번호를 바로 적어 둔다
  const cur = useRef(i);
  useEffect(() => { cur.current = i; }, [i]);
  const go = useCallback((k: number) => { if (k >= 0 && k < slides.length) { cur.current = k; setSp({ s: String(k + 1) }, { replace: true }); } }, [slides.length, setSp]);
  const next = useCallback(() => { const k = cur.current, st = getMem<number>(sk(k), 0); if (st < (slides[k].steps ?? 0)) setMem(sk(k), st + 1); else go(k + 1); }, [go]); // eslint-disable-line
  const prev = useCallback(() => { const k = cur.current, st = getMem<number>(sk(k), 0); if (st > 0) setMem(sk(k), st - 1); else go(k - 1); }, [go]); // eslint-disable-line

  const [k, setK] = useState(1);
  useLayoutEffect(() => { const f = () => setK(Math.min(innerWidth / 1920, innerHeight / 1080)); f(); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);
  const [panel, setPanel] = useState<null | "toc" | "pick" | "more">(null);
  const [tool, setTool] = useState<Tool>("");
  const [ci, setCi] = useState({ pen: 0, mark: 0 });
  const kind = tool === "mark" ? "mark" : "pen", colors = kind === "mark" ? MARKS : PENS, color = colors[ci[kind]].c;
  const [hide, setHide] = useState(false);
  const toggle = (p: typeof panel) => setPanel((x) => (x === p ? null : p));
  const full = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.().catch(() => {}); };

  // 교사 화면과 맞추기
  const bc = useRef<BroadcastChannel | null>(null);
  const pos = useRef({ i, step }); pos.current = { i, step };
  const fn = useRef({ next, prev, go }); fn.current = { next, prev, go };
  useEffect(() => { if (typeof BroadcastChannel === "undefined") return; const c = new BroadcastChannel(channel(n)); bc.current = c; c.onmessage = (e) => { const m = e.data; if (m === "hello") c.postMessage(pos.current); else if (m === "next") fn.current.next(); else if (m === "prev") fn.current.prev(); else if (typeof m?.go === "number") fn.current.go(m.go); }; return () => c.close(); }, [n]);
  useEffect(() => { bc.current?.postMessage({ i, step }); }, [i, step]);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/^(TEXTAREA|INPUT|SELECT)$/.test(t.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === "Escape") { setPanel(null); setTool(""); setHide(false); }
      else if (e.key === " " && !t.closest(".hv-screen, .hv-panel")) { e.preventDefault(); next(); }
      else if (e.code === "KeyB" || e.key === ".") setHide((x) => !x);
      else if (e.code === "KeyF") full();
    };
    addEventListener("keydown", f); return () => removeEventListener("keydown", f);
  }, [next, prev]);
  // 펜을 켠 채 넘기면 다음 장의 단추가 눌리지 않으므로 [선택]으로 돌아온다
  useEffect(() => { setPanel(null); setTool(""); }, [i]);
  // 첫 화면에서 이 반이 지난번에 연 차시를 알려 준다
  const [, setLast] = useSaved<number>("last", 0);
  useEffect(() => { setLast(n); }, [n, klass]); // eslint-disable-line

  useEffect(() => { if (keep.length) return; const t = setTimeout(() => { for (const p of PICS) { const im = new Image(); im.src = p; keep.push(im); } }, 1500); return () => clearTimeout(t); }, []);

  const u = unitOf(n);
  const inkKey = `ink:${n}:${s.id}`;
  const ink = getMem<Stroke[]>(inkKey, []);
  // 판서 지움도 한 획으로 쌓아서 [되돌리기]로 살릴 수 있다
  const blank = !ink.length || ink[ink.length - 1].c === "clear";
  const wipe = () => { if (!blank) setMem(inkKey, [...ink, { c: "clear", w: 0, p: [] }]); };
  const first = i === 0 && step === 0, end = i === slides.length - 1 && step === total;
  const done = slides.slice(0, i).reduce((a, x) => a + x.min, 0);
  return (
    <div className="hv-root" style={{ ["--unit" as string]: u.color }}>
      <div className="hv-stage" style={{ transform: `translate(-50%,-50%) scale(${k})` }} data-slide={s.id} data-step={step} data-steps={total}>
        <SlideCtx.Provider value={{ lesson: n, slide: s.id, step }}>
          <main className="hv-screen" key={s.id + klass}>{s.view}</main>
          <Ink k={inkKey} tool={tool} color={color} />
          {hide && <button type="button" className="hv-hide" onClick={() => setHide(false)}>화면을 가렸다. 누르면 다시 보인다.</button>}
          {panel && <div className="hv-away" onPointerDown={() => setPanel(null)} />}
          {panel === "toc" && <div className="hv-panel toc"><div className="hv-toc-h"><h3>{n}차시 {LESSONS[n - 1].title}</h3><Btn onClick={() => nav("/prompt/high/v2")}>다른 차시 고르기</Btn></div><ol>{slides.map((x, j) => <li key={x.id}><button type="button" aria-current={j === i} onClick={() => { go(j); setPanel(null); }}><b>{j + 1}</b>{x.name}<em>{x.min}분</em></button></li>)}</ol></div>}
          {panel === "pick" && <PickPanel />}
          {panel === "more" && <div className="hv-panel more"><h3>어느 반 수업인가요?</h3>
            <div className="hv-wrap">{getClasses().map((c) => <Btn key={c} on={c === klass} onClick={() => { setClass(c); setPanel(null); }}>{c}</Btn>)}</div>
            <p>반을 바꾸면 이 시간에 쓴 글씨와 고른 것이 지워진다. 투표 수와 모둠 주제는 반마다 남는다.</p></div>}
        </SlideCtx.Provider>
        <footer className="hv-ledge" onClick={() => (document.activeElement as HTMLElement | null)?.blur()}>
          <div className="hv-nav"><button type="button" aria-label="이전" onClick={prev} disabled={first}>◀</button><button type="button" aria-label="다음" className="go" onClick={next} disabled={end}>▶</button></div>
          <button type="button" className="hv-where" aria-label={`목차. 지금 ${i + 1}장 ${s.name}`} aria-expanded={panel === "toc"} onClick={() => toggle("toc")}><span>목차</span><b>{i + 1} / {slides.length}</b><i aria-hidden><u style={{ width: `${((done + s.min) / 50) * 100}%` }} /></i></button>
          <div className="hv-tools">
            {MODES.map(([m, ic, l]) => <button key={l} type="button" className={tool === m ? "on" : ""} aria-pressed={tool === m} onClick={() => { setTool(m); setPanel(null); }}><Icon n={ic} /><span>{l}</span></button>)}
            <div className="hv-slot"><button type="button" className="hv-how" style={{ visibility: tool === "pen" || tool === "mark" ? "hidden" : undefined }} onClick={() => window.open(`/prompt/high/v2/${n}/how${i ? `#s${i + 1}` : ""}`, `hv2how${n}`)}><Icon n="book" /><span>수업 방법</span></button><div className={"hv-colors" + (tool === "pen" || tool === "mark" ? "" : " off")}>{colors.map((p, j) => <button key={p.c} type="button" aria-pressed={ci[kind] === j} aria-label={`${p.n}색`} onClick={() => setCi({ ...ci, [kind]: j })}><i style={{ background: p.c }} /></button>)}</div></div>
            <button type="button" disabled={!ink.length} onClick={() => setMem(inkKey, ink.slice(0, -1))}><Icon n="undo" /><span>되돌리기</span></button>
            <button type="button" disabled={blank} onClick={wipe}><Icon n="clear" /><span>판서 지움</span></button>
            <button type="button" className={hide ? "on" : ""} aria-pressed={hide} onClick={() => setHide(!hide)}><Icon n="cover" /><span>가리기</span></button>
            <button type="button" aria-expanded={panel === "pick"} onClick={() => toggle("pick")}><Icon n="pick" /><span>뽑기</span></button>
            <button type="button" onClick={() => window.open(`/prompt/high/v2/${n}/script`, `hv2script${n}`, "width=900,height=1000")}><Icon n="memo" /><span>대본</span></button>
            <button type="button" onClick={() => window.open(`/prompt/high/v2/${n}/sheet`, "_blank")}><Icon n="print" /><span>활동지</span></button>
            <button type="button" onClick={full}><Icon n="full" /><span>전체 화면</span></button>
            <button type="button" onClick={() => { resetSlide(n, s.id); setMem(sk(i), 0); setMem(inkKey, ink); wipe(); setPanel(null); }}><Icon n="reset" /><span>이 장 다시</span></button>
            <button type="button" aria-label={`반 바꾸기. 지금 ${klass}`} aria-expanded={panel === "more"} onClick={() => toggle("more")}><Icon n="people" /><span>{klass}</span></button>
            <button type="button" onClick={() => nav("/prompt/high/v2")}><Icon n="home" /><span>차시 선택</span></button>
          </div>
          <div className="hv-nav"><button type="button" aria-label="이전 (오른쪽)" onClick={prev} disabled={first}>◀</button><button type="button" aria-label="다음 (오른쪽)" className="go" onClick={next} disabled={end}>▶</button></div>
        </footer>
      </div>
      <p className="hv-turn">휴대폰을 가로로 돌리면 크게 보인다</p>
    </div>
  );
}

function Ink({ k, tool, color }: { k: string; tool: Tool; color: string }) {
  useVersion();
  const strokes = getMem<Stroke[]>(k, []);
  const ref = useRef<HTMLCanvasElement>(null);
  const cur = useRef<Map<number, Stroke>>(new Map());
  const draw = useCallback(() => {
    const c = ref.current, x = c?.getContext("2d"); if (!c || !x) return;
    x.clearRect(0, 0, 1920, H); x.lineCap = x.lineJoin = "round";
    for (const s of [...getMem<Stroke[]>(k, []), ...cur.current.values()]) {
      if (s.c === "clear") { x.clearRect(0, 0, 1920, H); continue; }
      x.globalCompositeOperation = s.c === "erase" ? "destination-out" : "source-over"; x.strokeStyle = s.c === "erase" ? "#000" : s.c; x.lineWidth = s.w; x.globalAlpha = s.m ? 0.4 : 1;
      x.beginPath(); s.p.forEach(([a, b], i) => { if (!i) { x.moveTo(a, b); if (s.p.length === 1) x.lineTo(a + 0.1, b); } else { const [pa, pb] = s.p[i - 1]; x.quadraticCurveTo(pa, pb, (a + pa) / 2, (b + pb) / 2); } }); if (s.p.length > 1) x.lineTo(...s.p[s.p.length - 1]); x.stroke();
    }
  }, [k]);
  useEffect(draw, [draw, strokes]);
  const pt = (e: React.PointerEvent): [number, number] => { const r = ref.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 1920, ((e.clientY - r.top) / r.height) * H]; };
  const end = (e: React.PointerEvent) => { const s = cur.current.get(e.pointerId); if (!s) return; cur.current.delete(e.pointerId); setMem(k, [...getMem<Stroke[]>(k, []), s]); };
  return <canvas ref={ref} width={1920} height={H} className="hv-ink" style={{ pointerEvents: tool ? "auto" : "none" }}
    onPointerDown={(e) => { if (!tool) return; e.currentTarget.setPointerCapture(e.pointerId); cur.current.set(e.pointerId, { c: tool === "erase" ? "erase" : color, w: tool === "erase" ? 70 : tool === "mark" ? 40 : 8, ...(tool === "mark" ? { m: 1 as const } : {}), p: [pt(e)] }); draw(); }}
    onPointerMove={(e) => { const s = cur.current.get(e.pointerId); if (s) { s.p.push(pt(e)); draw(); } }} onPointerUp={end} onPointerCancel={end} />;
}

/** 번호만 뽑는다. 이름은 받지 않는다 */
function PickPanel() {
  const [size, setSize] = useSaved("size", 28);
  const [out, setOut] = useSaved<number[]>("picked", []);
  const [now, setNow] = useState<number | null>(null);
  const [roll, setRoll] = useState(false);
  const t = useRef(0);
  useEffect(() => () => clearInterval(t.current), []);
  const left = Array.from({ length: size }, (_, i) => i + 1).filter((x) => !out.includes(x));
  const run = () => { if (roll || !left.length) return; setRoll(true); let c = 0; t.current = window.setInterval(() => { const x = left[Math.floor(Math.random() * left.length)]; setNow(x); if (++c > 11) { clearInterval(t.current); setRoll(false); setOut((o) => [...o, x]); } }, 70); };
  return <div className="hv-panel pick"><h3>번호 뽑기</h3><output className={roll ? "roll" : ""}>{now ?? "?"}</output><Btn kind="fill" big onClick={run} disabled={!left.length}>{left.length ? "뽑기" : "모두 뽑았다"}</Btn><p>남은 번호 {left.length}개</p><div className="hv-wrap"><Btn onClick={() => { setOut([]); setNow(null); }}>다시 모두 넣기</Btn></div><p>우리 반 끝 번호</p><Counter value={size} size={60} onChange={(v) => setSize(Math.max(1, v))} /></div>;
}
