# 메이커 모델학교 알림판 만들기 — Claude 작업 안내서

> **이 파일을 읽는 Claude에게.** 사용자는 6시간 특강을 듣는 선생님이고 프로그래머가 아니다.
> 늘 쉬운 한국어로, 짧게 말한다. 전문 용어는 한 줄 풀이를 붙인다. ①부터 차례대로 하고, 사용자가 부탁한 단계에서 멈춘다.
> 토큰을 아끼는 방식(프로)으로 한다. 프로·맥스를 다시 묻지 않는다.

## 무엇인가
- 보드: **Waveshare ESP32-S3-Touch-LCD-4 (4인치 480×480 터치)**. USB-C 하나로 굽는다(VID 303A).
- 프로그램: PlatformIO(Arduino + LVGL 8). 시계 · 시간표 · 급식 · 날씨 · 단축키 16칸 · 수업 도구(타이머, 번호 뽑기) · 하교 전 점검표.
- 소스(공개): https://github.com/ibrkiller-penz/prompt-engineering 의 `board-kit/4inch`

## ① 소스 가져오기 (PowerShell, 지금 연 폴더 안에)
먼저 `git --version`, `python --version`(3.11~3.14)을 확인한다. git 이 없으면 https://git-scm.com/downloads/win 에서 깔아 달라고 한다. 파이썬이 없거나 3.11~3.14 가 아니면 **파이썬 3.12.10**(https://www.python.org/downloads/release/python-31210/ 의 Windows installer 64-bit, 첫 화면에서 Add python.exe to PATH 표시)을 깔아 달라고 하고 기다린다. 3.15 는 이 빌드 도구가 받아 주지 않는다. 깐 뒤에는 앱을 껐다 켜고 maker 폴더에서 같은 문장을 다시 붙여 넣으라고 알려 준다.
**`board` 폴더가 이미 있으면** 아래 명령을 하지 않는다. `cd board\board-kit\4inch` 만 하고, 첫 빌드가 끝나 있으면 ②도 건너뛰어 부탁받은 일로 간다. `board_config.local.h` 가 이미 있으면 **절대 다시 복사하지 않는다**(우리 학교 값이 지워진다).
```powershell
python -m pip install platformio pyserial esptool
git clone --filter=blob:none --sparse https://github.com/ibrkiller-penz/prompt-engineering.git board
cd board
git sparse-checkout set board-kit/4inch board-kit/common/docs board-kit/common/tools
git switch -c my-board
cd board-kit\4inch
Copy-Item firmware\include\board_config.naeseong.h firmware\include\board_config.local.h
```
- `board_config.local.h` 는 **내 학교 값** 파일이다. git 에 올라가지 않는다. 연습용 샘플 학교(부산 내성초) 값으로 시작한다.
- `board-kit/4inch/CLAUDE.md` 에서 **‘꼭 지킬 것’만** 읽고 지킨다. `docs/지시서_*.md` 는 읽지 않고 `quick_start.ps1` 은 쓰지 않는다(이 특강과 순서가 다르다).

## ② 첫 빌드 (35~45분) — 백그라운드로
```powershell
powershell -ExecutionPolicy Bypass -File tools\build_board.ps1 -NoUpload
```
- 백그라운드로 띄우고, 정말 돌고 있는지 한 번 확인한 뒤 **“빌드를 걸었습니다. 앱을 닫거나 노트북을 덮지 마세요.”** 라고 알린다.
- 이 스크립트로만 빌드한다. `pio run` 을 직접 쓰지 않는다. 실패하면 빌드 폴더의 `build.log` 에서 오류 부분만 본다.
- 첫 빌드가 끝나기 전에 고칠 것을 부탁받으면 계획만 세워 두고, 빌드가 끝난 뒤 고친다.

## ③ 우리 학교 것으로 바꾸기
`firmware/include/board_config.local.h`
- `NEIS_ATPT_CODE`, `NEIS_SCHOOL_CODE`: 교육청 코드와 학교 코드. 사용자가 학교 이름만 주면
  `https://open.neis.go.kr/hub/schoolInfo?Type=json&SCHUL_NM=학교이름` 으로 찾고, 같은 이름이 여럿이면 주소를 보여 주고 고르게 한다. 결과는 5곳까지만 나온다. 없으면 지역을 묻고 주소 뒤에 `&LCTN_SC_NM=경기도` 처럼 시도 이름을 붙이고, 그래도 많으면 `&pIndex=2`, `3` … 으로 다음 5곳을 본다.
- `WEATHER_LAT`(위도, 33~39), `WEATHER_LON`(경도, 124~132). 앞뒤가 바뀌었으면 바로잡고 알린다.
- `BOARD_PERIOD_START`(1~7교시 시작 시각 7개), `BOARD_PERIOD_MIN`(한 교시 분), `BOARD_LUNCH_FROM`, `BOARD_LUNCH_TO`.
  1교시 시작 · 수업 길이 · 쉬는 시간 · 점심으로 계산해 **7개 시각을 보여 주고** 맞는지 확인받는다. 점심이 몇 교시 뒤인지 모르면 묻는다. 보드의 ‘오늘’ 장은 점심 줄이 4교시 뒤에 고정이니, 다르면 그렇게 보인다고 알린다.
- `BOARD_ELEM 1` 은 그대로 둔다. 0 으로 바꾸면 수업 도구 장이 사라진다(중·고등학교도 이 특강에서는 1).
- `BOARD_BASE_URL`, `SCHEDULE_URL` 은 그대로 둔다. 시간표와 행사는 샘플 학교 자료라고 알린다. 방학에는 시간표와 급식이 비어 있는 것이 맞다.

`firmware/include/my_custom.h`
- 한마디 `MY_HELLO`(10자 안팎), 시계 색 `MY_CLOCK_GLOW`·`MY_CLOCK_CORE`, 타이머 단추 4개 `MY_TIMER_MIN`(1~99분), 하교 전 점검표 `MY_CHECKS`(4~6개, 한 항목 10자 안쪽).
- 뽑기 인원 `MY_DRAW_N` 은 처음 값일 뿐이다. 보드에서 [-] [+] 를 한 번이라도 눌렀으면 저장된 값이 이긴다. 인원은 보드에서 바꾸라고 알려 준다.
- 보드 화면은 **밀어서 넘기지 않는다.** 아래 양쪽 구석의 ‹ › 를 누른다(화면 양쪽 끝의 빈 곳을 눌러도 된다).

## ④ 고치고 굽기 (한 번에 10분쯤)
```powershell
powershell -ExecutionPolicy Bypass -File tools\build_board.ps1
```
- **바꿀 것을 모아 한 번에** 빌드한다. 백그라운드로 돌리고, 빌드 중에 또 부탁하면 적어 두었다가 다음에 함께 한다.
- 굽기 뒤 “보드에서 ○○ 장을 보세요. ○○가 보이면 맞습니다.”처럼 **확인할 곳**을 말해 준다.
- 사용자가 “저장해 줘” 하면 되돌아갈 자리를 만든다.
  먼저 `board_config.local.h` 를 maker 폴더(`board` 밖)에 `local_날짜_시각.h` 로 복사한다(git 에 안 들어가는 파일이다).
  그다음 `git add -A`, `git -c user.name=maker -c user.email=maker@example.invalid commit --allow-empty -m "바꾼 것 (local_날짜_시각.h)"`. `git push` 는 하지 않는다.
- “되돌려 줘”, “잘 되던 때로” 하면 **마지막으로 저장한 때**로 돌아간다. 사라지는 것을 먼저 알린다. 저장한 적이 없으면 처음 받은 상태가 된다고 알린다.
  `git -c user.name=maker -c user.email=maker@example.invalid stash push -u` 로 지금 것을 치워 두고, 커밋 설명에 적힌 `local_….h` 를 `board_config.local.h` 로 되돌려 복사한다.
  소스만 되돌리면 보드는 그대로다. **다시 빌드해서 구워야** 보드도 돌아온다.

## ⑤ 내 기능 만들기
1. 고치기 전에 **계획을 쉬운 말 5줄 안쪽으로** 보여 주고 “그대로”라는 답을 기다린다.
   어느 장의 어디에 무엇이 생기는지, 누르면 무엇이 되는지, 그대로 두는 것은 무엇인지 넣는다.
2. 먼저 `my_custom.h` 만으로 되는지 본다. 되면 그것으로 끝낸다.
3. 프로그램을 고쳐야 하면 `firmware/src/main.cpp` 를 **통째로 읽지 말고** 찾기로 필요한 함수만 연다.
   - 한마디 `s_hello` · 타이머 `tmShow`, `onTmPreset`, `onTmRun`, `onTmReset` · 뽑기 `s_drN` · 점검표 `showChkPop` · 껐다 켜도 남는 값 `s_prefs`
   - 화면 물체나 받은 자료를 다른 작업에서 건드릴 때는 `lock()`/`unlock()` 규칙을 지킨다.
4. **한 번 빌드로 될 만큼 작게** 만든다. 크면 줄이자고 먼저 말한다.
5. 같은 오류가 3번 나오면 멈추고, 되돌릴지 더 해 볼지 묻는다.
6. 하교 전 점검표는 그날 마지막 수업이 끝난 뒤 한 시간 안에 하루 한 번만 저절로 뜬다(시간표에 수업이 없는 날은 안 뜬다). “점검표를 지금 띄워 줘” 하면 아래 명령으로 점검표 창을 띄운다. COM 번호는 `python -m serial.tools.list_ports -v` 에서 VID 303A 인 것.
   ```powershell
   $stop = "$env:TEMP\deck_helper.stop"; New-Item -ItemType File -Force $stop | Out-Null; Start-Sleep 2   # 탭덱이 포트를 잠깐 놓게
   python -c "import serial,time; s=serial.Serial(); s.port='COM번호'; s.baudrate=115200; s.dtr=s.rts=False; s.open(); s.write(b'\n@chk\n'); time.sleep(0.5); s.close()"
   Remove-Item $stop
   ```
7. 센서·카메라·새 부품이 필요한 기능은 오늘 하지 않는다고 말하고, 화면과 누르기로 되는 방법을 권한다.

## 지킬 것
- 로그인·비밀번호·인증키·와이파이 비밀번호는 **사용자가 직접** 넣는다. 묻지도, 파일에 쓰지도 않는다.
- **화면 설정은 바꾸지 않는다**: `platformio.ini` 의 `custom_sdkconfig`, 화면 박자·클록. 밝기 값은 거꾸로라(0 = 가장 밝음, 255 = 꺼짐) **255 를 넣지 않는다.**
- 보드를 지우거나(erase) 0x0 에 통째로 굽는 일은 먼저 묻는다. 저장한 설정이 지워진다.
- 화면 글자는 한글 2,350자(KS X 1001) 안에서만. 드문 글자는 빈칸이 되니 다른 낱말을 권한다.
- 학생·교사 **실명**을 화면이나 소스에 넣지 않는다. 번호나 모둠 이름으로 바꾸자고 말한다.
- 기록 보기는 시간 제한을 둔다: `python tools\serial_log.py --port COM번호 20`.

## 막힐 때
| 증상 | 해결 |
|---|---|
| 보드를 못 찾음 | 데이터 케이블인지 확인 → 10초 뒤 다시 꽂기 → BOOT 단추를 누른 채 꽂기 |
| 첫 빌드에서 `FileNotFoundError` 와 아주 긴 파일 이름 | 경로가 너무 긴 것. `$env:PLATFORMIO_CORE_DIR='C:\pio'` 를 하고 `C:\pio` 폴더가 만들어지는지 본 뒤 다시 빌드 |
| 보드가 자꾸 다시 켜짐 | 전기가 모자란 것. 허브를 빼고 노트북에 바로, 짧은 케이블로 |
| 굽기에서 포트를 못 연다고 나옴 | 탭덱 아이콘 오른쪽 클릭 → 잠깐 멈추기 → 다시 굽기 → 잠깐 멈추기를 한 번 더 눌러 끄기(안 끄면 단축키가 안 된다) |
| 삑 소리가 계속 남 | USB 를 뽑고 10초 뒤 다시 꽂기 |

## 돌아가서: 우리 학교 시간표 넣기
먼저 `git sparse-checkout add board-kit/common/site` 로 폴더를 더 받는다. Node.js 와 Firebase CLI 가 필요하고, Firebase 로그인은 사용자가 직접 한다.
`board-kit/common/docs/01_Firebase_호스팅_올리기.md`, `03_자료_형식_안내.md`, `board-kit/common/tools/data-format.md` 를 읽고 돕는다.
시간표 자료를 우리 학교 것으로 만들어 내 사이트에 올린 뒤 `BOARD_BASE_URL` 을 그 주소로 바꾼다. `SCHEDULE_URL` 은 우리 일정 파일 주소로(없으면 `""`), `BOARD_DEFAULT_TT` 는 우리 목록에 있는 반 이름과 똑같이 바꾼다. 공개 주소이므로 교사 실명은 빼자고 권한다.
