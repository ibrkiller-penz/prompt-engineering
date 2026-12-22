import type { CSSProperties, ReactNode } from "react";
// 활동지(A4 한 쪽) 부품. 크기는 mm·pt 로 적는다.
export function Sheet({ n, title, ask, children, code }: { n: number; title: string; ask: string; children: ReactNode; /** 주제별 판처럼 여러 장일 때 구분 */ code?: string }) {
  return <article className="hs"><header><h1><span>{n}차시</span>{title}{code && <em>{code}</em>}</h1><p className="hs-name">학년 <u /> 반 <u /> 번호 <u /> 이름 <u className="w" /></p></header><p className="hs-ask">오늘의 질문: {ask}</p>{children}</article>;
}
export const Case = ({ children, sample = true }: { children: ReactNode; sample?: boolean }) => <section className="hs-case">{sample && <b className="hs-tag">수업용으로 만든 예시</b>}{children}</section>;
export const Q = ({ n, title, children }: { n: number | string; title: ReactNode; children?: ReactNode }) => <section className="hs-q"><h2><b>{n}</b>{title}</h2>{children}</section>;
export const Lines = ({ n = 2, h = 9 }: { n?: number; h?: number }) => <div>{Array.from({ length: n }, (_, i) => <i key={i} className="hs-line" style={{ height: `${h}mm` }} />)}</div>;
/** 표. h 는 본문 줄 높이(mm) */
export function STable({ head, rows, widths, h = 10 }: { head?: ReactNode[]; rows: ReactNode[][]; widths?: string[]; h?: number }) {
  return <table className="hs-t">{widths && <colgroup>{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup>}{head && <thead><tr>{head.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>}<tbody>{rows.map((r, i) => <tr key={i} style={{ height: `${h}mm` }}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table>;
}
export const Gap = ({ w = 30 }: { w?: number }) => <u className="hs-gap" style={{ width: `${w}mm` } as CSSProperties} />;
