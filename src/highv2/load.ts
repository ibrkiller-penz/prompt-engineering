import type { ComponentType } from "react";
import type { Lesson } from "./types";
// 차시 파일은 필요할 때만 받는다. lessons/L01.tsx 는 default 로 Lesson, sheets/S01.tsx 는 default 로 활동지 컴포넌트를 내보낸다.
const L = import.meta.glob<{ default: Lesson }>("./lessons/L*.tsx");
const S = import.meta.glob<{ default: ComponentType }>("./sheets/S*.tsx");
const nn = (n: number) => String(n).padStart(2, "0");
export const loadLesson = async (n: number) => (await L[`./lessons/L${nn(n)}.tsx`]?.())?.default;
export const loadSheet = async (n: number) => (await S[`./sheets/S${nn(n)}.tsx`]?.())?.default;
