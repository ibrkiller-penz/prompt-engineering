#pragma once
// 내성초등학교(부산 동래구 동래로 173) 강의용 값 (2026-11-27). 쓸 때만 board_config.local.h 자리에 잠깐 바꿔 넣는다.
// 시간표·학사일정: 16_교실-출석단말/tools/build_naeseong_tt.py 가 나이스 공공 자료로 만들어 /naeseong/ 에 올린다.
#define BOARD_BASE_URL "https://seontaek4-board.web.app/naeseong/"
#define BOARD_DEFAULT_TT "6학년1반"
#define BOARD_TITLE "내성초"
#define NEIS_ATPT_CODE "C10"        // 부산광역시교육청
#define NEIS_SCHOOL_CODE "7191061"  // 내성초등학교 (급식)
#define SUNEUNG_DATE ""             // 초등: 수능 D-day 숨김
#define WEATHER_LAT "35.2047"
#define WEATHER_LON "129.0857"
#define SCHEDULE_URL "https://seontaek4-board.web.app/naeseong/sched.json"   // 나이스 학사일정으로 만든 학교 일정(build_naeseong_tt.py --sched) — 교장실 모드 일정·D-day
// 초등 보통 시각(공공 자료에 없음): 40분 수업, 점심 12:20~13:20. 7교시 칸은 비어 있다
#define BOARD_PERIOD_START { "09:00", "09:50", "10:50", "11:40", "13:20", "14:10", "15:00" }
#define BOARD_PERIOD_MIN 40
#define BOARD_LUNCH_FROM "12:20"
#define BOARD_LUNCH_TO "13:20"
#define BOARD_ELEM 1                // 초등 모드
