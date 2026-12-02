/* 쉬는 시간 5분(b2) + PART 6 · 파이어베이스 업로드 (30분) — 원본 29~35장 고도화 · 1차 리뷰 반영 */
(function(){
const C = DECK.CONFIG;
const DEMO_ID  = 'sajik-07-music';
const DEMO_URL = 'https://' + DEMO_ID + '.web.app';
const DEPLOY_PROMPT_HEAD = 'public 폴더를 파이어베이스 호스팅에 배포해줘. 프로젝트 ID는 ';
const BACKUP = 'public/index.html을 public/index-백업.html로 복사해줘';
const DEPLOY_PROMPT_TAIL = '야. index.html은 덮어쓰지 말고, 내가 직접 해야 하는 단계(로그인 등)는 하나씩 알려줘. 끝나면 Hosting URL 알려줘.';

/* ---- 파트 전용 스타일 (한 번만 주입, p6- 접두어) ---- */
if(!document.getElementById('p6-style')){
  const st=document.createElement('style'); st.id='p6-style';
  st.textContent=`
  .p6-brk{font-size:130px;font-weight:900;font-variant-numeric:tabular-nums;line-height:1;margin-top:18px;color:#fff}
  .p6-brk.go{color:var(--yellow)}
  .p6-q{font-family:var(--mono);font-size:25px;line-height:1.45;color:#0b1633;background:#eef2fb;border-radius:14px;padding:14px 20px;font-weight:700}
  .p6-q .li{display:block;font-weight:600;color:#55607a;padding-left:6px}
  .p6-q .li.cur{color:#0a7d55;font-weight:800}
  .p6-ko{font-size:26px;line-height:1.4;color:var(--ink-2)}
  .p6-keys{display:flex;gap:12px;flex-wrap:wrap}
  .p6-key{font:inherit;font-family:var(--mono);font-size:26px;font-weight:800;padding:12px 20px;min-width:92px;border-radius:12px;border:2px solid #cfd6e6;border-bottom-width:6px;background:#fff;cursor:pointer;color:var(--ink)}
  .p6-key:hover{border-color:var(--blue)}
  .p6-key small{font-family:var(--font);font-size:20px;font-weight:600;color:var(--muted);margin-left:6px}
  .p6-key:disabled{opacity:.45;cursor:default}
  .p6-fb{border-radius:16px;padding:14px 20px;font-size:25px;line-height:1.4;min-height:84px;display:flex;gap:14px;align-items:flex-start}
  .p6-fb.bad{background:var(--red-soft);border:2px solid #f7c3ca}
  .p6-fb.soft{background:var(--orange-soft);border:2px solid #ffd3bf}
  .p6-fb.good{background:var(--green-soft);border:2px solid #bfe9d4}
  .p6-fb.idle{background:#f5f7fc;border:2px dashed var(--line);color:var(--muted)}
  .p6-fb .e{font-size:34px;flex:none;line-height:1.1}
  .p6-prog{display:flex;gap:8px}
  .p6-prog i{flex:1;height:10px;border-radius:5px;background:var(--line)}
  .p6-prog i.on{background:var(--green)}.p6-prog i.cur{background:var(--orange)}
  .p6-welcome{margin-top:8px;background:#fff;border-radius:12px;border:2px solid #f7c3ca;padding:10px 14px;font-family:var(--font);font-size:20px;color:#333;line-height:1.35}
  .p6-welcome b{display:block;color:#039be5;font-size:24px}
  .p6-ow{background:var(--red);color:#fff;border-radius:14px;padding:12px 20px;font-size:27px;font-weight:800;line-height:1.35}
  .p6-ow code{background:rgba(255,255,255,.2);color:#fff}
  .p6-faqbtn{font:inherit;font-size:25px;font-weight:700;text-align:left;padding:8px 18px;border-radius:14px;border:2px solid var(--line);background:#fff;cursor:pointer;display:flex;gap:12px;align-items:center;color:var(--ink)}
  .p6-faqbtn:hover{border-color:var(--blue)}
  .p6-faqbtn.on{background:var(--navy);color:#fff;border-color:var(--navy)}
  .p6-faqbtn .e{font-size:28px;width:38px;text-align:center;flex:none}
  .p6-ans h3{font-size:34px;margin:0 0 12px;line-height:1.3}
  .p6-ans .why{font-size:25px;color:var(--muted);margin-bottom:14px;line-height:1.4}
  .p6-ans ol{margin:0;padding-left:36px;font-size:27px;line-height:1.45;display:flex;flex-direction:column;gap:10px}
  .p6-ans .cmdline{display:block;font-family:var(--mono);background:#0b1020;color:#7dd3fc;border-radius:12px;padding:10px 18px;font-size:25px;margin-top:6px;cursor:pointer}
  .p6-ans .cmdline:hover{outline:3px solid var(--sky)}
  .p6-url{font-family:var(--mono);font-size:29px;font-weight:800;color:var(--blue);word-break:break-all}
  .p6-hand{font-size:140px;line-height:1;cursor:pointer;user-select:none}
  .p6-ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;counter-reset:p6n}
  .p6-ol li{counter-increment:p6n;display:flex;gap:18px;align-items:flex-start;font-size:27px;line-height:1.4;background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 20px;box-shadow:var(--shadow)}
  .p6-ol li::before{content:counter(p6n);flex:none;width:46px;height:46px;border-radius:50%;background:var(--blue);color:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;justify-content:center}
  .p6-ol li.hot{border:3px solid var(--orange)}
  .p6-ol li.hot::before{background:var(--orange)}
  .p6-ol .en{font-family:var(--mono);font-size:22px;color:var(--blue);background:var(--blue-soft);border-radius:8px;padding:1px 8px;white-space:nowrap}
  .p6-mock{background:#fff;border:2px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:22px 26px;font-size:24px;display:flex;flex-direction:column;gap:12px}
  .p6-mock .bar{font-size:20px;color:var(--muted);font-weight:700}
  .p6-mock .field{border:2px solid #1a73e8;border-radius:8px;padding:10px 14px;font-family:var(--mono);font-size:26px;font-weight:700}
  .p6-mock .pid{font-size:21px;color:#5f6368;font-family:var(--mono)}
  .p6-mock .tg{display:flex;align-items:center;gap:14px;font-size:22px}
  .p6-mock .sw{width:58px;height:30px;border-radius:15px;background:#c7ccd6;position:relative;flex:none}
  .p6-mock .sw::after{content:"";position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;background:#fff}
  .p6-mock .gbtn{align-self:flex-end;background:#1a73e8;color:#fff;border-radius:8px;padding:8px 18px;font-size:22px;font-weight:700}
  .p6-idout{font-family:var(--mono);font-size:50px;font-weight:900;color:var(--blue);background:var(--blue-soft);border-radius:16px;padding:14px 20px;text-align:center;word-break:break-all}
  .p6-sel{font:inherit;font-size:28px;padding:10px 14px;border-radius:12px;border:3px solid var(--line);background:#fff}
  .p6-pid{color:var(--yellow);font-weight:900}
  .p6-in{font:inherit;font-size:26px;font-family:var(--mono);padding:10px 16px;border-radius:12px;border:3px solid var(--line);outline:none;flex:1;min-width:0}
  .p6-in:focus{border-color:var(--blue)}
  `;
  document.head.appendChild(st);
}

/* =========================================================
   0. 쉬는 시간 5분 (part 'b2') — 파일 맨 앞
   ========================================================= */
DECK.add({
  id:'p6-break', part:'b2', layout:'dark', raw:true, minutes:5,
  title:'쉬는 시간 5분',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="row" style="gap:56px;align-items:center">
      <div style="flex:.85;min-width:0">
        <div class="kicker">잠깐 쉬어 갑니다</div>
        <div class="section-title" style="font-size:76px">☕ 쉬는 시간 5분</div>
        <div class="p6-brk" id="p6-bT">5:00</div>
        <div class="row" style="gap:16px;margin-top:20px">
          <button class="btn green" id="p6-bGo">▶ 5분 타이머 시작</button>
          <button class="btn ghost" id="p6-bRs" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">↺</button>
        </div>
        <div class="subtitle" style="margin-top:22px;font-size:27px;line-height:1.45">🚶 스트레칭 · 💧 물 한 잔<br>🖥️ 노트북·클로드 앱은 켜 둔 채로 (재부팅 ✕)</div>
      </div>
      <div class="card" style="flex:1.25;min-width:0;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#fff;padding:28px 36px;display:flex;flex-direction:column;gap:14px">
        <div style="font-size:26px;font-weight:800;color:var(--sky)">다음 PART 06(30분) 준비 · 쉬는 동안 할 일 (3분이면 충분)</div>
        <div style="font-size:38px;font-weight:900;line-height:1.25">개인 Gmail로 <span style="color:var(--yellow)">Firebase 콘솔 프로젝트</span> 미리 만들기</div>
        <ol style="margin:0;padding-left:38px;font-size:27px;line-height:1.4;display:flex;flex-direction:column;gap:6px">
          <li>크롬(개인 Gmail 로그인) → <code>console.firebase.google.com</code></li>
          <li><b>프로젝트 만들기</b> → 이름 <b style="color:var(--yellow)">sajik-자리번호-교과코드</b> → 애널리틱스 <b>끄기</b> → 만들기</li>
          <li>회색 글씨 <b>프로젝트 ID</b>를 그대로 메모</li>
        </ol>
        <div style="font-size:23px;line-height:1.45;color:#dbe4ff;background:rgba(255,255,255,.08);border-radius:12px;padding:10px 16px">
          <b style="color:var(--yellow)">자리 번호</b> = 강사가 나눠 준 번호(출석부 순서 또는 좌석표), 두 자리 · 예) <code>sajik-07-music</code><br>
          국어 korean · 영어 english · 수학 math · 과학 science · 사회 social · 역사 history · 도덕 ethics · 기술·가정 techhome · 정보 info · 음악 music · 미술 art · 체육 pe · 기타·창체 etc
        </div>
        <div style="font-size:24px;color:#c5d0f0">어려우면 그냥 쉬세요 — PART 06에서 함께 만듭니다</div>
      </div>
    </div>
  </div>`,
  mount(el, api){
    const t=el.querySelector('#p6-bT');
    const draw=()=>{ const end=api.store.get('p6.breakEnd',0);
      if(!end){ t.textContent='5:00'; t.classList.remove('go'); t.style.fontSize=''; return; }
      const s=Math.ceil((end-Date.now())/1000);
      if(s<=0){ t.textContent='다시 시작! 🙌'; t.style.fontSize='96px'; t.classList.add('go'); return; }
      t.style.fontSize=''; t.classList.remove('go');
      t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
    el.querySelector('#p6-bGo').onclick=()=>{ api.store.set('p6.breakEnd',Date.now()+300000); api.timer(5); draw(); api.toast('쉬는 시간 5분 — 시간이 되면 알림이 울립니다'); };
    el.querySelector('#p6-bRs').onclick=()=>{ api.store.set('p6.breakEnd',0); draw(); };
    draw(); const h=setInterval(draw,500);
    return ()=>clearInterval(h);
  },
  notes:`내 교과 단원 만드느라 정말 수고 많으셨습니다. <b>5분만</b> 쉬겠습니다. [▶ 5분 타이머 시작]<br>
  쉬는 동안 하나만 부탁드립니다. 오른쪽처럼 <b>개인 Gmail</b>로 파이어베이스 콘솔에 들어가 <b>프로젝트를 미리 만들어</b> 두세요. 이름은 sajik, 자리 번호 두 자리, 교과 코드입니다. 자리 번호는 제가 나눠 드린 번호(출석부 순서 또는 좌석표)입니다. 3분이면 되고, 그래야 PART 06에서 업로드 실습 시간이 넉넉해집니다. 어려우면 그냥 쉬셔도 됩니다. PART 06에서 같이 만듭니다.<br>
  새 컴퓨터에서 구글 로그인하면 휴대폰으로 본인 확인이 올 수 있으니 휴대폰을 옆에 두세요.<br>
  [진행 팁] ① 칠판에 자리 번호(또는 명단 순서)와 교과 코드표를 크게 적어 두세요. ② 공용 PC라면 크롬의 "비밀번호 저장" 팝업은 <b>안 함</b>, 복원 프로그램이 있는 PC는 <b>재부팅 금지</b>(결과물이 사라짐). ③ 개인 Gmail이 없는 분은 강사 시연 주소로 결과를 보고 집에서 이어 하시게 안내합니다. ④ 아직 내 단원 결과물이 덜 된 분도 괜찮습니다. <b>지금 있는 그대로</b> 올려 보는 게 목표입니다.`
});

/* =========================================================
   1. 섹션 표지
   ========================================================= */
DECK.add({
  id:'p6-section', part:6, layout:'dark', raw:true, minutes:0.5,
  title:'파이어베이스에 내 수업자료 올리기',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="section-num">06</div>
    <div class="kicker" style="margin-top:20px">코딩 후 바로 업로드</div>
    <div class="section-title">파이어베이스(Firebase)에<br><span style="color:var(--yellow)">내 수업자료</span> 하나 올려보기</div>
    <div class="subtitle" style="font-size:34px;margin-top:28px">내 노트북에서만 보던 자료를 <b style="color:#fff">교실 전자칠판과 스마트폰 링크</b>로 바꿉니다</div>
    <div class="subtitle" style="font-size:30px;margin-top:22px;color:var(--yellow)">순서: ① 콘솔에서 프로젝트 만들기 → ② 클로드 코드에게 “배포해줘” → ③ 휴대폰으로 열기</div>
    <div class="subtitle" style="font-size:28px;margin-top:14px">쉬는 시간에 ①을 끝낸 분은 바로 ②부터 · 설명은 짧게, <b style="color:#fff">실습 시간을 넉넉히</b></div>
  </div>`,
  notes:`자, 방금 만든 내 교과 단원 수업자료를 이제 <b>진짜 웹 주소</b>로 바꿔 보겠습니다.<br>
  지금은 선생님 노트북 안에만 있어서, 교실 전자칠판에서 쓰려면 USB로 옮기거나 메일로 보내야 하죠. 파이어베이스에 한 번 올려두면 <b>주소 하나로 어디서나</b> 열립니다. 학생들 스마트폰에서도요.<br>
  순서는 세 단계입니다. 첫째, 파이어베이스 <b>콘솔</b>이라는 웹 화면에서 프로젝트를 하나 만듭니다. 둘째, 클로드 코드에게 "배포해줘"라고 시킵니다. 셋째, 나온 주소를 휴대폰으로 열어 봅니다.<br>
  [진행 팁] 이 파트는 30분입니다. 설명은 짧게(약 8분), <b>콘솔 실습 3분(쉬는 시간에 못 한 분만) + 업로드 실습 14분</b>, 나머지는 문제 해결·다시 올리기·축하입니다. "쉬는 시간에 프로젝트 만든 분 손!"으로 확인하고, 만든 분은 다음 몇 장을 들으며 바로 업로드 실습을 시작해도 됩니다. 결과물이 덜 된 분도 <b>지금 있는 그대로</b> 올려 보시게 하세요.`
});

/* =========================================================
   2. 왜 파이어베이스 + 주의 (개인 계정·무료·공개 웹)
   ========================================================= */
DECK.add({
  id:'p6-why', part:6, minutes:1.5,
  kicker:'PART 06 · 파이어베이스 업로드', title:'파이어베이스 호스팅, 시작 전에 <em>꼭 알 것 4가지</em>',
  subtitle:'구글이 무료로 빌려주는 “수업자료 진열장” — 주소 하나로 어디서나 열립니다',
  html:`
  <div class="row fill" style="gap:40px">
    <div class="col" style="flex:1.5;justify-content:center;gap:16px;min-width:0">
      <div class="card top-blue" style="display:flex;gap:24px;align-items:center;padding:16px 28px">
        <div style="font-size:50px">👤</div>
        <div><h3 style="margin:0 0 2px;font-size:32px">개인 구글(Gmail) 계정으로</h3><p style="font-size:26px;line-height:1.35">학교 계정은 파이어베이스가 <b>막혀 있을 수 있어요</b> → 개인 계정 권장</p></div>
      </div>
      <div class="card top-green" style="display:flex;gap:24px;align-items:center;padding:16px 28px">
        <div style="font-size:50px">🆓</div>
        <div><h3 style="margin:0 0 2px;font-size:32px">무료 Spark 요금제로 시작</h3><p style="font-size:26px;line-height:1.35">현재 카드 등록 없이 시작 · “업그레이드(Blaze)”·결제 화면은 <b>누르지 말고 닫기</b></p></div>
      </div>
      <div class="card red" style="display:flex;gap:24px;align-items:center;padding:16px 28px">
        <div style="font-size:50px">🌐</div>
        <div><h3 style="margin:0 0 2px;font-size:32px">누구나 볼 수 있는 공개 웹</h3><p style="font-size:26px;line-height:1.35">학생 이름·사진·연락처 ✕ · 교과서 스캔·악보·음원 통째로 ✕ (저작권)</p></div>
      </div>
      <div class="card navy" style="padding:16px 28px">
        <div style="font-size:24px;color:#9fb2ff;font-weight:800">받게 될 주소 모양 (자동 https)</div>
        <div style="font-family:var(--mono);font-size:40px;font-weight:800;margin-top:2px">https://<span style="color:var(--yellow)">프로젝트ID</span>.web.app</div>
        <div style="font-size:24px;color:#c5d0f0;margin-top:2px">예) https://sajik-07-music.web.app — <b style="color:#fff">프로젝트 ID = 내 주소</b></div>
      </div>
    </div>
    <div class="col center" style="flex:.8;min-width:0">
      <img src="assets/img/firebase.jpg" alt="수업자료가 로켓처럼 웹으로 발사되는 그림" style="height:640px;max-width:100%;object-fit:contain;border-radius:26px;box-shadow:var(--shadow)">
    </div>
  </div>`,
  detail:`
  <h3>파이어베이스(Firebase)가 뭐예요?</h3>
  <p>구글이 운영하는 서비스 모음입니다. 오늘 쓰는 것은 그중 <b>호스팅(Hosting)</b> — 내 HTML 파일을 인터넷에 올려 두고 주소로 열리게 해 주는 기능입니다. 식당으로 치면 “손님이 들어오는 홀”을 빌리는 것과 같습니다.</p>
  <h3>정말 무료예요? 나중에 요금이 나오지 않나요?</h3>
  <ul>
    <li>현재(연수 준비 시점) 기준 무료 <b>Spark(스파크)</b> 요금제는 <b>카드 등록 없이</b> 시작할 수 있어요. 정책은 바뀔 수 있으니 <b>화면 안내를 따르세요.</b></li>
    <li>오늘처럼 수업자료 파일 몇 개를 올리는 실습은 무료 요금제로 해 볼 수 있습니다.</li>
    <li>콘솔 화면에 <code>Upgrade</code>, <code>Blaze</code>(종량제) 버튼이 자주 보이지만 <b>누르지 마세요.</b> 카드를 넣으라는 화면이 나오면 닫으면 됩니다.</li>
  </ul>
  <h3>왜 개인 구글 계정이어야 해요?</h3>
  <p>학교에서 받은 구글 계정(Workspace — 학교·회사용 구글 계정, 예: ○○@학교도메인)은 관리자가 파이어베이스 사용을 막아 둔 경우가 많습니다. 그러면 콘솔이 안 열리거나 프로젝트를 만들 수 없습니다. <b>개인 Gmail</b>로 하시고, 콘솔과 로그인(다음 단계) 모두 <b>같은 계정</b>을 쓰세요.</p>
  <p>클로드 앱 계정과 파이어베이스 계정은 <b>달라도 괜찮습니다.</b> 파이어베이스 쪽(콘솔·<code>firebase login</code>)끼리만 같으면 됩니다.</p>
  <div class="tip">개인 Gmail이 없으면: 오늘은 강사 시연 주소로 결과를 보고, 집에서 개인 Gmail을 직접 만든 뒤 안내서(guide.html) 순서대로 이어 하시면 됩니다.</div>
  <h3>공개 웹이란? 주소를 아는 사람만 볼 수 있게 할 수 있나요?</h3>
  <ul>
    <li>올린 주소는 <b>아는 사람 누구나</b> 열 수 있습니다. 오늘 방식(무료 호스팅)으로는 학생 로그인 같은 접근 제한을 걸 수 없습니다.</li>
    <li>그래서 올리지 않는 것: 학생 이름·얼굴 사진·연락처·성적, 교과서 페이지 스캔 전체, 악보·음원·가사 원본.</li>
    <li>올려도 되는 것: 선생님이 직접 정리한 개념 설명, 직접 만든 문제·퀴즈, 공개수업용 활동 화면.</li>
  </ul>
  <div class="tip">검색에 덜 잡히게 하고 싶으면 클로드 코드에게 “검색엔진에 안 잡히게 noindex 넣어줘”라고 하면 됩니다. noindex = 검색엔진에 잘 안 나오게 하는 표시(완전히 숨겨지지는 않음).</div>
  <h3>용어 풀이</h3>
  <table>
    <tr><th>화면/용어</th><th>뜻</th></tr>
    <tr><td><code>Hosting</code></td><td>호스팅 — 웹 파일을 인터넷에 올려 두는 곳</td></tr>
    <tr><td><code>Spark plan</code></td><td>무료 요금제 (현재 카드 등록 없이 시작)</td></tr>
    <tr><td><code>Blaze plan</code> / <code>Upgrade</code></td><td>종량제(카드 등록) — 오늘은 누르지 않기</td></tr>
    <tr><td><code>App Hosting</code></td><td>서버형 앱용 별도 기능(카드 필요) — 우리는 그냥 Hosting</td></tr>
    <tr><td>https</td><td>보안 연결 주소 — 학생 폰에서도 경고 없이 열림</td></tr>
    <tr><td>정적 웹</td><td>보여 주기만 하는 웹(저장 서버 없음) — 오늘 올리는 방식</td></tr>
  </table>`,
  notes:`시작 전에 꼭 알아 둘 네 가지입니다.<br>
  첫째, <b>개인 구글 계정</b>으로 하세요. 학교 계정은 파이어베이스가 막혀 있는 경우가 많습니다.<br>
  둘째, 현재 기본 요금제(Spark)는 <b>카드 등록 없이 무료로 시작</b>할 수 있습니다. 정책은 바뀔 수 있으니 화면 안내를 따르시고, 업그레이드·Blaze·결제 화면이 나오면 누르지 말고 닫으세요.<br>
  셋째, 올린 주소는 <b>누구나 볼 수 있는 공개 웹</b>입니다. 학생 이름·사진, 교과서 스캔 통째로, 악보·음원은 올리지 않습니다.<br>
  넷째, 주소는 '프로젝트ID 점 web 점 app' 모양입니다. 그래서 <b>프로젝트 ID를 무엇으로 정하느냐가 곧 내 수업 주소</b>입니다. 다음 장에서 이름 규칙을 정하겠습니다.<br>
  [진행 팁] 1분 30초 안에 넘어갑니다. 📖 자세히 보기에 "정말 무료인가요?", "주소를 숨길 수 있나요?" 답이 있습니다. 연수 전날 Firebase 요금 안내 화면이 바뀌지 않았는지 한 번 확인해 두세요.`
});

/* =========================================================
   3. 프로젝트 ID 규칙 + 만들기 도우미
   ========================================================= */
const SUBJ = [['국어','korean'],['영어','english'],['수학','math'],['과학','science'],['사회','social'],['역사','history'],['도덕','ethics'],['기술·가정','techhome'],['정보','info'],['음악','music'],['미술','art'],['체육','pe'],['기타·창체','etc']];
DECK.add({
  id:'p6-id', part:6, minutes:1,
  kicker:'PART 06 · 이름 정하기', title:'프로젝트 ID 규칙: <em>sajik-자리번호-교과코드</em>',
  subtitle:'ID는 곧 주소 · 전 세계에서 하나뿐 · 만든 뒤에는 바꿀 수 없습니다',
  html:`
  <div class="row fill" style="gap:36px">
    <div class="col" style="flex:1.1;gap:16px;min-width:0">
      <div class="card navy" style="padding:22px 30px">
        <div style="font-size:24px;color:#9fb2ff;font-weight:800">오늘의 규칙</div>
        <div style="font-family:var(--mono);font-size:46px;font-weight:900;margin-top:4px">sajik-<span style="color:var(--yellow)">07</span>-<span style="color:var(--sky)">music</span></div>
        <div style="font-size:25px;color:#c5d0f0;margin-top:4px">학교 - <span style="color:var(--yellow)">자리 번호 두 자리</span> - <span style="color:var(--sky)">교과 코드</span></div>
        <div style="font-size:23px;color:#fff;margin-top:8px">자리 번호 = 강사가 나눠 준 번호(출석부 순서 또는 좌석표)</div>
      </div>
      <ul class="list" style="gap:12px">
        <li style="font-size:27px">🌍 <b>전 세계에서 하나뿐</b> — 이미 있으면 콘솔이 뒤에 글자를 붙여 제안 → <b>그대로 쓰고 ID 전체를 메모</b></li>
        <li style="font-size:27px">🔒 <b class="c-red">만든 뒤에는 절대 못 바꿉니다</b> — 잘못 만들면 새 프로젝트를 하나 더</li>
        <li style="font-size:27px">🔤 영어 <b>소문자·숫자·하이픈(-)</b>만 · 한글·띄어쓰기 ✕ · 교과 코드는 📖 표</li>
      </ul>
    </div>
    <div class="card" style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px;padding:26px 32px">
      <h4 style="margin:0">🛠️ 내 ID 만들어 보기</h4>
      <div class="row" style="gap:14px;align-items:center">
        <label style="font-size:26px;font-weight:700">자리 번호</label>
        <input class="p6-sel" id="p6-idSeat" type="number" min="1" max="99" value="7" style="width:120px">
        <label style="font-size:26px;font-weight:700;margin-left:8px">교과</label>
        <select class="p6-sel" id="p6-idSubj" style="flex:1;min-width:0">${SUBJ.map(([k,e])=>`<option value="${e}"${e==='music'?' selected':''}>${k} (${e})</option>`).join('')}</select>
      </div>
      <div class="p6-idout" id="p6-idOut">sajik-07-music</div>
      <div style="font-size:24px;color:var(--muted)">주소가 될 모습: <span class="p6-url" id="p6-idUrl" style="font-size:24px">https://sajik-07-music.web.app</span></div>
      <button class="btn" id="p6-idCopy">📋 ID 복사</button>
    </div>
  </div>`,
  mount(el, api){
    const seat=el.querySelector('#p6-idSeat'), subj=el.querySelector('#p6-idSubj'), out=el.querySelector('#p6-idOut'), url=el.querySelector('#p6-idUrl');
    const make=()=>{ let n=parseInt(seat.value,10); if(!(n>0)) n=1; if(n>99) n=99;
      const id='sajik-'+String(n).padStart(2,'0')+'-'+subj.value;
      out.textContent=id; url.textContent='https://'+id+'.web.app'; return id; };
    seat.oninput=make; subj.onchange=make;
    el.querySelector('#p6-idCopy').onclick=e=>api.copyText(make(), e.currentTarget);
    make();
  },
  detail:`
  <h3>프로젝트 ID가 뭐예요? 프로젝트 이름과 달라요?</h3>
  <ul>
    <li><b>프로젝트 이름</b> = 콘솔 화면에 보이는 별명. 주소와는 상관없습니다.</li>
    <li><b>프로젝트 ID</b> = 주소에 들어가는 고유 번호판. <code>https://프로젝트ID.web.app</code> 이 됩니다. <b>만든 뒤에는 바꿀 수 없습니다.</b></li>
    <li>오늘은 헷갈리지 않게 <b>이름과 ID를 똑같이</b> <code>sajik-자리번호-교과코드</code> 로 넣습니다.</li>
    <li><b>자리 번호</b>는 강사가 나눠 준 번호(출석부 순서 또는 좌석표)를 두 자리로 씁니다. 7번이면 <code>07</code>.</li>
  </ul>
  <h3>왜 이런 규칙을 써요?</h3>
  <p>ID는 <b>전 세계 모든 파이어베이스 사용자 중에 하나뿐</b>이어야 합니다. 30명이 모두 <code>science-quiz</code> 같은 흔한 이름을 쓰면 서로 겹칩니다. 학교 + 자리 번호 + 교과를 붙이면 겹칠 일이 거의 없습니다.</p>
  <h3>교과 코드 표 (슬라이드·실습지·안내서 모두 같은 표)</h3>
  <table>
    <tr><th>교과</th><th>코드</th><th>교과</th><th>코드</th></tr>
    <tr><td>국어</td><td><code>korean</code></td><td>기술·가정</td><td><code>techhome</code></td></tr>
    <tr><td>영어</td><td><code>english</code></td><td>정보</td><td><code>info</code></td></tr>
    <tr><td>수학</td><td><code>math</code></td><td>음악</td><td><code>music</code></td></tr>
    <tr><td>과학</td><td><code>science</code></td><td>미술</td><td><code>art</code></td></tr>
    <tr><td>사회</td><td><code>social</code></td><td>체육</td><td><code>pe</code></td></tr>
    <tr><td>역사</td><td><code>history</code></td><td>기타·창체</td><td><code>etc</code></td></tr>
    <tr><td>도덕</td><td><code>ethics</code></td><td></td><td></td></tr>
  </table>
  <h3>“이미 사용 중” / 뒤에 이상한 글자가 붙었어요</h3>
  <p>누군가 같은 ID를 이미 쓰고 있으면 콘솔이 <code>sajik-07-music-a1b2c</code> 처럼 뒤에 글자를 붙여 제안합니다. <b>그대로 쓰세요.</b> 대신 그 ID 전체를 정확히 메모해 두세요(배포 때 필요).</p>
  <h3>이미 잘못 만들었어요</h3>
  <p>ID는 고칠 수 없으니 <b>프로젝트를 하나 더 새로 만드세요.</b> 무료 계정에서도 여러 개 만들 수 있습니다. 잘못 만든 것은 그냥 두어도 됩니다.</p>
  <div class="warn">쓸 수 있는 글자: 영어 소문자, 숫자, 하이픈(-). 영어로 시작해야 하고 6~30자. 한글·대문자·띄어쓰기·밑줄(_)은 안 됩니다. (규칙대로 쓰면 저절로 지켜집니다.)</div>`,
  notes:`프로젝트 ID는 <b>곧 내 수업 주소</b>입니다. 그리고 두 가지 중요한 성질이 있어요. <b>전 세계에서 하나뿐</b>이어야 하고, <b>한 번 만들면 바꿀 수 없습니다.</b><br>
  그래서 오늘은 규칙을 정하겠습니다. <b>sajik, 하이픈, 자리 번호 두 자리, 하이픈, 교과 코드.</b> 자리 번호는 제가 나눠 드린 번호(출석부 순서 또는 좌석표)입니다. 예를 들어 7번 음악 선생님은 sajik-07-music 입니다. [오른쪽 도우미에서 자리 번호·교과를 바꿔 시연]<br>
  혹시 이미 누가 쓰고 있으면 콘솔이 뒤에 글자를 붙여 제안하는데, <b>그대로 쓰시고 ID 전체를 메모</b>하세요. 잘못 만들었다면 고치는 게 아니라 <b>새로 하나 더</b> 만드시면 됩니다.<br>
  [진행 팁] 쉬는 시간에 이미 만든 분이 많으면 이 장은 30초로 넘어갑니다. 교과 코드표는 📖 자세히 보기와 쉬는 시간 장에 있습니다. 자리 번호는 연수 전에 명단 순서로 미리 배정해 두면 가장 깔끔합니다. <b>강사 리허설·시연용 프로젝트는 sajik-test-… 처럼 규칙 밖 ID로</b> 만드세요(규칙대로 만들면 그 번호 선생님과 ID가 겹칩니다). 화면의 sajik-07-music은 예시일 뿐 실제로 만들지 않습니다.`
});

/* =========================================================
   4. 콘솔에서 프로젝트 만들기 (클릭 단위 실습)
   ========================================================= */
DECK.add({
  id:'p6-console', part:6, minutes:3,
  kicker:'PART 06 · 실습 ① 콘솔', title:'콘솔에서 <em>프로젝트 만들기</em> — 클릭 순서대로',
  subtitle:'쉬는 시간에 이미 만든 분은 건너뛰고 ID만 확인 · 버튼 이름이 조금 달라도 비슷한 것을 · 약 3분',
  html:`
  <div class="row fill" style="gap:32px">
    <ol class="p6-ol" style="flex:1.45;min-width:0">
      <li><div><b>개인 Gmail</b>로 로그인된 크롬에서 <code>console.firebase.google.com</code></div></li>
      <li><div><b>프로젝트 만들기</b> 클릭 <span class="en">Create a project</span> <span class="en">Get started</span></div></li>
      <li class="hot"><div>이름 칸에 <b>sajik-자리번호-교과코드</b> 입력 → 아래 작은 회색 <b>ID 메모</b> → 약관 체크 → <b>계속</b> <span class="en">Continue</span></div></li>
      <li><div>AI 도움(Gemini) 화면이 나오면 그대로 <b>계속</b></div></li>
      <li class="hot"><div><b>Google 애널리틱스 스위치 끄기</b> → <b>프로젝트 만들기</b> <span class="en">Create project</span></div></li>
      <li><div>“준비되었습니다” <span class="en">Your project is ready</span> → <b>계속</b> → 끝!</div></li>
    </ol>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="p6-mock">
        <div class="bar">프로젝트 만들기 · 화면 예시(그림)</div>
        <div style="font-size:22px;font-weight:700">프로젝트 이름 입력</div>
        <div class="field">sajik-07-music</div>
        <div class="pid">ID: <b style="color:#1a73e8">sajik-07-music</b> ✏️ ← 주소가 됨</div>
        <div class="tg"><span class="sw"></span><span>이 프로젝트에 Google 애널리틱스 사용 설정 → <b>끔</b></span></div>
        <div class="gbtn">계속</div>
      </div>
      <div class="card green" style="padding:16px 24px;font-size:26px;line-height:1.4">🆓 무료 <b>Spark</b> 요금제로 시작<br><span style="font-size:24px">업그레이드·결제 화면이 나오면 누르지 말고 닫기</span></div>
      <button class="btn orange" id="p6-conT">⏱ 프로젝트 만들기 3분</button>
    </div>
  </div>`,
  mount(el, api){
    el.querySelector('#p6-conT').onclick=()=>{ api.timer(3); api.toast('콘솔 실습 3분 타이머를 시작했습니다'); };
  },
  detail:`
  <h3>콘솔이 뭐예요? 어디서 열어요?</h3>
  <p>콘솔(console)은 파이어베이스를 관리하는 <b>웹 화면</b>입니다. 따로 설치할 것은 없습니다. 크롬 주소창에 <code>console.firebase.google.com</code> 을 입력하고 Enter.</p>
  <div class="tip">오른쪽 위 동그란 프로필 사진을 눌러 <b>개인 Gmail 계정</b>인지 먼저 확인하세요. 학교 계정이면 [계정 추가] 또는 [다른 계정으로 로그인]으로 개인 계정에 들어갑니다.</div>
  <h3>클릭 순서 (자세히)</h3>
  <ol>
    <li>처음 들어가면 “Firebase에 오신 것을 환영합니다” 화면이 나올 수 있습니다. 가운데 큰 버튼 <b>프로젝트 만들기</b>(또는 <b>시작하기</b>)를 누릅니다.</li>
    <li><b>프로젝트 이름</b> 칸에 <code>sajik-자리번호-교과코드</code> 를 입력합니다. 예: <code>sajik-07-music</code> (교과 코드표는 앞 장 📖)</li>
    <li>이름 칸 아래(또는 옆)에 작은 회색 글씨로 <b>프로젝트 ID</b>가 보입니다. 이게 주소가 됩니다. 뒤에 글자가 붙어 있어도 괜찮습니다. 이 ID를 <b>메모</b>해 두세요.</li>
    <li>처음 만드는 계정이면 <b>약관 동의</b> 체크 상자가 1~2개 나옵니다. 읽고 체크합니다.</li>
    <li><b>계속</b>을 누릅니다.</li>
    <li>“Firebase의 AI 지원(Gemini)” 같은 화면이 나오면 설정은 그대로 두고 <b>계속</b>.</li>
    <li><b>Google 애널리틱스</b> 화면: 스위치를 눌러 <b>끕니다</b>(회색). 방문자 통계 기능인데 오늘은 필요 없고, 켜면 질문이 더 늘어납니다.</li>
    <li><b>프로젝트 만들기</b>를 누르고 30초~1분 기다립니다.</li>
    <li>“새 프로젝트가 준비되었습니다” → <b>계속</b>. 프로젝트 첫 화면이 보이면 끝!</li>
  </ol>
  <h3>화면 영어 문구 뜻</h3>
  <table>
    <tr><th>영어 화면</th><th>한국어 뜻 · 할 일</th></tr>
    <tr><td><code>Create a project</code> / <code>Get started</code></td><td>프로젝트 만들기 / 시작하기 → 클릭</td></tr>
    <tr><td><code>Enter your project name</code></td><td>프로젝트 이름 입력 → sajik-07-music</td></tr>
    <tr><td><code>I accept the Firebase terms</code></td><td>파이어베이스 약관에 동의 → 체크</td></tr>
    <tr><td><code>Continue</code></td><td>계속 → 클릭</td></tr>
    <tr><td><code>Enable Google Analytics for this project</code></td><td>애널리틱스 사용 → <b>끄기</b></td></tr>
    <tr><td><code>Create project</code></td><td>프로젝트 만들기 → 클릭</td></tr>
    <tr><td><code>Your new project is ready</code></td><td>새 프로젝트 준비 완료 → Continue</td></tr>
    <tr><td><code>Spark plan</code> (왼쪽 아래)</td><td>무료 요금제 — 그대로 두기</td></tr>
    <tr><td><code>Upgrade</code> / <code>Blaze</code></td><td>유료 전환 — <b>누르지 않기</b></td></tr>
  </table>
  <h3>Hosting을 콘솔에서 따로 켜야 하나요?</h3>
  <p>보통은 필요 없습니다. 배포는 다음 단계에서 클로드 코드가 합니다. 다만 첫 배포에서 “site not found” 같은 오류가 나면, 콘솔 왼쪽 메뉴 <b>빌드(Build) → Hosting → 시작하기(Get started)</b>를 눌러 안내를 끝까지 <b>다음</b>으로 넘긴 뒤 다시 배포하세요.</p>
  <h3>안 될 때</h3>
  <ul>
    <li><b>“접근 권한이 없습니다” / 콘솔이 안 열림</b> → 학교 계정입니다. 개인 Gmail로 바꾸세요.</li>
    <li><b>“이미 사용 중인 ID”</b> → 콘솔이 붙여 제안한 ID를 <b>그대로 쓰고</b>, ID 전체를 메모하세요.</li>
    <li><b>카드 번호를 넣으라는 화면</b> → 잘못 들어온 것입니다. 창을 닫고 프로젝트 첫 화면으로 돌아가세요.</li>
    <li><b>본인 확인(휴대폰)</b> 화면 → 휴대폰에 온 알림에서 “예, 본인입니다”를 누르세요.</li>
  </ul>`,
  notes:`이제 직접 해 보겠습니다. 크롬을 열고 주소창에 <b>console.firebase.google.com</b>.<br>
  먼저 오른쪽 위 프로필이 <b>개인 Gmail</b>인지 확인하세요. 그다음 <b>프로젝트 만들기</b>를 누르고, 이름 칸에 아까 정한 <b>sajik-자리번호-교과코드</b>을 입력합니다. 이름 아래 작게 나오는 <b>프로젝트 ID</b>가 주소가 되니 꼭 메모해 두세요. 약관에 체크하고 계속.<br>
  애널리틱스 화면에서는 <b>스위치를 끄고</b> 프로젝트 만들기를 누릅니다. 1분쯤 기다리면 "준비되었습니다"가 나옵니다. 무료 Spark 요금제로 시작하니, 결제 화면이 나오면 닫으세요.<br>
  쉬는 시간에 이미 만드신 분은 지금 <b>프로젝트 ID만 다시 확인</b>하시고, 다음 장들을 들으며 기다려 주세요.<br>
  [진행 팁] 여기서 <b>3분 타이머</b>(쉬는 시간에 못 한 분만). 강사 화면에서 한 번 같이 클릭하며 보여 주세요. 순회하며 확인할 것: (a) 학교 계정으로 들어간 분 → 개인 계정으로, (b) ID 메모했는지, (c) 업그레이드 버튼을 누른 분 → 닫기. 버튼 문구는 콘솔 업데이트로 조금 바뀔 수 있으니 "비슷한 이름"을 누르시라고 하세요.`
});

/* =========================================================
   5. 원리 4줄 (지도처럼)
   ========================================================= */
DECK.add({
  id:'p6-four', part:6, minutes:0.5,
  kicker:'PART 06 · 원리 이해', title:'뒤에서 일어나는 일은 <em>딱 4줄</em>',
  subtitle:'외우지 않아도 됩니다 — 1·2번을 집에서 해 오셨으면 3·4번만, 그것도 클로드 코드가 대신 합니다',
  html:`
  <div class="grid-2 fill" style="grid-auto-rows:1fr;gap:22px">
    <div class="step frag"><div class="num">1</div><div><h3>도구 설치 <span class="badge">컴퓨터당 1회 · 집에서</span></h3><p style="margin-bottom:8px">파이어베이스 도구 깔기 (Node.js 필요)</p><code style="font-size:27px">npm install -g firebase-tools</code></div></div>
    <div class="step frag" style="border:3px solid var(--blue)"><div class="num">2</div><div><h3>로그인 <span class="badge">컴퓨터당 1회 · 집에서·직접</span></h3><p style="margin-bottom:8px">브라우저에서 내 구글 계정 클릭 → 허용</p><code style="font-size:27px">firebase login</code></div></div>
    <div class="step frag"><div class="num">3</div><div><h3>연결 <span class="badge">폴더당 1회</span></h3><p style="margin-bottom:8px">내 프로젝트 고르고 공개 폴더 <b>public</b> 지정</p><code style="font-size:27px">firebase init hosting</code></div></div>
    <div class="step frag" style="border:3px solid var(--orange)"><div class="num" style="background:var(--orange)">4</div><div><h3>업로드! <span class="badge orange">고칠 때마다</span></h3><p style="margin-bottom:8px"><b>Hosting URL</b> 이 나오면 완료</p><code style="font-size:27px">firebase deploy</code></div></div>
  </div>
  <div class="callout blue frag" style="font-size:26px;padding:18px 28px"><span class="ci">🪟</span><div>직접 칠 때는 <b>명령 프롬프트(cmd)</b> 창에서 — PowerShell에서 빨간 “스크립트를 실행할 수 없습니다”가 나오면 cmd로 바꾸거나 클로드 코드에게 맡기세요.</div></div>`,
  detail:`
  <h3>이걸 제가 다 쳐야 하나요?</h3>
  <p><b>아니요.</b> 다음 장의 배포 프롬프트를 넣으면 클로드 코드가 1·3·4번을 대신 합니다. 선생님이 직접 해야 할 수 있는 것은 <b>2번 로그인</b>뿐입니다(브라우저에서 계정을 눌러야 하므로).</p>
  <h3>집에서 1·2번을 미리 해 왔어요</h3>
  <p>가장 좋은 경우입니다. 오늘은 배포 프롬프트만 넣으면 클로드가 3·4번을 합니다. 로그인했는지 확인하고 싶으면 cmd에서 <code>firebase login</code> → <code>Already logged in as 내메일</code> 이 나오면 끝. 못 해 왔으면 걱정 말고 클로드에게 시키면 됩니다(설치까지 해 줍니다).</p>
  <p><b>Firebase CLI</b>(파이어베이스 CLI) = 명령어로 쓰는 파이어베이스 프로그램. 1번에서 설치하는 <code>firebase-tools</code>가 이것입니다.</p>
  <h3>각 줄이 하는 일</h3>
  <table>
    <tr><th>명령</th><th>하는 일</th><th>언제</th></tr>
    <tr><td><code>npm install -g firebase-tools</code></td><td>npm(Node.js에 딸린 설치 도구)으로 파이어베이스 도구를 컴퓨터 전체(-g)에 설치</td><td>컴퓨터마다 처음 한 번</td></tr>
    <tr><td><code>firebase login</code></td><td>이 컴퓨터의 파이어베이스 도구를 내 구글 계정과 연결</td><td>컴퓨터마다 처음 한 번</td></tr>
    <tr><td><code>firebase init hosting</code></td><td>이 폴더를 내 프로젝트와 연결하고 설정 파일(firebase.json, .firebaserc)을 만듦</td><td>폴더마다 처음 한 번</td></tr>
    <tr><td><code>firebase deploy</code></td><td>public 폴더 안 파일을 인터넷에 올림</td><td>고칠 때마다</td></tr>
  </table>
  <h3>명령 프롬프트(cmd)는 어떻게 열어요?</h3>
  <ol>
    <li>파일 탐색기에서 <code>my-class-app</code> 폴더를 엽니다.</li>
    <li>위쪽 <b>주소창</b>(폴더 경로가 보이는 칸)을 한 번 클릭합니다.</li>
    <li>글자가 파랗게 선택되면 <code>cmd</code> 라고 치고 Enter.</li>
    <li>검은 창이 열리면 성공. 이 창은 이미 my-class-app 폴더 안에서 열려 있습니다.</li>
  </ol>
  <h3>PowerShell, cmd, 터미널 — 뭐가 달라요?</h3>
  <p>셋 다 “글자로 명령을 치는 창”입니다. 윈도우 기본 <b>PowerShell</b>은 보안 설정 때문에 <code>npm</code>·<code>firebase</code> 명령이 막힐 때가 있습니다. <b>cmd(명령 프롬프트)</b>는 그런 문제가 없어 오늘은 cmd를 권합니다.</p>
  <div class="warn">PowerShell에서 “스크립트를 실행할 수 없으므로…” 오류가 나도 <b>보안 설정(실행 정책)을 바꾸는 명령은 치지 마세요.</b> ① 클로드 코드에게 대신 실행시키기 ② cmd에서 다시 치기 ③ <code>firebase.cmd login</code> 처럼 <code>.cmd</code> 붙이기 — 이 셋 중 하나면 됩니다.</div>`,
  notes:`뒤에서 실제로 일어나는 일은 이 네 줄입니다. → 키로 하나씩 보여 드릴게요.<br>
  1번 도구 설치, 2번 로그인, 3번 폴더 연결, 4번 업로드. 앞으로 고칠 때마다 쓰는 건 4번뿐입니다.<br>
  중요한 건 이걸 <b>외우실 필요가 없다</b>는 겁니다. 클로드 코드가 대신 치고, 선생님은 <b>2번 로그인</b>만 직접 하시게 될 수 있어요. 직접 칠 때는 PowerShell 말고 <b>cmd</b>를 쓰세요.<br>
  [진행 팁] 30초 안에 넘어갑니다. "집에서 1·2번 해 오신 분 손!" 한 번 묻고, "지도처럼 보시는 것"이라고 말한 뒤 다음 장으로. cmd 여는 법은 📖 자세히 보기에 있습니다. 실행 정책을 바꾸는 명령은 안내하지 않습니다.`
});

/* =========================================================
   6. 클로드 코드에게 배포 프롬프트 (결정 D 3번)
   ========================================================= */
DECK.add({
  id:'p6-prompt', part:6, minutes:1.5,
  kicker:'PART 06 · 명령어 외우지 마세요', title:'클로드 코드에게 <em>“배포해줘”</em> 한 번이면 됩니다',
  subtitle:'[내-프로젝트ID] 자리만 내 ID로 바꿔서 Code 탭 입력창에 붙여 넣기',
  html:`
  <div class="row fill" style="gap:34px">
    <div class="col" style="flex:1.3;min-width:0;gap:18px">
      <div class="prompt" id="p6-dp" data-label="📋 배포 프롬프트 · 클로드 코드 입력창에 붙여 넣기" style="font-size:30px">${DEPLOY_PROMPT_HEAD}<span class="p6-pid" id="p6-dpId">[내-프로젝트ID]</span>${DEPLOY_PROMPT_TAIL}</div>
      <div class="row" style="gap:12px;align-items:center">
        <span style="font-size:24px;font-weight:700;flex:none">내 ID 넣어 보기</span>
        <input class="p6-in" id="p6-dpIn" placeholder="예: sajik-07-music" autocomplete="off" spellcheck="false">
      </div>
      <div class="callout" style="font-size:26px;padding:16px 24px"><span class="ci">✂️</span><div>대괄호 <b>[ ]</b> 까지 지우고 ID만: <code>프로젝트 ID는 sajik-07-music야.</code> · 프로젝트 <b>이름</b>이 아니라 <b>ID</b>!</div></div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="card navy" style="padding:22px 28px">
        <div style="font-size:25px;color:#9fb2ff;font-weight:800;margin-bottom:12px">클로드 코드가 대신 하는 일</div>
        <ul class="list check" style="gap:10px">
          <li style="color:#fff;font-size:26px">도구 설치 확인·설치</li>
          <li style="color:#fff;font-size:26px">설정 파일 만들기 <span style="font-size:22px;color:#c5d0f0">(init 질문이 안 나올 수도)</span></li>
          <li style="color:#fff;font-size:26px">업로드 후 <b style="color:var(--yellow)">Hosting URL</b> 알려 주기</li>
        </ul>
      </div>
      <div class="card orange" style="padding:18px 26px;font-size:26px;line-height:1.4">🙋 <b>허용 질문:</b> my-class-app 안 파일·오늘 실습 명령은 <b>허용</b> · 삭제·다른 폴더·모르는 설치는 <b>아니오</b> 후 손 · ‘항상 허용’ ✕</div>
    </div>
  </div>`,
  mount(el, api){
    const inp=el.querySelector('#p6-dpIn'), sp=el.querySelector('#p6-dpId');
    inp.oninput=()=>{ const v=inp.value.trim().replace(/[\[\]\s]/g,''); sp.textContent=v||'[내-프로젝트ID]'; };
  },
  detail:`
  <h3>어디에 붙여 넣어요?</h3>
  <ol>
    <li>Claude 데스크톱 앱 → 위쪽(또는 왼쪽)의 <b>Code</b> 탭.</li>
    <li>작업 폴더가 <code>my-class-app</code> 인지 확인(입력창 근처에 폴더 이름이 보입니다).</li>
    <li>슬라이드의 <b>복사</b> 버튼 → 입력창 클릭 → <b>Ctrl + V</b>.</li>
    <li><code>[내-프로젝트ID]</code> 부분을 지우고 내 ID를 씁니다. 대괄호도 지웁니다.</li>
    <li>Enter. 보통 3~10분 걸립니다(내용·사용자 수에 따라 다름).</li>
  </ol>
  <div class="prompt">${DEPLOY_PROMPT_HEAD}[내-프로젝트ID]${DEPLOY_PROMPT_TAIL}</div>
  <h3>내 프로젝트 ID를 잊었어요</h3>
  <ol>
    <li>콘솔(console.firebase.google.com)에서 내 프로젝트 클릭.</li>
    <li>왼쪽 위 <b>⚙ 톱니바퀴 → 프로젝트 설정</b>(Project settings).</li>
    <li><b>프로젝트 ID</b>(Project ID) 줄의 글자를 복사. “프로젝트 이름”이 아니라 “프로젝트 ID”입니다.</li>
  </ol>
  <h3>“허용할까요?” 질문이 계속 떠요</h3>
  <p>파일 만들기·고치기는 my-class-app 안이면 <b>허용(Yes)</b>. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 <b>허용</b>(예: <code>npm install -g firebase-tools</code>, <code>firebase deploy</code>). 다른 폴더·삭제(delete, rm, del)·모르는 프로그램 설치는 <b>아니오(No)</b> 후 손 들기. ‘항상 허용’은 누르지 않기. 화면 문구는 버전마다 조금 다를 수 있습니다.</p>
  <h3>클로드가 영어 질문(Overwrite? 등)을 물어보면?</h3>
  <p>그대로 한국어로 답하면 됩니다. 예: “index.html 덮어쓰지 마. N으로 해줘.” 질문별 정답은 2장 뒤 연습기 📖 표에 있습니다.</p>
  <h3>잘 되고 있다는 신호</h3>
  <ul>
    <li>클로드가 <code>firebase.json</code>, <code>.firebaserc</code> 파일을 만들었다고 말함</li>
    <li><code>Deploy complete!</code> 와 <code>Hosting URL: https://….web.app</code> 이 보임</li>
  </ul>
  <div class="tip">init 질문이 하나도 안 나오고 바로 끝나는 경우가 많습니다. 정상입니다 — 클로드가 설정 파일을 직접 만든 것입니다.</div>`,
  notes:`명령어 철자를 외우실 필요는 없습니다. 클로드 코드에게 이 문장을 그대로 붙여 넣고, <b>[내-프로젝트ID] 자리만 내 ID로</b> 바꾸면 됩니다. 대괄호도 지워 주세요. 그리고 이름이 아니라 <b>ID</b>입니다.<br>
  [아래 칸에 sajik-07-music 을 입력해 바뀌는 모습 시연]<br>
  프롬프트에 "index.html은 덮어쓰지 말고"와 "내가 직접 해야 하는 단계는 하나씩 알려줘"가 들어 있죠. 클로드 코드는 보통 설정 파일을 <b>직접 만들어서</b> 바로 올리기 때문에 영어 질문을 아예 안 보실 수도 있습니다.<br>
  다만 <b>로그인</b>은 브라우저에서 사람이 계정을 눌러야 해서, 클로드가 "이 명령을 직접 쳐 주세요"라고 할 수 있습니다. 집에서 로그인해 오신 분은 이 단계가 없습니다.<br>
  [진행 팁] 허용 질문 기준(오른쪽 주황 카드)을 한 번 읽어 주세요. 실제 붙여 넣기는 다음 다음 실습 장에서 다 같이 합니다(쉬는 시간에 프로젝트를 만든 분은 지금 시작해도 됩니다).`
});

/* =========================================================
   7. firebase login 직접 하기
   ========================================================= */
DECK.add({
  id:'p6-login', part:6, minutes:1,
  kicker:'PART 06 · 로그인은 직접', title:'클로드가 <em>“로그인해 주세요”</em> 하면 이렇게',
  subtitle:'컴퓨터당 한 번만 · 집에서 해 오셨으면 건너뛰기 · 콘솔과 같은 개인 구글 계정으로',
  html:`
  <div class="row fill" style="gap:32px">
    <ol class="p6-ol" style="flex:1.2;min-width:0">
      <li><div>탐색기에서 <code>my-class-app</code> 폴더 → 위 <b>주소창 클릭</b> → <code>cmd</code> 입력 → Enter</div></li>
      <li><div>검은 창에 <code>firebase login</code> 입력 → Enter</div></li>
      <li><div>(Y/n) 질문이 나오면 그냥 <b>Enter</b></div></li>
      <li class="hot"><div>열린 브라우저에서 <b>콘솔과 같은 개인 계정</b> 클릭 → <b>허용</b> <span class="en">Allow</span></div></li>
      <li><div><code>Success! Logged in as …</code> 확인 → 클로드에게 <b>“로그인했어, 계속해줘”</b></div></li>
    </ol>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="term">
        <div class="term-bar"><i></i><i></i><i></i>&nbsp;명령 프롬프트 (cmd)</div>
        <div class="term-body" style="font-size:21px;line-height:1.45"><span class="cmd">C:\\…\\my-class-app&gt;</span> firebase login
<span class="dim">? Allow Firebase to collect CLI usage and error reporting information? (Y/n)</span> <span class="you">⏎</span>

<span class="dim">Visit this URL on this device to log in:</span>
<span class="dim">https://accounts.google.com/o/oauth2/…</span>
<span class="dim">Waiting for authentication...</span>

<span class="ok">✔  Success! Logged in as teacher@gmail.com</span></div>
      </div>
      <div class="callout" style="font-size:25px;padding:16px 22px"><span class="ci">🏠</span><div>집에서 해 오신 분: <code>Already logged in as 내메일</code> 이 나오면 끝</div></div>
      <div class="callout red" style="font-size:25px;padding:16px 22px"><span class="ci">✋</span><div>브라우저가 안 뜨거나 멈추면 <b>손 들기</b> (방법은 📖 자세히 보기)</div></div>
    </div>
  </div>`,
  detail:`
  <h3>집에서 미리 해 왔어요</h3>
  <p>그러면 이 장은 건너뛰셔도 됩니다. 확인하려면 cmd에서 <code>firebase login</code> → <code>Already logged in as 내메일@gmail.com</code> 이 나오면 끝. 콘솔에서 쓴 계정과 같은지만 보세요.</p>
  <h3>왜 로그인은 제가 직접 해요?</h3>
  <p>구글 로그인은 브라우저 창에서 <b>사람이 계정을 고르고 “허용”을 눌러야</b> 끝납니다. 클로드 코드는 그 버튼을 대신 누를 수 없어서 “직접 해 주세요”라고 안내할 수 있습니다. <b>컴퓨터마다 한 번</b>만 하면 됩니다.</p>
  <h3>순서 (자세히)</h3>
  <ol>
    <li>파일 탐색기에서 <code>my-class-app</code> 폴더를 엽니다.</li>
    <li>위쪽 주소창을 클릭 → <code>cmd</code> 입력 → Enter. 검은 창(명령 프롬프트)이 열립니다.</li>
    <li><code>firebase login</code> 을 치고 Enter.</li>
    <li>영어 질문이 1~2개 나올 수 있습니다(아래 표). 모두 <b>그냥 Enter</b>를 쳐도 됩니다.</li>
    <li>브라우저가 자동으로 열립니다. <b>콘솔에서 프로젝트를 만든 개인 계정</b>을 클릭합니다.</li>
    <li>“Firebase CLI에서 Google 계정에 액세스하려고 합니다” → <b>허용</b>(Allow) 클릭.</li>
    <li>브라우저에 “Firebase CLI Login Successful” 이 보이면 브라우저는 닫아도 됩니다.</li>
    <li>검은 창에 <code>✔ Success! Logged in as 내메일@gmail.com</code> 이 보이면 성공.</li>
    <li>클로드 앱으로 돌아와 입력창에 “로그인했어, 계속해줘”.</li>
  </ol>
  <h3>화면 영어 문구 뜻</h3>
  <table>
    <tr><th>영어 화면</th><th>한국어 뜻 · 할 일</th></tr>
    <tr><td><code>Allow Firebase to collect CLI usage and error reporting information? (Y/n)</code></td><td>사용 통계를 보내도 될까요? → 아무거나 괜찮음, 그냥 Enter</td></tr>
    <tr><td><code>Enable Gemini in Firebase features? (Y/n)</code></td><td>AI 기능을 켤까요? → 아무거나 괜찮음, 그냥 Enter</td></tr>
    <tr><td><code>Visit this URL on this device to log in</code></td><td>이 주소로 로그인하세요 (보통 브라우저가 자동으로 열림)</td></tr>
    <tr><td><code>Waiting for authentication...</code></td><td>브라우저에서 로그인 끝나기를 기다리는 중</td></tr>
    <tr><td><code>Firebase CLI wants to access your Google Account</code></td><td>파이어베이스 도구가 내 계정 사용을 요청 → <b>Allow(허용)</b></td></tr>
    <tr><td><code>Success! Logged in as …</code></td><td>성공! …계정으로 로그인됨</td></tr>
    <tr><td><code>Already logged in as …</code></td><td>이미 로그인되어 있음 → 같은 계정이면 그대로 OK</td></tr>
  </table>
  <h3>안 될 때</h3>
  <ul>
    <li><b>'firebase'은(는) … 명령이 아닙니다</b> → 아직 도구가 설치되지 않았습니다. 클로드에게 “firebase-tools 설치해줘”라고 하고, 끝나면 cmd 창을 <b>닫고 다시 열어</b> 다시 칩니다.</li>
    <li><b>브라우저가 안 열리거나 Waiting에서 멈춤(학교망)</b> → 손을 들고 강사와 함께 하세요. 방법: Ctrl+C로 멈추고 <code>firebase login --no-localhost</code>(브라우저가 자동으로 열리지 않을 때 쓰는 로그인 방식) 입력 → 나온 긴 주소를 마우스로 드래그해 복사(오른쪽 클릭) → 크롬 주소창에 붙여넣기 → 로그인·허용 → 화면에 나온 <b>인증 코드</b>를 복사 → 검은 창에 오른쪽 클릭으로 붙여넣고 Enter.</li>
    <li>그래도 안 되면 휴대폰 핫스팟에 잠깐 연결해서 로그인만 하고 다시 학교 와이파이로.</li>
    <li><b>다른 계정으로 로그인했어요</b> → <code>firebase logout</code> 후 <code>firebase login</code> 다시.</li>
    <li><b>PowerShell에서 빨간 “스크립트를 실행할 수 없으므로”</b> → cmd 창에서 다시 하거나 <code>firebase.cmd login</code>. 보안 설정 변경은 하지 마세요.</li>
  </ul>
  <div class="warn">공용 PC라면 연수가 끝난 뒤 <code>firebase logout</code> 과 크롬·Claude 앱 로그아웃을 꼭 하세요. 로그인이 남아 있으면 다음 사람이 내 프로젝트에 올릴 수 있습니다.</div>`,
  notes:`클로드 코드가 "firebase login을 직접 해 주세요"라고 하면 이렇게 합니다. <b>컴퓨터당 한 번</b>뿐이에요.<br>
  ① 탐색기에서 my-class-app 폴더를 열고 주소창에 cmd, Enter. ② 검은 창에 firebase login, Enter. ③ 영어 질문이 나오면 그냥 Enter. ④ 브라우저가 열리면 <b>콘솔에서 쓴 것과 같은 개인 계정</b>을 누르고 허용. ⑤ 검은 창에 Success가 보이면 클로드에게 "로그인했어, 계속해줘".<br>
  집에서 로그인해 오신 분은 이 장을 건너뛰시면 됩니다. 창이 안 뜨거나 멈추면 손을 들어 주세요.<br>
  [진행 팁] 본문은 정상 경로만 보여 줍니다. 학교망에서 멈추는 분은 강사가 가서 📖 자세히 보기의 --no-localhost 순서로 함께 하세요. 이 장은 지금 따라 하지 않아도 됩니다. 실습 중 클로드가 로그인을 요청할 때 이 장으로 돌아와 보여 주세요. 핫스팟을 미리 준비해 두면 학교망 문제를 빨리 넘길 수 있습니다.`
});

/* =========================================================
   8. firebase init hosting 질문 연습기 (화살표·엔터·y/N)
   ========================================================= */
const INIT_Q = [
  { pre:['<span class="cmd">C:\\…\\my-class-app&gt;</span> firebase init hosting','','<span class="warn" style="font-weight:800">  🔥 FIREBASE</span>','<span class="dim">  You\'re about to initialize a Firebase project in this directory:</span>','<span class="dim">  C:\\…\\my-class-app</span>',''],
    type:'yn', q:'? Are you ready to proceed? (Y/n)', ko:'이 폴더에서 설정을 시작할까요?', def:'y', ok:'y',
    fb:{ y:'좋아요. 대문자 <b>Y</b>가 기본값이라 <b>그냥 Enter</b>만 쳐도 같습니다.', n:'바로 <b>취소(Aborted)</b>됩니다. 명령을 처음부터 다시 쳐야 해요.' } },
  { pre:['','<span class="ok">=== Project Setup</span>'],
    type:'list', q:'? Please select an option:', ko:'어느 프로젝트에 연결할까요? <b>↑↓ 화살표로 이동 → Enter</b>',
    items:[ {t:'Use an existing project', ok:1, fb:'정답! <b>콘솔에서 미리 만든 프로젝트</b>를 고르는 길입니다.'},
            {t:'Create a new project', soft:1, fb:'여기서 만들면 <b>ID 중복·약관 미동의</b>로 오류가 잘 납니다. 콘솔에서 이미 만들었으니 <b>기존 프로젝트 사용</b>!'},
            {t:'Add Firebase to an existing Google Cloud Platform project', fb:'구글 클라우드 개발자용 메뉴예요. 우리와 상관없습니다.'},
            {t:'Don\'t set up a default project', fb:'연결을 안 하면 업로드 때 <b>“어느 프로젝트에 올릴지 모른다”</b>는 오류가 납니다.'} ], ans:'Use an existing project' },
  { pre:[],
    type:'list', q:'? Select a default Firebase project for this directory:', ko:'내 프로젝트 고르기 — <b>내 ID</b>에 ❯ 를 맞추고 Enter',
    items:[ {t:'my-test-1a2b3 (my-test)', fb:'예전에 만든 <b>다른 프로젝트</b>입니다. 여기에 올리면 엉뚱한 주소에 올라가요. ↓ 로 내려가세요.'},
            {t:DEMO_ID+' ('+DEMO_ID+')', ok:1, fb:'정답! 괄호 앞이 <b>프로젝트 ID</b>입니다.'} ], ans:DEMO_ID+' ('+DEMO_ID+')' },
  { pre:['','<span class="ok">=== Hosting Setup</span>','<span class="dim">Your public directory is the folder that will contain Hosting assets…</span>'],
    type:'text', q:'? What do you want to use as your public directory? (public)', ko:'인터넷에 공개할 폴더 이름은? (괄호 안이 기본값)',
    opts:[ {k:'⏎',s:'그냥 Enter = public', v:'public', ok:1, fb:'정답! 괄호 안 <b>public</b>이 기본값이라 <b>Enter만</b> 치면 됩니다. 내 index.html이 public 안에 있어요.'},
           {k:'. ⏎',s:'폴더 전체', v:'.', fb:'폴더의 <b>모든 파일</b>(교과서 PDF, 메모, 설정 파일)이 인터넷에 공개됩니다. 위험해요!'},
           {k:'dist ⏎',s:'다른 이름', v:'dist', fb:'없는 폴더가 생기고 그 안의 <b>기본 안내 화면</b>이 올라갑니다. 내 자료는 public에 있어요.'} ] },
  { pre:[], type:'yn', q:'? Configure as a single-page app (rewrite all urls to /index.html)? (y/N)', ko:'모든 주소를 index.html 한 장으로 돌릴까요? (단일 페이지 앱)', def:'n', ok:'n',
    fb:{ n:'정답! 여러 화면을 한 파일로 넘기는 앱 구조가 아니니 <b>N</b>. 대문자 N이 기본값이라 Enter만 쳐도 됩니다.', y:'틀린 주소도 전부 첫 화면으로 가고 404 안내 페이지도 안 만들어집니다. <b>헷갈리는 원인</b>이 돼요.' } },
  { pre:[], type:'yn', q:'? Set up automatic builds and deploys with GitHub? (y/N)', ko:'GitHub와 연결해 자동 배포를 설정할까요?', def:'n', ok:'n',
    fb:{ n:'정답! 오늘은 필요 없습니다. Enter만 쳐도 <b>N</b>.', y:'GitHub 로그인 → 저장소 선택 → 권한 설정이 <b>줄줄이</b> 이어집니다. 개발자용이에요.' } },
  { pre:[], type:'yn', danger:1, q:'? File public/index.html already exists. Overwrite? (y/N)', ko:'public/index.html 이 이미 있네요. 덮어쓸까요?', def:'n', ok:'n',
    fb:{ n:'정답!! 가장 중요한 질문이었습니다. <b>내가 만든 수업자료가 그대로</b> 남습니다.',
         y:'<b>내가 만든 수업자료가 파이어베이스 기본 화면으로 바뀝니다!</b> 이대로 올리면 아래 화면만 떠요.<div class="p6-welcome"><b>Welcome</b>Firebase Hosting Setup Complete<br><span style="color:#888">You\'re seeing this because you\'ve successfully setup Firebase Hosting…</span></div>' } }
];
const INIT_END = ['<span class="ok">✔  Wrote public/404.html</span>','<span class="dim">i  Skipping write of public/index.html</span>','','<span class="dim">i  Writing configuration info to firebase.json...</span>','<span class="dim">i  Writing project information to .firebaserc...</span>','','<span class="ok">✔  Firebase initialization complete!</span>'];

DECK.add({
  id:'p6-init', part:6, minutes:1,
  kicker:'PART 06 · 눌러 보는 연습기', title:'<code style="font-size:.85em">firebase init hosting</code> 질문, <em>키보드로</em> 답해 보기',
  subtitle:'안 나올 수도 있어요 — 나오면: ↑↓ 이동 · Enter 확정 · y / N 입력',
  html:`
  <div class="row fill" style="gap:28px">
    <div class="term" style="flex:1;min-width:0">
      <div class="term-bar"><i></i><i></i><i></i>&nbsp;명령 프롬프트 — firebase init hosting</div>
      <div class="term-body" id="p6-initLog" style="font-size:21px;line-height:1.45"></div>
    </div>
    <div class="col" style="flex:1.05;min-width:0;gap:14px">
      <div class="p6-ow">⚠ <code>Overwrite? (y/N)</code> 덮어쓸까요? → <span style="font-size:34px">무조건 N</span></div>
      <div class="row" style="align-items:center;gap:14px"><span class="badge dark" id="p6-initStep">질문 1 / 7</span><div class="p6-prog fill" id="p6-initProg" style="align-self:center"></div><button class="btn ghost sm" id="p6-initReset">↺ 처음부터</button></div>
      <div class="p6-q" id="p6-initQ"></div>
      <div class="p6-ko" id="p6-initKo"></div>
      <div class="p6-keys" id="p6-initKeys"></div>
      <div class="p6-fb idle" id="p6-initFb"><span class="e">⌨️</span><div>아래 키 버튼을 눌러 답해 보세요. 틀려도 결과를 보여 드립니다.</div></div>
    </div>
  </div>`,
  mount(el, api){
    const log=el.querySelector('#p6-initLog'), qEl=el.querySelector('#p6-initQ'), koEl=el.querySelector('#p6-initKo'),
          keys=el.querySelector('#p6-initKeys'), fb=el.querySelector('#p6-initFb'), stepEl=el.querySelector('#p6-initStep'), prog=el.querySelector('#p6-initProg');
    let i=0, firstTry=0, tried=false, cur=0, lock=false, tm=null;
    const add=lines=>{ lines.forEach(l=>{ const d=document.createElement('div'); d.innerHTML=l||'&nbsp;'; log.appendChild(d); }); log.scrollTop=log.scrollHeight; };
    const setFb=(cls,emoji,html)=>{ fb.className='p6-fb '+cls; fb.innerHTML=`<span class="e">${emoji}</span><div>${html}</div>`; };
    const key=(label,small,fn)=>{ const b=document.createElement('button'); b.className='p6-key'; b.innerHTML=label+(small?`<small>${small}</small>`:''); b.onclick=fn; keys.appendChild(b); return b; };
    function drawProg(){ prog.innerHTML=INIT_Q.map((_,k)=>`<i class="${k<i?'on':k===i?'cur':''}"></i>`).join(''); }
    function drawList(Q){ qEl.innerHTML=Q.q+Q.items.map((it,k)=>`<span class="li${k===cur?' cur':''}">${k===cur?'❯ ':'&nbsp; '}${it.t}</span>`).join(''); }
    function good(Q,ansText,msg){
      if(!tried) firstTry++;
      setFb('good','✅',msg);
      add([`<span class="dim">${Q.q.replace(/\s*\((Y\/n|y\/N|public)\)$/,'')}</span> <span class="cmd">${ansText}</span>`]);
      lock=true; keys.querySelectorAll('button').forEach(x=>x.disabled=true);
      i++; tm=setTimeout(()=>{ if(el.classList.contains('active')) show(); },1400);
    }
    function bad(msg,soft){ tried=true; setFb(soft?'soft':'bad', soft?'🤔':'💥', msg+' <b>다시 해 보세요.</b>'); }
    function show(){
      drawProg(); keys.innerHTML=''; lock=false; tried=false; cur=0;
      if(i>=INIT_Q.length){
        add(INIT_END);
        stepEl.textContent='완료!';
        qEl.innerHTML='✔ Firebase initialization complete!'; qEl.style.outline='';
        koEl.innerHTML='설정 끝! 이제 클로드가 업로드(deploy)를 이어서 합니다.';
        setFb('good','🎉',`7문항 중 <b>${firstTry}문항</b>을 한 번에 맞혔습니다. 기억: <b>Enter · Use an existing project · 내 ID · Enter(public) · N · N · N(덮어쓰기 금지!)</b>`);
        api.beep(); return;
      }
      const Q=INIT_Q[i];
      add(Q.pre);
      stepEl.textContent=`질문 ${i+1} / ${INIT_Q.length}`;
      qEl.style.outline=Q.danger?'4px solid var(--red)':'';
      koEl.innerHTML=(Q.danger?'<b class="c-red">⚠ 가장 중요한 질문! </b>':'')+Q.ko;
      if(Q.type==='yn'){
        qEl.textContent=Q.q;
        const pick=v=>{ if(lock) return; if(v===Q.ok) good(Q, v==='y'?'Yes':'No', Q.fb[v]); else bad(Q.fb[v]); };
        key('y ⏎','예',()=>pick('y'));
        key('n ⏎','아니요',()=>pick('n'));
        key('⏎','그냥 Enter = '+Q.def.toUpperCase(),()=>pick(Q.def));
      }else if(Q.type==='list'){
        drawList(Q);
        key('↑','',()=>{ if(lock) return; cur=(cur-1+Q.items.length)%Q.items.length; drawList(Q); });
        key('↓','',()=>{ if(lock) return; cur=(cur+1)%Q.items.length; drawList(Q); });
        key('Enter ⏎','고르기',()=>{ if(lock) return; const it=Q.items[cur]; if(it.ok) good(Q,Q.ans,it.fb); else bad(it.fb,it.soft); });
      }else{
        qEl.textContent=Q.q;
        Q.opts.forEach(o=>key(o.k,o.s,()=>{ if(lock) return; if(o.ok) good(Q,o.v,o.fb); else bad(o.fb); }));
      }
    }
    function reset(){ clearTimeout(tm); i=0; firstTry=0; log.innerHTML=''; setFb('idle','⌨️','아래 키 버튼을 눌러 답해 보세요. 틀려도 결과를 보여 드립니다.'); show(); }
    el.querySelector('#p6-initReset').onclick=reset;
    reset();
    return ()=>clearTimeout(tm);
  },
  detail:`
  <h3>이 질문들은 꼭 나오나요?</h3>
  <p>대부분은 <b>안 나옵니다.</b> 클로드 코드가 설정 파일을 직접 만들면 질문 없이 끝납니다. 직접 <code>firebase init hosting</code> 을 치거나, 클로드가 “이 질문에 어떻게 답할까요?”라고 물을 때를 대비한 연습입니다. CLI 버전에 따라 질문 순서·문구가 조금 다를 수 있습니다.</p>
  <h3>키보드 사용법</h3>
  <table>
    <tr><th>화면 모양</th><th>누를 키</th></tr>
    <tr><td><code>(Y/n)</code> <code>(y/N)</code></td><td><b>대문자가 기본값.</b> 그냥 Enter = 대문자 쪽. 바꾸려면 y 또는 n 을 치고 Enter.</td></tr>
    <tr><td><code>❯ Use an existing project</code> 처럼 ❯ 가 있는 목록</td><td><b>↑ ↓ 화살표</b>로 ❯ 를 옮기고 <b>Enter</b>로 확정. 마우스 클릭은 안 됩니다.</td></tr>
    <tr><td><code>◯ Hosting</code> 처럼 동그라미가 있는 목록</td><td>↑↓로 이동 → <b>스페이스바</b>로 ◉ 체크 → <b>Enter</b>. 스페이스 없이 Enter만 치면 아무것도 선택되지 않습니다. (<code>firebase init</code> 만 쳤을 때 나옴)</td></tr>
    <tr><td><code>(public)</code> 처럼 괄호 속 단어</td><td>괄호 안이 기본값. 그대로 쓰려면 Enter만.</td></tr>
  </table>
  <h3>질문별 정답표 (7문항 · 실습지·안내서·prompts.txt 모두 이 표 기준)</h3>
  <table>
    <tr><th>#</th><th>영어 질문</th><th>한국어 뜻</th><th>답</th></tr>
    <tr><td>1</td><td><code>? Are you ready to proceed? (Y/n)</code></td><td>이 폴더에서 설정을 시작할까요?</td><td>Enter (= Y)</td></tr>
    <tr><td>2</td><td><code>? Please select an option:</code></td><td>프로젝트 연결 방법 선택</td><td>↑↓로 <b>Use an existing project</b>(기존 프로젝트 사용) → Enter</td></tr>
    <tr><td>3</td><td><code>? Select a default Firebase project for this directory:</code></td><td>이 폴더에 연결할 프로젝트</td><td>↑↓로 <b>내 프로젝트 ID</b>(sajik-…) → Enter</td></tr>
    <tr><td>4</td><td><code>? What do you want to use as your public directory? (public)</code></td><td>인터넷에 공개할 폴더 이름</td><td>Enter (= public)</td></tr>
    <tr><td>5</td><td><code>? Configure as a single-page app (rewrite all urls to /index.html)? (y/N)</code></td><td>단일 페이지 앱으로 설정할까요?</td><td>N (Enter)</td></tr>
    <tr><td>6</td><td><code>? Set up automatic builds and deploys with GitHub? (y/N)</code></td><td>GitHub 자동 배포를 설정할까요?</td><td>N (Enter)</td></tr>
    <tr><td>7</td><td><code>? File public/index.html already exists. Overwrite? (y/N)</code></td><td>index.html 이 이미 있는데 덮어쓸까요?</td><td><b style="color:#e0384a">반드시 N</b></td></tr>
  </table>
  <div class="tip">두 번째로 init 을 하면 <code>File public/404.html already exists. Overwrite? (y/N)</code> 이 더 나올 수 있습니다 → N(무해). 단일 페이지 앱(SPA) = 여러 화면을 한 파일 안에서 넘기는 앱 구조. 오늘 자료는 해당 없음.</div>
  <div class="warn"><b>Overwrite 에 y 를 눌렀어요!</b> 그래서 배포 전에 <b>백업</b>을 해 둡니다(실습 장 1단계: 클로드에게 “public/index.html을 public/index-백업.html로 복사해줘”). y 를 눌렀다면 클로드에게 <b>“public/index-백업.html을 public/index.html로 다시 복사해줘”</b> → 다시 배포. 백업이 없으면 클로드에게 수업자료를 다시 만들어 달라고 해야 합니다.</div>
  <h3>모르는 질문이 나오면?</h3>
  <p>표에 없는 질문이 나오면 아무것도 누르지 말고 그 화면을 복사해 클로드에게 “이 질문 뭐라고 답해?”라고 물어보거나 손을 드세요. 멈추고 싶으면 <b>Ctrl + C</b>.</p>
  <div class="tip"><code>public/404.html</code> 이 새로 생기는 것은 정상입니다(없는 주소로 들어오면 보여 주는 안내 페이지).</div>`,
  notes:`클로드 코드가 보통은 알아서 처리해서 이 질문을 안 보실 수도 있습니다. 하지만 직접 <code>firebase init hosting</code>을 치시거나 클로드가 질문을 물어볼 때를 대비해 <b>키보드로</b> 미리 답해 보겠습니다.<br>
  규칙은 세 가지입니다. <b>(Y/n), (y/N)은 대문자가 기본값</b>이라 그냥 Enter를 치면 대문자 쪽이 됩니다. <b>❯ 표시가 있는 목록은 화살표로 옮기고 Enter</b>. 마우스로는 안 눌립니다.<br>
  그리고 제일 중요한 질문, 오른쪽 위 빨간 띠의 <b>"index.html 덮어쓸까요?" — 무조건 N</b>입니다. 여기서 y를 누르면 오늘 만든 수업자료가 파이어베이스 기본 환영 화면으로 바뀝니다. 그래서 실습 장에서 배포 전에 <b>백업</b>부터 합니다.<br>
  [진행 팁] <b>1분</b>만 씁니다. 빨간 띠만 강조하고, 연습기는 ⑦에서 y를 한 번 눌러 기본 화면이 뜨는 모습만 보여 주거나 생략하세요. 질문별 정답표는 📖 자세히 보기에 있습니다(실습지·안내서와 같은 표). 남은 시간은 업로드 실습으로 돌립니다.`
});

/* =========================================================
   9. 배포 결과 미리 보기
   ========================================================= */
DECK.add({
  id:'p6-deploy', part:6, minutes:1,
  kicker:'PART 06 · 업로드 미리 보기', title:'올라가면 <em>이렇게</em> 뜹니다',
  subtitle:'마지막 줄의 Hosting URL — 그게 바로 내 수업 주소입니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="term" style="flex:1.55;min-width:0">
      <div class="term-bar"><i></i><i></i><i></i>&nbsp;클로드 코드가 실행한 명령 — firebase deploy</div>
      <div class="term-body" id="p6-depLog" style="font-size:22px;line-height:1.5"></div>
    </div>
    <div class="col" style="flex:1;min-width:0">
      <button class="btn orange" id="p6-depPlay" style="font-size:32px;padding:22px">▶ 업로드 재생</button>
      <div class="card" style="padding:24px 28px">
        <h4>내 수업 주소</h4>
        <div class="p6-url" id="p6-depUrl" style="color:#b9c2da">https://…web.app</div>
        <button class="btn green" id="p6-depQR" disabled style="margin-top:16px;width:100%;opacity:.4">▦ QR로 띄워 보기 (예시)</button>
      </div>
      <div class="card soft" style="padding:20px 26px;font-size:26px;line-height:1.45">
        <b>✔ Deploy complete!</b> 가 보이면 성공.<br>클로드 답에 나온 주소를 <b>클릭</b>하면 열립니다.
      </div>
    </div>
  </div>`,
  mount(el, api){
    const log=el.querySelector('#p6-depLog'), play=el.querySelector('#p6-depPlay'), urlEl=el.querySelector('#p6-depUrl'), qrB=el.querySelector('#p6-depQR');
    const P=DEMO_ID;
    const L=[
      [400,'<span class="dim">i  deploying hosting</span>'],
      [500,`<span class="dim">i  hosting[${P}]: beginning deploy...</span>`],
      [700,`<span class="dim">i  hosting[${P}]: found 2 files in public</span>`],
      [1200,`<span class="ok">✔  hosting[${P}]: file upload complete</span>`],
      [500,`<span class="dim">i  hosting[${P}]: finalizing version...</span>`],
      [600,`<span class="ok">✔  hosting[${P}]: version finalized</span>`],
      [400,`<span class="dim">i  hosting[${P}]: releasing new version...</span>`],
      [700,`<span class="ok">✔  hosting[${P}]: release complete</span>`],
      [400,''],
      [300,'<span class="ok" style="font-weight:800">✔  Deploy complete!</span>'],
      [300,''],
      [300,`<span class="dim">Project Console: https://console.firebase.google.com/project/${P}/overview</span>`],
      [500,`Hosting URL: <span class="cmd" style="font-weight:800;text-decoration:underline">${DEMO_URL}</span>`]
    ];
    let timers=[];
    const clear=()=>{ timers.forEach(clearTimeout); timers=[]; };
    const line=h=>{ const d=document.createElement('div'); d.innerHTML=h||'&nbsp;'; log.appendChild(d); log.scrollTop=log.scrollHeight; return d; };
    function init(){
      clear(); log.innerHTML='';
      line('<span class="cmd">C:\\…\\my-class-app&gt;</span> <span id="p6-typed"></span><span class="dim">▍</span>');
      urlEl.textContent='https://…web.app'; urlEl.style.color='#b9c2da';
      qrB.disabled=true; qrB.style.opacity=.4; play.textContent='▶ 업로드 재생';
    }
    function run(){
      init(); play.textContent='⏳ 올리는 중…';
      const cmd='firebase deploy', typed=log.querySelector('#p6-typed'); let t=0;
      for(let k=1;k<=cmd.length;k++){ t+=70; timers.push(setTimeout(()=>typed.textContent=cmd.slice(0,k),t)); }
      t+=400;
      timers.push(setTimeout(()=>{ typed.nextSibling && typed.nextSibling.remove(); line(''); line(`<span class="ok">=== Deploying to '${P}'...</span>`); line(''); },t));
      L.forEach(([d,h])=>{ t+=d; timers.push(setTimeout(()=>line(h),t)); });
      timers.push(setTimeout(()=>{
        urlEl.textContent=DEMO_URL; urlEl.style.color='';
        qrB.disabled=false; qrB.style.opacity=1; play.textContent='↺ 다시 재생'; api.beep();
      },t+200));
    }
    play.onclick=run;
    qrB.onclick=()=>api.qr(DEMO_URL);
    init();
    return clear;
  },
  detail:`
  <h3>성공했는지 어떻게 알아요?</h3>
  <p>클로드 코드의 답(또는 검은 창)에서 아래 두 줄을 찾으세요.</p>
  <table>
    <tr><th>영어 화면</th><th>한국어 뜻</th></tr>
    <tr><td><code>✔ Deploy complete!</code></td><td>배포(업로드) 완료!</td></tr>
    <tr><td><code>Hosting URL: https://sajik-07-music.web.app</code></td><td><b>내 수업 주소</b> — 이것을 학생에게 나눠 줍니다</td></tr>
    <tr><td><code>Project Console: https://console.firebase.google.com/…</code></td><td>관리 화면 주소 — 학생에게 주는 것 아님</td></tr>
    <tr><td><code>file upload complete</code></td><td>파일 올리기 끝</td></tr>
    <tr><td><code>release complete</code></td><td>새 버전 공개 끝</td></tr>
  </table>
  <h3>주소를 어떻게 열어요?</h3>
  <ul>
    <li>클로드 앱 답에 나온 주소는 <b>파란 링크</b>라 클릭하면 열립니다.</li>
    <li>검은 창(cmd)이라면 <b>Ctrl 누른 채 클릭</b>. 안 열리면 주소를 마우스로 드래그해 선택 → 오른쪽 클릭(복사) → 크롬 주소창에 Ctrl+V.</li>
    <li><code>https://내ID.firebaseapp.com</code> 주소도 똑같이 열립니다.</li>
  </ul>
  <h3>빨간 글씨가 나왔어요</h3>
  <p>읽으려 애쓰지 말고 <b>빨간 글씨 전체를 복사</b>해서 클로드 코드에 붙여 넣으세요. 자주 나오는 오류는 3장 뒤 “막혔을 때”에 정리되어 있습니다.</p>`,
  notes:`실제로 업로드되면 이런 글자가 올라갑니다. ▶ 재생을 눌러 보겠습니다.<br>
  파일을 찾고, 올리고, 버전을 확정하고, 공개하는 순서예요. 마지막에 <b>Deploy complete!</b>와 함께 <b>Hosting URL</b>이 나오면 성공입니다. 클로드 앱에서는 답 속의 주소가 파란 링크라 클릭하면 바로 열립니다.<br>
  [진행 팁] QR 버튼의 주소는 <b>예시</b>라 실제로 열리지는 않습니다. 휴대폰으로 여는 방법은 실습 장과 체크포인트 장의 📖 자세히 보기에 있습니다.`
});

/* =========================================================
   10. 함께 실습 2 — 첫 업로드
   ========================================================= */
DECK.add({
  id:'p6-lab', part:6, minutes:14,
  kicker:'PART 06 · 실습 ② 업로드', title:'[함께 실습 2] 내 수업자료 <em>첫 업로드</em>',
  subtitle:'방금 만든 내 교과 단원이 진짜 웹 주소로 열리는 순간입니다',
  html:`
  <div class="row fill" style="gap:32px">
    <ol class="p6-ol" style="flex:1.25;min-width:0;gap:12px">
      <li><div><b>프로젝트 ID 확인</b> — 메모한 ID (콘솔 ⚙ → 프로젝트 설정 → <b>프로젝트 ID</b>, 이름 ✕)</div></li>
      <li class="hot"><div><b>백업 먼저</b> — 오른쪽 ① 프롬프트 붙여 넣기 → 허용</div></li>
      <li class="hot"><div><b>배포</b> — 오른쪽 ② 붙여 넣기 → <code>[내-프로젝트ID]</code> 바꾸기 → Enter → 허용</div></li>
      <li><div>“로그인해 주세요” → <b>cmd</b>에서 <code>firebase login</code> (집에서 해 온 분은 없음)</div></li>
      <li><div><b>Hosting URL</b> 클릭 → <b>휴대폰</b>으로도 열기 (카톡 “나와의 채팅” · 크롬 QR)</div></li>
    </ol>
    <div class="col" style="flex:1;min-width:0;gap:14px">
      <div class="prompt" data-label="① 백업 (배포 전에)" style="font-size:24px">${BACKUP}</div>
      <div class="prompt" data-label="② 배포 · [내-프로젝트ID]만 바꾸기" style="font-size:24px">${DEPLOY_PROMPT_HEAD}[내-프로젝트ID]${DEPLOY_PROMPT_TAIL}</div>
      <div class="row" style="gap:14px;align-items:center">
        <button class="btn orange" id="p6-labTimer" style="flex:none">⏱ 실습 14분 시작</button>
        <div style="font-size:24px;line-height:1.35">🚀 휴대폰에서 열리면 <b>대성공!</b><br><span class="muted">막히면 빨간 글씨 복사 → 클로드에게 → 그래도 안 되면 손</span></div>
      </div>
    </div>
  </div>`,
  mount(el, api){
    el.querySelector('#p6-labTimer').onclick=()=>{ api.timer(14); api.toast('실습 14분 타이머를 시작했습니다'); };
  },
  detail:`
  <h3>전체 순서 한눈에</h3>
  <ol>
    <li><b>콘솔에서 내 프로젝트 ID 확인</b>: console.firebase.google.com → 내 프로젝트 → 왼쪽 위 ⚙ → 프로젝트 설정(Project settings) → <b>프로젝트 ID</b> 줄 복사.</li>
    <li><b>클로드 앱 Code 탭</b>에서 작업 폴더가 <code>my-class-app</code> 인지 확인.</li>
    <li><b>백업</b>: 아래 ① 프롬프트를 붙여 넣고 Enter → 허용. <code>public</code> 폴더에 <code>index-백업.html</code> 이 생기면 됩니다.</li>
    <li><b>배포</b>: 아래 ② 프롬프트 붙여 넣기 → <code>[내-프로젝트ID]</code> 를 내 ID로 바꾸기(대괄호도 지우기) → Enter.</li>
    <li>“허용할까요?” → 파일 만들기·고치기는 my-class-app 안이면 <b>허용(Yes)</b>. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 <b>허용</b>. 다른 폴더·삭제(delete, rm, del)·모르는 프로그램 설치는 <b>아니오(No)</b> 후 손 들기. ‘항상 허용’은 누르지 않기.</li>
    <li>“firebase login 을 직접 해 주세요” → 로그인 장 순서대로(cmd → <code>firebase login</code> → 같은 개인 계정 → 허용) → 클로드에게 “로그인했어, 계속해줘”. 집에서 로그인해 온 분은 이 단계가 없습니다.</li>
    <li>보통 3~10분(내용·사용자 수에 따라 다름) 기다리면 <code>Hosting URL: https://….web.app</code> 이 나옵니다. 기다리는 동안 휴대폰으로 열 준비(카톡 나와의 채팅 열기)를 해 두세요.</li>
    <li>주소 클릭 → 내 수업자료가 뜨는지 확인.</li>
    <li>휴대폰으로 열기(아래).</li>
  </ol>
  <div class="prompt" data-label="① 백업">${BACKUP}</div>
  <div class="prompt" data-label="② 배포">${DEPLOY_PROMPT_HEAD}[내-프로젝트ID]${DEPLOY_PROMPT_TAIL}</div>
  <p>집에서 firebase-tools 설치와 <code>firebase login</code> 을 해 오지 못했어도 괜찮습니다. 배포 프롬프트를 넣으면 클로드가 설치부터 해 주고, 로그인만 선생님께 부탁합니다.</p>
  <h3>휴대폰으로 여는 3가지 방법</h3>
  <ol>
    <li><b>카카오톡 “나와의 채팅”</b>: PC 카톡에서 나와의 채팅 → 주소 붙여 넣기 → 보내기 → 휴대폰 카톡에서 링크 누르기. (가장 쉬움)</li>
    <li><b>크롬 QR</b>: PC 크롬에서 내 주소를 연 상태에서 화면 빈 곳 <b>오른쪽 클릭 → “이 페이지의 QR 코드 만들기”</b>(또는 주소창 오른쪽 공유 아이콘) → 휴대폰 카메라로 비추기.</li>
    <li><b>직접 입력</b>: 휴대폰 브라우저 주소창에 <code>sajik-07-music.web.app</code> 입력(https:// 는 생략 가능).</li>
  </ol>
  <h3>확인할 것</h3>
  <ul>
    <li>PC에서 본 화면과 <b>같은 내용</b>이 나오는가?</li>
    <li>버튼이 눌리는가? (휴대폰은 화면이 작아 전자칠판용 글씨가 커 보이는 건 정상)</li>
  </ul>
  <h3>안 될 때</h3>
  <ul>
    <li><b>Firebase 기본 환영 화면(Welcome)만 나옴</b> → 클로드에게 “public/index-백업.html을 public/index.html로 다시 복사하고 다시 배포해줘”.</li>
    <li><b>Failed to get Firebase project / 권한(permission) 오류</b> → 콘솔 계정과 로그인 계정이 다릅니다. cmd에서 <code>firebase logout</code> → <code>firebase login</code> 을 콘솔과 같은 계정으로.</li>
    <li><b>휴대폰에서 안 열림</b> → 학교 와이파이가 막을 수 있습니다. 휴대폰 데이터(LTE)로 열어 보세요.</li>
    <li>그 밖의 오류 → 빨간 글씨 복사 → 클로드에게 붙여 넣기. 그래도 안 되면 손 들기.</li>
  </ul>
  <div class="warn">공개 주소입니다. 학생 이름·얼굴 사진·교과서 스캔 전체가 들어 있지 않은지 한 번 더 확인하세요. 백업 파일(index-백업.html)도 public 안에 있어 함께 올라가니, 같은 기준으로 확인하세요.</div>`,
  notes:`자, 이제 다 같이 내 수업자료를 올려 보겠습니다. 다섯 단계입니다.<br>
  ① 메모한 <b>프로젝트 ID</b>를 확인합니다. 이름이 아니라 ID입니다.<br>
  ② <b>백업 먼저.</b> 오른쪽 ① 프롬프트를 붙여 넣으면 index-백업.html이 생깁니다. 혹시 덮어쓰기 사고가 나도 이걸로 되돌립니다.<br>
  ③ 오른쪽 ② 배포 프롬프트를 붙여 넣고 [내-프로젝트ID] 자리를 바꿔 Enter. 허용 질문은 읽고 허용.<br>
  ④ 클로드가 로그인을 직접 해 달라고 하면 cmd에서 firebase login, 콘솔과 <b>같은 개인 계정</b>으로 허용. 집에서 해 오신 분은 이 단계가 없습니다.<br>
  ⑤ Hosting URL이 나오면 클릭해서 확인하고, <b>휴대폰으로도</b> 열어 보세요. 카톡 나와의 채팅에 주소를 보내거나 크롬에서 오른쪽 클릭 "QR 코드 만들기".<br>
  [진행 팁] 여기서 <b>14분 타이머</b>. ① <b>30명 동시 배포</b>: 한꺼번에 붙여 넣으면 설치·로그인이 몰려 느려집니다. "1~10번 먼저, 30초 뒤 11~20번, 다시 30초 뒤 21번부터"처럼 시차를 두세요. firebase-tools 설치 중 노란 WARN 글씨는 정상, 빨간 ERR만 문제입니다. ② 순회하며 흔한 막힘: (a) 콘솔 계정과 로그인 계정이 다름, (b) ID 자리에 이름이나 대괄호를 그대로 둠, (c) 학교 계정이라 콘솔이 막힘 → 개인 Gmail, (d) 같은 ID 충돌 → 콘솔이 제안한 ID 그대로. ③ <b>사용량 한도</b>에 걸린 분은 짝 화면으로 함께 보고, 집에서 guide.html로 이어 하시게 안내합니다. 개인 Gmail이 없거나 결제를 못 한 분은 강사 시연 주소를 휴대폰으로 열어 보게 하세요. ④ 먼저 끝난 분은 옆 선생님 도우미로. 시간이 모자라면 체크포인트의 3분·5분 버튼으로 연장합니다.`
});

/* =========================================================
   11. 체크포인트
   ========================================================= */
DECK.add({
  id:'p6-check', part:6, minutes:1,
  kicker:'PART 06 · 체크포인트', title:'📱 내 휴대폰에서 열렸으면 <em>손!</em>',
  subtitle:'열린 분은 손을 들고, 옆 선생님 화면도 한 번 열어 봐 주세요',
  html:`
  <div class="row fill" style="gap:36px">
    <div class="card center" style="flex:1.1;flex-direction:column;gap:12px;text-align:center">
      <div class="p6-hand" id="p6-hand" title="누르면 +1">🙋</div>
      <div class="huge c-blue" id="p6-handN">0</div>
      <div style="font-size:26px" class="muted">손 든 선생님 수 · 손 그림을 누르면 +1</div>
      <div class="row" style="gap:12px;margin-top:8px">
        <button class="btn sm ghost" id="p6-handM">−1</button><button class="btn sm ghost" id="p6-handZ">0으로</button>
      </div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="card green" style="padding:22px 28px">
        <h3>✅ 열렸어요</h3><p>주소를 <b>메신저로 강사에게</b> 보내 주세요 (다음 순서 갤러리 워크에서 QR로 띄웁니다)</p>
      </div>
      <div class="card orange" style="padding:22px 28px">
        <h3>🤔 아직이에요</h3><p>다음 장 <b>막혔을 때</b>에서 내 증상을 누르거나, 빨간 글씨를 클로드에게 붙여 넣기</p>
      </div>
      <div class="row" style="gap:14px">
        <button class="btn" id="p6-t3" style="flex:1">⏱ 3분 더</button>
        <button class="btn ghost" id="p6-t5" style="flex:1">⏱ 5분 더</button>
      </div>
    </div>
  </div>`,
  mount(el, api){
    let n=api.store.get('p6-hands',0);
    const nEl=el.querySelector('#p6-handN');
    const set=v=>{ n=Math.max(0,v); nEl.textContent=n; api.store.set('p6-hands',n); };
    set(n);
    el.querySelector('#p6-hand').onclick=()=>{ set(n+1); if(n%5===0) api.beep(); };
    el.querySelector('#p6-handM').onclick=()=>set(n-1);
    el.querySelector('#p6-handZ').onclick=()=>set(0);
    el.querySelector('#p6-t3').onclick=()=>api.timer(3);
    el.querySelector('#p6-t5').onclick=()=>api.timer(5);
  },
  detail:`
  <h3>휴대폰으로 어떻게 열어요?</h3>
  <ol>
    <li><b>카카오톡 “나와의 채팅”</b>: PC 카톡 → 친구 목록 맨 위 내 프로필 → 나와의 채팅 → 주소 붙여 넣기(Ctrl+V) → 보내기. 휴대폰 카톡에서 그 링크를 누릅니다.</li>
    <li><b>크롬 QR 코드</b>: PC 크롬에서 내 주소를 연 상태로 화면 빈 곳 <b>오른쪽 클릭 → “이 페이지의 QR 코드 만들기”</b>. 휴대폰 기본 카메라를 QR에 비추면 위에 링크가 뜹니다 → 누르기.</li>
    <li><b>직접 입력</b>: 휴대폰 크롬/사파리 주소창에 <code>내ID.web.app</code>.</li>
  </ol>
  <h3>QR이 안 찍혀요</h3>
  <ul>
    <li>휴대폰을 15~30cm 거리에서 화면과 평행하게. 화면 밝기를 올리세요.</li>
    <li>기본 카메라에서 안 되면 네이버 앱의 “QR 바코드” 기능을 써 보세요.</li>
  </ul>
  <h3>휴대폰에서만 안 열려요</h3>
  <ul>
    <li>학교 와이파이가 막을 수 있습니다 → 와이파이를 끄고 <b>휴대폰 데이터(LTE/5G)</b>로 열기.</li>
    <li>주소 오타 확인: <code>web.app</code> (webapp 아님).</li>
  </ul>
  <h3>강사에게 주소 보내기</h3>
  <p>학교 메신저(또는 강사가 안내한 방법)로 <b>Hosting URL 한 줄</b>만 보내면 됩니다. 갤러리 워크에서 몇 분의 작품을 전자칠판에 QR로 띄웁니다.</p>`,
  notes:`체크포인트입니다. <b>내 휴대폰에서 내 수업자료가 열린 분, 손 들어 주세요!</b> [손 그림을 눌러 인원 세기]<br>
  열리신 분은 박수 한 번 받으시고요, 그 주소를 메신저로 저에게 보내 주세요. 다음 순서에서 몇 분 작품을 전자칠판에 QR로 띄워 함께 구경하겠습니다.<br>
  아직인 분은 괜찮습니다. 다음 장에 자주 막히는 증상과 해결법을 모아 두었어요.<br>
  [진행 팁] 절반 이상 손을 들면 다음 장(막혔을 때)으로, 그렇지 않으면 '3분 더'를 누르고 순회하세요. 먼저 성공한 분을 '도우미'로 지정하면 속도가 빨라집니다.`
});

/* =========================================================
   12. 문제 해결 FAQ (실행 정책 변경 안내 없음)
   ========================================================= */
const FAQ = [
  { e:'🏠', t:'Firebase 기본 화면(Welcome)만 떠요', why:'설정 중 index.html을 덮어썼거나(Overwrite y), 내 파일이 public 폴더 밖에 있어요.',
    fix:['탐색기에서 <code>my-class-app\\public\\index.html</code> 을 더블클릭해 내 자료인지 확인','백업이 있으면 클로드에게: <b>“public/index-백업.html을 public/index.html로 다시 복사하고 다시 배포해줘”</b>','백업이 없으면 클로드에게 수업자료를 다시 만들어 달라고 한 뒤 배포 · 브라우저 <b>Ctrl + F5</b>'] },
  { e:'🔄', t:'고쳤는데 웹에 안 바뀌어요', why:'파일만 고치고 다시 배포하지 않았거나, 브라우저가 옛 화면을 기억(캐시)하고 있어요.',
    fix:['클로드에게: <b>“다시 배포해줘”</b> (고칠 때마다 필요)','브라우저 새로고침 <b>Ctrl + F5</b> · 휴대폰은 브라우저 창을 <b>닫았다 다시 열기</b>','그래도 안 되면 1~2분 뒤 다시'] },
  { e:'🛑', t:'PowerShell “스크립트를 실행할 수 없습니다”', why:'윈도우 PowerShell의 보안 설정이 firebase.ps1 · npm.ps1 실행을 막는 거예요. 보안 설정은 바꾸지 않습니다.',
    fix:['가장 쉬운 길: 클로드 코드에게 <b>“이 명령 네가 대신 실행해줘”</b>','직접 칠 땐 <b>명령 프롬프트(cmd)</b> 창에서 같은 명령','또는 이름 뒤에 <b>.cmd</b> 붙이기<span class="cmdline" data-c="firebase.cmd login">firebase.cmd login</span>'] },
  { e:'❓', t:'‘firebase’ 명령을 찾을 수 없대요', why:'파이어베이스 도구가 아직 없거나, 설치한 뒤 창을 다시 열지 않았어요.',
    fix:['클로드에게: <b>“firebase-tools 설치해줘”</b>','cmd 창과 클로드 앱을 <b>완전히 닫았다 다시</b> 열기','그래도 안 되면 nodejs.org 에서 <b>LTS</b> 설치 확인 → 손 들기'] },
  { e:'🚫', t:'로그인 창이 안 떠요 · Waiting에서 멈춰요', why:'학교 방화벽·보안 프로그램이 로그인 되돌아오는 길(localhost)을 막는 경우가 있어요.',
    fix:['먼저 <b>손 들기</b> — 강사와 함께 합니다','Ctrl + C 로 멈추고 cmd에서 (브라우저 없이 로그인하는 방식)<span class="cmdline" data-c="firebase login --no-localhost">firebase login --no-localhost</span> → 나온 주소를 크롬에 붙여넣기 → 허용 → 받은 <b>인증 코드</b>를 검은 창에 붙여넣고 Enter','그래도 안 되면 휴대폰 핫스팟으로 잠깐 연결해 로그인만'] },
  { e:'🏫', t:'학교 계정 · 권한 오류(permission)', why:'학교 Workspace 계정은 파이어베이스가 막혀 있거나, 콘솔 계정과 로그인 계정이 달라요.',
    fix:['콘솔도 로그인도 <b>같은 개인 Gmail</b>로','계정 바꾸기 (cmd에서 차례로)<span class="cmdline" data-c="firebase logout">firebase logout</span><span class="cmdline" data-c="firebase login">firebase login</span>','클로드에게 “다시 배포해줘”'] },
  { e:'🏷️', t:'프로젝트 ID가 이미 있대요 · 잘못 만들었어요', why:'ID는 전 세계에서 하나뿐이고, 만든 뒤에는 바꿀 수 없어요.',
    fix:['만들 때: 콘솔이 붙여 제안한 ID를 <b>그대로 쓰고 전체를 메모</b>','이미 잘못 만들었으면 <b>새 프로젝트를 하나 더</b> 만들기','배포 프롬프트의 ID를 새 ID로 바꿔 다시'] },
  { e:'🔍', t:'“site not found” · 첫 배포 오류', why:'막 만든 프로젝트는 호스팅 준비가 덜 된 경우가 가끔 있어요.',
    fix:['1~2분 기다린 뒤 클로드에게 “다시 배포해줘”','콘솔 왼쪽 <b>빌드(Build) → Hosting → 시작하기</b> 를 끝까지 넘기기','다시 배포'] },
  { e:'🔇', t:'건반·효과음 소리가 안 나요', why:'브라우저는 화면을 한 번 누르기 전까지 소리를 막아 둡니다(자동 재생 차단). 음소거일 수도 있어요.',
    fix:['화면 아무 곳이나 <b>한 번 누른 뒤</b> 다시 눌러 보기','노트북·전자칠판 <b>음량·음소거</b> 확인 (HDMI 연결이면 TV 쪽 음량)','클로드에게: <b>“첫 터치 때 소리가 켜지도록 고쳐줘”</b> → 다시 배포'] },
  { e:'🔗', t:'주소를 학생에게 어떻게 나눠요?', why:'주소가 길어 받아 적다 보면 오타가 나요.',
    fix:['크롬에서 오른쪽 클릭 → <b>“이 페이지의 QR 코드 만들기”</b> → 전자칠판에 띄우기','클래스룸·학급 메신저에 링크로 올리기','클로드에게: <b>“이 주소 QR코드를 화면 구석에 넣어줘”</b>'] }
];
DECK.add({
  id:'p6-faq', part:6, minutes:2,
  kicker:'PART 06 · 막혔을 때', title:'증상을 누르면 <em>해결법</em>이 나옵니다',
  subtitle:'모르는 오류는 빨간 글씨 통째로 복사 → 클로드 코드에 붙여 넣기',
  html:`
  <div class="row fill" style="gap:28px">
    <div class="col" id="p6-faqList" style="flex:1;gap:6px;min-width:0"></div>
    <div class="card p6-ans" id="p6-faqAns" style="flex:1.2;min-width:0;padding:28px 34px"></div>
  </div>`,
  mount(el, api){
    const list=el.querySelector('#p6-faqList'), ans=el.querySelector('#p6-faqAns');
    list.innerHTML=FAQ.map((f,k)=>`<button class="p6-faqbtn" data-k="${k}"><span class="e">${f.e}</span><span>${f.t}</span></button>`).join('');
    function open(k){
      const f=FAQ[k];
      list.querySelectorAll('.p6-faqbtn').forEach((b,j)=>b.classList.toggle('on',j===k));
      ans.innerHTML=`<h3>${f.e} ${f.t}</h3><div class="why">원인 · ${f.why}</div><ol>${f.fix.map(x=>`<li>${x}</li>`).join('')}</ol>`;
      ans.querySelectorAll('.cmdline').forEach(c=>c.onclick=()=>api.copyText(c.dataset.c));
    }
    list.querySelectorAll('.p6-faqbtn').forEach(b=>b.onclick=()=>open(+b.dataset.k));
    open(0);
  },
  detail:`
  <h3>제일 먼저: 빨간 글씨는 복사해서 클로드에게</h3>
  <p>오류 문장을 해석하려 애쓰지 마세요. 빨간 글씨가 시작하는 줄부터 끝까지 마우스로 드래그 → 복사 → 클로드 코드 입력창에 붙여 넣고 “이 오류 해결해줘”. 대부분 여기서 해결됩니다.</p>
  <h3>오류 문구 영어 ↔ 한국어</h3>
  <table>
    <tr><th>화면에 나온 말</th><th>뜻</th><th>할 일</th></tr>
    <tr><td><code>… 이 시스템에서 스크립트를 실행할 수 없으므로 …\\firebase.ps1 파일을 로드할 수 없습니다</code></td><td>PowerShell 보안 설정이 막음</td><td>클로드에게 맡기기 / cmd에서 다시 / <code>firebase.cmd</code>. <b>보안 설정 변경 명령은 치지 않기</b></td></tr>
    <tr><td><code>'firebase'은(는) 내부 또는 외부 명령 … 이 아닙니다</code></td><td>firebase 도구를 못 찾음</td><td>“firebase-tools 설치해줘” → 창 닫고 다시 열기</td></tr>
    <tr><td><code>Failed to authenticate, have you run firebase login?</code></td><td>로그인이 안 됨</td><td>cmd에서 <code>firebase login</code></td></tr>
    <tr><td><code>Failed to get Firebase project …</code> / <code>permission</code> / <code>403</code></td><td>이 계정은 그 프로젝트 권한이 없음</td><td>같은 개인 계정으로 logout → login</td></tr>
    <tr><td><code>Invalid project id</code> / <code>Not found</code></td><td>ID가 틀림</td><td>콘솔 ⚙ 프로젝트 설정의 ID를 정확히 복사(대괄호·이름 ✕)</td></tr>
    <tr><td><code>Hosting site not found</code> / <code>404</code></td><td>호스팅 준비 덜 됨</td><td>1~2분 뒤 다시 / 콘솔 Build → Hosting → 시작하기</td></tr>
    <tr><td><code>Project ID already exists</code> / <code>already in use</code></td><td>이미 누가 쓰는 ID</td><td>콘솔이 제안한 ID 그대로 쓰고 전체 메모</td></tr>
    <tr><td><code>Waiting for authentication...</code> 에서 멈춤</td><td>로그인 결과를 못 받음</td><td>Ctrl+C → <code>firebase login --no-localhost</code></td></tr>
    <tr><td><code>npm ERR! code EACCES</code> / 권한 오류</td><td>설치 권한 부족</td><td>손 들기(관리자 권한 문제)</td></tr>
  </table>
  <h3>PowerShell 실행 정책, 바꿔도 되나요?</h3>
  <p>오늘은 <b>바꾸지 않습니다.</b> 학교 PC의 보안 설정이므로, 꼭 필요하면 정보 담당 선생님과 상의하세요. 대신 ① 클로드 코드에게 명령을 시키거나 ② cmd(명령 프롬프트)에서 치거나 ③ <code>npm.cmd</code>, <code>firebase.cmd</code> 처럼 .cmd 를 붙이면 같은 일을 할 수 있습니다.</p>
  <h3>--no-localhost 로그인 순서 (브라우저가 자동으로 안 열릴 때 쓰는 로그인 방식)</h3>
  <ol>
    <li>cmd에서 <code>firebase login --no-localhost</code> → Enter.</li>
    <li>질문(Y/n)이 나오면 Enter.</li>
    <li>긴 주소가 나오면 드래그해서 복사 → 크롬 주소창에 붙여 넣고 Enter.</li>
    <li>개인 계정 선택 → 허용. 화면에 나온 <b>인증 코드</b>(영어+숫자 긴 글자) 옆 복사 버튼을 누릅니다.</li>
    <li>검은 창에 오른쪽 클릭으로 붙여 넣고 Enter → <code>Success!</code></li>
  </ol>`,
  notes:`막히신 분들을 위해 현장에서 가장 자주 나오는 증상 열 가지를 모았습니다. 왼쪽 증상을 누르면 오른쪽에 원인과 해결법이 나오고, 검은 명령어 칸은 누르면 복사됩니다.<br>
  가장 많은 건 첫 번째, <b>기본 환영 화면만 뜨는 경우</b>입니다. 덮어쓰기에 y를 눌렀거나 내 파일이 public 밖에 있는 경우예요. 아까 만든 <b>백업 파일</b>을 다시 복사하고 다시 배포하면 됩니다.<br>
  윈도우 PowerShell에서 '스크립트를 실행할 수 없다'는 빨간 글씨가 나오면, <b>보안 설정은 건드리지 마시고</b> 클로드에게 대신 실행시키거나, cmd에서 치거나, firebase 뒤에 .cmd를 붙이시면 됩니다.<br>
  [진행 팁] 전체 설명보다는 <b>손 든 선생님의 증상을 눌러서</b> 함께 보는 방식이 효율적입니다. 영어 오류 문구표는 📖 자세히 보기에 있습니다. 학교망 로그인 문제가 많으면 강사 휴대폰 핫스팟을 준비해 두세요.`
});

/* =========================================================
   13. 다시 배포 (수정 반영)
   ========================================================= */
DECK.add({
  id:'p6-redeploy', part:6, minutes:1,
  kicker:'PART 06 · 고친 뒤에는', title:'고쳤으면 <em>“다시 배포해줘”</em> — 주소는 그대로',
  subtitle:'파일만 고치면 웹은 안 바뀝니다 · 다시 올려야 같은 주소가 새 내용으로 바뀝니다',
  html:`
  <div class="row" style="gap:18px">
    ${[['✏️','① 고치기','클로드에게 수정 요청<br><span style="font-size:23px;color:var(--muted)">“제목 글씨 더 크게 해줘”</span>'],
       ['👀','② 내 PC에서 확인','<code>public/index.html</code><br>더블클릭해서 보기'],
       ['🚀','③ 다시 배포','아래 프롬프트<br>붙여 넣기'],
       ['🔄','④ 새로고침','PC <b>Ctrl + F5</b><br>휴대폰은 창 닫았다 다시 열기']]
      .map(([e,h,p],k)=>`<div class="card${k===2?' top-orange':''}" style="flex:1;min-width:0;padding:20px 22px;text-align:center"><div style="font-size:52px">${e}</div><h3 style="margin:6px 0;font-size:30px">${h}</h3><p style="font-size:25px;line-height:1.4">${p}</p></div>`).join('')}
  </div>
  <div class="prompt" data-label="📋 다시 배포 프롬프트">수정한 내용을 파이어베이스에 다시 배포해줘. index.html은 덮어쓰지 말고, 끝나면 Hosting URL 알려줘.</div>
  <div class="callout blue" style="font-size:26px;padding:16px 26px"><span class="ci">💡</span><div>두 번째부터는 로그인·설정이 이미 되어 있어 보통 <b>1분 안에</b> 끝납니다. 학생에게 준 주소는 바꿀 필요 없어요.</div></div>`,
  detail:`
  <h3>왜 다시 배포해야 해요?</h3>
  <p>인터넷에 올라간 것은 <b>배포한 순간의 복사본</b>입니다. 내 노트북의 파일을 고쳐도 인터넷 쪽 복사본은 그대로입니다. 그래서 고칠 때마다 “다시 배포”로 새 복사본을 올려야 합니다.</p>
  <h3>순서</h3>
  <ol>
    <li>클로드 코드에게 고칠 내용을 한 가지씩 요청합니다. (예: “퀴즈 3번 정답을 ○○로 고쳐줘”) 크게 고치기 전에는 백업(“public/index.html을 public/index-백업.html로 복사해줘”)을 먼저 하면 안전합니다.</li>
    <li>탐색기에서 <code>my-class-app\\public\\index.html</code> 을 더블클릭해 바뀐 것을 확인합니다.</li>
    <li>위의 다시 배포 프롬프트를 붙여 넣습니다.</li>
    <li><code>Deploy complete!</code> 가 나오면 같은 주소를 열고 <b>Ctrl + F5</b>.</li>
  </ol>
  <div class="prompt">수정한 내용을 파이어베이스에 다시 배포해줘. index.html은 덮어쓰지 말고, 끝나면 Hosting URL 알려줘.</div>
  <h3>그래도 옛날 화면이 보여요</h3>
  <ul>
    <li>PC: 브라우저 새로고침 <b>Ctrl + F5</b>(저장된 옛 화면을 무시하고 새로 받기). 또는 Ctrl+Shift+N(시크릿 창 — 기록이 남지 않는 창)으로 열기.</li>
    <li>휴대폰: 브라우저 창을 <b>닫았다 다시 열기</b>.</li>
    <li>그래도 안 되면 1~2분 뒤 다시.</li>
  </ul>
  <h3>다른 컴퓨터(연구실 PC)에서 고치고 싶어요</h3>
  <p><code>my-class-app</code> 폴더를 통째로(USB 등) 옮기고, 그 컴퓨터에서 Node.js·클로드 앱이 있으면 같은 방법으로 됩니다. 처음 한 번은 <code>firebase login</code> 을 다시 해야 합니다.</p>
  <div class="tip">직접 명령을 치고 싶다면 cmd에서 <code>firebase deploy</code> 한 줄이면 됩니다.</div>`,
  notes:`마지막으로 꼭 알아 두실 것. 노트북의 파일을 고쳐도 <b>인터넷 주소의 내용은 저절로 바뀌지 않습니다.</b> 올라간 것은 배포한 순간의 복사본이라서요.<br>
  그래서 고친 뒤에는 클로드에게 <b>"다시 배포해줘"</b> 한마디. 두 번째부터는 로그인과 설정이 되어 있어서 보통 1분 안에 끝나고, 주소는 그대로라 학생들에게 다시 알려 줄 필요가 없습니다. 브라우저는 Ctrl+F5, 휴대폰은 창을 닫았다 다시 여세요.<br>
  [진행 팁] 시간이 남으면 "제목 글씨 크게" 같은 작은 수정 하나를 요청하고 다시 배포해 보게 하세요. 같은 주소가 바뀌는 걸 직접 보면 자신감이 생깁니다.`
});

/* =========================================================
   14. 축하
   ========================================================= */
DECK.add({
  id:'p6-celebrate', part:6, layout:'dark', raw:true, minutes:1,
  title:'축하합니다! 첫 마중물을 길어 올렸습니다',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="quote-mark">“</div>
    <div class="quote-text">축하합니다! <span style="color:var(--yellow)">첫 번째 마중물</span>을 길어 올렸습니다.<br>한 번 올려 본 선생님은 이제<br>무엇이든 혼자 만드실 수 있습니다.</div>
    <div style="display:flex;gap:16px;margin-top:44px;flex-wrap:wrap;align-items:center">
      <span class="badge" style="font-size:28px;padding:12px 26px;background:var(--yellow);color:var(--navy)">🎉 오늘 연수의 본 실습 완료</span>
      <span class="subtitle" style="margin:0;font-size:30px">다음 순서: 서로의 작품 구경하기 → 한 걸음 더(추가 과제)</span>
    </div>
  </div>`,
  mount(el, api){ api.beep(); },
  notes:`정말 고생 많으셨습니다! 박수 한번 쳐 주세요.<br>
  오늘 한 일을 정리하면, 내 교과 단원 하나를 AI와 함께 수업자료로 만들었고, 그걸 <b>진짜 웹 주소</b>로 올렸습니다. 처음 한 번 끝까지 해 보는 이 경험이 가장 중요합니다. 다음부터는 같은 길을 혼자 걸으시면 됩니다.<br>
  [진행 팁] 아직 업로드를 못 하신 분께는 "실습지 순서대로 연구실에서 다시 해 보시면 된다, 콘솔에서 만든 프로젝트는 그대로 남아 있다"고 안심시켜 드리고 갤러리 워크로 넘어가세요.`
});
})();
