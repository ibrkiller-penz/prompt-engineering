/* PART 7 · 공유·추가과제·마무리 (15분) — 원본 36~45장 고도화 · 1차 리뷰 반영 */
(function(){
const C = DECK.CONFIG;
const VERIFY_PROMPT = '검증팀 서브에이전트를 만들어 교과서 정확성·가독성·버튼 오류를 점검하고 수정해. 2회 반복 후 결과를 요약해서 알려줘. 다 되면 다시 배포해줘.';

if(!document.getElementById('p7-style')){
  const st=document.createElement('style'); st.id='p7-style';
  st.textContent=`
  .p7-in{font:inherit;font-size:26px;font-family:var(--mono);padding:16px 20px;border-radius:14px;border:3px solid var(--line);width:100%;outline:none}
  .p7-in:focus{border-color:var(--blue)}
  .p7-hist{display:flex;flex-wrap:wrap;gap:10px;align-content:flex-start;overflow:hidden}
  .p7-hist button{font:inherit;font-size:22px;font-family:var(--mono);padding:8px 14px;border-radius:10px;border:2px solid var(--line);background:#fff;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .p7-hist button:hover{border-color:var(--blue)}
  .p7-flow{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
  .p7-flow div{background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px 14px;box-shadow:var(--shadow);font-size:24px;line-height:1.35;position:relative}
  .p7-flow div b{display:block;font-size:26px;margin-bottom:4px;white-space:nowrap}
  .p7-flow code{font-size:21px;padding:2px 6px}
  .p7-flow div:not(:last-child)::after{content:"▶";position:absolute;right:-15px;top:50%;transform:translateY(-50%);color:var(--orange);font-size:20px;z-index:1}
  .p7-rep{background:#0b1020;color:#d8e1ff;border-radius:var(--r);padding:26px 30px;font-size:26px;line-height:1.55;box-shadow:var(--shadow)}
  .p7-rep .h{color:var(--sky);font-weight:800;font-size:22px;letter-spacing:.04em;margin-bottom:10px}
  .p7-rep b{color:#4ade80}
  .p7-chk{display:flex;gap:22px;align-items:center;font:inherit;font-size:30px;font-weight:700;text-align:left;padding:20px 26px;border-radius:18px;border:3px solid var(--line);background:#fff;cursor:pointer;color:var(--ink);width:100%}
  .p7-chk .bx{width:52px;height:52px;border-radius:12px;border:4px solid var(--line);flex:none;display:flex;align-items:center;justify-content:center;font-size:34px;color:#fff}
  .p7-chk.on{border-color:var(--green);background:var(--green-soft)}
  .p7-chk.on .bx{background:var(--green);border-color:var(--green)}
  .p7-chk small{display:block;font-size:23px;color:var(--muted);font-weight:500}
  .p7-ref{font-size:24px;line-height:1.4;display:flex;flex-direction:column;gap:12px}
  .p7-ref div{display:flex;flex-direction:column}
  .p7-ref a{font-family:var(--mono);font-size:20px;color:var(--blue);text-decoration:none;word-break:break-all}
  .p7-idea .prompt{font-size:26px;padding:18px 100px 18px 24px;margin-top:14px;line-height:1.45}
  .p7-idea .prompt .copy-btn{top:10px;right:10px;font-size:18px;padding:6px 12px}
  `;
  document.head.appendChild(st);
}

/* ========== 1. 작품 공유 갤러리 워크 ========== */
DECK.add({
  id:'p7-gallery', part:7, minutes:4,
  kicker:'PART 07 · 작품 공유', title:'갤러리 워크 — <em>서로의 수업자료</em> 구경하기',
  subtitle:'뽑힌 선생님의 주소를 QR로 띄우면, 모두 스마트폰으로 함께 열어 봅니다',
  html:`
  <div class="row fill" style="gap:36px">
    <div class="steps" style="flex:1;gap:16px;grid-template-rows:repeat(4,1fr)">
      <div class="step" style="padding:20px 26px"><div class="num">1</div><div><h3>🎲 랜덤 뽑기</h3><p>자리 번호로 2~3분을 뽑습니다</p></div></div>
      <div class="step" style="padding:20px 26px"><div class="num">2</div><div><h3>주소 붙여 넣기 → QR</h3><p>메신저로 받은 주소를 오른쪽 칸에</p></div></div>
      <div class="step" style="padding:20px 26px"><div class="num">3</div><div><h3>모두 스마트폰으로 열기</h3><p>전자칠판 QR을 찍어 직접 눌러 보기</p></div></div>
      <div class="step" style="padding:20px 26px;border:3px solid var(--orange)"><div class="num" style="background:var(--orange)">4</div><div><h3>1분 소개 + 박수 👏</h3><p>교과·단원·가장 마음에 드는 기능 하나</p></div></div>
    </div>
    <div class="col" style="flex:1.15;min-width:0">
      <div class="card navy" style="padding:26px 32px;display:flex;align-items:center;gap:24px">
        <div style="flex:1;font-size:27px;color:#c5d0f0">이번에 보여 주실 분은?</div>
        <button class="btn orange" id="p7-pick" style="font-size:30px">🎲 뽑기</button>
      </div>
      <div class="card" style="padding:26px 30px;display:flex;flex-direction:column;gap:16px">
        <h4 style="margin:0">선생님 주소 붙여 넣기</h4>
        <input class="p7-in" id="p7-url" placeholder="https://프로젝트ID.web.app" autocomplete="off" spellcheck="false">
        <div class="row" style="gap:14px">
          <button class="btn" id="p7-qr" style="flex:1.4">▦ QR 크게 띄우기</button>
          <button class="btn ghost" id="p7-open" style="flex:1">↗ 새 탭</button>
          <button class="btn green" id="p7-t1" style="flex:1">⏱ 1분</button>
        </div>
      </div>
      <div class="card soft fill" style="padding:20px 26px;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;justify-content:space-between;align-items:center"><h4 style="margin:0">오늘 띄운 작품 (누르면 다시 QR)</h4><button class="btn ghost sm" id="p7-clr" style="padding:6px 14px;font-size:18px">비우기</button></div>
        <div class="p7-hist fill" id="p7-hist"></div>
      </div>
    </div>
  </div>`,
  mount(el, api){
    const inp=el.querySelector('#p7-url'), hist=el.querySelector('#p7-hist');
    let list=api.store.get('p7-gallery',[]);
    const norm=v=>{ v=(v||'').trim(); if(!v) return ''; if(!/^https?:\/\//i.test(v)) v='https://'+v; return v; };
    function draw(){
      hist.innerHTML=list.length?list.map((u,k)=>`<button data-k="${k}" title="${u}">${u.replace(/^https?:\/\//,'')}</button>`).join('')
        :'<span class="muted" style="font-size:22px">아직 없습니다 — 첫 작품을 띄워 보세요</span>';
      hist.querySelectorAll('button').forEach(b=>b.onclick=()=>{ inp.value=list[+b.dataset.k]; api.qr(list[+b.dataset.k]); });
    }
    function show(){
      const u=norm(inp.value); if(!u){ api.toast('주소를 먼저 붙여 넣어 주세요'); inp.focus(); return; }
      inp.value=u;
      list=[u,...list.filter(x=>x!==u)].slice(0,12); api.store.set('p7-gallery',list); draw();
      api.qr(u);
    }
    el.querySelector('#p7-pick').onclick=()=>api.pick();
    el.querySelector('#p7-qr').onclick=show;
    el.querySelector('#p7-open').onclick=()=>{ const u=norm(inp.value); if(u) window.open(u,'_blank','noopener'); else api.toast('주소를 먼저 붙여 넣어 주세요'); };
    el.querySelector('#p7-t1').onclick=()=>api.timer(1);
    el.querySelector('#p7-clr').onclick=()=>{ list=[]; api.store.set('p7-gallery',list); draw(); };
    inp.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); show(); } };
    draw();
  },
  detail:`
  <h3>이 장은 누가 조작해요?</h3>
  <p>강사 화면에서 진행합니다. 선생님들은 <b>휴대폰 카메라</b>만 준비하시면 됩니다. 체크포인트에서 강사에게 보낸 <b>Hosting URL</b>이 여기에 쓰입니다.</p>
  <h3>휴대폰으로 QR 여는 법</h3>
  <ol>
    <li>휴대폰 <b>기본 카메라</b> 앱을 켭니다(사진 찍기 버튼은 누르지 않음).</li>
    <li>전자칠판의 QR을 화면 가득 비춥니다(1~2m 거리에서 확대해도 됨).</li>
    <li>화면 위나 아래에 <b>링크 알림</b>이 뜨면 누릅니다.</li>
    <li>안 뜨면 네이버 앱 → 검색창 옆 <b>QR 바코드</b> 기능으로 다시 비춥니다.</li>
  </ol>
  <h3>내 교실에서 학생에게 나눌 때는?</h3>
  <ul>
    <li>PC 크롬에서 내 주소를 열고 화면 빈 곳 <b>오른쪽 클릭 → “이 페이지의 QR 코드 만들기”</b> → 그 QR 창을 전자칠판에 띄웁니다. 다운로드 버튼으로 그림 파일로 저장해 학습지에 넣을 수도 있습니다.</li>
    <li>구글 클래스룸·학급 메신저에 주소를 링크로 올려도 됩니다.</li>
    <li>학생 휴대폰이 학교 와이파이에서 안 열리면 데이터(LTE)로 열게 합니다.</li>
  </ul>
  <h3>1분 소개, 뭘 말하면 돼요?</h3>
  <p>① 교과·단원 ② 학생이 누르는 기능 하나 ③ 다음에 고치고 싶은 점 하나. 완성도보다 “올려 봤다”는 경험을 나누는 시간입니다.</p>
  <div class="tip">‘오늘 띄운 작품’ 목록은 <b>이 브라우저에만</b> 저장됩니다. 다른 컴퓨터에서 열면 비어 있는 것이 정상입니다.</div>`,
  notes:`이제 서로의 작품을 구경하는 시간입니다. 오늘 만든 수업자료는 주소만 있으면 누구나 열 수 있으니, 전자칠판에 QR을 띄우고 <b>모두 스마트폰으로 직접 눌러 보겠습니다.</b><br>
  [🎲 뽑기] 자리 번호로 뽑습니다. 뽑힌 선생님, 아까 메신저로 보내 주신 주소를 제가 여기에 붙여 넣겠습니다. [QR 크게 띄우기] 다들 카메라로 찍어 보세요.<br>
  선생님께서는 <b>1분 동안</b> 어떤 교과의 어느 단원인지, 가장 마음에 드는 기능 하나만 소개해 주세요. [⏱ 1분]<br>
  [진행 팁] 2~3명이면 충분합니다(약 4분). 체크포인트에서 주소를 메신저로 미리 받아 두면 매끄럽습니다. 띄운 주소는 아래 '오늘 띄운 작품'에 남아서 다시 누르면 QR이 또 뜹니다. 주소 칸에서 Enter를 눌러도 QR이 뜹니다. 아직 업로드를 못 한 분이 뽑히면 "다음 기회에!" 하고 다시 뽑으세요 — 부담 주지 않는 게 중요합니다.`
});

/* ========== 2. 추가 과제 섹션 ========== */
DECK.add({
  id:'p7-section', part:7, layout:'dark', raw:true, minutes:1,
  title:'[추가 과제] 검증팀을 만들어 검증·수정 2회 반복하기',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="section-num">07</div>
    <div class="kicker" style="margin-top:20px">추가 과제 · 혼자서 완성도 높이기</div>
    <div class="section-title"><span style="color:var(--yellow)">[추가 과제]</span> 검증팀을 만들어<br>검증·수정 2회 반복하기</div>
    <div class="subtitle" style="font-size:34px;margin-top:28px">오늘 올린 수업자료를 <b style="color:#fff">연구실에서 한 단계 더</b> 다듬고 싶을 때 꺼내 쓰는 비법</div>
  </div>`,
  notes:`오늘 본 실습은 여기까지입니다. 지금부터 소개하는 건 <b>연수가 끝난 뒤</b> 연구실에서 실제 수업에 쓸 자료를 다듬으실 때 강력히 추천하는 추가 과제입니다.<br>
  핵심은 간단합니다. 만든 AI와 <b>별도로 '검증팀'</b>을 만들어서 두 번 점검시키는 겁니다.<br>
  [진행 팁] 시간이 부족하면 이 섹션은 다음 3장(비교·기준·프롬프트)을 2분 안에 훑고, "실습지에 프롬프트가 그대로 있다"고 안내한 뒤 넘어가도 됩니다.`
});

/* ========== 3. 만든 AI vs 검증팀 ========== */
DECK.add({
  id:'p7-vs', part:7, minutes:1,
  kicker:'PART 07 · 추가 과제', title:'만든 AI 혼자 점검 vs <em>독립된 검증팀</em> 점검',
  subtitle:'내 글의 오타는 남이 더 잘 찾듯, AI도 새 에이전트가 더 냉정하게 봅니다',
  html:`
  <div class="grid-2 fill">
    <div class="card red" style="display:flex;flex-direction:column;gap:18px">
      <div style="display:flex;align-items:center;gap:20px"><img class="icon" src="assets/icons/i2.png" alt=""><h3 style="margin:0">만든 AI 혼자 끝낼 때</h3></div>
      <ul class="list x">
        <li>방금 자기가 짠 코드라 <b>“잘 됐다”</b>고 넘어가기 쉬움</li>
        <li>앞선 대화의 <b>선입견</b>이 남아 작은 버그를 놓침</li>
        <li>교과서 원문과 살짝 다른 표현도 그대로 통과</li>
        <li>전자칠판 화면 잘림·버튼 겹침을 간과</li>
      </ul>
    </div>
    <div class="card green" style="display:flex;flex-direction:column;gap:18px">
      <div style="display:flex;align-items:center;gap:20px"><img class="icon" src="assets/icons/i35.png" alt=""><h3 style="margin:0">독립된 검증팀(서브에이전트)</h3></div>
      <ul class="list check">
        <li>제작에 참여하지 않은 <b>새 기억(컨텍스트)</b>으로 평가</li>
        <li>교과서 원문과 화면 내용을 <b>1:1 대조</b></li>
        <li>버튼·퀴즈 채점·화면 비율을 꼼꼼히 확인</li>
        <li>문제를 목록으로 정리 → <b>바로 수정</b>까지</li>
      </ul>
    </div>
  </div>
  <div class="callout blue" style="font-size:26px"><span class="ci">📘</span><div>클로드 코드 공식 문서에서도 <b>‘새로운 시각의 검토’</b>를 권합니다. 그래도 마지막 확인은 <b>선생님 눈</b>으로!</div></div>`,
  detail:`
  <h3>서브에이전트가 뭐예요? 따로 설치해요?</h3>
  <p>클로드 코드 안에서 <b>일을 나눠 맡는 보조 AI</b>입니다. 기본 기능이라 설치할 것이 없고, 프롬프트에 “검증팀 서브에이전트를 만들어”라고 쓰기만 하면 클로드가 알아서 만듭니다.</p>
  <h3>왜 따로 검사시켜요? 같은 AI 아닌가요?</h3>
  <p>같은 AI라도 <b>새 기억(컨텍스트)</b>으로 시작하면 “방금 내가 만든 것”이라는 선입견 없이 봅니다. 내가 쓴 글의 오타는 잘 안 보이지만 동료가 보면 바로 찾는 것과 같습니다.</p>
  <h3>AI가 AI를 검사하면 믿을 수 있어요?</h3>
  <ul>
    <li>완벽하지 않습니다. 오류를 <b>줄여 주는</b> 도구입니다.</li>
    <li>특히 교과 내용 정확성은 AI가 틀리기 쉬운 부분이라, 보고서를 받은 뒤 <b>선생님이 직접 화면을 눌러 보고 교과서와 대조</b>하는 것이 최종 검증입니다.</li>
  </ul>
  <h3>비용(사용량)이 더 들어요?</h3>
  <p>네, 검증팀이 파일을 다시 읽고 고치므로 사용량이 늘어납니다. 유료 요금제에는 사용량 한도가 있어 오래 쓰면 잠시 멈출 수 있습니다. 수업 전 마무리용으로 한 번씩 쓰기를 권합니다.</p>`,
  notes:`왜 검증팀이 따로 필요할까요? 우리도 내가 쓴 글의 오타는 잘 안 보이는데 남이 보면 바로 찾죠. AI도 똑같습니다.<br>
  방금 코드를 만든 AI는 자기 작업을 좋게 보는 경향이 있고, 앞선 대화 내용이 머릿속에 남아 있어서 작은 실수를 지나칩니다. 반면 <b>서브에이전트</b>는 깨끗한 새 기억으로 시작하기 때문에 처음 보는 사람처럼 냉정하게 점검합니다.<br>
  서브에이전트는 클로드 코드에 기본으로 들어 있는 기능이라 따로 설치할 것이 없습니다. "검증팀 서브에이전트를 만들어"라고 말만 하면 됩니다.<br>
  [진행 팁] 1분 안에 왼쪽·오른쪽을 대비해서 읽고 넘어가세요.`
});

/* ========== 4. 4가지 점검 기준 ========== */
DECK.add({
  id:'p7-criteria', part:7, minutes:1,
  kicker:'PART 07 · 추가 과제', title:'검증팀에게 맡길 <em>4가지 점검 기준</em>',
  subtitle:'프롬프트의 “정확성·가독성·버튼 오류” = 앞의 세 기준 · 수업 흐름은 선생님이 최종 판단',
  html:`
  <div class="grid-4 fill">
    ${[['i36','정확성','교과서 내용 일치','용어·공식·핵심 개념이 틀리거나 빠진 곳은 없는지 교과서와 대조','top-blue'],
       ['i10','가독성','전자칠판 16:9 화면','글자가 너무 작거나 화면 밖으로 넘치지 않는지, 버튼 크기는 충분한지','top-green'],
       ['i37','기능성','인터랙션·퀴즈 작동','모든 버튼, 정답 공개, 타이머, 페이지 이동이 오류 없이 도는지','top-orange'],
       ['i38','수업 흐름','학생 눈높이·흥미','설명이 너무 길지 않은지, 학생 참여 요소가 자연스러운지 — 선생님이 마지막에 판단','top-blue']]
      .map(([ic,h,s,p,c])=>`<div class="card ${c}" style="display:flex;flex-direction:column;gap:14px">
        <img class="icon" src="assets/icons/${ic}.png" alt=""><h3 style="margin:0;font-size:40px">${h}</h3>
        <div style="font-weight:800;color:var(--blue);font-size:28px">${s}</div><p style="font-size:27px;color:var(--ink-2)">${p}</p></div>`).join('')}
  </div>
  <div class="callout" style="font-size:26px"><span class="ci">📂</span><div>교과서 단원 <b>PDF</b>가 <code>textbook</code> 폴더에 있으면 검증팀이 원문과 직접 대조합니다. 한글(.hwp) 파일은 AI가 못 읽는 경우가 많아 <b>한글에서 PDF로 저장</b>해 넣으세요.</div></div>`,
  detail:`
  <h3>한글(.hwp) 파일은 왜 안 돼요?</h3>
  <p>.hwp 는 한컴오피스 전용 형식이라 클로드 코드가 <b>직접 읽지 못하는 경우가 많습니다.</b> 읽지 못한 채 내용을 짐작해 채울 수 있어 위험합니다. PDF로 바꿔 넣으면 정확하게 읽습니다.</p>
  <h3>한글 파일을 PDF로 바꾸는 법</h3>
  <ol>
    <li>한글에서 파일을 엽니다.</li>
    <li>위 메뉴 <b>파일 → PDF로 저장하기</b>(또는 다른 이름으로 저장 → 파일 형식 PDF).</li>
    <li>가르칠 부분만 필요하면 <b>인쇄(Ctrl+P) → 프린터를 “Microsoft Print to PDF” → 쪽 범위 지정</b>으로 저장해도 됩니다.</li>
    <li>저장한 PDF를 <code>my-class-app\\textbook</code> 폴더에 넣습니다.</li>
  </ol>
  <h3>어떤 자료를 넣어도 되나요?</h3>
  <ul>
    <li>OK: 교과서 PDF(가르칠 2~4쪽), 교과서 사진(jpg/png), 직접 쓴 수업 메모(txt, md)</li>
    <li>주의: 스캔본 PDF는 글자를 못 읽을 수 있음 → 사진이나 메모로 보충</li>
    <li>금지: 학생 이름·성적 등 개인정보</li>
  </ul>
  <h3>4가지 기준 쉽게 풀기</h3>
  <table>
    <tr><th>기준</th><th>검증팀이 보는 것</th></tr>
    <tr><td>정확성</td><td>용어·공식·연도·개념이 교과서와 같은지</td></tr>
    <tr><td>가독성</td><td>전자칠판 맨 뒷자리에서 보이는 글씨 크기인지, 화면 밖으로 넘치지 않는지</td></tr>
    <tr><td>기능성(버튼 오류)</td><td>모든 버튼·정답 확인·타이머가 눌리고 맞게 움직이는지</td></tr>
    <tr><td>수업 흐름</td><td>설명이 너무 길지 않은지, 학생이 참여할 곳이 있는지</td></tr>
  </table>
  <h3>프롬프트에는 세 가지만 있던데요?</h3>
  <p>검증팀 프롬프트의 “교과서 정확성·가독성·버튼 오류”가 앞의 세 기준(정확성·가독성·기능성)입니다. <b>수업 흐름</b>은 우리 반 학생을 아는 선생님이 보고서를 읽고 직접 판단하는 것이 가장 정확합니다. 프롬프트는 모든 자료에서 같은 문장을 씁니다.</p>
  <div class="prompt">${VERIFY_PROMPT}</div>`,
  notes:`검증팀에게는 이 네 가지 관점을 주시면 됩니다. <b>정확성</b> — 교과서와 맞는지. <b>가독성</b> — 전자칠판에서 뒷자리까지 보이는지. <b>기능성</b> — 버튼과 퀴즈가 다 작동하는지. <b>수업 흐름</b> — 우리 학생 눈높이에 맞는지.<br>
  앞의 세 가지는 프롬프트의 "교과서 정확성·가독성·버튼 오류"로 검증팀이 보고, 수업 흐름은 보고서를 받은 뒤 선생님이 최종 판단하시면 됩니다.<br>
  [진행 팁] 특히 정확성은 AI가 가장 자주 틀리는 부분이라, 교과서 파일을 폴더에 넣어 두고 "원문과 대조해"라고 하는 것이 핵심이라고 강조하세요.`
});

/* ========== 5. 2회 반복 흐름 + 프롬프트 + 예시 보고 ========== */
DECK.add({
  id:'p7-loop', part:7, minutes:2,
  kicker:'PART 07 · 추가 과제', title:'검증 → 수정 <em>딱 2회</em>, 그리고 다시 올리기',
  subtitle:'1회차는 큰 오류, 2회차는 디테일 — 끝나면 같은 주소에 다시 배포',
  html:`
  <div class="p7-flow">
    <div><b>① 1회차 검증</b>안 눌리는 버튼·깨진 화면·오개념</div>
    <div><b>② 1회차 수정</b>구조·기능 보완</div>
    <div><b>③ 2회차 검증·수정</b>글씨 크기·터치감 마감</div>
    <div><b>④ 결과 보고</b>무엇을 고쳤는지 요약</div>
    <div style="border:3px solid var(--orange)"><b>⑤ 다시 배포</b>같은 주소 갱신 → 직접 눌러 확인</div>
  </div>
  <div class="row fill" style="gap:28px">
    <div class="col" style="flex:1.15;min-width:0">
      <div class="prompt fill" data-label="📋 연구실에서 그대로 복사 · 검증팀 2회 반복">${VERIFY_PROMPT}</div>
    </div>
    <div class="p7-rep" style="flex:1;min-width:0">
      <div class="h">클로드 코드 최종 보고 예시</div>
      <div><b>✔ 1회차</b> 퀴즈 3번 정답 판정 오류 수정, 핵심 용어를 교과서 표기로 통일</div>
      <div style="margin-top:12px"><b>✔ 2회차</b> 본문 글씨 확대, 마지막 장 버튼 겹침 해결, 타이머·페이지 이동 정상 확인</div>
      <div style="margin-top:12px"><b>✔ 배포</b> <span style="color:#7dd3fc">https://내프로젝트ID.web.app</span> 갱신 완료</div>
      <div style="margin-top:14px;color:#8e9bc6;font-size:23px">→ 브라우저에서 Ctrl+F5 로 달라진 화면 확인</div>
    </div>
  </div>`,
  detail:`
  <h3>추가 과제, 어떻게 해요? (연구실에서 혼자)</h3>
  <ol>
    <li>Claude 데스크톱 앱 → <b>Code</b> 탭 → 작업 폴더로 오늘 만든 <code>my-class-app</code> 선택.</li>
    <li>교과서 PDF가 <code>textbook</code> 폴더에 있는지 확인(정확성 대조용).</li>
    <li><b>백업 먼저</b>: “public/index.html을 public/index-백업.html로 복사해줘” — 검증팀이 고친 결과가 마음에 안 들면 이 파일로 되돌립니다.</li>
    <li>아래 프롬프트를 복사해 붙여 넣고 Enter.</li>
    <li>“허용할까요?” → 파일 만들기·고치기는 my-class-app 안이면 <b>허용(Yes)</b>. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 <b>허용</b>. 다른 폴더·삭제(delete, rm, del)·모르는 프로그램 설치는 <b>아니오(No)</b> 후 손 들기. ‘항상 허용’은 누르지 않기.</li>
    <li>검사·수정을 두 번 하므로 한 번 작업보다 오래 걸립니다(내용·사용자 수에 따라 다름). 그동안 다른 일을 하셔도 됩니다.</li>
    <li>끝나면 요약 보고서를 읽고, <b>Hosting URL을 열어 Ctrl+F5</b> 후 직접 눌러 봅니다.</li>
  </ol>
  <div class="prompt">${VERIFY_PROMPT}</div>
  <h3>배포 전에 먼저 확인하고 싶어요</h3>
  <p>프롬프트 마지막 문장 “다 되면 다시 배포해줘.”를 지우고 실행하세요. 결과를 <code>public/index.html</code> 더블클릭으로 확인한 뒤 마음에 들면 “다시 배포해줘”라고 하면 됩니다. 수업 중인 주소가 확인 전에 바뀌는 것을 막을 수 있습니다.</p>
  <h3>꼭 2번 해야 해요?</h3>
  <p>1회차에서 큰 오류를 고치다 보면 다른 곳이 살짝 어긋날 수 있어 2회차로 마무리합니다. 3번 이상은 시간·사용량만 늘고 효과가 크지 않습니다. 시간이 없으면 “2회”를 “1회”로 바꿔도 됩니다.</p>
  <h3>보고서 읽는 법</h3>
  <ul>
    <li>“무엇을 발견했고 → 무엇을 고쳤는지”를 확인합니다.</li>
    <li>“확인 필요”, “교과서에 없음” 같은 말이 있으면 그 부분을 교과서와 직접 비교하세요.</li>
    <li>보고서가 “정상”이라고 해도 <b>직접 화면을 눌러 보는 것</b>이 마지막 검증입니다.</li>
  </ul>
  <div class="warn">사용량 한도: 검증팀은 사용량을 많이 씁니다. 한도 안내가 뜨면 표시된 시간까지 기다렸다가 “이어서 해줘”라고 하면 됩니다.</div>`,
  notes:`연구실에서 오늘 만든 폴더를 열고 이 프롬프트를 그대로 붙여 넣으시면 됩니다. AI가 검증팀을 만들어 <b>1회차</b>에서 큰 오류를 잡고 고친 뒤, <b>2회차</b>에서 한 번 더 점검하며 디테일을 다듬습니다.<br>
  왜 2회일까요? 1회차에서 고치다 보면 다른 곳이 살짝 어긋나는 경우가 있는데, 2회차가 그걸 깔끔하게 마무리합니다. 그 이상 돌리면 시간과 사용량만 늘고 효과는 크지 않습니다.<br>
  끝나면 오른쪽처럼 무엇을 고쳤는지 보고서를 받고, 마지막 문장 "다 되면 다시 배포해줘" 덕분에 아까 받은 <b>같은 주소</b>에 업그레이드된 버전이 올라갑니다. 브라우저에서 Ctrl+F5로 확인하세요. 배포 전에 먼저 보고 싶으면 마지막 문장을 빼면 됩니다.<br>
  [진행 팁] 보고서를 그냥 믿지 말고 <b>직접 화면을 눌러 확인</b>하는 것이 마지막 검증이라고 덧붙이세요. 이 프롬프트는 실습지에도 있습니다.`
});

/* ========== 6. 3가지 마음가짐 ========== */
DECK.add({
  id:'p7-mind', part:7, minutes:1,
  kicker:'PART 07 · 그냥 하면 됩니다', title:'나머지는 그냥 하면 됩니다: <em>3가지 마음가짐</em>',
  subtitle:'첫 마중물을 부었으니 이제 부담 없이 교실에서 써 보세요',
  html:`
  <div class="grid-3 fill">
    ${[['i39','원칙 1','에러는 복붙이 답','빨간 글씨는 읽으려 애쓰지 마세요. <b>통째로 복사</b>해 클로드 코드에 붙여 넣으면 고쳐 줍니다.','top-orange'],
       ['i41','원칙 2','작게 시작해 키우기','처음부터 완벽한 앱 말고, <b>내일 쓸 1차시 자료 하나</b>부터 가볍게 만드세요.','top-blue'],
       ['i40','원칙 3','교실에서 쓰며 다듬기','학생들과 써 보며 나온 아이디어를 <b>한 줄 요청 → “다시 배포해줘”</b> 하면 끝입니다.','top-green']]
      .map(([ic,k,h,p,c],n)=>`<div class="card ${c} frag" style="display:flex;flex-direction:column;gap:18px;justify-content:center">
        <img class="icon" src="assets/icons/${ic}.png" alt="" style="width:120px;height:120px">
        <span class="badge" style="align-self:flex-start">${k}</span>
        <h3 style="font-size:44px;margin:0">${h}</h3><p style="font-size:29px">${p}</p></div>`).join('')}
  </div>`,
  notes:`오늘 연수를 마치며 세 가지만 기억해 주세요. (→ 키로 하나씩)<br>
  첫째, <b>에러는 복붙이 답</b>입니다. 빨간 글씨가 떠도 해석하려고 애쓰지 마시고 그대로 복사해서 붙여 넣으세요.<br>
  둘째, <b>작게 시작해서 키우기</b>. 한 학기 전체 자료를 한 번에 만들려고 하지 마시고, 내일 쓸 한 차시부터요.<br>
  셋째, <b>교실에서 쓰며 다듬기</b>. 학생들이 "선생님 이거 이렇게 되면 좋겠어요" 하면 쉬는 시간에 한 줄로 요청하고 다시 올리시면 됩니다.<br>
  [진행 팁] 스스로 해 보시면 선생님들이 훨씬 더 창의적으로 잘 만드신다는 말로 격려하며 넘어가세요.`
});

/* ========== 7. 확장 아이디어 ========== */
DECK.add({
  id:'p7-ideas', part:7, minutes:2,
  kicker:'PART 07 · 내일부터', title:'같은 방법으로 <em>이것도</em> 만들 수 있습니다',
  subtitle:'카드 속 한 줄 프롬프트를 복사해서 바로 시작해 보세요',
  html:`
  <div class="grid-2 fill" style="grid-auto-rows:1fr;gap:22px">
    ${[['i42','수행평가 안내 & 루브릭 웹','평가 기준·예시를 전자칠판과 학생 폰에 링크 하나로','국어 토론 수행평가 · 체육 실기 기준표','이 수행평가 계획서로 학생용 안내·루브릭 웹페이지를 만들어줘'],
       ['i23','시험 전 단원 복습 게임','핵심 문제로 스피드 퀴즈·카드 매칭','영어 단어 카드 매칭 · 역사 연표 퀴즈','이 단원 핵심 개념으로 모둠 대항 스피드 퀴즈 게임을 만들어줘'],
       ['i44','교과 원리 실험실','말로 어려운 원리를 슬라이더·애니메이션으로','수학 일차함수 기울기 · 과학 빛의 굴절','이 원리를 슬라이더로 값을 바꿔 보며 관찰하는 웹을 만들어줘'],
       ['i43','결과물 전시관','공개수업·동아리 작품을 웹 갤러리로','미술 작품전 · <b class="c-red">얼굴·이름 ✕, 동의한 것만</b>','이 폴더의 학생 작품 사진으로 웹 전시관을 만들어줘 (이름은 빼고)']]
      .map(([ic,h,p,ex,pr])=>`<div class="card p7-idea" style="display:flex;flex-direction:column;padding:24px 30px">
        <div style="display:flex;gap:24px;align-items:center"><img class="icon" src="assets/icons/${ic}.png" alt=""><div><h3 style="margin:0;font-size:36px">${h}</h3><p style="font-size:27px;color:var(--ink-2)">${p}</p></div></div>
        <div style="font-size:26px;margin-top:12px"><span class="badge green" style="font-size:22px;margin-right:10px">예</span>${ex}</div>
        <div class="prompt" data-label="" style="margin-top:auto">${pr}</div></div>`).join('')}
  </div>`,
  detail:`
  <h3>새 자료는 어떻게 시작해요?</h3>
  <ol>
    <li>바탕화면에 새 폴더를 만듭니다(영어 소문자 이름, 예: <code>review-game</code>). 안에 <code>textbook</code> 폴더를 만들고 자료(PDF·사진·메모)를 넣습니다.</li>
    <li>클로드 앱 Code 탭에서 그 폴더를 작업 폴더로 고르고 <b>새 대화</b>로 시작합니다.</li>
    <li>카드의 한 줄 프롬프트를 복사해 붙여 넣고, 끝에 <b>“public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.”</b>를 덧붙입니다. (선택) 한 줄 더: <code>인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.</code></li>
    <li>올릴 때는 콘솔에서 <b>새 프로젝트</b>(예: <code>sajik-07-music-2</code>)를 만들고 배포 프롬프트의 ID만 바꿉니다. 같은 ID로 올리면 <b>먼저 올린 자료가 바뀌어</b> 버립니다.</li>
  </ol>
  <h3>점수·투표 결과가 저장되나요?</h3>
  <p>오늘 방식(정적 웹 — 보여 주기만 하는 웹, 저장 서버 없음)은 <b>서버에 기록을 저장하지 않습니다.</b> 모둠 점수·체크 표시는 그 기기 브라우저에만 남고, 새로고침이나 다른 기기에서는 사라질 수 있습니다. 여러 학생 휴대폰의 투표를 한곳에 모으는 것도 안 됩니다 → “전자칠판 한 화면에서 교사가 입력하는” 방식으로 만드세요.</p>
  <h3>학생 작품 사진을 올려도 되나요?</h3>
  <ul>
    <li>공개 웹이라 누구나 볼 수 있습니다. <b>얼굴·이름·학번이 보이지 않게</b>, 학생(보호자) <b>동의를 받은 작품만</b>.</li>
    <li>파일 이름에 학생 이름이 들어 있지 않은지도 확인하세요.</li>
    <li>교과서 그림·악보·음원을 그대로 올리는 것은 저작권 문제가 될 수 있습니다.</li>
  </ul>
  <h3>루브릭이 뭐예요?</h3>
  <p>수행평가의 <b>채점 기준표</b>입니다. 평가 요소와 수준(상·중·하)별 설명을 표로 정리한 것으로, 학생에게 미리 보여 주면 목표가 분명해집니다.</p>`,
  notes:`교과서 수업자료만이 아닙니다. 오늘 해 보신 똑같은 흐름으로 수행평가 안내 페이지, 시험 전 복습 게임, 원리 실험실, 동아리 결과물 전시관까지 만들 수 있습니다.<br>
  카드마다 시작용 한 줄 프롬프트를 넣어 두었습니다. 복사 버튼을 눌러 바로 쓰시면 됩니다.<br>
  [진행 팁] 교과별 예를 하나씩 들어 주세요. 예) 수학: 일차함수 기울기 실험실, 영어: 단어 카드 매칭, 사회: 지도 퀴즈, 체육: 수행평가 루브릭. <b>전시관을 만들 때 학생 이름·얼굴 등 개인정보는 빼거나 동의를 받아야</b> 한다는 점도 꼭 말씀해 주세요 — 파이어베이스 주소는 공개 웹입니다.`
});

/* ========== 8. 마중물 체크리스트 ========== */
const DONE_ITEMS = [
  ['🧩','내 교과 단원으로 수업자료 웹 만들기','짧은 프롬프트 + 멀티 에이전트'],
  ['🚀','파이어베이스에 올려 나만의 주소 받기','“배포해줘” 프롬프트'],
  ['📱','내 스마트폰·전자칠판에서 열어 보기','QR로 나누기'],
  ['👀','동료 선생님 작품 구경하기','갤러리 워크']
];
DECK.add({
  id:'p7-checklist', part:7, minutes:1,
  kicker:'연수 마무리 · 마중물 체크리스트', title:'오늘의 마중물로 <em>내일의 교실</em>을 여세요',
  subtitle:'오늘 해낸 것을 눌러 체크해 보세요 — 다음 단원은 오른쪽 4단계 그대로',
  html:`
  <div class="row fill" style="gap:34px">
    <div class="col" style="flex:1.15;gap:14px">
      <h4 style="margin:0;font-size:26px;color:var(--muted)">✅ 오늘 해낸 것</h4>
      <div class="col" id="p7-chkList" style="gap:14px"></div>
      <div class="callout" id="p7-chkMsg" style="font-size:27px;padding:18px 26px"><span class="ci">💧</span><div></div></div>
    </div>
    <div class="card navy" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px;padding:30px 36px">
      <div style="font-size:28px;color:#9fb2ff;font-weight:800">다음 주 단원, 혼자서 4단계</div>
      ${[['i45','교과서 PDF를 textbook 폴더에 (한글은 PDF로)'],['i46','짧은 프롬프트로 멀티 에이전트 제작'],['i3','“배포해줘” 프롬프트로 업로드'],['i35','[추가 과제] 검증팀 2회로 완성도 UP']]
        .map(([ic,t],k)=>`<div style="display:flex;gap:22px;align-items:center;font-size:31px;color:#fff;line-height:1.35"><img class="icon" src="assets/icons/${ic}.png" alt="" style="width:80px;height:80px"><span><b style="color:var(--yellow)">${k+1}.</b> ${t}</span></div>`).join('')}
    </div>
  </div>`,
  mount(el, api){
    const box=el.querySelector('#p7-chkList'), msg=el.querySelector('#p7-chkMsg div');
    let st=api.store.get('p7-check',[0,0,0,0]);
    function draw(){
      box.innerHTML=DONE_ITEMS.map(([e,t,s],k)=>`<button class="p7-chk${st[k]?' on':''}" data-k="${k}"><span class="bx">${st[k]?'✓':''}</span><span style="font-size:36px">${e}</span><span>${t}<small>${s}</small></span></button>`).join('');
      box.querySelectorAll('.p7-chk').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k; st[k]=st[k]?0:1; api.store.set('p7-check',st); draw(); if(st.every(Boolean)) api.beep(); });
      const n=st.filter(Boolean).length;
      msg.innerHTML = n===4 ? '<b>4/4 완료!</b> 3시간 동안 수고하셨습니다. 이제 나머지는 <b>그냥 하시면</b> 됩니다 🎉'
                   : `<b>${n}/4</b> — 못 한 것이 있어도 괜찮아요. 실습지 순서대로 연구실에서 이어 가시면 됩니다.`;
    }
    draw();
  },
  detail:`
  <h3>다음 주 단원, 혼자서 하는 순서</h3>
  <ol>
    <li><b>폴더</b>: 바탕화면에 새 폴더(영어 소문자, 예: <code>unit2-music</code>) → 안에 <code>textbook</code> 폴더 → 교과서 PDF(가르칠 2~4쪽)·사진·메모 넣기. 한글(.hwp)은 한글에서 <b>PDF로 저장</b>해서.</li>
    <li><b>클로드 앱</b> → Code 탭 → 작업 폴더를 새 폴더로 → <b>새 대화</b>.</li>
    <li><b>분석</b>: <code>textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.</code></li>
    <li><b>제작</b>: <code>이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘. 기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</code> (선택) 뒤에 한 줄: <code>인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.</code></li>
    <li><b>확인</b>: <code>public/index.html</code> 더블클릭 → 고칠 점은 한 가지씩 요청.</li>
    <li><b>올리기</b>: 백업(“public/index.html을 public/index-백업.html로 복사해줘”) → 콘솔에서 새 프로젝트(<code>sajik-07-music-2</code> 등, 이미 있으면 콘솔 제안 ID 그대로) → 배포 프롬프트의 ID만 바꿔서.</li>
    <li><b>(선택)</b> 검증팀 2회 프롬프트.</li>
  </ol>
  <div class="tip">AI 작업 한 번은 보통 3~10분(내용·사용자 수에 따라 다름). 처음엔 오히려 시간이 들지만, 익숙해지면 다음 단원부터 빨라집니다.</div>
  <h3>공용 PC라면 꼭</h3>
  <ul>
    <li>명령 프롬프트(cmd)에서 <code>firebase logout</code></li>
    <li>크롬 오른쪽 위 프로필 → 로그아웃</li>
    <li>Claude 앱 → 계정 메뉴 → 로그아웃</li>
    <li>결과물(<code>public/index.html</code>)을 메신저·USB로 챙긴 뒤 <code>my-class-app</code> 폴더 삭제(프로젝트 ID·대화 기록이 남아 있음)</li>
  </ul>
  <p>체크 표시는 이 브라우저에만 저장됩니다.</p>`,
  notes:`오늘 3시간 동안 해낸 것을 함께 체크해 보겠습니다. 내 교과 단원 웹 만들기 — 체크! 파이어베이스 주소 받기 — 체크! 스마트폰에서 열어 보기 — 체크! 동료 작품 구경 — 체크!<br>
  그리고 다음 주 수업할 단원은 오른쪽 네 단계 그대로 하시면 됩니다. 교과서 PDF를 폴더에 넣고, 짧게 요청하고, "배포해줘"로 올리고, 여유가 있으면 검증팀 2회까지.<br>
  [진행 팁] 선생님들께 "다 체크하셨나요?" 물으며 강사가 직접 눌러 주세요. 체크 상태는 이 브라우저에 저장되므로, 다음 연수 전에는 다시 눌러 해제하면 됩니다.`
});

/* ========== 9. 참고 자료 ========== */
const REFS_A = [
  ['Claude 데스크톱 앱 내려받기','https://claude.com/download'],
  ['Claude Code 개요','https://code.claude.com/docs/en/overview'],
  ['Claude Code 서브에이전트 만들기','https://code.claude.com/docs/en/sub-agents'],
  ['Claude Code 에이전트 병렬 실행','https://code.claude.com/docs/en/agents'],
  ['Claude Code 모범 사례','https://code.claude.com/docs/en/best-practices'],
  ['Claude Cowork 소개','https://claude.com/product/cowork'],
  ['Claude Cowork 제품 가이드','https://claude.com/resources/guides/claude-cowork-product-guide/product-overview']
];
const REFS_B = [
  ['Firebase Hosting 시작하기','https://firebase.google.com/docs/hosting/quickstart?hl=ko'],
  ['Firebase 콘솔 (프로젝트 만들기)','https://console.firebase.google.com'],
  ['Firebase CLI 참고','https://firebase.google.com/docs/cli?hl=ko'],
  ['Node.js 내려받기 (LTS)','https://nodejs.org'],
  ['[커뮤니티] 에이전트 팀 vs 서브에이전트 (PyTorch KR)','https://discuss.pytorch.kr/t/claude-code-agent-teams/8931'],
  ['[커뮤니티] 서브에이전트는 컨텍스트 방화벽 (AX LABS)','https://theaxlabs.com/blog/subagents-are-context-firewalls'],
  ['[커뮤니티] Firebase CLI 설치·배포 가이드','https://raincoat98.github.io/backend/firebase/install-firebase/']
];
DECK.add({
  id:'p7-refs', part:7, minutes:1,
  kicker:'REFERENCES', title:'참고 자료 및 <em>공식 문서</em>',
  subtitle:'링크를 누르면 새 탭에서 열립니다 · 실습지에도 같은 목록이 있습니다',
  html:`
  <div class="grid-2 fill" style="gap:30px">
    <div class="card" style="padding:28px 32px"><h3 style="font-size:30px">🤖 Anthropic · Claude</h3><div class="p7-ref">
      ${REFS_A.map(([t,u])=>`<div><span>${t}</span><a href="${u}" target="_blank" rel="noopener">${u}</a></div>`).join('')}</div></div>
    <div class="card" style="padding:28px 32px"><h3 style="font-size:30px">🔥 Firebase · 도구 · 읽을거리</h3><div class="p7-ref">
      ${REFS_B.map(([t,u])=>`<div><span>${t}</span><a href="${u}" target="_blank" rel="noopener">${u}</a></div>`).join('')}</div></div>
  </div>`,
  notes:`오늘 연수 내용의 근거가 된 공식 문서들입니다. 왼쪽은 클로드 코드와 코워크, 오른쪽은 파이어베이스와 Node.js, 그리고 참고할 만한 커뮤니티 글입니다.<br>
  [진행 팁] 이 장은 길게 설명하지 말고 "실습지에 같은 링크가 있다"고만 안내하세요. 기능·화면은 자주 바뀌므로 막히면 공식 문서를 먼저 보시라고 권하세요.`
});

/* ========== 10. 감사 인사 + 실습지 안내 ========== */
DECK.add({
  id:'p7-thanks', part:7, layout:'dark', raw:true, minutes:1,
  title:'감사합니다',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="row" style="gap:70px;align-items:center">
      <div style="flex:1.3">
        <div class="kicker">${C.school} 교원 실습 연수 · ${C.date}</div>
        <div style="font-size:110px;font-weight:900;line-height:1.1;margin-top:20px">감사합니다 <span style="color:var(--yellow)">🙏</span></div>
        <div class="subtitle" style="font-size:36px;margin-top:26px;line-height:1.5">3시간 동안 수고하셨습니다.<br>이제 나머지는 <b style="color:#fff">선생님께서 그냥 하시면</b> 됩니다.</div>
        <div style="font-size:26px;color:#9fb2ff;margin-top:30px">강사 ${C.instructor}</div>
      </div>
      <div class="col" style="flex:1;gap:20px">
        <a href="handout.html" target="_blank" rel="noopener" class="card" style="text-decoration:none;color:var(--ink);display:flex;gap:22px;align-items:center;padding:28px 32px">
          <div style="font-size:64px">📄</div><div><h3 style="margin:0">실습지 <code>handout.html</code></h3><p style="font-size:26px;color:var(--ink-2)">오늘의 프롬프트·순서·문제 해결 한 장 정리</p></div></a>
        <div class="card" style="display:flex;gap:22px;align-items:center;padding:28px 32px;color:var(--ink)">
          <div style="font-size:64px">🗂️</div><div><h3 style="margin:0">샘플 <code>practice-kit</code> 폴더</h3><p style="font-size:24px;color:var(--ink-2)">교과별 샘플 14개 · 시연용 과학 ‘상태 변화’ · 프롬프트 모음<br><code style="font-size:21px">penedu.web.app/edutech/practice-kit.zip</code></p></div></div>
        <button class="btn orange" id="p7-hoQR" style="font-size:30px">▦ 실습지 QR로 받기</button>
        <div style="font-size:24px;color:#c5d0f0;line-height:1.4">🔐 공용 PC라면: cmd에서 <code>firebase logout</code> · 크롬·Claude 앱 로그아웃 · 결과물 챙긴 뒤 my-class-app 폴더 삭제</div>
      </div>
    </div>
  </div>`,
  mount(el, api){
    el.querySelector('#p7-hoQR').onclick=()=>{
      const base=location.href.split('#')[0].replace(/[^/]*$/,'');
      api.qr(base+'handout.html');
    };
  },
  notes:`3시간 동안 정말 수고 많으셨습니다. 오늘 함께 길어 올린 첫 마중물이 선생님들의 수업을 더 즐겁고 풍성하게 만드는 시작이 되길 바랍니다.<br>
  오늘 쓴 프롬프트와 순서, 문제 해결법은 <b>실습지(handout)</b>에 한 장으로 정리해 두었고, <b>practice-kit 폴더</b>(penedu.web.app/edutech/practice-kit.zip)에는 교과별 샘플 14개(samples 폴더, 기술·가정은 2개)와 오늘 강사 시연에 쓴 과학 단원, 프롬프트 모음(prompts.txt)이 들어 있습니다. 연구실에서 다시 해 보실 때 그대로 따라 하시면 됩니다. 감사합니다!<br>
  [진행 팁] '실습지 QR로 받기'를 누르면 이 연수 웹과 같은 위치의 handout.html 주소가 QR로 뜹니다. 연수 웹을 파이어베이스 등 공개 주소에 올려 두었을 때 스마트폰에서 열립니다(로컬에서 띄운 경우 다른 기기에서는 열리지 않음). 설문이 있다면 이 화면에서 안내하세요. 공용 PC를 쓰신 분께는 이 화면을 띄워 둔 채 <b>firebase logout → 크롬·Claude 앱 로그아웃 → 결과물을 메신저·USB로 챙긴 뒤 my-class-app 폴더 삭제</b>를 순서대로 부탁하세요. firebase 로그인이 남아 있으면 다음 사용자가 그 선생님 프로젝트에 올릴 수 있습니다. 연수 후 강사가 PC별로 한 번 순회 확인하면 안전합니다.`
});
})();
