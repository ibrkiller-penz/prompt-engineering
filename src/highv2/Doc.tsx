import { useEffect, useState, type ReactNode } from "react";
import "./hv2.css";

/** 교사용 읽는 쪽의 틀. 모니터에서는 왼쪽에 차례가 늘 보이고, 인쇄(A4 세로)와 좁은 화면에서는 차례가 사라진다 */
export function Doc({ nav, toc, children }: { nav: ReactNode; toc: { id: string; t: ReactNode; sub?: boolean }[]; children: ReactNode }) {
  const [at, setAt] = useState("");
  const ids = toc.map((x) => x.id).join();
  useEffect(() => {
    // 주소에 #s5 처럼 자리가 있으면 그리로 간다. 그림 자리가 정해져 있어서 바로 옮겨도 밀리지 않는다
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    const f = () => { let c = ""; for (const id of ids.split(",")) { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < 160) c = id; } setAt(c); };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("hashchange", f); return () => { removeEventListener("scroll", f); removeEventListener("hashchange", f); };
  }, [ids]);
  useEffect(() => { document.querySelector(".hd-toc .on")?.scrollIntoView({ block: "nearest" }); }, [at]);
  return (
    <div className="hc hr hw hd">
      <nav className="no-print">{nav}</nav>
      <div className="hd-body">
        <aside className="hd-toc no-print" aria-label="차례">{toc.map((x) => <a key={x.id} href={`#${x.id}`} className={(x.sub ? "sub" : "") + (at === x.id ? " on" : "")}>{x.t}</a>)}</aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
