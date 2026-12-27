/** 도구 한 장의 한 줄. slide 는 이름을 붙이는 장, when 은 교사가 보는 ‘언제 쓰나’ 보기 */
export type Tool = readonly [slide: string, name: string, when: string];
/** 평가에서 볼 칸. one 은 하나만 볼 때 볼 칸 */
export type Look = readonly [el: string, see: string, one: string];
