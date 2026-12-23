import { useStep } from "./store";
import { Pic } from "./kit";
import { lv } from "./level";
import type { Slide } from "./types";

function Opening({ n, slide }: { n: number; slide: Slide }) {
  const { lines, img, tall } = lv().openings[n];
  if (useStep() > 0) return slide.view;
  return (
    <div className={"hv-cover hv-open" + (img ? "" : " wide")}>
      <div className="hv-cover-t">{lines.map((x) => <p key={x}>{x}</p>)}</div>
      {img && (tall ? <Pic src={img} alt="" w={560} style={{ height: 747, objectFit: "cover", objectPosition: "left center" }} /> : <Pic src={img} alt="" w={820} />)}
    </div>
  );
}

/** 표지 앞에 여는 글을 붙인다. 장 수와 시간은 그대로이고, 표지에 단계가 하나 생긴다 */
export const withOpening = (n: number, s: Slide): Slide => lv().openings[n] ? {
  ...s, name: "여는 글과 표지", steps: 1, view: <Opening n={n} slide={s} />,
  say: [`(천천히 읽는다. 학생 한 명이 읽어도 좋다.) ${lv().openings[n].lines.join(" ")}`, "(3초쯤 말없이 기다린다. 뜻은 묻지도 풀지도 않는다. [다음]을 누르면 제목이 나온다.)", ...s.say],
  tip: ["여는 글은 수업을 위해 지어낸 짧은 이야기다. 읽는 데 20초쯤 걸린다.", ...(s.tip ?? [])],
} : s;
