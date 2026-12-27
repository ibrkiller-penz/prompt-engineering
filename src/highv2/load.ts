import type { ComponentType } from "react";
import { lv } from "./level";
import { withOpening } from "./Opening";
import { withClosing, withTool } from "./Closing";
import type { Brief } from "./briefs/types";
import type { Method } from "./methods/types";
import type { Lesson } from "./types";
// 차시 파일은 필요할 때만 받는다. lessons/L01.tsx 는 default 로 Lesson, sheets/S01.tsx 는 default 로 활동지 컴포넌트를 내보낸다.
const L = import.meta.glob<{ default: Lesson }>("../*v2/lessons/L[0-9][0-9].tsx");
const S = import.meta.glob<{ default: ComponentType }>("../*v2/sheets/S[0-9][0-9].tsx");
const dir = () => ({ high: ".", middle: "../midv2", elementary: "../elemv2" })[lv().id];
const nn = (n: number) => String(n).padStart(2, "0");
export const loadLesson = async (n: number): Promise<Lesson | undefined> => {
  const l = (await L[`${dir()}/lessons/L${nn(n)}.tsx`]?.())?.default;
  return l && { ...l, slides: l.slides.map((s) => (s.id === "cover" ? withOpening(n, withTool(n, s)) : s.id === "exit" ? withClosing(n, s) : withTool(n, s))) };
};
export const loadSheet = async (n: number) => (await S[`${dir()}/sheets/S${nn(n)}.tsx`]?.())?.default;
const B = import.meta.glob<{ default: Brief }>("../*v2/briefs/B[0-9][0-9].ts");
export const loadBrief = async (n: number) => (await B[`${dir()}/briefs/B${nn(n)}.ts`]?.())?.default;
const M = import.meta.glob<{ default: Method }>("../*v2/methods/M[0-9][0-9].ts");
export const loadMethod = async (n: number) => (await M[`${dir()}/methods/M${nn(n)}.ts`]?.())?.default;
