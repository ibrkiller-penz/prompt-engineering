import { LESSONS, UNITS } from "./meta";
import { UNIT_WHY } from "./methods/types";
import { OPENINGS } from "./openings";
import { CLOSINGS } from "./closings";
import { LOOKS, TOOLS } from "./tools";
import type { Look, Tool } from "./tooltypes";
import mid from "../midv2/conf";
import elem from "../elemv2/conf";

/** 학교급마다 다른 것. 화면 틀(highv2)은 셋이 함께 쓰고, 내용은 highv2, midv2, elemv2 폴더에 따로 둔다 */
export interface Conf {
  id: "high" | "middle" | "elementary"; name: string; short: string; min: number;
  /** 첫 화면 큰 제목과 휴대폰 목록의 소개 */
  slogan: string; lead: string;
  units: { n: number; name: string; ask: string; color: string }[];
  lessons: { n: number; title: string; ask: string; act: string }[];
  unitWhy: Record<number, string>;
  openings: Record<number, { lines: string[]; img?: string; tall?: boolean }>;
  closings: Record<number, { q: string; a: string }>;
  tools: Tool[]; looks: Look[];
  /** 그림 폴더, PDF 폴더, 브라우저 저장 머리말 */
  img: string; pdf: string; key: string;
  /** 대화에서 오른쪽에 서는 주인공 */
  mains: string[];
  /** 미리 받아 둘 그림 */
  pics: string[];
}
const high: Conf = {
  id: "high", name: "고등학교", short: "고등", min: 50, slogan: "첫 결과는 시작이다",
  lead: "AI가 준 첫 결과를 그대로 내지 않고, 뜻을 맞추고 사실을 따져서, 내가 설명할 수 있는 결과로 끝낸다. 일주일에 한 시간, 열여섯 번. 학생 기기 없이 전자칠판과 활동지로 수업한다.",
  units: UNITS, lessons: LESSONS, unitWhy: UNIT_WHY, openings: OPENINGS, closings: CLOSINGS, tools: TOOLS, looks: LOOKS,
  img: "/img/high-v2", pdf: "/pdf/high-v2", key: "hv2:", mains: ["지민", "태오"],
  pics: ["jimin-first-smile", "word-chain", "app-queue", "long-script", "taeo-blank-note", "back-to-back", "too-many-leaflets", "empty-book", "leftover-scale", "two-at-table", "name-line", "small-fridge", "memo-restart", "asked-question"].map((x) => `/img/high-v2/${x}.webp`).concat(["brick-level", "lesson-04", "lesson-05", "lesson-12"].map((x) => `/img/prompt/${x}.webp`)),
};
const ALL = { high, middle: mid, elementary: elem };
/** 지금 주소(/prompt/<학교급>/v2)의 설정 */
export const lv = (): Conf => ALL[location.pathname.split("/")[2] as keyof typeof ALL] ?? high;
export const base = () => `/prompt/${lv().id}/v2`;
export const unitOf = (n: number) => lv().units[Math.floor((n - 1) / 4)];
