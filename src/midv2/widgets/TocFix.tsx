import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Btn, Col, Row } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { Sure } from "../../highv2/widgets/bits567";

// 7차시 점심 계획의 차례 고치기. 저절로 맞고 틀림을 매기지 않는다. 짜임은 고등과 같다
export const TOC = ["과학관의 역사", "점심의 중요성", "메뉴", "앉을 곳", "돈 걷는 방법", "마무리 인사"];
export const COND = ["메뉴와 앉을 곳 정하기", "과학관 안에서 먹기", "한 사람 8천 원까지", "땅콩 없이"];
const RENAME = "한 사람이 얼마씩 낼까", MISSING = "땅콩이 든 음식 확인";
interface S { list: string[]; out: string[]; name: Record<string, string> }
const S0: S = { list: TOC.map((_, i) => `t${i}`), out: [], name: {} };
const orig = (id: string) => (id[0] === "t" ? TOC[+id.slice(1)] : "");

export function TocFix() {
  const [h, setH] = useBoard<S[]>("toc", [S0]);
  const [sel, setSel] = useBoard<string | null>("tocsel", null);
  const [seek, setSeek] = useBoard("seek", 0);
  const [side, setSide] = useBoard("side", false);
  const [edit, setEdit] = useState<string | null>(null);
  const [txt, setTxt] = useState("");
  const s = h[h.length - 1];
  const act = (n: S) => setH((p) => [...p, n]);
  const news = [...s.list, ...s.out].filter((x) => x[0] === "n");
  const nameOf = (id: string) => s.name[id] ?? orig(id);

  // 자리가 바뀐 카드는 미끄러져 간다
  const box = useRef<HTMLDivElement>(null), pos = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const now = new Map<string, number>();
    box.current?.querySelectorAll<HTMLElement>("[data-c]").forEach((e) => {
      const k = e.dataset.c!, y = e.offsetTop, o = pos.current.get(k); now.set(k, y);
      if (o !== undefined && o !== y && !matchMedia("(prefers-reduced-motion: reduce)").matches) e.animate([{ transform: `translateY(${o - y}px)` }, { transform: "none" }], { duration: 320, easing: "ease-out" });
    });
    pos.current = now;
  });

  const move = (id: string, to: number) => { const l = s.list.filter((x) => x !== id); l.splice(to, 0, id); act({ ...s, list: l, out: s.out.filter((x) => x !== id) }); };
  const tap = (id: string, i: number) => { setEdit(null); if (sel && sel !== id) { move(sel, i); setSel(null); } else setSel(sel === id ? null : id); };
  const takeOut = (id: string) => { act({ ...s, list: s.list.filter((x) => x !== id), out: [...s.out, id] }); setSel(null); };
  const add = (t: string) => { const id = `n${h.length}`; act({ ...s, list: [t ? id : "", ...s.list, t ? "" : id].filter(Boolean), name: { ...s.name, [id]: t } }); setSel(id); if (!t) { setEdit(id); setTxt(""); } };
  const rename = (id: string, t: string) => { if (t.trim()) act({ ...s, name: { ...s.name, [id]: t.trim() } }); setEdit(null); };
  const i = sel ? s.list.indexOf(sel) : -1;
  const card = (id: string): CSSProperties => ({ flex: 1, minWidth: 0, height: "100%", display: "flex", alignItems: "center", gap: 20, textAlign: "left", fontSize: 40, fontWeight: 700, padding: "0 24px", borderRadius: 8, background: sel === id ? "#ffe27a" : "#fff", border: `4px ${id[0] === "n" ? "dashed" : "solid"} ${sel === id ? "#1d2b24" : "#5d7568"}`, whiteSpace: "nowrap", overflow: "hidden" });
  const ghost = seek === 4 && !news.length;
  const rowH = Math.min(76, Math.floor(556 / (s.list.length + (ghost ? 1 : 0))) - 8);
  return (
    <Col gap={18}>
      <Row gap={14}>{COND.map((c, k) => <p key={c} style={{ flex: "1 1 auto", textAlign: "center", fontSize: 34, fontWeight: seek > k ? 700 : 500, padding: "10px 14px", borderRadius: 8, background: seek === k + 1 ? "#ffe27a" : seek > k ? "#fff6d0" : "#dce8e0", border: `4px solid ${seek === k + 1 ? "#1d2b24" : "transparent"}`, whiteSpace: "nowrap" }}>{seek > k ? "● " : ""}{c}</p>)}</Row>
      <Row gap={36} style={{ height: 556 }}>
        <div ref={box} style={{ position: "relative", flex: "0 0 1000px", display: "flex", flexDirection: "column", gap: 8 }}>
          {s.list.map((id, k) => (
            <div key={id} data-c={id} style={{ height: rowH, display: "flex", gap: 14, alignItems: "center" }}>
              <b style={{ width: 54, fontSize: 40, textAlign: "center", color: "var(--unit)" }}>{k + 1}</b>
              <button type="button" aria-pressed={sel === id} style={card(id)} onClick={() => tap(id, k)}><span>{nameOf(id) || <span style={{ color: "#5b6e64" }}>새 카드</span>}</span>{s.name[id] && orig(id) && <s style={{ fontSize: 28, fontWeight: 500, color: "#5b6e64" }}>{orig(id)}</s>}{sel && sel !== id && <span style={{ marginLeft: "auto", fontSize: 30, fontWeight: 500, color: "#1f66a8" }}>여기로</span>}</button>
            </div>))}
          {ghost && <button type="button" onClick={() => add(MISSING)} style={{ height: rowH, marginLeft: 68, borderRadius: 8, border: "4px dashed #5d7568", fontSize: 38, fontWeight: 700, opacity: 0.6, textAlign: "left", padding: "0 24px" }}>{MISSING}? 누르면 들어온다</button>}
        </div>
        <Col gap={16}>
          {side ? <div style={{ flex: 1, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "16px 28px" }}><p style={{ fontSize: 36, fontWeight: 700, color: "var(--unit)", marginBottom: 6 }}>처음 차례</p>{TOC.map((t, k) => <p key={t} style={{ fontSize: 38, lineHeight: 1.85, display: "flex", gap: 20 }}><b>{k + 1}</b>{t}</p>)}</div> : <>
            <div style={{ height: 268, background: "#fff", border: "2px solid #bccdc3", borderRadius: 8, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10, justifyContent: "center" }}>
              {!sel ? <p style={{ fontSize: 38, lineHeight: 1.5 }}>카드를 누른다.<br />옮길 자리를 누르면 그리로 간다.</p>
                : edit === sel ? <><input autoFocus value={txt} maxLength={18} aria-label="새 이름" placeholder="새 이름을 적는다" onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) rename(sel, txt); }} style={{ height: 84, fontSize: 40, border: "4px solid #1d2b24", borderRadius: 8, padding: "0 20px", background: "#fff" }} /><Row gap={12}><Btn kind="fill" onClick={() => rename(sel, txt)}>이름 넣기</Btn><Btn onClick={() => setEdit(null)}>그만</Btn></Row></>
                : <><p style={{ flex: "none", fontSize: 36, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden" }}>{nameOf(sel) || "새 카드"}</p>
                  {i >= 0 && <Row gap={12}><Btn disabled={i === 0} onClick={() => move(sel, i - 1)}>▲ 위로</Btn><Btn disabled={i === s.list.length - 1} onClick={() => move(sel, i + 1)}>▼ 아래로</Btn><Btn kind="red" onClick={() => takeOut(sel)}>빼기</Btn></Row>}
                  <Row gap={12}>{sel === "t4" && nameOf(sel) !== RENAME && <Btn on style={{ padding: "14px 16px" }} onClick={() => rename(sel, RENAME)}>“{RENAME}”로</Btn>}<Btn style={{ padding: "14px 18px" }} onClick={() => { setTxt(nameOf(sel)); setEdit(sel); }}>{sel === "t4" ? "직접 쓰기" : "이름 바꾸기"}</Btn></Row></>}
            </div>
            <div role="button" tabIndex={0} aria-label="빼기 칸" onClick={() => { if (sel && i >= 0) takeOut(sel); }} onKeyDown={(e) => { if (e.key === "Enter" && sel && i >= 0) takeOut(sel); }} style={{ flex: 1, minHeight: 0, background: "#dce8e0", border: sel && i >= 0 ? "4px dashed #1d2b24" : "3px solid #bccdc3", borderRadius: 8, padding: "10px 16px" }}>
              <p style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>빼기{s.out.length ? ". 누르면 다시 들어간다" : ""}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{s.out.map((id) => <button key={id} type="button" onClick={(e) => { e.stopPropagation(); act({ ...s, out: s.out.filter((x) => x !== id), list: [...s.list, id] }); setSel(id); }} style={{ fontSize: 28, minHeight: 64, padding: "0 14px", borderRadius: 8, border: "3px solid #5d7568", background: "#fff", textDecoration: "line-through", whiteSpace: "nowrap" }}>{nameOf(id) || "새 카드"}</button>)}</div>
            </div></>}
        </Col>
      </Row>
      <Row gap={12}>
        <Btn disabled={news.length >= 2} onClick={() => { setSide(false); add(""); }}>새로 넣기</Btn>
        <Btn disabled={h.length < 2} onClick={() => { setH((p) => p.slice(0, -1)); setSel(null); setEdit(null); }}>되돌리기</Btn>
        <Btn on={side} onClick={() => setSide(!side)}>처음 차례와 나란히</Btn>
        <Btn on={seek > 0} style={{ minWidth: 330 }} onClick={() => { setSel(null); setSeek(seek >= 4 ? 0 : seek + 1); }}>{seek === 0 ? "빠진 것 찾기" : seek >= 4 ? "찾기 끝내기" : `다음 조건 (${seek}/4)`}</Btn>
        <span style={{ flex: 1 }} /><Sure label="처음부터" ask="정말 처음으로" disabled={h.length < 2} onYes={() => { setH([S0]); setSel(null); setSeek(0); setEdit(null); }} />
      </Row>
    </Col>
  );
}
