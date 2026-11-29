/* PART 1 · AI 코딩·멀티 에이전트 (15분, 1차 리뷰 반영: 조직도·요약 장을 축제·퀴즈 장으로 통합)
   원본 4~10장 → 섹션 표지 + 개념 6장 + 확인 퀴즈 (어려운 용어 장에는 detail '자세히 보기')
   인터랙션: 멀티 에이전트 시뮬레이션, 기억 방화벽 체험, OX 확인 퀴즈 */
(function(){
const C = DECK.CONFIG;

/* ---------- 이 파일 전용 스타일 (한 번만 주입, p1- 접두어) ---------- */
if(!document.getElementById('p1-style')){
  const st=document.createElement('style'); st.id='p1-style';
  st.textContent=`
  .p1-agenda{display:flex;gap:16px;flex-wrap:wrap;margin-top:48px}
  .p1-agenda span{font-size:27px;font-weight:700;padding:12px 24px;border-radius:14px;background:rgba(255,255,255,.1);color:#e6ecff}
  .p1-agenda b{color:var(--yellow);margin-right:8px}

  /* 변화 비교 */
  .p1-code{font-family:var(--mono);background:#0b1020;color:#d8e1ff;border-radius:14px;padding:18px 22px;font-size:25px;line-height:1.5;margin:6px 0 22px;white-space:pre-wrap}
  .p1-code .e{color:#f87171}
  .p1-say{background:#fff;border:3px solid var(--blue);border-radius:22px 22px 22px 4px;padding:18px 24px;font-size:28px;font-weight:700;line-height:1.45;margin:6px 0 22px;color:var(--ink)}
  .p1-say small{display:block;font-size:22px;color:var(--muted);font-weight:700;margin-bottom:4px}

  /* 축제 비유 */
  .p1-fest{display:grid;grid-template-columns:200px repeat(4,1fr);gap:20px;align-items:stretch}
  .p1-fest .lbl{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;font-size:28px;font-weight:900;border-radius:var(--r);padding:10px;line-height:1.3}
  .p1-fest .cell{background:#fff;border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);padding:26px 26px;min-height:250px;display:flex;flex-direction:column;gap:6px}
  .p1-fest .cell .em{font-size:60px;line-height:1;margin-bottom:6px}
  .p1-fest .cell b{font-size:32px}
  .p1-fest .cell p{margin:0;font-size:27px;line-height:1.4;color:var(--ink-2)}
  .p1-fest .cell.ceo{background:var(--navy);color:#fff;border-color:transparent}
  .p1-fest .cell.ceo p{color:#c5d0f0}

  /* 조직도 */
  .p1-orgimg{position:relative;flex:none;width:566px;height:656px;border-radius:var(--r);overflow:hidden;background:#fff;border:1px solid var(--line);box-shadow:var(--shadow)}
  .p1-orgimg img{width:100%;height:100%;object-fit:contain;display:block}
  .p1-pin{position:absolute;width:56px;height:56px;border-radius:50%;color:#fff;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;border:4px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.25)}
  .p1-team{display:flex;align-items:center;gap:22px;padding:20px 26px}
  .p1-team .no{flex:none;width:58px;height:58px;border-radius:50%;color:#fff;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center}
  .p1-team h3{margin:0 0 4px;font-size:32px}
  .p1-team p{font-size:26px;line-height:1.4;color:var(--ink-2)}
  .p1-team.off{background:#f3f4f8;border:3px dashed #c4cad8;box-shadow:none}
  .p1-team.off h3,.p1-team.off p{color:#7d869e}

  /* 시뮬레이션 */
  .p1-order{display:flex;align-items:center;gap:22px;background:var(--navy);color:#fff;border-radius:var(--r);padding:16px 22px}
  .p1-order .ava{flex:none;width:68px;height:68px;border-radius:50%;background:#fff;font-size:42px;display:flex;align-items:center;justify-content:center}
  .p1-order .who{font-size:22px;color:var(--sky);font-weight:800}
  .p1-order .txt{font-size:30px;font-weight:800;line-height:1.35}
  .p1-subj{display:flex;gap:10px;align-items:center;font-size:26px;font-weight:800;color:var(--ink-2)}
  .p1-subj button{border:2px solid var(--line);background:#fff;border-radius:12px;font-size:26px;font-weight:800;padding:8px 18px;cursor:pointer;color:var(--ink)}
  .p1-subj button.on{background:var(--yellow);border-color:#e6a800}
  .p1-subj button:disabled{cursor:default;opacity:.55}
  .p1-agents{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:18px;flex:1;min-height:0}
  .p1-ag{background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--shadow);padding:16px 22px;display:flex;flex-direction:column;gap:10px;min-height:0;transition:box-shadow .3s,border-color .3s}
  .p1-ag .hd{display:flex;align-items:center;gap:12px;font-size:28px;font-weight:900}
  .p1-ag .hd .em{font-size:40px;line-height:1}
  .p1-ag .hd .pct{margin-left:auto;font-size:26px;color:var(--muted);font-variant-numeric:tabular-nums}
  .p1-ag .bar{height:16px;border-radius:8px;background:#e8ecf6;overflow:hidden}
  .p1-ag .bar i{display:block;height:100%;width:0;border-radius:8px;transition:width .12s linear}
  .p1-ag .log{font-size:24px;line-height:1.42;color:var(--ink-2);flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}
  .p1-ag .log div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:p1in .3s ease}
  .p1-ag.run{border-color:var(--blue-2);box-shadow:0 0 0 3px rgba(59,99,240,.18),var(--shadow)}
  .p1-ag.done{border-color:var(--green);box-shadow:0 0 0 3px rgba(19,162,107,.2),var(--shadow)}
  .p1-ag.done .pct{color:var(--green)}
  .p1-ag.off{background:#f3f4f8;border:3px dashed #c4cad8;box-shadow:none;filter:grayscale(1);opacity:.75}
  @keyframes p1in{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
  .p1-tvlbl{font-size:24px;font-weight:800;color:var(--muted)}
  .p1-tv{flex:1;min-height:0;background:#222a3a;border-radius:26px;padding:20px;display:flex;flex-direction:column;box-shadow:0 18px 40px rgba(17,26,51,.25)}
  .p1-scr{flex:1;min-height:0;border-radius:12px;background:#f1f3f8;padding:28px 30px;display:flex;flex-direction:column;gap:20px;transition:background .5s;overflow:hidden}
  .p1-scr .sk{background:#dde2ee;border-radius:10px}
  .p1-scr .t{font-size:34px;font-weight:900;color:#333;transition:all .4s}
  .p1-scr .cc{display:flex;gap:12px;flex-wrap:wrap}
  .p1-scr .cc span{font-size:26px;padding:8px 16px;border:2px solid #c9cfdc;border-radius:10px;color:#444;background:#fff;transition:all .4s}
  .p1-scr .q{font-size:28px;font-weight:700;color:#333;line-height:1.4;transition:all .4s}
  .p1-scr .op{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .p1-scr .op button{font-size:26px;font-weight:800;padding:14px 8px;border-radius:12px;border:2px solid #c9cfdc;background:#fff;color:#888;cursor:not-allowed;transition:all .3s}
  .p1-scr .fb{font-size:27px;font-weight:800;min-height:38px;line-height:1.35}
  .p1-scr.styled{background:linear-gradient(160deg,#13245a,#0b1633)}
  .p1-scr.styled .t{color:var(--yellow);font-size:48px}
  .p1-scr.styled .cc span{background:rgba(255,255,255,.12);border-color:transparent;color:#fff;font-size:30px;font-weight:800;padding:10px 20px}
  .p1-scr.styled .q{color:#fff;font-size:34px;margin-top:10px}
  .p1-scr.styled .op button{background:#2b3c78;border-color:transparent;color:#c8d2f5;font-size:34px;padding:26px 8px}
  .p1-scr.live .op button{background:var(--orange);color:#fff;cursor:pointer;box-shadow:0 5px 0 #b8441a}
  .p1-scr.live .op button.ok{background:var(--green);box-shadow:0 5px 0 #0b6e48}
  .p1-scr.live .op button.no{background:#7a8197;box-shadow:none;animation:p1shake .35s}
  .p1-scr.styled .fb{color:#7ff0b9}
  @keyframes p1shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
  .p1-merge{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
  .p1-merge span{font-size:22px;font-weight:800;padding:6px 14px;border-radius:999px;background:#39425a;color:#8f98b3;transition:all .3s}
  .p1-merge span.on{background:var(--green);color:#fff}

  /* 기억 방화벽 */
  .p1-fw{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:28px}
  .p1-pan{background:#fff;border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);padding:20px 24px;display:flex;flex-direction:column;gap:14px;min-height:0}
  .p1-pan .hd{display:flex;align-items:center;gap:16px}
  .p1-pan .hd h3{margin:0;font-size:32px;flex:1}
  .p1-meter{width:250px}
  .p1-meter .l{display:flex;justify-content:space-between;font-size:22px;font-weight:800;color:var(--muted)}
  .p1-meter .l b{font-size:26px;color:var(--green);font-variant-numeric:tabular-nums}
  .p1-meter .bar{height:18px;border-radius:9px;background:#e8ecf6;overflow:hidden;margin-top:4px}
  .p1-meter .bar i{display:block;height:100%;border-radius:9px;background:var(--green);transition:width .6s,background .6s}
  .p1-desk{position:relative;flex:1;min-height:0;border-radius:16px;background:repeating-linear-gradient(90deg,#c99a64 0 60px,#c4945d 60px 120px);border:6px solid #9c6f3e;overflow:hidden}
  .p1-desk .nm{position:absolute;left:14px;bottom:10px;font-size:22px;font-weight:900;color:#fff;background:rgba(0,0,0,.35);padding:4px 12px;border-radius:8px;z-index:50}
  .p1-note{position:absolute;width:200px;padding:10px 12px;font-size:21px;font-weight:700;line-height:1.3;background:#fff7b8;box-shadow:0 4px 10px rgba(0,0,0,.25);border-radius:4px;animation:p1drop .4s ease both}
  .p1-note.p{background:#ffd8e4}.p1-note.b{background:#d7e6ff}.p1-note.g{background:#d6f5e4}.p1-note.r{background:#ffd0cc}
  @keyframes p1drop{from{opacity:0;transform:translateY(-40px) rotate(0deg) scale(1.1)}}
  .p1-bub{font-size:26px;font-weight:700;padding:12px 18px;border-radius:14px;background:#f0f3fb;min-height:60px;display:flex;align-items:center;transition:background .3s}
  .p1-bub.bad{background:var(--red-soft);color:#a3172a}
  .p1-bub.good{background:var(--green-soft);color:#0b6e48}
  .p1-clean{flex:1;min-height:0;display:grid;grid-template-rows:auto 1fr;gap:14px}
  .p1-main{border-radius:14px;background:#e9eefb;border:3px solid var(--blue);padding:10px 16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-height:76px}
  .p1-main .nm{font-size:22px;font-weight:900;color:var(--blue);margin-right:6px}
  .p1-main .sum{font-size:22px;font-weight:800;background:#fff;border:2px solid #b9c8ff;border-radius:10px;padding:6px 12px;animation:p1in .4s ease}
  .p1-minis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;min-height:0}
  .p1-minis .p1-desk{border-width:4px}
  .p1-minis .p1-note{width:150px;font-size:19px;padding:8px 10px}
  .p1-fwctl{display:flex;align-items:center;gap:20px}
  .p1-fwctl .st{flex:1;font-size:28px;font-weight:800;background:var(--yellow-soft);border:2px solid #ffe08a;border-radius:16px;padding:14px 22px}

  /* 퀴즈 */
  .p1-quiz{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;flex:1;min-height:0}
  .p1-q{background:#fff;border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);padding:26px 28px;display:flex;flex-direction:column;gap:18px;border-top:8px solid var(--blue)}
  .p1-q .qn{font-size:24px;font-weight:900;color:var(--blue)}
  .p1-q .qq{font-size:31px;font-weight:800;line-height:1.4;min-height:130px}
  .p1-q .ox{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .p1-q .ox button{font-size:60px;font-weight:900;padding:8px 0;border-radius:16px;border:3px solid var(--line);background:#f7f9ff;cursor:pointer;line-height:1.2}
  .p1-q .ch{display:flex;flex-direction:column;gap:10px}
  .p1-q .ch button{font-size:27px;font-weight:800;padding:12px 18px;border-radius:14px;border:3px solid var(--line);background:#f7f9ff;cursor:pointer;text-align:left}
  .p1-q button.ok{background:var(--green-soft);border-color:var(--green);color:#0b6e48}
  .p1-q button.no{background:var(--red-soft);border-color:var(--red);color:#a3172a}
  .p1-q .ex{font-size:26px;line-height:1.45;border-radius:14px;padding:14px 18px;background:#f3f5fa;color:var(--muted);flex:1}
  .p1-q .ex.ok{background:var(--green-soft);color:#0b5c3c}
  .p1-q .ex.no{background:var(--red-soft);color:#8c1525}
  .p1-q.ok{border-top-color:var(--green)}.p1-q.no{border-top-color:var(--red)}
  `;
  document.head.appendChild(st);
}

/* ================= 0. 섹션 표지 ================= */
DECK.add({
  id:'p1-sec', part:1, layout:'dark', raw:true, minutes:0.5,
  title:'PART 01 · AI 코딩과 멀티 에이전트',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="section-num">01</div>
    <div class="section-title">AI 코딩과 <span style="color:var(--yellow)">멀티 에이전트</span></div>
    <div class="subtitle" style="font-size:36px;margin-top:22px">선생님은 <b style="color:#fff">대표</b>, AI는 <b style="color:#fff">부서별 직원</b> — 개념은 15분만 짧게</div>
    <div class="p1-agenda">
      <span><b>①</b>AI 코딩, 뭐가 달라졌나</span>
      <span><b>②</b>멀티 에이전트 = 학교 축제</span>
      <span><b>③</b>직접 주문 넣어 보기</span>
      <span><b>④</b>기억 방화벽</span>
      <span><b>⑤</b>챗봇 vs 클로드 코드</span>
      <span><b>⑥</b>두 가지 방식</span>
      <span><b>⑦</b>OX 확인 퀴즈</span>
    </div>
  </div>`,
  notes:`이제 첫 번째 파트, <b>AI 코딩과 멀티 에이전트</b>입니다. 용어가 어려워 보이지만 오늘 15분 동안은 딱 하나만 기억하시면 됩니다. <b>"선생님은 대표, AI는 직원"</b>입니다.<br>
  중간에 직접 주문을 넣어 보는 시뮬레이션과, 마지막에 OX 퀴즈 세 문제가 있으니 가볍게 따라오세요. 어려운 낱말이 나오는 장은 오른쪽 위 <b>📖 자세히 보기</b>에 풀이가 있어, 연수 후에 혼자 다시 읽으셔도 됩니다.<br>
  [진행 팁] 이 파트는 15분입니다. 오른쪽 아래 시계가 '늦음'이면 ⑥번(두 가지 방식) 장은 표의 '비유' 줄만 읽고 넘기세요.`
});

/* ================= 1. AI 코딩, 무엇이 달라졌나 ================= */
DECK.add({
  id:'p1-change', part:1, minutes:1.5,
  kicker:'PART 01 · AI 코딩의 변화', title:'AI 코딩, <em>무엇이 달라졌을까요?</em>',
  subtitle:'문법을 외워 타이핑하는 시대 → 말로 기획하고 검토하는 시대',
  html:`
  <div class="grid-2 fill">
    <div class="card red frag">
      <h3>⌨️ 예전의 코딩 <span class="muted" style="font-size:27px">· 직접 작성</span></h3>
      <div class="p1-code">&lt;button onclick="<span class="e">chek</span>()"&gt;정답 확인&lt;/button&gt;
function check(){ … }
<span style="color:#8f98b3">▶ 버튼을 누르면 뜨는 오류(예시)</span>
<span class="e">✖ Uncaught ReferenceError: chek is not defined</span></div>
      <ul class="list x">
        <li>이름 한 글자만 달라도 버튼이 먹통</li>
        <li>화면 하나 만들려면 몇 달 문법 공부</li>
        <li>오류 원인 찾다 보면 반나절이 훌쩍</li>
      </ul>
    </div>
    <div class="card soft frag">
      <h3>🗣️ 오늘의 AI 코딩 <span class="muted" style="font-size:27px">· 대표처럼 지시</span></h3>
      <div class="p1-say" data-say style="cursor:pointer" title="누르면 다른 교과 예시"><small>선생님이 한국어로 한 줄 <span style="color:var(--blue)">· 🔄 눌러서 다른 교과</span></small><span data-saytx></span></div>
      <ul class="list check">
        <li>원하는 <b>수업 장면</b>을 말로 설명하면 완성</li>
        <li>교과서 파일을 넣으면 <b>AI가 읽고</b> 화면 구현</li>
        <li>에러는 <b>그대로 붙여넣으면</b> AI가 고침</li>
      </ul>
    </div>
  </div>
  <div class="callout blue frag"><span class="ci">🎯</span><div>선생님의 일은 딱 두 가지: <b>무엇을 가르칠지 기획</b>하고, <b>교실에 써도 되는지 확인</b>하기. 타이핑은 AI가 합니다.</div></div>`,
  mount(el){
    const SAY=[
      '“중1 수학 ‘정수와 유리수’ 단원, 전자칠판용 O/X 퀴즈 5문제 만들어줘”',
      '“중1 영어 My School Life 핵심 단어 10개로 듣고 뜻 고르기 퀴즈 만들어줘”',
      '“중1 국어 ‘비유와 상징’ 단원, 표현법 찾기 활동 화면 만들어줘”',
      '“중1 체육 준비운동 5가지를 30초씩 넘겨 주는 타이머 만들어줘”',
      '“중1 과학 ‘물질의 상태 변화’ 단원, 입자 배열 보기 화면 만들어줘”',
      '“중2 역사 조선 전기 사건 6개를 순서대로 놓는 연표 퀴즈 만들어줘”'
    ];
    const box=el.querySelector('[data-say]'), tx=el.querySelector('[data-saytx]');
    let k=0; tx.textContent=SAY[0];
    box.onclick=()=>{ k=(k+1)%SAY.length; tx.textContent=SAY[k]; };
  },
  notes:`(→ 왼쪽 카드) 예전 코딩은 이렇습니다. 보시는 코드, 어디가 틀렸는지 보이세요? 아래에 <b>check</b>라는 이름으로 기능을 만들어 놓고, 버튼에는 <b>chek</b>라고 적었습니다. 글자 하나 차이 때문에 버튼을 누르면 "chek라는 것은 정의되지 않았다(chek is not defined)"는 빨간 오류가 뜨고 아무 일도 일어나지 않습니다. 이런 걸 찾느라 반나절이 갑니다.<br>
  (→ 오른쪽 카드) 오늘의 AI 코딩은 다릅니다. 말풍선을 누르면 다른 교과 예시가 나옵니다 — 수학, 영어, 국어, 체육, 과학, 역사. 이런 한 줄이면 됩니다. 에러가 나도 빨간 글씨를 그대로 붙여넣으면 AI가 스스로 고칩니다.<br>
  (→ 아래) 그래서 AI 코딩의 핵심은 '개발자가 되는 것'이 아닙니다. 선생님은 <b>1인 에듀테크 기업의 대표</b>로서 "이런 수업을 하고 싶다"고 말하고, 결과를 확인하시면 됩니다.<br>
  [진행 팁] → 키 3번으로 단계 공개. "틀린 곳 찾기"를 청중에게 10초 정도 물어본 뒤, 말풍선을 두세 번 눌러 청중 교과 예시를 보여 주세요. (정보 선생님 질문 대비: 닫는 태그 철자 오류는 브라우저가 대부분 그냥 넘기기 때문에 예시에서 뺐습니다.)`,
  detail:`
  <h3>이 코드는 꼭 이해해야 하나요?</h3>
  <p>아니요. 오늘 선생님은 코드를 한 줄도 직접 쓰지 않습니다. 이 예시는 "예전에는 글자 하나 틀려도 멈췄다"는 것을 보여 주는 그림일 뿐입니다.</p>
  <h3>빨간 영어 문장은 무슨 뜻이에요?</h3>
  <table><tr><th>화면에 뜨는 영어</th><th>뜻</th></tr>
  <tr><td><code>Uncaught ReferenceError: chek is not defined</code></td><td>"chek라는 이름을 찾을 수 없습니다(정의되지 않았습니다)." 기능 이름은 <code>check</code>인데 버튼에는 <code>chek</code>라고 적어서 생긴 오류입니다.</td></tr></table>
  <div class="tip">💡 오늘 이런 빨간 글씨를 보면 <b>읽으려 애쓰지 말고, 드래그해서 복사 → 클로드 입력창에 붙여넣기 → "이 오류 고쳐줘"</b>라고 쓰면 됩니다.</div>
  <h3>그럼 오늘 저는 무엇을 하나요?</h3>
  <ol><li>무엇을 가르칠지 <b>한국어로 짧게 지시</b>합니다. (예: “중1 수학 정수 단원, O/X 퀴즈 5문제 만들어줘”)</li>
  <li>AI가 만든 화면을 <b>교사의 눈으로 확인</b>합니다. 용어·정답이 교과서와 맞는지 보는 것이 선생님 몫입니다.</li>
  <li>고칠 점을 <b>한 줄씩</b> 말합니다. (예: “글씨 더 크게 해줘”)</li></ol>
  <h3>용어 풀이</h3>
  <ul><li><b>코딩</b>: 컴퓨터가 알아듣는 말(코드)로 프로그램을 쓰는 일</li>
  <li><b>HTML</b>: 웹 화면을 만드는 언어. 오늘 만드는 수업자료가 HTML 파일입니다.</li>
  <li><b>에러(오류)</b>: 코드가 잘못되어 프로그램이 멈추거나 이상하게 동작하는 것</li>
  <li><b>프롬프트</b>: AI에게 주는 지시 문장</li></ul>`
});

/* ================= 2. 멀티 에이전트 = 학교 축제 ================= */
DECK.add({
  id:'p1-festival', part:1, minutes:2,
  kicker:'PART 01 · 멀티 에이전트란?', title:'멀티 에이전트, <em>학교 축제 준비</em>와 똑같습니다',
  subtitle:'AI 한 명에게 다 시키지 않고, 역할별 팀으로 나눠 맡깁니다 (동시에 또는 차례로)',
  html:`
  <div class="p1-fest">
    <div class="lbl" style="background:var(--orange-soft);color:var(--orange)">🎪<br>학교 축제</div>
    <div class="cell ceo"><span class="em">🧑‍🏫</span><b>담당 부장</b><p>주제·일정만 정하고 마지막에 점검</p></div>
    <div class="cell"><span class="em">🎤</span><b>공연팀</b><p>무대 순서와 리허설 담당</p></div>
    <div class="cell"><span class="em">📣</span><b>홍보팀</b><p>포스터·안내문 제작</p></div>
    <div class="cell"><span class="em">🍢</span><b>먹거리팀</b><p>부스 배치와 재료 준비</p></div>
  </div>
  <div class="p1-fest frag">
    <div class="lbl" style="background:var(--blue-soft);color:var(--blue)">🏫<br>수업자료<br>만들기</div>
    <div class="cell ceo"><span class="em">👩‍🏫</span><b>선생님 (CEO)</b><p>무엇을 만들지 짧게 지시, 마지막에 확인</p></div>
    <div class="cell"><span class="em">📖</span><b>교과서 분석</b><p>핵심 개념·수업 흐름·퀴즈 추리기</p></div>
    <div class="cell"><span class="em">🎨</span><b>전자칠판 디자인</b><p>뒷자리에서도 보이는 글씨·큰 버튼</p></div>
    <div class="cell"><span class="em">💻</span><b>웹 개발</b><p>눌러지고 반응하는 HTML 만들기</p></div>
  </div>
  <div class="callout frag"><span class="ci">💡</span><div>혼자 다 하면 헷갈리고 지칩니다. <b>역할을 나누면 더 깔끔하게</b> — 이것이 ‘멀티 에이전트’의 전부입니다. <span class="muted" style="font-size:24px">(🔍 품질 검증팀은 마지막 추가 과제 때 투입)</span></div></div>`,
  notes:`멀티 에이전트, 말은 거창하지만 우리 학교 축제 준비와 똑같습니다. 축제 담당 부장님이 공연·홍보·먹거리를 혼자 다 하시면 어떻게 될까요? 지치고, 빠뜨리고, 헷갈리죠. 그래서 팀을 나눕니다.<br>
  (→) AI도 똑같습니다. 선생님이 대표로 "이런 수업자료 만들어줘"라고 하면, 교과서 분석 담당·디자인 담당·개발 담당에게 일이 나뉩니다. 공연팀과 홍보팀이 동시에 움직이기도 하고, 공연 순서가 정해져야 홍보 포스터를 만들 수 있듯 <b>차례로</b> 일하기도 하죠. AI도 일에 맞게 <b>동시에 또는 차례로</b> — 그건 클로드가 알아서 정합니다.<br>
  (→) 혼자 다 하는 AI보다 역할을 나눈 AI가 더 깔끔합니다. 이게 멀티 에이전트의 전부입니다. 돋보기를 든 품질 검증팀은 오늘 마지막 추가 과제 때 투입합니다.<br>
  [진행 팁] "축제 준비해 보신 분?" 하고 손을 들게 하면 비유가 바로 와닿습니다. 다음 장에서 직접 주문을 넣어 봅니다.`,
  detail:`
  <h3>'에이전트'가 뭐예요?</h3>
  <p>스스로 계획을 세우고, 파일을 읽고, 작업을 실제로 해내는 AI를 말합니다. 질문에 답만 하는 챗봇보다 한 걸음 더 나간 'AI 직원'이라고 생각하시면 됩니다.</p>
  <h3>'멀티 에이전트'와 '서브에이전트'는요?</h3>
  <ul><li><b>멀티 에이전트</b>: 여러 AI 직원이 역할을 나눠 일하는 방식 (축제의 여러 팀)</li>
  <li><b>서브에이전트</b>: 메인 AI(팀장)가 일을 나눠 맡기는 보조 AI 직원. 일을 마치면 결과 요약만 팀장에게 보고합니다.</li></ul>
  <h3>제가 따로 설치하거나 설정해야 하나요?</h3>
  <p>아니요. 클로드 코드에 처음부터 들어 있습니다. 프롬프트에 <b>“기획·디자인·개발 서브에이전트로 나눠 작업해”</b>라고 쓰기만 하면 됩니다.</p>
  <h3>정말 세 팀이 동시에 일하나요?</h3>
  <p>일에 따라 다릅니다. <b>동시에(병렬)</b> 일할 수도, <b>순서대로(순차)</b> 일할 수도 있습니다. 클로드가 작업에 맞게 정합니다. 간단한 일이면 서브에이전트를 쓰지 않고 혼자 끝내기도 하는데, <b>결과 파일이 나오면 정상</b>입니다.</p>`
});

/* ================= 4. 멀티 에이전트 시뮬레이션 ================= */
const SUBJ = [
  {k:'국어', g:'중1', u:'비유와 상징', cc:['직유법','은유법','의인법'], q:'‘내 마음은 호수요’에 쓰인 표현법은?', o:['직유법','은유법','의인법'], a:1},
  {k:'영어', g:'중1', u:'현재진행형', cc:['be + -ing','지금 하는 일','now'], q:'She ___ a book now.', o:['reads','is reading','read'], a:1},
  {k:'수학', g:'중1', u:'일차방정식', cc:['등식의 성질','이항','해 구하기'], q:'2x + 3 = 11 의 해는?', o:['x = 3','x = 7','x = 4'], a:2},
  {k:'과학', g:'중1', u:'물질의 상태 변화', cc:['융해·응고','기화·액화','승화'], q:'얼음이 녹아 물이 되는 변화는?', o:['융해','응고','기화'], a:0},
  {k:'사회', g:'중1', u:'위도와 경도', cc:['적도','본초 자오선','위치 표현'], q:'적도의 위도는 몇 도일까요?', o:['0°','90°','180°'], a:0},
  {k:'음악', g:'중1', u:'음표와 쉼표', cc:['온음표','2분음표','4분음표'], q:'4분음표 2개와 길이가 같은 음표는?', o:['온음표','8분음표','2분음표'], a:2},
  {k:'도덕', g:'중1', u:'도덕적 추론', cc:['도덕 원리','사실 판단','도덕 판단'], q:'“지수가 친구 물건을 허락 없이 가져간 것은 옳지 않다”는?', o:['사실 판단','도덕 판단','도덕 원리'], a:1},
  {k:'체육', g:'중1', u:'건강 체력', cc:['근력','심폐지구력','유연성'], q:'오래달리기로 주로 기르는 체력 요소는?', o:['유연성','심폐지구력','순발력'], a:1}
];

DECK.add({
  id:'p1-sim', part:1, minutes:3,
  kicker:'PART 01 · 체험 ① 멀티 에이전트 시뮬레이션', title:'주문 한 줄에 <em>세 팀이 나눠</em> 움직입니다',
  html:`<div class="row fill p1-simwrap" style="gap:26px">
    <div class="col" style="flex:1.3;gap:16px;min-width:0">
      <div class="p1-order">
        <div class="ava">👩‍🏫</div>
        <div style="flex:1;min-width:0"><div class="who">대표(선생님)의 주문</div><div class="txt" data-order></div></div>
        <button class="btn orange" data-go>📨 주문 넣기</button>
        <button class="btn ghost sm" data-reset style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)">다시</button>
      </div>
      <div class="p1-subj"><span>교과 고르기</span><span data-subj style="display:flex;gap:10px;flex-wrap:wrap"></span></div>
      <div class="p1-agents" data-agents></div>
    </div>
    <div class="col" style="flex:1;gap:10px;min-width:0">
      <div class="p1-tvlbl">🖥️ 합쳐진 결과 = 전자칠판 화면 <span style="font-weight:600">(실제는 3~10분)</span></div>
      <div class="p1-tv">
        <div class="p1-scr" data-scr></div>
        <div class="p1-merge"><span data-m="a">📖 개념 반영</span><span data-m="d">🎨 디자인 반영</span><span data-m="v">💻 동작 반영</span></div>
      </div>
    </div>
  </div>`,
  mount(el, api){
    const $=s=>el.querySelector(s);
    let si=api.store.get('p1.subj',0); if(!SUBJ[si]) si=0;
    let timer=null, running=false;
    const AG=[
      {k:'a', em:'📖', n:'교과서 분석', col:'var(--blue)', sp:2.4, logs:s=>[`📂 교과서 ‘${s.u}’ 읽는 중…`,`🔎 핵심 개념: ${s.cc.join(', ')}`,'📝 확인 퀴즈 1문항 초안 작성','✔ 요약 보고 → 대표']},
      {k:'d', em:'🎨', n:'전자칠판 디자인', col:'var(--orange)', sp:2.9, logs:()=>['📐 전자칠판 가로 화면 기준 잡기','🔠 글자 40px 이상 · 고대비 색','👆 손가락 크기 터치 버튼 배치','✔ 디자인 시안 보고 → 대표']},
      {k:'v', em:'💻', n:'웹 개발', col:'var(--green)', sp:1.9, logs:()=>['📄 index.html 새로 만들기','⚙️ 정답 확인 버튼 동작 코딩','🧪 브라우저에서 눌러 보며 테스트','✔ 완성 파일 보고 → 대표']}
    ];
    const TH=[1,32,66,100];
    const S=()=>SUBJ[si];
    const orderTxt=()=>`“${S().g} ${S().k} ‘${S().u}’ 단원, 전자칠판용 퀴즈 수업자료 만들어줘”`;

    function drawSubj(){
      $('[data-subj]').innerHTML=SUBJ.map((s,i)=>`<button data-i="${i}" class="${i===si?'on':''}" ${running?'disabled':''}>${s.k}</button>`).join('');
      $('[data-subj]').querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(running) return; si=+b.dataset.i; api.store.set('p1.subj',si); reset(); });
    }
    function drawAgents(){
      $('[data-agents]').innerHTML=AG.map(a=>`<div class="p1-ag" data-a="${a.k}">
        <div class="hd"><span class="em">${a.em}</span>${a.n}<span class="pct">대기</span></div>
        <div class="bar"><i style="background:${a.col}"></i></div>
        <div class="log"><div class="muted">주문을 기다리는 중…</div></div></div>`).join('')+
        `<div class="p1-ag off"><div class="hd"><span class="em">🔍</span>품질 검증팀<span class="pct">추가 과제</span></div>
        <div class="bar"><i></i></div><div class="log"><div>🔒 오늘은 대기 —</div><div>업로드 후 2회 점검 때 투입</div></div></div>`;
    }
    function drawScreen(){
      const s=S();
      $('[data-scr]').className='p1-scr';
      $('[data-scr]').innerHTML=`
        <div class="t"><div class="sk" style="height:42px;width:70%"></div></div>
        <div class="cc"><div class="sk" style="height:44px;width:130px"></div><div class="sk" style="height:44px;width:130px"></div><div class="sk" style="height:44px;width:130px"></div></div>
        <div class="q"><div class="sk" style="height:34px;width:90%"></div></div>
        <div class="op">${s.o.map(()=>`<button disabled>?</button>`).join('')}</div>
        <div class="fb" style="color:#8f98b3">대표님의 주문을 기다립니다…</div>`;
      el.querySelectorAll('.p1-merge span').forEach(x=>x.classList.remove('on'));
    }
    function applyLayer(k){
      const s=S(), scr=$('[data-scr]');
      el.querySelector(`.p1-merge [data-m="${k}"]`).classList.add('on');
      if(k==='a'){
        scr.querySelector('.t').textContent=`${s.g} ${s.k} · ${s.u}`;
        scr.querySelector('.cc').innerHTML=s.cc.map(c=>`<span>${c}</span>`).join('');
        scr.querySelector('.q').textContent='Q. '+s.q;
        scr.querySelectorAll('.op button').forEach((b,i)=>b.textContent=s.o[i]);
      }
      if(k==='d') scr.classList.add('styled');
      if(k==='v'){
        scr.classList.add('live');
        scr.querySelectorAll('.op button').forEach((b,i)=>{ b.disabled=false; b.onclick=()=>{
          if(!scr.classList.contains('live')) return;
          scr.querySelectorAll('.op button').forEach(x=>x.classList.remove('no'));
          if(i===s.a){ b.classList.add('ok'); scr.querySelector('.fb').textContent='⭕ 정답! 전자칠판에서 바로 눌러 봅니다'; api.beep&&api.beep(); }
          else { void b.offsetWidth; b.classList.add('no'); scr.querySelector('.fb').textContent='❌ 다시 생각해 볼까요?'; }
        }; });
      }
    }
    function reset(){
      clearInterval(timer); timer=null; running=false;
      $('[data-order]').textContent=orderTxt();
      $('[data-go]').disabled=false; $('[data-go]').textContent='📨 주문 넣기';
      drawSubj(); drawAgents(); drawScreen();
    }
    function run(){
      if(running) return;
      reset(); running=true; drawSubj();
      $('[data-go]').disabled=true; $('[data-go]').textContent='⏳ 작업 중…';
      const scr=$('[data-scr]'); scr.querySelector('.fb').textContent='📨 주문 접수! 세 팀에 일을 나눠 맡깁니다';
      const st=AG.map(()=>({p:0,li:0,done:false}));
      const t0=Date.now();
      timer=setInterval(()=>{
        AG.forEach((a,i)=>{
          const x=st[i]; if(x.done) return;
          const card=el.querySelector(`[data-a="${a.k}"]`); card.classList.add('run');
          x.p=Math.min(100,x.p+a.sp*(0.5+Math.random()));
          card.querySelector('.bar i').style.width=x.p+'%';
          card.querySelector('.pct').textContent=Math.floor(x.p)+'%';
          const L=a.logs(S()); const log=card.querySelector('.log');
          while(x.li<TH.length && x.p>=TH[x.li]){
            if(x.li===0) log.innerHTML='';
            const d=document.createElement('div'); d.textContent=L[x.li]; log.appendChild(d);
            while(log.children.length>3) log.firstChild.remove();
            x.li++;
          }
          if(x.p>=100){ x.done=true; card.classList.remove('run'); card.classList.add('done'); card.querySelector('.pct').textContent='완료 ✔'; applyLayer(a.k); }
        });
        if(st.every(x=>x.done)){
          clearInterval(timer); timer=null; running=false; drawSubj();
          const sec=((Date.now()-t0)/1000).toFixed(1);
          scr.querySelector('.fb').textContent=`✅ 결과 합치기 완료 (${sec}초) — 대표님, 눌러서 확인해 보세요!`;
          $('[data-go]').disabled=false; $('[data-go]').textContent='📨 다시 주문';
          api.toast('세 팀의 결과가 하나의 수업 화면으로 합쳐졌습니다');
        }
      },110);
    }
    $('[data-go]').onclick=run;
    $('[data-reset]').onclick=reset;
    reset();
    return ()=>{ clearInterval(timer); timer=null; running=false; };
  },
  notes:`직접 주문을 넣어 보겠습니다. 위쪽 남색 띠가 대표, 선생님의 주문입니다.<br>
  먼저 아래에서 교과를 하나 골라 볼까요? (청중에게 교과를 물어 국어·영어·수학·과학·사회·음악·도덕·체육 중 하나를 누름)<br>
  이제 <b>주문 넣기</b>를 누릅니다. 교과서 분석·디자인·개발 세 팀에 일이 나뉩니다. 각자 작은 작업 기록을 남기면서 일하죠. 회색 품질 검증팀은 오늘은 대기, 추가 과제 때 투입됩니다.<br>
  오른쪽 전자칠판을 보시면 팀이 하나씩 끝날 때마다 결과가 합쳐집니다. 분석팀이 끝나면 내용이, 디자인팀이 끝나면 색과 큰 글씨가, 개발팀이 끝나면 버튼이 실제로 눌러집니다.<br>
  다 끝나면 대표가 할 일은? <b>확인</b>입니다. 보기 버튼을 눌러 정답이 맞게 반응하는지 확인해 봅니다.<br>
  한 가지 꼭 말씀드릴 것: 이 그림은 세 팀이 한꺼번에 움직이지만, 실제 클로드는 일에 따라 <b>동시에 하기도, 차례로 하기도</b> 합니다. 실제 화면에 팀 이름이 안 보여도 결과 파일이 나오면 정상입니다.<br>
  [진행 팁] 시뮬레이션은 5초 정도지만 실제로는 <b>보통 3~10분(내용 양·서버 혼잡·네트워크에 따라 다름)</b> 걸린다고 꼭 말해 주세요. 교과를 바꿔 '다시'를 눌러 2~3번 돌려 보면 좋습니다. 실제 클로드 코드는 이런 역할 분담을 '서브에이전트'로 합니다. (도덕 문항 참고: 구체적인 행동에 대한 결론 "지수가 ~한 것은 옳지 않다"는 <b>도덕 판단</b>, 일반 규범 "남의 물건을 허락 없이 가져가면 안 된다"는 <b>도덕 원리</b>입니다.)`,
  detail:`
  <h3>실제 클로드 화면에도 이렇게 팀 세 개가 보이나요?</h3>
  <p>아닙니다. 이 장은 이해를 돕는 <b>그림(시뮬레이션)</b>입니다. 실제 화면에는 글자로 진행 상황이 나오고, 서브에이전트를 쓰면 <code>Task</code>나 <code>Agent</code> 같은 줄, 또는 에이전트 이름이 잠깐 보일 수 있습니다. <b>안 보여도 결과 파일이 만들어지면 정상</b>입니다.</p>
  <h3>세 팀이 꼭 동시에 일하나요?</h3>
  <p>일에 따라 다릅니다. 서브에이전트는 <b>동시에(병렬)</b> 일할 수도, <b>순서대로(순차)</b> 일할 수도 있습니다. 예를 들어 "기획이 끝나야 개발을 시작"하는 식으로 차례대로 하기도 합니다. 어떻게 할지는 클로드가 작업에 맞게 정합니다.</p>
  <h3>실제로는 얼마나 걸려요?</h3>
  <p><b>보통 3~10분</b>입니다. 내용 양·서버 혼잡·학교 네트워크 상태에 따라 더 걸릴 수 있습니다. 글자가 계속 올라가고 있으면 일하는 중이니 기다리시면 됩니다.</p>
  <h3>용어 풀이</h3>
  <ul><li><b>대표(메인 에이전트)</b>: 선생님의 주문을 받아 일을 나누고 결과를 합치는 AI</li>
  <li><b>서브에이전트</b>: 나눠 받은 일만 하고 결과 요약을 보고하는 보조 AI</li>
  <li><b>결과 합치기</b>: 팀별 결과를 하나의 수업 화면(HTML 파일)으로 모으는 것</li></ul>`
});

/* ================= 5. 기억 방화벽 체험 ================= */
const FW = [
  {t:'시작: 두 방식 모두 같은 주문 — “중1 국어 ‘비유와 상징’ 수업자료 만들어줘”', L:96, R:96,
   left:[], desks:[[],[],[]], sum:null, lb:'🤖 네, 시작하겠습니다!', rb:'🤖 세 팀에 나눠 맡기겠습니다!'},
  {t:'① 교과서 읽기 — 교과서 원문 12쪽이 통째로 들어옵니다', L:86, R:96,
   left:[['교과서 p.84~95 원문 전체',''],['삽화 설명 메모','b'],['성취기준 목록','']], desks:[[['교과서 원문',''],['성취기준','']],[],[]], sum:'📄 개념 3개 요약', lb:'🤖 교과서 내용을 기억해 둘게요', rb:'🤖 분석팀: 요약 3줄만 올립니다'},
  {t:'② 디자인 시행착오 — 색·글씨 시안을 여러 번 바꿉니다', L:74, R:95,
   left:[['색 시안 1 (파랑) 폐기','p'],['색 시안 2 (초록) 폐기','p'],['글씨 32px → 너무 작음','p'],['최종: 주황 버튼','p']], desks:[[],[['시안 1 폐기','p'],['시안 2 폐기','p'],['주황 확정','p']],[]], sum:'📄 디자인 확정', lb:'🤖 시안이 많네요… 정리하는 중', rb:'🤖 디자인팀: 확정안만 보고'},
  {t:'③ 코딩·에러 수정 — 에러 기록이 길게 쌓입니다', L:58, R:95,
   left:[['에러 로그 40줄','r'],['버튼 안 눌림 수정','g'],['에러 로그 또…','r'],['테스트 기록','g']], desks:[[],[],[['에러 로그','r'],['수정 기록','g'],['테스트','g']]], sum:'📄 파일 완성', lb:'🤖 앞에서 뭐라고 하셨더라…', rb:'🤖 개발팀: 완성 파일만 보고'},
  {t:'④ 추가 수정 요청 — 한 대화창에서는 앞 내용과 뒤섞이기 시작!', L:41, R:94,
   left:[['“버튼 색 바꿔줘”','b'],['“퀴즈 1문제 추가”','b'],['예전 시안이 다시 등장?','p']], desks:[[],[['버튼 색 변경','b']],[['퀴즈 추가','b']]], sum:'📄 수정 완료', lb:'🤖 버튼 색이… 파랑이었나요, 초록이었나요? 😵', rb:'🤖 요약 4장만 보면 되니 헷갈리지 않아요 😊'}
];

DECK.add({
  id:'p1-firewall', part:1, minutes:2.5,
  kicker:'PART 01 · 체험 ② 기억(컨텍스트) 방화벽', title:'왜 팀으로 나누면 <em>AI가 더 똑똑해질까요?</em>',
  html:`
  <div class="p1-fw">
    <div class="p1-pan">
      <div class="hd"><h3>😵 한 대화창에 다 몰아넣기</h3>
        <div class="p1-meter" data-ml><div class="l">집중도 <span style="font-weight:600">(비유)</span> <b>또렷</b></div><div class="bar"><i style="width:96%"></i></div></div></div>
      <div class="p1-desk" data-dl><span class="nm">책상 1개 = 대화창 1개</span></div>
      <div class="p1-bub" data-bl></div>
    </div>
    <div class="p1-pan">
      <div class="hd"><h3>🧹 역할별 깨끗한 책상</h3>
        <div class="p1-meter" data-mr><div class="l">집중도 <span style="font-weight:600">(비유)</span> <b>또렷</b></div><div class="bar"><i style="width:96%"></i></div></div></div>
      <div class="p1-clean">
        <div class="p1-main" data-main><span class="nm">👩‍🏫 메인 대화창 (요약만 도착)</span></div>
        <div class="p1-minis">
          <div class="p1-desk" data-d="0"><span class="nm">📖 분석</span></div>
          <div class="p1-desk" data-d="1"><span class="nm">🎨 디자인</span></div>
          <div class="p1-desk" data-d="2"><span class="nm">💻 개발</span></div>
        </div>
      </div>
      <div class="p1-bub" data-br></div>
    </div>
  </div>
  <div class="p1-fwctl">
    <div class="st" data-st></div>
    <button class="btn" data-next>다음 단계 ▶</button>
    <button class="btn ghost sm" data-rst>처음부터</button>
  </div>`,
  mount(el){
    const $=s=>el.querySelector(s);
    let step=0, seed=7;
    const rnd=()=>{ seed=(seed*9301+49297)%233280; return seed/233280; };
    function note(box,[txt,c],small){
      const n=document.createElement('div'); n.className='p1-note '+c; n.textContent=txt;
      const W=box.clientWidth, H=box.clientHeight;
      const nw=small?150:200;
      if(small){
        const k=box.querySelectorAll('.p1-note').length;
        n.style.left=(10+ (k%2)*Math.max(0,W-nw-20) + (rnd()*10-5))+'px';
        n.style.top=(8+k*Math.max(18,(H-90)/4))+'px';
        n.style.transform=`rotate(${(rnd()*10-5).toFixed(1)}deg)`;
      }else{
        n.style.left=(rnd()*Math.max(10,W-nw-20)+6)+'px';
        n.style.top=(rnd()*Math.max(10,H-110)+6)+'px';
        n.style.transform=`rotate(${(rnd()*30-15).toFixed(1)}deg)`;
      }
      n.style.zIndex=box.querySelectorAll('.p1-note').length+1;
      box.appendChild(n);
    }
    function meter(m,v){
      m.querySelector('b').textContent= v>=80?'또렷':v>=60?'흐려짐':'헷갈림';   // 숫자 대신 말로 (실제 측정값이 아니므로)
      const i=m.querySelector('.bar i'); i.style.width=v+'%';
      const col=v>=80?'var(--green)':v>=60?'var(--yellow)':'var(--red)';
      i.style.background=col; m.querySelector('b').style.color=col;
    }
    function apply(k){
      const s=FW[k];
      s.left.forEach(x=>note($('[data-dl]'),x,false));
      s.desks.forEach((arr,d)=>arr.forEach(x=>note($(`[data-d="${d}"]`),x,true)));
      if(s.sum){ const c=document.createElement('span'); c.className='sum'; c.textContent=s.sum; $('[data-main]').appendChild(c); }
      meter($('[data-ml]'),s.L); meter($('[data-mr]'),s.R);
      $('[data-bl]').textContent=s.lb; $('[data-bl]').className='p1-bub'+(s.L<60?' bad':'');
      $('[data-br]').textContent=s.rb; $('[data-br]').className='p1-bub'+(k===FW.length-1?' good':'');
      $('[data-st]').innerHTML=`<span class="c-blue">${k}/${FW.length-1}</span> &nbsp;${s.t}`;
      $('[data-next]').textContent = k===FW.length-1 ? '끝 ✔' : '다음 단계 ▶';
      $('[data-next]').disabled = k===FW.length-1;
    }
    function reset(){
      step=0; seed=7;
      el.querySelectorAll('.p1-note,.p1-main .sum').forEach(n=>n.remove());
      apply(0);
    }
    $('[data-next]').onclick=()=>{ if(step<FW.length-1){ step++; apply(step); } };
    $('[data-rst]').onclick=reset;
    reset();
  },
  notes:`왜 팀으로 나누면 AI가 더 똑똑해질까요? 비결은 <b>기억(컨텍스트) 분리</b>입니다. 직접 보겠습니다.<br>
  왼쪽은 대화창 하나에 모든 걸 몰아넣은 경우, 오른쪽은 역할별로 책상을 따로 준 경우입니다.<br>
  (다음 단계 ①) 교과서를 읽힙니다. 왼쪽은 원문 12쪽이 책상에 그대로 쌓이고, 오른쪽은 분석팀 책상에만 쌓이고 메인에는 <b>요약 한 장</b>만 올라옵니다.<br>
  (②) 디자인 시안을 여러 번 바꿉니다. 버린 시안까지 왼쪽 책상에 계속 쌓이죠.<br>
  (③) 코딩하다 에러가 납니다. 에러 기록 수십 줄이 또 쌓입니다. 왼쪽 집중도가 떨어집니다.<br>
  (④) 이제 "버튼 색 바꿔줘"라고 하면, 왼쪽 AI는 버린 시안과 최종안이 뒤섞여 헷갈립니다. 오른쪽은 메인 책상에 요약 네 장뿐이라 깔끔합니다.<br>
  한 줄로 기억하세요. <b>서브에이전트는 기억이 섞이지 않게 막아 주는 '기억 방화벽'</b>입니다. 시행착오는 각자 책상에 두고, 메인에는 결과 요약만 돌아옵니다.<br>
  [진행 팁] 집중도 막대는 실제 측정값이 아니라 이해를 돕는 비유라고 말해 주세요(그래서 숫자 대신 '또렷·흐려짐·헷갈림'으로만 표시). 오래 한 대화창에서 작업하면 실수가 늘어나는 것은 실제로 자주 겪는 현상입니다. 실습 중에도 대화가 너무 길어지면 새 대화를 시작하면 된다고 미리 알려 두면 좋습니다. 시간이 부족하면 ②·③ 단계는 말로만 넘기고 ④로 바로 가세요.`,
  detail:`
  <h3>'컨텍스트(기억)'가 뭐예요?</h3>
  <p>AI가 지금 대화에서 <b>한꺼번에 들고 있는 내용</b>입니다. 선생님이 한 말, AI가 읽은 파일, 오류 기록이 모두 여기에 쌓입니다. 책상 위에 쌓인 메모라고 생각하시면 됩니다.</p>
  <h3>왜 대화가 길어지면 AI가 헷갈려요?</h3>
  <p>책상 위 메모가 많아질수록 버린 시안과 최종안이 섞이듯, 대화가 길어지면 AI도 앞뒤 내용을 헷갈려 실수가 늘 수 있습니다. 막대의 '또렷·헷갈림'은 이것을 보여 주는 <b>비유</b>이고 실제 측정값은 아닙니다.</p>
  <h3>'기억 방화벽'은요?</h3>
  <p>서브에이전트는 자기 책상(따로 된 기억)에서 일하고, 메인 대화에는 <b>결과 요약만</b> 돌려줍니다. 시행착오가 메인 대화에 섞이지 않게 막아 주니 '기억 방화벽'이라고 부릅니다.</p>
  <h3>실습 중 대화가 너무 길어지면 어떻게 해요?</h3>
  <ol><li>지금까지 만든 <b>파일은 폴더에 그대로 남습니다</b>. 대화를 새로 시작해도 지워지지 않습니다.</li>
  <li>데스크톱 앱 Code 탭: <b>새 대화(새 세션)</b> 버튼을 누릅니다. <span class="muted">(버전에 따라 "New session", "새 대화", ＋ 모양 등 비슷한 이름)</span></li>
  <li>터미널에서 쓰는 분: 입력창에 <code>/clear</code> 입력 → Enter</li></ol>
  <div class="tip">💡 PART 05에서 내 교과로 넘어갈 때도 이렇게 <b>새 대화</b>로 시작합니다.</div>`
});

/* ================= 6. 챗봇 vs 클로드 코드 ================= */
DECK.add({
  id:'p1-vs', part:1, minutes:2,
  kicker:'PART 01 · 도구 비교', title:'클로드 코드, <em>챗GPT</em>와 무엇이 다를까요?',
  subtitle:'둘 다 코드를 잘 씁니다. 차이는 “누가 파일을 저장·실행·수정하느냐”입니다',
  html:`
  <div class="grid-2 fill">
    <div class="card frag" style="border-top:8px solid #9aa2b8;padding:28px 34px">
      <h3>💬 웹 챗봇 <span class="muted" style="font-size:26px">(챗GPT·웹 Claude 등)</span></h3>
      <ul class="list" style="margin-top:14px;gap:22px">
        <li style="font-size:28px"><b>코드는 잘 써 줍니다</b> ✔<br><span class="muted" style="font-size:25px">수업 퀴즈 HTML도 충분히 만들어 줌</span></li>
        <li style="font-size:28px"><b>저장·정리는 내가</b><br><span class="muted" style="font-size:25px">받은 코드를 복사 → 메모장 → index.html로 저장</span></li>
        <li style="font-size:28px"><b>고칠 때마다 다시 복사</b><br><span class="muted" style="font-size:25px">오류·수정 요청 → 새 코드 → 또 붙여넣기</span></li>
      </ul>
    </div>
    <div class="card top-blue frag" style="padding:28px 34px">
      <h3>🛠️ 클로드 코드 <span class="muted" style="font-size:26px">= 내 폴더의 실무 직원</span></h3>
      <ul class="list check" style="margin-top:14px;gap:22px">
        <li style="font-size:28px"><b>내 폴더를 직접 읽음</b><br><span class="muted" style="font-size:25px">textbook 폴더 속 교과서 PDF·메모를 스스로 파악</span></li>
        <li style="font-size:28px"><b>파일을 직접 만들고 고침</b><br><span class="muted" style="font-size:25px">“글씨 키워줘” 한 줄이면 그 파일을 바로 수정</span></li>
        <li style="font-size:28px"><b>실행·배포까지 도움</b><br><span class="muted" style="font-size:25px">기본 설정에서는 파일·명령 전에 <b class="c-blue">허락</b>을 물음</span></li>
      </ul>
    </div>
  </div>
  <div class="row frag" style="gap:20px">
    <div class="callout blue" style="flex:1.25;padding:18px 26px"><span class="ci">🖥️</span><div style="font-size:26px">오늘은 <b>Claude 데스크톱 앱의 ‘Code’ 탭</b>으로 씁니다 <span class="badge orange" style="font-size:21px">유료 Pro 이상</span></div></div>
    <div class="callout" style="flex:1;padding:18px 26px"><span class="ci">⏳</span><div style="font-size:26px">첫 단원은 시간이 더 들고, <b>익숙해지면 다음 단원부터 빨라집니다</b></div></div>
  </div>`,
  notes:`"그냥 챗GPT에 물어보면 안 되나요?" 가장 많이 받는 질문입니다. 솔직하게 말씀드리면, <b>챗GPT도 코드를 아주 잘 써 줍니다.</b> 수업 퀴즈 HTML도 만들어 줍니다.<br>
  (→) 차이는 그다음입니다. 웹 챗봇이 써 준 코드는 제가 복사해서 메모장에 붙이고, index.html로 저장하고, 고칠 때마다 다시 받아서 또 붙여넣어야 합니다. 요즘은 웹 챗봇에도 파일을 만들어 주거나 미리보기를 보여 주는 기능이 있지만, <b>내 컴퓨터 폴더의 파일을 직접 고치지는 않습니다.</b><br>
  (→) 클로드 코드는 <b>내 폴더에서 일하는 실무 직원</b>입니다. 폴더 속 교과서 PDF를 직접 읽고, HTML 파일을 직접 만들고 고칩니다. 기본 설정에서는 파일을 만들거나 명령을 실행하기 전에 "해도 될까요?" 하고 허락을 구합니다.<br>
  (→) 오늘은 <b>Claude 데스크톱 앱의 Code 탭</b>으로 씁니다(터미널에서 <code>claude</code>로 써도 같은 도구지만, 익숙한 분용 대안입니다). Pro 이상 유료 요금제가 필요합니다.<br>
  "그럼 수업 준비 시간이 줄어드나요?"도 정직하게 답하겠습니다. <b>처음 한 단원은 오히려 시간이 더 듭니다.</b> 설치하고, 확인하고, 고치는 데 시간이 들죠. 익숙해지면 다음 단원부터 빨라집니다. 다만 교사의 확인 시간은 늘 필요합니다.<br>
  [진행 팁] 설치·로그인은 PART 03에서 함께 확인합니다. 챗GPT를 깎아내리지 말고 "역할이 다르다"로 정리하세요.`,
  detail:`
  <h3>챗GPT랑 정말 뭐가 달라요? 저도 받은 코드를 파일로 저장해서 쓰는데요.</h3>
  <p>코드를 '써 주는' 능력은 둘 다 좋습니다. 차이는 <b>파일을 누가 다루느냐</b>입니다.</p>
  <table><tr><th>할 일</th><th>웹 챗봇</th><th>클로드 코드</th></tr>
  <tr><td>교과서 자료 읽기</td><td>파일을 대화창에 직접 올림</td><td>폴더에 넣어 두면 스스로 찾아 읽음</td></tr>
  <tr><td>파일 저장</td><td>복사해서 내가 저장</td><td>내 폴더에 직접 만듦</td></tr>
  <tr><td>수정</td><td>새 코드를 받아 다시 붙여넣기</td><td>그 파일을 직접 고침</td></tr>
  <tr><td>배포(인터넷에 올리기)</td><td>내가 명령을 찾아 실행</td><td>명령 실행을 도와줌 (허락을 받고)</td></tr></table>
  <h3>수업 준비 시간이 정말 줄어드나요?</h3>
  <p>솔직히 <b>처음 한 단원은 오늘 연수 시간만큼 걸립니다</b>(설치·확인·수정). 두 번째 단원부터는 프롬프트와 흐름이 익숙해져 빨라집니다. 다만 AI가 만든 내용을 <b>교과서와 대조하는 교사의 확인 시간</b>은 꼭 필요합니다.</p>
  <h3>Code 탭은 어디 있어요? 터미널은 꼭 써야 해요?</h3>
  <ul><li><b>Code 탭</b>: Claude 데스크톱 앱 안에서 클로드 코드를 쓰는 화면입니다. 앱 왼쪽(또는 위쪽)에 <b>Chat · Code</b>처럼 메뉴가 있고 그중 <b>Code</b>를 누릅니다. <span class="muted">(버전에 따라 위치·이름이 조금 다를 수 있음)</span></li>
  <li><b>터미널</b>: 글자로 명령을 치는 검은 창. 오늘은 쓰지 않아도 됩니다. 터미널용 <code>claude</code> 명령은 따로 설치해야 하는 대안이라, <b>데스크톱 앱 Code 탭만 쓰면 설치할 필요가 없습니다</b>(그래서 오늘은 설치 안내를 생략합니다).</li></ul>
  <h3>돈이 드나요?</h3>
  <p>클로드 코드는 <b>유료 요금제(Pro 이상)</b>가 필요합니다. 금액·조건은 바뀔 수 있으니 <b>claude.com 요금 안내</b>에서 확인하세요. 짧은 시간에 많이 쓰면 <b>사용량 한도</b> 때문에 잠시 멈출 수 있습니다(PART 03에서 자세히).</p>
  <h3>'허락을 묻는다'는 게 뭐예요?</h3>
  <p>기본 설정에서 클로드 코드는 파일을 만들거나 명령을 실행하기 전에 "해도 될까요?"를 묻습니다. 오늘의 기준은 이렇습니다.</p>
  <div class="tip">파일 만들기·고치기는 my-class-app 안이면 <b>허용(Yes)</b>. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 <b>허용</b>. 다른 폴더·삭제(delete, rm, del)·모르는 프로그램 설치는 <b>아니오(No)</b> 후 손 들기. '항상 허용'은 누르지 않기.</div>`
});

/* ================= 7. 서브에이전트 vs 에이전트 팀 ================= */
DECK.add({
  id:'p1-modes', part:1, minutes:1.5,
  kicker:'PART 01 · 두 가지 멀티 에이전트 방식', title:'<em>서브에이전트</em> vs 에이전트 팀',
  subtitle:'오늘은 설정 없이 바로 쓰는 ‘서브에이전트’ 방식으로 출발합니다',
  html:`
  <table class="tbl" style="font-size:27px">
    <thead><tr><th style="width:230px;padding:16px 24px">구분</th><th style="padding:16px 24px">📋 서브에이전트 (Subagents)</th><th style="padding:16px 24px">🗣️ 에이전트 팀 (Agent Teams)</th></tr></thead>
    <tbody>
      <tr><th style="padding:17px 24px">비유</th><td style="padding:17px 24px">심부름 보내고 <b>보고서만</b> 받기</td><td style="padding:17px 24px">팀원끼리 <b>회의하며</b> 함께 일하기</td></tr>
      <tr><th style="padding:17px 24px">일하는 순서</th><td style="padding:17px 24px"><b>동시에 또는 차례로</b> — 클로드가 정함</td><td style="padding:17px 24px">팀원끼리 직접 메시지 주고받음</td></tr>
      <tr><th style="padding:17px 24px">기억</th><td style="padding:17px 24px">각자 따로 쓰고 <b>결과 요약만</b> 메인에 전달</td><td style="padding:17px 24px">팀원마다 독립된 대화 + 공유 작업 목록</td></tr>
      <tr><th style="padding:17px 24px">사용량</th><td style="padding:17px 24px">팀보다 가볍지만, <b>혼자 할 때보다는 더 듦</b></td><td style="padding:17px 24px">팀원 수만큼 늘어나 <b>더 큼</b></td></tr>
      <tr><th style="padding:17px 24px">사용 상태</th><td class="pick" style="padding:17px 24px">기본 기능 — 설치 없이 바로</td><td style="padding:17px 24px">실험적 기능 — 설정으로 켜야 함</td></tr>
      <tr><th style="padding:17px 24px">언제?</th><td class="pick" style="padding:17px 24px">✅ 오늘 수업자료 제작</td><td style="padding:17px 24px">큰 프로젝트·심화 확장</td></tr>
    </tbody>
  </table>
  <div class="callout frag"><span class="ci">🙂</span><div>설정할 필요 없습니다. “<b>기획·디자인·개발 서브에이전트로 나눠 작업해</b>”라고 쓰면 클로드 코드가 알아서 나눠 맡깁니다.</div></div>`,
  notes:`클로드 코드에서 여러 AI가 함께 일하는 방식은 크게 두 가지입니다.<br>
  <b>서브에이전트</b>는 심부름을 보내고 보고서만 받는 방식입니다. 각자 자기 책상에서 일하고, 메인에게는 결과 요약만 돌려줍니다. 앞에서 본 '기억 방화벽'이 바로 이것이고, 클로드 코드에 <b>기본으로 들어 있는 기능</b>입니다. 서브에이전트는 동시에 일할 수도, 차례로 일할 수도 있는데 그건 클로드가 정합니다.<br>
  <b>에이전트 팀</b>은 팀원끼리 직접 메시지를 주고받으며 공유 작업 목록으로 함께 일합니다. 더 강력하지만 사용량이 더 들고, 아직 <b>실험적 기능</b>이라 설정으로 켜야 합니다.<br>
  (→) 오늘은 설정 없이 바로 쓰는 서브에이전트로 시작합니다. 프롬프트에 "서브에이전트로 나눠 작업해" 한마디면 됩니다. 다만 서브에이전트도 각자 자료를 읽기 때문에 <b>혼자 할 때보다는 사용량이 더 듭니다.</b> 아주 간단한 자료이거나 사용량 한도가 걱정되면 조립기의 '👤 혼자서'를 고르시면 됩니다.<br>
  [진행 팁] 표를 다 읽지 말고 '비유' 줄과 '언제?' 줄만 짚으세요. 에이전트 팀 질문이 나오면 "연수 뒤 심화 과제로 해 보시라"고 넘기면 됩니다.`,
  detail:`
  <h3>서브에이전트를 따로 설치해야 하나요?</h3>
  <p>아니요. 클로드 코드에 기본으로 들어 있습니다. 프롬프트에 “서브에이전트로 나눠 작업해”라고 쓰면 됩니다.</p>
  <h3>“서브에이전트로 해줘”라고 했는데 화면에 안 보여요.</h3>
  <p>정상일 수 있습니다. 클로드는 일이 간단하면 혼자 끝내기도 하고, 동시에 또는 차례로 맡기기도 합니다. <b>결과 파일(public/index.html)이 생기면 성공</b>입니다.</p>
  <h3>용어 풀이</h3>
  <ul><li><b>토큰 / 사용량</b>: AI가 읽고 쓰는 글자 양을 재는 단위. 많이 쓸수록 요금제의 <b>사용량 한도</b>에 빨리 닿습니다.</li>
  <li><b>실험적 기능</b>: 아직 시험 중이라 기본으로 꺼져 있고, 바뀌거나 불안정할 수 있는 기능</li>
  <li><b>병렬 / 순차</b>: 동시에 여러 일을 하는 것 / 하나씩 차례로 하는 것</li></ul>`
});

/* ================= 9. OX 확인 퀴즈 ================= */
const QZ = [
  {q:'클로드 코드는 내 폴더에 수업자료 파일을 <b>직접 만들고 고칠</b> 수 있다.', t:'ox', a:0,
   ok:'⭕ 맞습니다! 복사·붙여넣기 없이 폴더에 HTML 파일이 바로 생깁니다. (중요한 작업 전엔 허락을 묻습니다)',
   no:'아쉬워요. 그건 웹 챗봇 이야기! 클로드 코드는 폴더 속 파일을 직접 만들고 고칩니다.'},
  {q:'AI 한 명에게 <b>한 대화창</b>에서 모든 일을 오래 시킬수록 더 정확해진다.', t:'ox', a:1,
   ok:'❌가 정답! 기록이 쌓일수록 앞뒤 내용이 섞여 실수가 늘어납니다. 역할을 나누세요.',
   no:'아쉬워요. 책상에 메모가 쌓일수록 헷갈렸죠? 정답은 X입니다.'},
  {q:'서브에이전트가 일을 마치면 메인에게 <b>무엇을</b> 돌려줄까요?', t:'ch', o:['① 작업 중 기록 전부','② 결과 요약','③ 아무것도 안 줌'], a:1,
   ok:'⭕ 정답! 시행착오는 자기 책상에 두고 결과 요약만 보고합니다 — 기억 방화벽.',
   no:'아쉬워요. 메인에는 ② 결과 요약만 돌아옵니다. 그래서 메인 대화가 깨끗하죠.'}
];

DECK.add({
  id:'p1-quiz', part:1, minutes:2,
  kicker:'PART 01 · 확인 퀴즈', title:'OX 3문제로 <em>확인</em>해 볼까요?',
  subtitle:'다 같이 손으로 O·X를 만들어 주세요 — 그다음 칠판에서 눌러 봅니다',
  html:`
  <div class="p1-quiz" data-qz></div>
  <div class="row" style="align-items:center;gap:20px">
    <div class="big" data-score style="flex:1">맞힌 문제 <span class="c-blue">0</span> / 3</div>
    <button class="btn ghost sm" data-qreset>다시 풀기</button>
  </div>`,
  mount(el, api){
    const box=el.querySelector('[data-qz]');
    let score=0;
    function draw(){
      score=0; el.querySelector('[data-score]').innerHTML='맞힌 문제 <span class="c-blue">0</span> / 3';
      box.innerHTML=QZ.map((z,i)=>`<div class="p1-q" data-i="${i}">
        <div class="qn">Q${i+1} · ${z.t==='ox'?'O / X':'고르기'}</div>
        <div class="qq">${z.q}</div>
        ${z.t==='ox'?`<div class="ox"><button data-v="0" class="c-blue">O</button><button data-v="1" class="c-red">X</button></div>`
          :`<div class="ch">${z.o.map((o,k)=>`<button data-v="${k}">${o}</button>`).join('')}</div>`}
        <div class="ex">👆 눌러서 답해 보세요</div></div>`).join('');
      box.querySelectorAll('.p1-q').forEach(card=>{
        const z=QZ[+card.dataset.i];
        card.querySelectorAll('button').forEach(b=>b.onclick=()=>{
          if(card.dataset.done) return; card.dataset.done=1;
          const v=+b.dataset.v, right=v===z.a;
          b.classList.add(right?'ok':'no');
          if(!right) card.querySelector(`button[data-v="${z.a}"]`).classList.add('ok');
          card.classList.add(right?'ok':'no');
          const ex=card.querySelector('.ex'); ex.className='ex '+(right?'ok':'no'); ex.textContent=right?z.ok:z.no;
          if(right){ score++; api.beep&&api.beep(); }
          el.querySelector('[data-score]').innerHTML=`맞힌 문제 <span class="c-blue">${score}</span> / 3`+
            (box.querySelectorAll('.p1-q[data-done]').length===3?(score===3?' 🎉 완벽합니다! 이제 직접 만들어 볼 차례':' — 충분합니다! 실습하며 자연스럽게 익혀요'):'');
        });
      });
    }
    el.querySelector('[data-qreset]').onclick=draw;
    draw();
  },
  notes:`개념 정리는 네 줄이면 됩니다. <b>선생님은 대표, AI는 직원. 멀티 에이전트는 역할 분담. 서브에이전트는 기억 방화벽. 클로드 코드는 내 폴더에서 직접 파일을 만드는 AI.</b> 이제 세 문제로 확인하겠습니다. 다 같이 팔로 O나 X를 만들어 주세요.<br>
  Q1. 클로드 코드는 내 폴더에 파일을 직접 만들고 고칠 수 있다 — 정답 <b>O</b>. 웹 챗봇과 가장 큰 차이입니다.<br>
  Q2. 한 대화창에서 오래 시킬수록 정확해진다 — 정답 <b>X</b>. 책상에 메모가 쌓이면 헷갈렸죠.<br>
  Q3. 서브에이전트가 메인에게 돌려주는 것은 — 정답 <b>② 결과 요약</b>. 이게 기억 방화벽입니다.<br>
  [진행 팁] 문제마다 청중이 손으로 답한 뒤 칠판에서 눌러 피드백을 보여 주세요. 한 분을 불러 직접 누르게 해도 좋습니다(🎲 랜덤 뽑기 R). 끝나면 PART 02 코워크·웹 기초로 넘어갑니다.`
});
})();
