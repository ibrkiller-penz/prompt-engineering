import { useSaved } from "./store";
/** 프로젝트 주제. 14~16차시와 함께 쓴다 */
export type Topic = "가" | "나" | "다" | "라";
export const TOPICS: Topic[] = ["가", "나", "다", "라"];
export type Stage = "초안" | "검토본" | "확정본";
export const STAGES: Stage[] = ["초안", "검토본", "확정본"];
/** 모둠 수(1~8). 반마다 남는다 */
export const useGroupCount = () => useSaved<number>("groups", 6);
/** 모둠 번호 → 주제. 13차시에서 고르고 14·15·16차시가 읽는다. 비어 있으면 그 장에서 바로 고를 수 있게 한다 */
export const useTopics = () => useSaved<Record<number, Topic | undefined>>("topics", {});
/** 모둠 번호 → 상태. 15차시에서 바꾸고 16차시가 읽는다 */
export const useStages = () => useSaved<Record<number, Stage | undefined>>("stages", {});
