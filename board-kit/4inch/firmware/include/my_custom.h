#pragma once
// ─────────────────────────────────────────────────────────────
//  나만의 알림판 꾸미기 (연수 2부: AI 와 함께 바꾸기)
//  이 파일의 값만 바꿔도 내 보드가 달라집니다. Claude 에게 이렇게 말해 보세요:
//    "시계 색을 하늘색으로 바꿔 줘"  "한마디를 '천천히, 그러나 꾸준히'로"  "타이머를 2분·4분·6분·8분으로"
//  바꾼 뒤에는 tools\build_board.ps1 로 빌드·굽기(첫 빌드 뒤에는 몇 분).
//  글자는 한글 2,350자(KS X 1001) 안에서만 — 드문 글자는 빈칸으로 보입니다.
// ─────────────────────────────────────────────────────────────

// 시계 화면 맨 위 왼쪽의 한마디 (""이면 안 보임). 자료 갱신 경고가 뜰 때는 잠깐 가려집니다
#ifndef MY_HELLO
#define MY_HELLO "오늘도 반가워요"
#endif

// 닉시 시계 색: 빛(바깥으로 번지는 색) · 심지(숫자 가운데 밝은 색). 0xRRGGBB
//   예) 주황 0xFF4A0A · 0xFFA24C   하늘 0x0A6AFF · 0x8CC8FF   초록 0x0AA84A · 0x8CFFB4   분홍 0xFF2A7A · 0xFFA0C8
#ifndef MY_CLOCK_GLOW
#define MY_CLOCK_GLOW 0xFF4A0A
#endif
#ifndef MY_CLOCK_CORE
#define MY_CLOCK_CORE 0xFFA24C
#endif

// 수업 도구(초등 모드) — 타이머 단추 4개(분)와 번호 뽑기 처음 인원
#ifndef MY_TIMER_MIN
#define MY_TIMER_MIN { 1, 3, 5, 10 }
#endif
#ifndef MY_DRAW_N
#define MY_DRAW_N 25
#endif

// 하교 전 점검표(초등 모드): 오늘 마지막 수업이 끝나면 교실 화면에 한 번 뜹니다. 항목은 4~6개가 알맞아요
#ifndef MY_CHECKS
#define MY_CHECKS { "창문 닫기", "불 끄기", "알림장 확인", "의자 올리기" }
#endif
