/* PART 0 · 오프닝 (10분) — 팀원 참고용 기준 예시 */
(function(){
const C = DECK.CONFIG;

DECK.add({
  id:'cover', part:0, layout:'cover dark', raw:true, minutes:2,
  title:'에듀테크 기업이 되어 나만의 수업자료 만들기',
  html:`
  <div class="slide-inner" style="justify-content:center;max-width:1050px">
    <div class="kicker">${C.school} 교원 실습 연수 · 마중물 3시간 과정</div>
    <div style="font-size:92px;font-weight:900;line-height:1.15;margin:26px 0 0;letter-spacing:-.02em">에듀테크 기업이 되어<br><span style="color:var(--yellow)">나만의 수업자료</span> 만들기</div>
    <div class="subtitle" style="font-size:34px;margin-top:30px;line-height:1.5">AI 코딩의 이해부터 <b style="color:#fff">내 교과 단원 하나</b>를 전자칠판 자료로 만들고,<br>파이어베이스에 올려 링크로 나누기까지 함께 따라합니다</div>
    <div style="display:flex;gap:14px;margin-top:46px;flex-wrap:wrap">
      <span class="badge dark" style="font-size:26px;padding:10px 24px;background:rgba(255,255,255,.12)">📅 ${C.date}</span>
      <span class="badge dark" style="font-size:26px;padding:10px 24px;background:rgba(255,255,255,.12)">🏫 ${C.school}</span>
      <span class="badge dark" style="font-size:26px;padding:10px 24px;background:rgba(255,255,255,.12)">🎤 강사 ${C.instructor}</span>
    </div>
  </div>`,
  notes:`안녕하세요, 반갑습니다. 오늘 3시간은 선생님들이 <b>각자 가르치시는 교과의 단원 하나</b>를 직접 전자칠판 수업자료로 만들어 보는 '마중물' 연수입니다.<br>
  사전에 선생님들 의견을 여쭤보니 <b>교과에 바로 도움이 되는 것</b>을 가장 원하셔서, 이론은 짧게 하고 실습 시간을 크게 늘렸습니다.<br>
  ▶ 시작 전에 오른쪽 아래 시계를 눌러 연수 시간 측정을 시작하세요.`
});

DECK.add({
  id:'today', part:0, minutes:3,
  kicker:'오늘의 3시간', title:'이론은 짧게, <em>내 교과 실습</em>은 길게',
  subtitle:'선생님들 의견을 반영해 “교과에 도움이 되는 것”을 가장 앞에 두었습니다',
  html:`
  <div class="row fill" style="gap:36px">
    <div class="col" style="flex:1.25" id="tt"></div>
    <div class="col" style="flex:1">
      <div class="card navy" style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <div style="font-size:26px;color:#9fb2ff;font-weight:800">오늘 나가실 때 손에 쥐는 것</div>
        <ul class="list check" style="margin-top:22px">
          <li style="color:#fff">내 교과 <b style="color:var(--yellow)">단원 1개</b>의 전자칠판 수업 웹</li>
          <li style="color:#fff">교실·스마트폰에서 열리는 <b style="color:var(--yellow)">나만의 웹 주소</b></li>
          <li style="color:#fff">다음 단원에도 그대로 쓰는 <b style="color:var(--yellow)">짧은 프롬프트 4종</b></li>
        </ul>
      </div>
      <div class="callout blue"><span class="ci">⏱️</span><div>전체 180분 중 <b>약 105분이 직접 만드는 시간</b>입니다</div></div>
      <div class="callout"><span class="ci">🧰</span><div>설치를 못 하고 오셨어도 괜찮습니다 — <b>PART 03에서 함께 점검</b>합니다</div></div>
    </div>
  </div>`,
  mount(el){
    const box=el.querySelector('#tt'); if(box.dataset.done) return; box.dataset.done=1;
    box.style.gap='10px';   // 구간이 10개라 간격을 좁혀 본문 높이 안에 맞춤
    let m=0;
    DECK.PARTS.forEach(p=>{
      const s=m; m+=p.min;
      const hands = [4,5,6].includes(p.id);
      const d=document.createElement('div');
      d.style.cssText=`display:flex;align-items:center;gap:18px;padding:8px 22px;border-radius:14px;font-size:27px;line-height:1.4;background:${p.brk?'var(--green-soft)':hands?'var(--orange-soft)':'#fff'};border:1px solid var(--line)`;
      d.innerHTML=`<b style="width:150px;color:var(--muted);font-size:22px">${s}′ – ${m}′</b><span style="flex:1;font-weight:${hands?800:600}">${p.name}</span>${hands?'<span class="badge orange">실습</span>':''}<span style="color:var(--muted);font-size:22px;width:70px;text-align:right">${p.min}분</span>`;
      box.appendChild(d);
    });
  },
  notes:`오늘 흐름입니다. 앞의 45분은 개념과 준비(설치 점검 포함), 그 뒤로 강사와 함께 한 단원을 따라 만들고, 휴식 후 <b>50분 동안 선생님 교과의 단원</b>을 직접 만듭니다. 짧게 5분 쉬고, 30분 동안 파이어베이스로 올려 서로의 작품을 QR로 구경합니다.<br>
  사전 안내문대로 설치를 못 하신 분도 걱정 마세요. PART 03에서 설치 상태를 함께 점검하고, 못 하신 분은 짝·조교와 해결합니다. 결제를 못 하셨거나 개인 Gmail이 없는 분도 짝 화면과 강사 시연 결과물로 함께 참여하고, 집에서 이어 하실 수 있습니다(PART 03에서 안내).<br>
  [진행 팁] 동기 부여가 필요하면 O 키(전체 목록)로 PART 04의 '결과 미리보기' 장을 10초만 보여 주고 돌아오세요. "오늘 이런 화면을 직접 만듭니다"가 가장 강력한 예고입니다.<br>
  위쪽 진행 막대에 마우스를 올리면 파트가 보이고, 클릭하면 그 파트로 이동합니다.`
});

DECK.add({
  id:'mazung', part:0, layout:'dark', raw:true, minutes:2,
  title:'오늘 연수는 마중물입니다',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="quote-mark">“</div>
    <div class="quote-text">처음 한 번 누군가 이끌어주면,<br>그다음부터는 <span style="color:var(--yellow)">선생님 스스로</span> 다 잘하실 수 있습니다.</div>
    <div class="subtitle" style="margin-top:40px;font-size:34px">코딩을 외우는 시간이 아니라, <b style="color:#fff">내 교과의 첫 수업자료</b>를 직접 띄워보는 시간</div>
  </div>`,
  notes:`펌프에 처음 한 바가지 마중물을 부으면 그다음엔 물이 콸콸 쏟아지죠. 오늘 딱 하나만 끝까지 만들어 올려보시면, 다음 단원부터는 선생님 혼자 하실 수 있습니다.`
});

DECK.add({
  id:'poll', part:0, minutes:3,
  kicker:'워밍업 · 손 들어 주세요', title:'지금 선생님의 출발점은 어디인가요?',
  subtitle:'어디서 출발하셔도 괜찮습니다 — 오늘은 모두 같은 곳에 도착합니다',
  html:`
  <div class="grid-4 fill" id="pollBox"></div>
  <div class="callout"><span class="ci">🙋</span><div>칸을 누르면 손 든 인원을 셀 수 있습니다. <b>AI로 무언가 만들어 본 적 없는 분</b>이 많을수록 오늘 효과가 큽니다.</div></div>`,
  mount(el, api){
    const box=el.querySelector('#pollBox');
    const items=[['🙂','AI 챗봇을<br>써 본 적 있다'],['🧩','AI로 수업자료를<br>만들어 본 적 있다'],['💻','사전 안내대로<br>Claude 앱을 설치해 왔다'],['🌐','내가 만든 웹을<br>올려 본 적 있다']];
    const counts=api.store.get('poll',[0,0,0,0]);
    box.innerHTML=items.map(([ic,t],i)=>`<button class="card" data-i="${i}" style="cursor:pointer;text-align:center;font:inherit;font-size:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
      <div style="font-size:80px">${ic}</div><div style="font-weight:700;line-height:1.35">${t}</div>
      <div class="huge c-blue" data-c>${counts[i]}</div><div class="muted" style="font-size:20px">누르면 +1 · 길게 누르면 0</div></button>`).join('');
    box.querySelectorAll('button').forEach(b=>{
      let h; const i=+b.dataset.i;
      const set=v=>{ counts[i]=v; b.querySelector('[data-c]').textContent=v; api.store.set('poll',counts); };
      b.addEventListener('pointerdown',()=>{ h=setTimeout(()=>{ set(0); h=null; },700); });
      b.addEventListener('pointerup',()=>{ if(h){ clearTimeout(h); set(counts[i]+1); } });
    });
  },
  notes:`가볍게 손을 들어 보겠습니다. 칸을 한 번 누를 때마다 1씩 올라가고, 길게 누르면 0이 됩니다. 사전 안내문대로 Claude 데스크톱 앱을 아직 설치하지 못하신 분은 PART 03 '설치 점검'에서 함께 해결합니다.<br>
  [진행 팁] 세 번째 칸(설치해 왔다) 숫자를 기억해 두세요. 전체 인원의 절반이 안 되면 PART 03 설치 장에서 시간을 조금 더 쓰고, 조교·먼저 끝난 분을 도우미로 지정합니다.`
});
})();
