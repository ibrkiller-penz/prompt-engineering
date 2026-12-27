import { useStep } from "./store";
import type { ReactNode } from "react";
import { Page } from "./kit";
import { lv } from "./level";
import type { Slide } from "./types";

function Closing({ n, slide }: { n: number; slide: Slide }) {
  if (useStep() <= (slide.steps ?? 0)) return slide.view;
  return (
    <Page title="처음에 읽은 이야기">
      <div className="hv-close">
        <div>{lv().openings[n].lines.map((x) => <p key={x}>{x}</p>)}</div>
        <p className="hv-close-q">{lv().closings[n].q.replace(/”(?=[가-힣])/g, "”\u2060")}</p>
      </div>
    </Page>
  );
}
/** 끝 장에 여는 글과 닫는 물음을 붙인다. 장 수와 시간은 그대로이고 단계가 하나 생긴다 */
export const withClosing = (n: number, s: Slide): Slide => {
  const c = lv().closings[n]; if (!c || !lv().openings[n]) return s;
  return {
    ...s, steps: (s.steps ?? 0) + 1, tail: true, view: <Closing n={n} slide={s} />,
    say: [...s.say, `(시간이 있으면 [다음]을 한 번 더 누른다.) ${lv().id === "elementary" ? "처음에 읽은 이야기로 돌아가 봐요." : "처음에 읽은 글로 돌아가 봅시다."} ${c.q}`],
    tip: [...(s.tip ?? []), `맨 끝에 여는 글과 닫는 물음이 나온다. 말로만 20초, 한 명만 듣는다. 쓰지 않는다. 시간이 없으면 건너뛴다. 들을 답: ${c.a}`],
  };
};

/** 이름 장의 마지막 단계. 도구 한 장에 쓸 이름을 크게 보인다 */
function ToolStep({ n, steps, name, children }: { n: number; steps: number; name: string; children: ReactNode }) {
  if (useStep() <= steps) return children;
  const elem = lv().id === "elementary";
  return (
    <Page title="도구 한 장">
      <div className="hv-tool">
        <b>{n}번 줄</b>
        <div><p>도구 이름</p><h2>{name}</h2></div>
        <div><p>언제 쓰나</p><h3>{elem ? "내 말로 짧게 쓴다. 낱말 하나면 된다." : "내 말로 한 줄 쓴다."}</h3></div>
      </div>
    </Page>
  );
}
/** 도구 한 장. 이름을 붙인 장에 한 줄 쓰기를, 단원을 되살리는 장에 써 본 줄 표시를 붙인다 */
const REVIEW: Record<number, [slide: string, lines: string]> = { 5: ["last", "1번부터 4번까지"], 9: ["review", "5번부터 8번까지"], 13: ["review", "9번부터 12번까지"] };
const names = (a: number, b: number) => lv().tools.slice(a - 1, b).map((t, i) => `${a + i}번 ${t[1]}`).join(" / ");
/** 뒤에서 다시 나오는 손든 수. 이 장들만 센다 */
const COUNT: Record<number, string[]> = { 1: ["vote1", "vote2", "vote3"], 2: ["source"], 3: ["look", "login"], 7: ["check1", "check2"], 8: ["taeo", "ask"], 9: ["law"], 10: ["three"], 12: ["t1"], 13: ["fridge1", "pen1", "bag"], 16: ["again"] };
export const withTool = (n: number, s0: Slide): Slide => {
  const count = COUNT[n]?.includes(s0.id) && (lv().id !== "elementary" || n < 8 || n === 13 || n === 16);
  const s = count ? { ...s0, tip: ["이 장은 손든 수를 센다. 뒤에 다시 보거나 앞뒤를 견준다.", ...(s0.tip ?? [])] } : s0;
  const elem = lv().id === "elementary", t = lv().tools[n - 1], r = REVIEW[n];
  /** 중등 1차시와 14차시는 시간이 빠듯해 이름만 쓴다 */ const tight = lv().id === "middle" && (n === 1 || n === 14);
  if (t?.[0] === s.id) return {
    ...s, steps: (s.steps ?? 0) + 1, tail: true, view: <ToolStep n={n} steps={s.steps ?? 0} name={t[1]}>{s.view}</ToolStep>,
    say: [...s.say, `([다음]을 ${s.steps ? "한 번 더 " : ""}눌러 도구 이름을 띄운다.) ` + (n === 1 ? (elem ? "뒤집어 둔 도구 한 장을 펴고, 맨 위에 내 이름부터 써요. 이 종이는 걷지 않아요. 공책에 끼워 갖고 다녀요. " : "뒤집어 둔 도구 한 장을 펴고, 맨 위에 이름부터 쓰세요. 이 종이는 걷지 않습니다. 공책이나 파일에 끼워 갖고 다니세요. ") : "")
      + (elem ? `도구 한 장 ${n}번 줄에 이름을 써요. ‘${t[1]}’. 그 옆에 언제 쓸지 짧게 써요. 낱말 하나면 돼요.` : `도구 한 장 ${n}번 줄에 이름을 쓰세요. ‘${t[1]}’. ${tight ? "‘언제 쓰나’는 수업 끝에 활동지를 걷는 동안 씁니다. 10초입니다." : "그 옆에 언제 쓸지 내 말로 한 줄 씁니다. 30초입니다."}`)],
    tip: [...(s.tip ?? []), `도구 한 장 ${n}번 줄의 ‘언제 쓰나’ 보기: ${t[2]}. 학생 말이 달라도 언제인지가 들어 있으면 된다. 시간이 모자라면 이름만 쓴다. ‘언제 쓰나’는 수업 끝에 활동지를 걷는 동안 채운다.${n === 1 ? ` 도구 한 장은 ${lv().id === "middle" ? "4장에서" : "수업을 시작할 때"} 활동지와 함께 나눠 주고 뒤집어 두게 한다.` : ""}`],
  };
  if (r && s.id === "cover") return { ...s, say: [...s.say.slice(0, -1), `${s.say[s.say.length - 1]} ${elem ? "도구 한 장을 책상 위에 꺼내 둬요." : "도구 한 장을 책상 위에 꺼내 두세요."}`] };
  if (r?.[0] === s.id) return {
    ...s,
    say: [elem ? `도구 한 장을 꺼내요. ${r[1]} 보고, 수업이 아닐 때 한 번이라도 써 본 줄에 ○표 해요. ○가 몇 개인지 손가락으로 들어 줘요.` : `도구 한 장을 꺼내세요. ${r[1]} 보고, 수업 밖에서 한 번이라도 써 본 줄에 ○표 합니다. ○가 몇 개인지 손가락으로 들어 주세요. 20초입니다.`, ...s.say],
    tip: [...(s.tip ?? []), `○는 손만 보고 점수와 잇지 않는다. 0개가 많으면 “어느 줄이 쓰기 어려웠나요?”를 한 명에게 묻는다. 새 종이를 받았거나 빈 줄이 있는 학생에게는 도구 이름만 받아 적게 한다: ${names(n - 4, n - 1)}.`, elem && n !== 5 ? "종이는 1장 끝에 꺼내 두게 한다. 이 일에 1분이 넘었으면 ○가 몇 개인지 묻는 것을 빼고 바로 문제로 간다." : "종이는 1장 끝에 꺼내 두게 한다. 이 일에 1분이 넘었으면 짝에게 말하기를 빼고 바로 문제로 간다."],
  };
  return s;
};
