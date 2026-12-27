import type { ReactNode } from "react";
import { Btn } from "../../highv2/kit";
import { useBoard } from "../../highv2/store";
import { useTapDrag } from "../../highv2/widgets/tap-drag";
// 이유에 이름표 붙이기. 이유를 누르고 이름표를 누르면(또는 이름표를 끌어 놓으면) 이유에 꼬리표가 걸린다.

export const LABELS = [
  { t: "확인한 사실", d: "직접 보거나 자료로 맞춰 봤다" }, { t: "정해진 조건", d: "내가 못 바꾼다" }, { t: "짐작", d: "그럴 것 같다" },
  { t: "아직 모름", d: "알아보지 못했다" }, { t: "중요하게 여기는 것", d: "" }, { t: "해 본 경험", d: "" },
];
export const REASONS: { id: string; t: string; /** 9장 기둥에 쓰는 짧은 글 */ s: string; /** 맞는 이름표. 앞의 것이 대표 */ ok: number[]; why: ReactNode }[] = [
  { id: "가", t: "발표는 3분까지다", s: "발표는 3분까지다", ok: [1], why: "과제 안내에 적혀 있다. 서윤이 바꿀 수 없다." },
  { id: "나", t: "3학년이 어떻게 답할지", s: "3학년이 어떻게 답할지", ok: [3], why: "묻지 않았고, 어느 쪽이라고 정하지도 않았다." },
  { id: "다", t: "답한 100명은 모두 우리 학교 2학년이다", s: "100명은 모두 2학년이다", ok: [0], why: "설문지를 돌린 반이 정해져 있어서 다시 세어 볼 수 있다." },
  { id: "라", t: "1학년은 분실물함을 더 모를 것이다", s: "1학년은 더 모를 것이다", ok: [2], why: "그럴듯하지만 1학년에게 묻지 않았다. 답을 하나 정해서 말했으니 짐작이다." },
  { id: "마", t: "크게 말하는 것보다 틀리지 않는 것이 중요하다", s: "틀리지 않는 것이 중요하다", ok: [4], why: "자료를 찾아도 맞고 틀림이 가려지지 않는다. 서윤이 무엇을 앞세우는지 보여 준다." },
  { id: "바", t: "지난 발표에서 “정말 다 그래?”라는 질문에 답하지 못했다", s: "“정말 다 그래?”에 답하지 못했다", ok: [5, 0], why: "전에 겪은 일을 이번 결정에 썼다. “답하지 못한 것은 사실”이라서 1번을 골라도 된다." },
];
/** 꼬리표 모양 */
export const Tag = ({ i, size = 34, on }: { i: number; size?: number; on?: boolean }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: size * .32, background: on ? "#1d2b24" : "#ffe27a", color: on ? "#fff" : "#1d2b24", padding: `${size * .22}px ${size * .55}px ${size * .22}px ${size * .95}px`, fontSize: size, fontWeight: 700, lineHeight: 1.2, clipPath: `polygon(0 50%, ${size * .6}px 0, 100% 0, 100% 100%, ${size * .6}px 100%)`, textAlign: "left" }}>
    <i aria-hidden style={{ flex: "none", width: size * .32, height: size * .32, borderRadius: "50%", background: "#fff", border: "3px solid #1d2b24" }} /><span>{i + 1} {LABELS[i].t}</span>
  </span>
);

/** two 를 켜면 앞의 네 이유를 왼쪽에, 새 이유 두 장을 오른쪽에 놓는다. 이름표 자리는 모두 카드 오른쪽 끝이다 */
export function TagBoard({ shown, two }: { shown: number; two?: boolean }) {
  const [tag, setTag] = useBoard<Record<string, number | undefined>>("tags", {}, true);
  const [sel, setSel] = useBoard<string | null>("sel", null);
  const [hold, setHold] = useBoard<number | null>("hold", null);
  const [exp, setExp] = useBoard("exp", false);
  const put = (r: string, l: number) => { setTag((p) => ({ ...p, [r]: p[r] === l ? undefined : l })); setHold(null); if (!exp) setSel(null); };
  const bind = useTapDrag((l) => (sel ? put(sel, +l) : setHold(hold === +l ? null : +l)), (l, r) => { if (r && tag[r] !== +l) put(r, +l); });
  const tapReason = (id: string) => (hold !== null ? put(id, hold) : setSel(sel === id ? null : id));
  const list = REASONS.slice(0, two ? 6 : 4);
  const cur = REASONS.find((r) => r.id === sel);
  const row = (r: (typeof REASONS)[number], i: number) => {
    const l = tag[r.id], good = l !== undefined && r.ok.includes(l);
    if (i >= shown) return <div key={r.id} style={{ flex: 1, border: "3px dashed var(--rule)", borderRadius: 8 }} />;
    return (
      <button key={r.id} type="button" data-drop={r.id} aria-pressed={sel === r.id} onClick={() => tapReason(r.id)} style={{ flex: 1, minHeight: 72, display: "flex", alignItems: "center", gap: two ? 14 : 24, padding: "8px 24px", textAlign: "left", background: sel === r.id ? "#fff6d0" : "#fff", border: `${sel === r.id ? 6 : 3}px solid ${sel === r.id ? "#1d2b24" : exp && l !== undefined ? (good ? "#1b7355" : "#c93a22") : "#5d7568"}`, borderRadius: 8, fontSize: two ? 38 : 42, fontWeight: 500, lineHeight: 1.3 }}>
        <span style={{ flex: 1 }}><b>{r.id}.</b> {r.t}</span>
        <span style={{ display: "flex", flexDirection: two ? "column" : "row", gap: two ? 4 : 14, alignItems: two ? "flex-end" : "center", flex: "none" }}>
          {exp && l !== undefined && <b style={{ fontSize: 28, color: good ? "#1b7355" : "#c93a22" }}>{good ? "맞음" : "다시 보기"}</b>}
          {l !== undefined ? <Tag i={l} size={two ? 28 : 38} /> : <span style={{ border: "3px dashed #8fa398", borderRadius: 8, padding: "6px 22px", fontSize: 28, color: "#5b6e64" }}>이름표</span>}
        </span>
      </button>
    );
  };
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 16 }}>
      {two ? <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1040px 1fr", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{list.slice(0, 4).map((r, i) => row(r, i))}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{list.slice(4).map((r, i) => row(r, i + 4))}</div>
      </div> : <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>{list.map((r, i) => row(r, i))}</div>}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${two ? 3 : 4},1fr)`, gap: 14 }}>
        {LABELS.slice(0, two ? 6 : 4).map((l, i) => <button key={l.t} type="button" aria-label={`이름표 ${i + 1} ${l.t}`} aria-pressed={hold === i} {...bind(String(i))} style={{ touchAction: "none", minHeight: 76, background: hold === i ? "#fff6d0" : "#dce8e0", border: sel || hold === i ? "4px dashed #1d2b24" : "4px solid var(--rule)", borderRadius: 10, padding: "8px 10px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}><Tag i={i} size={36} />{!two && <span style={{ fontSize: 28, lineHeight: 1.25 }}>{l.d}</span>}</button>)}
      </div>
      <div className="hv-why" style={{ minHeight: 84 }}><Btn on={exp} onClick={() => setExp(!exp)}>{exp ? "해설 가리기" : "해설 보기"}</Btn>
        <p style={{ fontSize: 32 }}>{exp ? (cur ? <><span style={{ fontWeight: 700 }}>{cur.id}: {cur.ok[0] + 1} {LABELS[cur.ok[0]].t}.</span> {cur.why}</> : "이유를 누르면 해설이 나온다.") : sel ? "붙일 이름표를 누른다." : hold !== null ? "이 이름표를 붙일 이유를 누른다." : "이유를 누르고 이름표를 누른다. 같은 이름표를 다시 누르면 떨어진다."}</p>
        <Btn onClick={() => { setTag((p) => { const n = { ...p }; list.slice(two ? 4 : 0).forEach((r) => delete n[r.id]); return n; }); setSel(null); setHold(null); }}>{two ? "새 이름표 떼기" : "모두 떼기"}</Btn></div>
    </div>
  );
}
