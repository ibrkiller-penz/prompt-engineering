import { lv } from "./level";

const Name = () => <p className="hs-name">학년 <u /> 반 <u /> 번호 <u /> 이름 <u className="w" /></p>;
/** 도구 한 장. 학생이 갖고 다닌다. 이름과 언제 쓰나는 수업에서 쓰므로 비워 둔다 */
export function ToolSheet() {
  const elem = lv().id === "elementary";
  return (
    <article className="hs"><header><h1>{elem ? "첫 번째 답은 시작이다" : "첫 결과는 시작이다"}<em>도구 한 장</em></h1><Name /></header>
      <p className="hs-ask">{elem ? "걷지 않아요. 공책에 끼워 갖고 다녀요. 수업이 아닐 때 써 본 줄에 ○표 해요." : "걷지 않는다. 공책이나 파일에 끼워 갖고 다닌다. 수업 밖에서 써 본 줄에 ○표 한다."}</p>
      <table className="hs-t hs-tool"><colgroup><col style={{ width: "13%" }} /><col style={{ width: "7%" }} /><col style={{ width: "30%" }} /><col style={{ width: "36%" }} /><col style={{ width: "14%" }} /></colgroup>
        <thead><tr><th>단원</th><th>차시</th><th>도구 이름</th><th>언제 쓰나</th><th>써 본 줄 ○</th></tr></thead>
        <tbody>{lv().units.flatMap((u) => { const ns = lv().tools.map((_, i) => i + 1).filter((n) => Math.ceil(n / 4) === u.n); return ns.map((n, i) => <tr key={n} className={i ? "" : "u"}>{i === 0 && <th rowSpan={ns.length} style={{ borderLeft: `3mm solid ${u.color}` }}>{u.name}</th>}<td className="n">{n}</td><td /><td /><td /></tr>); })}</tbody></table>
    </article>
  );
}
/** 반 기록표. 교사가 네 번 본 것을 적는다. 이름은 쓰지 않는다 */
export function RecordSheet() {
  return (
    <article className="hs"><header><h1>반 기록표<em>교사용</em></h1><p className="hs-name">학년 <u /> 반 <u /></p></header>
      <p>○ 잘함, △ 보통, 빈칸은 {lv().id === "elementary" ? "도움이 필요함" : "더 필요함"}. 이름은 쓰지 않는다. 점수로 쓸지는 교사가 정한다.</p>
      <table className="hs-t hs-rec"><colgroup><col style={{ width: "9%" }} />{lv().looks.map((l) => <col key={l[0]} />)}<col style={{ width: "19%" }} /></colgroup>
        <thead><tr><th>번호</th>{lv().looks.map((l) => <th key={l[0]}>{l[0]}<span>{l[2]}</span></th>)}<th>메모</th></tr></thead>
        <tbody>{Array.from({ length: 32 }, (_, i) => <tr key={i}><td className="n">{i + 1}</td><td /><td /><td /><td /><td /></tr>)}</tbody></table>
    </article>
  );
}
