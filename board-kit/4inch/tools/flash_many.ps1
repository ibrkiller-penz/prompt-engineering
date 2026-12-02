# 여러 대 한꺼번에 굽기(4인치) — 새로 꽂는 보드마다 같은 펌웨어를 저절로 굽는다(학교 15대 세팅용, 2026-11-29)
#   powershell -ExecutionPolicy Bypass -File tools\flash_many.ps1 -Image <firmware.factory.bin>
#   ... -Max 15      # 15대 굽고 끝내기
#   ... -Force       # 이미 알림판 펌웨어가 든 보드도 다시 굽기(펌웨어를 고친 뒤 다시 돌릴 때). done 파일에 있는 보드는 그래도 건너뜀(처음부터 다시 하려면 done 파일을 지운다)
# 순서: 보드를 꽂는다 → 저절로 굽는다(30초쯤) → "끝" 소리·글이 나오면 뽑고 다음 보드를 꽂는다.
#       다 구운 보드는 화면이 꺼진 채 멈춰 있다(부저가 울리지 않게). 다시 꽂으면 켜진다.
# 안전:
#   - 이 스크립트를 켤 때 이미 꽂혀 있던 보드는 건드리지 않는다(새로 꽂힌 것만).
#   - 새로 꽂힌 보드가 '@board ok' 로 답하면(이미 알림판 펌웨어 — 내 보드일 수 있다) 건너뛴다(-Force 면 굽는다).
#     같은 칩을 쓰는 다른 장치(기록에 'IMU' 가 나오는 리모컨 등)도 건너뛴다.
#   - ESP32-S3 · 플래시 16MB · PSRAM 8MB 가 아니면 건너뛴다.
#   - 구운 보드의 MAC 은 done 파일에 남겨, 다시 꽂아도 또 굽지 않는다.
#   - 굽는 동안 탭덱이 포트를 놓도록 %TEMP%\deck_helper.stop 을 만들었다가 지운다.
# -Image 는 둘 중 하나:
#   폴더(권장) — bootloader.bin·partitions.bin·boot_app0.bin·firmware.bin 을 0x0·0x8000·0xe000·0x10000 에 따로 쓴다.
#                설정 자리(NVS 0x9000~0xdfff)는 건드리지 않아, 이미 쓰던 보드의 와이파이·컴퓨터만·볼 시간표가 남는다.
#   파일 firmware.factory.bin — 0x0 에 한 번에 쓴다. 이 합친 그림은 NVS 자리를 빈칸(FF)으로 채워서
#                설정이 모두 지워진다(새 보드만 괜찮다, 2026-12-02 확인).
# 이 파일은 UTF-8 BOM 으로 저장해야 한다(Windows PowerShell 5.1 이 한글을 깨뜨리지 않게).
param(
  [Parameter(Mandatory = $true)][string]$Image,
  [string]$Done = '',
  [int]$Max = 0,
  [switch]$Force
)
$ErrorActionPreference = 'Continue'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'; $env:PYTHONUTF8 = '1'
if (-not (Test-Path $Image)) { Write-Host "X 이미지가 없어요: $Image" -ForegroundColor Red; exit 1 }
$isDir = Test-Path $Image -PathType Container
if ($isDir) {
  $parts = @('bootloader.bin', 'partitions.bin', 'boot_app0.bin', 'firmware.bin') | ForEach-Object { Join-Path $Image $_ }
  foreach ($f in $parts) { if (-not (Test-Path $f)) { Write-Host "X 폴더에 $([IO.Path]::GetFileName($f)) 가 없어요" -ForegroundColor Red; exit 1 } }
  $flashArgs = @('0x0', $parts[0], '0x8000', $parts[1], '0xe000', $parts[2], '0x10000', $parts[3])
} else {
  Write-Host "! 합친 그림(파일)으로 구우면 보드에 저장된 설정(와이파이 등)이 지워져요. 새 보드만 이렇게 하세요." -ForegroundColor Yellow
  $flashArgs = @('0x0', $Image)
}
if (-not $Done) { $Done = Join-Path $(if ($isDir) { $Image } else { Split-Path -Parent $Image }) 'done.txt' }
$stop = Join-Path $env:TEMP 'deck_helper.stop'
function Say($t, $c = 'Gray') { Write-Host ("{0:HH:mm:ss} {1}" -f (Get-Date), $t) -ForegroundColor $c }
$usbMac = @{}   # 포트 → USB 일련번호(ESP32-S3 칩 내장 USB 는 이것이 MAC 이다 — 보드를 건드리지 않고 '이미 구운 보드'를 알아본다)
function Ports() {   # 칩 내장 USB(VID 303A) 포트 목록 — 목록만 읽는다
  $script:usbMac = @{}
  @(& python -c "import serial.tools.list_ports as l; [print(p.device, p.serial_number or '') for p in l.comports() if p.vid == 0x303A]" 2>$null | ForEach-Object {
    $f = "$_".Trim() -split '\s+'
    if ($f[0] -match '^COM\d+$') { if ($f.Count -gt 1) { $script:usbMac[$f[0]] = $f[1].ToLower() }; $f[0] }
  })
}
function RunPy([string]$code, [int]$sec) {   # 파이썬을 시간 제한 안에서(보드가 멈춰 있으면 포트 읽기가 걸린다)
  $j = Start-Job -ScriptBlock { param($c) $env:PYTHONIOENCODING = 'utf-8'; $c | python - 2>&1 } -ArgumentList $code
  if (Wait-Job $j -Timeout $sec) { $o = (Receive-Job $j) -join "`n" } else { Stop-Job $j; $o = '(시간 초과)' }
  Remove-Job $j -Force; return $o
}
function Esptool([string[]]$a, [int]$sec) {
  $j = Start-Job -ScriptBlock { param($x) $env:PYTHONIOENCODING = 'utf-8'; & python -m esptool @x 2>&1 } -ArgumentList (, $a)
  if (Wait-Job $j -Timeout $sec) { $o = (Receive-Job $j) -join "`n" } else { Stop-Job $j; $o = '(시간 초과)' }
  Remove-Job $j -Force; return $o
}

$doneMacs = @{}
if (Test-Path $Done) { Get-Content $Done -Encoding UTF8 | ForEach-Object { if ($_ -match '([0-9a-f]{2}(:[0-9a-f]{2}){5})') { $doneMacs[$Matches[1]] = $true } } }
$known = @{}; foreach ($p in Ports) { $known[$p] = $true }
$count = 0
Write-Host "여러 대 굽기(4인치) — 이미지: $Image" -ForegroundColor Yellow
Say ("지금 꽂혀 있어 건드리지 않을 포트: " + $(if ($known.Count) { ($known.Keys -join ', ') } else { '없음' }))
Say "보드를 꽂으세요. 끝내려면 Ctrl+C." 'Cyan'

while ($true) {
  $now = Ports
  foreach ($k in @($known.Keys)) { if ($now -notcontains $k) { $known.Remove($k) } }   # 뽑힌 포트는 잊는다(같은 번호로 새 보드가 와도 알아본다)
  foreach ($port in $now) {
    if ($known.ContainsKey($port)) { continue }
    $known[$port] = $true
    Say "새 보드: $port" 'Cyan'
    # 오늘 구운 보드면 아무것도 하지 않는다(굽기 모드로 바꾸지 않으니 그대로 켜진다)
    if ($usbMac[$port] -and $doneMacs.ContainsKey($usbMac[$port])) { Say "  건너뜀: 이미 구운 보드($($usbMac[$port])) — 그대로 켜져요" 'DarkYellow'; continue }
    $made = -not (Test-Path $stop); if ($made) { New-Item -ItemType File $stop -Force | Out-Null }; Start-Sleep 3   # 탭덱이 포트를 놓게
    try {
      # 1) 무슨 장치인지 4초 듣기(다시 시작시키지 않는다)
      $probe = RunPy @"
import serial,time
s=serial.Serial(); s.port='$port'; s.baudrate=115200; s.timeout=0.2; s.dtr=False; s.rts=False; s.open()
b=b''; t=time.time(); n=0
while time.time()-t<4:
    if time.time()-t>n*2: s.write(b'\n@pc on\n'); n+=1
    b+=s.read(4096)
s.close(); print(b.decode('utf-8','replace')[-600:])
"@ 10
      if ($probe -match 'IMU') { Say "  건너뜀: 알림판이 아닌 장치(리모컨 등)" 'DarkYellow'; continue }
      if ($probe -match '@board ok' -and -not $Force) { Say "  건너뜀: 이미 알림판 펌웨어가 들어 있어요(내 보드일 수 있음, 다시 구우려면 -Force)" 'DarkYellow'; continue }
      # 2) 칩 확인
      $id = Esptool @('--port', $port, '--after', 'no-reset', 'flash-id') 45   # 다 읽은 뒤 보드를 다시 시작시키지 않는다(아래 참고)
      $mac = if ($id -match 'MAC:\s*([0-9a-f:]{17})') { $Matches[1] } else { '' }
      if ($id -notmatch 'Chip type') { Say "  보드와 연결이 안 됐어요 — 뽑았다 다시 꽂아 보세요" 'Red'; $known.Remove($port); continue }   # 칩이 다른 게 아니라 붙지 못한 것
      if ($id -notmatch 'ESP32-S3' -or $id -notmatch 'Embedded PSRAM 8MB' -or $id -notmatch 'flash size: 16MB') { Say "  건너뜀: 4인치 보드 칩이 아니에요(ESP32-S3·16MB·PSRAM 8MB 아님)" 'DarkYellow'; continue }
      # -Force 여도: 오늘 구운 보드를 켜려고 다시 꽂으면 또 굽지 않게
      if ($mac -and $doneMacs.ContainsKey($mac)) { Say "  건너뜀: 이미 구운 보드($mac)" 'DarkYellow'; continue }
      # 3) 굽기
      Say "  굽는 중… ($mac)"
      # 다 구운 뒤에도 USB(RTS)로 다시 시작시키지 않는다: 4인치는 그렇게 다시 켜면 도우미 칩(CH32)이 흔들려 부저가 울린다(사용자 지적 2026-11-29).
      # 보드는 굽기 모드로 멈춰 있다가, 뽑았다 다시 꽂으면 새 펌웨어로 켜진다.
      $w = Esptool (@('--chip', 'esp32s3', '--port', $port, '--baud', '921600', '--after', 'no-reset', 'write-flash') + $flashArgs) 240
      if ($w -match 'Hash of data verified') {
        $count++
        if ($mac) { $doneMacs[$mac] = $true }
        Add-Content $Done ("{0:yyyy-MM-dd HH:mm:ss} {1} {2} ok" -f (Get-Date), $mac, $port) -Encoding UTF8
        Say "  O 끝! ($count 대째) 뽑고 다음 보드를 꽂으세요(화면은 다시 꽂으면 켜져요)." 'Green'
        [Console]::Beep(1200, 250); [Console]::Beep(1600, 250)
      } else {
        Say "  X 굽기 실패 — 선을 다시 꽂아 보세요(마지막 줄: $((($w -split "`n") | Where-Object { $_ } | Select-Object -Last 1)))" 'Red'
        $known.Remove($port)   # 다시 꽂으면 또 해 본다
        [Console]::Beep(400, 600)
      }
    } finally { if ($made) { Remove-Item $stop -ErrorAction SilentlyContinue } }
    if ($Max -gt 0 -and $count -ge $Max) { Say "$count 대 모두 끝났어요." 'Yellow'; exit 0 }
  }
  Start-Sleep 2
}
