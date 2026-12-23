import type { ReactNode } from "react";
/** 초등 활동지는 글자를 12~13pt 로 키운다. Sheet 바로 안쪽을 이것으로 감싼다. 내용이 많은 쪽은 tight */
export const Big = ({ children, tight }: { children: ReactNode; tight?: boolean }) => <div className={`es-big${tight ? " tight" : ""}`}>
  <style>{".es-big{display:flex;flex-direction:column;gap:5mm;font-size:12.5pt}.es-big .hs-case{font-size:12pt}.es-big .hs-q h2{font-size:13pt;margin-bottom:2mm}.es-big .hs-t td,.es-big .hs-t th{font-size:12pt}.es-big.tight{gap:3mm;font-size:11.5pt}.es-big.tight .hs-case{font-size:11.5pt}.es-big.tight .hs-q h2{font-size:12pt;margin-bottom:1mm}.es-big.tight .hs-t td,.es-big.tight .hs-t th{font-size:11.5pt}"}</style>
  {children}
</div>;
