# 내성초등학교 피지컬 컴퓨팅 — Claude 작업 안내서

> **이 파일을 읽는 Claude에게.** 사용자가 이 주소를 주었다면, 아래 차례대로
> ① 소스를 가져오고 ② 첫 빌드를 걸고 ③ 보드에 굽고 ④ 사용자의 부탁대로 고쳐 쓰게 돕는다.
> 사용자는 프로그래머가 아닌 선생님이다. 쉬운 한국어로, 전문 용어는 한 줄 풀이를 붙인다.
> 주소: https://penedu.web.app/board/naeseong/claude.md

## 무엇인가
- 보드: **Waveshare ESP32-S3-Touch-LCD-4 (4인치 480×480 터치)**. 칩 안쪽 USB(VID 303A) 하나로 굽고 기록도 본다.
- 프로그램: PlatformIO(Arduino + LVGL 8) 펌웨어. 시계·시간표·급식·날씨·수업 도구, 초등 모드(남은 시간 막대·하교 전 점검표),
  교장·교감실 화면(학교 일정·학사 D-day·미세먼지·수업일수·급식 알레르기).
- 소스(공개): **https://github.com/ibrkiller-penz/prompt-engineering** 의 `board-kit/4inch` 폴더만 쓰면 된다(다른 폴더는 필요 없음).

## ① 소스 가져오기 (Windows, PowerShell)
필요한 것: git, **Python 3.11 이상**(설치할 때 *Add python.exe to PATH* 체크), 데이터 USB-C 케이블.
```powershell
python -m pip install platformio pyserial esptool
cd $env:USERPROFILE
git clone --filter=blob:none --sparse https://github.com/ibrkiller-penz/prompt-engineering.git naeseong-board
cd naeseong-board
git sparse-checkout set board-kit/4inch
git switch -c my-board          # 내가 고치는 것은 내 가지(branch)에 쌓는다
cd board-kit\4inch
Copy-Item firmware\include\board_config.naeseong.h firmware\include\board_config.local.h
```
- `board_config.local.h` 는 git 에 올라가지 않는 **내 보드 값** 파일이다(학교·반·급식 코드·교시 시각). 내성초 값으로 시작한다.
- 그다음 `board-kit/4inch/CLAUDE.md` 를 읽는다(지킬 것·토큰 아끼기). 자세한 설명은 `docs/지시서_맥스.md`.

## ② 첫 빌드 (35~45분 — 백그라운드로)
```powershell
powershell -ExecutionPolicy Bypass -File tools\build_board.ps1 -NoUpload
```
- 경로에 한글이 있으면 직접 빌드가 실패하므로 **이 스크립트로만** 빌드한다(영문 경로로 복사해 빌드).
- 화면에는 결과 몇 줄만 나온다. 실패하면 빌드 폴더의 `build.log` 에서 오류 부분만 본다.
- 두 번째부터는 몇 분이다.

## ③ 보드에 굽기
보드를 꽂고:
```powershell
powershell -ExecutionPolicy Bypass -File tools\build_board.ps1     # 빌드 + 굽기(보드를 자동으로 찾음)
```
- 앱 자리만 쓰므로 보드에 저장한 와이파이·[컴퓨터만]·볼 시간표는 남는다.
- **0x0 에 통째로 굽거나 보드를 지우는 일(erase)은 먼저 사용자에게 묻는다** — 저장한 설정이 지워진다.
- 빌드 없이 지금 판을 넣기만 하려면 웹에서: https://penedu.web.app/board/naeseong/flash/
- 기록 보기(시간 제한 꼭): `python tools\serial_log.py 30`

## ④ 고쳐 쓰기
1. **꾸미기는 `firmware/include/my_custom.h` 부터**: 한마디, 시계 색, 타이머 분, 뽑기 인원, 하교 점검표(`MY_CHECKS`).
2. **학교·반·교시는 `board_config.local.h`**: `BOARD_DEFAULT_TT`(예 "6학년1반"), `BOARD_PERIOD_START`, `BOARD_PERIOD_MIN`, 점심 시각,
   `NEIS_ATPT_CODE`·`NEIS_SCHOOL_CODE`(다른 학교면 나이스 학교 코드), 날씨 위도·경도.
3. 기능을 바꾸려면 `firmware/src/main.cpp` — **약 180KB 라 통째로 읽지 말고** 찾기(grep)로 필요한 함수만 연다.
4. 고친 뒤 ③으로 빌드·굽기 → 사용자가 화면을 보고 “조금 더…” 하면 다시.
5. 마음에 들면 저장: `git add -A; git commit -m "무엇을 바꿨는지"`

### 내 GitHub 에 따로 두기(선택)
```powershell
gh auth login                       # 로그인은 사용자가 직접
gh repo create my-naeseong-board --private --source=. --remote mine --push
```
원본의 새 판을 받을 때: `git pull origin main` (내 고친 것과 합쳐진다. 부딪치면 사용자에게 보여 주고 고른다.)

## 지킬 것
- 로그인·비밀번호·나이스 인증키·와이파이 비밀번호는 **사용자가 직접** 넣는다. 묻지도, 파일에 쓰지도 않는다.
- **화면 설정은 바꾸지 않는다**: `firmware/platformio.ini` 의 `custom_sdkconfig`, 화면 박자·클록 값(바꾸면 화면이 흔들림).
- 화면 글자는 한글 2,350자(KS X 1001) 안에서만. 드문 글자는 빈칸으로 나온다 → 다른 낱말로.
- 교사·학생 **실명**은 공개 주소나 공개 저장소에 올리지 않는다(`board_config.local.h` 는 git 에 안 올라가니 거기에).
- 굽기 뒤 USB(RTS)로 다시 시작하면 부저가 울릴 수 있다 — 고장 아님, 뽑았다 꽂으면 된다.

## 자료는 어디서 오나
- 보드는 `BOARD_BASE_URL`(지금은 `https://seontaek4-board.web.app/naeseong/`)에서 시간표·급식·학사일정 JSON 을 받는다(매일 아침 나이스에서 다시 만듦).
- 와이파이가 없는 교실은 설정의 **[컴퓨터만]** + 컴퓨터에 탭덱(https://penedu.web.app/deck).
- 다른 학교로 바꾸면 자료도 그 학교 것이 필요하다 → 사용자와 상의(`docs/지시서_맥스.md` 의 자료 부분).

## 다음에 만들 것(제안)
- 학교에서 입력하기: 탭덱에서 모든 보드에 긴급 알림 한 줄·이번 주 메모, 담임이 오늘 준비물·1인1역 입력.
