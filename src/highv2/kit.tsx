import { lv } from "./level";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE, type ReactNode } from "react";
import { useBoard, useSaved, useStep } from "./store";

/* ───────── 화면 짜기 ───────── */

/** 표지. 분필칠판 바탕에 큰 제목과 그림 */
export function Cover({ n, unit, title, ask, img, alt }: { n: number; unit: string; title: ReactNode; ask: string; img?: string; alt?: string }) {
  return (
    <div className="hv-cover">
      <div className="hv-cover-t">
        <p className="hv-cover-u">{n}차시, {unit}</p>
        <h1>{title}</h1>
        <p className="hv-cover-q">{ask}</p>
      </div>
      {img && <Pic src={img} alt={alt ?? ""} w={820} />}
    </div>
  );
}

/** 일반 장. sample 이면 '수업용으로 만든 예시' 표시가 붙는다. fixed 는 제목 오른쪽에 고정해 둘 것 */
export function Page({ title, sample, fixed, children, center }: { title: ReactNode; sample?: boolean; fixed?: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div className="hv-page">
      <header className="hv-head">
        <h2>{title}</h2>
        {fixed}
        {sample && <span className="hv-sample">수업용으로 만든 예시</span>}
      </header>
      <div className={"hv-body" + (center ? " center" : "")}>{children}</div>
    </div>
  );
}
/** 이미지. src 는 "jimin-first-smile" 처럼 새 그림 id 이거나 "/img/prompt/x.webp" 처럼 전체 경로 */
export function Pic({ src, alt, w, style }: { src: string; alt: string; w: number; style?: CSSProperties }) {
  const [bad, setBad] = useState(false);
  if (bad) return null;
  return <img className="hv-pic" src={src.startsWith("/") ? src : `${lv().img}/${src}.webp`} alt={alt} style={{ width: w, ...style }} onError={() => setBad(true)} draggable={false} />;
}
export function Row({ children, gap = 40, align = "stretch", style }: { children: ReactNode; gap?: number; align?: CSSProperties["alignItems"]; style?: CSSProperties }) {
  return <div style={{ display: "flex", gap, alignItems: align, ...style }}>{children}</div>;
}
export function Col({ children, gap = 28, flex = 1, style }: { children: ReactNode; gap?: number; flex?: number | string; style?: CSSProperties }) {
  return <div style={{ display: "flex", flexDirection: "column", gap, flex, minWidth: 0, ...style }}>{children}</div>;
}
/** 본문 글. size 기본 44 */
export function T({ children, size = 44, b, c, style }: { children: ReactNode; size?: number; b?: boolean; c?: string; style?: CSSProperties }) {
  return <p style={{ fontSize: size, fontWeight: b ? 700 : 500, color: c, lineHeight: 1.45, ...style }}>{children}</p>;
}
/** n 번째 [다음]부터 보인다. 자리는 미리 잡아 둔다 */
export function Step({ n, children, style }: { n: number; children: ReactNode; style?: CSSProperties }) {
  const on = useStep() >= n;
  return <div className={"hv-step" + (on ? " on" : "")} aria-hidden={!on} style={style}>{children}</div>;
}
/** 번호 붙은 줄을 하나씩 드러낸다. slide.steps 는 items.length + from - 1 (from 기본 1. 첫 줄부터 보이려면 0) */
export function Steps({ items, from = 1, size = 52, numbered = true }: { items: ReactNode[]; from?: number; size?: number; numbered?: boolean }) {
  return (
    <ol className="hv-steps" style={{ fontSize: size }}>
      {items.map((t, i) => <li key={i}><Step n={from + i} style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>{numbered && <b className="hv-num">{i + 1}</b>}<span>{t}</span></Step></li>)}
    </ol>
  );
}
/** 종이 상자. 자료, 기사, 표시문처럼 '읽을거리'에 쓴다 */
export function Paper({ children, title, style, tone }: { children: ReactNode; title?: ReactNode; style?: CSSProperties; tone?: "yellow" | "mint" | "plain" }) {
  return <section className={"hv-paper " + (tone ?? "plain")} style={style}>{title && <h3>{title}</h3>}{children}</section>;
}
export function Bubble({ who, children, side = "left", size = 44, dim }: { who: string; children: ReactNode; side?: "left" | "right"; size?: number; dim?: boolean }) {
  return <div className={`hv-bubble ${side} ${who === "AI" ? "ai" : ""} ${dim ? "dim" : ""}`}><b>{who}</b><p style={{ fontSize: size }}>{children}</p></div>;
}
/** 대화. 줄이 [다음]마다 하나씩 나온다. slide.steps = lines.length + from - 1 (from 기본 0: 첫 줄은 처음부터 보임). keep 은 한 번에 크게 보일 줄 수 */
export function Talk({ lines, from = 0, size = 44, keep = 99, right = lv().mains }: { lines: { who: string; text: ReactNode }[]; from?: number; size?: number; keep?: number; right?: string[] }) {
  const step = useStep();
  const last = Math.min(lines.length - 1, step - from);
  const first = Math.max(0, last - keep + 1);
  return <div className="hv-talk">{lines.map((l, i) => i <= last && i >= first ? <Bubble key={i} who={l.who} size={size} side={right.includes(l.who) ? "right" : "left"}>{l.text}</Bubble> : null)}</div>;
}

/* ───────── 단추와 덮개 ───────── */

export function Btn({ children, onClick, kind = "line", big, disabled, style, on, "aria-label": label }: { "aria-label"?: string; children: ReactNode; onClick?: () => void; kind?: "line" | "fill" | "red"; big?: boolean; disabled?: boolean; style?: CSSProperties; on?: boolean }) {
  return <button type="button" className={`hv-btn ${kind} ${big ? "big" : ""} ${on ? "on" : ""}`} aria-pressed={on} aria-label={label} disabled={disabled} onClick={onClick} style={style}>{children}</button>;
}
/** 덮개. 누르면 열리고, 한 번 더 누르면 닫힌다. id 는 장 안에서 고유. 덮여 있을 때 내용은 화면에 아예 없다 */
export function Flap({ id, label, children, locked, style, minH = 120, size = 40, onOpen }: { id: string; label: ReactNode; children: ReactNode; locked?: boolean; style?: CSSProperties; minH?: number; size?: number; onOpen?: () => void }) {
  const [open, setOpen] = useBoard(`flap:${id}`, false);
  return (
    <div role="button" tabIndex={locked ? -1 : 0} aria-expanded={open} aria-disabled={locked} className={`hv-flap ${open ? "open" : ""} ${locked ? "locked" : ""}`} style={{ minHeight: minH, fontSize: size, ...style }}
      onClick={() => { if (!locked) { setOpen(!open); if (!open) onOpen?.(); } }}
      onKeyDown={(e) => { if (e.key === "Enter" && !locked) setOpen(!open); }}>
      {open ? children : <span className="hv-flap-l">{label}</span>}
    </div>
  );
}
export const useFlap = (id: string) => useBoard(`flap:${id}`, false);
/** 눌러야 나오는 예시나 도움말 */
export function Hint({ id, label = "예시 보기", children, size = 38 }: { id: string; label?: string; children: ReactNode; size?: number }) {
  const [open, setOpen] = useBoard(`hint:${id}`, false);
  return <div className="hv-hint"><Btn on={open} onClick={() => setOpen(!open)}>{open ? label.replace("보기", "가리기") : label}</Btn>{open && <div className="hv-hint-b" style={{ fontSize: size }}>{children}</div>}</div>;
}

/* ───────── 투표 ───────── */

export function Counter({ value, onChange, size = 96 }: { value: number; onChange: (n: number) => void; size?: number }) {
  return (
    <div className="hv-counter">
      <output style={{ fontSize: size }}>{value}</output>
      <div><button type="button" aria-label="하나 빼기" onClick={() => onChange(Math.max(0, value - 1))}>−1</button><button type="button" aria-label="하나 더하기" onClick={() => onChange(value + 1)}>+1</button><button type="button" aria-label="다섯 더하기" onClick={() => onChange(value + 5)}>+5</button></div>
    </div>
  );
}
/**
 * 손든 수 투표. saveKey 를 주면 반별로 저장되어 다른 차시에서도 useSaved<number[]>(saveKey, []) 로 읽는다.
 * past 는 옆에 옅게 세울 지난 투표들. answer 를 주면 [답 보기] 단추가 생기고 why 가 나온다.
 */
export function Vote({ id, options, saveKey, past = [], answer, why, nums = true, ids, size = 44 }: { id: string; options: ReactNode[]; saveKey?: string; past?: { label: string; v: number[] }[]; answer?: number; why?: ReactNode; nums?: boolean; /** 1, 2, 3 대신 보일 번호 */ ids?: number[]; size?: number }) {
  const zero = options.map(() => 0);
  const b = useBoard<number[]>(`vote:${id}`, zero, true);
  const s = useSaved<number[]>(saveKey ?? "_", zero);
  const [raw, set] = saveKey ? s : b;
  const v = options.map((_, i) => raw[i] ?? 0);
  const [show, setShow] = useBoard(`voteans:${id}`, false);
  const max = Math.max(1, ...v, ...past.flatMap((p) => p.v));
  return (
    <div className="hv-vote">
      <div className="hv-vote-g" style={{ gridTemplateColumns: `repeat(${options.length},1fr)` }}>
        {options.map((o, i) => (
          <div key={i} className={"hv-vote-o" + (show && answer === i ? " right" : "")}>
            <div className="hv-vote-l" style={{ fontSize: size }}>{nums && <b className="hv-num">{ids?.[i] ?? i + 1}</b>}<span>{o}</span></div>
            <div className="hv-vote-b" aria-hidden>
              {past.map((p) => <i key={p.label} className="past" style={{ height: `${((p.v[i] ?? 0) / max) * 100}%` }}><em>{p.label} {p.v[i] ?? 0}</em></i>)}
              <i style={{ height: `${(v[i] / max) * 100}%` }} />
            </div>
            <Counter value={v[i]} onChange={(n) => set(v.map((x, j) => (j === i ? n : x)))} />
          </div>
        ))}
      </div>
      <div className="hv-vote-f"><span>모두 {v.reduce((a, c) => a + c, 0)}명</span>{answer !== undefined && <Btn on={show} onClick={() => setShow(!show)}>{show ? "답 가리기" : "답 보기"}</Btn>}{show && why && <p>{why}</p>}</div>
    </div>
  );
}
/** 투표 결과 막대 모음 */
export function Bars({ labels, sets, h = 420 }: { labels: string[]; sets: { name: string; v: number[]; color?: string }[]; h?: number }) {
  const max = Math.max(1, ...sets.flatMap((s) => s.v));
  return (
    <div className="hv-bars">{sets.map((s) => (
      <figure key={s.name}><div style={{ height: h }}>{labels.map((l, i) => <span key={l}><b>{s.v[i] ?? 0}</b><i style={{ height: ((s.v[i] ?? 0) / max) * (h - 120), background: s.color }} /><em>{l}</em></span>)}</div><figcaption>{s.name}</figcaption></figure>
    ))}</div>
  );
}

/* ───────── 카드 분류: 누르거나 끌어서 칸에 넣는다 ───────── */

export interface SortCard { id: string; text: ReactNode; /** 맞는 칸 id. 여러 개면 갈리는 카드 */ bin?: string | string[]; why?: ReactNode }
export function Sort({ id, cards, bins, shared, marks, size = 34, binH = 330, onMove, hideWhy }: { id: string; cards: SortCard[]; bins: { id: string; label: ReactNode; hint?: ReactNode }[]; /** 같은 차시 다른 장과 자리를 함께 쓴다 */ shared?: boolean; /** 되돌린 카드에 표시를 남긴다 */ marks?: boolean; size?: number; binH?: number; onMove?: (card: string, bin: string | null) => void; hideWhy?: boolean }) {
  const [at, setAt] = useBoard<Record<string, string>>(`sort:${id}`, {}, shared);
  const [moved, setMoved] = useBoard<Record<string, number>>(`sortmv:${id}`, {}, shared);
  const [sel, setSel] = useBoard<string | null>(`sortsel:${id}`, null);
  const [exp, setExp] = useBoard(`sortexp:${id}`, false);
  const drag = useRef<{ id: string; x: number; y: number; go: boolean; el: HTMLElement; k: number } | null>(null);
  const put = (c: string, b: string | null) => {
    if ((at[c] ?? null) === b) return setSel(null);
    if (at[c]) setMoved((m) => ({ ...m, [c]: (m[c] ?? 0) + 1 }));
    setAt((p) => { const n = { ...p }; if (b) n[c] = b; else delete n[c]; return n; });
    setSel(null); onMove?.(c, b);
  };
  const down = (e: RPE<HTMLElement>, c: string) => {
    const el = e.currentTarget; const r = el.getBoundingClientRect();
    drag.current = { id: c, x: e.clientX, y: e.clientY, go: false, el, k: r.width / el.offsetWidth || 1 };
    el.setPointerCapture(e.pointerId);
  };
  const move = (e: RPE<HTMLElement>) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.go && Math.hypot(dx, dy) < 12) return;
    d.go = true; d.el.style.transform = `translate(${dx / d.k}px,${dy / d.k}px)`; d.el.style.zIndex = "50"; d.el.style.pointerEvents = "none";
  };
  const up = (e: RPE<HTMLElement>) => {
    const d = drag.current; drag.current = null; if (!d) return;
    d.el.style.transform = ""; d.el.style.zIndex = "";
    if (d.go) { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-bin]"); d.el.style.pointerEvents = ""; if (t && t.dataset.sort === id) put(d.id, t.dataset.bin || null); }
    else setSel(sel === d.id ? null : d.id);
  };
  const cancel = () => { const d = drag.current; drag.current = null; if (d) { d.el.style.transform = ""; d.el.style.zIndex = ""; d.el.style.pointerEvents = ""; } };
  const card = (c: SortCard) => {
    const ok = c.bin === undefined ? undefined : Array.isArray(c.bin) ? c.bin.includes(at[c.id]) : c.bin === at[c.id];
    const split = Array.isArray(c.bin);
    return (
      <button key={c.id} type="button" aria-pressed={sel === c.id} className={`hv-card ${sel === c.id ? "sel" : ""} ${exp && at[c.id] ? (split ? "split" : ok ? "ok" : ok === false ? "no" : "") : ""}`} style={{ fontSize: size }}
        onPointerDown={(e) => { e.stopPropagation(); down(e, c.id); }} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Enter") setSel(sel === c.id ? null : c.id); }}>
        {c.text}{marks && !!moved[c.id] && <i className="hv-moved" aria-label={`${moved[c.id]}번 옮김`}>{"●".repeat(Math.min(5, moved[c.id]))}</i>}
      </button>
    );
  };
  const cur = cards.find((c) => c.id === sel);
  const rest = cards.filter((c) => !at[c.id]);
  return (
    <div className="hv-sort">
      <div className="hv-pile" data-bin="" data-sort={id} onClick={() => sel && put(sel, null)}>{rest.length ? rest.map(card) : <span className="hv-mute">카드를 모두 옮겼다</span>}</div>
      <div className="hv-bins" style={{ gridTemplateColumns: `repeat(${bins.length},1fr)` }}>
        {bins.map((b) => (
          <div key={b.id} role="button" tabIndex={0} data-bin={b.id} data-sort={id} className={"hv-bin" + (sel ? " ready" : "")} style={{ minHeight: binH }} onClick={() => sel && put(sel, b.id)} onKeyDown={(e) => { if (e.key === "Enter" && sel) put(sel, b.id); }}>
            <h4>{b.label}</h4>{b.hint && <p className="hv-bin-h">{b.hint}</p>}
            {cards.filter((c) => at[c.id] === b.id).map(card)}
          </div>
        ))}
      </div>
      {!hideWhy && <div className="hv-why"><Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn><p>{exp ? (cur ? cur.why ?? "정해 둔 답이 없는 카드다." : "카드를 누르면 해설이 나온다.") : sel ? "넣을 칸을 누른다." : "카드를 누르고 칸을 누른다. 끌어도 된다."}</p></div>}
    </div>
  );
}
/** Sort 의 자리를 다른 곳에서 읽는다 (shared 로 쓴 것만) */
export const useSortPlaces = (id: string) => useBoard<Record<string, string>>(`sort:${id}`, {}, true);

/* ───────── 글에서 수상한 곳 누르기 ───────── */

export type SpotPart = string | { id: string; t: string; why?: ReactNode; /** 짚을 곳이면 true, 아니면 false */ hit?: boolean };
/** 낱말을 누르면 빨간 동그라미가 쳐지고, [해설 보기]를 켜면 아래에 까닭이 나온다. lines 는 줄 단위 */
export function Spot({ id, lines, size = 46, label = "해설 보기" }: { id: string; lines: SpotPart[][]; size?: number; label?: string }) {
  const [on, setOn] = useBoard<Record<string, boolean>>(`spot:${id}`, {});
  const [last, setLast] = useBoard<string | null>(`spotl:${id}`, null);
  const [exp, setExp] = useBoard(`spote:${id}`, false);
  const all = lines.flat().filter((p): p is Exclude<SpotPart, string> => typeof p !== "string");
  const cur = all.find((p) => p.id === last);
  return (
    <div className="hv-spot">
      <div className="hv-spot-t" style={{ fontSize: size }}>
        {lines.map((l, i) => <p key={i}>{l.map((p, j) => typeof p === "string" ? <span key={j}>{p}{l[j + 1] && typeof l[j + 1] !== "string" && !/\s$/.test(p) ? " " : ""}</span> : (
          /* 누르는 낱말 앞은 늘 띄운다. 뒤의 조사는 붙인다 */
          <Fragment key={p.id}>{j > 0 && typeof l[j - 1] !== "string" ? " " : ""}<button type="button" aria-pressed={!!on[p.id]} className={`${on[p.id] ? "on" : ""} ${exp && p.hit ? "hit" : ""}`} onClick={() => { setOn((m) => ({ ...m, [p.id]: !m[p.id] })); setLast(p.id); }}>{p.t}</button></Fragment>))}</p>)}
      </div>
      <div className="hv-why"><Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : label}</Btn><p>{exp ? (cur ? <><b>{cur.t}</b> {cur.why}</> : "낱말을 누르면 해설이 나온다.") : "수상한 곳을 누르면 동그라미가 쳐진다."}</p></div>
    </div>
  );
}

/* ───────── 선 잇기 ───────── */

export function Match({ id, left, right, answer, why, rowH = 128, size = 36, gap = 220 }: { id: string; left: ReactNode[]; right: ReactNode[]; /** answer[i] = 왼쪽 i 의 오른쪽 번호(들) */ answer: (number | number[])[]; why: ReactNode[]; rowH?: number; size?: number; gap?: number }) {
  const [link, setLink] = useBoard<Record<number, number>>(`match:${id}`, {});
  const [sel, setSel] = useBoard<number | null>(`matchs:${id}`, null);
  const [exp, setExp] = useBoard(`matche:${id}`, false);
  const [look, setLook] = useBoard<number | null>(`matchl:${id}`, null);
  const H = rowH + 20, n = Math.max(left.length, right.length);
  const good = (i: number) => { const a = answer[i]; return Array.isArray(a) ? a.includes(link[i]) : a === link[i]; };
  return (
    <div className="hv-match">
      <div style={{ display: "grid", gridTemplateColumns: `1fr ${gap}px 1fr`, fontSize: size }}>
        <div>{left.map((l, i) => <button key={i} type="button" className={`hv-card ${sel === i || (exp && look === i) ? "sel" : ""}`} style={{ height: rowH }} onClick={() => { if (exp) return setLook(i); setSel(sel === i ? null : i); }}>{l}</button>)}</div>
        <svg width={gap} height={H * n} aria-hidden>{Object.entries(link).map(([a, b]) => <line key={a} x1={0} x2={gap} y1={+a * H + rowH / 2} y2={b * H + rowH / 2} stroke={exp ? (good(+a) ? "#1b7355" : "#c93a22") : "#20312a"} strokeWidth={8} strokeLinecap="round" strokeDasharray={exp && !good(+a) ? "4 22" : undefined} />)}</svg>
        <div>{right.map((r, i) => <button key={i} type="button" className="hv-card" style={{ height: rowH }} onClick={() => { if (sel === null || exp) return; setLink((m) => { const x = { ...m }; if (x[sel] === i) delete x[sel]; else x[sel] = i; return x; }); setSel(null); }}>{r}</button>)}</div>
      </div>
      <div className="hv-why"><Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "이어 보기" : "맞춰 보기"}</Btn><p>{exp ? (look !== null ? why[look] : "점선은 다시 볼 곳이다. 왼쪽 카드를 누르면 해설이 나온다.") : "왼쪽을 누르고 오른쪽을 누르면 이어진다."}</p></div>
    </div>
  );
}

/* ───────── 순서 맞추기 ───────── */

/** 줄을 누르고 ▲▼ 로 옮긴다. answer 는 items 번호의 옳은 차례 */
export function Order({ id, items, start, answer, why, size = 40 }: { id: string; items: ReactNode[]; start?: number[]; answer?: number[]; why?: ReactNode; size?: number }) {
  const [ord, setOrd] = useBoard<number[]>(`order:${id}`, start ?? items.map((_, i) => i));
  const [sel, setSel] = useBoard<number | null>(`orders:${id}`, null);
  const [exp, setExp] = useBoard(`ordere:${id}`, false);
  const go = (d: number) => { if (sel === null) return; const i = ord.indexOf(sel), j = i + d; if (j < 0 || j >= ord.length) return; const o = [...ord]; [o[i], o[j]] = [o[j], o[i]]; setOrd(o); };
  return (
    <div className="hv-order">
      <div>{ord.map((k, i) => <button key={k} type="button" className={`hv-card ${sel === k ? "sel" : ""} ${exp && answer ? (answer[i] === k ? "ok" : "no") : ""}`} style={{ fontSize: size }} onClick={() => setSel(sel === k ? null : k)}><b className="hv-num">{i + 1}</b>{items[k]}</button>)}</div>
      <div className="hv-order-c"><Btn big disabled={sel === null} onClick={() => go(-1)}>▲ 위로</Btn><Btn big disabled={sel === null} onClick={() => go(1)}>▼ 아래로</Btn>{answer && <Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "답 가리기" : "맞춰 보기"}</Btn>}{exp && why && <p>{why}</p>}</div>
    </div>
  );
}

/* ───────── 표, 판서 칸, 타이머 ───────── */

/** 칸을 눌러 여는 표. 여는 칸은 {flap:"이름", v:내용} */
export type Cell = ReactNode | { flap: ReactNode; v: ReactNode };
const isFlap = (c: Cell): c is { flap: ReactNode; v: ReactNode } => !!c && typeof c === "object" && "flap" in (c as object);
export function Table({ id, head, rows, widths, size = 36 }: { id: string; head?: ReactNode[]; rows: Cell[][]; widths?: string[]; size?: number }) {
  return (
    <table className="hv-table" style={{ fontSize: size }}>
      {widths && <colgroup>{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup>}
      {head && <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>}
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{isFlap(c) ? <Flap id={`${id}:${i}:${j}`} label={c.flap} minH={76} size={size}>{c.v}</Flap> : c}</td>)}</tr>)}</tbody>
    </table>
  );
}
/** 판서 칸. 펜으로 써도 되고 눌러서 자판으로 써도 된다. saveKey 를 주면 반별로 남는다 */
export function Memo({ id, label, h = 200, size = 44, saveKey, shared, style }: { id: string; label?: ReactNode; h?: number; size?: number; saveKey?: string; shared?: boolean; style?: CSSProperties }) {
  const b = useBoard(`memo:${id}`, "", shared); const s = useSaved(saveKey ?? "_m", "");
  const [v, set] = saveKey ? s : b;
  return <label className="hv-memo" style={style}>{label && <span>{label}</span>}<textarea value={v} onChange={(e) => set(e.target.value)} style={{ height: h, fontSize: size }} placeholder="펜으로 쓰거나, 눌러서 자판으로 쓴다" spellCheck={false} /></label>;
}
let ac: AudioContext | null = null;
export function beep(times = 3) {
  try { ac ??= new AudioContext(); const t0 = ac.currentTime; for (let i = 0; i < times; i++) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0.0001, t0 + i * 0.35); g.gain.exponentialRampToValueAtTime(0.25, t0 + i * 0.35 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.35 + 0.28); o.start(t0 + i * 0.35); o.stop(t0 + i * 0.35 + 0.3); } } catch { /* 소리가 막혀도 화면으로 알 수 있다 */ }
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** 타이머. 장을 넘겨도 계속 간다. cues 는 남은 초마다 나오는 말 */
export function Timer({ id, sec, size = 180, cues = [], label, mark }: { id: string; sec: number; size?: number; /** 이만큼 남으면 소리를 한 번 낸다 */ mark?: number; cues?: { left: number; text: string }[]; label?: string }) {
  const [st, set] = useBoard<{ end: number | null; left: number; rung: boolean }>(`timer:${id}`, { end: null, left: sec, rung: false }, true);
  const [, tick] = useState(0);
  const left = st.end ? Math.max(0, Math.ceil((st.end - Date.now()) / 1000)) : st.left;
  useEffect(() => { if (!st.end) return; const t = setInterval(() => tick((x) => x + 1), 250); return () => clearInterval(t); }, [st.end]);
  useEffect(() => { if (st.end && left === 0 && !st.rung) { set({ end: null, left: 0, rung: true }); beep(); } }, [left, st, set]);
  const was = useRef(left);
  useEffect(() => { if (mark && st.end && was.current > mark && left <= mark && left > 0) beep(1); was.current = left; }, [left, mark, st.end]);
  const cue = cues.filter((c) => left <= c.left).sort((a, b) => a.left - b.left)[0];
  return (
    <div className={`hv-timer ${st.end ? "run" : ""} ${left <= 10 && st.end ? "hurry" : ""} ${left === 0 ? "done" : ""}`}>
      {label && <span>{label}</span>}
      <output style={{ fontSize: size }}>{mmss(left)}</output>
      <i><b style={{ width: `${Math.min(100, (left / sec) * 100)}%` }} /></i>
      <div><Btn kind="fill" onClick={() => { if (st.end) set({ end: null, left, rung: false }); else { const s = left || sec; set({ end: Date.now() + s * 1000, left: s, rung: false }); } }}>{st.end ? "멈춤" : left === 0 ? "다시" : left < sec ? "계속" : "시작"}</Btn><Btn onClick={() => set({ end: st.end ? st.end + 60000 : null, left: left + 60, rung: false })}>+1분</Btn><Btn onClick={() => set({ end: null, left: sec, rung: false })}>처음으로</Btn></div>
      {cue && <p>{cue.text}</p>}
    </div>
  );
}
/** 두 화면 비교 */
export function Compare({ a, b, ta, tb }: { a: ReactNode; b: ReactNode; ta: ReactNode; tb: ReactNode }) {
  return <div className="hv-compare"><Paper title={ta}>{a}</Paper><Paper title={tb}>{b}</Paper></div>;
}
/** 끝 장: 나가기 전 한 줄. after 는 오늘의 한 문장, next 는 다음 시간. slide.steps 는 (after?1:0)+(next?1:0) */
export function Exit({ q, after, next, extra }: { q: ReactNode; after?: ReactNode; next?: ReactNode; extra?: ReactNode }) {
  return (
    <Page title="나가기 전 한 줄">
      <Col gap={48}>
        <p className="hv-exit-q">{q}</p>
        {extra}
        {after && <Step n={1}><p className="hv-exit-a">{after}</p></Step>}
        {next && <Step n={after ? 2 : 1}><p className="hv-exit-n"><b>다음 시간</b>{next}</p></Step>}
      </Col>
    </Page>
  );
}
/** 문장 속 빈칸 */
export const Blank = ({ w = 260 }: { w?: number }) => <span className="hv-blank" style={{ width: w }} aria-label="빈칸" />;
/** 형광펜 */
export const Hi = ({ children }: { children: ReactNode }) => <mark className="hv-hi">{children}</mark>;
