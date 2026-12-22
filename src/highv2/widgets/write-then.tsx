import type { ReactNode } from "react";
import { Col, Hint, Page, Row, Timer } from "../kit";
import { useStep } from "../store";
import { Side, useTimer } from "./projects-ui";
/** 나가기 전 한 줄: 쓰는 동안 타이머가 가고, 시간이 끝나거나 [다음]을 누르면 아래 글이 드러난다. slide.steps 는 after 의 수 */
export function WriteThen({ title, q, note, ex, id, sec, after = [] }: { title: string; q: ReactNode; note?: ReactNode; ex?: ReactNode; id: string; sec: number; after?: { h: string; t: ReactNode }[] }) {
  const step = useStep(); const { done } = useTimer(id, sec);
  return <Page title={title}>
    <Row gap={44} style={{ flex: 1 }}>
      <Col gap={32}>
        <p className="hv-exit-q" style={{ fontSize: 58 }}>{q}</p>
        {note && <p style={{ fontSize: 42, textWrap: "balance", whiteSpace: "pre-line" }}>{note}</p>}
        {ex && <Hint id="ex" label="예시 보기">{ex}</Hint>}
        <Col gap={24} style={{ justifyContent: "flex-end" }}>{after.map((a, i) => (done || step > i) && <div key={a.h} style={{ background: i ? "#dcefe4" : "#fff6d0", border: `2px solid ${i ? "#a5c9b4" : "#e4cd74"}`, borderRadius: 8, padding: "20px 34px" }}><b style={{ fontSize: 32, color: "var(--unit)" }}>{a.h}</b><p style={{ fontSize: i ? 40 : 50, fontWeight: i ? 500 : 700, lineHeight: 1.4, textWrap: "balance" }}>{a.t}</p></div>)}</Col>
      </Col>
      <Side><Timer id={id} sec={sec} size={220} /></Side>
    </Row>
  </Page>;
}
