/* =========================================================
   연수 덱 엔진 — 슬라이드 등록·이동·발표 도구
   슬라이드 파일(slides/*.js)은 DECK.add({...}) 로 등록한다.
   ========================================================= */
(function(){
'use strict';

/* ---- 연수 기본 정보 (여기만 고치면 표지·하단 문구가 바뀜) ---- */
const CONFIG = {
  title: '에듀테크 기업이 되어 나만의 수업자료 만들기',
  school: '사직중학교',
  date: '11/30(월) 오후',
  room: '교원 연수',
  instructor: '임병율',
  totalMinutes: 180
};

/* ---- 3시간 진행 구간 (분 단위). 휴식은 break:true ---- */
const PARTS = [
  {id:0, name:'오프닝',               min:10},
  {id:1, name:'AI 코딩·멀티 에이전트', min:15},
  {id:2, name:'코워크·웹 기초',        min:6},
  {id:3, name:'준비·설치 점검·프롬프트', min:14},
  {id:4, name:'함께 따라하기',          min:25},
  {id:'b', name:'휴식',                min:10, brk:true},
  {id:5, name:'★ 내 교과 단원 만들기',  min:50},
  {id:'b2', name:'쉬는 시간',           min:5, brk:true},
  {id:6, name:'파이어베이스 업로드',     min:30},
  {id:7, name:'공유·추가과제·마무리',    min:15}
];

const slides = [];
const DECK = window.DECK = {
  CONFIG, PARTS, slides,
  add(s){ slides.push(s); },
  /* 슬라이드 mount()에서 쓰는 도우미 */
  api: null
};

let cur = 0, fragIdx = 0, cleanup = null;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const LS = {
  get(k,d){ try{ const v=localStorage.getItem('deck.'+k); return v==null?d:JSON.parse(v);}catch(e){return d;} },
  set(k,v){ try{ localStorage.setItem('deck.'+k, JSON.stringify(v)); }catch(e){} }
};

function toast(msg){
  const t=$('#toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(toast._h); toast._h=setTimeout(()=>t.classList.remove('show'),1600);
}

async function copyText(text, btn){
  try{ await navigator.clipboard.writeText(text); }
  catch(e){ const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(_){} ta.remove(); }
  if(btn){ const o=btn.textContent; btn.textContent='복사됨 ✓'; btn.classList.add('done'); setTimeout(()=>{btn.textContent=o;btn.classList.remove('done');},1400); }
  toast('클립보드에 복사했습니다');
}

/* ---------- 렌더링 ---------- */
function partOf(s){ return PARTS.find(p=>p.id===s.part) || PARTS[0]; }

function build(){
  const stage=$('#stage');
  slides.forEach((s,i)=>{
    const el=document.createElement('section');
    el.className='slide '+(s.layout||'')+(s.dark?' dark':'');
    el.dataset.idx=i;
    const footer = /\bcover\b/.test(s.layout||'') ? '' :
      `<div class="footer"><span>${CONFIG.title} · ${CONFIG.school} ${CONFIG.date}</span><span>${i+1} / ${slides.length}</span></div>`;
    if(s.raw){                       // 레이아웃 전부를 직접 쓰는 슬라이드
      el.innerHTML = s.html + footer;
    }else{
      el.innerHTML =
        `<div class="slide-inner">
          ${(s.kicker||s.title)?`<div class="slide-head">
            ${s.kicker?`<div class="kicker">${s.kicker}</div>`:''}
            ${s.title?`<h1>${s.title}</h1>`:''}
            ${s.subtitle?`<div class="subtitle">${s.subtitle}</div>`:''}
          </div>`:''}
          <div class="slide-body">${s.html||''}</div>
        </div>${footer}`;
    }
    // '자세히 보기' 버튼 (초보 선생님용 상세 설명)
    if(s.detail){
      const db=document.createElement('button'); db.className='detail-btn'; db.innerHTML='📖 자세히 보기';
      db.onclick=(e)=>{ e.stopPropagation(); openDetail(i); };
      el.appendChild(db);
    }
    // 프롬프트 박스에 복사 버튼 자동 부착
    $$('.prompt',el).forEach(p=>{
      if(p.querySelector('.copy-btn')) return;
      if(!p.hasAttribute('data-label')) p.setAttribute('data-label','');
      const b=document.createElement('button'); b.className='copy-btn'; b.textContent='복사';
      b.onclick=(e)=>{ e.stopPropagation(); copyText((p.dataset.copy||p.innerText.replace(/복사(됨 ✓)?$/,'')).trim(), b); };
      p.appendChild(b);
    });
    stage.appendChild(el);
  });
  // 진행바
  const pg=$('#progress');
  PARTS.forEach(p=>{
    const d=document.createElement('div'); d.className='seg'+(p.brk?' break':''); d.style.flex=p.min;
    d.dataset.part=p.id; d.innerHTML=`<div class="fillbar"></div><span>${p.name} ${p.min}′</span>`;
    d.onclick=()=>{ const i=slides.findIndex(s=>s.part===p.id); if(i>=0) go(i); };
    pg.appendChild(d);
  });
}

function frags(){ return $$('.slide.active .frag'); }

function go(i, fromEnd){
  i=Math.max(0,Math.min(slides.length-1,i));
  if(cleanup){ try{cleanup();}catch(e){} cleanup=null; }
  saveInk();
  $$('.slide.active').forEach(e=>e.classList.remove('active'));
  cur=i;
  const el=$(`.slide[data-idx="${i}"]`); el.classList.add('active');
  const fs=frags();
  fragIdx = fromEnd ? fs.length : 0;
  fs.forEach((f,k)=>f.classList.toggle('on', k<fragIdx));
  const s=slides[i];
  if(typeof s.mount==='function'){ try{ cleanup=s.mount(el, DECK.api)||null; }catch(e){ console.error('mount 오류', s.id, e); } }
  history.replaceState(null,'','#'+(i+1));
  LS.set('cur',i);
  loadInk();
  updateUI();
}
function next(){ const fs=frags(); if(fragIdx<fs.length){ fs[fragIdx++].classList.add('on'); syncPresenter(); return; } if(cur<slides.length-1) go(cur+1); }
function prev(){ const fs=frags(); if(fragIdx>0){ fs[--fragIdx].classList.remove('on'); syncPresenter(); return; } if(cur>0) go(cur-1,true); }

/* ---------- 시간 관리 ---------- */
let startTs = LS.get('startTs', null);
function plannedStartOfPart(pid){ let m=0; for(const p of PARTS){ if(p.id===pid) return m; m+=p.min; } return m; }
function fmt(ms){ const s=Math.max(0,Math.floor(ms/1000)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), ss=s%60; return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(ss).padStart(2,'0'); }
function updateUI(){
  const s=slides[cur]; if(!s) return;
  $('#pgNum').textContent=`${cur+1} / ${slides.length}`;
  // 진행바: 현재 파트까지 채움
  const pIdx=PARTS.findIndex(p=>p.id===s.part);
  $$('#progress .seg').forEach((seg,k)=>{
    seg.classList.toggle('cur',k===pIdx);
    const inPart=slides.map((x,j)=>[x,j]).filter(([x])=>x.part===PARTS[k].id);
    let w=0;
    if(k<pIdx) w=100;
    else if(k===pIdx && inPart.length){ const pos=inPart.findIndex(([,j])=>j===cur); w=Math.round((pos+1)/inPart.length*100); }
    seg.querySelector('.fillbar').style.width=w+'%';
  });
  tickClock();
  renderNotes();
  syncPresenter();
}
function tickClock(){
  const c=$('#clock'); if(!c) return;
  if(!startTs){ c.innerHTML='▶ 연수 시작<b>클릭하면 경과 시간 측정</b>'; c.className='clock'; return; }
  const el=Date.now()-startTs; const s=slides[cur];
  const planned=plannedStartOfPart(s.part)*60000;
  const diff=Math.round((el-planned)/60000);
  const part=partOf(s);
  let tag='계획대로', cls='';
  if(diff>part.min){ tag=`${diff-part.min}분 늦음`; cls='behind'; }
  else if(diff< -3){ tag=`${-diff}분 여유`; cls='ahead'; }
  c.innerHTML=`${fmt(el)}<b>${tag}</b>`; c.className='clock '+cls;
}
setInterval(tickClock,1000);

/* ---------- 발표자 노트 ---------- */
function renderNotes(){
  const n=$('#notes'); const s=slides[cur]; const nx=slides[cur+1];
  const p=partOf(s);
  n.innerHTML=`<h4>발표자 노트 · ${p.name} (계획 ${p.min}분)${s.minutes?` · 이 장 약 ${s.minutes}분`:''}</h4>
    <div>${s.notes||'<span class="muted">(노트 없음)</span>'}</div>
    ${nx?`<div class="nx">다음 ▶ ${stripTags(nx.title||nx.kicker||'')}</div>`:''}`;
}
function stripTags(h){ const d=document.createElement('div'); d.innerHTML=h; return d.textContent; }

/* 별도 발표자 창 (확장 모니터용) */
let pres=null;
function openPresenter(){
  pres=window.open('','deck-presenter','width=1100,height=760');
  if(!pres){ toast('팝업이 차단되었습니다'); return; }
  pres.document.open();
  pres.document.write(`<!doctype html><meta charset="utf-8"><title>발표자 화면</title>
  <style>body{font-family:"Pretendard Variable","Malgun Gothic",sans-serif;margin:0;background:#0b1633;color:#fff;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr;height:100vh}
  header{grid-column:1/3;display:flex;justify-content:space-between;align-items:center;padding:14px 22px;background:#132452;font-size:20px}
  header b{font-size:40px;font-variant-numeric:tabular-nums}
  .pane{padding:20px 24px;overflow:auto}.lbl{color:#8fa3e0;font-size:14px;font-weight:700;margin-bottom:6px}
  .t{font-size:26px;font-weight:800;margin-bottom:12px}.n{font-size:21px;line-height:1.7;color:#f3f5ff}
  .nx{background:#132452;border-radius:12px;padding:14px;margin-top:16px;font-size:18px;color:#c7d2f5}
  button{font:inherit;font-size:22px;padding:12px 26px;border-radius:12px;border:0;margin-right:8px;cursor:pointer}</style>
  <header><span id="pp"></span><span><button id="pv">◀ 이전</button><button id="nv">다음 ▶</button></span><b id="pc"></b></header>
  <div class="pane"><div class="lbl">현재 슬라이드</div><div class="t" id="pt"></div><div class="n" id="pn"></div></div>
  <div class="pane" style="border-left:1px solid #24345f"><div class="lbl">다음 슬라이드</div><div class="t" id="px"></div><div class="nx" id="pf"></div></div>`);
  pres.document.close();
  pres.document.getElementById('pv').onclick=()=>prev();
  pres.document.getElementById('nv').onclick=()=>next();
  pres.addEventListener('keydown',onKey);
  syncPresenter();
}
function syncPresenter(){
  if(!pres||pres.closed) return;
  const d=pres.document, s=slides[cur], nx=slides[cur+1], fs=frags();
  const g=id=>d.getElementById(id); if(!g('pt')) return;
  g('pp').textContent=`${cur+1} / ${slides.length} · ${partOf(s).name}`+(fs.length?` · 단계 ${fragIdx}/${fs.length}`:'');
  g('pt').textContent=stripTags(s.title||s.kicker||'');
  g('pn').innerHTML=s.notes||'';
  g('px').textContent=nx?stripTags(nx.title||nx.kicker||''):'(마지막)';
  g('pf').innerHTML=nx&&nx.notes?nx.notes.slice(0,220)+'…':'';
  g('pc').textContent=startTs?fmt(Date.now()-startTs):'--:--';
}
setInterval(syncPresenter,1000);

/* ---------- 판서 ---------- */
const inkStore={}; let ctx, drawing=false, pen={color:'#e0384a',w:6,mode:'pen'};
function initInk(){
  const c=$('#ink'); c.width=1920; c.height=1080; ctx=c.getContext('2d');
  let last=null;
  const pt=e=>{ const r=c.getBoundingClientRect(); const t=e.touches?e.touches[0]:e; return {x:(t.clientX-r.left)*1920/r.width, y:(t.clientY-r.top)*1080/r.height}; };
  const down=e=>{ if(!document.body.classList.contains('drawing')) return; drawing=true; last=pt(e); e.preventDefault(); };
  const move=e=>{ if(!drawing) return; const p=pt(e);
    ctx.globalCompositeOperation = pen.mode==='erase'?'destination-out':'source-over';
    ctx.globalAlpha = pen.mode==='hl'?0.35:1;
    ctx.strokeStyle=pen.color; ctx.lineWidth= pen.mode==='erase'?60 : pen.mode==='hl'?34 : pen.w; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke(); last=p; e.preventDefault(); };
  const up=()=>{ drawing=false; };
  c.addEventListener('mousedown',down); c.addEventListener('mousemove',move); window.addEventListener('mouseup',up);
  c.addEventListener('touchstart',down,{passive:false}); c.addEventListener('touchmove',move,{passive:false}); c.addEventListener('touchend',up);
  const colors=[['#e0384a','빨강'],['#2547d0','파랑'],['#13a26b','초록'],['#111a33','검정'],['#ffc53d','형광','hl']];
  const bar=$('#penbar');
  colors.forEach(([col,name,mode])=>{ const b=document.createElement('button'); b.title=name; b.style.background=col; b.onclick=()=>{pen.color=col;pen.mode=mode||'pen';markPen(b);}; bar.appendChild(b); });
  const er=document.createElement('button'); er.textContent='⌫'; er.title='지우개'; er.onclick=()=>{pen.mode='erase';markPen(er);}; bar.appendChild(er);
  const cl=document.createElement('button'); cl.textContent='🗑'; cl.title='모두 지우기'; cl.onclick=()=>{ctx.clearRect(0,0,1920,1080);}; bar.appendChild(cl);
  markPen(bar.firstChild);
  function markPen(b){ $$('#penbar button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); }
}
function saveInk(){ if(!ctx) return; const c=$('#ink'); inkStore[cur]=ctx.getImageData(0,0,1920,1080); }
function loadInk(){ if(!ctx) return; ctx.clearRect(0,0,1920,1080); if(inkStore[cur]) ctx.putImageData(inkStore[cur],0,0); }
function toggleDraw(){ document.body.classList.toggle('drawing'); $('#bDraw').classList.toggle('on',document.body.classList.contains('drawing')); }

/* ---------- 타이머 ---------- */
let tEnd=null, tLeft=0, tRun=false;
function timerShow(on){ $('#timerW').classList.toggle('show',on!==undefined?on:!$('#timerW').classList.contains('show')); }
function timerSet(min){ tLeft=min*60000; tEnd=Date.now()+tLeft; tRun=true; timerShow(true); timerTick(); }
function timerTick(){
  const w=$('#timerW'); if(!w.classList.contains('show')) return;
  if(tRun) tLeft=tEnd-Date.now();
  const s=Math.ceil(tLeft/1000);
  w.querySelector('.t').textContent=(s<0?'-':'')+fmt(Math.abs(s)*1000);
  w.classList.toggle('warn',s<=60&&s>0); w.classList.toggle('over',s<=0);
  if(s===0 && tRun && !timerTick._beeped){ beep(); timerTick._beeped=true; }
  if(s>0) timerTick._beeped=false;
}
setInterval(timerTick,250);
function beep(){ try{ const a=new (window.AudioContext||window.webkitAudioContext)(); [0,.35,.7].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.25,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.3);o.start(a.currentTime+t);o.stop(a.currentTime+t+.3);}); }catch(e){} }
function initTimer(){
  const w=$('#timerW');
  w.innerHTML=`<div class="t">0:00</div><div class="presets"><div>${[1,3,5].map(m=>`<button data-m="${m}">${m}분</button>`).join('')}</div><div>${[10,15,20].map(m=>`<button data-m="${m}">${m}분</button>`).join('')}</div></div>
   <div class="presets"><button id="tPause">⏯</button><button id="tPlus">+1</button><button id="tClose">✕</button></div>`;
  $$('button[data-m]',w).forEach(b=>b.onclick=()=>timerSet(+b.dataset.m));
  $('#tPause').onclick=()=>{ if(tRun){tRun=false;}else{tEnd=Date.now()+tLeft;tRun=true;} };
  $('#tPlus').onclick=()=>{ tLeft+=60000; tEnd+=60000; };
  $('#tClose').onclick=()=>timerShow(false);
  // 드래그 이동
  let d=null; w.addEventListener('mousedown',e=>{ if(e.target.tagName==='BUTTON')return; d={x:e.clientX-w.offsetLeft,y:e.clientY-w.offsetTop}; });
  window.addEventListener('mousemove',e=>{ if(!d)return; w.style.left=(e.clientX-d.x)+'px'; w.style.top=(e.clientY-d.y)+'px'; w.style.right='auto'; });
  window.addEventListener('mouseup',()=>d=null);
}

/* ---------- 랜덤 뽑기 ---------- */
function openPicker(){
  const o=$('#picker'); o.classList.add('open');
  const max=$('#pickMax'); max.value=LS.get('pickMax',24);
}
function pick(){
  const max=Math.max(1,parseInt($('#pickMax').value)||24); LS.set('pickMax',max);
  const used=new Set(LS.get('picked',[])); if(used.size>=max) used.clear();
  let n; do{ n=1+Math.floor(Math.random()*max); }while(used.has(n));
  used.add(n); LS.set('picked',[...used]);
  const el=$('#pickNum'); let k=0;
  const spin=setInterval(()=>{ el.textContent=1+Math.floor(Math.random()*max); if(++k>18){ clearInterval(spin); el.textContent=n; beep(); } },60);
  $('#pickInfo').textContent=`이미 뽑힌 번호: ${[...used].sort((a,b)=>a-b).join(', ')}`;
}

/* ---------- QR ---------- */
function openQR(url){
  const o=$('#qr'); o.classList.add('open');
  const inp=$('#qrUrl'); inp.value = url || LS.get('qrUrl', location.protocol.startsWith('http')?location.href.split('#')[0]:'https://');
  drawQR();
}
function drawQR(){
  const v=$('#qrUrl').value.trim(); LS.set('qrUrl',v);
  if(typeof qrcode!=='function'){ $('#qrBox').textContent='QR 라이브러리를 불러오지 못했습니다'; return; }
  const q=qrcode(0,'M'); q.addData(v); q.make();
  $('#qrBox').innerHTML=q.createSvgTag({cellSize:8,margin:2,scalable:true});
}

/* ---------- 자세히 보기 ---------- */
function openDetail(i){
  const s=slides[i==null?cur:i]; if(!s||!s.detail) { toast('이 장에는 자세한 설명이 없습니다'); return; }
  const o=$('#detail');
  $('#detailTitle').textContent='📖 '+stripTags(s.title||s.kicker||'자세히 보기');
  const body=$('#detailBody'); body.innerHTML=s.detail;
  $$('.prompt',body).forEach(p=>{ if(p.querySelector('.copy-btn')) return;
    const b=document.createElement('button'); b.className='copy-btn'; b.textContent='복사';
    b.onclick=(e)=>{ e.stopPropagation(); copyText((p.dataset.copy||p.innerText.replace(/복사(됨 ✓)?$/,'')).trim(), b); }; p.appendChild(b); });
  body.style.setProperty('--dfs', LS.get('dfs',22)+'px');
  o.classList.add('open'); body.scrollTop=0;
}
function detailFont(d){ const v=Math.max(18,Math.min(36,LS.get('dfs',22)+d)); LS.set('dfs',v); $('#detailBody').style.setProperty('--dfs',v+'px'); }

/* ---------- 개요 ---------- */
function openOverview(){
  const o=$('#overview'); const box=$('#ovList'); box.innerHTML='';
  PARTS.forEach(p=>{
    const list=slides.map((s,i)=>[s,i]).filter(([s])=>s.part===p.id); if(!list.length) return;
    const h=document.createElement('div'); h.className='ov-part'; h.textContent=`${p.name} · ${p.min}분`; box.appendChild(h);
    const g=document.createElement('div'); g.className='ov-grid';
    list.forEach(([s,i])=>{ const it=document.createElement('div'); it.className='ov-item'+(i===cur?' cur':''); it.innerHTML=`<b>${i+1}</b>${stripTags(s.title||s.kicker||'')}`; it.onclick=()=>{o.classList.remove('open');go(i);}; g.appendChild(it); });
    box.appendChild(g);
  });
  o.classList.add('open');
}

/* ---------- 크기 맞춤 ---------- */
function fit(){ const s=Math.min(innerWidth/1920, innerHeight/1080); $('#stage').style.transform=`scale(${s})`; }

/* ---------- 키보드·터치 ---------- */
function onKey(e){
  if(['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName) || e.target.isContentEditable) return;
  const k=e.key;
  if(k==='Escape'){ $$('.overlay.open').forEach(o=>o.classList.remove('open')); document.body.classList.remove('drawing'); $('#bDraw').classList.remove('on'); return; }
  if($('.overlay.open')) return;
  if(['ArrowRight','PageDown',' ','Enter'].includes(k)){ e.preventDefault(); next(); }
  else if(['ArrowLeft','PageUp','Backspace'].includes(k)){ e.preventDefault(); prev(); }
  else if(k==='Home') go(0); else if(k==='End') go(slides.length-1);
  else if(k==='f'||k==='F') toggleFS();
  else if(k==='n'||k==='N') $('#notes').classList.toggle('open');
  else if(k==='o'||k==='O'||k==='g'||k==='G') openOverview();
  else if(k==='d'||k==='D') toggleDraw();
  else if(k==='t'||k==='T') timerShow();
  else if(k==='r'||k==='R') { openPicker(); }
  else if(k==='q'||k==='Q') openQR();
  else if(k==='i'||k==='I') openDetail();
  else if(k==='p'||k==='P') openPresenter();
  else if(k==='b'||k==='B'){ const s=$('#blackout'); s.classList.toggle('open'); }
  else if(k==='?'||k==='h'||k==='H') $('#help').classList.add('open');
}
function toggleFS(){ if(!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
let tx=null;
function initTouch(){
  const v=$('#viewport');
  v.addEventListener('touchstart',e=>{ if(document.body.classList.contains('drawing'))return;
    if(e.target.closest('input,canvas,textarea,select,[data-noswipe]')){ tx=null; return; } tx={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}; },{passive:true});
  v.addEventListener('touchend',e=>{ if(!tx)return; const dx=e.changedTouches[0].clientX-tx.x, dy=e.changedTouches[0].clientY-tx.y;
    if(Math.abs(dx)>80 && Math.abs(dx)>Math.abs(dy)*1.5 && Date.now()-tx.t<600){ dx<0?next():prev(); } tx=null; });
}
let idleH;
function poke(){ $('#toolbar').classList.remove('idle'); clearTimeout(idleH); idleH=setTimeout(()=>$('#toolbar').classList.add('idle'),3500); }

/* ---------- 슬라이드에서 쓰는 API ---------- */
DECK.api = { toast, copyText, detail:openDetail, timer:timerSet, pick:openPicker, qr:openQR, next, prev, go, beep, store:LS, config:CONFIG };

/* ---------- 시작 ---------- */
window.addEventListener('DOMContentLoaded',()=>{
  document.title = CONFIG.title;
  build(); initInk(); initTimer(); initTouch(); fit();
  window.addEventListener('resize',fit);
  document.addEventListener('keydown',onKey);
  document.addEventListener('mousemove',poke); poke();
  // 버튼을 누른 뒤 Space/Enter가 그 버튼을 다시 누르지 않도록 포커스 해제
  document.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b && !b.closest('.overlay')) setTimeout(()=>b.blur(),0); });
  // 툴바
  $('#bPrev').onclick=prev; $('#bNext').onclick=next;
  $('#bOv').onclick=openOverview; $('#bDraw').onclick=toggleDraw;
  $('#bTimer').onclick=()=>timerShow(); $('#bPick').onclick=openPicker; $('#bQR').onclick=()=>openQR();
  $('#bNotes').onclick=()=>$('#notes').classList.toggle('open');
  $('#bFS').onclick=toggleFS; $('#bHelp').onclick=()=>$('#help').classList.add('open');
  $('#clock').onclick=()=>{
    if(startTs && !confirm('연수 경과 시간을 지금부터 다시 잴까요?')) return;
    startTs=Date.now(); LS.set('startTs',startTs); tickClock(); toast('연수 시간 측정을 시작했습니다');
  };
  $('#pickGo').onclick=pick; $('#pickReset').onclick=()=>{ LS.set('picked',[]); $('#pickInfo').textContent='초기화했습니다'; };
  $('#qrUrl').addEventListener('input',drawQR);
  $('#fsUp').onclick=()=>detailFont(2); $('#fsDown').onclick=()=>detailFont(-2);
  $$('.overlay').forEach(o=>o.addEventListener('click',e=>{ if(e.target===o||e.target.classList.contains('x')) o.classList.remove('open'); }));
  window.addEventListener('hashchange',()=>{ const n=parseInt(location.hash.slice(1)); if(n>0 && n-1!==cur) go(n-1); });
  const h=parseInt(location.hash.slice(1)); go(h>0?h-1:LS.get('cur',0));
});
})();
