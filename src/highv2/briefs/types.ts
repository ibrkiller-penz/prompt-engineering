/** 선생님 먼저 읽기: 배경지식이 없는 교사가 수업 전 5분에 읽고 바로 수업할 수 있게 하는 쉬운 설명 */
export interface Brief {
  /** 오늘 수업을 한 문장으로 */
  one: string;
  /** 꼭 알아야 할 내용. 쉬운 비유나 생활 예를 넣어 2~4개. p 는 두세 문장 */
  know: { h: string; p: string }[];
  /** 어려운 말 풀이. 화면이나 대본에 나오는 말만 */
  words: { w: string; m: string }[];
  /** 학생이 물을 만한 것과 그대로 읽어도 되는 답. 3~5개 */
  qa: { q: string; a: string }[];
  /** 몰라도 되는 것, 모를 때 할 말 */
  skip: string;
  /** 수업 흐름을 네다섯 줄로. "1~3장, 7분: 무엇을 한다" */
  flow: string[];
}
