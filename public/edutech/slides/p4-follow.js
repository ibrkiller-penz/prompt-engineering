/* PART 4 · 함께 따라하기 (25분) + 휴식 (10분)
   공통 시연 단원: 중1 과학 '물질의 상태 변화' (practice-kit/demo-science/textbook/상태변화.md) */
(function(){
const C = DECK.CONFIG;

/* ---------- 이 파일 전용 CSS (선택자는 모두 p4- 접두어) ---------- */
if(!document.getElementById('p4-style')){
const st=document.createElement('style'); st.id='p4-style';
st.textContent=`
.p4-tree{font-family:var(--mono);font-size:26px;line-height:1.55;white-space:pre;color:var(--ink);margin:0}
.p4-tree b{color:var(--orange)}
.p4-chk{display:flex;align-items:center;gap:16px;padding:13px 20px;border-radius:14px;border:2px solid var(--line);background:#fff;font-size:26px;font-weight:700;cursor:pointer;text-align:left;color:var(--ink);width:100%}
.p4-chk .bx{width:40px;height:40px;border-radius:10px;border:3px solid #b9c3dd;flex:none;display:flex;align-items:center;justify-content:center;font-size:26px;color:#fff}
.p4-chk.on{border-color:var(--green);background:var(--green-soft)}
.p4-chk.on .bx{background:var(--green);border-color:var(--green)}
.p4-sum{font-size:26px;line-height:1.5}
.p4-sum b{color:var(--blue)}
.p4-sum .t{font-size:22px;font-weight:800;color:var(--muted);margin:0 0 4px}
.p4-mini{font-size:24px}

/* 전자칠판 3원칙 모형 */
.p4-mockwrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#e9edf7;border-radius:var(--r);border:1px solid var(--line);overflow:hidden}
.p4-mock{width:760px;height:428px;background:#fff;border-radius:14px;box-shadow:var(--shadow);overflow:hidden;transition:transform .5s,filter .5s;display:flex;flex-direction:column}
.p4-mockwrap.far .p4-mock{transform:scale(.5);filter:blur(1.2px)}
.p4-mock .bad{padding:16px 20px;font-size:13px;line-height:1.45;color:#444;overflow-y:scroll;flex:1}
.p4-mock .bad h5{font-size:17px;margin:0 0 6px}
.p4-mock .bad button{font-size:11px;padding:2px 6px;margin-right:4px}
.p4-mock .good{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:linear-gradient(160deg,#eef4ff,#fff7e6)}
.p4-mock .good h5{font-size:54px;margin:0;font-weight:900;color:var(--navy)}
.p4-mock .good div{display:flex;gap:22px}
.p4-mock .good span{font-size:36px;font-weight:900;padding:22px 34px;border-radius:20px;background:var(--blue);color:#fff}
.p4-mock .good span:nth-child(2){background:var(--green)}.p4-mock .good span:nth-child(3){background:var(--orange)}
.p4-seg{display:flex;gap:10px}
.p4-seg button{font-size:24px;font-weight:800;padding:12px 22px;border-radius:12px;border:2px solid var(--line);background:#fff;cursor:pointer;color:var(--ink-2)}
.p4-seg button.on{background:var(--navy);color:#fff;border-color:var(--navy)}

/* 시뮬레이터 */
.p4-ex{margin-left:auto;background:var(--orange);color:#fff;font-weight:800;border-radius:8px;padding:3px 12px;font-size:17px}
#p4-simBody{font-size:23px;line-height:1.5;white-space:normal}
#p4-simBody .ln{white-space:pre-wrap;min-height:1.5em}
.p4-ag{display:flex;align-items:center;gap:14px;padding:2px 0 2px 28px}
.p4-ag .nm{width:200px;color:#c4b5fd;font-weight:700}
.p4-ag .bar{width:220px;height:14px;border-radius:7px;background:#222b4d;overflow:hidden;flex:none}
.p4-ag .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3b63f0,#5ec8f2)}
.p4-ag.done .bar i{background:#4ade80}
.p4-ag .st{color:#8e9bc6;font-size:21px}
.p4-ag.done .st{color:#4ade80}
.p4-cur::after{content:"▋";color:#7dd3fc;animation:blink 1s infinite}
.p4-stage{display:flex;align-items:center;gap:16px;padding:14px 20px;border-radius:14px;background:#fff;border:2px solid var(--line);font-size:26px;font-weight:700;color:var(--muted);transition:all .3s}
.p4-stage .n{width:44px;height:44px;border-radius:50%;background:#e3e8f4;display:flex;align-items:center;justify-content:center;font-weight:900;flex:none}
.p4-stage.now{border-color:var(--orange);background:var(--orange-soft);color:var(--ink)}
.p4-stage.now .n{background:var(--orange);color:#fff}
.p4-stage.did{color:var(--ink-2)}.p4-stage.did .n{background:var(--green);color:#fff}
.p4-speed{display:flex;gap:10px;align-items:center;font-size:24px;font-weight:800;color:var(--muted)}
.p4-speed button{font-size:22px;font-weight:800;padding:8px 18px;border-radius:10px;border:2px solid var(--line);background:#fff;cursor:pointer}
.p4-speed button.on{background:var(--blue);color:#fff;border-color:var(--blue)}

/* 결과물 미리보기 (가짜 브라우저) */
.p4-browser{display:flex;flex-direction:column;border-radius:18px;overflow:hidden;box-shadow:0 18px 40px rgba(17,26,51,.18);border:1px solid #cfd6e6;background:#fff}
.p4-bbar{display:flex;align-items:center;gap:10px;padding:10px 16px;background:#e7ebf4;font-size:18px;color:#56607a}
.p4-bbar i{width:13px;height:13px;border-radius:50%;background:#ff5f57;display:block}.p4-bbar i:nth-child(2){background:#febc2e}.p4-bbar i:nth-child(3){background:#28c840}
.p4-bbar .url{flex:1;margin-left:10px;background:#fff;border-radius:8px;padding:6px 14px;font-family:var(--mono);font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.p4-app{flex:1;min-height:0;display:flex;flex-direction:column;background:linear-gradient(160deg,#f1f6ff,#fffaf0);padding:16px 22px 18px;gap:14px}
.p4-apphd{display:flex;align-items:center;gap:16px}
.p4-apphd h4{margin:0;font-size:34px;font-weight:900;color:var(--navy);flex:1}
.p4-tab{font-size:24px;font-weight:800;padding:12px 22px;border-radius:14px;border:0;background:#dde5f7;color:var(--ink-2);cursor:pointer}
.p4-tab.on{background:var(--navy);color:#fff}
.p4-pane{flex:1;min-height:0;display:none;gap:18px}
.p4-pane.on{display:flex}
#p4-cv{border-radius:16px;background:#fff;border:3px solid #c9d4ee;flex:none}
.p4-lside{flex:1;display:flex;flex-direction:column;gap:12px;min-width:0}
.p4-state{font-size:54px;font-weight:900;line-height:1.1}
.p4-temp{font-size:30px;font-weight:800;color:var(--ink-2)}
.p4-desc{font-size:22px;line-height:1.5;color:var(--ink-2);background:#fff;border-radius:12px;padding:12px 16px;border:1px solid var(--line)}
.p4-range{width:100%;height:44px;accent-color:var(--orange);cursor:pointer}
.p4-hb{display:flex;gap:10px}
.p4-hb button{flex:1;font-size:24px;font-weight:800;padding:14px 0;border-radius:14px;border:0;cursor:pointer;color:#fff;background:var(--blue)}
.p4-hb button.h{background:var(--orange)}
.p4-trans{font-size:24px;font-weight:900;color:var(--orange);min-height:34px}

/* 뒤집기 카드 */
.p4-flip{perspective:1200px;cursor:pointer;user-select:none}
.p4-flip .in{position:relative;width:100%;height:100%;transition:transform .6s;transform-style:preserve-3d}
.p4-flip.on .in{transform:rotateY(180deg)}
.p4-flip .f,.p4-flip .b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:22px;gap:12px}
.p4-flip .f{background:var(--navy);color:#fff;font-size:28px;font-weight:800;line-height:1.4}
.p4-flip .f small{font-size:20px;color:#9fb2ff;font-weight:700}
.p4-flip .b{transform:rotateY(180deg);background:#fff;border:4px solid var(--orange);color:var(--ink);font-size:22px;line-height:1.45}
.p4-flip .b b{font-size:44px;color:var(--orange);font-weight:900}

/* 기능 갤러리 */
.p4-gcard{background:#fff;border-radius:20px;border:3px solid var(--line);box-shadow:var(--shadow);padding:20px 22px;display:flex;flex-direction:column;gap:12px;cursor:pointer;transition:border-color .2s,transform .2s;min-height:0}
.p4-gcard:hover{border-color:#aebcf0}
.p4-gcard.on{border-color:var(--orange);background:var(--orange-soft);transform:translateY(-3px)}
.p4-gtop{display:flex;align-items:center;gap:12px;font-size:28px;font-weight:900;line-height:1.2}
.p4-gem{font-size:44px}
.p4-gp{position:relative;background:#0f1b3d;color:#eaf0ff;border-radius:14px;padding:14px 16px 52px;font-size:24px;line-height:1.4;font-weight:600;flex:1}
.p4-gp .copy-btn{position:absolute;right:10px;bottom:10px;font-size:18px;padding:6px 14px}
.p4-demo{background:#fff;border-radius:var(--r);border:1px solid var(--line);box-shadow:var(--shadow);padding:24px 26px;display:flex;flex-direction:column;gap:14px;min-height:0;overflow:hidden}
.p4-demo h3{margin:0;font-size:32px;font-weight:900}
.p4-dstage{flex:1;min-height:0;border-radius:16px;background:#f3f6fd;border:2px dashed #c9d4ee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;position:relative;overflow:hidden;padding:16px}
.p4-big{font-size:110px;font-weight:900;font-variant-numeric:tabular-nums;line-height:1;color:var(--navy)}
.p4-teams{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:100%}
.p4-team{border-radius:16px;padding:14px 6px;text-align:center;color:#fff;font-weight:900;font-size:22px}
.p4-team .sc{font-size:56px;line-height:1.1;display:block}
.p4-team button{margin-top:8px;font-size:22px;font-weight:900;border:0;border-radius:10px;padding:10px 0;width:90%;cursor:pointer;background:rgba(255,255,255,.9)}
.p4-conf{position:absolute;width:14px;height:20px;border-radius:3px;left:50%;top:45%;animation:p4conf 1.2s ease-out forwards;pointer-events:none}
@keyframes p4conf{from{transform:translate(0,0) rotate(0);opacity:1}to{transform:translate(var(--dx),var(--dy)) rotate(600deg);opacity:0}}
.p4-ink{background:#fff;border-radius:12px;border:2px solid var(--line);touch-action:none;cursor:crosshair}
.p4-dot{width:44px;height:44px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px #c9d4ee;cursor:pointer}
.p4-dot.on{box-shadow:0 0 0 4px var(--ink)}
.p4-balloon{border-radius:50% 50% 48% 48%;background:radial-gradient(circle at 35% 30%,#ffb08a,#f2652f);transition:width .25s,height .25s;position:relative}
.p4-balloon::after{content:"";position:absolute;left:50%;bottom:-36px;width:3px;height:36px;background:#888}

/* 말하듯 고치기 */
.p4-cmp{display:flex;align-items:center;gap:16px;width:100%;text-align:left;font-size:27px;font-weight:800;padding:16px 22px;border-radius:16px;border:3px solid var(--line);background:#fff;cursor:pointer;color:var(--ink)}
.p4-cmp .e{font-size:38px}
.p4-cmp.on{border-color:var(--orange);background:var(--orange-soft)}
.p4-ba{flex:1;min-height:0;display:grid;grid-template-columns:1fr 70px 1fr;align-items:stretch}
.p4-ba .arrow{display:flex;align-items:center;justify-content:center;font-size:56px;color:var(--orange);font-weight:900}
.p4-scr{display:flex;flex-direction:column;border-radius:16px;overflow:hidden;border:2px solid var(--line);background:#fff;min-height:0}
.p4-scr .lb{font-size:22px;font-weight:900;padding:8px 16px;background:#eef1f8;color:var(--muted)}
.p4-scr.after .lb{background:var(--green-soft);color:var(--green)}
.p4-scr .bd{flex:1;min-height:0;padding:18px 20px;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:12px}

/* 함께 실습 · 막혔을 때 */
.p4-do{display:flex;align-items:center;gap:20px;padding:16px 22px;border-radius:16px;background:#fff;border:2px solid var(--line);cursor:pointer;text-align:left;width:100%;color:var(--ink)}
.p4-do .n{width:56px;height:56px;border-radius:50%;background:var(--blue);color:#fff;font-weight:900;font-size:28px;display:flex;align-items:center;justify-content:center;flex:none}
.p4-do h3{margin:0;font-size:29px;font-weight:900}
.p4-do p{margin:2px 0 0;font-size:23px;color:var(--ink-2);line-height:1.35}
.p4-do.on{background:var(--green-soft);border-color:var(--green)}
.p4-do.on .n{background:var(--green)}
.p4-help{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.p4-help button{font-size:24px;font-weight:800;padding:14px 16px;border-radius:14px;border:2px solid var(--line);background:#fff;cursor:pointer;text-align:left;color:var(--ink);display:flex;gap:10px;align-items:center}
.p4-help button.on{border-color:var(--red);background:var(--red-soft)}
.p4-ans{flex:1;min-height:0;font-size:26px;line-height:1.5}
.p4-ans h3{font-size:32px;margin:0 0 10px}
.p4-ans .prompt{font-size:26px;padding:20px 26px;margin-top:12px}
.p4-hands{display:flex;align-items:center;gap:16px}

/* 휴식 */
.p4-brk{font-size:250px;font-weight:900;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.p4-brk.go{color:var(--yellow)}
`;
document.head.appendChild(st);
}

/* 공통 도우미 */
const noSwipe = el => { if(el) el.addEventListener('touchstart', e=>e.stopPropagation(), {passive:true}); };
const sleepFactory = (isAlive, getSpeed) => ms => new Promise((res,rej)=>setTimeout(()=>isAlive()?res():rej('stop'), ms/getSpeed()));

/* =====================================================================
   1. 섹션 표지
   ===================================================================== */
DECK.add({
  id:'p4-section', part:4, layout:'dark', raw:true, minutes:1,
  title:'04 함께 따라하기',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="section-num">04</div>
    <div class="kicker">PART 04 · 함께 따라하기 · 25분</div>
    <div class="section-title">한 단원을 <span style="color:var(--yellow)">다 같이</span><br>전자칠판 수업자료로 만들기</div>
    <div class="subtitle" style="font-size:34px;margin-top:26px">공통 단원 <b style="color:#fff">중1 과학 ‘물질의 상태 변화’</b> — 강사 화면을 보며 한 단계씩 똑같이 따라 합니다</div>
    <div style="display:flex;gap:16px;margin-top:44px;flex-wrap:wrap">
      ${['① 교과서 읽히기','② 멀티 에이전트 코딩','③ 브라우저로 열기','④ 말하듯 고치기'].map(t=>`<span class="badge dark" style="font-size:28px;padding:12px 26px;background:rgba(255,255,255,.12)">${t}</span>`).join('')}
    </div>
  </div>`,
  notes:`이제 본격적으로 손을 움직이는 시간입니다. 휴식 뒤에는 선생님 교과의 단원을 직접 만드실 텐데, 그 전에 <b>모두 같은 단원 하나</b>로 처음부터 끝까지 한 바퀴 돌아보겠습니다.<br>
  공통 단원은 중학교 1학년 과학 ‘물질의 상태 변화’입니다. 과학 선생님이 아니셔도 괜찮습니다. 오늘 배우는 건 과학 내용이 아니라 <b>“교과서를 넣고 → 짧게 시키고 → 띄워 보고 → 말로 고치는”</b> 순서입니다.<br>
  [진행 팁] 실습 키트의 <code>demo-science/textbook/상태변화.md</code>를 각자 <code>my-class-app/textbook/</code>에 복사해 두었는지 손으로 확인하고 시작하세요. 아직인 분이 많으면 1분 드립니다.`
});

/* =====================================================================
   2. [따라하기 1] 교과서 읽히고 수업 뼈대 확인
   ===================================================================== */
DECK.add({
  id:'p4-step1', part:4, minutes:3,
  kicker:'PART 04 · 따라하기 1', title:'교과서 읽히고 <em>수업 뼈대</em> 확인하기',
  subtitle:'바로 코딩하기 전에, AI가 교과서를 제대로 읽었는지 교사의 눈으로 30초만 봅니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="col" style="flex:1;min-width:0;gap:22px">
      <div class="card soft" style="padding:22px 30px">
        <div class="p4-tree">📁 my-class-app   <b>← 여기서 클로드 코드 실행</b>
 └ 📁 textbook
     └ 📄 상태변화.md</div>
      </div>
      <div class="prompt" data-label="따라하기 1 · 그대로 입력">textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.</div>
      <div class="prompt" data-label="빠진 게 보이면 한 줄 보완 (예시)" style="font-size:28px;background:#24345f">정리 단계에 OX 퀴즈 3문제 넣어줘.</div>
      <div class="row" style="gap:16px;align-items:center">
        <button class="btn orange" id="p4-s1t">⏱ 2분 타이머</button>
        <span class="muted" style="font-size:24px">답이 나오면 오른쪽처럼 확인</span>
      </div>
    </div>
    <div class="card" style="flex:1.1;min-width:0;display:flex;flex-direction:column;gap:14px;padding:26px 30px">
      <div class="row" style="gap:12px;align-items:center"><span class="badge orange">AI 답변 예시</span><span class="muted" style="font-size:22px">실제 답은 조금씩 달라요</span></div>
      <div class="p4-sum">
        <div class="t">핵심 개념</div>
        <div>· 고체·액체·기체의 <b>입자 배열</b>과 <b>입자 운동</b></div>
        <div>· 상태 변화 <b>융해·응고·기화·액화·승화</b></div>
        <div>· 상태가 변해도 <b>질량은 그대로</b>, 부피는 변함</div>
      </div>
      <div class="p4-sum">
        <div class="t">1차시 흐름 (45분)</div>
        <div>도입 5′ 드라이아이스 질문 → 전개 30′ 입자 모형·상태 변화 카드 → 정리 10′ 확인 퀴즈</div>
      </div>
      <div style="font-size:22px;font-weight:800;color:var(--muted);margin-top:4px">👀 교사의 눈으로 체크 (눌러서 표시)</div>
      <div class="col" style="gap:10px" id="p4-s1chk">
        <button class="p4-chk"><span class="bx"></span>용어가 우리 교과서와 같다</button>
        <button class="p4-chk"><span class="bx"></span>우리 학년 수준에 맞다</button>
        <button class="p4-chk"><span class="bx"></span>도입–전개–정리가 자연스럽다</button>
      </div>
      <div id="p4-s1ok" style="font-size:26px;font-weight:900;color:var(--green);min-height:36px"></div>
    </div>
  </div>`,
  mount(el, api){
    el.querySelector('#p4-s1t').onclick=()=>{ api.timer(2); api.toast('2분 — 프롬프트 입력하고 답을 기다려 주세요'); };
    const box=el.querySelector('#p4-s1chk'), ok=el.querySelector('#p4-s1ok');
    const upd=()=>{ const n=box.querySelectorAll('.on').length; ok.textContent = n===3 ? '✅ 통과! 바로 코딩으로 넘어갑니다' : n ? `${n}/3 확인` : ''; };
    box.querySelectorAll('.p4-chk').forEach(b=>{ b.onclick=()=>{ b.classList.toggle('on'); b.querySelector('.bx').textContent=b.classList.contains('on')?'✓':''; upd(); }; });
  },
  notes:`첫 번째 프롬프트입니다. 클로드 코드를 <b>my-class-app 폴더에서</b> 열었는지 먼저 확인하세요. 데스크톱 앱이면 Code 탭에서 폴더를 이 폴더로 고르시고, 터미널이면 이 폴더에서 <code>claude</code>를 실행합니다.<br>
  왼쪽 프롬프트를 복사해서 그대로 붙여넣고 엔터를 누르세요. “textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.”<br>
  답이 나오면 <b>교사의 눈으로 딱 30초</b>만 보세요. 용어가 우리 교과서와 같은지, 학년 수준에 맞는지, 흐름이 자연스러운지. 빠진 게 보이면 아래처럼 “정리 단계에 OX 퀴즈 3문제 넣어줘” 한 줄만 더 하시면 됩니다.<br>
  AI가 교과서를 잘못 읽으면 그 위에 만든 화면도 다 틀립니다. 그래서 코딩 전에 이 확인 한 번이 가장 중요합니다.<br>
  [진행 팁] ‘2분 타이머’를 누르고 강사 화면에서도 같이 입력해 실제 답을 보여 주세요. 오른쪽 체크 3개를 강사가 직접 눌러 가며 “이렇게 보시면 됩니다” 하고 시범을 보이면 좋습니다. 폴더를 잘못 열어 “파일을 찾을 수 없다”는 답이 나오는 분이 꼭 있습니다 → 마지막 ‘막혔을 때’ 슬라이드 참고. ‘용어 체크’ 예시로 좋은 것: 기체→고체 변화를 2022 개정 교과서에 따라 ‘승화’ 대신 ‘증착’으로 쓰기도 하니, 우리 교과서 용어로 맞추라고 한 줄 고치는 모습을 보여 주세요.`
});

/* =====================================================================
   3. 전자칠판 3원칙 (노트북용 ↔ 전자칠판용 비교)
   ===================================================================== */
DECK.add({
  id:'p4-board', part:4, minutes:2,
  kicker:'PART 04 · 만들기 전에', title:'전자칠판용 수업자료, <em>딱 3가지</em>만 챙기세요',
  subtitle:'노트북 화면이 아니라 교실 맨 뒷자리 학생 기준으로 만듭니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="col" style="flex:1;min-width:0;gap:18px">
      <div class="step" style="padding:20px 26px"><div class="num">1</div><div><h3>16:9 한 화면</h3><p>스크롤 없이 한 활동이 한 화면에 쏙</p></div></div>
      <div class="step" style="padding:20px 26px"><div class="num">2</div><div><h3>시원한 큰 글씨</h3><p>교실 맨 뒤에서도 또렷하게</p></div></div>
      <div class="step" style="padding:20px 26px"><div class="num">3</div><div><h3>큼직한 터치 버튼</h3><p>손가락으로 눌러도 빗나가지 않게</p></div></div>
      <div class="prompt" data-label="이 한 마디만 넣으면 됩니다" style="font-size:29px">전자칠판용이라 글씨 크고 버튼 큼직하게, 스크롤 없게 만들어줘.</div>
    </div>
    <div class="col" style="flex:1.15;min-width:0;gap:16px">
      <div class="row" style="gap:12px;align-items:center;justify-content:space-between">
        <div class="p4-seg" id="p4-bdMode"><button data-m="bad">💻 노트북용</button><button data-m="good" class="on">🖥️ 전자칠판용</button></div>
        <div class="p4-seg"><button id="p4-bdFar">👀 맨 뒷자리에서 보기</button></div>
      </div>
      <div class="p4-mockwrap" id="p4-bdWrap">
        <div class="p4-mock" id="p4-bdMock"></div>
      </div>
    </div>
  </div>`,
  mount(el){
    const mock=el.querySelector('#p4-bdMock'), wrap=el.querySelector('#p4-bdWrap'), seg=el.querySelector('#p4-bdMode');
    const views={
      bad:`<div class="bad"><h5>물질의 상태 변화 — 1차시 학습지</h5>물질은 고체, 액체, 기체의 세 가지 상태로 존재한다. 고체는 입자 배열이 매우 규칙적이고 입자 사이의 거리가 가까우며 제자리에서 진동한다. 액체는 고체보다 배열이 불규칙하고 입자가 비교적 자유롭게 위치를 바꾼다. 기체는 입자 사이의 거리가 매우 멀고 사방으로 활발하게 운동한다.<br><br>상태 변화의 종류: 융해(고체→액체), 응고(액체→고체), 기화(액체→기체), 액화(기체→액체), 승화(고체↔기체). 상태가 변해도 입자의 종류와 수는 변하지 않으므로 질량은 일정하다. 하지만 입자 사이의 거리가 달라지므로 부피는 변한다. 물은 예외적으로 얼 때 부피가 커진다.<br><br>문제 1. 얼음이 녹는 변화는? <button>정답</button> 문제 2. 서리가 생기는 변화는? <button>정답</button> 문제 3. 질량은 변하는가? <button>정답</button><br><br>열에너지를 흡수하는 변화: 융해, 기화, 승화(고체→기체). 열에너지를 방출하는 변화: 응고, 액화, 승화(기체→고체).</div>`,
      good:`<div class="good"><h5>얼음이 녹으면 입자는?</h5><div><span>고체</span><span>액체</span><span>기체</span></div></div>`
    };
    const show=m=>{ mock.innerHTML=views[m]; seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===m)); };
    seg.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.m));
    const far=el.querySelector('#p4-bdFar');
    far.onclick=()=>{ wrap.classList.toggle('far'); far.classList.toggle('on',wrap.classList.contains('far')); };
    wrap.classList.remove('far'); far.classList.remove('on'); show('good');
  },
  notes:`코딩을 시키기 전에 하나만 기억하세요. 우리가 만드는 건 노트북용이 아니라 <b>전자칠판용</b>입니다. 기준은 교실 맨 뒷자리 학생입니다.<br>
  오른쪽에서 ‘노트북용’을 눌러 보겠습니다. 내용은 알차지만 글씨가 작고, 스크롤해야 하고, 버튼은 손가락으로 누르기 어렵습니다. 이제 ‘맨 뒷자리에서 보기’를 눌러 보세요. … 거의 안 보이죠? ‘전자칠판용’으로 바꾸면 멀리서도 한눈에 들어옵니다.<br>
  어렵게 설명할 필요 없이 <b>“전자칠판용이라 글씨 크고 버튼 큼직하게, 스크롤 없게”</b> 이 한 마디만 넣으면 AI가 알아서 맞춰 줍니다. 다음 장의 프롬프트에 이미 들어 있습니다.<br>
  [진행 팁] 노트북용 → 맨 뒷자리 보기 → 전자칠판용 순서로 직접 눌러 보이면 설명이 필요 없습니다. 1~2분이면 충분합니다.`
});

/* =====================================================================
   4. [따라하기 2] 멀티 에이전트 코딩 프롬프트
   ===================================================================== */
DECK.add({
  id:'p4-step2', part:4, minutes:2,
  kicker:'PART 04 · 따라하기 2', title:'짧은 한 줄로 <em>멀티 에이전트 코딩</em> 가동',
  subtitle:'처음부터 public 폴더에 저장하게 하면, 나중에 파이어베이스 업로드가 아주 쉬워집니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="col" style="flex:1.25;min-width:0;gap:20px">
      <div class="prompt" data-label="따라하기 2 · 멀티 에이전트 제작 주문 (그대로 입력)" style="font-size:31px">이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘.
기획·디자인·개발 서브에이전트로 나눠 작업하고
public/index.html에 저장해.
글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</div>
      <div class="callout blue"><span class="ci">🔐</span><div>“파일을 만들어도 될까요?”처럼 <b>허락을 물으면 ‘예(허용)’</b>를 고르세요. 내 컴퓨터에 파일을 쓰기 전에 묻는 안전장치입니다.</div></div>
      <div class="callout"><span class="ci">⏳</span><div>보통 <b>3~5분</b> 걸립니다. 기다리는 동안 다음 화면에서 무슨 일이 벌어지는지 구경해요.</div></div>
    </div>
    <div class="card navy" style="flex:1;min-width:0;display:flex;flex-direction:column;gap:18px;padding:30px 32px">
      <div style="font-size:26px;color:#9fb2ff;font-weight:800">클로드 코드 안에서 벌어지는 일</div>
      <div class="frag" style="display:flex;gap:18px;align-items:center"><span style="font-size:50px">🧭</span><div><b style="font-size:30px;color:var(--yellow)">기획 에이전트</b><div style="font-size:25px;color:#dbe3ff">도입·전개·정리 화면과 퀴즈 구성</div></div></div>
      <div class="frag" style="display:flex;gap:18px;align-items:center"><span style="font-size:50px">🎨</span><div><b style="font-size:30px;color:var(--yellow)">디자인 에이전트</b><div style="font-size:25px;color:#dbe3ff">16:9 · 큰 글씨 · 터치 레이아웃 설계</div></div></div>
      <div class="frag" style="display:flex;gap:18px;align-items:center"><span style="font-size:50px">🛠️</span><div><b style="font-size:30px;color:var(--yellow)">개발 에이전트</b><div style="font-size:25px;color:#dbe3ff">public/index.html 파일 작성</div></div></div>
      <div class="frag" style="margin-top:auto;background:rgba(255,255,255,.1);border-radius:16px;padding:16px 20px;font-size:25px;line-height:1.45">📂 <b style="color:var(--sky)">public</b> 폴더 = 인터넷에 올릴 상자<br><span style="color:#c5d0f0">파이어베이스는 이 폴더를 통째로 올립니다</span></div>
    </div>
  </div>`,
  notes:`이제 진짜 코딩입니다. 왼쪽 프롬프트를 복사해서 그대로 붙여넣고 엔터를 눌러 주세요!<br>
  “이 흐름대로”라는 말은 방금 AI가 짜 준 수업 흐름을 가리킵니다. 그래서 따라하기 1을 한 같은 대화창에서 이어서 입력하셔야 합니다.<br>
  → 키를 누르며 오른쪽을 보겠습니다. 클로드 코드는 이 일을 <b>기획, 디자인, 개발</b> 세 서브에이전트에게 나눠 맡깁니다. 서브에이전트는 클로드 코드의 기본 기능이라 따로 설치할 것이 없습니다.<br>
  그리고 결과를 <b>public 폴더</b>에 저장하게 했습니다. 이 public 폴더가 나중에 파이어베이스에 통째로 올라가는 상자입니다. 처음부터 여기에 만들어 두면 업로드 때 옮길 필요가 없습니다.<br>
  중간에 “파일을 만들어도 될까요?” 하고 물으면 예(허용)를 고르시면 됩니다.<br>
  [진행 팁] 모두 엔터를 누른 것을 확인한 뒤 바로 다음 장(시뮬레이터)으로 넘어가 기다리는 시간을 채우세요. 오래 걸리는 분이 있어도 정상입니다.`
});

/* =====================================================================
   5. Claude Code 실행 시뮬레이터 (예시 화면)
   ===================================================================== */
DECK.add({
  id:'p4-sim', part:4, minutes:3,
  kicker:'PART 04 · 기다리는 동안', title:'엔터를 누르면 <em>이런 일</em>이 벌어집니다',
  subtitle:'예시 화면입니다 — 실제 문구·순서·걸리는 시간은 매번 조금씩 다릅니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="term" style="flex:1.8;min-width:0">
      <div class="term-bar"><i></i><i></i><i></i><span style="margin-left:10px">my-class-app — Claude Code</span><span class="p4-ex">예시 화면</span></div>
      <div class="term-body" id="p4-simBody"></div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="row" style="gap:14px">
        <button class="btn" id="p4-simPlay" style="flex:1">▶ 재생</button>
        <button class="btn ghost" id="p4-simReset">↺ 처음</button>
      </div>
      <div class="p4-speed" id="p4-simSpeed">속도 <button data-s="1" class="on">1×</button><button data-s="2">2×</button><button data-s="4">4×</button></div>
      <div class="col" style="gap:10px" id="p4-simStages">
        <div class="p4-stage"><span class="n">1</span>프롬프트 입력</div>
        <div class="p4-stage"><span class="n">2</span>교과서 파일 읽기</div>
        <div class="p4-stage"><span class="n">3</span>서브에이전트 3명 작업</div>
        <div class="p4-stage"><span class="n">4</span>public/index.html 저장</div>
        <div class="p4-stage"><span class="n">5</span>완료 → 브라우저로 열기</div>
      </div>
      <div class="callout blue" style="font-size:24px;padding:18px 22px;margin-top:auto"><span class="ci" style="font-size:36px">⏱️</span><div>실제로는 <b>3~5분</b>. 이 화면은 1분 남짓으로 줄였습니다.</div></div>
    </div>
  </div>`,
  mount(el){
    const body=el.querySelector('#p4-simBody'), play=el.querySelector('#p4-simPlay');
    const stages=[...el.querySelectorAll('#p4-simStages .p4-stage')];
    let tok=0, speed=1, running=false;
    const PROMPT='이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘. 기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.';
    el.querySelectorAll('#p4-simSpeed button').forEach(b=>b.onclick=()=>{ speed=+b.dataset.s; el.querySelectorAll('#p4-simSpeed button').forEach(x=>x.classList.toggle('on',x===b)); });
    const setStage=k=>stages.forEach((s,i)=>{ s.classList.toggle('now',i===k); s.classList.toggle('did',i<k); });
    const line=(html,cls)=>{ const d=document.createElement('div'); d.className='ln'+(cls?' '+cls:''); d.innerHTML=html; body.appendChild(d); body.scrollTop=body.scrollHeight; return d; };
    function reset(){
      tok++; running=false; body.innerHTML=''; setStage(-1);
      play.textContent='▶ 재생'; play.disabled=false;
      line('<span class="dim">Claude Code · 작업 폴더: Desktop\\my-class-app</span>');
      line('<span class="dim">(앞에서 받은 “1차시 수업 흐름” 답변이 위에 있다고 생각해 주세요)</span>');
      line('');
      line('<span class="cmd">&gt;</span> <span class="p4-cur"></span>');
    }
    async function run(){
      const my=++tok; running=true; play.textContent='재생 중…'; play.disabled=true;
      const w=sleepFactory(()=>my===tok, ()=>speed);
      body.innerHTML=''; setStage(0);
      line('<span class="dim">Claude Code · 작업 폴더: Desktop\\my-class-app</span>'); line('');
      try{
        const inp=line('<span class="cmd">&gt;</span> <span class="you"></span><span class="p4-cur"></span>');
        const you=inp.querySelector('.you');
        for(const ch of PROMPT){ you.textContent+=ch; await w(32); }
        await w(500); inp.querySelector('.p4-cur').remove(); line('');
        setStage(1);
        line('<span class="ok">●</span> 먼저 교과서 자료를 확인하겠습니다.'); await w(900);
        line('  <span class="cmd">Read</span> textbook/상태변화.md <span class="dim">(80줄)</span>'); await w(1100);
        line('<span class="ok">●</span> 학습 목표 4개, 상태 변화 6가지, 확인 문제 5개를 찾았습니다.'); await w(900);
        line('  작업을 서브에이전트 셋으로 나눕니다.'); await w(800);
        setStage(2);
        const ag=line('','ag');
        ag.innerHTML=[['🧭 기획','교과서 → 화면 5장 흐름'],['🎨 디자인','16:9 · 큰 글씨 · 큰 버튼'],['🛠️ 개발','대기 중 (기획안 기다림)']]
          .map(([n,s])=>`<div class="p4-ag"><span class="nm">${n}</span><span class="bar"><i></i></span><span class="st">${s}</span></div>`).join('');
        const rows=[...ag.querySelectorAll('.p4-ag')];
        const setRow=(r,p,txt)=>{ rows[r].querySelector('i').style.width=p+'%'; if(txt) rows[r].querySelector('.st').textContent=txt; if(p>=100) rows[r].classList.add('done'); };
        let asked=false;
        for(let i=0;i<=60;i++){
          const pl=Math.min(100,i*4), ds=Math.min(100,Math.round(i*3.2)), dv=i>25?Math.min(100,(i-25)*3):0;
          setRow(0,pl, pl>=100?'완료 ✓ 화면 5장 구성':null);
          setRow(1,ds, ds>=100?'완료 ✓ 글씨 32px↑ · 버튼 80px↑':null);
          if(i===26) setRow(2,dv,'public/index.html 작성 중…');
          setRow(2,dv, dv>=100?'완료 ✓':null);
          if(i===26){ line('  <span class="dim">기획안·디자인 규칙을 개발 에이전트에게 넘깁니다</span>'); }
          if(dv>=60 && !asked){
            asked=true; setStage(3);
            const q=line('<span class="warn">?</span> public/index.html 파일을 새로 만들어도 될까요?  <span class="dim">[예 / 아니오]</span>');
            await w(1300); q.innerHTML+='  <span class="you">→ 예</span>'; await w(500);
            line('  <span class="cmd">Write</span> public/index.html <span class="ok">(+640줄)</span>');
          }
          await w(110);
        }
        await w(500); setStage(4);
        line('');
        line('<span class="ok">●</span> 완성했습니다! <b>public/index.html</b> 을 브라우저로 열어 확인해 보세요.'); await w(700);
        line('  · 화면 5장: 도입 질문 → 입자 모형 → 상태 변화 카드 → 열 분류 게임 → 정리 퀴즈'); await w(600);
        line('  · 온도 슬라이더로 입자 운동 바뀜 · 정답 뒤집기 카드 · 큰 터치 버튼'); await w(600);
        line('  · F11 전체화면으로 보면 전자칠판과 같은 느낌입니다.'); await w(400);
        line(''); line('<span class="cmd">&gt;</span> <span class="p4-cur"></span>');
        stages.forEach(s=>{s.classList.remove('now');s.classList.add('did');});
        play.textContent='▶ 다시 재생'; play.disabled=false; running=false;
      }catch(e){ /* 멈춤 */ }
    }
    play.onclick=()=>{ if(!running) run(); };
    el.querySelector('#p4-simReset').onclick=reset;
    reset();
    return ()=>{ tok++; };
  },
  notes:`지금 선생님들 화면에서 실제로 벌어지고 있는 일을 천천히 보여 드리겠습니다. ‘재생’을 눌러 주세요. <b>예시 화면</b>이라 실제 문구와 순서는 조금씩 다릅니다.<br>
  ① 프롬프트를 입력하면 ② 클로드 코드가 먼저 <b>textbook 폴더의 교과서 파일을 읽습니다</b>. ③ 그다음 일을 셋으로 나눠 기획·디자인 에이전트가 먼저 일하고, 기획안이 나오면 개발 에이전트가 이어받습니다. 실제 회사에서 기획팀·디자인팀·개발팀이 일하는 모습과 같습니다.<br>
  ④ 파일을 쓰기 전에 “만들어도 될까요?” 하고 묻습니다. 예를 누르면 public/index.html이 생깁니다. ⑤ 완성되면 브라우저로 열어 보라고 알려 줍니다.<br>
  [진행 팁] 선생님들 실제 화면이 아직 돌아가는 동안 이 시뮬레이터를 2× 속도로 틀어 두면 기다림이 덜 지루합니다. 실제 진행 화면이 시뮬레이터와 다르게 보여도 정상이라고 꼭 말해 주세요. 10분 넘게 멈춰 있으면 ‘막혔을 때’ 슬라이드의 해결법을 안내합니다.`
});

/* =====================================================================
   6. 결과물 미리보기 — 실제로 동작하는 미니 전자칠판 수업
   ===================================================================== */
DECK.add({
  id:'p4-preview', part:4, minutes:3,
  kicker:'PART 04 · 결과물 미리보기', title:'이런 수업자료가 <em>내 손에</em> 들어옵니다',
  subtitle:'눌러 보세요 — 아래는 같은 프롬프트로 만든 결과물을 줄여서 옮긴 예시입니다',
  html:`
  <div class="row fill" style="gap:28px">
    <div class="p4-browser" style="flex:2.05;min-width:0">
      <div class="p4-bbar"><i></i><i></i><i></i><span class="url">file:///C:/Users/.../Desktop/my-class-app/public/index.html</span></div>
      <div class="p4-app">
        <div class="p4-apphd"><h4>🧊 물질의 상태 변화</h4>
          <button class="p4-tab on" data-p="0">① 입자 실험실</button><button class="p4-tab" data-p="1">② 정답 카드 퀴즈</button></div>
        <div class="p4-pane on" data-p="0">
          <canvas id="p4-cv" width="640" height="452"></canvas>
          <div class="p4-lside">
            <div class="p4-state" id="p4-lState">고체</div>
            <div class="p4-temp" id="p4-lTemp">-20 ℃ · 물(얼음)</div>
            <input type="range" class="p4-range" id="p4-lRange" min="-40" max="140" step="1" value="-20">
            <div class="p4-hb"><button id="p4-lCold">❄️ 냉각</button><button class="h" id="p4-lHot">🔥 가열</button></div>
            <div class="p4-trans" id="p4-lTrans"></div>
            <div class="p4-desc" id="p4-lDesc"></div>
          </div>
        </div>
        <div class="p4-pane" data-p="1" style="gap:18px">
          ${[['얼음이 녹아 물이 되는<br>상태 변화는?','융해','고체 → 액체<br>열에너지 흡수'],
             ['차가운 컵 표면에<br>물방울이 맺히는 까닭은?','액화','공기 중 수증기 → 물<br>열에너지 방출'],
             ['상태가 변해도<br>변하지 않는 것은?','질량','입자의 종류와 수가 그대로<br>(부피는 변해요)']]
            .map(([q,a,e],i)=>`<div class="p4-flip" style="flex:1"><div class="in"><div class="f"><small>문제 ${i+1} · 눌러서 정답</small>${q}</div><div class="b"><b>${a}</b>${e}</div></div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="card" style="padding:24px 28px">
        <div style="font-size:24px;font-weight:800;color:var(--muted);margin-bottom:8px">해 볼 것</div>
        <ul class="list check" style="gap:10px"><li style="font-size:26px">슬라이더나 🔥❄️ 버튼으로 온도 바꾸기</li><li style="font-size:26px">0 ℃, 100 ℃를 지날 때 입자 변화 보기</li><li style="font-size:26px">② 탭에서 카드 눌러 정답 공개</li></ul>
      </div>
      <div class="callout" style="font-size:25px;padding:20px 24px"><span class="ci" style="font-size:38px">🎲</span><div>같은 프롬프트라도 <b>결과는 매번 달라요</b>. 옆 선생님 화면과 비교해 보세요!</div></div>
      <div class="callout blue" style="font-size:25px;padding:20px 24px"><span class="ci" style="font-size:38px">💡</span><div>입자 수는 계속 <b>36개 그대로</b> — “질량 보존”을 화면으로 보여 줄 수 있어요.</div></div>
    </div>
  </div>`,
  mount(el){
    // 탭
    const tabs=[...el.querySelectorAll('.p4-tab')], panes=[...el.querySelectorAll('.p4-pane')];
    tabs.forEach(t=>t.onclick=()=>{ tabs.forEach(x=>x.classList.toggle('on',x===t)); panes.forEach(p=>p.classList.toggle('on',p.dataset.p===t.dataset.p)); });
    el.querySelectorAll('.p4-flip').forEach(c=>{ c.classList.remove('on'); c.onclick=()=>c.classList.toggle('on'); });
    // 입자 실험실
    const cv=el.querySelector('#p4-cv'), ctx=cv.getContext('2d'), W=cv.width, H=cv.height;
    const rng=el.querySelector('#p4-lRange'); noSwipe(rng); noSwipe(cv);
    const N=36, R=15, COLS=6, GAP=2*R+3;
    const x0=(W-(COLS-1)*GAP)/2, y0=H-R-10-5*GAP;
    const lat=[...Array(N)].map((_,i)=>({x:x0+(i%COLS)*GAP, y:y0+Math.floor(i/COLS)*GAP}));
    const P=lat.map(l=>({x:l.x,y:l.y,vx:0,vy:0}));
    let T=+rng.value, prevS=null, raf=0, transH=0;
    const NAMES=['고체','액체','기체'], SUB=['물(얼음)','물','물(수증기)'], COL=['#2b8ed8','#2547d0','#f2652f'];
    const DESC=['입자 배열 <b>매우 규칙적</b><br>제자리에서 <b>진동</b><br>모양·부피 일정',
                '배열이 <b>조금 불규칙</b><br>서로 <b>위치를 바꾸며</b> 움직임<br>모양은 그릇 따라, 부피 일정',
                '배열이 <b>매우 불규칙</b><br>사방으로 <b>활발히</b> 운동<br>그릇을 가득 채움'];
    const TR={'01':'융해 (열 흡수) 🔥','10':'응고 (열 방출) ❄️','12':'기화 (열 흡수) 🔥','21':'액화 (열 방출) ❄️','02':'융해 → 기화 🔥','20':'액화 → 응고 ❄️'};
    const stOf=t=>t<0?0:t<=100?1:2;
    const lState=el.querySelector('#p4-lState'), lTemp=el.querySelector('#p4-lTemp'), lDesc=el.querySelector('#p4-lDesc'), lTrans=el.querySelector('#p4-lTrans');
    function setT(v){
      T=Math.max(-40,Math.min(140,v)); rng.value=T;
      const s=stOf(T);
      lState.textContent=NAMES[s]; lState.style.color=COL[s];
      lTemp.textContent=`${T} ℃ · ${SUB[s]}`;
      lDesc.innerHTML=DESC[s]+'<br><span style="color:var(--muted)">입자 수 36개 (변하지 않음)</span>';
      if(prevS!==null && prevS!==s){ lTrans.textContent='➜ '+TR[''+prevS+s]; clearTimeout(transH); transH=setTimeout(()=>lTrans.textContent='',3500); }
      prevS=s;
    }
    rng.oninput=()=>setT(+rng.value);
    el.querySelector('#p4-lHot').onclick=()=>setT(T+20);
    el.querySelector('#p4-lCold').onclick=()=>setT(T-20);
    function step(){
      const s=stOf(T);
      if(s===0){
        const a=0.8+(T+40)/9;
        P.forEach((p,i)=>{ const l=lat[i]; p.x+=(l.x-p.x)*0.12+(Math.random()-.5)*a; p.y+=(l.y-p.y)*0.12+(Math.random()-.5)*a; p.vx=0; p.vy=0; });
      }else{
        const liq=s===1, vT=liq?1.4+T/45:4.2+(T-100)/12;
        P.forEach(p=>{
          p.vx+=(Math.random()-.5)*(liq?2.2:.7);
          p.vy+=(Math.random()-.5)*(liq?1.1:.7)+(liq?.4:0);
          const sp=Math.hypot(p.vx,p.vy)||1;
          if(liq){ const m=vT*1.7; if(sp>m){ p.vx*=m/sp; p.vy*=m/sp; } }
          else{ const k=(sp+(vT-sp)*0.15)/sp; p.vx*=k; p.vy*=k; }
          p.x+=p.vx; p.y+=p.vy;
          if(p.x<R){p.x=R;p.vx=Math.abs(p.vx);} if(p.x>W-R){p.x=W-R;p.vx=-Math.abs(p.vx);}
          if(p.y<R){p.y=R;p.vy=Math.abs(p.vy);} if(p.y>H-R){p.y=H-R;p.vy=-Math.abs(p.vy)*(liq?.3:1);}
        });
        for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){
          const a=P[i], b=P[j], dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy);
          if(d>0 && d<2*R){ const o=(2*R-d)/2, nx=dx/d, ny=dy/d; a.x-=nx*o; a.y-=ny*o; b.x+=nx*o; b.y+=ny*o;
            if(!liq){ const tvx=a.vx, tvy=a.vy; a.vx=b.vx; a.vy=b.vy; b.vx=tvx; b.vy=tvy; } }
        }
      }
      // 그리기
      ctx.clearRect(0,0,W,H);
      const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#f7faff'); g.addColorStop(1,s===0?'#e3f1ff':s===1?'#e6ecff':'#fff1e8');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      P.forEach(p=>{
        const gr=ctx.createRadialGradient(p.x-5,p.y-5,2,p.x,p.y,R); gr.addColorStop(0,'#9cc0ff'); gr.addColorStop(1,'#2547d0');
        ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(p.x,p.y,R,0,Math.PI*2); ctx.fill();
      });
      raf=requestAnimationFrame(step);
    }
    // 처음 들어올 때 고체 상태로
    P.forEach((p,i)=>{ p.x=lat[i].x; p.y=lat[i].y; p.vx=p.vy=0; });
    prevS=null; lTrans.textContent=''; setT(-20);
    tabs[0].click();
    raf=requestAnimationFrame(step);
    return ()=>{ cancelAnimationFrame(raf); clearTimeout(transH); };
  },
  notes:`선생님들 화면에 결과가 뜨기 전에, 어떤 걸 받게 되는지 먼저 보여 드리겠습니다. 이건 같은 프롬프트로 만든 결과물을 슬라이드 안에 줄여 넣은 <b>예시</b>입니다.<br>
  온도 슬라이더를 움직여 보겠습니다. 영하에서는 입자가 규칙적으로 줄 맞춰 <b>제자리에서 떨리기만</b> 합니다. 0도를 넘으면 ‘융해’라는 글자와 함께 입자들이 무너지며 서로 자리를 바꾸고, 100도를 넘으면 ‘기화’ — 입자들이 상자 전체로 <b>활발하게</b> 퍼집니다. 그리고 어느 상태에서도 입자는 36개 그대로입니다. 질량이 변하지 않는다는 걸 말이 아니라 화면으로 보여 줄 수 있죠.<br>
  ② 탭은 전자칠판에서 가장 많이 쓰는 ‘정답 뒤집기 카드’입니다. 학생이 나와서 직접 눌러 보게 하면 좋습니다.<br>
  같은 프롬프트라도 AI는 매번 조금씩 다르게 만듭니다. 화면이 이것과 달라도 정상입니다.<br>
  [진행 팁] 과학 선생님이 계시면 나와서 슬라이더를 직접 움직여 달라고 부탁해 보세요. “우리 교과라면 슬라이더로 무엇을 바꿀까?” 질문을 던지면 휴식 후 실습의 아이디어가 됩니다.`
});

/* =====================================================================
   7. [따라하기 3] 브라우저로 열기 + 체크포인트
   ===================================================================== */
DECK.add({
  id:'p4-step3', part:4, minutes:2,
  kicker:'PART 04 · 따라하기 3', title:'내 브라우저에서 <em>바로 열어 보기</em>',
  subtitle:'업로드하기 전에, 내 화면에서 직접 눌러 보며 확인합니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="steps" style="flex:1.3;min-width:0;align-content:start;gap:18px">
      <div class="step" style="padding:22px 28px"><div class="num">1</div><div><h3>public 폴더 → index.html 더블클릭</h3><p>크롬이나 엣지가 열리며 방금 만든 수업자료가 뜹니다.<br>안 열리면 클로드 코드에 <b>“index.html 브라우저로 열어줘”</b></p></div></div>
      <div class="step" style="padding:22px 28px"><div class="num">2</div><div><h3><span class="chip" style="font-size:28px;padding:4px 16px">F11</span> 전체화면 = 전자칠판 모드</h3><p>글씨 크기와 버튼 위치를 교실 느낌 그대로 눌러 봅니다. 나올 때도 F11.</p></div></div>
      <div class="step" style="padding:22px 28px"><div class="num">3</div><div><h3>고칠 점 딱 1~2개만 고르기</h3><p>완벽할 필요 없어요. 고친 뒤에는 <span class="chip" style="font-size:24px;padding:2px 12px">F5</span> 새로고침만 누르면 바로 반영됩니다.</p></div></div>
    </div>
    <div class="card orange" style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center">
      <div style="font-size:90px;line-height:1">✋</div>
      <div class="big">public/index.html이<br>열렸으면 손!</div>
      <div class="p4-hands"><button class="btn orange" id="p4-hUp">✋ +1</button><span class="huge c-orange" id="p4-hN" style="min-width:150px">0</span><button class="btn ghost sm" id="p4-h0">0으로</button></div>
      <button class="btn" id="p4-hT">⏱ 2분 기다리기</button>
      <div class="muted" style="font-size:23px">아직이면 손 대신 👍 표시만 — 강사가 돌아다니며 도와드려요</div>
    </div>
  </div>`,
  mount(el, api){
    const n=el.querySelector('#p4-hN'); let c=api.store.get('p4.hands',0); n.textContent=c;
    const set=v=>{ c=v; n.textContent=c; api.store.set('p4.hands',c); };
    el.querySelector('#p4-hUp').onclick=()=>set(c+1);
    el.querySelector('#p4-h0').onclick=()=>set(0);
    el.querySelector('#p4-hT').onclick=()=>{ api.timer(2); api.toast('2분 — 열린 분은 F11로 전체화면도 눌러 보세요'); };
  },
  notes:`완성됐다는 말이 나온 분들, 이제 파일 탐색기에서 <b>my-class-app → public 폴더</b>를 열고 index.html을 더블클릭해 보세요. 크롬이나 엣지가 열리면서 방금 만든 수업자료가 뜹니다. 더블클릭이 어려우면 클로드 코드에 “index.html 브라우저로 열어줘”라고 하셔도 됩니다.<br>
  화면이 떴으면 <b>F11</b>을 눌러 전체화면으로 보세요. 이게 전자칠판에 띄웠을 때의 모습입니다. 버튼도 직접 눌러 보세요.<br>
  자, <b>public/index.html이 열린 분 손 들어 주세요!</b> … 내 손으로 만든 첫 전자칠판 수업자료가 뜨는 순간입니다. 박수 한 번 치겠습니다.<br>
  [진행 팁] 손 든 인원을 ‘+1’로 세면서 분위기를 띄우세요. 2분 타이머 동안 아직인 분 자리로 가서 확인합니다. 가장 흔한 원인: ① 아직 만드는 중(기다리면 됨) ② 다른 폴더에서 클로드 코드를 열어 public 폴더가 엉뚱한 곳에 생김 → “public 폴더 어디에 만들었어?”라고 물어보게 하세요.`
});

/* =====================================================================
   8. 기능 갤러리 — 한 줄 프롬프트 + 미니 데모
   ===================================================================== */
const FEATS=[
  {em:'🃏', t:'정답 뒤집기 카드', p:'정답은 카드를 누르면 뒤집혀서 나오게 해줘.'},
  {em:'⏱️', t:'활동 타이머', p:'오른쪽 위에 시작·멈춤 되는 카운트다운 타이머 넣어줘.'},
  {em:'✏️', t:'판서 펜', p:'화면 위에 펜으로 쓰고 지울 수 있는 판서 버튼 넣어줘.'},
  {em:'🏆', t:'모둠 점수판 + 축하', p:'모둠 점수판 넣고, 점수 올릴 때 축하 효과 나오게 해줘.'},
  {em:'🎚️', t:'슬라이더 실험실', p:'슬라이더를 움직이면 결과가 바로 바뀌는 실험 화면 넣어줘.'},
  {em:'🎲', t:'랜덤 발표자 뽑기', p:'1번부터 28번까지 랜덤 발표자 뽑기 버튼 하나 추가해줘.'}
];
const DEMOS=[
  // 0 뒤집기 카드
  (box)=>{ box.innerHTML=`<div class="p4-flip" style="width:420px;height:300px"><div class="in"><div class="f"><small>눌러서 정답 보기</small>물이 끓는 온도는?<br>(1기압)</div><div class="b"><b>100 ℃</b>끓는 동안 온도는 일정</div></div></div>`;
    const c=box.querySelector('.p4-flip'); c.onclick=()=>c.classList.toggle('on'); },
  // 1 타이머
  (box, api)=>{ box.innerHTML=`<div class="p4-big" data-t>0:30</div><div class="row" style="gap:12px"><button class="btn green" data-go>▶ 시작</button><button class="btn ghost" data-rs>↺</button></div>`;
    let left=30, h=null; const t=box.querySelector('[data-t]'), go=box.querySelector('[data-go]');
    const draw=()=>{ t.textContent=`0:${String(left).padStart(2,'0')}`; t.style.color=left<=5?'var(--red)':''; };
    const stop=()=>{ clearInterval(h); h=null; go.textContent='▶ 시작'; };
    go.onclick=()=>{ if(h){ stop(); return; } if(left<=0) left=30; go.textContent='⏸ 멈춤';
      h=setInterval(()=>{ left--; draw(); if(left<=0){ stop(); api.beep(); } },1000); };
    box.querySelector('[data-rs]').onclick=()=>{ stop(); left=30; draw(); };
    return stop; },
  // 2 판서 펜
  (box)=>{ box.innerHTML=`<canvas class="p4-ink" width="520" height="330"></canvas><div class="row" style="gap:14px;align-items:center">
      <span class="p4-dot on" data-c="#e0384a" style="background:#e0384a"></span><span class="p4-dot" data-c="#2547d0" style="background:#2547d0"></span><span class="p4-dot" data-c="#111a33" style="background:#111a33"></span>
      <button class="btn ghost sm" data-clr>🗑 지우기</button></div>`;
    const cv=box.querySelector('canvas'), x=cv.getContext('2d'); noSwipe(cv);
    x.font='bold 30px sans-serif'; x.fillStyle='#b8c2da'; x.fillText('여기에 써 보세요 ✍️',140,170);
    let col='#e0384a', last=null;
    const pt=e=>{ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width, y:(e.clientY-r.top)*cv.height/r.height}; };
    cv.onpointerdown=e=>{ last=pt(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove=e=>{ if(!last) return; const p=pt(e); x.strokeStyle=col; x.lineWidth=7; x.lineCap='round'; x.beginPath(); x.moveTo(last.x,last.y); x.lineTo(p.x,p.y); x.stroke(); last=p; };
    cv.onpointerup=cv.onpointercancel=()=>{ last=null; };
    box.querySelectorAll('.p4-dot').forEach(d=>d.onclick=()=>{ col=d.dataset.c; box.querySelectorAll('.p4-dot').forEach(z=>z.classList.toggle('on',z===d)); });
    box.querySelector('[data-clr]').onclick=()=>x.clearRect(0,0,cv.width,cv.height); },
  // 3 모둠 점수판 + 축하
  (box, api)=>{ const cols=['#2547d0','#13a26b','#f2652f','#8b5cf6'];
    box.innerHTML=`<div class="p4-teams">${cols.map((c,i)=>`<div class="p4-team" style="background:${c}">${i+1}모둠<span class="sc">0</span><button data-i="${i}">+1</button></div>`).join('')}</div>`;
    box.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>{ const sc=b.parentNode.querySelector('.sc'); sc.textContent=+sc.textContent+1;
      for(let k=0;k<36;k++){ const s=document.createElement('span'); s.className='p4-conf';
        s.style.background=['#ffc53d','#f2652f','#13a26b','#3b63f0','#e0384a'][k%5];
        s.style.setProperty('--dx',(Math.random()*560-280)+'px'); s.style.setProperty('--dy',(Math.random()*-300-20)+'px');
        box.appendChild(s); setTimeout(()=>s.remove(),1300); }
      api.toast(`${+b.dataset.i+1}모둠 정답! 🎉`); }); },
  // 4 슬라이더 실험실 (풍선)
  (box)=>{ box.innerHTML=`<div style="height:300px;display:flex;align-items:center;justify-content:center"><div class="p4-balloon" data-b></div></div>
      <input type="range" class="p4-range" min="0" max="100" value="30" style="width:440px" data-r>
      <div style="font-size:26px;font-weight:800" data-l></div>`;
    const b=box.querySelector('[data-b]'), r=box.querySelector('[data-r]'), l=box.querySelector('[data-l]'); noSwipe(r);
    const draw=()=>{ const v=+r.value, d=120+v*1.5; b.style.width=d+'px'; b.style.height=d*1.12+'px'; l.textContent=`온도 ${v} ℃ → 기체 입자 운동 ${v<30?'느림':v<70?'보통':'활발'} → 풍선 ${v<30?'작아짐':v<70?'보통':'커짐'}`; };
    r.oninput=draw; draw(); },
  // 5 랜덤 발표자
  (box, api)=>{ box.innerHTML=`<div class="p4-big" data-n style="font-size:150px">?</div><button class="btn orange" data-go>🎲 뽑기 (1~28번)</button><div class="muted" style="font-size:22px" data-u>뽑힌 번호는 다시 안 나와요</div>`;
    const n=box.querySelector('[data-n]'), u=box.querySelector('[data-u]'); const used=new Set(); let h=null;
    box.querySelector('[data-go]').onclick=()=>{ if(h) return; if(used.size>=28) used.clear(); let v; do{ v=1+Math.floor(Math.random()*28); }while(used.has(v)); used.add(v);
      let k=0; h=setInterval(()=>{ n.textContent=1+Math.floor(Math.random()*28); if(++k>16){ clearInterval(h); h=null; n.textContent=v; api.beep(); u.textContent='뽑힌 번호: '+[...used].sort((a,b)=>a-b).join(', '); } },60); };
    return ()=>clearInterval(h); }
];
DECK.add({
  id:'p4-gallery', part:4, minutes:3,
  kicker:'PART 04 · 한 줄만 더하면', title:'인기 전자칠판 기능 <em>6가지</em> — 눌러서 미리보기',
  subtitle:'기본 화면이 뜬 뒤에, 우리 과목에 맞는 것 1~2개만 한 줄로 추가해 보세요',
  html:`
  <div class="row fill" style="gap:28px">
    <div class="grid-6" style="flex:1.75;min-width:0;gap:18px" id="p4-gGrid">
      ${FEATS.map((f,i)=>`<div class="p4-gcard" data-i="${i}"><div class="p4-gtop"><span class="p4-gem">${f.em}</span>${f.t}</div><div class="p4-gp">“${f.p}”<button class="copy-btn" data-cp="${i}">복사</button></div></div>`).join('')}
    </div>
    <div class="p4-demo" style="flex:1;min-width:0">
      <h3 id="p4-gTitle"></h3>
      <div class="p4-dstage" id="p4-gStage"></div>
      <div class="muted" style="font-size:22px">미리보기 예시 · 실제 모양은 AI가 정합니다</div>
    </div>
  </div>`,
  mount(el, api){
    const cards=[...el.querySelectorAll('.p4-gcard')], stage=el.querySelector('#p4-gStage'), title=el.querySelector('#p4-gTitle');
    let clean=null;
    const show=i=>{ if(clean){ try{clean();}catch(e){} clean=null; }
      cards.forEach((c,k)=>c.classList.toggle('on',k===i));
      title.textContent=FEATS[i].em+' '+FEATS[i].t;
      stage.innerHTML=''; clean=DEMOS[i](stage, api)||null; };
    cards.forEach((c,i)=>c.onclick=()=>show(i));
    el.querySelectorAll('[data-cp]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); api.copyText(FEATS[+b.dataset.cp].p, b); });
    show(0);
    return ()=>{ if(clean){ try{clean();}catch(e){} } };
  },
  notes:`기본 화면이 떴으면 이제 기능을 하나씩 붙여 볼 차례입니다. 전자칠판 수업에서 선생님들이 가장 많이 쓰시는 기능 여섯 가지를 모았습니다.<br>
  카드를 누르면 오른쪽에서 실제로 어떻게 움직이는지 미리 볼 수 있습니다. 정답 뒤집기 카드, 활동 타이머, 판서 펜, 모둠 점수판과 축하 효과, 슬라이더 실험실, 랜덤 발표자 뽑기.<br>
  각 카드의 ‘복사’를 눌러 클로드 코드에 붙여넣기만 하면 됩니다. <b>처음부터 다 넣지 마시고 1~2개만</b> 골라 넣어 보세요. 한 번에 하나씩 넣어야 어디서 문제가 생겼는지 알기 쉽습니다.<br>
  슬라이더 실험실은 교과마다 바꿔 쓰시면 됩니다. 수학이면 “기울기 슬라이더로 그래프가 바뀌게”, 사회면 “연도 슬라이더로 인구 지도가 바뀌게”처럼요.<br>
  [진행 팁] 6개를 다 시연하지 말고 2~3개만 눌러 보이세요(뒤집기 카드 → 모둠 점수판 → 랜덤 뽑기 추천). 3분 정도 각자 1개를 골라 넣어 보게 하고, 모둠 점수판처럼 반응이 큰 것을 마지막에 보여 주면 분위기가 좋아집니다.`
});

/* =====================================================================
   9. [따라하기 4] 말하듯 한 줄로 고치기 (전/후 매칭)
   ===================================================================== */
const FIXES=[
  {e:'🔍', c:'글씨가 작아서 뒤에서 안 보여요', p:'전체 글씨 크기 훨씬 크게 키워줘. 교실 맨 뒤에서도 보이게.',
   b:`<div style="font-size:15px;font-weight:800">물질의 상태 변화</div><div style="font-size:12px;color:#555">고체·액체·기체의 입자 배열을 비교해 봅시다. 입자 사이의 거리와 운동을 살펴보세요.</div>`,
   a:`<div style="font-size:42px;font-weight:900">물질의 상태 변화</div><div style="font-size:28px">입자 배열을 비교해요</div>`},
  {e:'📚', c:'한 화면에 너무 빽빽해요', p:'설명은 3줄로 줄이고, 나머지는 다음 화면으로 나눠줘.',
   b:`<div style="font-size:13px;line-height:1.35;color:#444">고체는 입자 배열이 매우 규칙적이고 제자리에서 진동한다. 액체는 고체보다 불규칙하며 위치를 바꾼다. 기체는 매우 불규칙하고 활발히 운동한다. 융해, 응고, 기화, 액화, 승화가 있으며 상태가 변해도 질량은 변하지 않지만 부피는 변한다. 융해·기화·승화는 열을 흡수하고 응고·액화는 열을 방출한다. 물은 얼 때 부피가 커진다…</div>`,
   a:`<div style="font-size:28px;line-height:1.5;font-weight:700">· 고체: 규칙적, 진동<br>· 액체: 위치를 바꿈<br>· 기체: 활발히 운동</div><div style="align-self:flex-end;font-size:24px;font-weight:900;background:var(--blue);color:#fff;border-radius:12px;padding:10px 20px">다음 ▶</div>`},
  {e:'👆', c:'퀴즈 정답 버튼이 안 눌려요', p:'퀴즈 정답 버튼이 안 눌려. 전자칠판 터치로도 눌리게 고쳐줘.',
   b:`<div style="font-size:24px;font-weight:800">얼음이 녹는 변화는?</div><div><button style="font-size:11px;padding:1px 5px" onclick="this.nextElementSibling.textContent='…반응 없음 😢'">정답</button> <span style="font-size:20px;color:var(--red)"></span></div>`,
   a:`<div style="font-size:28px;font-weight:800">얼음이 녹는 변화는?</div><button class="btn orange" onclick="this.textContent='정답: 융해 ✓'">정답 보기 👆</button>`},
  {e:'🌫️', c:'배경이 어두워서 칙칙해요', p:'밝고 산뜻한 교실 느낌 색상으로 바꿔줘.',
   b:`<div style="background:#2d2f36;color:#7a7d86;border-radius:12px;padding:22px;font-size:30px;font-weight:800">물질의 상태 변화<div style="font-size:22px;margin-top:8px">고체 · 액체 · 기체</div></div>`,
   a:`<div style="background:linear-gradient(135deg,#dff1ff,#fff4d6);color:var(--navy);border-radius:12px;padding:22px;font-size:30px;font-weight:900">물질의 상태 변화<div style="font-size:22px;margin-top:8px;color:var(--blue)">고체 · 액체 · 기체</div></div>`},
  {e:'🟥', c:'빨간 에러 글씨가 떴어요', p:'이 에러 고쳐줘: (빨간 글씨를 그대로 복사해서 여기에 붙여넣기)',
   b:`<div style="background:#0b1020;border-radius:12px;padding:16px;font-family:var(--mono);font-size:17px;line-height:1.45;color:#f87171">Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')<br><span style="color:#6b7aa8">at index.html:214</span></div><div style="font-size:22px;font-weight:700">😵 읽으려 하지 마세요!</div>`,
   a:`<div style="background:#0b1020;border-radius:12px;padding:16px;font-family:var(--mono);font-size:19px;line-height:1.45;color:#4ade80">✓ 버튼을 찾기 전에 코드가 먼저 실행돼서 생긴 오류였어요. 순서를 고쳤습니다.</div><div style="font-size:22px;font-weight:700">→ 브라우저에서 F5</div>`}
];
DECK.add({
  id:'p4-fix', part:4, minutes:3,
  kicker:'PART 04 · 따라하기 4', title:'마음에 안 들면 <em>말하듯 한 줄로</em> 고치기',
  subtitle:'코딩 용어 없이, 교실에서 느낀 점을 동료에게 말하듯 그대로 입력하면 됩니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:.95;min-width:0;gap:12px" id="p4-fList">
      <div style="font-size:24px;font-weight:800;color:var(--muted)">화면에서 보인 아쉬운 점 (눌러 보세요)</div>
      ${FIXES.map((f,i)=>`<button class="p4-cmp" data-i="${i}"><span class="e">${f.e}</span>${f.c}</button>`).join('')}
    </div>
    <div class="col" style="flex:1.25;min-width:0;gap:18px">
      <div class="p4-ba">
        <div class="p4-scr"><div class="lb">고치기 전</div><div class="bd" id="p4-fB"></div></div>
        <div class="arrow">➜</div>
        <div class="p4-scr after"><div class="lb">한 줄 입력 → F5 후</div><div class="bd" id="p4-fA"></div></div>
      </div>
      <div class="prompt" data-label="클로드 코드에 입력할 한 줄" id="p4-fP" style="font-size:29px;padding-right:120px"><span id="p4-fPt"></span></div>
    </div>
  </div>`,
  mount(el){
    const btns=[...el.querySelectorAll('.p4-cmp')], B=el.querySelector('#p4-fB'), A=el.querySelector('#p4-fA'), P=el.querySelector('#p4-fP'), Pt=el.querySelector('#p4-fPt');
    const show=i=>{ const f=FIXES[i]; btns.forEach((b,k)=>b.classList.toggle('on',k===i));
      B.innerHTML=f.b; A.innerHTML=f.a; Pt.textContent=f.p; P.dataset.copy=f.p;
      A.style.opacity=0; setTimeout(()=>{ A.style.transition='opacity .5s'; A.style.opacity=1; },250); };
    btns.forEach((b,i)=>b.onclick=()=>show(i));
    show(0);
  },
  notes:`화면을 눌러 보면 아쉬운 점이 보이실 겁니다. 그럴 때 코딩 용어는 하나도 필요 없습니다. <b>옆자리 동료 선생님께 말하듯</b> 그대로 입력하세요.<br>
  왼쪽에서 하나씩 눌러 보겠습니다. 글씨가 작으면 “전체 글씨 크기 훨씬 크게 키워줘.” 빽빽하면 “설명은 3줄로 줄이고, 나머지는 다음 화면으로 나눠줘.” 버튼이 안 눌리면 “안 눌려, 고쳐줘.” 칙칙하면 “밝고 산뜻한 색상으로.”<br>
  그리고 가장 중요한 것 — <b>빨간 에러 글씨가 뜨면 읽으려 하지 마세요.</b> 그대로 복사해서 “이 에러 고쳐줘” 하고 붙여넣으시면 됩니다. 에러 해석은 AI가 우리보다 훨씬 잘합니다.<br>
  고친 뒤에는 브라우저에서 <b>F5</b>만 누르면 몇 초 만에 바뀐 화면이 보입니다. 한 번에 하나씩 고치는 게 요령입니다.<br>
  [진행 팁] 각자 화면에서 고칠 점 1개를 골라 실제로 입력해 보게 하세요(약 2분). ‘버튼이 안 눌려요’ 칸의 ‘고치기 전’ 정답 버튼을 눌러 반응 없는 모습을 보여 주고, ‘후’ 버튼을 눌러 비교하면 재미있어합니다.`
});

/* =====================================================================
   10. [함께 실습 1] 정리 체크리스트 + 막혔을 때
   ===================================================================== */
const HELPS=[
  {e:'🟥', t:'빨간 에러가 떴어요', h:'읽지 말고 <b>그대로 복사해서 붙여넣기</b>만 하세요. 에러가 여러 줄이면 전부 복사해도 됩니다.', p:'이 에러 고쳐줘: (빨간 글씨 붙여넣기)'},
  {e:'📁', t:'“파일을 못 찾겠다”고 해요', h:'클로드 코드를 <b>textbook 폴더가 들어 있는 my-class-app 폴더</b>에서 열었는지 확인하세요. 데스크톱 앱은 폴더를 다시 고르고, 터미널은 그 폴더로 이동한 뒤 <code>claude</code> 를 다시 실행합니다.', p:'지금 작업 폴더가 어디야? 안에 어떤 파일이 있는지 보여줘.'},
  {e:'⏹️', t:'엉뚱하게 계속 진행해요', h:'멈추고 다시 짧게 말하면 됩니다. 터미널은 <b>Esc</b> 로 작업을 멈추고(대화는 유지), 아예 끄려면 <b>Ctrl+C 두 번</b>. 데스크톱 앱은 <b>중지(■) 버튼</b>을 누르세요.', p:'방금 한 거 취소하고, 처음 말한 대로 public/index.html 하나만 만들어줘.'},
  {e:'⬜', t:'화면이 하얗게 나와요', h:'잠깐 기다렸다가 <b>F5</b>. 그래도 하얗다면 그대로 말해 주세요.', p:'index.html을 열었더니 화면이 하얗게 나와. 고쳐줘.'},
  {e:'🐢', t:'너무 오래 걸려요', h:'3~5분은 정상입니다. <b>10분 넘게</b> 그대로면 멈춘 뒤 더 단순하게 다시 시키세요.', p:'서브에이전트 없이 한 번에 간단하게 public/index.html 만들어줘.'},
  {e:'🙋', t:'그래도 모르겠어요', h:'괜찮습니다! <b>손을 들어 주세요.</b> 옆 선생님과 화면을 같이 보는 것도 좋은 방법입니다. 오늘은 “띄워 보기”까지가 첫 성공입니다.', p:''}
];
DECK.add({
  id:'p4-practice', part:4, minutes:3,
  kicker:'PART 04 · 함께 실습 1', title:'나만의 첫 전자칠판 자료 <em>띄우기</em>',
  subtitle:'완벽함보다 ‘내 화면에 띄우기’가 첫 번째 성공입니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:1;min-width:0;gap:12px">
      ${[['폴더에서 실행','my-class-app 폴더에서 클로드 코드 열기'],['교과서 읽히기','“textbook 폴더 읽고 … 흐름 짜줘”'],['멀티 에이전트 코딩','public/index.html 생성'],['브라우저 확인','더블클릭 → F11 전체화면'],['한 번 다듬기','아쉬운 점 1~2개만 말로 고치기']]
        .map(([h,p],i)=>`<button class="p4-do" data-i="${i}"><span class="n">${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></button>`).join('')}
      <div class="row" style="gap:12px;margin-top:4px">
        <button class="btn orange sm" id="p4-pT3">⏱ 3분</button><button class="btn sm" id="p4-pT5">⏱ 5분</button>
        <span class="muted" style="font-size:22px;align-self:center">끝난 단계를 눌러 표시</span>
      </div>
    </div>
    <div class="card" style="flex:1.2;min-width:0;display:flex;flex-direction:column;gap:16px;padding:26px 30px">
      <div style="font-size:30px;font-weight:900">🚨 막혔을 때</div>
      <div class="p4-help" id="p4-hBtns">${HELPS.map((h,i)=>`<button data-i="${i}"><span style="font-size:30px">${h.e}</span>${h.t}</button>`).join('')}</div>
      <div class="p4-ans" id="p4-hAns"></div>
    </div>
  </div>`,
  mount(el, api){
    const dos=[...el.querySelectorAll('.p4-do')]; const st=api.store.get('p4.do',[]);
    dos.forEach((d,i)=>{ d.classList.toggle('on',!!st[i]); d.onclick=()=>{ st[i]=!st[i]; d.classList.toggle('on',st[i]); api.store.set('p4.do',st); if(dos.every((_,k)=>st[k])) api.toast('🎉 5단계 완료! 옆 선생님 화면도 구경해 보세요'); }; });
    el.querySelector('#p4-pT3').onclick=()=>api.timer(3);
    el.querySelector('#p4-pT5').onclick=()=>api.timer(5);
    const btns=[...el.querySelectorAll('#p4-hBtns button')], ans=el.querySelector('#p4-hAns');
    const show=i=>{ const h=HELPS[i]; btns.forEach((b,k)=>b.classList.toggle('on',k===i));
      ans.innerHTML=`<h3>${h.e} ${h.t}</h3><div>${h.h}</div>${h.p?`<div class="prompt" data-label="이렇게 입력">${h.p}<button class="copy-btn">복사</button></div>`:''}`;
      const cb=ans.querySelector('.copy-btn'); if(cb) cb.onclick=e=>{ e.stopPropagation(); api.copyText(h.p,cb); }; };
    btns.forEach((b,i)=>b.onclick=()=>show(i));
    show(0);
  },
  notes:`지금까지 한 것을 왼쪽 다섯 단계로 정리했습니다. 폴더에서 실행 → 교과서 읽히기 → 멀티 에이전트 코딩 → 브라우저 확인 → 한 번 다듬기. 끝난 단계를 눌러 표시해 보세요.<br>
  오른쪽은 막혔을 때 보는 곳입니다. 가장 많은 건 세 가지입니다. ① <b>빨간 에러</b> — 읽지 말고 복사해서 “이 에러 고쳐줘.” ② <b>파일을 못 찾는다</b> — 클로드 코드를 엉뚱한 폴더에서 연 경우입니다. textbook이 들어 있는 my-class-app 폴더에서 다시 여세요. ③ <b>엉뚱하게 계속 진행</b> — 터미널은 Esc로 멈추고, 아예 끄려면 Ctrl+C를 두 번, 데스크톱 앱은 중지 버튼을 누른 뒤 다시 짧게 말하면 됩니다.<br>
  첫 작품이 화면에 뜬 분들은 옆자리 선생님 화면도 구경해 보세요. 같은 프롬프트인데도 서로 다르게 나온 걸 보는 것도 재미있습니다.<br>
  [진행 팁] 이 장은 뒤처진 분들이 따라잡는 완충 시간입니다. 3분 또는 5분 타이머를 켜고 강사는 돌아다니며 도와주세요. 다 된 분이 많으면 기능 갤러리로 돌아가 기능 1개를 더 넣어 보게 합니다. 시간이 밀리면 이 장을 짧게 하고 바로 휴식으로 넘어가세요.`
});

/* =====================================================================
   11. 휴식 10분
   ===================================================================== */
DECK.add({
  id:'p4-break', part:'b', layout:'dark', raw:true, minutes:10,
  title:'휴식 10분',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="row" style="gap:70px;align-items:center">
      <div style="flex:1.15;min-width:0">
        <div class="kicker">잠깐 쉬어 갑니다</div>
        <div class="section-title" style="font-size:96px">☕ 휴식 10분</div>
        <div class="p4-brk" id="p4-bT">10:00</div>
        <div class="row" style="gap:16px;margin-top:20px">
          <button class="btn green" id="p4-bGo">▶ 휴식 시작</button>
          <button class="btn ghost" id="p4-bRs" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">↺</button>
        </div>
        <div class="subtitle" style="margin-top:22px;font-size:28px">🚶 스트레칭 · 💧 물 한 잔 · 🖥️ 노트북은 켜 둔 채로</div>
      </div>
      <div class="card" style="flex:1;min-width:0;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#fff;padding:36px 40px">
        <div style="font-size:26px;font-weight:800;color:var(--sky)">휴식 후 · 55분</div>
        <div style="font-size:48px;font-weight:900;line-height:1.25;margin:8px 0 22px">★ <span style="color:var(--yellow)">내 교과 단원</span><br>만들기</div>
        <div style="font-size:28px;line-height:1.6">준비해 오세요</div>
        <ul class="list check" style="margin-top:10px;gap:12px">
          <li style="color:#fff;font-size:28px">가르칠 단원의 <b style="color:var(--yellow)">교과서 PDF·사진</b>·수업 메모</li>
          <li style="color:#fff;font-size:28px"><code>my-class-app/textbook</code> 속 과학 자료를 빼고 <b style="color:var(--yellow)">내 자료로 바꿔 넣기</b></li>
          <li style="color:#fff;font-size:28px">자료가 없으면 <code>practice-kit/samples</code> 의 내 교과 예시 파일</li>
        </ul>
      </div>
    </div>
  </div>`,
  mount(el, api){
    const t=el.querySelector('#p4-bT');
    const draw=()=>{ const end=api.store.get('p4.breakEnd',0);
      if(!end){ t.textContent='10:00'; t.classList.remove('go'); return; }
      const s=Math.ceil((end-Date.now())/1000);
      if(s<=0){ t.textContent='다시 시작! 🙌'; t.style.fontSize='150px'; t.classList.add('go'); return; }
      t.style.fontSize=''; t.classList.remove('go');
      t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
    el.querySelector('#p4-bGo').onclick=()=>{ api.store.set('p4.breakEnd',Date.now()+600000); api.timer(10); draw(); api.toast('휴식 10분 — 시간 되면 알림이 울립니다'); };
    el.querySelector('#p4-bRs').onclick=()=>{ api.store.set('p4.breakEnd',0); t.style.fontSize=''; draw(); };
    draw(); const h=setInterval(draw,500);
    return ()=>clearInterval(h);
  },
  notes:`모두 수고하셨습니다! 첫 전자칠판 수업자료를 띄우셨습니다. 10분 쉬겠습니다.<br>
  휴식 뒤에는 오늘의 핵심, <b>선생님 교과의 단원 하나</b>를 직접 만드는 55분입니다. 쉬는 동안 가르치실 단원의 교과서 PDF나 사진, 수업 메모를 준비해 주세요. my-class-app의 textbook 폴더에서 과학 자료(상태변화.md)를 빼고 내 자료로 바꿔 넣어 두시면 바로 시작할 수 있습니다(시작할 때 <code>/clear</code>로 새 대화). 자료가 없으시면 실습 키트 samples 폴더에 교과별 예시가 있습니다.<br>
  노트북과 클로드 코드는 켜 둔 채로 쉬셔도 됩니다.<br>
  [진행 팁] ‘휴식 시작’을 누르면 화면 카운트다운과 떠 있는 타이머가 함께 시작되고 끝날 때 알림음이 납니다. 휴식 중에도 아직 화면을 못 띄운 분 2~3명을 먼저 도와 드리면 후반 실습이 훨씬 수월합니다. 휴대폰으로 교과서 사진을 찍어 오신다면 노트북으로 옮기는 방법(카톡 나에게 보내기 등)을 미리 안내하세요.`
});
})();
