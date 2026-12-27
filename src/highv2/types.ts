import type { ReactNode } from "react";

/** 칠판 화면 한 장 */
export interface Slide {
  /** 차시 안에서 겹치지 않는 영문 id. 저장 키로도 쓴다 */
  id: string;
  /** 목차에 보이는 짧은 이름 */
  name: string;
  min: number;
  /** [다음]을 누를 때마다 하나씩 드러나는 단계 수. 없으면 0 */
  steps?: number;
  /** 마지막 단계가 덧붙인 화면(도구 이름, 닫는 물음)이다. 붙이는 쪽에서 넣는다 */
  tail?: boolean;
  view: ReactNode;
  /** 교사 말. 한 항목이 한 문단 */
  say: string[];
  /** 예상 반응과 되받는 말 */
  expect?: { q: string; a: string }[];
  /** 조작 방법, 정답, 짚을 점 등 교사만 볼 것 */
  tip?: string[];
}

export interface Lesson {
  n: number;
  slides: Slide[];
  /** 교사 메모(시간 조절, 오해, 예시 답, 준비물, 출처 등) */
  memo: { title: string; items: string[] }[];
}
