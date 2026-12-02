/* PART 2 · 코워크·웹 기초 (6분) + PART 3 · 준비·설치 점검·프롬프트 (14분) — 1차 리뷰 반영 */
(function(){
const C = DECK.CONFIG;

/* ---- 이 파일 전용 CSS (한 번만 주입, 선택자는 p23- 접두어) ---- */
if(!document.getElementById('p23-style')){
  const st=document.createElement('style'); st.id='p23-style';
  st.textContent=`
  .p23-zone{border-radius:var(--r);padding:22px 24px;display:flex;flex-direction:column;gap:14px;border:3px solid var(--line);position:relative}
  .p23-zone.hall{background:linear-gradient(180deg,#fff8ec,#fff);border-color:#ffd3a8}
  .p23-zone.kitchen{background:linear-gradient(180deg,#eef1f8,#fff);border-color:#c9d2e6}
  .p23-zone .zt{font-size:30px;font-weight:900;display:flex;align-items:center;gap:12px}
  .p23-hot{border:3px dashed #cfd6e6;background:#fff;border-radius:18px;padding:12px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:inherit;font-size:24px;font-weight:800;color:var(--ink);transition:transform .15s,border-color .15s,background .15s}
  .p23-hot .em{font-size:60px;line-height:1.1}
  .p23-hot:hover{transform:translateY(-3px);border-color:var(--blue)}
  .p23-hot.on{border-style:solid;border-color:var(--blue);background:var(--blue-soft)}
  .p23-hot.seen::after{content:"✓";position:absolute;margin:-70px 0 0 110px;color:var(--green);font-size:26px;font-weight:900}
  .p23-pass{width:150px;border-radius:18px;background:repeating-linear-gradient(45deg,#f3f5fb,#f3f5fb 12px,#e8ecf6 12px,#e8ecf6 24px);display:flex;align-items:center;justify-content:center}
  .p23-info{min-height:150px;display:flex;align-items:center;gap:26px}
  .p23-info .em{font-size:84px;flex:none}
  /* HTML·CSS·JS 데모 */
  .p23-tg{display:flex;align-items:center;gap:20px;padding:18px 24px;border-radius:18px;background:#fff;border:2px solid var(--line);cursor:pointer;font:inherit;text-align:left;width:100%}
  .p23-tg .sw{flex:none;width:96px;height:52px;border-radius:30px;background:#c8cfdf;position:relative;transition:background .2s}
  .p23-tg .sw::after{content:"";position:absolute;top:6px;left:6px;width:40px;height:40px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 2px 6px rgba(0,0,0,.2)}
  .p23-tg.on .sw{background:var(--green)}
  .p23-tg.on .sw::after{left:50px}
  .p23-tg.lock{cursor:default;opacity:.95}
  .p23-tg .t1{font-size:30px;font-weight:900}
  .p23-tg .t2{font-size:22px;color:var(--muted);font-family:var(--mono)}
  .p23-board{flex:1;border-radius:26px;background:#20262f;padding:26px;display:flex;box-shadow:inset 0 0 0 10px #353d49}
  .p23-screen{flex:1;background:#fff;border-radius:10px;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:20px}
  .p23-quiz.raw{font-family:"Times New Roman",serif;font-size:26px;color:#000;text-align:left;width:100%}
  .p23-quiz.raw h2{font-size:34px;margin:0 0 10px}
  .p23-quiz.raw p{margin:0 0 10px}
  .p23-quiz.raw button{font-size:24px;margin:4px 8px 4px 0}
  .p23-quiz.raw .res{margin-top:10px}
  .p23-quiz.sty{width:100%;max-width:820px;border-radius:24px;background:linear-gradient(135deg,#2547d0,#5ec8f2);color:#fff;padding:30px 36px;text-align:center;box-shadow:0 14px 30px rgba(37,71,208,.35)}
  .p23-quiz.sty h2{font-size:40px;margin:0 0 6px;font-weight:900}
  .p23-quiz.sty p{font-size:28px;margin:0 0 20px;opacity:.95}
  .p23-quiz.sty .opts{display:flex;gap:16px;justify-content:center}
  .p23-quiz.sty button{font:inherit;font-size:30px;font-weight:800;border:0;border-radius:18px;padding:18px 26px;background:#fff;color:var(--blue);cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.18)}
  .p23-quiz.sty button.ok{background:var(--green);color:#fff}
  .p23-quiz.sty button.no{background:var(--red);color:#fff}
  .p23-quiz.sty .res{margin-top:18px;font-size:32px;font-weight:900;min-height:44px}
  .p23-shake{animation:p23shake .4s}
  @keyframes p23shake{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
  .p23-pop{animation:p23pop .45s}
  @keyframes p23pop{50%{transform:scale(1.08)}}
  /* 체크리스트 */
  .p23-ck{display:flex;align-items:center;gap:20px;padding:14px 22px;border-radius:18px;background:#fff;border:2px solid var(--line);box-shadow:var(--shadow)}
  .p23-ck .box{flex:none;width:58px;height:58px;border-radius:14px;border:4px solid #b8c2da;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#fff;cursor:pointer;background:#fff}
  .p23-ck.done{background:var(--green-soft);border-color:#9fdcbf}
  .p23-ck.done .box{background:var(--green);border-color:var(--green)}
  .p23-ck .tx{flex:1;cursor:pointer}
  .p23-ck .tx b{font-size:28px;display:block;line-height:1.3}
  .p23-ck .tx span{font-size:22px;color:var(--muted)}
  .p23-ck .tipb{flex:none;border:0;border-radius:12px;padding:10px 16px;font:inherit;font-size:21px;font-weight:800;background:var(--yellow-soft);color:#a36a00;cursor:pointer;border:2px solid #ffe08a}
  .p23-ck .tipb.on{background:#a36a00;color:#fff;border-color:#a36a00}
  .p23-cele{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:rgba(19,162,107,.95);border-radius:var(--r);color:#fff;text-align:center;z-index:2;cursor:pointer}
  .p23-cele.show{display:flex;animation:p23pop .5s}
  .p23-cele .bigem{font-size:120px;line-height:1}
  /* 폴더 트리 */
  .p23-tree{font-size:30px;line-height:1.35;display:flex;flex-direction:column;gap:10px}
  .p23-tree .nd{display:flex;align-items:center;gap:14px;padding:10px 18px;border-radius:14px;background:#fff;border:2px solid var(--line);width:max-content}
  .p23-tree .nd.key{border-color:var(--blue);background:var(--blue-soft);font-weight:800}
  .p23-tree .nd.key2{border-color:var(--orange);background:var(--orange-soft);font-weight:800}
  /* 조립기 */
  .p23-grp{display:flex;align-items:flex-start;gap:18px}
  .p23-grp .lb{flex:none;width:118px;font-size:26px;font-weight:900;padding-top:10px}
  .p23-grp .chips{display:flex;flex-wrap:wrap;gap:10px}
  .p23-chip{font:inherit;font-size:25px;font-weight:700;padding:10px 20px;border-radius:14px;border:3px solid var(--line);background:#fff;cursor:pointer;color:var(--ink);position:relative}
  .p23-chip:hover{border-color:#9fb2ff}
  .p23-chip.on{border-color:var(--blue);background:var(--blue);color:#fff}
  .p23-chip.mat.on{border-color:var(--orange);background:var(--orange)}
  .p23-chip.goal.on{border-color:var(--green);background:var(--green)}
  .p23-chip.team.on{border-color:var(--navy);background:var(--navy)}
  .p23-chip .rec{position:absolute;top:-12px;right:-8px;font-size:16px;background:var(--yellow);color:#5a3d00;border-radius:999px;padding:1px 8px;font-weight:900}
  .p23-seg-m{color:#ffb38f}.p23-seg-g{color:#7ff0b9}.p23-seg-t{color:#9fb2ff}
  .p23-copy{border:0;border-radius:10px;padding:8px 16px;font:inherit;font-size:20px;font-weight:800;background:var(--blue);color:#fff;cursor:pointer;white-space:nowrap}
  .p23-copy.done{background:var(--green)}
  .p23-q{border:0;font:inherit;font-size:24px;font-weight:700;padding:12px 18px;border-radius:14px;background:#fff;border:2px solid var(--line);cursor:pointer;flex:1;text-align:left;color:var(--ink)}
  .p23-q b{display:inline-block;margin-left:8px}
  /* 1차 리뷰 반영: 설치 점검·설치 3단계·폴더 열기 */
  .p23-rb{font:inherit;cursor:pointer;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:18px 16px;border-radius:var(--r);border:3px solid var(--line);background:#fff;box-shadow:var(--shadow)}
  .p23-rb .em{font-size:64px;line-height:1}
  .p23-rb .lb{font-size:30px;font-weight:900;line-height:1.3}
  .p23-rb .sm{font-size:21px;color:var(--muted)}
  .p23-rb .n{font-size:72px;font-weight:900;line-height:1.05}
  .p23-need{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}
  .p23-need div{background:#fff;border:2px solid var(--line);border-radius:16px;padding:14px 16px;font-size:24px;line-height:1.35;font-weight:700;text-align:center}
  .p23-need div b{display:block;font-size:44px;line-height:1.1;margin-bottom:6px}
  .p23-inst{display:flex;flex-direction:column;gap:10px;padding:24px 28px}
  .p23-inst .hd{display:flex;align-items:center;gap:14px}
  .p23-inst .hd .no{flex:none;width:56px;height:56px;border-radius:50%;color:#fff;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center}
  .p23-inst .hd h3{margin:0;font-size:31px;line-height:1.25}
  .p23-inst ol{margin:0;padding-left:34px;font-size:24px;line-height:1.42;color:var(--ink-2)}
  .p23-inst ol li{margin:5px 0}
  .p23-inst .url{font-family:var(--mono);font-weight:800;color:var(--blue)}
  .p23-mini{display:flex;gap:20px;align-items:flex-start;background:#fff;border-radius:18px;padding:16px 24px;border:1px solid var(--line);box-shadow:var(--shadow)}
  .p23-mini .num{flex:none;width:52px;height:52px;border-radius:50%;background:var(--blue);color:#fff;font-weight:900;font-size:28px;display:flex;align-items:center;justify-content:center}
  .p23-mini h3{margin:0 0 4px;font-size:29px;line-height:1.3}
  .p23-mini p{margin:0;font-size:24px;line-height:1.4;color:var(--ink-2)}
  .p23-perm{display:grid;grid-template-columns:1fr auto;gap:10px 16px;align-items:center;font-size:24px;line-height:1.35}
  .p23-perm .q{background:#f3f5fa;border-radius:12px;padding:10px 14px}
  .p23-perm .q small{display:block;font-family:var(--mono);font-size:19px;color:var(--muted)}
  .p23-perm .a{font-weight:900;border-radius:12px;padding:10px 16px;text-align:center;white-space:nowrap}
  .p23-perm .a.y{background:var(--green-soft);color:#0b6e48}
  .p23-perm .a.n{background:var(--red-soft);color:#a3172a}
  `;
  document.head.appendChild(st);
}

/* =====================================================
   PART 2 · 코워크·웹 기초 (6분) — 1차 리뷰 반영: 코워크 소개 장을 비교 장으로 통합
   ===================================================== */

DECK.add({
  id:'p2-section', part:2, layout:'dark', raw:true, minutes:0.5,
  title:'02 코워크에서 코딩으로',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="kicker">PART 02 · 코워크에서 코딩으로</div>
    <div class="section-num" style="margin-top:20px">02</div>
    <div class="section-title">클로드 코워크는 <span style="color:var(--yellow)">짧게</span>,<br>웹 기초는 <span style="color:var(--yellow)">딱 2장</span>만</div>
    <div class="subtitle" style="font-size:34px;margin-top:30px">문서 업무는 코워크, 나만의 수업 웹은 클로드 코드로 넘어갑니다</div>
  </div>`,
  notes:`코딩으로 넘어가기 직전, 요즘 많이 들으시는 <b>클로드 코워크</b>가 무엇인지 짧게 보고, 웹이 어떻게 생겼는지를 <b>식당 비유 한 장, 전자칠판 데모 한 장</b>으로 끝내겠습니다. 6분 안에 마치고 바로 준비로 넘어갑니다.<br>
  [진행 팁] 이 파트는 학교 측 요청대로 <b>최대한 짧게</b>. 질문은 실습 시간에 개별로 받는다고 미리 안내하세요.`
});

DECK.add({
  id:'p2-vs', part:2, minutes:1.5,
  kicker:'PART 02 · 코워크에서 코딩으로', title:'코워크 vs 클로드 코드, <em>언제</em> 쓸까요?',
  subtitle:'코워크 = 문서 업무 AI 동료 · 클로드 코드 = 수업 웹을 만드는 개발팀',
  html:`
  <table class="tbl" style="font-size:27px">
    <thead><tr><th style="width:220px;padding:16px 26px">구분</th><th style="padding:16px 26px">📁 클로드 코워크 (Cowork)</th><th style="padding:16px 26px">🛠️ 클로드 코드 (Claude Code)</th></tr></thead>
    <tbody>
      <tr><th>주된 용도</th><td>회의록·엑셀 정리·발표 자료 같은 문서 업무</td><td class="pick">전자칠판 웹 수업자료·앱 만들기</td></tr>
      <tr><th>쓰는 곳</th><td>Claude 데스크톱 앱 (폴더 지정)</td><td class="pick">데스크톱 앱 <b>Code 탭</b> (터미널은 대안)</td></tr>
      <tr><th>결과물</th><td>문서·표·슬라이드 파일</td><td class="pick">웹페이지(HTML) → 링크로 배포</td></tr>
      <tr><th>오늘 연수</th><td>알아두면 좋은 업무 도구 (설치·실습 안 함)</td><td class="pick">지금부터 직접 따라할 핵심 도구!</td></tr>
    </tbody>
  </table>
  <div class="row" style="gap:16px;align-items:center" id="p23-vsq">
    <div style="font-size:26px;font-weight:900;flex:none">이 일은 어느 쪽? 👉</div>
  </div>
  <div class="callout red" style="padding:16px 28px"><span class="ci">🔒</span><div style="font-size:26px">어느 쪽이든 <b>학생 개인정보</b>(이름·성적·연락처)가 담긴 파일은 맡기지 않습니다</div></div>`,
  mount(el){
    const box=el.querySelector('#p23-vsq'); if(box.dataset.done) return; box.dataset.done=1;
    [['학부모 설문 엑셀 정리','코워크'],['분수 덧셈 연습 게임','클로드 코드'],['교과협의회 회의록','코워크']].forEach(([q,a])=>{
      const b=document.createElement('button'); b.className='p23-q'; b.innerHTML=`${q} <b class="c-blue" style="visibility:hidden">→ ${a}</b>`;
      b.onclick=()=>{ const r=b.querySelector('b'); r.style.visibility=r.style.visibility==='hidden'?'visible':'hidden'; };
      box.appendChild(b);
    });
  },
  notes:`<b>클로드 코워크</b>는 코딩 없이도 내 폴더 속 자료를 읽고 회의록, 엑셀 정리표, 발표 슬라이드 같은 <b>문서 결과물</b>을 만들어 주는 AI 동료입니다. Claude 데스크톱 앱에서 폴더를 지정해 일을 맡깁니다.<br>
  <b>클로드 코드</b>는 나만의 수업 도구를 직접 만들어 웹에 올리는 <b>개발팀</b>입니다. 오늘은 데스크톱 앱의 <b>Code 탭</b>으로 씁니다. 유료 요금제(Pro 이상)가 필요합니다.<br>
  아래 세 가지 일을 보시고 어느 쪽인지 말씀해 주세요. (누르면 정답 공개) 그리고 어느 쪽이든 학생 개인정보가 담긴 파일은 맡기지 않는 것이 원칙입니다.<br>
  [진행 팁] 1분 30초 안에. 코워크는 시연하지 마세요(학교 PC·요금제에 따라 안 될 수 있음). "코워크도 써 보고 싶다"는 질문은 마무리 시간 참고자료로 돌립니다.`,
  detail:`
  <h3>코워크도 따로 설치해야 하나요?</h3>
  <p>아니요. 오늘은 <b>코워크를 쓰지 않습니다</b>. 같은 Claude 데스크톱 앱 안의 다른 기능일 뿐이고, 오늘 쓰는 것은 <b>Code 탭</b> 하나입니다.</p>
  <h3>제 학교 컴퓨터에서 코워크가 안 보여요.</h3>
  <p>코워크는 요금제·운영체제·컴퓨터 설정에 따라 쓸 수 없는 경우가 있고, 기능이 자주 바뀝니다. 오늘 실습 범위가 아니니 걱정하지 않으셔도 됩니다. 자세한 조건은 claude.com 안내를 확인하세요.</p>
  <h3>그럼 어떤 일을 어느 쪽에 맡겨요?</h3>
  <table><tr><th>이런 일</th><th>맡길 곳</th></tr>
  <tr><td>회의 메모 → 회의록 문서, 행사 신청 엑셀 정리, 계획서 → 발표 슬라이드</td><td>코워크</td></tr>
  <tr><td>전자칠판 퀴즈·게임·시뮬레이션, 수업 타이머, 웹 주소로 나누는 자료</td><td>클로드 코드 (오늘)</td></tr></table>
  <h3>용어 풀이</h3>
  <ul><li><b>데스크톱 앱</b>: 인터넷 창이 아니라 내 컴퓨터에 설치해서 쓰는 Claude 프로그램</li>
  <li><b>폴더 지정</b>: AI가 읽고 쓸 수 있는 폴더를 내가 골라 주는 것. 고른 폴더 밖은 함부로 건드리지 않습니다.</li>
  <li><b>배포</b>: 만든 웹 파일을 인터넷에 올려 주소로 열리게 하는 것 (PART 06)</li></ul>`
});

DECK.add({
  id:'p2-restaurant', part:2, minutes:2,
  kicker:'PART 02 · 웹 기초 딱 1페이지', title:'웹은 <em>식당</em>입니다 — 홀(프론트엔드)과 주방(백엔드)',
  subtitle:'그림을 눌러 보세요. 오늘 전자칠판 수업자료는 <b>홀</b>만으로 충분합니다',
  html:`
  <div class="row" style="height:440px;gap:18px">
    <div class="p23-zone hall" style="flex:1.55">
      <div class="zt">🍽️ 홀 = 프론트엔드 <span class="badge green">오늘 만듦</span></div>
      <div class="grid-4" style="flex:1;gap:14px" data-zone="hall"></div>
    </div>
    <div class="p23-pass" data-zone="pass"></div>
    <div class="p23-zone kitchen" style="flex:1.15">
      <div class="zt">🔥 주방 = 백엔드 <span class="badge" style="background:#e4e8f1;color:var(--muted)">다음에</span></div>
      <div class="grid-3" style="flex:1;gap:14px" data-zone="kitchen"></div>
    </div>
  </div>
  <div class="card p23-info" id="p23-info"></div>`,
  mount(el){
    const H=[
      ['hall','🧑‍🎓','손님','학생·선생님 = <b>브라우저</b>','전자칠판·크롬·스마트폰 화면으로 우리가 만든 홀에 들어옵니다.'],
      ['hall','📋','메뉴판','<b>HTML</b> (뼈대)','제목·문단·그림·버튼 같은 <b>내용과 구조</b>. 무엇이 화면에 있는지 정합니다.'],
      ['hall','🎨','인테리어','<b>CSS</b> (꾸미기)','색·글씨 크기·배치. 같은 메뉴판도 인테리어에 따라 완전히 달라 보입니다.'],
      ['hall','🔔','호출벨','<b>JavaScript</b> (움직임)','누르면 반응! 정답 확인, 타이머, 점수 올리기 같은 <b>동작</b>을 맡습니다.'],
      ['pass','🪟','주문 창구','<b>API</b> (주고받는 통로)','홀의 주문을 주방에 전하고 요리를 받아 오는 창구. 오늘은 쓰지 않습니다.'],
      ['kitchen','👨‍🍳','요리사','<b>서버</b>','보이지 않는 곳에서 요청을 처리합니다. 설정·관리가 필요해 처음엔 복잡합니다.'],
      ['kitchen','🗄️','창고','<b>데이터베이스</b>','점수·기록을 <b>영구 저장</b>. 오늘 웹엔 창고가 없어 점수는 새로고침하면 사라질 수 있어요.'],
      ['kitchen','🔐','출입증','<b>로그인·보안</b>','누가 들어올 수 있는지 관리. 학생 정보가 걸리면 신중해야 하는 부분입니다.']
    ];
    const info=el.querySelector('#p23-info');
    const idle=()=>{ info.innerHTML=`<div class="em">👆</div><div style="font-size:30px;line-height:1.5"><b>홀</b>과 <b>주방</b>의 그림을 하나씩 눌러 보세요.<br><span class="muted" style="font-size:26px">전자칠판 퀴즈·시뮬레이션은 전부 <b class="c-orange">홀(프론트엔드)</b>에서 돌아갑니다 → 파이어베이스 호스팅 = 홀만 빌려주는 건물</span></div>`; };
    ['hall','pass','kitchen'].forEach(z=>el.querySelector(`[data-zone="${z}"]`).innerHTML='');
    H.forEach((h,i)=>{
      const b=document.createElement('button'); b.className='p23-hot';
      if(h[0]==='pass'){ b.style.cssText='width:130px;height:200px;font-size:22px'; }
      b.innerHTML=`<span class="em">${h[1]}</span>${h[2]}`;
      b.onclick=()=>{
        el.querySelectorAll('.p23-hot').forEach(x=>x.classList.remove('on')); b.classList.add('on');
        const today=h[0]==='hall';
        info.innerHTML=`<div class="em">${h[1]}</div><div style="flex:1"><div style="font-size:36px;font-weight:900">${h[2]} = ${h[3]}</div><div style="font-size:28px;color:var(--ink-2);margin-top:6px">${h[4]}</div></div>
          <span class="badge ${today?'green':'red'}" style="font-size:26px;padding:10px 22px">${today?'✅ 오늘 만듦':'⏸ 오늘은 안 씀'}</span>`;
      };
      el.querySelector(`[data-zone="${h[0]}"]`).appendChild(b);
    });
    idle();
  },
  notes:`웹을 어렵게 느끼는 이유는 <b>주방(백엔드)</b>까지 한꺼번에 생각하기 때문입니다. 식당으로 비유해 보죠.<br>
  손님인 학생이 보는 <b>홀</b>이 프론트엔드입니다. 메뉴판이 HTML, 인테리어가 CSS, 호출벨이 자바스크립트예요. 보이지 않는 <b>주방</b>, 즉 서버·데이터베이스·로그인이 백엔드입니다.<br>
  전자칠판 퀴즈나 시뮬레이션은 홀만으로 충분히 돌아갑니다. 그래서 오늘은 주방 없이, 홀만 파이어베이스 호스팅에 올려 주소 하나로 교실에서 엽니다.<br>
  한 가지만 기억하세요. 창고(데이터베이스)가 없으니 <b>모둠 점수 같은 기록은 그 브라우저에만 잠깐 남고, 새로고침하거나 다른 기기에서 열면 사라질 수 있습니다.</b> 학생 폰 여러 대의 투표를 한곳에 모으는 것도 오늘 방식으로는 안 됩니다.<br>
  [진행 팁] 메뉴판 → 인테리어 → 호출벨 → 창고 순으로 4개만 눌러도 충분. 다음 장에서 HTML·CSS·JS를 직접 껐다 켜 봅니다.`,
  detail:`
  <h3>프론트엔드·백엔드, 꼭 알아야 하나요?</h3>
  <p>이름만 알면 됩니다. 오늘 만드는 것은 <b>프론트엔드(홀)</b>뿐입니다. 학생이 화면에서 보고 누르는 부분이죠.</p>
  <h3>그럼 오늘 만든 웹에서 안 되는 것은요?</h3>
  <ul><li><b>점수·기록 영구 저장</b>: 그 브라우저에만 잠깐 남습니다. 새로고침하거나 다른 기기에서 열면 사라질 수 있어요.</li>
  <li><b>여러 학생 폰의 투표를 한곳에 모으기</b>: 주방(서버)이 필요합니다. 오늘은 전자칠판 한 화면에서 손 든 수를 입력하는 식으로 대신합니다.</li>
  <li><b>학생 로그인</b>: 오늘은 하지 않습니다. 그래서 학생 개인정보는 넣지 않습니다.</li></ul>
  <h3>용어 풀이</h3>
  <table><tr><th>용어</th><th>쉬운 뜻</th></tr>
  <tr><td>브라우저</td><td>크롬·엣지처럼 웹을 여는 프로그램</td></tr>
  <tr><td>프론트엔드</td><td>화면에 보이는 부분 (홀)</td></tr>
  <tr><td>백엔드</td><td>보이지 않는 곳에서 처리·저장하는 부분 (주방)</td></tr>
  <tr><td>서버</td><td>요청을 받아 처리해 주는 컴퓨터 (요리사)</td></tr>
  <tr><td>데이터베이스</td><td>정보를 오래 저장하는 곳 (창고)</td></tr>
  <tr><td>API</td><td>홀과 주방이 주고받는 통로 (주문 창구)</td></tr>
  <tr><td>호스팅</td><td>만든 웹 파일을 인터넷에 올려 두는 공간을 빌리는 것 (PART 06 파이어베이스)</td></tr></table>`
});

DECK.add({
  id:'p2-hcj', part:2, minutes:2,
  kicker:'PART 02 · 웹 기초 딱 1페이지', title:'전자칠판 수업자료 = <em>HTML·CSS·JS</em> 세 겹',
  subtitle:'스위치를 껐다 켜 보세요. 오늘 클로드 코드가 이 세 겹을 대신 써 줍니다',
  html:`
  <div class="row fill" style="gap:34px">
    <div class="col" style="flex:0 0 560px;gap:16px">
      <button class="p23-tg on lock" data-k="html"><span class="sw"></span><div><div class="t1">📋 HTML · 뼈대</div><div class="t2">&lt;h2&gt;퀴즈&lt;/h2&gt; &lt;button&gt;</div></div></button>
      <button class="p23-tg" data-k="css"><span class="sw"></span><div><div class="t1">🎨 CSS · 꾸미기</div><div class="t2">button { color: blue }</div></div></button>
      <button class="p23-tg" data-k="js"><span class="sw"></span><div><div class="t1">🔔 JS · 움직임</div><div class="t2">onclick → "정답!"</div></div></button>
      <div class="callout blue" style="font-size:25px;padding:18px 24px" id="p23-hcjmsg"><span class="ci">💡</span><div></div></div>
    </div>
    <div class="p23-board"><div class="p23-screen" id="p23-screen"></div></div>
  </div>`,
  mount(el){
    const scr=el.querySelector('#p23-screen'), msg=el.querySelector('#p23-hcjmsg div');
    const S={css:false, js:false};
    const draw=()=>{
      scr.innerHTML=`<div class="p23-quiz ${S.css?'sty':'raw'}">
        <h2>오늘의 퀴즈 · 역사</h2><p>훈민정음을 만들어 반포한 왕은?</p>
        <div class="opts"><button data-a="0">태조</button><button data-a="1">세종</button><button data-a="0">정조</button></div>
        <div class="res"></div></div>`;
      const res=scr.querySelector('.res');
      scr.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        if(!S.js){ res.textContent='(아무 반응이 없습니다…)'; res.style.color=S.css?'#ffe08a':'#888'; return; }
        res.style.color='';
        scr.querySelectorAll('button').forEach(x=>x.classList.remove('ok','no'));
        const q=scr.querySelector('.p23-quiz');
        if(b.dataset.a==='1'){ b.classList.add('ok'); res.textContent='정답! 🎉 세종'; q.classList.remove('p23-pop'); void q.offsetWidth; q.classList.add('p23-pop'); }
        else { b.classList.add('no'); res.textContent='다시 생각해 볼까요? 🤔'; q.classList.remove('p23-shake'); void q.offsetWidth; q.classList.add('p23-shake'); }
      });
      el.querySelectorAll('.p23-tg').forEach(t=>{ if(t.dataset.k!=='html') t.classList.toggle('on',S[t.dataset.k]); });
      msg.innerHTML = !S.css && !S.js ? '<b>HTML만</b> 있으면: 내용은 있지만 밋밋하고, 눌러도 반응이 없습니다.'
        : S.css && !S.js ? '<b>+CSS</b>: 예뻐졌지만 아직 눌러도 아무 일이 없죠? 답을 눌러 보세요.'
        : !S.css && S.js ? '<b>+JS</b>: 반응은 하지만 디자인이 없습니다. CSS도 켜 보세요.'
        : '<b>세 겹 완성!</b> 이게 바로 오늘 만들 전자칠판 수업자료의 정체입니다.';
    };
    el.querySelectorAll('.p23-tg').forEach(t=>t.onclick=()=>{ const k=t.dataset.k; if(k==='html'){ return; } S[k]=!S[k]; draw(); });
    draw();
  },
  notes:`실제로 보여 드리겠습니다. 이번 예시는 역사 퀴즈입니다. 지금은 <b>HTML 뼈대만</b> 있는 화면입니다. 글자와 버튼은 있지만 밋밋하고, 답을 눌러도 아무 일도 없습니다.<br>
  <b>CSS</b>를 켜면 — 인테리어가 들어와 전자칠판다운 화면이 됩니다. 그래도 눌러 보면 반응이 없죠. <b>JS</b>를 켜면 — 이제 정답이면 축하, 오답이면 흔들립니다.<br>
  이 세 겹을 우리가 직접 쓰는 게 아니라, <b>클로드 코드가 대신 써 줍니다.</b> 오늘은 세 겹을 <b>index.html 파일 하나</b>에 모두 담아 달라고 할 거예요. 우리는 "무엇을 만들지"만 말하면 됩니다.<br>
  [진행 팁] 순서: (1) 답 눌러 반응 없음 확인 → (2) CSS 켜기 → (3) 다시 답 누르기 → (4) JS 켜기 → (5) 정답·오답 눌러 보기. 선생님 한 분을 나오시게 해 전자칠판에서 직접 눌러 보게 하면 좋습니다.`,
  detail:`
  <h3>HTML·CSS·JS를 제가 배워야 하나요?</h3>
  <p>아니요. 이름과 역할만 알면 됩니다. 실제 코드는 클로드 코드가 씁니다.</p>
  <table><tr><th>이름</th><th>역할</th><th>고칠 때 이렇게 말하면 돼요</th></tr>
  <tr><td><b>HTML</b> (뼈대)</td><td>제목·문제·버튼 같은 내용</td><td>“3번 문제를 ○○로 바꿔줘”</td></tr>
  <tr><td><b>CSS</b> (꾸미기)</td><td>색·글씨 크기·배치</td><td>“글씨를 더 크게, 버튼을 큼직하게 해줘”</td></tr>
  <tr><td><b>JS</b> (자바스크립트, 움직임)</td><td>누르면 반응·타이머·점수</td><td>“정답을 누르면 소리가 나게 해줘”</td></tr></table>
  <h3>index.html은 뭐예요?</h3>
  <p>웹 화면 파일의 이름입니다. 오늘은 HTML·CSS·JS 세 겹을 <b>index.html 파일 하나</b>에 담아 <code>public</code> 폴더에 저장합니다. 이 파일을 더블클릭하면 크롬·엣지에서 열립니다.</p>
  <div class="tip">💡 파일 하나로 만들면 인터넷이 안 되는 교실에서도 잘 열립니다. 그래서 코딩 프롬프트 뒤에 이 <b>선택 한 줄</b>을 붙이기도 합니다: “인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.”</div>`
});

/* =====================================================
   PART 3 · 준비·설치 점검·프롬프트 (14분) — 사전 설치 전제 + 못 한 분 설치 클리닉
   ===================================================== */

DECK.add({
  id:'p3-section', part:3, layout:'dark', raw:true, minutes:0.5,
  title:'03 설치 점검과 짧은 프롬프트',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="kicker">PART 03 · 따라하기 준비</div>
    <div class="section-num" style="margin-top:20px">03</div>
    <div class="section-title">설치 점검하고,<br><span style="color:var(--yellow)">짧은 프롬프트</span> 한 줄 조립하기</div>
    <div class="subtitle" style="font-size:34px;margin-top:30px">설치 확인 → 폴더 만들기 → Code 탭에서 열기 → 내 교과 프롬프트</div>
  </div>`,
  notes:`이제 이론은 끝났습니다! 지금부터는 화면을 보시면서 저와 함께 한 단계씩 따라 하겠습니다. 먼저 사전 안내문대로 설치가 되었는지 점검하고, 폴더를 만들고, Code 탭에서 그 폴더를 열고, 마지막엔 <b>내 교과용 프롬프트를 직접 조립</b>해서 가져가시게 됩니다.<br>
  [진행 팁] 조교(또는 먼저 끝난 선생님 도우미)가 있으면 이 시점부터 자리를 돌며 설치 상태를 확인하게 하세요. 이 파트 14분 중 설치 클리닉이 핵심입니다.`
});

DECK.add({
  id:'p3-ready', part:3, minutes:1,
  kicker:'PART 03 · 설치 점검', title:'사전 안내문대로 <em>설치해 오셨나요?</em>',
  subtitle:'못 하셨어도 괜찮습니다 — 다음 장에서 함께 해결합니다',
  html:`
  <div class="grid-3" id="p23-ready" style="flex:1;min-height:0"></div>
  <div>
    <div style="font-size:24px;font-weight:900;color:var(--muted);margin-bottom:10px">📨 사전 안내문에 있던 준비물</div>
    <div class="p23-need">
      <div><b>🔑</b>Claude 유료 계정<br><span class="muted" style="font-size:20px">Pro 이상 · 본인 명의</span></div>
      <div><b>💻</b>Claude 데스크톱 앱<br><span class="muted" style="font-size:20px">로그인 + Code 탭</span></div>
      <div><b>🟩</b>Node.js (LTS)<br><span class="muted" style="font-size:20px">업로드 도구용</span></div>
      <div><b>🌐</b>개인 구글 계정<br><span class="muted" style="font-size:20px">Gmail 권장</span></div>
      <div><b>📚</b>내 단원 자료<br><span class="muted" style="font-size:20px">PDF·사진·메모</span></div>
    </div>
  </div>`,
  mount(el, api){
    const box=el.querySelector('#p23-ready');
    const items=[['✅','다 했어요','앱 로그인·Code 탭·Node.js','var(--green)'],['🟡','일부만 했어요','예: 앱은 깔았는데 Node.js는 아직','#c98a00'],['🆘','아직 못 했어요','설치·결제 전','var(--red)']];
    const counts=api.store.get('p23-ready',[0,0,0]);
    box.innerHTML=items.map(([ic,t,s,c],i)=>`<button class="p23-rb" data-i="${i}" style="border-color:${c}">
      <span class="em">${ic}</span><span class="lb">${t}</span><span class="sm">${s}</span>
      <span class="n" data-c style="color:${c}">${counts[i]}</span><span class="sm">누르면 +1 · 길게 누르면 0</span></button>`).join('');
    box.querySelectorAll('button').forEach(b=>{
      let h; const i=+b.dataset.i;
      const set=v=>{ counts[i]=v; b.querySelector('[data-c]').textContent=v; api.store.set('p23-ready',counts); };
      b.onpointerdown=()=>{ h=setTimeout(()=>{ set(0); h=null; },700); };
      b.onpointerup=()=>{ if(h){ clearTimeout(h); h=null; set(counts[i]+1); } };
    });
  },
  notes:`연수 전에 보내 드린 사전 안내문대로 설치를 해 오셨는지 확인하겠습니다. 손을 들어 주시면 제가 셉니다.<br>
  ✅ 다 하신 분 — Claude 앱 로그인, Code 탭, Node.js까지. 🟡 일부만 하신 분. 🆘 아직 못 하신 분.<br>
  🟡·🆘이신 분은 걱정하지 마세요. 다음 장 <b>설치 3단계</b>를 짝·조교와 함께 하시면 됩니다. 지금 당장 꼭 필요한 건 <b>Claude 앱의 Code 탭</b>입니다. Node.js는 원래 연수 전에 설치해 오는 것이라, 아직이면 <b>지금 바로 설치를 시작</b>해 주세요(늦어도 PART 06 전에는 끝나야 합니다).<br>
  [진행 팁] 🆘가 많으면 설치 장에서 2~3분 더 쓰고, 그만큼 뒤의 프롬프트 장(짧은 프롬프트·3요소)을 빠르게 넘깁니다. 결제를 못 하신 분은 짝 선생님 화면을 함께 보며 참여하도록 자리를 정해 주세요(계정을 빌려 쓰지 않기). 그분들께는 강사가 미리 만든 결과물(시연 주소)을 열어 기능 추가 프롬프트를 함께 읽어 보게 하고, 집에서 결제 후 guide.html로 이어 하시도록 안내합니다. 개인 Gmail이 없는 분도 같은 방법(시연 주소로 결과 보기 → 집에서 이어 하기)입니다.`,
  detail:`
  <h3>사전 안내문을 못 받았어요. 무엇을 준비해야 했나요?</h3>
  <table><tr><th>준비물</th><th>왜 필요해요?</th><th>확인 방법</th></tr>
  <tr><td>Claude 유료 계정 (Pro 이상, 본인 명의)</td><td>클로드 코드는 무료 요금제로는 쓸 수 없습니다</td><td>앱에 로그인 → 설정의 요금제(비슷한 이름: Plan, Billing, 구독) 확인</td></tr>
  <tr><td>Claude 데스크톱 앱</td><td>오늘 클로드 코드를 <b>Code 탭</b>에서 씁니다 (터미널 불필요)</td><td>앱 왼쪽 또는 위쪽에 <b>Code</b>가 보이면 OK</td></tr>
  <tr><td>Node.js (LTS)</td><td>PART 06에서 파이어베이스 업로드 도구를 돌릴 때 필요</td><td>명령 프롬프트(cmd)에 <code>node -v</code> → 숫자가 나오면 OK</td></tr>
  <tr><td>개인 구글 계정 (Gmail)</td><td>파이어베이스(웹 올리기) 로그인용. 학교 계정(Workspace: 학교·회사용 구글 계정)은 막혀 있을 수 있음</td><td>크롬에서 console.firebase.google.com 이 열리면 OK</td></tr>
  <tr><td>내 단원 자료</td><td>PART 05에서 내 교과 단원을 만들 재료</td><td>교과서 PDF·사진·수업 메모 (한글 파일은 PDF로 저장). 없으면 practice-kit/samples 폴더의 <b>내 교과 이름 파일</b>(예: 국어.md)</td></tr>
  <tr><td>(선택·강력 권장) 파이어베이스 도구 미리 설치·로그인</td><td>PART 06에서 30명이 한꺼번에 설치하면 느려집니다</td><td>집에서 cmd에 <code>npm install -g firebase-tools</code> → <code>firebase login</code>(개인 Gmail). 못 했으면 당일 클로드에게 시키면 됩니다</td></tr></table>
  <h3>결제를 아직 못 했어요.</h3>
  <ol><li>오늘은 <b>짝 선생님 화면을 함께 보며</b> 참여합니다.</li>
  <li>강사가 미리 만든 결과물(시연 주소)을 열어 보며, 기능 추가 프롬프트를 함께 읽고 따라 해 봅니다.</li>
  <li>집에서 결제한 뒤 <b>guide.html</b>(왕초보 안내서)을 보며 처음부터 이어 하시면 됩니다.</li></ol>
  <p>다른 분의 계정으로 로그인해서 쓰는 것은 이용 약관 문제가 있어 하지 않습니다.</p>
  <h3>개인 Gmail이 없어요. 학교 계정만 있어요.</h3>
  <p>개인 Gmail은 연수 전에 <b>본인이 직접</b> 만들어 오시는 것이 가장 좋습니다(휴대폰 본인 확인 필요). 오늘 없으면 PART 06에서는 <b>강사 시연 주소로 결과를 보고</b>, 집에서 Gmail을 만든 뒤 guide.html로 이어 하세요. Claude 로그인 계정과 파이어베이스 계정은 서로 달라도 괜찮습니다.</p>
  <h3>학교 컴퓨터라 설치하려니 관리자 암호를 물어요.</h3>
  <p>학교 PC는 설치 권한이 막혀 있는 경우가 많습니다. <b>손을 들어 강사·조교를 부르세요.</b> 정보 담당 선생님께 설치를 부탁하거나, 개인 노트북을 쓰는 방법이 있습니다.</p>
  <h3>맥(Mac)을 쓰는데요?</h3>
  <p>Claude 앱·Node.js 모두 맥용이 있습니다. 설치 파일을 열어 안내대로 설치하면 되고, 오늘 화면의 "cmd" 대신 맥에서는 <b>터미널</b> 앱(Spotlight에서 '터미널' 검색)을 씁니다.</p>`
});

DECK.add({
  id:'p3-install', part:3, minutes:2,
  kicker:'PART 03 · 설치 클리닉', title:'못 하신 분을 위한 <em>설치 3단계</em>',
  subtitle:'짝·조교와 함께 천천히 — 화면의 버튼 이름은 버전마다 조금 다를 수 있습니다',
  html:`
  <div class="grid-3 fill">
    <div class="card p23-inst top-blue">
      <div class="hd"><span class="no" style="background:var(--blue)">1</span><h3>Claude 데스크톱 앱<br><span class="muted" style="font-size:22px">필수 · 약 5분</span></h3></div>
      <ol>
        <li>크롬에서 <span class="url">claude.com/download</span></li>
        <li><b>Windows용 다운로드</b> → 받은 파일 더블클릭</li>
        <li>앱이 열리면 <b>로그인</b> (유료 Pro 이상 계정)</li>
        <li>왼쪽(또는 위쪽) <b>Code</b> 탭 클릭</li>
        <li>폴더 열기는 3장 뒤에서 함께</li>
      </ol>
    </div>
    <div class="card p23-inst top-green">
      <div class="hd"><span class="no" style="background:var(--green)">2</span><h3>Node.js<br><span class="muted" style="font-size:22px">업로드용 · 약 5분</span></h3></div>
      <ol>
        <li>크롬에서 <span class="url">nodejs.org</span></li>
        <li><b>LTS</b> 버전 받기 (Windows Installer)</li>
        <li>설치 창에서 <b>Next(다음)</b> 기본값으로 계속 → Install → Finish</li>
        <li>열려 있던 <b>Claude 앱·검은 창을 껐다 켜기</b></li>
        <li>확인: cmd에서 <code>node -v</code> → 숫자</li>
      </ol>
    </div>
    <div class="card p23-inst top-orange">
      <div class="hd"><span class="no" style="background:var(--orange)">3</span><h3>Git <span class="muted" style="font-size:22px">필요할 때만</span><br><span class="muted" style="font-size:22px">“Git이 필요하다”고 나오면</span></h3></div>
      <ol>
        <li>크롬에서 <span class="url">git-scm.com</span></li>
        <li><b>Download for Windows</b> → 받은 파일 실행</li>
        <li>질문이 많아도 <b>바꾸지 말고 Next</b> → Install</li>
        <li>설치가 끝나면 <b>Claude 앱 껐다 켜기</b></li>
      </ol>
    </div>
  </div>
  <div class="callout" style="padding:18px 28px"><span class="ci">🙋</span><div style="font-size:26px"><b>관리자 암호</b>를 묻거나 설치가 막히면 손 들기 · 설치하는 동안 다음 설명은 <b>귀로 들으며</b> 계속 진행 · Node.js는 <b>지금 시작</b>해 늦어도 PART 06 전까지</div></div>`,
  notes:`사전 설치를 못 하신 분을 위한 설치 3단계입니다. 다 해 오신 분은 이 시간에 옆 선생님을 도와주세요.<br>
  ① <b>Claude 데스크톱 앱</b>: 크롬에서 claude.com/download에 들어가 Windows용을 받아 설치하고, 유료 계정으로 로그인한 뒤 <b>Code</b> 탭이 보이는지 확인합니다. 폴더 여는 것은 잠시 뒤에 다 같이 합니다.<br>
  ② <b>Node.js</b>: nodejs.org에서 <b>LTS</b>라고 적힌 버전을 받아, 설치 창에서 '다음'만 계속 누르시면 됩니다. 설치가 끝나면 열려 있던 Claude 앱이나 검은 창을 <b>한 번 껐다 켜야</b> 인식됩니다.<br>
  ③ <b>Git</b>은 필요한 분만입니다. 앱이 "Git이 필요하다"고 하면 git-scm.com에서 받아 기본값 그대로 설치하고 앱을 다시 켭니다.<br>
  설치에 시간이 걸리는 분은 설치를 계속하시면서 다음 설명은 귀로 들어 주세요. 자세한 클릭 순서는 오른쪽 위 <b>📖 자세히 보기</b>에 있습니다.<br>
  [진행 팁] 이 장에서 오래 머물지 말고, 설치 중인 분은 조교에게 맡기고 진행하세요. 학교 PC에서 관리자 암호가 필요하면 정보 담당 선생님 또는 개인 노트북으로. Node.js는 원래 전날까지 설치하는 것이므로, 안 된 분은 이 시간에 바로 시작해 늦어도 PART 06 전에 끝내게 하세요(학교 PC는 PART 06에서 처음 설치하면 시간이 모자랍니다).`,
  detail:`
  <h3>① Claude 데스크톱 앱은 어떻게 설치해요?</h3>
  <ol><li>크롬 주소창에 <code>claude.com/download</code> 입력 → Enter</li>
  <li><b>Download for Windows</b>(Windows용 다운로드) 버튼 클릭 <span class="muted">(맥은 macOS용)</span></li>
  <li>화면 아래 또는 오른쪽 위 다운로드 목록에서 받은 파일(이름에 <code>Claude</code>가 들어감)을 클릭 → 설치가 자동으로 진행됩니다.</li>
  <li>"이 앱이 디바이스를 변경할 수 있도록 허용하시겠어요?"가 나오면 <b>예</b> <span class="muted">(파란 창 "Windows의 PC 보호"가 뜨면 개인 노트북일 때만 '추가 정보 → 실행'. 학교 PC에서 "관리자가 차단"이면 손 들기)</span></li>
  <li>앱이 열리면 <b>Log in / Sign in</b>(로그인) → 이메일 또는 <b>Continue with Google</b>(구글로 계속) → 브라우저 창에서 계정 선택 → 앱으로 돌아옵니다.</li>
  <li>앱 왼쪽(또는 위쪽)에 <b>Chat</b>, <b>Code</b> 같은 메뉴가 보입니다. <b>Code</b>를 누르면 끝!</li></ol>
  <div class="tip">💡 버튼 이름은 앱 버전마다 조금 다를 수 있습니다. "Code", "코드", 또는 &lt;/&gt; 모양 아이콘처럼 <b>비슷한 이름</b>을 찾으세요.</div>
  <h3>Code 탭이 안 보여요.</h3>
  <ul><li><b>무료 계정</b>이면 Code 탭을 쓸 수 없습니다 → 요금제 확인(유료 Pro 이상). 금액·조건은 claude.com 요금 안내에서 확인하세요.</li>
  <li>앱이 오래된 버전일 수 있습니다 → 앱을 <b>완전히 종료</b>(화면 오른쪽 아래 작업 표시줄의 Claude 아이콘 우클릭 → 종료 <span class="muted">(Quit)</span>) 후 다시 열기. 업데이트 안내가 뜨면 업데이트.</li>
  <li>학교·기관 단체 계정(Team 등)은 <b>관리자가 Code를 꺼 둔</b> 경우가 있습니다 → 손 들기(개인 Pro 계정으로)</li></ul>
  <h3>② Node.js는 어떻게 설치해요?</h3>
  <ol><li>크롬에서 <code>nodejs.org</code> → <b>LTS</b>(Long Term Support, 오래 지원하는 안정 버전)라고 적힌 버전의 <b>Windows Installer (.msi)</b> 받기 <span class="muted">(사이트 모양이 바뀌어도 'LTS'·'Windows Installer'가 들어간 버튼)</span></li>
  <li>받은 파일 더블클릭 → 설치 창이 뜹니다. 아래 표대로 누르세요.</li></ol>
  <table><tr><th>설치 창에 뜨는 영어</th><th>뜻</th><th>누를 것</th></tr>
  <tr><td>Welcome to the Node.js Setup Wizard</td><td>설치를 시작합니다</td><td><b>Next</b></td></tr>
  <tr><td>I accept the terms in the License Agreement</td><td>사용 약관에 동의합니다</td><td>네모 칸 <b>체크</b> → Next</td></tr>
  <tr><td>Destination Folder</td><td>설치할 위치</td><td>그대로 <b>Next</b></td></tr>
  <tr><td>Custom Setup</td><td>설치할 구성 고르기</td><td>그대로 <b>Next</b></td></tr>
  <tr><td>Tools for Native Modules … Automatically install the necessary tools</td><td>추가 도구 자동 설치 여부</td><td><b>체크하지 말고</b> Next (오늘은 필요 없음)</td></tr>
  <tr><td>Ready to install Node.js</td><td>설치 준비 완료</td><td><b>Install</b> → "예"(허용)</td></tr>
  <tr><td>Completed the Node.js Setup Wizard</td><td>설치 완료</td><td><b>Finish</b></td></tr></table>
  <ol start="3"><li><b>열려 있던 Claude 앱과 검은 창(cmd)을 모두 껐다가 다시 켭니다.</b> 켜 둔 프로그램은 새로 설치한 Node.js를 모릅니다.</li>
  <li>확인: 키보드 <b>Windows 키</b> → <code>cmd</code> 입력 → <b>명령 프롬프트</b> 클릭 → 검은 창에 <code>node -v</code> 입력 → Enter → <b>v로 시작하는 숫자</b>(예: v22…)가 나오면 성공. 뒤에 숫자가 나오기만 하면 되고, 숫자는 사람마다 달라도 됩니다.</li></ol>
  <div class="warn">⚠️ <code>'node'은(는) 내부 또는 외부 명령 … 이 아닙니다</code>가 나오면: 검은 창을 닫고 새로 열어 다시 쳐 보세요. 그래도 안 되면 설치가 덜 된 것이니 손을 들어 주세요.</div>
  <h3>③ Git은 언제 필요해요?</h3>
  <p>Windows에서 클로드 코드는 <b>Git for Windows</b>가 필요할 수 있습니다. 앱에서 "Git이 필요합니다"<span class="muted">(Git is required / Git not found 같은 문구)</span>라고 나올 때만 설치하세요.</p>
  <ol><li>크롬에서 <code>git-scm.com</code> → <b>Download for Windows</b> → 받은 파일(Git-…-64-bit.exe) 실행</li>
  <li>설치 질문이 10개쯤 나오지만 <b>아무것도 바꾸지 말고 Next</b>만 계속 → <b>Install</b> → <b>Finish</b></li>
  <li>Claude 앱을 완전히 껐다가 다시 엽니다.</li></ol>
  <h3>용어 풀이</h3>
  <ul><li><b>Node.js</b>: 컴퓨터에서 자바스크립트 프로그램을 돌려 주는 도구. 파이어베이스 업로드 도구가 이걸 필요로 합니다.</li>
  <li><b>LTS</b>: 오래 지원하는 안정 버전. 항상 이걸 받으세요.</li>
  <li><b>Git</b>: 파일의 변경 기록을 관리하는 도구. 클로드 코드가 내부에서 사용합니다.</li>
  <li><b>cmd(명령 프롬프트)</b>: 글자로 명령을 입력하는 Windows의 검은 창</li></ul>`
});

DECK.add({
  id:'p3-check', part:3, minutes:1.5,
  kicker:'PART 03 · 설치 점검', title:'설치 점검 <em>체크리스트</em>',
  subtitle:'하나씩 눌러 확인하세요. 막히면 💡 버튼에 해결법이 있습니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:1.35;gap:12px" id="p23-cklist"></div>
    <div class="col" style="flex:1;gap:16px">
      <div class="card" style="flex:1;position:relative;display:flex;flex-direction:column;gap:10px;padding:28px 30px" id="p23-tip"></div>
      <div class="row" style="gap:16px;align-items:stretch">
        <button class="card" id="p23-hands" style="flex:1;cursor:pointer;font:inherit;text-align:center;padding:16px"><div style="font-size:22px;font-weight:800;color:var(--muted)">🙋 다 끝난 선생님</div><div class="huge c-green" style="font-size:64px" data-c>0</div><div class="muted" style="font-size:18px">누르면 +1 · 길게 누르면 0</div></button>
        <button class="btn ghost sm" id="p23-ckreset" style="align-self:center">↺ 체크 초기화</button>
      </div>
    </div>
  </div>`,
  mount(el, api){
    const ITEMS=[
      ['🔑','Claude 앱에 유료 계정으로 로그인','Pro 이상 요금제 · 본인 명의',
        '· <b>무료 요금제</b>는 클로드 코드를 쓸 수 없습니다<br>· 앱 설정의 요금제(비슷한 이름: Plan·Billing)에서 확인<br>· 금액·조건은 <b>claude.com 요금 안내</b> 확인<br>· 결제를 못 했으면 오늘은 <b>짝 화면 + 강사 시연 결과물</b>로 참여, 집에서 결제 후 guide.html로 이어 하기'],
      ['💻','Code 탭이 열린다','앱 왼쪽/위쪽의 Code · 터미널은 대안',
        '· Code 탭이 안 보임 → 앱 <b>완전 종료</b> 후 다시 열기, 업데이트<br>· <b>“Git이 필요”</b>하다고 나옴 → git-scm.com에서 기본값으로 설치 → 앱 재시작<br>· 터미널 <code>claude</code>는 따로 설치하는 대안 — <b>데스크톱 앱만 쓰면 설치 필요 없음</b>'],
      ['🟩','node -v 에 숫자가 뜬다','cmd(명령 프롬프트)에서 · v로 시작하는 숫자',
        '· Windows 키 → <code>cmd</code> → 명령 프롬프트 → <code>node -v</code><br>· <b>v로 시작하는 숫자</b>(예: v22…)가 나오면 성공<br>· 없으면 nodejs.org에서 <b>LTS</b> 설치 → <b>열려 있던 창·앱을 껐다 켜기</b><br>· 아직이면 <b>지금 바로</b> 설치 시작(늦어도 PART 06 전)'],
      ['🌐','개인 구글 계정으로 콘솔이 열린다','크롬에서 console.firebase.google.com',
        '· <b>학교(교육청) 계정</b>은 파이어베이스가 막혀 있을 수 있음 → <b>개인 Gmail</b> 권장<br>· 처음 들어가면 약관 동의 화면이 나옵니다<br>· 본인 확인을 위해 <b>휴대폰</b>을 곁에 두세요<br>· 개인 Gmail이 없으면 오늘은 <b>강사 시연 주소</b>로 결과 보기 → 집에서 Gmail 만들고 이어 하기'],
      ['📚','내 단원 자료 1개 이상','교과서 PDF · 사진 · 수업 메모',
        '· <b>한글(.hwp) 파일</b>은 AI가 못 읽는 경우가 많음 → 한글에서 <b>PDF로 저장</b><br>· 자료가 없으면 <code>practice-kit/samples</code> 폴더의 <b>내 교과 이름 파일</b>(예: 국어.md) 사용<br>· 학생 이름 등 <b>개인정보가 담긴 자료는 제외</b>']
    ];
    const list=el.querySelector('#p23-cklist'), tip=el.querySelector('#p23-tip');
    let st=api.store.get('p23-check',[false,false,false,false,false]);
    const cele=`<div class="p23-cele" id="p23-cele"><div class="bigem">🎉</div><div style="font-size:48px;font-weight:900">모두 완료! 출발 준비 끝</div><div style="font-size:26px">다음 장에서 작업 폴더를 만듭니다 (눌러서 닫기)</div></div>`;
    const tipIdle=()=>{ tip.innerHTML=`<h3>💡 막히면 여기</h3><p style="font-size:27px;color:var(--ink-2)">항목 오른쪽의 <b>막히면?</b> 버튼을 누르면 해결법이 이곳에 나옵니다.</p><p style="font-size:25px;color:var(--muted);margin-top:auto">해결이 오래 걸리면 손을 들어 주세요. 더 자세한 클릭 순서는 오른쪽 위 📖 자세히 보기.</p>`+cele; };
    const render=()=>{
      list.innerHTML='';
      ITEMS.forEach((it,i)=>{
        const r=document.createElement('div'); r.className='p23-ck'+(st[i]?' done':'');
        r.innerHTML=`<div class="box">${st[i]?'✓':''}</div><div style="font-size:42px;flex:none">${it[0]}</div><div class="tx"><b>${it[1]}</b><span>${it[2]}</span></div><button class="tipb">막히면?</button>`;
        const tog=()=>{
          st[i]=!st[i]; api.store.set('p23-check',st); render();
          if(st.every(Boolean)){ tipIdle(); const c=tip.querySelector('#p23-cele'); c.classList.add('show'); c.onclick=()=>c.classList.remove('show'); api.beep(); }
        };
        r.querySelector('.box').onclick=tog; r.querySelector('.tx').onclick=tog;
        r.querySelector('.tipb').onclick=()=>{
          list.querySelectorAll('.tipb').forEach(x=>x.classList.remove('on')); r.querySelector('.tipb').classList.add('on');
          tip.innerHTML=`<h3>${it[0]} ${it[1]}</h3><div style="font-size:25px;line-height:1.55;color:var(--ink-2)">${it[3]}</div>`+cele;
        };
        list.appendChild(r);
      });
      const n=st.filter(Boolean).length;
      const p=document.createElement('div'); p.style.cssText='font-size:26px;font-weight:900;display:flex;align-items:center;gap:16px;margin-top:4px';
      p.innerHTML=`<span>${n} / ${ITEMS.length} 완료</span><div style="flex:1;height:18px;border-radius:10px;background:#e4e8f1;overflow:hidden"><div style="height:100%;width:${n/ITEMS.length*100}%;background:var(--green);transition:width .3s"></div></div>`;
      list.appendChild(p);
    };
    tipIdle(); render();
    el.querySelector('#p23-ckreset').onclick=()=>{ st=[false,false,false,false,false]; api.store.set('p23-check',st); tipIdle(); render(); };
    // 다 끝난 선생님 카운터
    const hb=el.querySelector('#p23-hands'); let cnt=api.store.get('p23-hands',0);
    const setC=v=>{ cnt=v; hb.querySelector('[data-c]').textContent=v; api.store.set('p23-hands',v); };
    setC(cnt); let h;
    hb.onpointerdown=()=>{ h=setTimeout(()=>{ setC(0); h=null; },700); };
    hb.onpointerup=()=>{ if(h){ clearTimeout(h); h=null; setC(cnt+1); } };
  },
  notes:`함께 하나씩 확인하겠습니다. 제가 화면에서 체크할 때마다 선생님도 자리에서 확인해 주세요.<br>
  ① Claude 앱에 유료 계정으로 로그인되어 있나요? ② 앱의 <b>Code 탭</b>이 열리나요? ③ <b>명령 프롬프트(cmd)</b>를 열어 <code>node -v</code>를 쳐서 숫자가 뜨나요? ④ 크롬에서 개인 구글 계정으로 파이어베이스 콘솔이 열리나요? ⑤ 내 단원 자료가 한 개 이상 있나요?<br>
  막히는 항목은 오른쪽 <b>막히면?</b> 버튼을 누르면 해결법이 나옵니다. 다섯 개를 다 체크하면 축하 화면이 뜹니다.<br>
  [진행 팁] 강사 화면 체크는 시연용. 실제 인원은 오른쪽 <b>🙋 카운터</b>로 셉니다(손 든 만큼 누르기, 길게 누르면 0). 가장 흔한 문제는 ② Code 탭이 안 보임(무료 계정·구버전) → 요금제 확인·앱 재시작. Node.js가 안 된 분은 이 자리에서 바로 설치를 시작시키고(늦어도 PART 06 전), 설치 대기는 조교에게 맡겨 진행을 멈추지 마세요. 학교 계정은 파이어베이스가 막혀 있을 수 있어 개인 Gmail을 권합니다.`,
  detail:`
  <h3>cmd(명령 프롬프트)는 어떻게 열어요?</h3>
  <ol><li>키보드 왼쪽 아래 <b>Windows 키</b>(창문 모양)를 누릅니다.</li>
  <li><code>cmd</code>라고 입력합니다.</li>
  <li><b>명령 프롬프트</b>(Command Prompt)를 클릭 → 검은 창이 열리고 <code>C:\\Users\\이름&gt;</code> 뒤에서 커서가 깜빡입니다.</li>
  <li><code>node -v</code> 입력 → Enter. <b>v로 시작하는 숫자</b>(예: v22…)가 나오면 성공입니다 (숫자는 달라도 됨).</li></ol>
  <div class="tip">💡 오늘은 파란 창(PowerShell)보다 <b>검은 창(명령 프롬프트, cmd)</b>을 쓰세요. PowerShell에서는 "스크립트를 실행할 수 없으므로…"라는 빨간 오류가 날 수 있습니다. 색으로 구분이 어려우면 줄 맨 앞을 보세요: <code>C:\\Users\\이름&gt;</code> = cmd, <code>PS C:\\Users\\이름&gt;</code> = PowerShell.</div>
  <h3>요금제는 어디서 확인해요?</h3>
  <ol><li>Claude 앱 왼쪽 아래 <b>내 이름(또는 프로필 동그라미)</b> 클릭</li>
  <li><b>설정</b>(Settings) → 요금제(비슷한 이름: Plan, Billing, 구독) 확인</li>
  <li><b>Pro</b> 또는 그 이상(Max, Team 등)이면 OK. <b>Free</b>(무료)면 클로드 코드를 쓸 수 없습니다.</li></ol>
  <h3>파이어베이스 콘솔은 어떻게 확인해요?</h3>
  <ol><li>크롬 오른쪽 위 프로필에서 <b>개인 Gmail 계정</b>으로 로그인되어 있는지 확인</li>
  <li>주소창에 <code>console.firebase.google.com</code> → Enter</li>
  <li>"Firebase에 오신 것을 환영합니다" 또는 프로젝트 목록 화면이 나오면 OK. 약관 동의 화면이 나오면 읽고 동의합니다.</li></ol>
  <div class="warn">⚠️ 학교(교육청) 구글 계정은 관리자가 파이어베이스를 막아 둔 경우가 많습니다. "액세스 권한이 없습니다" 같은 화면이 나오면 개인 Gmail로 바꾸세요.</div>
  <h3>한글(.hwp) 자료밖에 없어요.</h3>
  <p>AI가 한글 파일을 직접 못 읽는 경우가 많습니다. 한글에서 파일을 열고 <b>파일 → PDF로 저장하기</b>(또는 인쇄 → 프린터를 'Microsoft Print to PDF'로)로 PDF를 만들어 쓰세요.</p>`
});

DECK.add({
  id:'p3-plan', part:3, minutes:1,
  kicker:'PART 03 · 요금과 사용량', title:'요금·사용량 한도, <em>미리 알고</em> 시작해요',
  subtitle:'중간에 멈춰도 고장이 아닙니다 — 이유와 대처를 먼저 알아 둡니다',
  html:`
  <div class="grid-3 fill">
    <div class="card top-blue" style="display:flex;flex-direction:column;gap:10px;padding:28px 32px"><div style="font-size:60px;line-height:1">💳</div><h3>요금제</h3>
      <ul class="list" style="gap:12px"><li style="font-size:26px">클로드 코드는 <b>유료(Pro 이상)</b></li><li style="font-size:26px">금액·조건은 <b>claude.com 요금 안내</b>에서 확인</li><li style="font-size:26px">파이어베이스 무료(Spark)는 현재 <b>카드 없이 시작</b> 가능 · 정책은 바뀔 수 있으니 화면 안내 따르기</li></ul></div>
    <div class="card top-orange" style="display:flex;flex-direction:column;gap:10px;padding:28px 32px"><div style="font-size:60px;line-height:1">⏳</div><h3>사용량 한도</h3>
      <ul class="list" style="gap:12px"><li style="font-size:26px">짧은 시간에 많이 쓰면 <b>잠시 멈출 수 있음</b></li><li style="font-size:26px">화면에 <b>다시 쓸 수 있는 시각</b>이 안내됨</li><li style="font-size:26px">기다리거나 짝과 함께 → 풀리면 <b>“이어서 해줘”</b></li></ul></div>
    <div class="card top-green" style="display:flex;flex-direction:column;gap:10px;padding:28px 32px"><div style="font-size:60px;line-height:1">🤝</div><h3>결제를 못 했다면</h3>
      <ul class="list" style="gap:12px"><li style="font-size:26px"><b>짝 선생님 화면을 함께 보며</b> 참여</li><li style="font-size:26px">강사 시연 결과물로 <b>프롬프트 따라 읽기</b></li><li style="font-size:26px">집에서 결제 후 <b>guide.html</b>로 이어 하기</li><li style="font-size:26px">다른 사람 계정으로 로그인하지 않기</li></ul></div>
  </div>
  <div class="callout blue" style="padding:18px 28px"><span class="ci">🪫</span><div style="font-size:26px"><b>사용량 아끼기</b>: 한 번에 하나씩 짧게 · 같은 요청 반복 X · 추가 기능은 1개만 · 간단한 자료는 조립기 <b>‘혼자서’</b> · AI 작업은 <b>보통 3~10분</b></div></div>`,
  notes:`시작하기 전에 돈과 사용량 이야기를 정직하게 해 두겠습니다.<br>
  클로드 코드는 <b>유료 요금제(Pro 이상)</b>가 필요합니다. 금액과 조건은 바뀔 수 있어 오늘 화면에 적지 않았고, claude.com 요금 안내에서 확인하시면 됩니다. 파이어베이스는 현재(연수 준비 시점) 기준 무료 Spark 요금제를 카드 등록 없이 시작할 수 있고, 오늘 실습은 그걸로 충분합니다. 다만 정책은 바뀔 수 있으니 화면 안내를 따르시고, 결제·업그레이드 버튼은 누르지 마세요.<br>
  그리고 유료 요금제에도 <b>사용량 한도</b>가 있습니다. 짧은 시간에 많이 쓰면 "한도에 도달했다"는 안내와 함께 잠시 멈출 수 있는데, 고장이 아닙니다. 화면에 다시 쓸 수 있는 시각이 나오니, 그때까지 짝과 함께 보다가 풀리면 "이어서 해줘"라고 하시면 됩니다.<br>
  결제를 못 하신 분은 짝 선생님 화면을 함께 보며 참여하시고, 제가 미리 만든 결과물(시연 주소)로 기능 추가 프롬프트를 따라 읽어 보세요. 집에서 결제하신 뒤 guide.html을 보며 이어 하시면 됩니다. 다른 분 계정으로 로그인하는 것은 약관 문제가 있어 하지 않습니다.<br>
  [진행 팁] 1분 안에. 금액 질문이 나오면 "요금은 바뀔 수 있어 공식 안내를 보시라"로 답하세요. 연수 직전에 강사 계정 사용량을 많이 쓰지 않도록 주의(시연 중 한도 방지).`,
  detail:`
  <h3>얼마예요?</h3>
  <p>요금은 바뀔 수 있어 화면에 적지 않았습니다. <b>claude.com의 요금 안내(Pricing)</b>에서 Pro 이상 요금제를 확인하세요. 학교 예산이나 단체 요금제가 있는지는 학교에 문의해 보세요.</p>
  <h3>한도에 걸리면 어떤 화면이 나와요?</h3>
  <table><tr><th>화면에 뜰 수 있는 영어 (비슷한 문구)</th><th>뜻</th><th>할 일</th></tr>
  <tr><td><code>usage limit</code> / <code>limit reached</code> / <code>resets at …</code></td><td>사용량 한도에 닿았습니다 / … 시각에 다시 쓸 수 있습니다</td><td>그 시각까지 기다리거나 짝 화면 보기 → 풀리면 “이어서 해줘”</td></tr>
  <tr><td><code>Overloaded</code></td><td>서버가 붐빕니다 (내 한도와 무관)</td><td>1~2분 뒤 “이어서 해줘”</td></tr></table>
  <h3>돈이 자동으로 더 나가나요?</h3>
  <p>오늘 연수에서는 구독 요금 외에 <b>추가 결제 설정을 켤 필요가 없습니다</b>. 추가 사용 관련 설정이 보이더라도 켜지 마세요. 정확한 조건은 claude.com 요금 안내와 내 계정 설정에서 확인하세요.</p>
  <h3>왜 옆 선생님 계정을 빌려 쓰면 안 돼요?</h3>
  <p>계정은 본인만 쓰도록 약관에 정해져 있고, 한 계정을 여럿이 쓰면 그 계정의 한도도 금방 찹니다. 결제를 못 했다면 <b>짝 선생님 화면을 함께 보며</b> 참여하세요.</p>
  <h3>사용량을 아끼는 요령</h3>
  <ul><li>한 번에 하나씩 짧게 요청하기 (“글씨 키워줘” → 확인 → 다음 요청)</li>
  <li>기다리는 동안 같은 요청을 또 보내지 않기 — 작업은 <b>보통 3~10분</b> 걸립니다</li>
  <li>추가 기능은 1개만, 검증팀(추가 과제)은 연수 후 여유 있을 때</li>
  <li>서브에이전트는 각자 자료를 읽어 <b>혼자 할 때보다 사용량이 더 듭니다</b>. 타이머·퀴즈 한 장처럼 간단한 자료는 조립기의 <b>‘👤 혼자서’</b>로</li></ul>
  <h3>파이어베이스는 정말 무료예요?</h3>
  <p>현재(연수 준비 시점) 기준 무료 <b>Spark</b> 요금제는 카드 등록 없이 시작할 수 있고, 오늘 실습은 이것으로 충분합니다. 정책은 바뀔 수 있으니 화면 안내를 따르시고, 결제·업그레이드(Blaze 등) 버튼은 누르지 마세요.</p>`
});

DECK.add({
  id:'p3-folder', part:3, minutes:2.5,
  kicker:'PART 03 · 따라하기 0', title:'작업 폴더 만들고 <em>실습 자료</em> 넣기',
  subtitle:'이 폴더 하나가 오늘 우리 에듀테크 기업의 작업실입니다',
  html:`
  <div class="row fill" style="gap:34px">
    <div class="col" style="flex:1.2;gap:14px">
      <div class="p23-mini frag"><div class="num">1</div><div><h3>바탕화면 빈 곳 <b>우클릭</b> → 새로 만들기 → 폴더</h3><p>이름 <code>my-class-app</code> 입력 → Enter <span class="muted">(영문 권장)</span></p></div></div>
      <div class="p23-mini frag"><div class="num">2</div><div><h3>my-class-app <b>더블클릭</b>해 들어가서 같은 방법으로</h3><p><code>textbook</code> 폴더 만들기 → 교과서 자료를 넣을 곳</p></div></div>
      <div class="p23-mini frag"><div class="num">3</div><div><h3><code>practice-kit.zip</code> 받기 <span class="muted" style="font-size:22px">(오른쪽 QR)</span></h3><p><code style="font-size:21px">penedu.web.app/edutech/practice-kit.zip</code> → <b>우클릭 → 모두 압축 풀기</b> → 나온 practice-kit 폴더를 <b>my-class-app 안으로</b> 끌어다 놓기</p></div></div>
      <div class="p23-mini frag"><div class="num">4</div><div><h3><code>상태변화.md</code>를 textbook에 복사</h3><p>practice-kit → demo-science → textbook → 파일 클릭 → <b>Ctrl+C</b> → my-class-app → textbook 열기 → <b>Ctrl+V</b></p></div></div>
    </div>
    <div class="col" style="flex:0 0 560px;gap:16px">
      <div class="card soft" style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding:20px 30px">
        <h4 style="margin-bottom:10px">완성된 모습</h4>
        <div class="p23-tree" style="gap:6px">
          <div class="nd">🖥️ 바탕화면</div>
          <div class="nd key" style="margin-left:40px">📁 my-class-app</div>
          <div class="nd key2" style="margin-left:80px">📁 textbook</div>
          <div class="nd" style="margin-left:120px;font-size:26px">📄 상태변화.md</div>
          <div class="nd" style="margin-left:80px;font-size:24px">📦 practice-kit <span class="muted" style="font-size:20px">(받은 실습 키트)</span></div>
          <div class="nd" style="margin-left:80px;font-size:24px;color:var(--muted);border-style:dashed">📁 public ← 나중에 AI가 만듦</div>
        </div>
      </div>
      <div class="callout" style="padding:14px 22px;font-size:24px"><span class="ci" style="font-size:36px">📂</span><div>내 교과 자료는 <b>PART 05</b>에서 넣어요 — 지금은 바탕화면에 따로 두기</div></div>
      <div class="row" style="gap:12px">
        <button class="btn orange sm" id="p23-qrkit">📦 practice-kit 받기 QR</button>
        <button class="btn ghost sm" id="p23-qr">📱 연수 자료 QR</button>
      </div>
    </div>
  </div>`,
  mount(el, api){
    el.querySelector('#p23-qrkit').onclick=()=>api.qr('https://penedu.web.app/edutech/practice-kit.zip');
    el.querySelector('#p23-qr').onclick=()=>api.qr('https://penedu.web.app/edutech/');
  },
  notes:`다 같이 작업 폴더를 만들겠습니다. → 바탕화면 빈 곳을 오른쪽 클릭 → 새로 만들기 → 폴더. 이름은 <b>my-class-app</b>. 영문으로 쓰시길 권합니다.<br>
  (→) 그 폴더를 더블클릭해 들어가서, 같은 방법으로 <b>textbook</b> 폴더를 만듭니다. 교과서 자료를 넣는 곳입니다.<br>
  (→) <b>practice-kit.zip</b>을 받습니다. 주소는 penedu.web.app/edutech/practice-kit.zip, 오른쪽 주황 버튼을 누르면 QR이 뜹니다. 받은 zip을 오른쪽 클릭 → 모두 압축 풀기 → 나온 practice-kit 폴더를 my-class-app 안으로 끌어다 놓습니다.<br>
  (→) practice-kit → demo-science → textbook 안의 <b>상태변화.md</b>를 복사해서 my-class-app → textbook에 붙여넣습니다. PART 04에서 다 같이 이 과학 단원으로 먼저 따라 해 보고, 선생님 교과 자료는 PART 05에서 바꿔 넣습니다.<br>
  [진행 팁] → 키로 1~4단계를 하나씩 보여 주며 같이 진행. 주소로 못 받는 분(학교망 차단 등)은 메신저·USB로 보조 전달. 바탕화면이 OneDrive 안에 있어도 대부분 괜찮습니다. 파일 확장자(.md)가 안 보여도 정상입니다. '연수 자료 QR'을 띄우면 선생님 PC에서 이 덱을 열어 프롬프트를 직접 복사할 수 있습니다.`,
  detail:`
  <h3>폴더는 어떻게 만들어요? (클릭 순서)</h3>
  <ol><li>바탕화면의 <b>빈 곳</b>(아이콘이 없는 곳)에 마우스를 두고 <b>오른쪽 버튼</b> 클릭</li>
  <li><b>새로 만들기</b> → <b>폴더</b> 클릭 <span class="muted">(Windows 11은 맨 위 '새로 만들기' 안에 있음)</span></li>
  <li>'새 폴더' 글자가 파랗게 선택된 상태에서 바로 <code>my-class-app</code> 입력 → <b>Enter</b></li>
  <li>만든 폴더를 <b>더블클릭</b>해 들어간 뒤, 같은 방법(빈 곳 우클릭 → 새로 만들기 → 폴더)으로 <code>textbook</code> 폴더를 만듭니다.</li></ol>
  <div class="tip">💡 이름을 잘못 쓰면: 폴더 클릭 → <b>F2</b> 키 → 다시 입력 → Enter</div>
  <h3>꼭 영어로 써야 해요? 바탕화면이 OneDrive 안에 있대요.</h3>
  <p>영어 소문자·하이픈(-) 이름을 <b>권장</b>합니다(배포 도구가 경로를 다룰 때 탈이 적음). 바탕화면이 OneDrive(마이크로소프트의 파일 자동 동기화 저장소) 안에 있어도 대부분 괜찮습니다. 동기화 때문에 파일이 잠기는 등 문제가 생기면 <code>C:\\my-class-app</code>(C 드라이브 바로 아래)에 만들어도 됩니다.</p>
  <div class="tip">💡 C 드라이브에 만들었다면, 이후 안내의 '바탕 화면 → my-class-app'은 모두 <b>'내 PC → 로컬 디스크(C:) → my-class-app'</b>으로 바꿔 읽으세요.</div>
  <h3>practice-kit은 어디서 받아요?</h3>
  <ol><li>크롬 주소창에 <code>penedu.web.app/edutech/practice-kit.zip</code> 입력 → Enter → <b>practice-kit.zip</b>이 다운로드됩니다. <span class="muted">(슬라이드의 📦 QR에도 같은 주소가 들어 있습니다. 파일은 실습할 PC에서 받으세요)</span></li>
  <li>다운로드 폴더에서 zip 파일(지퍼 모양 아이콘)을 <b>우클릭 → 모두 압축 풀기</b> → <b>압축 풀기</b> 클릭</li>
  <li>나온 <b>practice-kit</b> 폴더를 <b>my-class-app 폴더 안으로</b> 끌어다 놓습니다.</li>
  <li>my-class-app → practice-kit → <b>demo-science</b> → <b>textbook</b> 순서로 더블클릭 → <code>상태변화.md</code> 파일을 한 번 클릭 → <b>Ctrl+C</b>(복사)</li>
  <li>my-class-app → textbook 폴더를 열고 빈 곳 클릭 → <b>Ctrl+V</b>(붙여넣기)</li></ol>
  <div class="warn">⚠️ 주소로 받기가 안 되면(학교망 차단 등) 손을 드세요. 강사·조교가 메신저나 USB로 보조 전달해 드립니다.</div>
  <h3>.md 파일이 뭐예요? 열어 봐야 해요?</h3>
  <p>메모장으로도 열리는 <b>글 파일</b>입니다(마크다운). 열어 보지 않아도 됩니다. 확장자(.md)가 안 보이고 '상태변화'로만 보여도 정상입니다. 보고 싶으면 탐색기 위쪽 <b>보기 → 표시 → 파일 확장명</b> 체크.</p>
  <h3>내 교과 자료는 어떻게 준비해요? (PART 05에서 사용)</h3>
  <ul><li><b>교과서 PDF</b>: 가르칠 <b>한 차시 2~4쪽만</b> 따로 저장하면 좋습니다. PDF를 열고 인쇄(Ctrl+P) → 프린터를 <b>Microsoft Print to PDF</b> → 페이지에 <code>84-87</code>처럼 범위 입력 → 인쇄 → 파일 이름 저장</li>
  <li><b>한글(.hwp) 파일</b>: AI가 직접 못 읽는 경우가 많음 → 한글에서 <b>파일 → PDF로 저장하기</b></li>
  <li><b>교과서 사진</b>: 스마트폰으로 2~3장 촬영 → 카카오톡 '나와의 채팅'으로 보내 PC에서 저장. 아이폰 사진(HEIC)이 안 열리면 JPG로 보내기</li>
  <li><b>수업 메모</b>: 메모장에 핵심 개념·예제를 적어 <code>.txt</code>로 저장해도 충분합니다</li>
  <li><b>자료가 없으면</b>: practice-kit/samples 폴더에서 <b>내 교과 이름의 파일</b>(예: 국어.md)을 textbook 폴더로 복사 <span class="muted">(국어·영어·수학·과학·사회·역사·도덕·기술가정·기술·정보·음악·미술·체육·기타창체 14개)</span></li></ul>
  <div class="warn">⚠️ 학생 이름·성적 같은 <b>개인정보</b>가 담긴 자료는 넣지 마세요. 나중에 웹으로 공개되므로 교과서 그림·지문을 통째로 넣는 것도 피하세요(저작권).</div>
  <h3>맥(Mac)은요?</h3>
  <p>Finder에서 원하는 위치(예: 데스크탑)를 연 뒤 빈 곳을 두 손가락 클릭 → <b>새로운 폴더</b>. 이름 바꾸기는 폴더 선택 후 Return 키.</p>`
});

DECK.add({
  id:'p3-open', part:3, minutes:2.5,
  kicker:'PART 03 · 따라하기 0 · 체크포인트', title:'Code 탭에서 <em>my-class-app 폴더</em> 열기 ✋',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:1.05;gap:14px">
      <div class="p23-mini"><div class="num">1</div><div><h3>Claude 앱 → <b>Code</b> 탭 클릭</h3><p>왼쪽 또는 위쪽 메뉴 <span class="muted">(Code · 코드 · &lt;/&gt; 비슷한 이름)</span></p></div></div>
      <div class="p23-mini"><div class="num">2</div><div><h3>실행 위치는 <b>Local(내 컴퓨터)</b> 확인</h3><p>Remote·Cloud(원격)를 고르면 내 폴더가 안 보여요</p></div></div>
      <div class="p23-mini"><div class="num">3</div><div><h3>폴더 고르기 → <b>my-class-app</b></h3><p>입력창 근처 폴더 버튼 <span class="muted">(Select folder · 폴더 열기 · 📁 비슷한 이름)</span> → 바탕화면 → my-class-app → <b>폴더 선택</b></p></div></div>
      <div class="p23-mini"><div class="num">4</div><div><h3>입력창에 <code>지금 폴더 어디야?</code> → Enter</h3><p>답에 <b>my-class-app</b>이 나오면 손 ✋</p></div></div>
      <div class="row" style="gap:16px;align-items:center">
        <button class="btn orange" id="p23-t3">⏱️ 3분 타이머</button>
        <span class="muted" style="font-size:22px">터미널 <code>claude</code>는 따로 설치하는 대안 — 앱만 쓰면 설치 불필요 (자세히 보기)</span>
      </div>
    </div>
    <div class="card" style="flex:1;display:flex;flex-direction:column;gap:12px;padding:24px 28px">
      <h3 style="margin:0">🔐 허락 질문이 뜨면</h3>
      <div class="p23-perm">
        <div class="q">my-class-app <b>안</b> 파일 만들기·고치기<small>Allow · Yes · Approve</small></div><div class="a y">허용</div>
        <div class="q">오늘 실습 단계의 <b>명령 실행</b><small>npm · firebase · node 등</small></div><div class="a y">허용</div>
        <div class="q"><b>다른 폴더</b> · <b>삭제</b> · 모르는 프로그램 설치<small>delete · rm · del</small></div><div class="a n">아니오 → 🙋</div>
        <div class="q">'항상 허용'<small>Always allow · don't ask again</small></div><div class="a n">누르지 않기</div>
      </div>
      <div style="font-size:21px;color:var(--muted);line-height:1.4;margin-top:auto">"이 폴더를 믿나요?"는 버전에 따라 나올 수도(→ 예), 안 나올 수도 있어요(정상). 헷갈리면 누르기 전에 손 들기.</div>
    </div>
  </div>`,
  mount(el, api){ el.querySelector('#p23-t3').onclick=()=>api.timer(3); },
  notes:`이제 Claude 앱의 <b>Code 탭</b>에서 방금 만든 my-class-app 폴더를 열겠습니다.<br>
  ① 앱에서 Code 탭을 누릅니다. ② 실행 위치가 Local, 내 컴퓨터인지 확인합니다. ③ 입력창 근처의 폴더 고르는 버튼을 눌러 바탕화면의 my-class-app을 고릅니다. 버튼 이름은 버전마다 달라서 'Select folder', '폴더 열기', 폴더 아이콘 같은 비슷한 모양을 찾으시면 됩니다. ④ 입력창에 "지금 폴더 어디야?"라고 쳐 보세요. my-class-app이 나오면 손을 들어 주세요.<br>
  오른쪽은 <b>허락 질문</b>입니다. 클로드 코드는 기본 설정에서 파일을 만들거나 명령을 실행하기 전에 물어봅니다. 기준은 하나입니다. 파일 만들기·고치기는 my-class-app 안이면 허용. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 허용. 다른 폴더·삭제·모르는 프로그램 설치는 아니오 후 손 들기. 그리고 '항상 허용'은 누르지 않습니다 — 누르면 그 규칙이 폴더 설정에 남아 <b>새 대화에서도 다시 묻지 않기</b> 때문입니다.<br>
  [진행 팁] <b>3분 타이머</b>를 누르고 자리를 돌며 확인. 손 든 인원이 80% 정도면 넘어가고, 남은 분은 다음 장(프롬프트 설명)을 듣는 동안 조교·짝이 지원합니다. 가장 흔한 실수: 폴더를 textbook으로 잘못 고름 → my-class-app으로 다시.`,
  detail:`
  <h3>Code 탭에서 폴더는 어떻게 열어요? (클릭 순서)</h3>
  <ol><li>Claude 데스크톱 앱을 엽니다.</li>
  <li>왼쪽(또는 위쪽) 메뉴에서 <b>Code</b>를 클릭합니다. <span class="muted">(비슷한 이름: 코드, &lt;/&gt; 아이콘)</span></li>
  <li>실행 환경(위치)을 고르는 칸이 보이면 <b>Local</b>(내 컴퓨터)인지 확인 <span class="muted">(Remote, Cloud, Web은 인터넷의 다른 컴퓨터라 내 폴더가 안 보입니다)</span></li>
  <li>입력창 근처 또는 화면 위쪽의 <b>폴더 고르기</b> 버튼을 누릅니다. <span class="muted">(비슷한 이름: Select folder, Open folder, Choose folder, 폴더 선택, 📁 아이콘, 현재 폴더 이름이 적힌 칸)</span></li>
  <li>창이 열리면 왼쪽에서 <b>바탕 화면</b> 클릭 → <b>my-class-app</b>을 <b>한 번</b> 클릭 → 아래 <b>폴더 선택</b> 버튼</li>
  <li>입력창에 <code>지금 폴더 어디야?</code> → Enter → 답에 <code>my-class-app</code>이 보이면 성공</li></ol>
  <div class="tip">💡 textbook 폴더 안으로 들어가서 고르면 안 됩니다. 반드시 <b>my-class-app</b>(바깥 폴더)을 고르세요.</div>
  <h3>허락 질문, 무엇을 기준으로 눌러요?</h3>
  <div class="tip">파일 만들기·고치기는 my-class-app 안이면 <b>허용(Yes)</b>. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 <b>허용</b>. 다른 폴더·삭제(delete, rm, del)·모르는 프로그램 설치는 <b>아니오(No)</b> 후 손 들기. '항상 허용'은 누르지 않기.</div>
  <table><tr><th>화면 문구 (비슷한 것)</th><th>뜻</th><th>누를 것</th></tr>
  <tr><td><code>Do you trust the files in this folder?</code> / <code>Trust this folder</code></td><td>이 폴더의 파일을 믿고 작업할까요? <span class="muted">(터미널이나 버전에 따라 나올 수 있음. 안 나와도 정상)</span></td><td><b>Yes / Trust</b> (내가 만든 폴더)</td></tr>
  <tr><td><code>Allow</code> · <code>Allow once</code> · <code>Yes</code></td><td>(이번 한 번) 허용</td><td>위 기준에 맞으면 <b>이것</b></td></tr>
  <tr><td><code>Always allow</code> · <code>Yes, and don't ask again</code></td><td>앞으로 묻지 않고 계속 허용</td><td><b>누르지 않기</b></td></tr>
  <tr><td><code>Deny</code> · <code>No</code> · <code>Reject</code></td><td>거절</td><td>다른 폴더·삭제·모르는 설치를 물을 때 → 그 뒤 손 들기</td></tr></table>
  <p>터미널(검은 창)에서는 선택지 앞에 <code>1.</code> <code>2.</code> <code>3.</code> 번호가 붙습니다. 화살표 키로 고르고 Enter, 또는 번호 키를 누릅니다. 보통 <b>1번이 Yes</b>입니다.</p>
  <h3>실수로 '항상 허용'을 눌렀어요.</h3>
  <p>그 명령 규칙이 이 폴더의 설정 파일(<code>.claude\\settings.local.json</code>)에 저장되어 <b>새 대화를 열어도 다시 묻지 않습니다</b>. 허용되는 것은 그 명령 하나뿐이라 큰 사고는 아니지만, 손을 들어 강사에게 알려 주세요.</p>
  <h3>'허용'을 누르면 내 컴퓨터 다른 파일도 바뀌나요?</h3>
  <p>파일 만들기·고치기는 질문에 나온 <b>파일 이름이 my-class-app 안인지</b> 확인하고 허용하세요. 명령 실행은 폴더 경계가 없어서 기준이 다릅니다. PART 06의 <code>npm install -g firebase-tools</code>처럼 <b>오늘 실습 단계에서 안내한 명령</b>이면 다른 경로가 보여도 허용, 모르는 명령이면 아니오 후 손 들기입니다.</p>
  <h3>안 될 때</h3>
  <ul><li><b>Code 탭이 없어요</b> → 무료 계정, 앱이 오래된 버전, 또는 학교·기관 단체 계정에서 관리자가 끈 경우. 요금제 확인·앱 재시작(설치 장 자세히 보기)</li>
  <li><b>"Git이 필요하다"고 나와요</b> → git-scm.com에서 기본값으로 설치 → 앱 재시작</li>
  <li><b>"textbook 폴더가 없어요"라고 해요</b> → 폴더를 잘못 골랐거나 Remote(원격)를 고른 경우. 2~3단계를 다시</li>
  <li><b>계획만 보여 주고 파일을 안 만들어요</b> → 계획(Plan) 모드일 수 있습니다. 입력창에 <code>계획대로 실행해줘</code>라고 입력하세요. <span class="muted">(모드를 바꾸는 키는 버전마다 달라 여기서는 쓰지 않습니다)</span></li></ul>
  <h3>터미널로 하고 싶어요 (익숙한 분용 대안)</h3>
  <p class="muted">터미널용 <code>claude</code> 명령은 따로 설치해야 하는 대안입니다. 오늘처럼 <b>데스크톱 앱 Code 탭만 쓰면 설치할 필요가 없어</b> 설치 안내는 생략합니다. 이미 설치해 쓰시는 분만 아래처럼 하세요.</p>
  <ol><li>탐색기에서 my-class-app 폴더를 엽니다.</li>
  <li>위쪽 <b>주소창</b>(폴더 경로가 적힌 칸)을 한 번 클릭 → <code>cmd</code> 입력 → Enter → 그 폴더에서 검은 창이 열립니다.</li>
  <li><code>claude</code> 입력 → Enter</li></ol>
  <div class="warn">⚠️ PowerShell(파란 창)에서 "스크립트를 실행할 수 없으므로…" 오류가 나면 보안 설정을 바꾸지 말고 <b>cmd(검은 창)</b>를 쓰세요.</div>`
});

DECK.add({
  id:'p3-short', part:3, minutes:0.5,
  kicker:'PART 03 · 짧은 프롬프트의 기술', title:'프롬프트는 길게 쓰지 마세요 — <em>짧을수록</em> 편합니다',
  subtitle:'자료가 이미 폴더 안에 있으니 핵심만 몇 줄로 던지면 됩니다',
  html:`
  <div class="grid-2 fill">
    <div class="card red" style="display:flex;flex-direction:column;gap:16px">
      <h3>😵 지치는 긴 프롬프트</h3>
      <div style="font-size:21px;line-height:1.45;color:#8a5560;background:#fff;border-radius:14px;padding:16px 20px;max-height:170px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 55%,transparent)">배경색은 #F5F7FC로, 제목은 48px 굵게, 버튼은 둥글게 16px, 여백은 위아래 24px… 그리고 교과서 본문은 다음과 같습니다. "제1장 1절 …(본문 3쪽 전체 붙여넣기)…" 또 퀴즈는 5문제인데 1번은…</div>
      <ul class="list x" style="gap:10px"><li style="font-size:26px">색·글씨 크기까지 일일이 지정</li><li style="font-size:26px">교과서 본문을 채팅창에 통째로 붙여넣기</li><li style="font-size:26px">쓰다가 지쳐서 시작도 전에 포기</li></ul>
    </div>
    <div class="card green frag" style="display:flex;flex-direction:column;gap:16px">
      <h3>😊 오늘 우리가 쓸 짧은 프롬프트</h3>
      <div class="prompt" style="font-size:26px;padding:22px 28px" data-label="몇 줄이면 충분">textbook 폴더 읽고 전자칠판용 수업 웹 만들어줘. 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</div>
      <ul class="list check" style="gap:10px"><li style="font-size:26px">화면 보고 <b>“글씨 키워줘”</b> 한 줄로 수정</li><li style="font-size:26px">짧게 던지고, 결과 보며 <b>대화하듯</b> 다듬기</li></ul>
    </div>
  </div>`,
  notes:`프롬프트를 잘 써야 한다는 부담은 내려놓으세요. 왼쪽처럼 색깔 코드, 글자 크기, 교과서 본문까지 다 쓰다 보면 시작도 전에 지칩니다.<br>
  (→) 오른쪽처럼 <b>자료는 이미 폴더에 있으니</b> 무엇을 만들지, 어디에 저장할지(public/index.html), 전자칠판 조건(글씨 크고 버튼 큼직하게, 스크롤 없게)만 쓰면 됩니다. 먼저 화면을 띄우고, 눈으로 보면서 "글씨 키워줘", "퀴즈 하나 더" 하고 대화하듯 고치는 게 훨씬 빠릅니다.<br>
  [진행 팁] → 키로 오른쪽 카드를 공개. 30초 안에(폴더·Code 탭 실습에 시간을 더 씁니다).`,
  detail:`
  <h3>프롬프트는 어떻게 넣어요? (복사 → 붙여넣기)</h3>
  <ol><li>화면의 어두운 상자 오른쪽 위 <b>복사</b> 버튼 클릭 → '복사됨 ✓'으로 바뀝니다.</li>
  <li>Claude 앱 Code 탭의 <b>입력창</b>(맨 아래 글 쓰는 칸)을 한 번 클릭</li>
  <li><b>Ctrl+V</b>(붙여넣기) → 글이 들어왔는지 확인 → <b>Enter</b></li></ol>
  <div class="tip">💡 Ctrl+V가 안 되면 입력창에서 <b>오른쪽 클릭 → 붙여넣기</b>. 입력창 안에서 줄을 바꾸고 싶으면 <b>Shift+Enter</b> (그냥 Enter는 보내기).</div>
  <h3>public/index.html이 뭐예요? 꼭 써야 해요?</h3>
  <p><code>public</code>은 인터넷에 올릴 파일을 담는 폴더, <code>index.html</code>은 수업 화면 파일 이름입니다. 이렇게 정해 두어야 PART 06에서 파이어베이스에 그대로 올릴 수 있습니다. <b>꼭 넣으세요.</b> 폴더는 클로드가 알아서 만듭니다.</p>
  <h3>“글씨 크고 터치 버튼 큼직하게, 스크롤 없게”는 왜 넣어요?</h3>
  <p>그냥 만들면 노트북용 작은 글씨 화면이 나오기 쉽습니다. 이 한 줄이 <b>전자칠판 맨 뒷자리에서도 보이는 화면</b>을 만들게 해 줍니다.</p>`
});

DECK.add({
  id:'p3-three', part:3, minutes:0.5,
  kicker:'PART 03 · 짧은 프롬프트의 기술', title:'초간단 프롬프트 3요소: <em>재료 · 목표 · 팀</em> + 꼬리말',
  subtitle:'세 조각을 고르고, 저장·전자칠판 꼬리말은 늘 그대로 붙입니다',
  html:`
  <div class="grid-4">
    <div class="card top-orange" style="padding:26px 28px"><div style="font-size:54px">📚</div><h3 style="font-size:32px">1. 재료 <span class="muted" style="font-size:24px">무엇을 보고?</span></h3><p class="c-orange" style="font-weight:800;font-size:26px">“textbook 폴더의 교과서 PDF를 읽고”</p></div>
    <div class="card top-green" style="padding:26px 28px"><div style="font-size:54px">🎯</div><h3 style="font-size:32px">2. 목표 <span class="muted" style="font-size:24px">무엇을?</span></h3><p class="c-green" style="font-weight:800;font-size:26px">“개념 설명과 퀴즈가 있는 전자칠판용 HTML 수업 웹 만들어줘”</p></div>
    <div class="card top-blue" style="padding:26px 28px"><div style="font-size:54px">👥</div><h3 style="font-size:32px">3. 팀 <span class="muted" style="font-size:24px">어떻게?</span></h3><p class="c-blue" style="font-weight:800;font-size:26px">“기획·디자인·개발 서브에이전트로 나눠 작업하고”</p></div>
    <div class="card" style="padding:26px 28px;border-top:8px solid var(--navy)"><div style="font-size:54px">📌</div><h3 style="font-size:32px">+ 꼬리말 <span class="muted" style="font-size:24px">늘 그대로</span></h3><p style="font-weight:800;font-size:26px">“public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.”</p></div>
  </div>
  <div class="prompt frag" data-label="이어 붙이면 → 프롬프트 완성" style="font-size:28px"><span class="p23-seg-m">textbook 폴더의 교과서 PDF를 읽고</span> <span class="p23-seg-g">개념 설명과 퀴즈가 있는 전자칠판용 HTML 수업 웹 만들어줘.</span> <span class="p23-seg-t">기획·디자인·개발 서브에이전트로 나눠 작업하고</span> public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</div>`,
  notes:`재료, 목표, 팀. 세 가지만 고르시면 됩니다. <b>무엇을 보고</b>, <b>무엇을 만들고</b>, <b>어떻게 일할지</b>. 그리고 맨 끝 꼬리말 — "public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게." — 이건 어떤 교과든 늘 그대로 붙입니다.<br>
  (→) 이어 붙이면 이렇게 됩니다. 다음 장에서 선생님 교과로 직접 조립해 보겠습니다.<br>
  [진행 팁] 30초. → 키로 합쳐진 프롬프트를 공개하고 바로 조립기로.`
});

/* ---------- 프롬프트 조립기 ---------- */
const SUBJ=['국어','영어','수학','과학','사회','역사','도덕','기술가정','정보','음악','미술','체육','기타·창체'];
const MATS=[['pdf','교과서 PDF','교과서 PDF를'],['photo','교과서 사진','교과서 사진을'],['memo','수업 메모','수업 메모를'],['sample','practice-kit 샘플','샘플 자료를']];
const GOALS=[
  ['quiz','개념 설명+퀴즈','핵심 개념 설명과 확인 퀴즈가 있는'],
  ['game','복습 게임','팀 대항 복습 게임이 있는'],
  ['lab','눌러 보는 체험','값을 바꾸거나 눌러 보며 원리를 체험하는'],
  ['talk','활동·토론','모둠 활동과 토론 질문이 있는'],
  ['tool','수업 도구','계산기·타이머처럼 수업에 바로 쓰는 도구가 있는']
];
const REC={'국어':'talk','영어':'game','수학':'lab','과학':'lab','사회':'quiz','역사':'game','도덕':'talk','기술가정':'tool','정보':'lab','음악':'lab','미술':'lab','체육':'tool','기타·창체':'tool'};
const TEAM_TX='기획·디자인·개발 서브에이전트로 나눠 작업하고';
const TAIL_TX='public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.';
const OFF_TX='인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.';  // 결정 K '선택 한 줄' (모든 문서 동일)
function buildPrompt(s){
  const m=MATS.find(x=>x[0]===s.mat)||MATS[0], g=GOALS.find(x=>x[0]===s.goal)||GOALS[0];
  return {m:`textbook 폴더의 ${s.subj} ${m[2]} 읽고`, g:`${g[2]} 전자칠판용 HTML 수업 웹 만들어줘.`, t:s.team?TEAM_TX:'', tail:TAIL_TX+(s.offline?' '+OFF_TX:'')};
}

DECK.add({
  id:'p3-builder', part:3, minutes:1,
  kicker:'PART 03 · 직접 해 보기', title:'🧩 내 교과 <em>프롬프트 조립기</em>',
  subtitle:'칩을 고르면 완성 — ★는 추천 목표, 저장·전자칠판 꼬리말은 자동',
  html:`
  <div class="col" style="gap:12px" id="p23-bld">
    <div class="p23-grp"><div class="lb">교과</div><div class="chips" data-g="subj"></div></div>
    <div class="p23-grp"><div class="lb c-orange">재료</div><div class="chips" data-g="mat"></div></div>
    <div class="p23-grp"><div class="lb c-green">목표</div><div class="chips" data-g="goal"></div></div>
    <div class="p23-grp"><div class="lb c-blue">팀·옵션</div><div class="chips" data-g="team"></div></div>
  </div>
  <div class="prompt" id="p23-out" data-label="내 프롬프트 (자동 저장됨)" style="font-size:27px;padding:22px 30px;min-height:150px"><span id="p23-outtx"></span></div>
  <div class="muted" style="font-size:22px;margin-top:-16px" id="p23-len"></div>`,
  mount(el, api){
    const def={subj:'과학',mat:'pdf',goal:'lab',team:true,offline:true};
    let s=Object.assign({},def,api.store.get('myPrompt',{}));
    if(!SUBJ.includes(s.subj)) s.subj=def.subj;
    if(!GOALS.some(g=>g[0]===s.goal)) s.goal=def.goal;
    if(!MATS.some(m=>m[0]===s.mat)) s.mat=def.mat;
    if(typeof s.offline!=='boolean') s.offline=true;
    const out=el.querySelector('#p23-out'), tx=el.querySelector('#p23-outtx'), len=el.querySelector('#p23-len');
    const G=k=>el.querySelector(`[data-g="${k}"]`);
    const chip=(cls,label,on,fn,rec)=>{ const b=document.createElement('button'); b.className='p23-chip '+cls+(on?' on':''); b.style.cssText='font-size:23px;padding:8px 16px'; b.innerHTML=label+(rec?'<span class="rec">★추천</span>':''); b.onclick=fn; return b; };
    const draw=()=>{
      G('subj').innerHTML=''; SUBJ.forEach(x=>G('subj').appendChild(chip('',x,s.subj===x,()=>{ s.subj=x; s.goal=REC[x]||s.goal; draw(); })));
      G('mat').innerHTML=''; MATS.forEach(x=>G('mat').appendChild(chip('mat',x[1],s.mat===x[0],()=>{ s.mat=x[0]; draw(); })));
      G('goal').innerHTML=''; GOALS.forEach(x=>G('goal').appendChild(chip('goal',x[1],s.goal===x[0],()=>{ s.goal=x[0]; draw(); }, REC[s.subj]===x[0])));
      G('team').innerHTML='';
      G('team').appendChild(chip('team','👥 서브에이전트 ON',s.team,()=>{ s.team=true; draw(); }));
      G('team').appendChild(chip('team','👤 혼자서',!s.team,()=>{ s.team=false; draw(); }));
      G('team').appendChild(chip('team',(s.offline?'☑':'☐')+' 인터넷 없이도 열리게 (권장)',s.offline,()=>{ s.offline=!s.offline; draw(); }));
      const seg=buildPrompt(s);
      tx.innerHTML=`<span class="p23-seg-m">${seg.m}</span> <span class="p23-seg-g">${seg.g}</span>${seg.t?` <span class="p23-seg-t">${seg.t}</span>`:''} ${seg.tail}`;
      const text=[seg.m,seg.g,seg.t,seg.tail].filter(Boolean).join(' ');
      out.dataset.copy=text;
      len.textContent=`글자 수 ${text.length}자 — 이 정도면 충분합니다. 결과를 보고 “글씨 키워줘”처럼 한 줄씩 다듬으세요.`;
      api.store.set('myPrompt',Object.assign({},s,{text}));
    };
    draw();
  },
  notes:`이제 선생님 교과로 직접 조립해 보겠습니다. 교과를 고르면 그 교과에 어울리는 목표에 ★추천이 붙습니다. 재료는 PART 05에서 넣을 자료 종류로 고르시고, 자료가 없으면 'practice-kit 샘플'을 고르세요. 팀은 서브에이전트를 켜 두시면 됩니다.<br>
  완성된 프롬프트를 보시면 끝에 <b>"public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게."</b>가 자동으로 붙습니다. 저장 위치가 있어야 PART 06에서 그대로 올릴 수 있고, 전자칠판 조건이 있어야 뒷자리에서도 보입니다. '인터넷 없이도 열리게'를 켜면 "인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마."가 붙어, 학교망에서 글꼴·도구가 막혀도 화면이 깨지지 않습니다.<br>
  선택한 내용은 자동 저장되어, <b>내 교과 단원 만들기</b> 시간에 다시 꺼내 쓸 수 있습니다. 오른쪽 위 <b>복사</b> 버튼으로 바로 복사됩니다.<br>
  [진행 팁] 1분 안에. 청중에게 "무슨 교과세요?" 물어 1~2개 교과로 시연(예: 수학→눌러 보는 체험, 국어→활동·토론, 체육→수업 도구). 연수생이 각자 PC에서 이 덱을 열 수 있으면 직접 조립해 복사해 가게 하세요.`,
  detail:`
  <h3>이 조립기는 어떻게 써요?</h3>
  <ol><li><b>교과</b> 칩에서 내 교과를 누릅니다 → 추천 목표에 ★가 붙고 자동 선택됩니다.</li>
  <li><b>재료</b>: PART 05에서 textbook 폴더에 넣을 자료 종류를 고릅니다. 자료가 없으면 <b>practice-kit 샘플</b> — practice-kit/samples 폴더에서 <b>내 교과 이름의 파일</b>(예: 국어.md)을 textbook 폴더로 복사해 씁니다.</li>
  <li><b>목표</b>: ★추천을 그대로 두거나 원하는 것으로 바꿉니다.</li>
  <li><b>팀·옵션</b>: '서브에이전트 ON'과 '인터넷 없이도 열리게'를 켜 둔 그대로 두세요.</li>
  <li>아래 어두운 상자 오른쪽 위 <b>복사</b> → 메모장이나 카카오톡 '나와의 채팅'에 붙여 두면 PART 05에서 바로 씁니다.</li></ol>
  <h3>꼬리말(public/index.html…)은 왜 자동으로 붙어요?</h3>
  <ul><li><b>public/index.html에 저장해</b>: 파이어베이스가 올리는 폴더·파일 이름입니다. 이게 없으면 엉뚱한 곳에 파일이 생겨 업로드 때 막힙니다.</li>
  <li><b>글씨 크고 터치 버튼 큼직하게, 스크롤 없게</b>: 전자칠판 맨 뒷자리 기준 화면을 만들게 합니다.</li>
  <li><b>인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마</b> (선택 한 줄): 인터넷에서 글꼴·도구를 불러오지 않게 해서 학교망이 막혀도 화면이 잘 열리고, 공개될 웹에 학생 정보가 들어가지 않게 합니다.</li></ul>
  <h3>제 교과에 맞는 목표가 없어요.</h3>
  <p>가장 가까운 것을 고르고, 복사한 뒤 목표 부분만 직접 고치세요. 예: 체육 “준비운동 5가지를 30초씩 넘겨 주는 타이머가 있는”, 음악 “건반을 누르면 계이름이 보이고 소리가 나는”.</p>
  <h3>'혼자서'는 언제 써요?</h3>
  <p>타이머 하나, 퀴즈 한 장처럼 아주 간단한 자료는 서브에이전트 없이도 충분합니다. 서브에이전트는 각자 자료를 읽어 <b>혼자 할 때보다 사용량이 더 들기</b> 때문에, 사용량 한도가 걱정될 때도 '혼자서'를 고르세요.</p>`
});

DECK.add({
  id:'p3-four', part:3, minutes:1,
  kicker:'PART 03 · 오늘 쓸 프롬프트 전부', title:'그대로 따라 치는 <em>단계별 프롬프트 4종</em>',
  subtitle:'오늘 1~3번을 함께 해 보고, 4번은 추가 과제로 가져갑니다',
  html:`
  <table class="tbl" style="font-size:25px" id="p23-four">
    <thead><tr><th style="width:170px;padding:14px 22px">단계</th><th style="padding:14px 22px">프롬프트 (그대로 입력)</th><th style="width:250px;padding:14px 22px">결과</th><th style="width:110px;padding:14px 12px"></th></tr></thead>
    <tbody>
      <tr><th style="padding:14px 22px">1. 분석</th><td class="pick" style="padding:14px 22px">textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.</td><td style="padding:14px 22px">핵심 개념·수업 흐름</td><td style="padding:14px 12px"><button class="p23-copy">복사</button></td></tr>
      <tr><th style="padding:14px 22px">2. 코딩</th><td class="pick" style="padding:14px 22px">이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘. 기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</td><td style="padding:14px 22px"><code>public/index.html</code> 생성</td><td style="padding:14px 12px"><button class="p23-copy">복사</button></td></tr>
      <tr><th style="padding:14px 22px">3. 배포</th><td class="pick" style="padding:14px 22px">public 폴더를 파이어베이스 호스팅에 배포해줘. 프로젝트 ID는 <span style="color:var(--red)">[내-프로젝트ID]</span>야. index.html은 덮어쓰지 말고, 내가 직접 해야 하는 단계(로그인 등)는 하나씩 알려줘. 끝나면 Hosting URL 알려줘.</td><td style="padding:14px 22px">교실용 웹 주소<br><span class="muted" style="font-size:21px">ID는 PART 06에서 만듦</span></td><td style="padding:14px 12px"><button class="p23-copy">복사</button></td></tr>
      <tr><th style="padding:14px 22px">4. 추가과제</th><td class="pick" style="padding:14px 22px;background:var(--orange-soft);color:var(--orange)">검증팀 서브에이전트를 만들어 교과서 정확성·가독성·버튼 오류를 점검하고 수정해. 2회 반복 후 결과를 요약해서 알려줘. 다 되면 다시 배포해줘.</td><td style="padding:14px 22px">오류 제거·완성도 UP</td><td style="padding:14px 12px"><button class="p23-copy">복사</button></td></tr>
    </tbody>
  </table>
  <div class="callout blue" style="padding:16px 28px"><span class="ci">🧩</span><div style="font-size:26px">2번 대신 <b>조립기에서 만든 내 프롬프트</b>를 써도 됩니다 — 저장 위치·전자칠판 조건이 이미 들어 있어요</div></div>`,
  mount(el, api){
    el.querySelectorAll('#p23-four .p23-copy').forEach(b=>{
      b.onclick=()=>{ const t=b.closest('tr').querySelector('td').textContent.trim(); api.copyText(t,b); };
    });
  },
  notes:`오늘 쓰는 프롬프트 전체 목록입니다. 1번 <b>분석</b> — 자료를 읽고 수업 흐름을 짭니다. 2번 <b>코딩</b> — 그 흐름대로 웹을 만들어 public/index.html에 저장합니다. 3번 <b>배포</b> — 파이어베이스에 올려 주소를 받습니다. 빨간 <b>[내-프로젝트ID]</b> 자리는 PART 06에서 파이어베이스 콘솔에서 만든 ID로 괄호까지 지우고 바꿔 넣습니다. 4번 <b>검증팀 2회 반복</b>은 마지막 시간과 연수 후 추가 과제입니다.<br>
  각 줄 오른쪽 복사 버튼으로 그대로 복사할 수 있습니다. 2번 자리에는 방금 조립기로 만든 내 교과 프롬프트를 넣으셔도 됩니다.<br>
  [진행 팁] 이 표는 PART 04 함께 따라하기에서 그대로 다시 씁니다. AI 작업은 보통 3~10분(내용 양·서버 혼잡·네트워크에 따라 다름) 걸린다고 미리 말해 두세요.`,
  detail:`
  <h3>언제, 어디에 넣어요?</h3>
  <table><tr><th>프롬프트</th><th>언제</th><th>기다리는 시간</th></tr>
  <tr><td>1. 분석</td><td>PART 04(함께)·PART 05(내 교과) 시작할 때</td><td>1~3분</td></tr>
  <tr><td>2. 코딩</td><td>분석 결과를 확인한 뒤, <b>같은 대화창에 이어서</b></td><td>보통 3~10분</td></tr>
  <tr><td>3. 배포</td><td>PART 06, 파이어베이스 프로젝트를 만든 뒤</td><td>몇 분 + 로그인</td></tr>
  <tr><td>4. 추가과제</td><td>업로드 성공 후, 연수 뒤 여유 있을 때</td><td>10분 이상, 사용량 많음</td></tr></table>
  <h3>'이 흐름대로'가 뭐예요?</h3>
  <p>1번 분석에서 AI가 짜 준 수업 흐름을 말합니다. 그래서 2번은 <b>새 대화를 열지 말고 같은 대화창에 이어서</b> 넣으세요.</p>
  <h3>2번 뒤에 붙일 수 있는 선택 한 줄</h3>
  <div class="prompt" data-label="코딩 프롬프트 끝에 (선택)">인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.</div>
  <h3>[내-프로젝트ID]는 어떻게 바꿔요?</h3>
  <p>PART 06에서 파이어베이스 콘솔에 프로젝트를 만들면 ID가 생깁니다. 규칙은 <code>sajik-자리번호2자리-교과코드</code>(예: <code>sajik-07-music</code>)이고, 자리 번호는 강사가 나눠 준 번호(출석부 순서 또는 좌석표)입니다. 붙여넣은 뒤 <b>대괄호까지 지우고</b> 내 ID를 적은 다음 Enter를 누르세요.</p>
  <h3>기다리는 동안 화면이 멈춘 것 같아요.</h3>
  <p>글자가 조금씩 올라가거나 '생각 중' 표시가 움직이면 일하는 중입니다. <b>보통 3~10분</b>(내용 양·서버 혼잡·네트워크에 따라 다름). 허락 질문이 떠서 기다리고 있는 것은 아닌지 화면 아래쪽을 확인하세요. 10분이 넘도록 아무 변화가 없으면 손을 드세요.</p>`
});

})();
