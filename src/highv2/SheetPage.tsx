import { useEffect, useState, type ComponentType } from "react";
import { Link, useParams } from "react-router-dom";
import { base } from "./level";
import { loadSheet } from "./load";
import { RecordSheet, ToolSheet } from "./ToolSheet";
import "./hv2.css";

const ONLY = { tool: ["도구 한 장", ToolSheet], record: ["반 기록표", RecordSheet] } as const;
/** only 가 있으면 도구 한 장이나 반 기록표만, 차시가 있으면 그 차시만, 없으면 도구 한 장과 16차시를 모두 낸다 */
export default function SheetPage({ only }: { only?: keyof typeof ONLY }) {
  const p = useParams().n; const n = p ? Number(p) : 0;
  const [cs, setCs] = useState<ComponentType[] | null>();
  useEffect(() => {
    let ok = true;
    const done = (a: ComponentType[] | null) => { if (ok) setCs(a); };
    if (only) done([ONLY[only][1]]);
    else Promise.all((n ? [n] : Array.from({ length: 16 }, (_, i) => i + 1)).map(loadSheet)).then((a) => { const x = a.filter((y): y is ComponentType => !!y); done(n ? x : [ToolSheet, ...x]); }, () => done(null));
    document.title = only ? ONLY[only][0] : n ? `활동지 ${n}차시` : "활동지 16차시";
    return () => { ok = false; };
  }, [n, only]);
  if (cs === undefined) return <p className="hs-wait">불러오는 중</p>;
  if (!cs?.length) return <p className="hs-wait">활동지를 열지 못했다. <Link to={base()}>차시 목록으로</Link></p>;
  return <div className="hs-root"><nav className="no-print"><Link to={base()}>차시 목록</Link>{only !== "tool" && <Link to={`${base()}/tool`}>도구 한 장</Link>}<span>A4 세로, 배율 100%로 인쇄한다</span><button type="button" onClick={() => print()}>인쇄</button></nav>{cs.map((C, i) => <C key={i} />)}</div>;
}
