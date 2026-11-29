/* PART 2 · 코워크·웹 기초 (8분) + PART 3 · 준비·짧은 프롬프트 (12분) */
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
  `;
  document.head.appendChild(st);
}

/* =====================================================
   PART 2 · 코워크·웹 기초 (8분)
   ===================================================== */

DECK.add({
  id:'p2-section', part:2, layout:'dark', raw:true, minutes:1,
  title:'02 코워크에서 코딩으로',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="kicker">PART 02 · 코워크에서 코딩으로</div>
    <div class="section-num" style="margin-top:20px">02</div>
    <div class="section-title">클로드 코워크는 <span style="color:var(--yellow)">짧게</span>,<br>웹 기초는 <span style="color:var(--yellow)">딱 2장</span>만</div>
    <div class="subtitle" style="font-size:34px;margin-top:30px">문서 업무는 코워크, 나만의 수업 웹은 클로드 코드로 넘어갑니다</div>
  </div>`,
  notes:`코딩으로 넘어가기 직전, 요즘 많이 들으시는 <b>클로드 코워크</b>가 무엇인지 짧게 보고, 웹이 어떻게 생겼는지를 <b>식당 비유 한 장, 전자칠판 데모 한 장</b>으로 끝내겠습니다. 8분 안에 마치고 바로 준비로 넘어갑니다.<br>
  [진행 팁] 이 파트는 학교 측 요청대로 <b>최대한 짧게</b>. 질문은 실습 시간에 개별로 받는다고 미리 안내하세요.`
});

DECK.add({
  id:'p2-cowork', part:2, minutes:1,
  kicker:'PART 02 · 짧게 보는 클로드 코워크', title:'클로드 코워크(Cowork), <em>1분</em> 만에 알아보기',
  subtitle:'복사·붙여넣기 없이 내 폴더 속 문서 업무를 대신 처리해 주는 AI 동료',
  html:`
  <div class="grid-3">
    <div class="card top-blue"><div style="font-size:64px">📁</div><h3>폴더 직접 작업</h3><p>허락한 내 폴더의 파일을 직접 읽고, 정리된 <b>문서·표·슬라이드 파일</b>로 만들어 줍니다.</p></div>
    <div class="card top-orange"><div style="font-size:64px">🔗</div><h3>도구 연결</h3><p>엑셀·워드·파워포인트 파일과 브라우저·연결된 앱을 넘나들며 한 흐름으로 일을 끝냅니다.</p></div>
    <div class="card top-green"><div style="font-size:64px">🖱️</div><h3>터미널 없이</h3><p><b>Claude 데스크톱 앱</b>에서 일을 맡겨 두고, 완성된 결과물만 검토하면 됩니다.</p></div>
  </div>
  <div class="row">
    <div class="card soft" style="flex:1.4;padding:24px 32px"><h4>학교에서 이렇게</h4><p style="font-size:27px">📝 회의 메모 폴더 → 회의록 문서 &nbsp;·&nbsp; 📊 행사 신청 엑셀 정리 &nbsp;·&nbsp; 📑 계획서 초안 → 발표 슬라이드</p></div>
    <div class="callout red" style="flex:1"><span class="ci">🔒</span><div><b>학생 개인정보</b>가 담긴 파일은 맡기지 않기</div></div>
  </div>`,
  notes:`클로드 코워크는 코딩 없이도 <b>내 폴더 속 자료를 읽고</b> 보고서, 엑셀, 슬라이드 같은 결과물을 만들어 주는 지식 업무용 에이전트입니다. Claude 데스크톱 앱에서 폴더를 지정해 일을 맡기면 됩니다.<br>
  회의 메모를 회의록으로, 행사 신청 엑셀을 정리표로 — 이런 학사·행정 업무에 편합니다. 다만 학생 개인정보가 담긴 파일은 넣지 않는 것을 원칙으로 해 주세요.<br>
  [진행 팁] 1분 안에 넘어갑니다. "코워크도 써 보고 싶다"는 질문은 마무리 시간 참고자료로 돌리세요. (기능·요금제는 바뀔 수 있으니 세부 설명은 피하는 것이 안전)`
});

DECK.add({
  id:'p2-vs', part:2, minutes:2,
  kicker:'PART 02 · 코워크에서 코딩으로', title:'코워크 vs 클로드 코드, <em>언제</em> 쓸까요?',
  subtitle:'문서 업무는 코워크로, 전자칠판 인터랙티브 웹 제작·배포는 클로드 코드로',
  html:`
  <table class="tbl" style="font-size:27px">
    <thead><tr><th style="width:220px">구분</th><th>클로드 코워크 (Cowork)</th><th>클로드 코드 (Claude Code)</th></tr></thead>
    <tbody>
      <tr><th>주된 용도</th><td>문서·엑셀·PPT 정리, 행정 업무</td><td class="pick">전자칠판 웹 수업자료·앱 코딩</td></tr>
      <tr><th>쓰는 곳</th><td>Claude 데스크톱 앱 (폴더 지정)</td><td class="pick">데스크톱 앱 <b>Code 탭</b> 또는 터미널 <code>claude</code></td></tr>
      <tr><th>결과물</th><td>문서·표·슬라이드 파일</td><td class="pick">웹페이지 코드 → 링크로 배포</td></tr>
      <tr><th>오늘 연수</th><td>알아두면 좋은 업무 도구</td><td class="pick">지금부터 직접 따라할 핵심 도구!</td></tr>
    </tbody>
  </table>
  <div class="row" style="gap:16px;align-items:center" id="p23-vsq">
    <div style="font-size:26px;font-weight:900;flex:none">이 일은 어느 쪽? 👉</div>
  </div>`,
  mount(el){
    const box=el.querySelector('#p23-vsq'); if(box.dataset.done) return; box.dataset.done=1;
    [['학부모 설문 엑셀 정리','코워크'],['분수 덧셈 연습 게임','클로드 코드'],['교과협의회 회의록','코워크']].forEach(([q,a])=>{
      const b=document.createElement('button'); b.className='p23-q'; b.innerHTML=`${q} <b class="c-blue" style="visibility:hidden">→ ${a}</b>`;
      b.onclick=()=>{ const r=b.querySelector('b'); r.style.visibility=r.style.visibility==='hidden'?'visible':'hidden'; };
      box.appendChild(b);
    });
  },
  notes:`코워크가 문서와 행정 업무의 든든한 비서라면, 클로드 코드는 나만의 수업 도구를 직접 만들어 웹에 올리는 <b>개발팀</b>입니다.<br>
  클로드 코드는 예전에는 터미널에서만 썼지만, 지금은 <b>Claude 데스크톱 앱의 Code 탭</b>에서도 똑같이 쓸 수 있습니다. 둘 다 유료 요금제(Pro 이상)가 필요합니다.<br>
  아래 세 가지 일을 보시고 어느 쪽인지 말씀해 주세요. (누르면 정답 공개)<br>
  [진행 팁] 퀴즈 3개를 빠르게 소리 내어 맞히게 하고 바로 다음 장으로.`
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
      ['kitchen','🗄️','창고','<b>데이터베이스</b>','점수·회원·게시글을 <b>영구 저장</b>. 반 전체 점수판을 남기려면 필요합니다.'],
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
  전자칠판 퀴즈나 시뮬레이션은 홀만으로 완벽히 돌아갑니다. 그래서 오늘은 주방 없이, 홀만 파이어베이스 호스팅에 올려 주소 하나로 교실에서 엽니다.<br>
  [진행 팁] 메뉴판 → 인테리어 → 호출벨 → 창고 순으로 4개만 눌러도 충분. 다음 장에서 HTML·CSS·JS를 직접 껐다 켜 봅니다.`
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
        <h2>오늘의 퀴즈</h2><p>식물이 빛을 받아 양분을 만드는 과정은?</p>
        <div class="opts"><button data-a="1">광합성</button><button data-a="0">호흡</button><button data-a="0">증산 작용</button></div>
        <div class="res"></div></div>`;
      const res=scr.querySelector('.res');
      scr.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        if(!S.js){ res.textContent='(아무 반응이 없습니다…)'; res.style.color=S.css?'#ffe08a':'#888'; return; }
        res.style.color='';
        scr.querySelectorAll('button').forEach(x=>x.classList.remove('ok','no'));
        const q=scr.querySelector('.p23-quiz');
        if(b.dataset.a==='1'){ b.classList.add('ok'); res.textContent='정답! 🎉 광합성'; q.classList.remove('p23-pop'); void q.offsetWidth; q.classList.add('p23-pop'); }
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
  notes:`실제로 보여 드리겠습니다. 지금은 <b>HTML 뼈대만</b> 있는 화면입니다. 글자와 버튼은 있지만 밋밋하고, 답을 눌러도 아무 일도 없습니다.<br>
  <b>CSS</b>를 켜면 — 인테리어가 들어와 전자칠판다운 화면이 됩니다. 그래도 눌러 보면 반응이 없죠. <b>JS</b>를 켜면 — 이제 정답이면 축하, 오답이면 흔들립니다.<br>
  이 세 겹을 우리가 직접 쓰는 게 아니라, <b>클로드 코드가 대신 써 줍니다.</b> 우리는 "무엇을 만들지"만 말하면 됩니다.<br>
  [진행 팁] 순서: (1) 답 눌러 반응 없음 확인 → (2) CSS 켜기 → (3) 다시 답 누르기 → (4) JS 켜기 → (5) 정답·오답 눌러 보기. 선생님 한 분을 나오시게 해 전자칠판에서 직접 눌러 보게 하면 좋습니다.`
});

/* =====================================================
   PART 3 · 준비·짧은 프롬프트 (12분)
   ===================================================== */

DECK.add({
  id:'p3-section', part:3, layout:'dark', raw:true, minutes:1,
  title:'03 준비물과 짧은 프롬프트',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="kicker">PART 03 · 따라하기 준비</div>
    <div class="section-num" style="margin-top:20px">03</div>
    <div class="section-title">준비물 점검하고,<br><span style="color:var(--yellow)">짧은 프롬프트</span> 한 줄 조립하기</div>
    <div class="subtitle" style="font-size:34px;margin-top:30px">폴더 하나 만들고, 짧은 주문 몇 줄만 익히면 바로 코딩이 시작됩니다</div>
  </div>`,
  notes:`이제 이론은 끝났습니다! 지금부터는 화면을 보시면서 저와 함께 한 단계씩 따라 하겠습니다. 준비물을 점검하고, 폴더를 만들고, 마지막엔 <b>내 교과용 프롬프트를 직접 조립</b>해서 가져가시게 됩니다.<br>
  [진행 팁] 조교(또는 옆자리 짝)가 있으면 이 시점부터 자리를 돌며 설치 상태를 확인하게 하세요.`
});

DECK.add({
  id:'p3-kit', part:3, minutes:1,
  kicker:'PART 03 · 따라하기 준비', title:'준비물은 딱 <em>3가지</em> (+ 설치 2개)',
  subtitle:'복잡한 프로그램 대신 꼭 필요한 것만 챙겼습니다',
  html:`
  <div class="grid-3 fill">
    <div class="card top-blue" style="display:flex;flex-direction:column;gap:10px"><div style="font-size:70px">🔑</div><h3>① 계정 2개</h3>
      <ul class="list" style="gap:10px"><li style="font-size:27px"><b>Claude 유료 요금제</b> (Pro 이상) 계정</li><li style="font-size:27px"><b>구글 계정</b> — 파이어베이스 업로드용</li></ul></div>
    <div class="card top-orange" style="display:flex;flex-direction:column;gap:10px"><div style="font-size:70px">💻</div><h3>② 설치 2개</h3>
      <ul class="list" style="gap:10px"><li style="font-size:27px"><b>클로드 코드</b> — 데스크톱 앱 <b>Code 탭</b> 또는 터미널 <code>claude</code></li><li style="font-size:27px"><b>Node.js</b> — 파이어베이스 업로드 도구용</li></ul></div>
    <div class="card top-green" style="display:flex;flex-direction:column;gap:10px"><div style="font-size:70px">📚</div><h3>③ 내 단원 자료</h3>
      <ul class="list" style="gap:10px"><li style="font-size:27px">교과서 <b>PDF</b>, 교과서 <b>사진</b>, 또는 <b>수업 메모</b></li><li style="font-size:27px">자료가 없으면 제공 샘플 <code>practice-kit</code></li></ul></div>
  </div>
  <div class="callout blue"><span class="ci">⌨️</span><div>확인 방법: 터미널에 <code>claude --version</code> 과 <code>node -v</code> → <b>버전 숫자가 뜨면 출발 OK</b> (다음 장에서 하나씩 점검)</div></div>`,
  notes:`준비물은 세 가지입니다. 첫째 계정 — <b>Claude 유료 요금제(Pro 이상)</b> 계정과 파이어베이스에 올릴 <b>구글 계정</b>. 둘째 설치 — <b>클로드 코드</b>와 <b>Node.js</b>. 클로드 코드는 Claude 데스크톱 앱의 Code 탭에서 써도 되고, 터미널에서 <code>claude</code>를 입력해도 됩니다. Node.js는 나중에 파이어베이스 업로드 도구를 돌릴 때 필요합니다.<br>
  셋째, 오늘 만들 <b>내 단원 자료</b>입니다. 교과서 PDF, 사진, 수업 메모 아무거나 괜찮고, 자료가 없으신 분은 제가 드린 <code>practice-kit</code> 샘플을 쓰시면 됩니다.<br>
  [진행 팁] 바로 다음 장 체크리스트로 넘어가 하나씩 확인합니다.`
});

DECK.add({
  id:'p3-check', part:3, minutes:2,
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
      ['🔑','Claude 유료 계정 로그인','Pro 이상 요금제 · claude.ai 로그인 확인',
        '<b>무료 요금제</b>는 클로드 코드를 쓸 수 없습니다.<br>· claude.ai → 설정 → 요금제에서 확인<br>· 오늘은 <b>옆 선생님과 짝</b>으로 실습하고, 연수 후 업그레이드해도 됩니다'],
      ['💻','클로드 코드가 켜진다','데스크톱 앱 Code 탭 · 또는 터미널에 claude',
        '· <b>“claude은(는) 인식되지 않습니다”</b> → 터미널 창을 닫고 새로 열기<br>· 그래도 안 되면 <b>Claude 데스크톱 앱 → Code 탭</b>으로 우회 (터미널 불필요)<br>· 처음 실행 시 브라우저 로그인 창이 뜨면 로그인 후 터미널로 돌아오기'],
      ['🟩','node -v 에 버전 숫자가 뜬다','예: v22.x · 파이어베이스 업로드 때 필요',
        '· nodejs.org 에서 <b>LTS</b> 버전 설치 → <b>터미널을 새로 열고</b> 다시 <code>node -v</code><br>· 지금 안 돼도 괜찮습니다 — <b>PART 6(업로드) 전까지</b>만 해결하면 됩니다'],
      ['🌐','구글 계정 로그인','크롬에서 console.firebase.google.com 이 열린다',
        '· <b>학교(교육청) 계정</b>은 관리자 설정으로 파이어베이스가 막힐 수 있습니다 → <b>개인 gmail</b> 사용 권장<br>· 처음 들어가면 약관 동의 화면이 나옵니다'],
      ['📚','내 단원 자료 1개 이상','교과서 PDF · 사진 · 수업 메모',
        '· 자료가 없으면 제공 샘플 <code>practice-kit</code> 폴더 사용<br>· 스캔이 어려우면 <b>스마트폰으로 교과서 사진</b> 2~3장도 충분<br>· 학생 이름 등 <b>개인정보가 담긴 자료는 제외</b>']
    ];
    const list=el.querySelector('#p23-cklist'), tip=el.querySelector('#p23-tip');
    let st=api.store.get('p23-check',[false,false,false,false,false]);
    const cele=`<div class="p23-cele" id="p23-cele"><div class="bigem">🎉</div><div style="font-size:48px;font-weight:900">모두 완료! 출발 준비 끝</div><div style="font-size:26px">다음 장에서 작업 폴더를 만듭니다 (눌러서 닫기)</div></div>`;
    const tipIdle=()=>{ tip.innerHTML=`<h3>💡 막히면 여기</h3><p style="font-size:27px;color:var(--ink-2)">항목 오른쪽의 <b>막히면?</b> 버튼을 누르면 해결법이 이곳에 나옵니다.</p><p style="font-size:25px;color:var(--muted);margin-top:auto">해결이 오래 걸리면 손을 들어 주세요. 그동안 옆 선생님 화면으로 함께 따라오셔도 됩니다.</p>`+cele; };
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
          tip.innerHTML=`<h3>${it[0]} ${it[1]}</h3><div style="font-size:26px;line-height:1.6;color:var(--ink-2)">${it[3]}</div>`+cele;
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
  ① Claude 유료 계정으로 로그인되어 있나요? ② 클로드 코드가 켜지나요? 데스크톱 앱이라면 Code 탭, 터미널이라면 <code>claude</code>를 입력합니다. ③ 터미널에 <code>node -v</code>를 쳐서 버전 숫자가 뜨나요? ④ 크롬에서 구글 로그인 후 파이어베이스 콘솔이 열리나요? ⑤ 내 단원 자료가 한 개 이상 있나요?<br>
  막히는 항목은 오른쪽 <b>막히면?</b> 버튼을 누르면 해결법이 나옵니다. 다섯 개를 다 체크하면 축하 화면이 뜹니다.<br>
  [진행 팁] 강사 화면 체크는 시연용. 실제 인원은 오른쪽 <b>🙋 카운터</b>로 셉니다(손 든 만큼 누르기, 길게 누르면 0). 가장 흔한 문제는 ② "claude 인식 안 됨" → 터미널 새로 열기 / 데스크톱 앱 Code 탭으로 우회. Node.js는 PART 6 전까지만 해결하면 되므로 여기서 오래 붙잡지 마세요. 학교 계정은 파이어베이스가 막혀 있을 수 있어 개인 gmail을 권합니다.`
});

DECK.add({
  id:'p3-folder', part:3, minutes:1,
  kicker:'PART 03 · 따라하기 0', title:'폴더 만들고 <em>단원 자료</em> 넣기',
  subtitle:'이 폴더 하나가 오늘 우리 에듀테크 기업의 작업실입니다',
  html:`
  <div class="row fill" style="gap:40px">
    <div class="col" style="flex:1.1;gap:18px">
      <div class="step frag"><div class="num">1</div><div><h3>바탕화면에 <code>my-class-app</code> 폴더</h3><p>영문·소문자·띄어쓰기 없이 → 업로드할 때 경로 오류가 안 납니다</p></div></div>
      <div class="step frag"><div class="num">2</div><div><h3>그 안에 <code>textbook</code> 폴더 + 자료 넣기</h3><p>단원 PDF, 교과서 사진, 수업 메모 (없으면 <code>practice-kit</code> 내용 복사)</p></div></div>
      <div class="step frag"><div class="num">3</div><div><h3><code>my-class-app</code>에서 클로드 코드 켜기</h3><p><b>앱</b>: Code 탭 → 폴더 선택 &nbsp;|&nbsp; <b>터미널</b>: 탐색기 주소창에 <code>cmd</code> → <code>claude</code></p></div></div>
    </div>
    <div class="card soft" style="flex:0 0 560px;display:flex;flex-direction:column;justify-content:center">
      <h4 style="margin-bottom:16px">완성된 모습</h4>
      <div class="p23-tree">
        <div class="nd">🖥️ 바탕화면</div>
        <div class="nd key" style="margin-left:40px">📁 my-class-app</div>
        <div class="nd key2" style="margin-left:80px">📁 textbook</div>
        <div class="nd" style="margin-left:120px;font-size:26px">📄 단원.pdf</div>
        <div class="nd" style="margin-left:120px;font-size:26px">🖼️ 교과서사진.jpg</div>
        <div class="nd" style="margin-left:120px;font-size:26px">📝 수업메모.txt</div>
      </div>
    </div>
  </div>`,
  notes:`다 같이 바탕화면에 <b>my-class-app</b> 폴더를 만들어 주세요. 꼭 영문 소문자로, 띄어쓰기 없이 만드셔야 나중에 파이어베이스에 올릴 때 경로 오류가 나지 않습니다.<br>
  그 안에 <b>textbook</b> 폴더를 만들고 단원 PDF나 교과서 사진, 수업 메모를 넣습니다. 자료가 없으신 분은 practice-kit 안의 파일을 복사해 넣으세요.<br>
  마지막으로 그 폴더에서 클로드 코드를 켭니다. 데스크톱 앱이라면 Code 탭에서 폴더를 my-class-app으로 고르시면 되고, 터미널이라면 탐색기에서 my-class-app 폴더를 연 뒤 <b>주소창에 cmd</b>라고 치고 엔터 — 그 폴더에서 터미널이 열립니다. 거기서 <code>claude</code>를 입력하세요.<br>
  [진행 팁] → 키로 1·2·3단계를 하나씩 보여 주며 같이 진행. 바탕화면이 OneDrive 안에 있는 경우가 많으니, 경로가 헷갈리면 "탐색기 주소창에 cmd" 방법을 쓰게 하세요.`
});

DECK.add({
  id:'p3-checkpoint', part:3, minutes:2,
  kicker:'PART 03 · 체크포인트', title:'✋ 체크포인트',
  html:`
  <div class="row fill" style="gap:40px;align-items:center">
    <div style="font-size:240px;line-height:1;flex:none">✋</div>
    <div class="col" style="flex:1;gap:26px">
      <div style="font-size:58px;font-weight:900;line-height:1.3">클로드 코드가 켜지고<br><span class="hl">my-class-app 폴더</span>에 있으면 손!</div>
      <div class="row" style="gap:20px;align-items:center">
        <button class="btn orange" id="p23-t3">⏱️ 3분 타이머 시작</button>
        <span class="muted" style="font-size:24px">아직이면 옆 선생님과 함께 해결해요</span>
      </div>
      <div class="grid-3" style="gap:18px">
        <div class="card" style="padding:22px 24px;font-size:24px"><b>폴더가 맞나?</b><br>클로드에게 <code>지금 폴더 어디야?</code> 라고 물어보기</div>
        <div class="card" style="padding:22px 24px;font-size:24px"><b>claude가 안 켜짐</b><br>데스크톱 앱 <b>Code 탭</b>으로 우회</div>
        <div class="card" style="padding:22px 24px;font-size:24px"><b>권한 질문이 뜸</b><br>내 폴더 작업이면 <b>허용(Yes)</b> 선택</div>
      </div>
    </div>
  </div>`,
  mount(el, api){ el.querySelector('#p23-t3').onclick=()=>api.timer(3); },
  notes:`잠깐 멈추겠습니다. <b>클로드 코드가 켜져 있고, 그 위치가 my-class-app 폴더</b>인 분은 손을 들어 주세요.<br>
  폴더가 맞는지 헷갈리면 클로드에게 그냥 "지금 폴더 어디야?"라고 물어보시면 됩니다. claude 명령이 안 되시면 데스크톱 앱 Code 탭으로 바로 우회하세요. 처음에 "이 폴더의 파일을 믿습니까" 같은 질문이 나오면, 내가 만든 작업 폴더이니 허용하시면 됩니다.<br>
  [진행 팁] <b>3분 타이머</b>를 누르고 자리를 돌며 확인. 손 든 인원이 80% 정도면 넘어가고, 남은 분은 다음 슬라이드(프롬프트 설명)를 듣는 동안 조교·짝이 지원합니다.`
});

DECK.add({
  id:'p3-short', part:3, minutes:1,
  kicker:'PART 03 · 짧은 프롬프트의 기술', title:'프롬프트는 길게 쓰지 마세요 — <em>짧을수록</em> 편합니다',
  subtitle:'자료가 이미 폴더 안에 있으니 핵심만 1~2줄로 던지면 됩니다',
  html:`
  <div class="grid-2 fill">
    <div class="card red" style="display:flex;flex-direction:column;gap:16px">
      <h3>😵 지치는 긴 프롬프트</h3>
      <div style="font-size:21px;line-height:1.45;color:#8a5560;background:#fff;border-radius:14px;padding:16px 20px;max-height:170px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 55%,transparent)">배경색은 #F5F7FC로, 제목은 48px 굵게, 버튼은 둥글게 16px, 여백은 위아래 24px… 그리고 교과서 본문은 다음과 같습니다. "제1장 1절 …(본문 3쪽 전체 붙여넣기)…" 또 퀴즈는 5문제인데 1번은…</div>
      <ul class="list x" style="gap:10px"><li style="font-size:26px">색·글씨 크기까지 일일이 지정</li><li style="font-size:26px">교과서 본문을 채팅창에 통째로 붙여넣기</li><li style="font-size:26px">쓰다가 지쳐서 시작도 전에 포기</li></ul>
    </div>
    <div class="card green frag" style="display:flex;flex-direction:column;gap:16px">
      <h3>😊 오늘 우리가 쓸 짧은 프롬프트</h3>
      <div class="prompt" style="font-size:28px;padding:22px 28px" data-label="1~2줄이면 충분">textbook 폴더 읽고 전자칠판용 수업 웹 만들어줘. 멀티 에이전트로.</div>
      <ul class="list check" style="gap:10px"><li style="font-size:26px">화면 보고 <b>“글씨 키워줘”</b> 한 줄로 수정</li><li style="font-size:26px">짧게 던지고, 결과 보며 <b>대화하듯</b> 다듬기</li></ul>
    </div>
  </div>`,
  notes:`프롬프트를 잘 써야 한다는 부담은 내려놓으세요. 왼쪽처럼 색깔 코드, 글자 크기, 교과서 본문까지 다 쓰다 보면 시작도 전에 지칩니다.<br>
  (→) 오른쪽처럼 <b>자료는 이미 폴더에 있으니</b> "textbook 폴더 읽고 전자칠판용 수업 웹 만들어줘" 한 줄이면 됩니다. 먼저 화면을 띄우고, 눈으로 보면서 "글씨 키워줘", "퀴즈 하나 더" 하고 대화하듯 고치는 게 훨씬 빠릅니다.<br>
  [진행 팁] → 키로 오른쪽 카드를 공개. 1분 안에.`
});

DECK.add({
  id:'p3-three', part:3, minutes:1,
  kicker:'PART 03 · 짧은 프롬프트의 기술', title:'초간단 프롬프트 3요소: <em>재료 · 목표 · 팀</em>',
  subtitle:'이 세 조각만 이어 붙이면 어떤 교과든 바로 돌아갑니다',
  html:`
  <div class="grid-3">
    <div class="card top-orange"><div style="font-size:60px">📚</div><h3>1. 재료 <span class="muted" style="font-size:26px">무엇을 보고?</span></h3><p class="c-orange" style="font-weight:800">“textbook 폴더의 교과서 PDF를 읽고”</p></div>
    <div class="card top-green"><div style="font-size:60px">🎯</div><h3>2. 목표 <span class="muted" style="font-size:26px">무엇을 만들어?</span></h3><p class="c-green" style="font-weight:800">“개념 설명과 퀴즈가 있는 전자칠판 수업 웹을 만들어줘”</p></div>
    <div class="card top-blue"><div style="font-size:60px">👥</div><h3>3. 팀 <span class="muted" style="font-size:26px">어떻게 일해?</span></h3><p class="c-blue" style="font-weight:800">“멀티 에이전트로 역할 나눠서 해줘”</p></div>
  </div>
  <div class="prompt frag" data-label="세 조각을 이으면 → 2줄짜리 프롬프트 완성" style="font-size:31px"><span class="p23-seg-m">textbook 폴더의 교과서 PDF를 읽고</span> <span class="p23-seg-g">개념 설명과 퀴즈가 있는 전자칠판 수업 웹을 만들어줘.</span> <span class="p23-seg-t">멀티 에이전트로 역할 나눠서 해줘.</span></div>`,
  notes:`재료, 목표, 팀. 딱 세 가지만 기억하시면 됩니다. <b>무엇을 보고</b>, <b>무엇을 만들고</b>, <b>어떻게 일할지</b>.<br>
  (→) 이어 붙이면 두 줄이 안 되는 문장 하나가 되고, 이 문장 하나로 멀티 에이전트 팀이 움직입니다. 다음 장에서 선생님 교과로 직접 조립해 보겠습니다.<br>
  [진행 팁] → 키로 합쳐진 프롬프트를 공개.`
});

/* ---------- 프롬프트 조립기 ---------- */
const SUBJ=['국어','영어','수학','과학','사회','역사','도덕','기술가정','정보','음악','미술','체육'];
const MATS=[['pdf','교과서 PDF','교과서 PDF를'],['photo','교과서 사진','교과서 사진을'],['memo','수업 메모','수업 메모를']];
const GOALS=[
  ['quiz','개념 설명+퀴즈','핵심 개념 설명과 퀴즈가 있는 전자칠판 수업 웹을 만들어줘.'],
  ['game','복습 게임','팀 대항 복습 게임 웹을 만들어줘.'],
  ['lab','원리 실험실','값을 바꿔 보며 원리를 탐구하는 실험실 웹을 만들어줘.'],
  ['talk','활동지·토론','모둠 활동지와 토론 질문이 있는 수업 웹을 만들어줘.']
];
const REC={'국어':'talk','영어':'game','수학':'lab','과학':'lab','사회':'quiz','역사':'game','도덕':'talk','기술가정':'lab','정보':'lab','음악':'quiz','미술':'talk','체육':'game'};
function buildPrompt(s){
  const m=MATS.find(x=>x[0]===s.mat)||MATS[0], g=GOALS.find(x=>x[0]===s.goal)||GOALS[0];
  return {m:`textbook 폴더의 ${s.subj} ${m[2]} 읽고`, g:g[2], t:s.team?'멀티 에이전트로 역할 나눠서 해줘.':''};
}

DECK.add({
  id:'p3-builder', part:3, minutes:2,
  kicker:'PART 03 · 직접 해 보기', title:'🧩 내 교과 <em>프롬프트 조립기</em>',
  subtitle:'칩을 골라 보세요. ★는 그 교과에 추천하는 목표 — 짧을수록 좋습니다',
  html:`
  <div class="col" style="gap:16px" id="p23-bld">
    <div class="p23-grp"><div class="lb">교과</div><div class="chips" data-g="subj"></div></div>
    <div class="p23-grp"><div class="lb c-orange">재료</div><div class="chips" data-g="mat"></div></div>
    <div class="p23-grp"><div class="lb c-green">목표</div><div class="chips" data-g="goal"></div></div>
    <div class="p23-grp"><div class="lb c-blue">팀</div><div class="chips" data-g="team"></div></div>
  </div>
  <div class="prompt" id="p23-out" data-label="내 프롬프트 (자동 저장됨)" style="font-size:31px;min-height:190px"><span id="p23-outtx"></span></div>
  <div class="muted" style="font-size:22px;margin-top:-14px" id="p23-len"></div>`,
  mount(el, api){
    const def={subj:'과학',mat:'pdf',goal:'lab',team:true};
    let s=Object.assign({},def,api.store.get('myPrompt',{}));
    const out=el.querySelector('#p23-out'), tx=el.querySelector('#p23-outtx'), len=el.querySelector('#p23-len');
    const G=k=>el.querySelector(`[data-g="${k}"]`);
    const chip=(cls,label,on,fn,rec)=>{ const b=document.createElement('button'); b.className='p23-chip '+cls+(on?' on':''); b.innerHTML=label+(rec?'<span class="rec">★추천</span>':''); b.onclick=fn; return b; };
    const draw=()=>{
      G('subj').innerHTML=''; SUBJ.forEach(x=>G('subj').appendChild(chip('',x,s.subj===x,()=>{ s.subj=x; s.goal=REC[x]||s.goal; draw(); })));
      G('mat').innerHTML=''; MATS.forEach(x=>G('mat').appendChild(chip('mat',x[1],s.mat===x[0],()=>{ s.mat=x[0]; draw(); })));
      G('goal').innerHTML=''; GOALS.forEach(x=>G('goal').appendChild(chip('goal',x[1],s.goal===x[0],()=>{ s.goal=x[0]; draw(); }, REC[s.subj]===x[0])));
      G('team').innerHTML='';
      G('team').appendChild(chip('team','👥 멀티 에이전트 ON',s.team,()=>{ s.team=true; draw(); }));
      G('team').appendChild(chip('team','👤 혼자서 OFF',!s.team,()=>{ s.team=false; draw(); }));
      const seg=buildPrompt(s);
      tx.innerHTML=`<span class="p23-seg-m">${seg.m}</span> <span class="p23-seg-g">${seg.g}</span>${seg.t?` <span class="p23-seg-t">${seg.t}</span>`:''}`;
      const text=[seg.m,seg.g,seg.t].filter(Boolean).join(' ');
      out.dataset.copy=text;
      len.textContent=`글자 수 ${text.length}자 — 이 정도면 충분합니다. 결과를 보고 “글씨 키워줘”처럼 한 줄씩 다듬으세요.`;
      api.store.set('myPrompt',Object.assign({},s,{text}));
    };
    draw();
  },
  notes:`이제 선생님 교과로 직접 조립해 보겠습니다. 교과를 고르면 그 교과에 어울리는 목표에 ★추천이 붙습니다. 재료는 지금 textbook 폴더에 넣은 자료 종류로 고르시고, 팀은 멀티 에이전트를 켜 두세요.<br>
  보시다시피 완성된 프롬프트는 <b>두 줄 남짓</b>입니다. 이게 오늘의 핵심이에요. 짧게 시작하고, 결과를 보며 한 줄씩 다듬습니다.<br>
  선택한 내용은 자동 저장되어, 오후 <b>내 교과 단원 만들기</b> 시간에 다시 꺼내 쓸 수 있습니다. 오른쪽 위 <b>복사</b> 버튼으로 바로 복사됩니다.<br>
  [진행 팁] 청중에게 "무슨 교과세요?" 물어 2~3개 교과로 시연(예: 수학→원리 실험실, 국어→활동지·토론, 체육→복습 게임). 연수생이 각자 PC에서 이 덱을 열 수 있으면 직접 조립해 복사해 가게 하세요.`
});

DECK.add({
  id:'p3-four', part:3, minutes:1,
  kicker:'PART 03 · 오늘 쓸 프롬프트 전부', title:'그대로 따라 치는 <em>단계별 짧은 프롬프트 4종</em>',
  subtitle:'오늘 1~3번을 함께 해 보고, 4번은 추가 과제로 가져갑니다',
  html:`
  <table class="tbl" style="font-size:27px" id="p23-four">
    <thead><tr><th style="width:200px">단계</th><th>초간단 프롬프트 (그대로 입력)</th><th style="width:300px">결과</th><th style="width:120px"></th></tr></thead>
    <tbody>
      <tr><th>1. 분석</th><td class="pick">textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.</td><td>핵심 개념·활동 요약</td><td><button class="p23-copy">복사</button></td></tr>
      <tr><th>2. 코딩</th><td class="pick">이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘. 기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</td><td><code>public/index.html</code> 생성</td><td><button class="p23-copy">복사</button></td></tr>
      <tr><th>3. 업로드</th><td class="pick">public 폴더를 파이어베이스 호스팅에 배포해줘.</td><td>교실용 웹 주소 발급</td><td><button class="p23-copy">복사</button></td></tr>
      <tr><th>4. 추가과제</th><td class="pick" style="background:var(--orange-soft);color:var(--orange)">검증팀 만들어 점검·수정 2회 반복 후 결과 알려줘.</td><td>오류 제거·완성도 UP</td><td><button class="p23-copy">복사</button></td></tr>
    </tbody>
  </table>
  <div class="callout blue"><span class="ci">🧩</span><div>2번 대신 방금 <b>조립기에서 만든 내 프롬프트</b>를 넣어도 됩니다 (앞에 1번 분석 결과가 있으면 더 좋아요)</div></div>`,
  mount(el, api){
    el.querySelectorAll('#p23-four .p23-copy').forEach(b=>{
      b.onclick=()=>{ const t=b.closest('tr').querySelector('td').textContent.trim(); api.copyText(t,b); };
    });
  },
  notes:`오늘 쓰는 프롬프트 전체 목록입니다. 1번 <b>분석</b> — 자료를 읽고 수업 흐름을 짭니다. 2번 <b>코딩</b> — 그 흐름대로 웹을 만듭니다. 3번 <b>업로드</b> — 파이어베이스에 올려 주소를 받습니다. 4번 <b>검증팀 2회 반복</b>은 마지막 시간과 연수 후 추가 과제로 돌려 보세요.<br>
  각 줄 오른쪽 복사 버튼으로 그대로 복사할 수 있습니다. 2번 자리에는 방금 조립기로 만든 내 교과 프롬프트를 넣으셔도 됩니다.<br>
  [진행 팁] 이 표는 PART 4 함께 따라하기에서 그대로 다시 씁니다. 3번 업로드 전에는 Node.js와 파이어베이스 로그인이 필요하다고 한 번 더 상기시키세요.`
});

})();
