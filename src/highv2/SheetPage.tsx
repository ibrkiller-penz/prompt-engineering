import { useEffect, useState, type ComponentType } from "react";
import { Link, useParams } from "react-router-dom";
import { base } from "./level";
import { loadSheet } from "./load";
import "./hv2.css";

export default function SheetPage() {
  const p = useParams().n; const n = p ? Number(p) : 0;
  const [cs, setCs] = useState<ComponentType[] | null>();
  useEffect(() => { let ok = true; Promise.all((n ? [n] : Array.from({ length: 16 }, (_, i) => i + 1)).map(loadSheet)).then((a) => ok && setCs(a.filter((x): x is ComponentType => !!x)), () => ok && setCs(null)); document.title = n ? `활동지 ${n}차시` : "활동지 16차시"; return () => { ok = false; }; }, [n]);
  if (cs === undefined) return <p className="hs-wait">불러오는 중</p>;
  if (!cs?.length) return <p className="hs-wait">활동지를 열지 못했다. <Link to={base()}>차시 목록으로</Link></p>;
  return <div className="hs-root"><nav className="no-print"><Link to={base()}>차시 목록</Link><span>A4 세로, 배율 100%로 인쇄한다</span><button type="button" onClick={() => print()}>인쇄</button></nav>{cs.map((C, i) => <C key={i} />)}</div>;
}
