/* PART 5 · ★ 내 교과 단원 만들기 (55분) — 핵심 실습
   데이터: window.SUBJECTS (assets/data/subjects.js) */
(function(){
const C = DECK.CONFIG;
const SUBJ = () => window.SUBJECTS || [];
const KEY_SUBJ = 'p5.subject';
const findSubj = id => SUBJ().find(s => s.id === id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nl = t => esc(t).replace(/\n/g, '<br>');
const goSlide = (api, id) => { const i = DECK.slides.findIndex(s => s.id === id); if (i >= 0) api.go(i); };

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
  .p5-road .nm{flex:1;font-size:29px;font-weight:800}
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
  .p5-detail{flex:1;min-width:0;background:#fff;border-radius:var(--r);border:1px solid var(--line);box-shadow:var(--shadow);padding:28px 36px;display:flex;flex-direction:column;gap:16px}
  .p5-detail .hd{display:flex;align-items:center;gap:22px}
  .p5-detail .hd .e{font-size:76px;line-height:1}
  .p5-detail .hd .u{font-size:38px;font-weight:900;line-height:1.25}
  .p5-detail .idea{font-size:30px;line-height:1.45;font-weight:600}
  .p5-feat{display:flex;flex-wrap:wrap;gap:10px}
  .p5-feat span{background:var(--green-soft);color:#0b6e48;border-radius:12px;padding:8px 16px;font-size:25px;font-weight:700}
  .p5-detail .prompt{font-size:29px;padding:24px 32px;line-height:1.5}
  .p5-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:var(--muted);font-size:32px;text-align:center}
  /* 단계 슬라이드 */
  .p5-top{display:flex;gap:26px;align-items:stretch}
  .p5-top .prompt{flex:1;font-size:29px;line-height:1.5;margin:0}
  .p5-cp{width:440px;flex:none;display:flex;flex-direction:column;gap:14px;justify-content:space-between;background:var(--yellow-soft);border:2px solid #ffe08a;border-radius:var(--r);padding:22px 26px}
  .p5-cp .t{font-size:22px;font-weight:900;color:#a36a00}
  .p5-cp .d{font-size:27px;line-height:1.4;font-weight:700}
  .p5-help{display:grid;grid-template-columns:1fr 1fr;gap:26px;flex:1;min-height:0}
  .p5-help .card{padding:24px 30px;display:flex;flex-direction:column;gap:12px}
  .p5-help h3{font-size:32px;margin:0 0 4px}
  .p5-help ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:18px}
  .p5-help li{font-size:28px;line-height:1.42}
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

/* 55분 단계 정의 */
const STAGES = [
  {name:'단원 고르기',        min:5,  ic:'🎯', slide:'p5-choose'},
  {name:'분석 프롬프트',      min:8,  ic:'🔎', slide:'p5-analyze'},
  {name:'코딩 (멀티 에이전트)', min:15, ic:'⚙️', slide:'p5-code'},
  {name:'확인 · 한 줄 수정',   min:15, ic:'🛠️', slide:'p5-check'},
  {name:'기능 1개 추가',       min:7,  ic:'➕', slide:'p5-feature'},
  {name:'짝 피드백',           min:5,  ic:'👥', slide:'p5-pair'}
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
    <div class="kicker" style="margin-top:18px">PART 05 · 핵심 실습 55분</div>
    <div class="section-title">이제 선생님 차례:<br><span style="color:var(--yellow)">내 교과 단원 하나</span> 만들기</div>
    <div class="subtitle" style="font-size:34px;margin-top:24px">55분 뒤, 선생님 교과의 첫 전자칠판 수업자료가 화면에 뜹니다</div>
    <div class="p5-emojis" id="p5-emo"></div>
  </div>`,
  mount(el){
    const b = el.querySelector('#p5-emo'); if (b.dataset.done) return; b.dataset.done = 1;
    b.innerHTML = SUBJ().map(s => `<span title="${esc(s.name)}">${s.emoji}</span>`).join('');
  },
  notes:`자, 쉬는 시간 잘 보내셨나요? 지금부터가 오늘 연수의 <b>심장</b>입니다.<br>
  앞에서는 제 단원을 함께 따라 만들었다면, 이제는 <b>선생님 교과의 단원 하나</b>를 직접 만드십니다. 방법은 방금 해 본 것과 똑같습니다. 재료만 선생님 교과서로 바꾸면 됩니다.<br>
  55분 뒤에는 모든 분 화면에 선생님만의 전자칠판 자료가 떠 있을 거예요. 완벽하지 않아도 됩니다. <b>“뜨면 성공”</b>입니다.<br>
  [진행 팁] 휴식 후 자리에 앉는 동안 이 화면을 띄워 두세요. 아래 교과 아이콘을 가리키며 “어떤 교과든 레시피가 준비돼 있습니다”라고 안심시키면 좋습니다.`
});

/* =========================================================
   2. 미션 + 55분 로드맵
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
    let t = 0;
    box.innerHTML = STAGES.map((s, i) => { const a = t; t += s.min; return `
      <div class="r${i === cur ? ' cur' : ''}" data-i="${i}">
        <div class="tm">${a}′–${t}′</div><div class="ic">${s.ic}</div>
        <div style="flex:1"><div class="nm">${s.name}</div><div class="bar"><i style="width:${s.min / 15 * 100}%"></i></div></div>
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
  오른쪽이 55분 지도입니다. 단원 고르기 5분, 분석 8분, 코딩 15분, 확인과 수정 15분, 기능 하나 추가 7분, 마지막 짝 피드백 5분입니다.<br>
  [진행 팁] 각 단계 시작 시 해당 줄의 <b>▶ 시작</b>을 누르면 타이머가 뜨고 현재 단계가 주황색으로 표시됩니다(새로고침해도 기억). <b>→</b>는 그 단계 슬라이드로 바로 이동합니다.<br>
  [진행 팁] 코딩 단계는 AI가 일하는 동안 기다리는 시간이 깁니다. 이때 강사는 교실을 돌며 “교실 진행 현황판”을 업데이트하세요.`
});

/* =========================================================
   3. 단원 고르기 기준
   ========================================================= */
DECK.add({
  id:'p5-choose', part:5, minutes:2,
  kicker:'PART 05 · 1단계 단원 고르기 (5분)', title:'단원은 <em>작게</em> 고를수록 성공합니다',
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
    <div class="card top-orange" style="display:flex;flex-direction:column;gap:14px">
      <h3>🛡️ 안전하게</h3>
      <ul class="list x" style="gap:14px">
        <li style="font-size:27px"><b>교과서 그림·사진</b>은 링크로 공개 시 저작권 주의 → 글로 설명하거나 직접 그린 그림으로</li>
        <li style="font-size:27px"><b>학생 이름·사진·연락처</b> 등 개인정보는 넣지 않기</li>
      </ul>
      <div class="muted" style="font-size:22px;margin-top:auto">수업 시간 교실 안에서 쓰는 것과 인터넷에 공개하는 것은 다릅니다</div>
    </div>
    <div class="card top-green" style="display:flex;flex-direction:column;gap:12px">
      <h3>✅ 내 단원 자가 점검</h3>
      <div class="p5-checks" id="p5-chk"></div>
      <div id="p5-chkMsg" style="font-size:24px;font-weight:800;color:var(--muted);margin-top:auto">눌러서 체크해 보세요</div>
    </div>
  </div>
  <div class="callout blue"><span class="ci">📁</span><div><b>준비:</b> <code>my-class-app/textbook</code> 폴더 속 따라하기 자료를 빼고 <b>내 단원 자료(PDF·사진·메모)</b>를 넣은 뒤, 클로드 코드에 <code>/clear</code> 로 새 대화 시작</div></div>`,
  mount(el){
    const box = el.querySelector('#p5-chk'), msg = el.querySelector('#p5-chkMsg');
    const items = ['1차시 분량이다', '핵심 개념이 1~2개다', '자료(PDF·사진·메모)가 있다', '개인정보가 없다'];
    box.innerHTML = items.map(t => `<button class="p5-ck"><span class="b">✓</span>${t}</button>`).join('');
    const upd = () => {
      const n = box.querySelectorAll('.p5-ck.on').length;
      msg.innerHTML = n === items.length ? '<span class="c-green">🚀 출발 준비 완료! 다음은 레시피 고르기</span>' : `${n} / ${items.length} 체크`;
    };
    box.querySelectorAll('.p5-ck').forEach(b => b.onclick = () => { b.classList.toggle('on'); upd(); });
  },
  notes:`단원을 고를 때 가장 많이 하시는 실수가 <b>너무 크게 고르는 것</b>입니다. “1단원 전체”가 아니라 “1단원 2차시”처럼 <b>수업 한 시간 분량</b>, 교과서 2~4쪽 정도를 골라 주세요. 핵심 개념은 한두 개면 충분합니다.<br>
  두 번째는 안전입니다. 오늘 만든 자료는 다음 파트에서 인터넷 주소로 공개됩니다. 교과서의 그림이나 사진을 그대로 넣어 공개하면 저작권 문제가 생길 수 있으니, 글로 설명하거나 AI가 도형·그림으로 그리게 하시면 됩니다. 학생 이름이나 사진 같은 개인정보는 절대 넣지 않습니다.<br>
  교과서 파일이 없으신 분은 걱정하지 마세요. 메모장에 핵심 개념 3~5줄만 써서 textbook 폴더에 넣으셔도 충분합니다.<br>
  [진행 팁] 오른쪽 자가 점검 칸을 한 줄씩 눌러 보여 주세요. 아래 “준비” 줄이 중요합니다 — 따라하기 때 쓴 자료가 textbook에 남아 있으면 AI가 섞어 읽습니다. <code>/clear</code>는 이전 대화 내용을 비우고 새로 시작하는 명령입니다.<br>
  [진행 팁] 단원 결정을 2분 넘게 고민하는 분께는 “다음 주에 실제로 가르칠 차시”를 고르시라고 권하세요.`
});

/* =========================================================
   4. 교과별 레시피 갤러리
   ========================================================= */
DECK.add({
  id:'p5-gallery', part:5, minutes:3,
  kicker:'PART 05 · 교과별 레시피 갤러리', title:'내 교과를 누르면 <em>만들 거리와 프롬프트</em>가 나옵니다',
  html:`<div class="p5-gal"><div class="p5-tiles" id="p5-tiles"></div><div class="p5-detail" id="p5-det"></div></div>`,
  mount(el, api){
    const tiles = el.querySelector('#p5-tiles'), det = el.querySelector('#p5-det');
    const list = SUBJ();
    if (!list.length) { det.innerHTML = '<div class="p5-empty">⚠️ 교과 데이터(subjects.js)를 불러오지 못했습니다</div>'; return; }
    const show = id => {
      const s = findSubj(id);
      tiles.querySelectorAll('.p5-tile').forEach(t => t.classList.toggle('on', t.dataset.id === id));
      if (!s) {
        det.innerHTML = `<div class="p5-empty"><div style="font-size:96px">👈</div><div>왼쪽에서 <b class="c-blue">선생님 교과</b>를 눌러 보세요<br><span style="font-size:26px">예시 단원 · 만들 자료 · 그대로 쓰는 프롬프트가 나옵니다</span></div></div>`;
        return;
      }
      det.innerHTML = `
        <div class="hd"><div class="e">${s.emoji}</div><div><span class="badge">${esc(s.name)} · 예시 단원</span><div class="u">${esc(s.unit)}</div></div></div>
        <div class="idea">💡 ${esc(s.idea)}</div>
        <div class="p5-feat">${s.features.map(f => `<span>✓ ${esc(f)}</span>`).join('')}</div>
        <div class="prompt" data-label="그대로 복사해 쓰는 코딩 프롬프트">${nl(s.prompt)}<button class="copy-btn">복사</button></div>
        <div class="callout" style="padding:16px 26px;font-size:26px;margin-top:auto"><span class="ci" style="font-size:36px">⚠️</span><div>${esc(s.tip)}</div></div>`;
      const b = det.querySelector('.copy-btn');
      b.onclick = e => { e.stopPropagation(); api.copyText(s.prompt, b); };
    };
    tiles.innerHTML = list.map(s => `<button class="p5-tile" data-id="${s.id}"><span class="e">${s.emoji}</span><span class="n">${esc(s.name)}</span></button>`).join('');
    tiles.querySelectorAll('.p5-tile').forEach(t => t.onclick = () => { api.store.set(KEY_SUBJ, t.dataset.id); show(t.dataset.id); });
    show(api.store.get(KEY_SUBJ, null));
  },
  notes:`이 화면이 오늘의 <b>레시피 북</b>입니다. 선생님 교과를 한 번 눌러 보세요. 예시 단원, 만들 자료 아이디어, 들어갈 기능 3가지, 그리고 그대로 복사해 쓰는 프롬프트가 나옵니다.<br>
  예를 들어 수학을 누르면 일차함수 기울기 슬라이더, 영어는 발음이 나오는 듣기 카드, 음악은 계이름 건반이 나옵니다. <b>예시 단원이 내 진도와 달라도 괜찮습니다.</b> 프롬프트의 단원 이름과 활동만 내 것으로 바꾸면 됩니다.<br>
  아래 노란 줄은 그 교과에서 특히 조심할 점입니다.<br>
  [진행 팁] 3~4개 교과를 직접 눌러 시연하세요(청중 교과 위주). 마지막으로 누른 교과는 기억되어, 뒤의 “코딩” 슬라이드에 그 교과 프롬프트가 자동으로 나옵니다. 선생님들이 각자 PC에서 이 웹을 열었다면 각자 고른 교과가 기억됩니다.<br>
  [진행 팁] 레시피에 없는 교과(한문·보건·특수 등)는 “기타·창체”의 틀을 가져와 단원·활동만 바꿔 쓰게 안내하세요. 인쇄용 핸드아웃에도 같은 레시피가 실려 있습니다.`
});

/* =========================================================
   5. 2단계 분석
   ========================================================= */
DECK.add({
  id:'p5-analyze', part:5, minutes:7,
  kicker:'PART 05 · 2단계 분석 프롬프트 (8분)', title:'먼저 AI가 <em>내 교과서를 제대로 읽었는지</em> 확인',
  subtitle:'코딩 전 30초 점검이 15분을 아낍니다',
  html:`
  <div class="p5-top">
    <div class="col" style="flex:1;gap:14px">
      <div class="prompt" data-label="분석 프롬프트 · 그대로 입력">textbook 폴더 읽고 핵심 개념 2개와 1차시 수업 흐름 짜줘.
학생이 전자칠판에서 직접 누를 활동도 1개 제안해줘.</div>
      <div id="p5-anaSub" style="font-size:26px;font-weight:700;color:var(--ink-2)"></div>
    </div>
    ${checkpoint('흐름 요약이 나오고, <b>개념이 맞으면</b> 손 들기 🙋', 8)}
  </div>
  ${helpCols(
    ['핵심 개념·도입–전개–정리가 <b>교과서 용어 그대로</b> 정리됨', '“이런 활동은 어떨까요?” 하고 <b>활동 제안</b>이 나옴', '“파일을 읽어도 될까요?” 같은 <b>허락 질문</b> → 읽고 허용'],
    [['“textbook 폴더가 없어요”', '클로드 코드를 <code>my-class-app</code> 폴더에서 켰는지 확인'], ['PDF를 못 읽음·스캔본', '사진 2~3장이나 <b>핵심 메모 3줄</b>(.txt)로 대신'], ['개념이 틀림', '“○○는 △△야. 이걸로 다시 짜줘” 한 줄']]
  )}`,
  mount(el, api){
    bindTimers(el, api);
    const s = findSubj(api.store.get(KEY_SUBJ, null)), sub = el.querySelector('#p5-anaSub');
    sub.innerHTML = s ? `🎯 레시피 아이디어를 쓰려면 뒤에 한 줄: <code>활동은 “${esc(s.idea.length > 34 ? s.idea.slice(0, 34) + '…' : s.idea)}”로 해줘</code>`
                      : '🎯 레시피 갤러리에서 교과를 고르면 여기에 내 교과 활동 아이디어가 나옵니다';
  },
  notes:`이제 첫 프롬프트입니다. 화면의 두 줄을 그대로 복사해서 클로드 코드에 붙여 넣고 엔터를 눌러 주세요.<br>
  AI가 교과서를 읽고 핵심 개념과 수업 흐름을 정리해 줍니다. 여기서 선생님이 하실 일은 <b>딱 30초, 교사의 눈으로 확인</b>하는 것입니다. 개념이 틀렸거나 용어가 교과서와 다르면 “○○는 △△야, 다시 짜줘” 한 줄이면 됩니다.<br>
  레시피 갤러리의 아이디어를 쓰고 싶으시면 분석 결과가 나온 뒤 “활동은 ~로 해줘”라고 한 줄 덧붙이세요.<br>
  [진행 팁] 체크포인트의 8분 타이머를 누르고 교실을 한 바퀴 도세요. 막힌 분을 도울 때는 <b>마우스를 뺏지 말고</b> 세 가지만 물어보세요: ① 클로드 코드를 my-class-app 폴더에서 켰나요? ② 화면에 허락을 묻는 질문이 떠 있나요? ③ 빨간 글씨가 있나요?<br>
  [진행 팁] 먼저 끝난 분께는 “옆 선생님 화면 한 번 봐 주세요” 하고 <b>짝 도우미</b>를 부탁하면 강사 혼자 돌 때보다 훨씬 빨라집니다.`
});

/* =========================================================
   6. 3단계 코딩
   ========================================================= */
const GENERIC_CODE = '방금 짠 흐름대로 전자칠판용 수업 웹 만들어줘.\n기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해.';
const BOARD_LINE = '\n전자칠판용이라 글씨 크고 버튼 큼직하게, 스크롤 없게.';
DECK.add({
  id:'p5-code', part:5, minutes:13,
  kicker:'PART 05 · 3단계 코딩 (15분)', title:'한 번의 주문으로 <em>멀티 에이전트</em>가 만듭니다',
  html:`
  <div class="p5-tabs" id="p5-codeTabs"><span style="font-size:23px;font-weight:800;color:var(--muted)">프롬프트 고르기</span>
    <button data-m="g" class="on">공통 (분석 이어서)</button><button data-m="s">내 교과 레시피</button>
    <button class="btn sm ghost" id="p5-toGal" style="margin-left:auto">📚 교과 바꾸기</button></div>
  <div class="p5-top">
    <div class="prompt" id="p5-codeP" data-label="코딩 프롬프트 · 그대로 입력"><span data-t></span></div>
    ${checkpoint('<code>public/index.html</code> 생성 메시지가 보이면 손 들기 🙋<br><span style="font-size:23px;color:var(--muted)">보통 5~10분 걸려요</span>', 15)}
  </div>
  ${helpCols(
    ['기획·디자인·개발 <b>에이전트 이름</b>이 보이며 작업이 진행됨', '“public/index.html을 만들까요?” → <b>허용</b>하면 생성 완료', '기다리는 동안 <b>기능 아이디어</b> 미리 고르기'],
    [['허락 질문에서 멈춤', '내용 확인 후 <b>Yes(허용)</b> 선택'], ['10분 넘게 그대로', '<code>Esc</code> 후 “이어서 해줘”'], ['빨간 오류 글씨', '읽지 말고 <b>복사 → “이 오류 고쳐줘”</b>']]
  )}`,
  mount(el, api){
    const p = el.querySelector('#p5-codeP'), t = p.querySelector('[data-t]'), tabs = el.querySelector('#p5-codeTabs');
    const s = findSubj(api.store.get(KEY_SUBJ, null));
    const sBtn = tabs.querySelector('[data-m="s"]');
    sBtn.textContent = s ? `${s.emoji} 내 교과 레시피 (${s.name})` : '내 교과 레시피 (미선택)';
    const set = (m, user) => {
      if (m === 's' && !s) { api.toast('먼저 레시피 갤러리에서 교과를 골라 주세요'); return; }
      const txt = (m === 's' ? s.prompt : GENERIC_CODE) + BOARD_LINE;
      t.innerHTML = nl(txt); p.dataset.copy = txt;
      p.setAttribute('data-label', m === 's' ? `${s.name} 레시피 코딩 프롬프트 · 그대로 입력` : '코딩 프롬프트 · 그대로 입력');
      tabs.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
      if (user) api.store.set('p5.codeMode', m);
    };
    tabs.querySelectorAll('[data-m]').forEach(b => b.onclick = () => set(b.dataset.m, true));
    el.querySelector('#p5-toGal').onclick = () => goSlide(api, 'p5-gallery');
    set(s ? api.store.get('p5.codeMode', 's') : 'g');
    bindTimers(el, api);
  },
  notes:`이제 본격적인 코딩입니다. 위의 프롬프트를 복사해 붙여 넣으세요. 두 가지 중 하나를 고르시면 됩니다. <b>“공통”</b>은 방금 분석한 흐름을 그대로 이어서 만드는 것이고, <b>“내 교과 레시피”</b>는 갤러리에서 고른 교과 아이디어로 만드는 것입니다.<br>
  엔터를 누르면 클로드 코드가 기획, 디자인, 개발 담당 서브에이전트에게 일을 나눠 맡깁니다. 보통 5분에서 10분쯤 걸리니, 그동안 커피 한 모금 하시면서 화면에 어떤 에이전트가 무엇을 하는지 구경해 보세요.<br>
  중간에 “파일을 만들어도 될까요?” 같은 질문이 나오면 내용을 보고 허용해 주시면 됩니다.<br>
  [진행 팁] 15분 타이머를 켜고 <b>다음 슬라이드 “교실 진행 현황판”</b>을 띄워 둔 채 교실을 도세요. 자리마다 단계를 눌러 표시하고, 막힌 자리는 길게 눌러 🆘로 표시하면 다음에 갈 곳이 한눈에 보입니다.<br>
  [진행 팁] 사용량 한도 안내가 뜬 분은 잠시 짝과 한 화면으로 함께 진행하게 하고, 한도가 풀리면 이어서 하도록 안내하세요. 오래 걸리는 건 정상입니다 — “기다림도 실습”이라고 안심시켜 주세요.`
});

/* =========================================================
   7. 교실 진행 현황판 (좌석)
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
  [진행 팁] 자리를 <b>한 번 탭</b>할 때마다 시작 전 → 분석 → 코딩 → 완성 순으로 바뀌고, <b>길게 누르면</b> 🆘(빨간 테두리 깜빡임)가 켜지고 꺼집니다. 완성으로 바꾸면 🆘는 자동 해제됩니다. 새로고침해도 유지됩니다.<br>
  [진행 팁] 오른쪽 아래에서 자리 수(기본 24)와 한 줄 자리 수(교실 배치)를 맞추세요. 연수 시작 전에 미리 맞춰 두면 좋습니다.<br>
  [진행 팁] 🆘가 3개 이상이면 잠깐 전체를 멈추고 공통 원인(폴더 위치, 허락 질문, 로그인)을 화면으로 한 번에 설명하는 것이 효율적입니다. 완성률이 70%를 넘으면 다음 단계로 넘어가세요. 태블릿으로 이 페이지를 열어 들고 다니며 눌러도 됩니다(같은 기기에만 저장됨).`
});

/* =========================================================
   8. 4단계 확인
   ========================================================= */
DECK.add({
  id:'p5-check', part:5, minutes:5,
  kicker:'PART 05 · 4단계 확인 (15분 중 앞 5분)', title:'열어 보고, <em>교실 맨 뒤 학생</em>의 눈으로 보기',
  html:`
  <div class="p5-top">
    <div class="col" style="flex:1;gap:16px">
      <div class="prompt" data-label="화면 열기 프롬프트 · 또는 public 폴더의 index.html 더블클릭">public/index.html 브라우저로 열어줘.</div>
      <div class="p5-checks" id="p5-ck2" style="display:grid;grid-template-columns:1fr 1fr;gap:12px"></div>
    </div>
    ${checkpoint('화면이 뜨고 <b>버튼이 다 눌리면</b> 손 들기 🙋', 5, '5분 타이머')}
  </div>
  ${helpCols(
    ['더블클릭하면 크롬·엣지에 <b>내 교과 화면</b>이 뜸', '<code>F11</code> 전체화면에서 <b>스크롤 없이</b> 한 화면', '두 걸음 물러나도 <b>글씨가 읽힘</b>'],
    [['하얀 빈 화면', '“화면이 하얗게 나와. 고쳐줘”'], ['한글이 깨져 보임', '“한글이 깨져. 고쳐줘”'], ['파일을 못 찾음', '“index.html 어디 있는지 알려줘”']]
  )}`,
  mount(el, api){
    bindTimers(el, api);
    const box = el.querySelector('#p5-ck2'); if (box.dataset.done) return; box.dataset.done = 1;
    ['① 화면이 뜬다', '② F11 전체화면', '③ 버튼 전부 눌러 보기', '④ 두 걸음 뒤에서 보기']
      .forEach(t => { const b = document.createElement('button'); b.className = 'p5-ck'; b.innerHTML = `<span class="b">✓</span>${t}`; b.onclick = () => b.classList.toggle('on'); box.appendChild(b); });
  },
  notes:`AI가 다 만들었다고 하면 이제 눈으로 확인할 차례입니다. public 폴더의 index.html을 더블클릭하시거나, 클로드 코드에 “public/index.html 브라우저로 열어줘”라고 하셔도 됩니다.<br>
  화면이 뜨면 <b>F11</b>을 눌러 전체화면으로 보세요. 그리고 의자를 뒤로 빼서 <b>두 걸음 물러나</b> 보세요. 교실 맨 뒷자리 학생이 보는 화면입니다. 버튼도 하나씩 다 눌러 보세요.<br>
  지금은 고치지 말고 <b>고칠 점을 1~2개만 메모</b>해 두세요. 다음 장에서 한 줄로 고칩니다.<br>
  [진행 팁] 5분 타이머. 화면이 뜬 분이 많아지면 현황판에서 “완성”으로 바꿔 주세요. 빈 화면·한글 깨짐은 대부분 한 줄 요청으로 해결됩니다. 수정 후에는 브라우저에서 <b>F5</b>(새로고침)를 눌러야 바뀐 화면이 보인다는 점을 꼭 알려 주세요.`
});

/* =========================================================
   9. 4단계 한 줄 수정
   ========================================================= */
const FIXES = [
  ['🔠', '글씨 전체를 1.5배 크게 해줘', '뒤에서 안 보일 때'],
  ['📏', '스크롤 없이 한 화면에 다 보이게 해줘', '화면이 넘칠 때'],
  ['🖱️', '정답 버튼이 안 눌려. 고쳐줘', '버튼이 먹통일 때'],
  ['📝', '설명은 3줄로 줄이고 두 화면으로 나눠줘', '너무 빽빽할 때'],
  ['🎨', '밝고 산뜻한 교실 느낌 색으로 바꿔줘', '색이 칙칙할 때'],
  ['↩️', '방금 바꾼 것 되돌려줘', '고치다 더 망가졌을 때']
];
DECK.add({
  id:'p5-fix', part:5, minutes:9,
  kicker:'PART 05 · 4단계 한 줄 수정 (15분 중 10분)', title:'말하듯 <em>한 줄</em>로, 한 번에 <em>하나씩</em>',
  html:`
  <div class="p5-top">
    <div class="prompt" data-label="한 줄 수정 공식" data-copy="[어디]의 [무엇]을 [어떻게] 바꿔줘. 나머지는 그대로 두고.">[어디]의 [무엇]을 [어떻게] 바꿔줘. 나머지는 그대로 두고.</div>
    ${checkpoint('고친 뒤 <b>F5</b>로 바뀐 것 확인 → 손 들기 🙋', 10, '10분 타이머')}
  </div>
  <div class="p5-chips">${FIXES.map(([k, t, s]) => `<button class="p5-chip" data-copy="${esc(t)}"><span class="k">${k}</span><span>“${esc(t)}”<small>${s} · 탭하면 복사</small></span></button>`).join('')}</div>
  ${helpCols(
    ['고칠 때마다 <b>F5</b> → 몇 초 만에 바뀐 화면', '요청 <b>하나에 변화 하나</b>, 나머지는 그대로', '용어·공식·연도가 <b>교과서와 일치</b>'],
    [['고쳤는데 그대로', '<code>Ctrl</code>+<code>F5</code> 강력 새로고침'], ['교과 내용 오류', '“○○는 △△로 고쳐줘”'], ['뭘 고칠지 막막', '짝에게 “학생이 어디서 멈칫할까?” 묻기']]
  )}`,
  mount(el, api){ bindChips(el, api); bindTimers(el, api); },
  notes:`이제 아까 메모한 고칠 점을 말하듯 한 줄로 고쳐 봅니다. 공식은 “<b>어디의 무엇을 어떻게 바꿔줘</b>”입니다. 끝에 “나머지는 그대로 두고”를 붙이면 잘 되던 부분을 건드리지 않습니다.<br>
  아래 예시는 선생님들이 가장 많이 쓰시는 한 줄들입니다. 누르면 바로 복사됩니다. 고치다가 오히려 이상해지면 “방금 바꾼 것 되돌려줘” 한 줄이면 됩니다.<br>
  가장 중요한 건 <b>교과 내용 확인</b>입니다. 용어, 공식, 연도 같은 건 AI가 틀릴 수 있습니다. 이건 선생님만 잡을 수 있는 부분입니다.<br>
  [진행 팁] 10분 타이머. “한 번에 여러 개를 시키면 하나는 꼭 빠진다”는 점을 강조하세요. 고친 뒤 F5를 안 눌러 “안 바뀌었다”는 질문이 가장 많습니다.<br>
  [진행 팁] 무엇을 고칠지 막막해하는 분께는 “학생이 처음 보면 어디서 멈칫할까요?” 하고 물어 주세요. 스스로 한 줄이 나옵니다.`
});

/* =========================================================
   10. 5단계 기능 1개 추가
   ========================================================= */
const FEATS = [
  ['🃏', '정답은 누르면 뒤집혀서 나오게 해줘', '정답 공개 카드'],
  ['⏱️', '오른쪽 위에 활동 카운트다운 타이머 넣어줘', '활동 타이머'],
  ['🎲', '학생 번호 랜덤 뽑기 버튼 하나 추가해줘', '랜덤 발표자'],
  ['🏆', '정답 맞히면 축하 효과랑 모둠 점수 올라가게 해줘', '모둠 점수판'],
  ['✏️', '화면에 펜으로 쓰고 지우는 버튼 넣어줘', '판서 펜'],
  ['🎚️', '슬라이더를 움직이면 결과가 바로 바뀌게 해줘', '개념 실험 슬라이더']
];
const ADD_TAIL = ' 기존 화면은 그대로 두고.';
DECK.add({
  id:'p5-feature', part:5, minutes:7,
  kicker:'PART 05 · 5단계 기능 1개 추가 (7분)', title:'우리 교실에 맞는 기능, <em>딱 하나만</em> 더하기',
  html:`
  <div class="p5-top">
    <div class="col" style="flex:1;gap:12px">
      <div class="prompt" data-label="기능 추가 공식" data-copy="[기능]을 하나 추가해줘. 기존 화면은 그대로 두고." style="flex:none">[기능]을 하나 추가해줘. 기존 화면은 그대로 두고.</div>
      <div id="p5-subjFeat" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"></div>
    </div>
    ${checkpoint('새 기능이 <b>눌러서 작동</b>하면 손 들기 🙋', 7, '7분 타이머')}
  </div>
  <div class="p5-chips">${FEATS.map(([k, t, s]) => `<button class="p5-chip" data-copy="${esc(t + '.' + ADD_TAIL)}"><span class="k">${k}</span><span>“${esc(t)}”<small>${s} · 탭하면 복사</small></span></button>`).join('')}</div>
  ${helpCols(
    ['기존 화면은 그대로, <b>버튼·기능 1개</b>만 늘어남', '새 기능을 <b>눌러서 작동</b>하는지 F5 후 확인'],
    [['화면이 깨짐', '“방금 추가한 것 되돌려줘” 후 더 작게'], ['기본 화면도 아직', '이 단계는 건너뛰고 <b>4단계</b> 마저']]
  )}`,
  mount(el, api){
    const s = findSubj(api.store.get(KEY_SUBJ, null)), box = el.querySelector('#p5-subjFeat');
    box.innerHTML = s
      ? `<span style="font-size:23px;font-weight:800;color:var(--blue)">${s.emoji} ${esc(s.name)} 추천</span>` + s.features.map(f => `<button class="p5-chip subj" style="padding:8px 16px;font-size:23px" data-copy="${esc(f + ' 기능을 하나 추가해줘.' + ADD_TAIL)}">${esc(f)}</button>`).join('')
      : `<span style="font-size:23px;color:var(--muted);font-weight:700">📚 레시피 갤러리에서 교과를 고르면 교과 추천 기능이 여기에 나옵니다</span>`;
    bindChips(el, api); bindTimers(el, api);
  },
  notes:`기본 화면이 떴다면 이제 우리 교실에 딱 맞는 기능을 <b>하나만</b> 더해 봅니다. 공식은 “○○ 기능 하나 추가해줘, 기존 화면은 그대로 두고”입니다.<br>
  아래는 어느 교과에서나 인기 있는 기능들이고, 위 파란 칩은 갤러리에서 고른 교과의 추천 기능입니다. 누르면 복사되니 그대로 붙여 넣으세요.<br>
  욕심내서 서너 개를 한꺼번에 넣으면 화면이 깨지기 쉽습니다. 하나 넣고, F5로 확인하고, 시간이 남으면 하나 더. 이 순서를 지켜 주세요.<br>
  [진행 팁] 7분 타이머. 아직 기본 화면이 안 뜬 분은 이 단계를 건너뛰고 4단계(확인·수정)를 마저 하게 하세요 — “뜨는 것”이 우선입니다. 현황판의 🆘 자리부터 먼저 찾아가세요.`
});

/* =========================================================
   11. 6단계 짝 피드백
   ========================================================= */
const PAIR_Q = [
  ['학생 눈으로 한 번에 이해되나요?', '처음 보는 학생이 10초 안에 “뭘 하는 화면인지” 안다'],
  ['교실 뒤에서도 보이나요?', '두 걸음 물러나서 제목·버튼 글씨가 읽힌다'],
  ['눌러보고 싶은가요?', '학생이 나와서 직접 터치하고 싶어질 활동이 있다']
];
DECK.add({
  id:'p5-pair', part:5, minutes:5,
  kicker:'PART 05 · 6단계 짝 피드백 (5분)', title:'짝의 화면을 <em>학생이 되어</em> 2분씩',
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
        <div style="font-size:23px;color:var(--ink-2)">남은 1분: 받은 한 줄을 <b>클로드 코드에 그대로</b> 넣어 보기</div>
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
  notes:`마지막 5분은 짝 피드백입니다. 옆 선생님과 짝을 지어 서로의 화면 앞에 서 주세요. 이때 선생님은 <b>교사가 아니라 중학생</b>입니다.<br>
  세 가지만 봐 주세요. 한 번에 이해되나? 뒤에서 보이나? 눌러보고 싶은가? 그리고 <b>좋았던 점 하나</b>와 <b>한 줄 수정 요청 하나</b>를 오른쪽 문장 틀에 맞춰 건네 주세요. 받은 한 줄은 그대로 클로드 코드에 넣으면 됩니다.<br>
  다른 교과의 화면을 보는 것 자체가 좋은 아이디어 창고입니다. “우리 교과에도 저거 쓰면 좋겠다” 싶은 기능이 있으면 메모해 두세요.<br>
  [진행 팁] 🅰 2분 → 🅱 2분 → 마지막 1분은 받은 요청 반영. 짝이 없는 분은 강사가 짝이 되어 주세요. 끝나면 잘 된 작품 1~2개를 앞 화면에 띄워 박수로 마무리하고, 다음 파트(파이어베이스 업로드)로 넘어갑니다. “방금 만든 public 폴더를 그대로 인터넷에 올립니다.”`
});
})();
