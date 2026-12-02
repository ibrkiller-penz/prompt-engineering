/* PART 5 · ★ 내 교과 단원 만들기 (50분) — 핵심 실습
   데이터: window.SUBJECTS (assets/data/subjects.js)
   '📖 자세히 보기' 공용 조각: window.P4_DETAIL (slides/p4-follow.js 에서 정의) */
(function(){
const C = DECK.CONFIG;
const SUBJ = () => window.SUBJECTS || [];
const KEY_SUBJ = 'p5.subject', KEY_VAR = 'p5.variant';
const findSubj = id => SUBJ().find(s => s.id === id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nl = t => esc(t).replace(/\n/g, '<br>');
const goSlide = (api, id) => { const i = DECK.slides.findIndex(s => s.id === id); if (i >= 0) api.go(i); };
/* 교과 레시피(기술·가정처럼 영역이 둘인 교과는 alt 를 고를 수 있음) */
const recipeOf = (s, api) => (s && s.alt && api.store.get(KEY_VAR, 'main') === 'alt') ? Object.assign({}, s, s.alt) : s;
const curRecipe = api => recipeOf(findSubj(api.store.get(KEY_SUBJ, null)), api);

/* 공용 상세 설명 조각 (p4 파일이 먼저 로드됨) */
const DD = window.P4_DETAIL || {};
const D = k => DD[k] || '';
const WAIT_TXT = DD.WAIT_TXT || '보통 3~10분(내용·사용자 수에 따라 다름)';
const CHECK30 = DD.CHECK30 || ['용어·개념이 우리 교과서와 같다', '우리 학년 수준에 맞다', '도입–전개–정리가 45분에 맞다'];
const P_BACKUP = DD.P_BACKUP || 'public/index.html을 public/index-백업.html로 복사해줘.';
const P_RESTORE = DD.P_RESTORE || 'public/index-백업.html 내용으로 public/index.html을 되돌려줘.';
const P_OPTION = DD.P_OPTION || '인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.';

/* 결정 D 통일 프롬프트 */
const P_ANALYZE = 'textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.';
const P_CODE = '이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘. 기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.';
const P_CODE_VIEW = '이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘.\n기획·디자인·개발 서브에이전트로 나눠 작업하고\npublic/index.html에 저장해.\n글씨 크고 터치 버튼 큼직하게, 스크롤 없게.';

/* ---------- 이 파트 전용 스타일 (한 번만 주입) ---------- */
if (!document.getElementById('p5-style')) {
  const st = document.createElement('style'); st.id = 'p5-style';
  st.textContent = `
  .p5-emojis{display:flex;gap:18px;margin-top:54px;font-size:58px;flex-wrap:wrap}
  .p5-emojis span{width:92px;height:92px;border-radius:24px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center}
  /* 로드맵 */
  .p5-road{display:flex;flex-direction:column;gap:12px}
  .p5-road .r{flex:1;display:flex;align-items:center;gap:18px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px 16px 10px 22px;box-shadow:var(--shadow)}
  .p5-road .r.cur{border:3px solid var(--orange);background:var(--orange-soft)}
  .p5-road .tm{width:118px;color:var(--muted);font-size:22px;font-weight:800;font-variant-numeric:tabular-nums}
  .p5-road .ic{font-size:36px;width:46px;text-align:center}
  .p5-road .nm{flex:1;font-size:28px;font-weight:800}
  .p5-road .mn{font-size:24px;font-weight:800;color:var(--blue);width:62px;text-align:right}
  .p5-road .bar{height:8px;border-radius:4px;background:var(--blue-soft);margin-top:6px;overflow:hidden}
  .p5-road .bar i{display:block;height:100%;background:var(--blue)}
  /* 갤러리 */
  .p5-gal{display:flex;gap:28px;flex:1;min-height:0}
  .p5-tiles{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px;width:560px;flex:none}
  .p5-tile{border:2px solid var(--line);background:#fff;border-radius:16px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:inherit;box-shadow:var(--shadow);padding:6px;transition:transform .1s}
  .p5-tile .e{font-size:42px;line-height:1.1}
  .p5-tile .n{font-size:26px;font-weight:800;color:var(--ink)}
  .p5-tile:active{transform:scale(.96)}
  .p5-tile.on{border:3px solid var(--blue);background:var(--blue-soft)}
  .p5-tile.on .n{color:var(--blue)}
  .p5-detail{flex:1;min-width:0;min-height:0;overflow:hidden;background:#fff;border-radius:var(--r);border:1px solid var(--line);box-shadow:var(--shadow);padding:24px 32px;display:flex;flex-direction:column;gap:14px}
  .p5-detail .hd{display:flex;align-items:center;gap:20px}
  .p5-detail .hd .e{font-size:64px;line-height:1}
  .p5-detail .hd .u{font-size:33px;font-weight:900;line-height:1.25}
  .p5-detail .hd .sm{font-size:21px;color:var(--muted);font-weight:700;margin-top:2px}
  .p5-detail .idea{font-size:26px;line-height:1.42;font-weight:600}
  .p5-feat{display:flex;flex-wrap:wrap;gap:10px}
  .p5-feat span{background:var(--green-soft);color:#0b6e48;border-radius:12px;padding:6px 14px;font-size:23px;font-weight:700}
  .p5-detail .prompt{font-size:23px;padding:20px 28px;line-height:1.45}
  .p5-var{margin-left:auto;flex:none;font:inherit;font-size:22px;font-weight:800;border-radius:12px;padding:10px 16px;border:2px solid var(--orange);background:var(--orange-soft);color:#b24a12;cursor:pointer}
  .p5-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:var(--muted);font-size:32px;text-align:center}
  /* 단계 슬라이드 */
  .p5-top{display:flex;gap:26px;align-items:stretch}
  .p5-top .prompt{flex:1;font-size:28px;line-height:1.5;margin:0}
  .p5-cp{width:440px;flex:none;display:flex;flex-direction:column;gap:14px;justify-content:space-between;background:var(--yellow-soft);border:2px solid #ffe08a;border-radius:var(--r);padding:22px 26px}
  .p5-cp .t{font-size:22px;font-weight:900;color:#a36a00}
  .p5-cp .d{font-size:26px;line-height:1.4;font-weight:700}
  .p5-help{display:grid;grid-template-columns:1fr 1fr;gap:26px;flex:1;min-height:0}
  .p5-help .card{padding:22px 30px;display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden}
  .p5-help h3{font-size:30px;margin:0 0 4px}
  .p5-help ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:14px}
  .p5-help li{font-size:26px;line-height:1.4}
  .p5-help .good li::before{content:"✓ ";color:var(--green);font-weight:900}
  .p5-help .stuck li b{color:var(--red)}
  .p5-tabs{display:flex;gap:10px;align-items:center}
  .p5-tabs button{font:inherit;font-size:23px;font-weight:800;border-radius:12px;padding:9px 18px;border:2px solid var(--line);background:#fff;color:var(--ink-2);cursor:pointer}
  .p5-tabs button.on{background:var(--navy);border-color:var(--navy);color:#fff}
  /* 탭해서 복사하는 칩 */
  .p5-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  .p5-chip{font:inherit;text-align:left;cursor:pointer;background:#fff;border:2px solid var(--line);border-radius:16px;padding:10px 18px;font-size:25px;line-height:1.35;font-weight:700;box-shadow:var(--shadow);display:flex;gap:12px;align-items:center}
  .p5-chip .k{font-size:34px;flex:none}
  .p5-chip small{display:block;font-size:20px;color:var(--muted);font-weight:600}
  .p5-chip.done{border-color:var(--green);background:var(--green-soft)}
  .p5-chip.subj{background:var(--blue-soft);border-color:#c6d3ff}
  /* 체크 목록 */
  .p5-checks{display:flex;flex-direction:column;gap:12px}
  .p5-ck{font:inherit;cursor:pointer;display:flex;align-items:center;gap:16px;text-align:left;background:#fff;border:2px solid var(--line);border-radius:14px;padding:12px 18px;font-size:26px;font-weight:700;line-height:1.35}
  .p5-ck .b{width:40px;height:40px;border-radius:10px;border:3px solid #b8c1d9;flex:none;display:flex;align-items:center;justify-content:center;font-size:26px;color:#fff}
  .p5-ck.on{border-color:var(--green);background:var(--green-soft)}
  .p5-ck.on .b{background:var(--green);border-color:var(--green)}
  /* 내 교과로 바꾸기 3단계 체크 */
  .p5-sw{font:inherit;cursor:pointer;display:flex;align-items:center;gap:22px;text-align:left;width:100%;background:#fff;border:3px solid var(--line);border-radius:20px;padding:18px 24px;box-shadow:var(--shadow);color:var(--ink)}
  .p5-sw .bx{width:62px;height:62px;border-radius:14px;border:4px solid #b8c1d9;flex:none;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#fff}
  .p5-sw h3{margin:0;font-size:33px;font-weight:900;line-height:1.25}
  .p5-sw p{margin:4px 0 0;font-size:24px;line-height:1.4;color:var(--ink-2);font-weight:600}
  .p5-sw.on{border-color:var(--green);background:var(--green-soft)}
  .p5-sw.on .bx{background:var(--green);border-color:var(--green)}
  .p5-tree{font-family:var(--mono);font-size:24px;line-height:1.6;white-space:pre;margin:0;color:var(--ink)}
  .p5-tree s{color:var(--red)} .p5-tree b{color:var(--green)}
  /* 좌석 현황판 */
  .p5-board{display:flex;gap:26px;flex:1;min-height:0}
  .p5-seats{flex:1;display:grid;gap:12px;min-width:0}
  .p5-seat{font:inherit;cursor:pointer;border-radius:16px;border:3px solid var(--line);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;user-select:none;-webkit-user-select:none;touch-action:manipulation;padding:2px;min-height:0}
  .p5-seat .no{position:absolute;left:10px;top:6px;font-size:20px;font-weight:800;color:var(--muted)}
  .p5-seat .lb{font-size:26px;font-weight:900}
  .p5-seat .ic{font-size:30px;line-height:1.1}
  .p5-seat.s1{background:var(--blue-soft);border-color:#9fb4ff}.p5-seat.s1 .lb{color:var(--blue)}
  .p5-seat.s2{background:var(--orange-soft);border-color:#ffb592}.p5-seat.s2 .lb{color:#c24a17}
  .p5-seat.s3{background:var(--green);border-color:var(--green)}.p5-seat.s3 .lb,.p5-seat.s3 .no{color:#fff}
  .p5-seat.help{border-color:var(--red);box-shadow:0 0 0 4px rgba(224,56,74,.35);animation:p5pulse 1.1s infinite}
  .p5-seat .sos{position:absolute;right:6px;top:2px;font-size:28px}
  @keyframes p5pulse{50%{box-shadow:0 0 0 10px rgba(224,56,74,.12)}}
  .p5-side{width:400px;flex:none;display:flex;flex-direction:column;gap:12px}
  .p5-sum{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 18px;font-size:26px;font-weight:800}
  .p5-sum i{width:26px;height:26px;border-radius:8px;flex:none;border:2px solid var(--line)}
  .p5-sum span{flex:1}
  .p5-sum b{font-size:34px;font-variant-numeric:tabular-nums}
  .p5-sum.help{background:var(--red-soft);border-color:#f7c3ca;color:var(--red)}
  .p5-ctl{display:flex;align-items:center;gap:10px;font-size:24px;font-weight:800}
  .p5-ctl button{font:inherit;font-size:26px;font-weight:900;width:52px;height:52px;border-radius:12px;border:2px solid var(--line);background:#fff;cursor:pointer}
  .p5-ctl b{min-width:52px;text-align:center;font-size:32px}
  /* 짝 피드백 */
  .p5-q{flex:1;display:flex;align-items:center;gap:22px;cursor:pointer;font:inherit;text-align:left;background:#fff;border:2px solid var(--line);border-radius:var(--r);padding:18px 26px;box-shadow:var(--shadow)}
  .p5-q .n{width:60px;height:60px;border-radius:50%;background:var(--blue);color:#fff;font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center;flex:none}
  .p5-q .t{flex:1;font-size:34px;font-weight:800;line-height:1.35}
  .p5-q .t small{display:block;font-size:25px;color:var(--muted);font-weight:600;margin-top:2px}
  .p5-q .v{font-size:46px;width:64px;text-align:center}
  `;
  document.head.appendChild(st);
}

/* 탭하면 복사되는 칩 연결 */
function bindChips(el, api){
  el.querySelectorAll('.p5-chip[data-copy]').forEach(b => {
    if (b.dataset.bound) return; b.dataset.bound = 1;
    b.addEventListener('click', () => { api.copyText(b.dataset.copy); b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1200); });
  });
}
function bindTimers(el, api){
  el.querySelectorAll('[data-timer]').forEach(b => {
    if (b.dataset.bound) return; b.dataset.bound = 1;
    b.addEventListener('click', () => { api.timer(+b.dataset.timer); api.toast(`${b.dataset.timer}분 타이머 시작`); });
  });
}
const helpCols = (good, stuck) => `
  <div class="p5-help">
    <div class="card green good"><h3>🟢 잘 되고 있다는 신호</h3><ul>${good.map(g => `<li>${g}</li>`).join('')}</ul></div>
    <div class="card red stuck"><h3>🆘 막혔을 때</h3><ul>${stuck.map(([q, a]) => `<li><b>${q}</b> → ${a}</li>`).join('')}</ul></div>
  </div>`;
const checkpoint = (txt, min, label) => `
  <div class="p5-cp">
    <div><div class="t">✋ 체크포인트</div><div class="d">${txt}</div></div>
    <button class="btn orange" data-timer="${min}">⏱️ ${label || min + '분 타이머'}</button>
  </div>`;

/* 50분 단계 정의 (슬라이드 minutes 합과 같게: 10 + 6 + 13 + 12 + 5 + 4 = 50) */
const STAGES = [
  {name:'준비 · 단원 · 자료 바꾸기', min:10, ic:'🎯', slide:'p5-choose'},
  {name:'분석 프롬프트',            min:6,  ic:'🔎', slide:'p5-analyze'},
  {name:'코딩 (멀티 에이전트)',      min:13, ic:'⚙️', slide:'p5-code'},
  {name:'확인 · 한 줄 수정',         min:12, ic:'🛠️', slide:'p5-check'},
  {name:'기능 1개 추가 (선택)',      min:5,  ic:'➕', slide:'p5-feature'},
  {name:'짝 피드백',                 min:4,  ic:'👥', slide:'p5-pair'}
];

/* =========================================================
   1. 섹션 표지
   ========================================================= */
DECK.add({
  id:'p5-section', part:5, layout:'dark', raw:true, minutes:1,
  title:'이제 선생님 차례: 내 교과 단원 하나 만들기',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="section-num">05</div>
    <div class="kicker" style="margin-top:18px">PART 05 · 핵심 실습 50분</div>
    <div class="section-title">이제 선생님 차례:<br><span style="color:var(--yellow)">내 교과 단원 하나</span> 만들기</div>
    <div class="subtitle" style="font-size:34px;margin-top:24px">50분 뒤, 선생님 교과의 첫 전자칠판 수업자료가 화면에 뜹니다</div>
    <div class="p5-emojis" id="p5-emo"></div>
  </div>`,
  mount(el){
    const b = el.querySelector('#p5-emo'); if (b.dataset.done) return; b.dataset.done = 1;
    b.innerHTML = SUBJ().map(s => `<span title="${esc(s.name)}">${s.emoji}</span>`).join('');
  },
  notes:`자, 쉬는 시간 잘 보내셨나요? 지금부터가 오늘 연수의 <b>심장</b>입니다.<br>
  앞에서는 제 단원을 함께 따라 만들었다면, 이제는 <b>선생님 교과의 단원 하나</b>를 직접 만드십니다. 방법은 방금 해 본 것과 똑같습니다. 재료만 선생님 교과서로 바꾸면 됩니다.<br>
  50분 뒤에는 모든 분 화면에 선생님만의 전자칠판 자료가 떠 있을 거예요. 완벽하지 않아도 됩니다. <b>“뜨면 성공”</b>입니다.<br>
  [진행 팁] 휴식 후 자리에 앉는 동안 이 화면을 띄워 두세요. 아래 교과 아이콘을 가리키며 “어떤 교과든 레시피가 준비돼 있습니다”라고 안심시키면 좋습니다.`
});

/* =========================================================
   2. 미션 + 50분 로드맵
   ========================================================= */
DECK.add({
  id:'p5-mission', part:5, minutes:2,
  kicker:'PART 05 · 미션', title:'미션: <em>내 교과 단원 1개</em>를 전자칠판에 띄우기',
  subtitle:'단계마다 ▶를 누르면 그 단계 시간만큼 타이머가 시작됩니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="col" style="flex:.8">
      <div class="card navy" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px">
        <div style="font-size:26px;color:#9fb2ff;font-weight:800">완성 기준은 딱 3가지</div>
        <ul class="list check">
          <li style="color:#fff">내 교과 <b style="color:var(--yellow)">핵심 개념 1~2개</b>가 한 화면에</li>
          <li style="color:#fff">학생이 <b style="color:var(--yellow)">직접 누르는 활동 1개</b></li>
          <li style="color:#fff"><code>public/index.html</code> 로 <b style="color:var(--yellow)">저장</b>되어 있기</li>
        </ul>
      </div>
      <div class="callout blue"><span class="ci">💡</span><div>완벽함보다 <b>“뜨면 성공”</b>. 다음 파트에서 이 파일을 그대로 인터넷에 올립니다.</div></div>
    </div>
    <div class="p5-road" id="p5-road" style="flex:1.2"></div>
  </div>`,
  mount(el, api){
    const box = el.querySelector('#p5-road');
    const cur = api.store.get('p5.stage', -1);
    const maxMin = Math.max(...STAGES.map(s => s.min));
    let t = 0;
    box.innerHTML = STAGES.map((s, i) => { const a = t; t += s.min; return `
      <div class="r${i === cur ? ' cur' : ''}" data-i="${i}">
        <div class="tm">${a}′–${t}′</div><div class="ic">${s.ic}</div>
        <div style="flex:1"><div class="nm">${s.name}</div><div class="bar"><i style="width:${s.min / maxMin * 100}%"></i></div></div>
        <div class="mn">${s.min}분</div>
        <button class="btn sm orange" data-go="${i}">▶ 시작</button>
        <button class="btn sm ghost" data-sl="${i}" title="이 단계 슬라이드로">→</button>
      </div>`; }).join('');
    box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
      const i = +b.dataset.go; api.store.set('p5.stage', i); api.timer(STAGES[i].min);
      box.querySelectorAll('.r').forEach((r, k) => r.classList.toggle('cur', k === i));
      api.toast(`${STAGES[i].name} · ${STAGES[i].min}분 타이머 시작`);
    });
    box.querySelectorAll('[data-sl]').forEach(b => b.onclick = () => goSlide(api, STAGES[+b.dataset.sl].slide));
  },
  notes:`미션은 단 하나, <b>내 교과 단원 하나를 전자칠판에 띄우는 것</b>입니다.<br>
  완성 기준은 세 가지예요. 핵심 개념 한두 개가 한 화면에 보이고, 학생이 직접 누르는 활동이 하나 있고, public 폴더 안에 index.html로 저장돼 있으면 됩니다. 이 세 가지만 되면 다음 파트에서 바로 인터넷 주소로 올릴 수 있습니다.<br>
  오른쪽이 50분 지도입니다. 준비(단원 고르기·자료 바꾸기) 10분, 분석 6분, 코딩 13분, 확인과 수정 12분, 기능 하나 추가 5분(선택), 마지막 짝 피드백 4분입니다. 코딩 13분 안에는 AI가 일하는 동안 기다리는 시간(보통 3~10분)이 들어 있습니다.<br>
  [진행 팁] 각 단계 시작 시 해당 줄의 <b>▶ 시작</b>을 누르면 타이머가 뜨고 현재 단계가 주황색으로 표시됩니다(이 기기 브라우저에 기억). <b>→</b>는 그 단계 슬라이드로 바로 이동합니다.<br>
  [진행 팁] 시간이 밀리면 ‘기능 1개 추가’는 건너뛰고 확인·수정을 먼저 보장하세요. “뜨는 것”이 우선입니다.`,
  detail:`
<h3>50분 동안 무엇을 하나요?</h3>
<table>
  <thead><tr><th>단계</th><th>시간</th><th>할 일</th></tr></thead>
  <tbody>
    <tr><td>① 준비</td><td>10분</td><td>단원 고르기 → 레시피 보기 → textbook 자료 바꾸기 → 새 대화</td></tr>
    <tr><td>② 분석</td><td>6분</td><td>“textbook 폴더 읽고 …” 프롬프트, 교사의 눈으로 확인</td></tr>
    <tr><td>③ 코딩</td><td>13분</td><td>코딩 프롬프트 → ${WAIT_TXT} 기다리기</td></tr>
    <tr><td>④ 확인·수정</td><td>12분</td><td>브라우저로 열기 → 한 줄씩 고치기</td></tr>
    <tr><td>⑤ 기능 추가</td><td>5분</td><td>(선택) 기능 하나 더 넣기</td></tr>
    <tr><td>⑥ 짝 피드백</td><td>4분</td><td>짝 화면을 학생 눈으로 보기</td></tr>
  </tbody>
</table>
<h3>‘public/index.html로 저장’은 어디서 확인해요?</h3>
<ol>
  <li>파일 탐색기(노란 폴더 아이콘) → 바탕 화면 → <b>my-class-app</b></li>
  <li>그 안에 <b>public</b> 폴더가 있고, 그 안에 <b>index</b>(또는 index.html) 파일이 있으면 OK</li>
</ol>
<div class="tip">시간이 모자라면 ⑤는 건너뛰어도 됩니다. <b>화면이 뜨는 것</b>이 오늘의 성공입니다.</div>`
});

/* =========================================================
   3. 단원 고르기 기준 + 저작권·공개 범위
   ========================================================= */
DECK.add({
  id:'p5-choose', part:5, minutes:2,
  kicker:'PART 05 · 1단계 준비 (10분) · 단원 고르기', title:'단원은 <em>작게</em> 고를수록 성공합니다',
  subtitle:'오늘은 “한 학기”가 아니라 “한 차시”입니다',
  html:`
  <div class="grid-3 fill">
    <div class="card top-blue" style="display:flex;flex-direction:column;gap:14px">
      <h3>🎯 작게 시작</h3>
      <ul class="list" style="gap:14px">
        <li style="font-size:27px"><b>1차시</b> 분량 (45분 수업 하나)</li>
        <li style="font-size:27px">핵심 개념 <b>1~2개</b>만</li>
        <li style="font-size:27px">교과서 <b>2~4쪽</b> 정도</li>
        <li style="font-size:27px">학생이 <b>누를 활동 1개</b>가 떠오르는 곳</li>
      </ul>
    </div>
    <div class="card top-orange" style="display:flex;flex-direction:column;gap:12px">
      <h3>🛡️ 공개 전 안전</h3>
      <ul class="list x" style="gap:12px">
        <li style="font-size:25px">결과 주소는 <b>누구나 볼 수 있는 공개 웹</b></li>
        <li style="font-size:25px"><b>교과서 그림·본문 통째, 시 전문, 악보·음원</b>은 넣지 않기 → 요약·직접 쓴 문장으로</li>
        <li style="font-size:25px"><b>학생 이름·사진·연락처</b>는 넣지 않기 → 번호로</li>
      </ul>
    </div>
    <div class="card top-green" style="display:flex;flex-direction:column;gap:12px">
      <h3>✅ 내 단원 자가 점검</h3>
      <div class="p5-checks" id="p5-chk"></div>
      <div id="p5-chkMsg" style="font-size:24px;font-weight:800;color:var(--muted);margin-top:auto">눌러서 체크해 보세요</div>
    </div>
  </div>
  <div class="callout blue"><span class="ci">📄</span><div><b>한글 파일(.hwp)은 PDF로 저장</b>해서 넣기 · 두꺼운 PDF는 <b>필요한 쪽만</b> 저장 · 방법은 <b>📖 자세히 보기</b></div></div>`,
  mount(el){
    const box = el.querySelector('#p5-chk'), msg = el.querySelector('#p5-chkMsg');
    if (box.dataset.done) return; box.dataset.done = 1;
    const items = ['1차시 분량이다', '핵심 개념이 1~2개다', '자료(PDF·사진·메모)가 있다', '개인정보·저작권 자료를 공개하지 않는다'];
    box.innerHTML = items.map(t => `<button class="p5-ck"><span class="b">✓</span>${t}</button>`).join('');
    const upd = () => {
      const n = box.querySelectorAll('.p5-ck.on').length;
      msg.innerHTML = n === items.length ? '<span class="c-green">🚀 준비 완료! 다음은 레시피 고르기</span>' : `${n} / ${items.length} 체크`;
    };
    box.querySelectorAll('.p5-ck').forEach(b => b.onclick = () => { b.classList.toggle('on'); upd(); });
  },
  notes:`단원을 고를 때 가장 많이 하시는 실수가 <b>너무 크게 고르는 것</b>입니다. “1단원 전체”가 아니라 “1단원 2차시”처럼 <b>수업 한 시간 분량</b>, 교과서 2~4쪽 정도를 골라 주세요. 핵심 개념은 한두 개면 충분합니다.<br>
  두 번째는 안전입니다. 오늘 만든 자료는 다음 파트에서 <b>누구나 볼 수 있는 인터넷 주소</b>로 공개됩니다. 교과서 그림·사진·본문을 통째로, 시 전문이나 악보·음원·가사를 그대로 넣어 공개하면 저작권 문제가 생길 수 있습니다. 요약하거나 직접 쓴 문장, AI가 그린 도형으로 바꾸시면 됩니다. 학생 이름이나 사진 같은 개인정보는 절대 넣지 않습니다. textbook 폴더에 교과서를 넣어 AI가 읽게 하는 것은 내 수업 준비용이고, 공개는 결과물만 한다는 점을 구분해 주세요.<br>
  교과서 파일이 없으신 분은 걱정하지 마세요. 메모장에 핵심 개념 3~5줄만 써서 넣으셔도 충분하고, 실습 키트 samples 폴더에 교과별 예시 파일도 있습니다.<br>
  [진행 팁] 단원 결정을 2분 넘게 고민하는 분께는 “다음 주에 실제로 가르칠 차시”를 고르시라고 권하세요. 한글 파일만 가져온 분이 많으면 ‘📖 자세히 보기’의 PDF 저장 방법을 화면에 띄워 함께 해 보세요.`,
  detail: D('PDF') + `
<h3>교과서를 textbook 폴더에 넣어도 저작권 문제 없나요?</h3>
<p>내 수업 준비를 위해 AI가 읽게 하는 것과, 결과물을 <b>인터넷에 공개</b>하는 것은 다릅니다. 공개되는 결과물에는 교과서 그림·사진·본문을 통째로 넣지 말고, 핵심을 요약하거나 직접 쓴 문장·직접 그린 도형으로 바꾸세요. 학교·교육청의 저작권 안내가 있으면 그 기준을 따릅니다.</p>
<h3>교과별로 특히 조심할 것</h3>
<ul>
  <li><b>국어</b>: 시·소설 전문 → 직접 쓴 짧은 예시나 출처를 밝힌 짧은 인용</li>
  <li><b>음악</b>: 교과서 곡의 악보·음원·가사 → 음계, 직접 만든 가락</li>
  <li><b>미술</b>: 작품 이미지 → 저작권 확인, 학생 작품은 동의 후</li>
  <li><b>사회</b>: 지도 → 독도·동해 표기와 영토 표현 확인</li>
</ul>`
});

/* =========================================================
   4. 교과별 레시피 갤러리
   ========================================================= */
DECK.add({
  id:'p5-gallery', part:5, minutes:3,
  kicker:'PART 05 · 1단계 준비 · 교과별 레시피', title:'내 교과를 누르면 <em>만들 거리와 프롬프트</em>가 나옵니다',
  html:`<div class="p5-gal"><div class="p5-tiles" id="p5-tiles"></div><div class="p5-detail" id="p5-det"></div></div>`,
  mount(el, api){
    const tiles = el.querySelector('#p5-tiles'), det = el.querySelector('#p5-det');
    const list = SUBJ();
    if (!list.length) { det.innerHTML = '<div class="p5-empty">⚠️ 교과 데이터(subjects.js)를 불러오지 못했습니다</div>'; return; }
    const show = id => {
      const base = findSubj(id);
      tiles.querySelectorAll('.p5-tile').forEach(t => t.classList.toggle('on', t.dataset.id === id));
      if (!base) {
        det.innerHTML = `<div class="p5-empty"><div style="font-size:96px">👈</div><div>왼쪽에서 <b class="c-blue">선생님 교과</b>를 눌러 보세요<br><span style="font-size:26px">예시 단원 · 만들 자료 · 그대로 쓰는 프롬프트가 나옵니다</span></div></div>`;
        return;
      }
      const s = recipeOf(base, api), isAlt = s !== base;
      det.innerHTML = `
        <div class="hd"><div class="e">${s.emoji}</div><div style="min-width:0"><span class="badge">${esc(base.name)}${isAlt ? ' · ' + esc(base.alt.label || '다른 영역') : ''} · 예시 단원</span><div class="u">${esc(s.unit)}</div>${s.sample ? `<div class="sm">📄 자료가 없으면: practice-kit/samples의 <code>${esc(s.sample)}</code> → textbook 폴더로 복사</div>` : ''}</div>
          ${base.alt ? `<button class="p5-var" data-var>${isAlt ? '↩ ' + esc(base.mainLabel || '기본 영역') : '🔁 ' + esc(base.alt.label || '다른 영역')} 레시피</button>` : ''}</div>
        <div class="idea">💡 ${esc(s.idea)}</div>
        <div class="p5-feat">${s.features.map(f => `<span>✓ ${esc(f)}</span>`).join('')}</div>
        <div class="prompt" data-label="코딩 프롬프트 · 분석(2단계) 뒤에 그대로 입력">${nl(s.prompt)}<button class="copy-btn">복사</button></div>
        <div class="callout" style="padding:14px 24px;font-size:24px;margin-top:auto"><span class="ci" style="font-size:34px">⚠️</span><div>${esc(s.tip)}</div></div>`;
      const b = det.querySelector('.copy-btn');
      b.onclick = e => { e.stopPropagation(); api.copyText(s.prompt, b); };
      const v = det.querySelector('[data-var]');
      if (v) v.onclick = () => { api.store.set(KEY_VAR, isAlt ? 'main' : 'alt'); show(id); };
    };
    tiles.innerHTML = list.map(s => `<button class="p5-tile" data-id="${s.id}"><span class="e">${s.emoji}</span><span class="n">${esc(s.name)}</span></button>`).join('');
    tiles.querySelectorAll('.p5-tile').forEach(t => t.onclick = () => {
      if (api.store.get(KEY_SUBJ, null) !== t.dataset.id) api.store.set(KEY_VAR, 'main');
      api.store.set(KEY_SUBJ, t.dataset.id); show(t.dataset.id);
    });
    show(api.store.get(KEY_SUBJ, null));
  },
  notes:`이 화면이 오늘의 <b>레시피 북</b>입니다. 선생님 교과를 한 번 눌러 보세요. 예시 단원, 만들 자료 아이디어, 들어갈 기능 3가지, 그리고 그대로 복사해 쓰는 <b>코딩 프롬프트</b>가 나옵니다. 모든 레시피 프롬프트에는 “public/index.html에 저장”과 “글씨 크고 터치 버튼 큼직하게, 스크롤 없게”가 이미 들어 있습니다.<br>
  예를 들어 수학은 일차함수 기울기 슬라이더, 영어는 듣기 단어 퀴즈, 음악은 계이름 건반, 체육은 서킷 트레이닝 타이머가 나옵니다. 기술·가정은 오른쪽 위 버튼으로 기술 영역 레시피로 바꿀 수 있습니다. <b>예시 단원이 내 진도와 달라도 괜찮습니다.</b> 프롬프트의 단원 이름과 활동만 내 것으로 바꾸면 됩니다.<br>
  자료를 못 가져오신 분은 practice-kit/samples 폴더에서 <b>내 교과 이름의 파일</b>(예: 국어.md)을 textbook 폴더로 복사하시면, 레시피 단원과 내용이 맞습니다. 파일 이름은 단원 이름 아래에 적혀 있습니다.<br>
  [진행 팁] 3~4개 교과를 직접 눌러 시연하세요(청중 교과 위주). 마지막으로 누른 교과는 기억되어, 뒤의 “코딩” 슬라이드에 그 교과 프롬프트가 자동으로 나옵니다(이 기기 브라우저 기준). 레시피에 없는 교과(한문·보건·특수 등)는 “기타·창체”의 틀을 가져와 단원·활동만 바꿔 쓰게 안내하세요.`,
  detail:`
<h3>레시피는 어떻게 쓰나요?</h3>
<ol>
  <li>왼쪽에서 <b>내 교과</b>를 누릅니다.</li>
  <li>예시 단원과 아이디어를 읽어 봅니다. 내 단원과 다르면 프롬프트 속 <b>단원 이름·활동만</b> 바꿔 쓰면 됩니다.</li>
  <li>프롬프트는 <b>2단계 분석이 끝난 뒤</b> 3단계 코딩 슬라이드에서 붙여넣습니다. (코딩 슬라이드에 같은 프롬프트가 자동으로 나와요)</li>
</ol>
<h3>내 교과서 자료가 없어요</h3>
<p>practice-kit/samples 폴더에서 <b>내 교과 이름의 파일</b>(예: 국어.md)을 textbook 폴더로 복사하세요. 단원 이름 아래에 파일 이름이 적혀 있어요. 레시피와 <b>같은 단원</b>으로 맞춰 둔 연수용 예시 자료입니다.</p>
<table>
  <thead><tr><th>교과</th><th>파일</th><th>교과</th><th>파일</th></tr></thead>
  <tbody>
    <tr><td>국어</td><td>국어.md</td><td>도덕</td><td>도덕.md</td></tr>
    <tr><td>영어</td><td>영어.md</td><td>기술·가정</td><td>기술가정.md · 기술.md</td></tr>
    <tr><td>수학</td><td>수학.md</td><td>정보</td><td>정보.md</td></tr>
    <tr><td>과학</td><td>과학.md</td><td>음악</td><td>음악.md</td></tr>
    <tr><td>사회</td><td>사회.md</td><td>미술</td><td>미술.md</td></tr>
    <tr><td>역사</td><td>역사.md</td><td>체육</td><td>체육.md</td></tr>
    <tr><td colspan="2"></td><td>기타·창체</td><td>기타창체.md</td></tr>
  </tbody>
</table>
<h3>프롬프트를 내 단원에 맞게 고치는 법</h3>
<ol>
  <li>복사 버튼 → Code 탭 입력창에 붙여넣기 (아직 Enter 누르지 않기)</li>
  <li>‘일차함수’ 같은 단원 이름 부분을 마우스로 선택해 내 단원 이름으로 고쳐 쓰기</li>
  <li>Enter</li>
</ol>
<h3>내 교과가 목록에 없어요 (한문·보건·특수 등)</h3>
<p><b>기타·창체</b>를 눌러 그 틀을 쓰고, 단원·활동만 바꾸세요.</p>
<div class="tip">기술·가정은 오른쪽 위 <b>🔁 기술 영역 레시피</b> 버튼으로 가정 ↔ 기술 레시피를 바꿀 수 있어요.</div>`
});

/* =========================================================
   5. 내 교과로 넘어가기 — 3단계 체크 (결정 D)
   ========================================================= */
const SWITCH = [
  ['textbook 속 <code>상태변화.md</code> 빼기', '파일을 지우거나, 바탕 화면 등 <b>다른 곳으로 옮기기</b> (안 빼면 AI가 과학과 섞어 읽어요)'],
  ['내 단원 자료 넣기', '교과서 PDF(필요한 쪽만)·사진(jpg/png)·메모 · <b>한글 파일은 PDF로 저장</b>해서 · 없으면 practice-kit/samples에서 <b>내 교과 이름의 파일</b>(예: 국어.md) 복사'],
  ['클로드 코드에서 <b>새 대화</b> 시작', 'Code 탭의 <b>＋ 새 세션(새 대화)</b> 버튼 → 폴더가 my-class-app인지 확인 · 터미널은 <code>/clear</code>']
];
DECK.add({
  id:'p5-switch', part:5, minutes:2,
  kicker:'PART 05 · 1단계 준비 · 내 교과로 바꾸기', title:'시작 전 <em>3가지</em>만 체크하세요',
  subtitle:'하나씩 하고 눌러서 ✓ — 세 개 모두 초록색이면 출발!',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:1.45;min-width:0;gap:16px" id="p5-swList">
      ${SWITCH.map(([h, p], i) => `<button class="p5-sw" data-i="${i}"><span class="bx">${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></button>`).join('')}
      <div id="p5-swMsg" style="font-size:28px;font-weight:900;color:var(--muted);min-height:40px">0 / 3 완료</div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:18px">
      <div class="card soft" style="padding:22px 28px;display:flex;flex-direction:column;gap:10px">
        <div style="font-size:24px;font-weight:800;color:var(--muted)">이렇게 바뀌면 OK</div>
        <pre class="p5-tree">📁 my-class-app
 ├ 📁 textbook
 │   ├ <s>📄 상태변화.md</s>   ✗ 빼기
 │   └ <b>📄 교과서_34-37쪽.pdf</b> (또는 국어.md)
 └ 📁 public  (그대로 둬도 OK)</pre>
      </div>
      <div class="callout blue" style="font-size:25px"><span class="ci">💬</span><div>새 대화를 해도 <b>파일은 지워지지 않아요</b>. 지워지는 건 대화 기억뿐!</div></div>
      <div class="callout" style="font-size:25px"><span class="ci">🙋</span><div>파일 옮기기·PDF 저장이 어려우면 <b>📖 자세히 보기</b> 또는 손 들기</div></div>
    </div>
  </div>`,
  mount(el, api){
    const btns = [...el.querySelectorAll('.p5-sw')], msg = el.querySelector('#p5-swMsg');
    const st = api.store.get('p5.switch', [false, false, false]);
    const paint = () => {
      btns.forEach((b, i) => { b.classList.toggle('on', !!st[i]); b.querySelector('.bx').textContent = st[i] ? '✓' : i + 1; });
      const n = st.filter(Boolean).length;
      msg.innerHTML = n === 3 ? '<span class="c-green">✅ 준비 완료! 다음은 2단계 분석 프롬프트</span>' : `${n} / 3 완료`;
    };
    btns.forEach((b, i) => b.onclick = () => { st[i] = !st[i]; api.store.set('p5.switch', st); paint(); if (st.every(Boolean)) api.toast('🚀 출발 준비 완료!'); });
    paint();
  },
  notes:`이제 과학 시연 자료를 내 교과로 바꾸겠습니다. 딱 세 가지입니다. 하나 하실 때마다 화면의 칸을 눌러 ✓ 표시해 주세요.<br>
  ① textbook 폴더 안의 <b>상태변화.md를 빼 주세요.</b> 지우셔도 되고, 바탕 화면 같은 다른 곳으로 옮기셔도 됩니다. 남겨 두면 AI가 과학 자료와 내 자료를 섞어 읽습니다.<br>
  ② <b>내 단원 자료를 넣어 주세요.</b> 교과서 PDF는 필요한 쪽만, 사진, 메모 모두 됩니다. 한글 파일은 AI가 잘 못 읽으니 PDF로 저장해서 넣어 주세요. 자료가 없으면 practice-kit/samples 폴더에서 내 교과 이름의 파일(예: 국어.md)을 textbook 폴더로 복사하시면 됩니다.<br>
  ③ 클로드 코드에서 <b>새 대화</b>를 시작합니다. Code 탭에서 새 세션 버튼을 누르고, 폴더가 my-class-app인지 확인하세요. 새 대화를 해도 파일은 그대로이고, 과학 대화의 기억만 지워집니다.<br>
  [진행 팁] 세 칸이 모두 초록색이 된 분은 손을 들어 달라고 하세요. 파일 옮기기(잘라내기·붙여넣기)가 서툰 분이 꼭 있습니다 → ‘📖 자세히 보기’를 띄우고 함께 클릭해 보세요. 체크 상태는 이 기기 브라우저에만 저장됩니다.`,
  detail:`
<h3>① 상태변화.md는 어떻게 빼요?</h3>
<ol>
  <li>파일 탐색기 → 바탕 화면 → my-class-app → <b>textbook</b> 폴더를 엽니다.</li>
  <li><code>상태변화.md</code>를 <b>오른쪽 클릭 → 잘라내기</b> (또는 클릭 후 Ctrl+X)</li>
  <li>바탕 화면 빈 곳을 <b>오른쪽 클릭 → 붙여넣기</b> (또는 Ctrl+V). 이제 textbook에는 없어요.</li>
</ol>
<p>지워도 괜찮다면: 파일 클릭 → <b>Delete</b> 키 (휴지통으로 갑니다).</p>
<h3>② 내 자료는 어떻게 넣어요?</h3>` + D('PDF') + `
<h3>③ 새 대화는 어떻게 시작해요?</h3>` + D('NEW') + `
<h3>④ 새 대화에서 폴더가 바뀌었어요</h3>` + D('FOLDER')
});

/* =========================================================
   6. 2단계 분석
   ========================================================= */
DECK.add({
  id:'p5-analyze', part:5, minutes:6,
  kicker:'PART 05 · 2단계 분석 (6분)', title:'먼저 AI가 <em>내 교과서를 제대로 읽었는지</em> 확인',
  subtitle:'코딩 전 30초 점검이 15분을 아낍니다',
  html:`
  <div class="p5-top">
    <div class="col" style="flex:1;gap:12px;min-width:0">
      <div class="prompt" data-label="분석 프롬프트 · 새 대화에서 그대로 입력" style="flex:none">${P_ANALYZE}</div>
      <div class="prompt" data-label="(선택) 이어서 한 줄 더" style="flex:none;font-size:24px;padding:16px 24px;background:#24345f">학생이 전자칠판에서 직접 누를 활동도 1개 제안해줘.</div>
      <div id="p5-anaSub" style="font-size:24px;font-weight:700;color:var(--ink-2)"></div>
    </div>
    ${checkpoint('흐름 요약이 나오고, <b>개념이 맞으면</b> 손 들기 🙋', 6)}
  </div>
  ${helpCols(
    CHECK30.map(t => `30초 점검: <b>${t}</b>`),
    [['“textbook이 없다”', '폴더 다시 고르기(📖)'], ['PDF를 못 읽음', '사진 2~3장이나 <b>메모 3줄</b>로'], ['개념이 틀림', '“○○는 △△야. 다시 짜줘”']]
  )}`,
  mount(el, api){
    bindTimers(el, api);
    const s = curRecipe(api), sub = el.querySelector('#p5-anaSub');
    sub.innerHTML = s ? `🎯 ${esc(s.name)} 레시피 활동을 쓰려면 3단계에서 <b>‘내 교과 레시피’</b> 프롬프트를 고르세요`
                      : '🎯 레시피 갤러리에서 교과를 고르면 3단계에서 내 교과 프롬프트가 나옵니다';
  },
  notes:`이제 새 대화에서 첫 프롬프트입니다. 따라하기 때와 <b>똑같은 문장</b>입니다. “textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.” 복사해서 붙여 넣고 엔터를 눌러 주세요. 학생 활동 아이디어도 받고 싶으면 아래 한 줄을 이어서 넣으셔도 됩니다.<br>
  AI가 교과서를 읽고 핵심 개념과 수업 흐름을 정리해 줍니다. 여기서 선생님이 하실 일은 <b>딱 30초, 교사의 눈으로 확인</b>하는 것입니다. 점검 항목은 따라하기 때와 같은 세 가지, 어느 교과든 똑같습니다: 용어·개념이 교과서와 같은가, 학년 수준에 맞는가, 도입–전개–정리가 45분에 맞는가. 이번엔 내 교과라서 더 잘 보이실 겁니다. 개념이 틀렸거나 용어가 교과서와 다르면 “○○는 △△야, 다시 짜줘” 한 줄이면 됩니다. 개념이 너무 많으면 “핵심 개념 2개만 남겨줘”라고 하세요.<br>
  [진행 팁] 6분 타이머를 누르고 교실을 한 바퀴 도세요. 막힌 분을 도울 때는 <b>마우스를 뺏지 말고</b> 세 가지만 물어보세요: ① Code 탭 폴더가 my-class-app인가요? ② 화면 아래에 허락 질문이 떠 있나요? ③ 빨간 글씨가 있나요?<br>
  [진행 팁] 먼저 끝난 분께는 “옆 선생님 화면 한 번 봐 주세요” 하고 <b>짝 도우미</b>를 부탁하면 강사 혼자 돌 때보다 훨씬 빨라집니다.`,
  detail:`
<h3>결과가 이상할 때 (교사의 눈으로 확인)</h3>
<table>
  <thead><tr><th>이런 답이 나오면</th><th>이렇게 입력</th></tr></thead>
  <tbody>
    <tr><td>과학(상태 변화) 내용이 섞여 나와요</td><td>상태변화.md를 뺐는지 확인 → 새 대화에서 다시</td></tr>
    <tr><td>용어가 우리 교과서와 달라요</td><td><code>‘○○’ 대신 교과서 용어 ‘△△’로 바꿔서 다시 짜줘.</code></td></tr>
    <tr><td>개념이 너무 많아요</td><td><code>핵심 개념 2개만 남기고 1차시 흐름 다시 짜줘.</code></td></tr>
    <tr><td>학년 수준이 높아요/낮아요</td><td><code>중학교 2학년 수준으로 쉽게 다시 짜줘.</code></td></tr>
    <tr><td>교과서에 없는 내용이 들어갔어요</td><td><code>textbook 자료에 있는 내용만 써서 다시 짜줘.</code></td></tr>
  </tbody>
</table>
<h3>PDF·사진을 못 읽는대요</h3>
<ul>
  <li>스캔한 PDF는 글자를 못 읽을 수 있어요 → 핵심 메모 3~5줄을 메모장(.txt)으로 넣기</li>
  <li>한글(.hwp) 파일 → PDF로 저장해서 다시 넣기</li>
  <li>너무 두꺼운 PDF → 필요한 2~4쪽만 따로 저장</li>
</ul>` + D('PERM') + D('FOLDER')
});

/* =========================================================
   7. 3단계 코딩
   ========================================================= */
DECK.add({
  id:'p5-code', part:5, minutes:12,
  kicker:'PART 05 · 3단계 코딩 (13분 · 다음 현황판 1분 포함)', title:'한 번의 주문으로 <em>멀티 에이전트</em>가 만듭니다',
  html:`
  <div class="p5-tabs" id="p5-codeTabs"><span style="font-size:23px;font-weight:800;color:var(--muted)">하나만 골라 복사</span>
    <button data-m="g" class="on">공통 (분석 이어서)</button><button data-m="s">내 교과 레시피</button>
    <span id="p5-codeHint" style="font-size:22px;font-weight:700;color:var(--muted)"></span>
    <button class="btn sm ghost" id="p5-toGal" style="margin-left:auto">📚 교과 바꾸기</button></div>
  <div class="p5-top">
    <div class="prompt" id="p5-codeP" data-label="코딩 프롬프트 · 그대로 입력" style="font-size:25px;line-height:1.45"><span data-t></span></div>
    ${checkpoint(`<code>public/index.html</code> 생성 메시지가 보이면 손 들기 🙋<br><span style="font-size:22px;color:var(--muted)">${WAIT_TXT}</span>`, 13, '13분 타이머')}
  </div>
  ${helpCols(
    ['에이전트 이름이 <b>안 보여도</b> 정상', '허락 질문 → 폴더 안 파일·실습 명령이면 <b>허용</b>'],
    [['허락 질문에서 멈춤', '화면 아래 확인 → <b>허용</b>'], ['계획만 말하고 끝', '“계획대로 실행해줘.”'], ['빨간 오류 글씨', '<b>복사 → “이 오류 고쳐줘”</b>']]
  )}`,
  mount(el, api){
    const p = el.querySelector('#p5-codeP'), t = p.querySelector('[data-t]'), tabs = el.querySelector('#p5-codeTabs'), hint = el.querySelector('#p5-codeHint');
    const s = curRecipe(api);
    const sBtn = tabs.querySelector('[data-m="s"]');
    sBtn.textContent = s ? `${s.emoji} ${s.name} 레시피` : '내 교과 레시피 (교과 안 고름)';
    hint.textContent = s ? '' : '← 모르겠으면 ‘공통’을 복사하세요';
    const set = (m, user) => {
      if (m === 's' && !s) { api.toast('레시피 갤러리에서 교과를 먼저 고르거나, ‘공통’을 쓰세요'); return; }
      const view = m === 's' ? s.prompt : P_CODE_VIEW, copy = m === 's' ? s.prompt : P_CODE;
      t.innerHTML = nl(view); p.dataset.copy = copy;
      p.setAttribute('data-label', m === 's' ? `${s.name} 레시피 코딩 프롬프트 · 그대로 입력` : '코딩 프롬프트 · 분석한 같은 대화에 이어서 입력');
      tabs.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
      if (user) api.store.set('p5.codeMode', m);
    };
    tabs.querySelectorAll('[data-m]').forEach(b => b.onclick = () => set(b.dataset.m, true));
    el.querySelector('#p5-toGal').onclick = () => goSlide(api, 'p5-gallery');
    set(s ? api.store.get('p5.codeMode', 's') : 'g');
    bindTimers(el, api);
  },
  notes:`이제 본격적인 코딩입니다. 위의 프롬프트를 복사해 붙여 넣으세요. <b>분석한 같은 대화에 이어서</b> 입력합니다. 두 가지 중 하나만 고르시면 됩니다. <b>“공통”</b>은 방금 분석한 흐름을 그대로 이어서 만드는 것이고, <b>“내 교과 레시피”</b>는 갤러리에서 고른 교과 아이디어로 만드는 것입니다. 모르겠으면 공통을 쓰세요. 두 프롬프트 모두 public/index.html 저장과 전자칠판 조건이 들어 있습니다.<br>
  엔터를 누르면 클로드 코드가 기획, 디자인, 개발 서브에이전트에게 일을 나눠 맡길 수 있습니다. 동시에 할지 차례로 할지는 클로드가 정합니다. ${WAIT_TXT}이니, 그동안 화면에서 무엇이 진행되는지 구경해 보세요.<br>
  중간에 허락을 물으면 기준은 같습니다. 파일 만들기·고치기는 <b>my-class-app 안이면 허용</b>, 명령 실행은 오늘 실습 단계에서 나오는 것(npm, firebase, node 등)이면 허용, 다른 폴더·삭제·모르는 프로그램 설치는 ‘아니오’ 후 손 들기, ‘항상 허용’은 누르지 않기입니다. 과학 결과물이 있던 index.html을 바꿔도 되냐고 물으면, 내 교과로 바꾸는 것이니 허용하시면 됩니다.<br>
  [진행 팁] 13분 타이머를 켜고 <b>다음 슬라이드 “교실 진행 현황판”</b>을 띄워 둔 채 교실을 도세요. 자리마다 단계를 눌러 표시하고, 막힌 자리는 길게 눌러 🆘로 표시하면 다음에 갈 곳이 한눈에 보입니다.<br>
  [진행 팁] 사용량 한도 안내가 뜬 분은 표시된 시각까지 짝 선생님 화면을 함께 보며 참여하게 하세요. 오래 걸리는 건 정상입니다 — “기다림도 실습”이라고 안심시켜 주세요.`,
  detail:`
<h3>‘공통’과 ‘내 교과 레시피’ 중 무엇을 써요?</h3>
<ul>
  <li><b>공통</b>: 방금 AI가 짠 내 교과서 수업 흐름을 그대로 화면으로 만듭니다. <b>모르겠으면 이것.</b></li>
  <li><b>내 교과 레시피</b>: 갤러리에서 고른 교과의 활동(슬라이더·퀴즈 등)으로 만듭니다. 위 버튼에 교과 이름이 보여야 쓸 수 있어요.</li>
</ul>
<h3>“index.html을 바꿔도(덮어써도) 될까요?”라고 물어요</h3>
<p>과학 시연 때 만든 public/index.html을 <b>내 교과 화면으로 바꾸는 것</b>이니 <b>허용(Yes)</b>하세요. (PART 06 파이어베이스 설정 중에 나오는 ‘Overwrite?’ 질문과는 <b>다른 질문</b>입니다 — 그때는 N)</p>
<h3>(선택) 끝에 붙일 수 있는 한 줄</h3>
<p>인터넷이 막히는 교실에서도 열리게 하고, 개인정보를 막아 줍니다. ‘공통’·‘레시피’ 어느 프롬프트든 뒤에 이어 붙이세요.</p>
<div class="prompt">${P_OPTION}</div>` + D('PERM') + D('WAIT') + `
<h3>10분이 훨씬 넘었는데 그대로예요</h3>
<ol>
  <li>화면 아래까지 내려서 <b>허락 질문</b>이 기다리고 있지 않은지 확인</li>
  <li>없으면 <b>중지(■)</b> 버튼 → 아래처럼 더 단순하게:</li>
</ol>
<div class="prompt">서브에이전트 없이 한 번에 간단하게 public/index.html 만들어줘. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</div>`
});

/* =========================================================
   8. 교실 진행 현황판 (좌석)
   ========================================================= */
const SEAT_ST = [
  {lb:'시작 전', ic:'', col:'#fff'},
  {lb:'분석',   ic:'🔎', col:'var(--blue-soft)'},
  {lb:'코딩',   ic:'⚙️', col:'var(--orange-soft)'},
  {lb:'완성',   ic:'🎉', col:'var(--green)'}
];
DECK.add({
  id:'p5-board', part:5, minutes:1,
  kicker:'PART 05 · 강사용', title:'교실 진행 현황판',
  subtitle:'자리를 <b>탭</b>하면 다음 단계 · <b>길게 누르면</b> 🆘 도움 필요 표시 (자동 저장)',
  html:`
  <div class="p5-board">
    <div class="p5-seats" id="p5-seats"></div>
    <div class="p5-side">
      <div id="p5-sum" class="col" style="gap:10px"></div>
      <div class="card soft" style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;margin-top:auto">
        <div class="p5-ctl"><span style="flex:1">자리 수</span><button data-d="-1">−</button><b id="p5-n">24</b><button data-d="1">+</button></div>
        <div class="p5-ctl"><span style="flex:1">한 줄 자리</span><button data-c="-1">−</button><b id="p5-cols">6</b><button data-c="1">+</button></div>
        <button class="btn sm ghost" id="p5-reset">↺ 전체 초기화</button>
      </div>
    </div>
  </div>`,
  mount(el, api){
    const grid = el.querySelector('#p5-seats'), sum = el.querySelector('#p5-sum');
    let d = api.store.get('p5.seats', null);
    if (!d || !Array.isArray(d.st)) d = {n:24, cols:6, st:[], help:[]};
    const fix = () => { d.n = Math.max(4, Math.min(48, d.n)); d.cols = Math.max(3, Math.min(10, d.cols || 6));
      for (let i = 0; i < 48; i++) { if (d.st[i] == null) d.st[i] = 0; if (d.help[i] == null) d.help[i] = false; } };
    const save = () => api.store.set('p5.seats', d);
    const seatHTML = (i, small) => { const s = SEAT_ST[d.st[i]];
      return `<span class="no">${i + 1}</span>${small || !s.ic ? '' : `<span class="ic">${s.ic}</span>`}<span class="lb">${s.lb}</span>${d.help[i] ? '<span class="sos">🆘</span>' : ''}`; };
    const paintSum = () => {
      const cnt = [0, 0, 0, 0]; let help = 0;
      for (let i = 0; i < d.n; i++) { cnt[d.st[i]]++; if (d.help[i]) help++; }
      sum.innerHTML = SEAT_ST.map((s, k) => `<div class="p5-sum"><i style="background:${s.col}"></i><span>${s.ic || '⬜'} ${s.lb}</span><b>${cnt[k]}</b></div>`).join('') +
        `<div class="p5-sum help"><i style="background:var(--red);border-color:var(--red)"></i><span>🆘 도움 필요</span><b>${help}</b></div>` +
        `<div style="font-size:24px;color:var(--ink-2);font-weight:800;padding-left:6px">완성률 ${Math.round(cnt[3] / d.n * 100)}% (${cnt[3]}/${d.n}명)</div>`;
    };
    const paintSeat = i => { const b = grid.querySelector(`[data-i="${i}"]`); if (!b) return;
      b.className = `p5-seat s${d.st[i]}${d.help[i] ? ' help' : ''}`; b.innerHTML = seatHTML(i, grid.dataset.small === '1'); paintSum(); };
    const render = () => {
      fix();
      el.querySelector('#p5-n').textContent = d.n; el.querySelector('#p5-cols').textContent = d.cols;
      const rows = Math.ceil(d.n / d.cols), small = rows > 5;
      grid.dataset.small = small ? '1' : '0';
      grid.style.gridTemplateColumns = `repeat(${d.cols},1fr)`;
      grid.style.gridTemplateRows = `repeat(${rows},1fr)`;
      let h = '';
      for (let i = 0; i < d.n; i++) h += `<button class="p5-seat s${d.st[i]}${d.help[i] ? ' help' : ''}" data-i="${i}">${seatHTML(i, small)}</button>`;
      grid.innerHTML = h; paintSum();
    };
    /* 이벤트는 한 번만 연결하고, 매 진입마다 최신 상태(el._p5)를 참조 */
    el._p5 = {get d(){ return d; }, save, render, paintSeat};
    if (!grid.dataset.done) {
      grid.dataset.done = 1;
      const S = () => el._p5;
      let pt = null, long = false, pi = -1;
      grid.addEventListener('pointerdown', e => { const b = e.target.closest('.p5-seat'); if (!b) return;
        pi = +b.dataset.i; long = false; clearTimeout(pt);
        pt = setTimeout(() => { long = true; const s = S(), dd = s.d; dd.help[pi] = !dd.help[pi]; s.save(); s.paintSeat(pi);
          api.toast(dd.help[pi] ? `${pi + 1}번 자리 🆘 도움 필요` : `${pi + 1}번 자리 🆘 해제`); }, 600); });
      grid.addEventListener('pointerup', e => { clearTimeout(pt); if (long) { long = false; return; }
        const b = e.target.closest('.p5-seat'); if (!b || +b.dataset.i !== pi) return;
        const s = S(), dd = s.d; dd.st[pi] = (dd.st[pi] + 1) % 4; if (dd.st[pi] === 3) dd.help[pi] = false; s.save(); s.paintSeat(pi); });
      grid.addEventListener('pointercancel', () => clearTimeout(pt));
      grid.addEventListener('pointerleave', () => clearTimeout(pt));
      grid.addEventListener('contextmenu', e => e.preventDefault());
      el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const s = S(); s.d.n += +b.dataset.d; s.render(); s.save(); });
      el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const s = S(); s.d.cols += +b.dataset.c; s.render(); s.save(); });
      el.querySelector('#p5-reset').onclick = () => { if (confirm('모든 자리 상태를 “시작 전”으로 되돌릴까요?')) { const s = S(); s.d.st = []; s.d.help = []; s.render(); s.save(); } };
    }
    render();
  },
  notes:`이 화면은 강사용 현황판입니다. 선생님들은 작업을 계속하시면 됩니다.<br>
  제가 교실을 돌면서 자리마다 지금 어느 단계인지 눌러 두겠습니다. 막히신 분은 손을 들어 주시면 🆘로 표시해 두고 순서대로 찾아가겠습니다.<br>
  [진행 팁] 자리를 <b>한 번 탭</b>할 때마다 시작 전 → 분석 → 코딩 → 완성 순으로 바뀌고, <b>길게 누르면</b> 🆘(빨간 테두리 깜빡임)가 켜지고 꺼집니다. 완성으로 바꾸면 🆘는 자동 해제됩니다. 새로고침해도 유지됩니다(이 기기 브라우저에만 저장).<br>
  [진행 팁] 오른쪽 아래에서 자리 수(기본 24)와 한 줄 자리 수(교실 배치)를 맞추세요. 연수 시작 전에 실제 인원으로 미리 맞춰 두면 좋습니다.<br>
  [진행 팁] 🆘가 3개 이상이면 잠깐 전체를 멈추고 공통 원인(폴더 위치, 허락 질문, 계획 모드, 사용량 한도)을 화면으로 한 번에 설명하는 것이 효율적입니다. 완성률이 70%를 넘으면 다음 단계로 넘어가세요. 태블릿으로 이 페이지를 열어 들고 다니며 눌러도 됩니다(같은 기기에만 저장됨).`
});

/* =========================================================
   9. 4단계 확인
   ========================================================= */
DECK.add({
  id:'p5-check', part:5, minutes:4,
  kicker:'PART 05 · 4단계 확인 (12분 중 앞 4분)', title:'열어 보고, <em>교실 맨 뒤 학생</em>의 눈으로 보기',
  html:`
  <div class="p5-top">
    <div class="col" style="flex:1;gap:16px;min-width:0">
      <div class="prompt" data-label="화면 열기 · public 폴더의 index.html 더블클릭, 또는 이 한 줄">public/index.html 브라우저로 열어줘.</div>
      <div class="p5-checks" id="p5-ck2" style="display:grid;grid-template-columns:1fr 1fr;gap:12px"></div>
    </div>
    ${checkpoint('화면이 뜨고 <b>버튼이 다 눌리면</b> 손 들기 🙋', 4, '4분 타이머')}
  </div>
  ${helpCols(
    ['더블클릭하면 크롬·엣지에 <b>내 교과 화면</b>', '<code>F11</code> 전체화면에서 <b>스크롤 없이</b> 한 화면'],
    [['하얀 빈 화면', '“화면이 하얗게 나와. 고쳐줘”'], ['메모장이 열림', '오른쪽 클릭 → 연결 프로그램 → 크롬'], ['아직 과학 화면', '코딩 끝났는지 확인 후 <code>F5</code>']]
  )}`,
  mount(el, api){
    bindTimers(el, api);
    const box = el.querySelector('#p5-ck2'); if (box.dataset.done) return; box.dataset.done = 1;
    ['① 화면이 뜬다', '② F11 · 두 걸음 뒤에서 보기', '③ 버튼 전부 눌러 보기', '④ 잘 뜨면 💾 백업 (다음 장)']
      .forEach(t => { const b = document.createElement('button'); b.className = 'p5-ck'; b.innerHTML = `<span class="b">✓</span>${t}`; b.onclick = () => b.classList.toggle('on'); box.appendChild(b); });
  },
  notes:`AI가 다 만들었다고 하면 이제 눈으로 확인할 차례입니다. public 폴더의 index.html을 더블클릭하시거나, 클로드 코드에 “public/index.html 브라우저로 열어줘”라고 하셔도 됩니다.<br>
  화면이 뜨면 <b>F11</b>을 눌러 전체화면으로 보세요. 그리고 의자를 뒤로 빼서 <b>두 걸음 물러나</b> 보세요. 교실 맨 뒷자리 학생이 보는 화면입니다. 버튼도 하나씩 다 눌러 보세요.<br>
  지금은 고치지 말고 <b>고칠 점을 1~2개만 메모</b>해 두세요. 다음 장에서 한 줄로 고칩니다. 화면이 잘 떴다면 고치기 전에 <b>백업 한 줄</b>(“public/index.html을 public/index-백업.html로 복사해줘.”)부터 넣으세요 — 다음 장 💾 칩입니다.<br>
  [진행 팁] 4분 타이머. 화면이 뜬 분이 많아지면 현황판에서 “완성”으로 바꿔 주세요. 과학 시연 화면이 그대로 보이는 분은 대부분 아직 만드는 중이거나 새로고침(F5)을 안 한 경우입니다. 수정 후에는 브라우저에서 <b>F5</b>를 눌러야 바뀐 화면이 보인다는 점을 꼭 알려 주세요.`,
  detail: D('OPEN') + D('BACKUP') + `
<h3>무엇을 확인하면 되나요? (교사의 눈)</h3>
<ul>
  <li>용어·공식·연도·정답이 <b>교과서와 같은가</b> — AI가 틀릴 수 있는 부분이라 선생님만 잡을 수 있어요.</li>
  <li><b>스크롤 없이</b> 한 화면에 다 보이나</li>
  <li><b>두 걸음 뒤</b>에서 제목·버튼 글씨가 읽히나</li>
  <li>버튼을 <b>모두</b> 눌러 봤나 (안 눌리는 버튼 메모)</li>
</ul>`
});

/* =========================================================
   10. 4단계 한 줄 수정
   ========================================================= */
const FIXES = [
  ['🔠', '글씨 전체를 1.5배 크게 해줘', '뒤에서 안 보일 때'],
  ['📏', '스크롤 없이 한 화면에 다 보이게 해줘', '화면이 넘칠 때'],
  ['🖱️', '정답 버튼이 안 눌려. 전자칠판 터치로도 눌리게 고쳐줘', '버튼이 먹통일 때'],
  ['📝', '설명은 3줄로 줄이고 두 화면으로 나눠줘', '너무 빽빽할 때'],
  ['💾', P_BACKUP, '코딩 후 먼저 백업'],
  ['↩️', '방금 바꾼 것 되돌려줘', '고치다 더 망가졌을 때']
];
DECK.add({
  id:'p5-fix', part:5, minutes:8,
  kicker:'PART 05 · 4단계 한 줄 수정 (12분 중 8분)', title:'말하듯 <em>한 줄</em>로, 한 번에 <em>하나씩</em>',
  html:`
  <div class="p5-top">
    <div class="prompt" data-label="한 줄 수정 공식" data-copy="[어디]의 [무엇]을 [어떻게] 바꿔줘. 나머지는 그대로 두고.">[어디]의 [무엇]을 [어떻게] 바꿔줘. 나머지는 그대로 두고.</div>
    ${checkpoint('고친 뒤 <b>F5</b>로 바뀐 것 확인 → 손 들기 🙋', 8, '8분 타이머')}
  </div>
  <div class="p5-chips">${FIXES.map(([k, t, s]) => `<button class="p5-chip" data-copy="${esc(t)}"><span class="k">${k}</span><span>“${esc(t)}”<small>${s} · 탭하면 복사</small></span></button>`).join('')}</div>
  ${helpCols(
    ['고칠 때마다 <b>F5</b> → 바뀐 화면', '용어·공식·연도가 <b>교과서와 일치</b>'],
    [['고쳤는데 그대로', '<code>Ctrl</code>+<code>F5</code>'], ['교과 내용 오류', '“○○는 △△로 고쳐줘”']]
  )}`,
  mount(el, api){ bindChips(el, api); bindTimers(el, api); },
  notes:`이제 아까 메모한 고칠 점을 말하듯 한 줄로 고쳐 봅니다. 공식은 “<b>어디의 무엇을 어떻게 바꿔줘</b>”입니다. 끝에 “나머지는 그대로 두고”를 붙이면 잘 되던 부분을 건드리지 않습니다.<br>
  아래 예시는 선생님들이 가장 많이 쓰시는 한 줄들입니다. 누르면 바로 복사됩니다. 고치기 전에 💾 칩 <b>“public/index.html을 public/index-백업.html로 복사해줘.”</b> 한 줄로 복사본부터 만들어 두세요. “되돌려줘”가 항상 완벽하게 되돌리지는 못하기 때문입니다.<br>
  가장 중요한 건 <b>교과 내용 확인</b>입니다. 용어, 공식, 연도 같은 건 AI가 틀릴 수 있습니다. 이건 선생님만 잡을 수 있는 부분입니다.<br>
  [진행 팁] 8분 타이머. “한 번에 여러 개를 시키면 하나는 꼭 빠진다”는 점을 강조하세요. 고친 뒤 F5를 안 눌러 “안 바뀌었다”는 질문이 가장 많습니다. 무엇을 고칠지 막막해하는 분께는 “학생이 처음 보면 어디서 멈칫할까요?” 하고 물어 주세요.`,
  detail:`
<h3>결과가 이상할 때 — 이렇게 말해 보세요</h3>
<table>
  <thead><tr><th>증상</th><th>입력할 한 줄</th></tr></thead>
  <tbody>
    <tr><td>정답이 틀렸어요</td><td><code>퀴즈 2번 정답은 ‘○○’야. 고쳐줘.</code></td></tr>
    <tr><td>교과서에 없는 내용이 있어요</td><td><code>textbook 자료에 없는 내용은 빼줘.</code></td></tr>
    <tr><td>화면이 넘쳐서 스크롤이 생겨요</td><td><code>스크롤 없이 한 화면에 다 보이게 해줘. 내용이 많으면 다음 화면으로 나눠줘.</code></td></tr>
    <tr><td>글자가 깨져요(□□, ???)</td><td><code>한글이 깨져. 고쳐줘.</code></td></tr>
    <tr><td>인터넷이 없으면 안 열려요</td><td><code>외부 라이브러리 없이 한 파일로 동작하게 고쳐줘.</code></td></tr>
    <tr><td>빨간 에러 글씨</td><td><code>이 에러 고쳐줘:</code> 뒤에 빨간 글씨를 그대로 붙여넣기</td></tr>
  </tbody>
</table>
<h3>고쳤는데 그대로예요</h3>
<p>클로드가 “수정했습니다”라고 말한 뒤, 브라우저에서 <b>F5</b>. 그래도 그대로면 <b>Ctrl + F5</b>.</p>
<h3>한 번에 여러 개 고치면 안 돼요?</h3>
<p>하나는 꼭 빠지거나 다른 곳이 깨지기 쉬워요. <b>하나 고치고 → F5 → 확인</b> 순서가 가장 빠릅니다.</p>
<h3>되돌리기는 믿어도 되나요?</h3>
<p>“방금 바꾼 것 되돌려줘”는 대부분 되지만 <b>완벽하지 않을 수</b> 있어요. 잘 된 화면은 <code>${P_BACKUP}</code> 한 줄로 백업해 두세요. 되돌릴 때는 <code>${P_RESTORE}</code></p>`
});

/* =========================================================
   11. 5단계 기능 1개 추가 (선택)
   ========================================================= */
/* 기능 추가 6종 — 기준 문구는 p4-gallery(window.P4_FEATS). 화면·복사 모두 같은 문장 그대로 (r2 결정 H4) */
const FEATS_STD = window.P4_FEATS || [
  {em:'🃏', t:'정답 뒤집기 카드', p:'정답은 카드를 누르면 뒤집혀서 나오게 해줘.'},
  {em:'⏱️', t:'활동 타이머', p:'오른쪽 위에 시작·멈춤 되는 카운트다운 타이머 넣어줘.'},
  {em:'✏️', t:'판서 펜', p:'화면 위에 펜으로 쓰고 지울 수 있는 판서 버튼 넣어줘.'},
  {em:'🏆', t:'모둠 점수판 + 축하', p:'모둠 점수판 넣고, 점수 올릴 때 축하 효과 나오게 해줘.'},
  {em:'🎚️', t:'슬라이더 실험실', p:'슬라이더를 움직이면 그래프(결과)가 바로 바뀌는 화면 넣어줘.'},
  {em:'🎲', t:'랜덤 발표자 뽑기', p:'1번부터 30번까지 랜덤 발표자 뽑기 버튼 하나 추가해줘.'}
];
const ADD_TAIL = ' 기존 화면은 그대로 두고.';
DECK.add({
  id:'p5-feature', part:5, minutes:5,
  kicker:'PART 05 · 5단계 기능 1개 추가 · 선택 (5분)', title:'우리 교실에 맞는 기능, <em>딱 하나만</em> 더하기',
  html:`
  <div class="p5-top">
    <div class="col" style="flex:1;gap:12px;min-width:0">
      <div class="prompt" data-label="기능 추가 공식" data-copy="[기능]을 하나 추가해줘. 기존 화면은 그대로 두고." style="flex:none">[기능]을 하나 추가해줘. 기존 화면은 그대로 두고.</div>
      <div id="p5-subjFeat" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"></div>
    </div>
    ${checkpoint('새 기능이 <b>눌러서 작동</b>하면 손 들기 🙋', 5, '5분 타이머')}
  </div>
  <div class="p5-chips">${FEATS_STD.map(f => `<button class="p5-chip" data-copy="${esc(f.p)}"><span class="k">${f.em}</span><span>“${esc(f.p)}”<small>${esc(f.t)} · 탭하면 복사</small></span></button>`).join('')}</div>
  ${helpCols(
    ['기존 화면 그대로, <b>기능 1개</b>만 늘어남', '새 기능이 F5 후 <b>눌러서 작동</b>'],
    [['화면이 깨짐', '“방금 추가한 것 되돌려줘”'], ['기본 화면도 아직', '건너뛰고 <b>4단계</b> 마저']]
  )}`,
  mount(el, api){
    const s = curRecipe(api), box = el.querySelector('#p5-subjFeat');
    box.innerHTML = s
      ? `<span style="font-size:23px;font-weight:800;color:var(--blue)">${s.emoji} ${esc(s.name)} 추천</span>` + s.features.map(f => `<button class="p5-chip subj" style="padding:8px 16px;font-size:23px" data-copy="${esc(f + ' 기능을 하나 추가해줘.' + ADD_TAIL)}">${esc(f)}</button>`).join('')
      : `<span style="font-size:23px;color:var(--muted);font-weight:700">📚 레시피 갤러리에서 교과를 고르면 교과 추천 기능이 여기에 나옵니다</span>`;
    bindChips(el, api); bindTimers(el, api);
  },
  notes:`기본 화면이 떴다면 이제 우리 교실에 딱 맞는 기능을 <b>하나만</b> 더해 봅니다. 공식은 “○○ 기능 하나 추가해줘, 기존 화면은 그대로 두고”입니다. 이 단계는 <b>선택</b>입니다.<br>
  아래 여섯 개는 PART 04 기능 갤러리와 <b>똑같은 문장</b>이고, 위 파란 칩은 갤러리에서 고른 교과의 추천 기능입니다. 누르면 복사되니 그대로 붙여 넣으세요.<br>
  욕심내서 서너 개를 한꺼번에 넣으면 화면이 깨지기 쉽습니다. 하나 넣고, F5로 확인하고, 시간이 남으면 하나 더. 이 순서를 지켜 주세요.<br>
  [진행 팁] 5분 타이머. 아직 기본 화면이 안 뜬 분은 이 단계를 건너뛰고 4단계(확인·수정)를 마저 하게 하세요 — “뜨는 것”이 우선입니다. 현황판의 🆘 자리부터 먼저 찾아가세요. 모둠 점수판·투표 같은 기능은 한 기기(전자칠판)에서 교사가 누르는 방식이고, 새로고침하면 점수가 사라질 수 있다고 알려 주세요.`,
  detail:`
<h3>기능은 어떻게 넣어요?</h3>
<ol>
  <li>아래 칩(또는 파란 교과 추천 칩)을 <b>한 번 누르면 복사</b>됩니다.</li>
  <li>Code 탭 입력창에 <b>Ctrl+V → Enter</b></li>
  <li>허락을 물으면 <b>허용</b> → 끝나면 브라우저에서 <b>F5</b></li>
</ol>
<div class="tip"><b>하나 넣고 → F5 → 확인.</b> 여러 개를 한꺼번에 넣으면 무엇 때문에 깨졌는지 알기 어려워요.</div>
<h3>알아 둘 점</h3>
<ul>
  <li>🏆 점수판·손들기 집계는 <b>그 브라우저에만</b> 저장돼요. 새로고침하거나 다른 기기에서 열면 사라질 수 있어요. 학생 휴대폰 투표를 모으는 기능은 오늘 만드는 웹으로는 어렵습니다.</li>
  <li>🎲 랜덤 뽑기는 학생 <b>이름 대신 번호</b>로. 우리 반 인원에 맞게 숫자를 바꾸세요.</li>
  <li>🔊 소리가 안 나면: 화면을 한 번 누른 뒤 다시(처음 누르기 전엔 소리를 막는 브라우저가 있어요) · 음소거·음량 확인 · TV로 연결했다면 출력 장치 확인.</li>
</ul>
<h3>넣었더니 화면이 깨졌어요</h3>
<div class="prompt">방금 추가한 기능 되돌려줘. 나머지는 그대로 두고.</div>`
});

/* =========================================================
   12. 6단계 짝 피드백
   ========================================================= */
const PAIR_Q = [
  ['학생 눈으로 한 번에 이해되나요?', '처음 보는 학생이 10초 안에 “뭘 하는 화면인지” 안다'],
  ['교실 뒤에서도 보이나요?', '두 걸음 물러나서 제목·버튼 글씨가 읽힌다'],
  ['눌러보고 싶은가요?', '학생이 나와서 직접 터치하고 싶어질 활동이 있다']
];
DECK.add({
  id:'p5-pair', part:5, minutes:4,
  kicker:'PART 05 · 6단계 짝 피드백 (4분)', title:'짝의 화면을 <em>학생이 되어</em> 2분씩',
  subtitle:'질문 카드를 누르면 👍 / 🤔 로 바뀝니다 — 칭찬 하나, 한 줄 수정 요청 하나',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:1.25;gap:16px" id="p5-qs"></div>
    <div class="col" style="flex:1;gap:18px">
      <div class="prompt" data-label="짝에게 건네는 한 줄 수정 요청" data-copy="[어디]의 [무엇]을 [어떻게] 바꿔줘. 나머지는 그대로 두고." style="font-size:31px;flex:1;line-height:1.7">“좋았던 점은 ______.
<span style="color:var(--yellow)">[어디]의 [무엇]</span>을 <span style="color:var(--yellow)">[어떻게]</span> 바꾸면
학생들이 더 잘 볼 것 같아요.”</div>
      <div class="card soft" style="padding:20px 26px;display:flex;flex-direction:column;gap:14px">
        <div style="font-size:26px;font-weight:800">⏱️ 차례대로 2분씩</div>
        <div class="row" style="gap:14px">
          <button class="btn" data-timer="2" style="flex:1">🅰 짝 화면 2분</button>
          <button class="btn orange" data-timer="2" style="flex:1">🅱 짝 화면 2분</button>
        </div>
        <div style="font-size:23px;color:var(--ink-2)">받은 한 줄은 쉬는 시간 전에 <b>클로드 코드에 그대로</b> 넣어 보기</div>
      </div>
    </div>
  </div>`,
  mount(el, api){
    bindTimers(el, api);
    const box = el.querySelector('#p5-qs');
    const v = [0, 0, 0], ic = ['❔', '👍', '🤔'];
    box.innerHTML = PAIR_Q.map(([q, s], i) => `<button class="p5-q" data-i="${i}"><span class="n">${i + 1}</span><span class="t">${q}<small>${s}</small></span><span class="v">${ic[0]}</span></button>`).join('');
    box.querySelectorAll('.p5-q').forEach(b => b.onclick = () => { const i = +b.dataset.i; v[i] = (v[i] + 1) % 3; b.querySelector('.v').textContent = ic[v[i]]; });
  },
  notes:`마지막 4분은 짝 피드백입니다. 옆 선생님과 짝을 지어 서로의 화면 앞에 서 주세요. 이때 선생님은 <b>교사가 아니라 중학생</b>입니다.<br>
  세 가지만 봐 주세요. 한 번에 이해되나? 뒤에서 보이나? 눌러보고 싶은가? 그리고 <b>좋았던 점 하나</b>와 <b>한 줄 수정 요청 하나</b>를 오른쪽 문장 틀에 맞춰 건네 주세요. 받은 한 줄은 그대로 클로드 코드에 넣으면 됩니다.<br>
  다른 교과의 화면을 보는 것 자체가 좋은 아이디어 창고입니다. “우리 교과에도 저거 쓰면 좋겠다” 싶은 기능이 있으면 메모해 두세요.<br>
  [진행 팁] 🅰 2분 → 🅱 2분. 받은 요청은 쉬는 시간 직전이나 PART 06 시작 전에 반영하게 하세요. 짝이 없는 분은 강사가 짝이 되어 주세요. 끝나면 잘 된 작품 1~2개를 앞 화면에 띄워 박수로 마무리하고, 짧은 쉬는 시간 뒤 다음 파트(파이어베이스 업로드)로 넘어갑니다. “방금 만든 public 폴더를 그대로 인터넷에 올립니다.”`,
  detail:`
<h3>어떻게 진행해요?</h3>
<ol>
  <li>짝과 자리를 바꿔 <b>짝의 화면</b> 앞에 앉습니다.</li>
  <li>🅰 버튼으로 2분 타이머 → 학생이 된 것처럼 눌러 봅니다.</li>
  <li>왼쪽 질문 3개를 눌러 👍 / 🤔 표시</li>
  <li>“좋았던 점은 ___. [어디]의 [무엇]을 [어떻게] 바꾸면 …” 한 문장을 건넵니다.</li>
  <li>🅱 버튼으로 차례를 바꿉니다.</li>
</ol>
<h3>받은 한 줄은 어떻게 넣어요?</h3>
<p>내 Code 탭 입력창에 그대로 입력하고 끝에 <code>나머지는 그대로 두고.</code>를 붙이세요. 끝나면 브라우저에서 <b>F5</b>.</p>
<div class="tip">좋은 피드백 예: “정답 카드가 좋았어요. 제목 글씨를 2배로 키우면 뒤에서도 잘 보일 것 같아요.”</div>`
});
})();
