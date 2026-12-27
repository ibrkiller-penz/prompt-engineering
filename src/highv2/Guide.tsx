import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Brief } from "./briefs/types";
import { Doc } from "./Doc";
import { loadBrief } from "./load";
import { base, lv } from "./level";
import highText, { Tb, type GuideText } from "./guideText";
import midText from "../midv2/guideText";
import elemText from "../elemv2/guideText";


const TEXT: Record<string, GuideText> = { high: highText, middle: midText, elementary: elemText };
const TOC: [string, string][] = [["first", "처음 한 번 할 일"], ["study", "수업 전에 공부하기"], ["start", "수업 시작"], ["hour", "한 시간의 흐름"], ["all", "16차시 수업 내용"], ["board", "칠판 화면 쓰는 법"], ["paper", "활동지 모으기"], ["skip", "빠지는 주가 생기면"], ["score", "평가에 쓴다면"], ["device", "기기나 AI를 쓰는 날"], ["next", "내년에 확인할 것"]];

export default function Guide() {
  const V2 = base(), g = TEXT[lv().id];
  const [bs, setBs] = useState<(Brief | undefined)[]>([]);
  useEffect(() => { let ok = true; Promise.all(lv().lessons.map((l) => loadBrief(l.n))).then((x) => ok && setBs(x), () => {}); return () => { ok = false; }; }, []);
  useEffect(() => { document.title = `수업 안내: ${lv().short} v2`; }, []);
  return (
    <Doc nav={<><Link to={V2}>차시 목록</Link><a className="hw-pdf" href={`${lv().pdf}/guide.pdf`} download={`${lv().short}_수업안내.pdf`}>A4 PDF 내려받기</a></>} toc={TOC.map(([id, t]) => ({ id, t: id === "device" ? g.deviceTitle ?? t : t }))}>
      <h1>{lv().name} 수업 안내</h1>
      <p className="hr-one">{g.one}</p>
      <div className="hd-two">
<div>      <section id="first"><h2>처음 한 번 할 일</h2>{g.first}</section>
      <section id="study"><h2>수업 전에 공부하기</h2><p>차시 선택 화면 아래에서 ‘수업 방법’을 고르고 차시를 누른다. 수업 화면의 도구줄에서도 열린다. 수업 취지와 방향, 꼭 알아야 할 내용, 장마다 읽어 줄 말과 이끄는 법, 정답, 학생이 물을 만한 것과 답이 있다. A4 세로 PDF로 내려받을 수 있다. AI를 잘 몰라도 이것만 읽으면 수업할 수 있게 썼다.</p></section></div>
<div>      <section id="start"><h2>수업 시작</h2><p>차시를 열면 제목보다 짧은 글 네 줄이 먼저 나온다. 천천히 읽고 3초쯤 기다린 뒤 [다음]을 누르면 제목이 나온다. 뜻을 묻거나 풀어 주지 않아도 된다.</p><p>수업하는 동안에는 새로 고침을 누르지 않는다. 투표 수와 모둠은 남지만, 옮기던 카드와 재던 시간은 처음으로 돌아간다.</p></section>
<section id="hour"><h2>한 시간의 흐름</h2>{g.hour}</section></div>
      </div>
      <section id="all" className="hg-all"><h2>16차시 수업 내용</h2>
        {lv().units.map((u) => <div key={u.n} className="hg-unit" style={{ ["--unit" as string]: u.color }}><h3>{u.n}단원 {u.name}<small>{u.ask}</small></h3><p>{lv().unitWhy[u.n]}</p>
          <div className="hg-grid">{lv().lessons.slice((u.n - 1) * 4, u.n * 4).map((l) => { const b = bs[l.n - 1]; return <article key={l.n}><h4><b>{l.n}</b>{l.title}</h4>{b && <><p>{b.one}</p><ul>{b.flow.map((x) => <li key={x}>{x}</li>)}</ul></>}<p className="hg-go no-print"><Link to={`${V2}/${l.n}/how`}>수업 방법</Link><Link to={`${V2}/${l.n}`}>수업 열기</Link><a href={`${lv().pdf}/${String(l.n).padStart(2, "0")}.pdf`} download={`${lv().short}_수업방법_${String(l.n).padStart(2, "0")}차시.pdf`}>PDF</a></p></article>; })}</div></div>)}
      </section>
      <div className="hd-one">      <section id="board"><h2>칠판 화면 쓰는 법</h2><Tb head={["하고 싶은 일", "방법"]} rows={[
        ["다음, 이전", "아래 양쪽의 ▶ ◀ 단추. 자판은 화살표, 스페이스, PageUp, PageDown(발표용 리모컨도 된다)"],
        ["원하는 장으로", "아래 왼쪽의 목차"],
        ["글씨 쓰기", "펜이나 형광펜을 누르고 색을 고른다. 다시 화면의 단추를 누르려면 ‘선택’을 누른다. 쓴 글씨는 장마다 따로 남고, ‘되돌리기’는 마지막에 쓴 것 하나를 지운다. ‘판서 지움’을 잘못 눌렀을 때도 ‘되돌리기’로 살린다. 장을 넘기면 저절로 ‘선택’으로 돌아온다"],
        ["시간 재기", "시간이 필요한 활동 장에 타이머가 들어 있다"],
        ["학생 고르기", "뽑기 단추. 우리 반 끝 번호를 맞춰 두면 뽑은 번호를 다시 뽑지 않는다. 이름은 넣지 않는다"],
        ["화면 가리기", "가리기 단추 또는 B"],
        ["다시 하기", "‘이 장 다시’ 단추. 이 장의 단계와 고른 것을 처음으로 돌린다"],
        ["반 바꾸기", "반 이름 단추. 투표 수와 모둠 주제는 반마다 남고, 쓴 글씨와 고른 것은 지워진다"],
        ["교사 대본", "대본 단추. 화면을 확장해서 쓰면 대본이 지금 장을 따라간다. 인쇄해도 된다"],
      ]} /></section></div>
      <div className="hd-two">
<div>      <section id="paper"><h2>활동지 모으기</h2>{g.paper}<h3>도구 한 장만은 학생이 갖는다</h3><p>1차시{lv().id === "middle" ? " 4장에서" : "를 시작할 때"} 활동지와 함께 나눠 주고 걷지 않는다. 차시마다 이름을 붙이는 장의 끝에 도구 이름이 크게 나오면, 이름과 언제 쓸지를 한 줄씩 쓴다. 5, 9, 13차시 첫머리에는 수업 밖에서 써 본 줄에 ○표를 한다. ○는 점수와 잇지 않는다. 잃어버렸거나 결석한 학생을 위해 교실에 여분을 둔다. 5, 9, 13차시에는 그 장의 도움말에 적힌 앞 단원 도구 이름만 받아 적게 하고, 16차시 ‘활동지 넘겨 보기’ 장의 화면을 보고 다시 채우게 한다. <Link to={`${V2}/tool`}>도구 한 장 인쇄</Link></p></section></div>
<div>      <section id="skip"><h2>빠지는 주가 생기면</h2>{g.skip}</section>
      <section id="device"><h2>{g.deviceTitle ?? "학생 기기나 AI를 쓸 수 있는 날"}</h2>{g.device}</section></div>
      </div>
      <div className="hd-one">      <section id="score"><h2>평가에 쓴다면</h2>{g.score}<h3>활동지에서 볼 칸</h3><Tb head={["요소", "볼 칸", "하나만 본다면"]} rows={lv().looks.map(([a, b, c]) => [a, b, <b key="c">{c}</b>])} /><p>다 볼 시간이 없으면 요소마다 굵은 한 칸만 본다. 한 학기에 네 번이다. 16차시에는 모둠 곁에서 들은 것도 함께 적는다. <Link to={`${V2}/record`}>반 기록표 인쇄</Link>는 번호만 있고 이름은 쓰지 않는다.</p></section></div>
      <section id="next"><h2>내년에 다시 확인할 것</h2>{g.next}</section>
    </Doc>
  );
}
