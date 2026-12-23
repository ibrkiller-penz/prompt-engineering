import { useContext, type ReactNode } from "react";
import { Btn, Row } from "../../highv2/kit";
import { SlideCtx, setMem, useBoard } from "../../highv2/store";
import { MiniCount } from "../../highv2/widgets/mini-count";
// 11차시 멈춤 연극(초등). 한 줄씩 나온다. 멈추면 1 손들기, 2 말 바꾸기 차례로 한다. 고등과 중등 것보다 단추를 줄였다
export const KINDS = ["못 알아들었다", "생각이 다르다"];
export function StopPlay({ lines, kind, why, fix, ex }: { lines: { who: string; t: string }[]; kind: 0 | 1; why: ReactNode; /** 바꿔 볼 줄 */ fix: number; /** 바꾼 말의 보기 */ ex: string }) {
  const { lesson, slide, step } = useContext(SlideCtx);
  const go = (k: number) => setMem(`step:${lesson}:${slide}`, k);
  const [stop, setStop] = useBoard("stop", false);
  const [v, setV] = useBoard("v", [0, 0]);
  const [ans, setAns] = useBoard("ans", false);
  const [change, setChange] = useBoard("change", false);
  const [say, setSay] = useBoard("say", "");
  const [show, setShow] = useBoard("ex", false);
  const last = lines.length - 1;
  const again = () => { setStop(false); setChange(false); setAns(false); setShow(false); go(0); };
  return <Row gap={36} style={{ flex: 1, minHeight: 0 }}>
    <section aria-label="대본" style={{ flex: 1, minWidth: 0, background: "#fff", border: `10px solid ${change ? "#1b7355" : stop ? "#c93a22" : "#fff"}`, borderRadius: 8, padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
      {lines.map((l, i) => i <= step && !(change && i > fix) && <div key={i} style={{ display: "flex", gap: 20, padding: "10px 20px", borderRadius: 8, fontSize: 50, lineHeight: 1.36, fontWeight: 500, background: !stop && i === step ? "#ffe27a" : undefined }}>
        <b style={{ flex: "none", width: 124, color: l.who === "AI" ? "#1f66a8" : "var(--unit)" }}>{l.who}</b><span style={change && i === fix ? { textDecoration: "line-through", color: "#5b6e64" } : undefined}>{l.t}</span></div>)}
      {change && <label style={{ display: "flex", gap: 20, alignItems: "center", background: "#fff6d0", border: "5px solid #e4cd74", borderRadius: 8, padding: "10px 16px" }}><b style={{ flex: "none", width: 124, fontSize: 42, lineHeight: 1.2 }}>바꾼<br />말</b><textarea aria-label="바꾼 말" value={say} onChange={(e) => setSay(e.target.value)} placeholder="여기에 쓴다" spellCheck={false} style={{ flex: 1, height: 150, resize: "none", background: "transparent", fontSize: 50, fontWeight: 700, lineHeight: 1.4, userSelect: "text", WebkitUserSelect: "text" }} /></label>}
    </section>
    <aside style={{ width: 620, flex: "none", display: "flex", flexDirection: "column", gap: 14 }}>{!stop ? <>
      <button type="button" onClick={() => setStop(true)} style={{ width: 430, height: 430, margin: "0 auto", background: "#c93a22", color: "#fff", fontSize: 140, fontWeight: 700, clipPath: "polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)" }}>멈춤</button>
      <p style={{ fontSize: 48, fontWeight: 700, textAlign: "center", lineHeight: 1.4 }}>말이 어긋나면<br />다 같이 “멈춤!”</p>
      <Row gap={16} style={{ marginTop: "auto" }}><Btn big disabled={step >= last} onClick={() => go(step + 1)} style={{ flex: 1 }}>{step >= last ? "끝 줄이다" : "다음 줄"}</Btn><Btn onClick={again}>처음부터</Btn></Row>
    </> : !change ? <>
      {KINDS.map((k, i) => <div key={k} style={{ background: "#fff", border: ans && i === kind ? "9px solid #1b7355" : "3px solid #bccdc3", borderRadius: 10, padding: 8, textAlign: "center" }}><p style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.3, marginBottom: 2 }}>{k}</p><MiniCount label={k} value={v[i]} onChange={(n) => setV((p) => p.map((x, j) => (j === i ? n : x)))} /></div>)}
      <Btn big on={ans} onClick={() => setAns(!ans)}>{ans ? "답 가리기" : "답 보기"}</Btn>
      <p style={{ flex: 1, fontSize: 48, fontWeight: 700, lineHeight: 1.4 }}>{ans && why}</p>
      <Row gap={16}><Btn big kind="fill" onClick={() => setChange(true)} style={{ flex: 1 }}>말 바꾸기</Btn><Btn onClick={() => setStop(false)}>이어 읽기</Btn></Row>
    </> : <>
      <p style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.4 }}>{lines[fix].who}의 말을<br />바꿔 보자.</p>
      <p style={{ fontSize: 50, lineHeight: 1.5 }}>{kind ? "까닭을 물어보면 어떨까?" : "더 자세히 말하면 어떨까?"}</p>
      <Btn big on={show} onClick={() => setShow(!show)}>{show ? "보기 가리기" : "보기 하나"}</Btn>
      {show && <p style={{ background: "#fff6d0", border: "3px solid #e4cd74", borderRadius: 8, fontSize: 50, fontWeight: 700, padding: "16px 24px", lineHeight: 1.4 }}>“{ex}”</p>}
      <Row gap={16} style={{ marginTop: "auto" }}><Btn onClick={() => { setChange(false); setShow(false); }} style={{ flex: 1 }}>손든 수로</Btn><Btn onClick={again} style={{ flex: 1 }}>처음부터</Btn></Row>
    </>}</aside>
  </Row>;
}
