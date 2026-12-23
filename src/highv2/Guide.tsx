import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Brief } from "./briefs/types";
import { Doc } from "./Doc";
import { loadBrief } from "./load";
import { LESSONS, UNITS } from "./meta";
import { UNIT_WHY } from "./methods/types";

const Tb = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => <div style={{ overflowX: "auto" }}><table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;

const V2 = "/prompt/high/v2";
const TOC: [string, string][] = [["first", "처음 한 번 할 일"], ["study", "수업 전에 공부하기"], ["start", "수업 시작"], ["hour", "한 시간의 흐름"], ["all", "16차시 수업 내용"], ["board", "칠판 화면 쓰는 법"], ["paper", "활동지 모으기"], ["skip", "빠지는 주가 생기면"], ["score", "평가에 쓴다면"], ["device", "기기나 AI를 쓰는 날"], ["next", "내년에 확인할 것"]];

export default function Guide() {
  const [bs, setBs] = useState<(Brief | undefined)[]>([]);
  useEffect(() => { let ok = true; Promise.all(LESSONS.map((l) => loadBrief(l.n))).then((x) => ok && setBs(x), () => {}); return () => { ok = false; }; }, []);
  useEffect(() => { document.title = "수업 안내: 고등 v2"; }, []);
  return (
    <Doc nav={<><Link to={V2}>차시 목록</Link><a className="hw-pdf" href="/pdf/high-v2/guide.pdf" download="수업안내.pdf">A4 PDF 내려받기</a></>} toc={TOC.map(([id, t]) => ({ id, t }))}>
      <h1>수업 안내</h1>
      <p className="hr-one">고등학생, 일주일에 한 시간(50분), 16차시. 교사는 전자칠판과 활동지로 수업하고 학생 기기는 없어도 된다.</p>
      <div className="hd-two">
<div>      <section id="first"><h2>처음 한 번 할 일</h2><ul>
        <li>수업할 컴퓨터에서 차시 목록을 열고 반 이름을 더한다. 투표 수, 모둠 주제, 모둠 상태는 그 컴퓨터의 그 브라우저에 반마다 따로 남는다. 다른 컴퓨터로 옮겨 가지 않으므로 1차시 투표 수는 종이에도 적어 둔다.</li>
        <li>수업 전에 그 시간의 차시를 한 번 열어 둔다. 연 뒤에는 인터넷이 끊겨도 그 차시를 끝까지 쓸 수 있다. 끊긴 동안 새로 고치지는 않는다.</li>
        <li>12차시에는 우리 학교의 AI 사용 규정을 적는 칸이 있다. 교사가 미리 확인해 채운다.</li>
        <li>활동지를 인쇄한다. A4 세로, 배율 100%. 14차시와 15차시는 주제별로 네 판이 있으므로 13차시에 모둠이 고른 주제를 보고 필요한 판만 인쇄한다.</li>
      </ul></section>
      <section id="study"><h2>수업 전에 공부하기</h2><p>차시 선택 화면 아래에서 ‘수업 방법’을 고르고 차시를 누른다. 수업 화면의 도구줄에서도 열린다. 수업 취지와 방향, 꼭 알아야 할 내용, 장마다 읽어 줄 말과 이끄는 법, 정답, 학생이 물을 만한 것과 답이 있다. A4 세로 PDF로 내려받을 수 있다. AI를 잘 몰라도 이것만 읽으면 수업할 수 있게 썼다.</p></section></div>
<div>      <section id="start"><h2>수업 시작</h2><p>차시를 열면 제목보다 짧은 글 네 줄이 먼저 나온다. 천천히 읽고 3초쯤 기다린 뒤 [다음]을 누르면 제목이 나온다. 뜻을 묻거나 풀어 주지 않아도 된다.</p></section>
<section id="hour"><h2>한 시간의 흐름</h2><Tb head={["시간", "할 일"]} rows={[
        ["0~5분", "지난주 그림 한 장과 짧은 문제로 되살리기"], ["5~10분", "지민이나 태오의 장면을 보고 첫 판단을 손으로 든다"], ["10~32분", "반 전체 활동. 모두 먼저 정하고, 한 명이 나와서 옮긴다"],
        ["32~37분", "방금 한 일에 이름 붙이기"], ["37~46분", "활동지에 혼자 쓰기"], ["46~50분", "두 명 읽기, 다음 주 예고"]]} />
        <p>14, 15, 16차시는 프로젝트라 흐름이 다르다. 13, 14, 15차시가 가장 빠듯하다. 시간은 교실에서 아직 재 보지 않았으므로 한 반에서 먼저 해 보고 맞춘다.</p></section></div>
      </div>
      <section id="all" className="hg-all"><h2>16차시 수업 내용</h2>
        {UNITS.map((u) => <div key={u.n} className="hg-unit" style={{ ["--unit" as string]: u.color }}><h3>{u.n}단원 {u.name}<small>{u.ask}</small></h3><p>{UNIT_WHY[u.n]}</p>
          <div className="hg-grid">{LESSONS.slice((u.n - 1) * 4, u.n * 4).map((l) => { const b = bs[l.n - 1]; return <article key={l.n}><h4><b>{l.n}</b>{l.title}</h4>{b && <><p>{b.one}</p><ul>{b.flow.map((x) => <li key={x}>{x}</li>)}</ul></>}<p className="hg-go no-print"><Link to={`${V2}/${l.n}/how`}>수업 방법</Link><Link to={`${V2}/${l.n}`}>수업 열기</Link><a href={`/pdf/high-v2/${String(l.n).padStart(2, "0")}.pdf`} download={`수업방법_${String(l.n).padStart(2, "0")}차시.pdf`}>PDF</a></p></article>; })}</div></div>)}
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
<div>      <section id="paper"><h2>활동지 모으기</h2><p>걷어서 교실에 두고 다시 쓸 때 나눠 준다. 16장을 순서대로 묶으면 포트폴리오가 된다.</p><Tb head={["남는 것", "나온 차시", "다시 쓰는 차시"]} rows={[
        ["처음 판단과 까닭", "1", "16"], ["네 질문 판정표", "4", "14"], ["되말한 문장", "5", "11, 14"], ["네 줄", "6", "8, 14"], ["확인표와 고친 숫자 문장", "9, 10", "15"], ["상대 말 되말하기와 내 의견", "11", "13"], ["사용 표시문", "12", "15"], ["결정 다섯 줄", "13", "15"], ["여섯 줄", "14", "15"], ["고친 다섯 문장, 다섯 질문", "15", "16"]]} /></section></div>
<div>      <section id="skip"><h2>빠지는 주가 생기면</h2><ul>
        <li>1차 시험은 7차시나 8차시 뒤에 두는 것이 자연스럽다. 14차시와 15차시 사이에는 시험이나 방학을 두지 않는 편이 좋다.</li>
        <li>한 시간이 빠지면 7차시를 6차시 끝 5분(목차 순서 바꾸기)으로 줄인다. 두 시간이 빠지면 3차시의 겉모습 표를 4차시 도입에 넣는다.</li>
        <li>1, 6, 9, 12, 14, 15, 16차시는 빼지 않는다.</li>
      </ul></section>
      <section id="device"><h2>학생 기기나 AI를 쓸 수 있는 날</h2><p>모든 활동은 기기 없이 할 수 있다. 쓸 수 있으면 5차시(되말하기 부탁), 9차시(실제 자료 찾기), 11차시(반대 까닭 묻기)에 5분만 쓴다. 답이 매번 다르므로 준비한 카드를 함께 둔다. 학생의 이름, 과제, 상담 내용은 넣지 않는다. 서비스마다 나이 조건과 보호자 동의 조건을 먼저 확인한다.</p></section></div>
      </div>
      <div className="hd-one">      <section id="score"><h2>평가에 쓴다면</h2><p>점수로 쓸지는 교사가 정한다. 쓰려면 해당 과목의 성취기준과 평가계획에 연결해야 한다. 이 자료의 목표 문장은 수업용으로 만든 것이고 국가 교육과정 성취기준이 아니다.</p>
        <Tb head={["요소", "볼 증거", "잘함", "보통", "더 필요함"]} rows={[
          ["뜻 맞추기", "5, 6, 14차시", "남이 읽고 끝났는지 가릴 수 있다", "조건은 있으나 해석이 갈린다", "원하는 결과가 드러나지 않는다"],
          ["사실 따지기", "9, 10, 15차시", "자료와 맞춰 보고, 못 찾은 것은 근거에서 뺀다", "맞춰 봤으나 처리가 분명하지 않다", "맞춰 본 흔적이 없다"],
          ["이유 남기기", "11, 13, 15차시", "사실과 짐작을 가리고, 고르지 않은 것과 다시 볼 때를 쓴다", "이유는 있으나 사실과 짐작이 섞인다", "결정만 있다"],
          ["밝히고 설명하기", "12, 15, 16차시", "AI가 한 일과 내가 한 일을 나누고 질문에 답한다", "나눴으나 설명이 일부 막힌다", "나누지 않았거나 설명하지 못한다"]]} />
        <p>채운 칸 수, 분량, 글씨, AI 사용 여부는 점수에 넣지 않는다. 모둠 활동도 개인이 쓴 칸으로 본다.</p></section></div>
      <section id="next"><h2>내년에 다시 확인할 것</h2><ul>
        <li>2027학년도 학업성적관리 지침과 초·중등 AI 활용 가이드 최종본. 2026년 12월 22일에는 최종본을 찾지 못했다. 나오면 12차시를 고친다.</li>
        <li>사실 자료는 2026년 12월 22일에 확인했다. 출처 주소는 각 차시 교사 대본 끝에 있다.</li>
      </ul></section>
    </Doc>
  );
}
