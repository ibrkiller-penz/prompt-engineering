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
.p4-lside{flex:1;display:flex;flex-direction:column;gap:10px;min-width:0;min-height:0;overflow:hidden}
.p4-state{font-size:46px;font-weight:900;line-height:1.1}
.p4-temp{font-size:28px;font-weight:800;color:var(--ink-2)}
.p4-desc{font-size:20px;line-height:1.45;color:var(--ink-2);background:#fff;border-radius:12px;padding:12px 16px;border:1px solid var(--line)}
.p4-range{width:100%;height:44px;accent-color:var(--orange);cursor:pointer}
.p4-hb{display:flex;gap:10px}
.p4-hb button{flex:1;font-size:24px;font-weight:800;padding:14px 0;border-radius:14px;border:0;cursor:pointer;color:#fff;background:var(--blue)}
.p4-hb button.h{background:var(--orange)}
.p4-trans{font-size:23px;font-weight:900;color:var(--orange);min-height:32px}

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

/* ---------- '📖 자세히 보기' 공용 조각 (결정 A·B·D) ---------- */
const WAIT_TXT = '보통 3~10분(내용·사용자 수에 따라 다름)';
const D_FOLDER = `
<h3>Code 탭이 어디 있어요?</h3>
<ol>
  <li>Claude 데스크톱 앱을 켭니다 (시작 메뉴에서 <b>Claude</b> 검색).</li>
  <li>창 위쪽(또는 왼쪽)에 <b>Chat · Cowork · Code</b> 같은 탭이 있습니다. <b>Code</b>를 누르세요.</li>
</ol>
<div class="tip">앱이 업데이트되면 버튼 위치·이름이 조금 바뀔 수 있어요. ‘Code’, ‘클로드 코드’와 <b>비슷한 이름</b>을 찾으면 됩니다.</div>
<h3>my-class-app 폴더는 어떻게 골라요?</h3>
<ol>
  <li>입력창 근처의 <b>폴더 고르기 버튼</b>(📁 모양, ‘Select folder’ · ‘Choose folder’ · ‘Open folder’ 비슷한 이름)을 누릅니다.</li>
  <li>어디서 실행할지 물으면 <b>Local (내 컴퓨터)</b>를 고릅니다.</li>
  <li>폴더 창이 뜨면 <b>바탕 화면 → my-class-app</b>을 한 번 클릭하고 <b>폴더 선택</b>을 누릅니다. (안으로 들어가지 말고 폴더를 ‘선택’만)</li>
  <li>입력창 근처에 <code>my-class-app</code> 글자가 보이면 성공입니다.</li>
</ol>
<h3>“이 폴더를 믿나요?”라고 물어요</h3>
<p>터미널에서 쓸 때나 버전에 따라 <code>Do you trust the files in this folder?</code> 비슷한 질문이 나올 수 있어요. 뜻: “이 폴더의 파일을 믿고 작업해도 될까요?” → 내가 만든 연수 폴더이니 <b>Yes / Trust(신뢰)</b>. <b>안 나와도 정상</b>입니다.</p>
<h3>폴더를 제대로 열었는지 확인하는 한 줄</h3>
<div class="prompt">지금 작업 폴더가 어디야? 안에 어떤 파일이 있는지 보여줘.</div>
<p>답에 <code>textbook</code> 폴더가 보이면 OK. 안 보이면 위 2번부터 다시 폴더를 고르세요.</p>
<h3>터미널이 익숙한 분 (대안)</h3>
<p>파일 탐색기에서 my-class-app 폴더 열기 → 위쪽 주소창 클릭 → <code>cmd</code> 입력 후 Enter → 검은 창에 <code>claude</code> 입력 후 Enter.</p>
<div class="tip">터미널용 <code>claude</code> 명령은 따로 설치해야 하는 <b>대안</b>입니다. <b>데스크톱 앱(Code 탭)만 쓰면 설치할 필요 없어요.</b></div>`;
const D_PERM = `
<h3>허락 질문이 뭐예요?</h3>
<p>클로드 코드는 파일을 <b>만들거나 고치거나</b>, 명령을 <b>실행하기 전에</b> 선생님께 먼저 묻습니다. 내 컴퓨터를 지키는 기본 안전장치예요. 질문이 떠 있는 동안에는 작업이 <b>멈춰서 기다립니다</b> → 대답해야 계속됩니다.</p>
<table>
  <thead><tr><th>화면 문구 (예)</th><th>뜻</th><th>누를 것</th></tr></thead>
  <tbody>
    <tr><td><code>Do you want to create index.html?</code></td><td>이 파일을 만들어도 될까요?</td><td><b>Yes / Allow(허용)</b></td></tr>
    <tr><td><code>Do you want to make this edit to index.html?</code></td><td>이 파일을 고쳐도 될까요?</td><td><b>Yes / Allow</b></td></tr>
    <tr><td><code>Do you want to proceed?</code> (명령 줄과 함께)</td><td>이 명령을 실행해도 될까요?</td><td>오늘 실습 단계의 명령(npm, firebase, node 등)이면 <b>Yes</b></td></tr>
    <tr><td><code>Yes, and don't ask again</code> · <code>Always allow</code></td><td>앞으로 묻지 않고 계속 허용</td><td><b>누르지 않기</b></td></tr>
    <tr><td><code>No</code> · <code>Deny</code></td><td>거절</td><td>아래 빨간 상자 경우에만</td></tr>
  </tbody>
</table>
<div class="tip"><b>오늘의 기준:</b> 파일 만들기·고치기는 my-class-app 안이면 <b>허용(Yes)</b>. 명령 실행(npm, firebase, node 등)은 오늘 실습 단계에서 나오는 것이면 <b>허용</b>. 다른 폴더·삭제(delete, rm, del)·모르는 프로그램 설치는 <b>아니오(No)</b> 후 손 들기. ‘항상 허용’은 누르지 않기. (화면 문구·버튼 모양은 버전마다 조금씩 다를 수 있어요)</div>
<div class="warn"><b>이럴 땐 ‘아니오(No)’ 누르고 손 들기:</b> my-class-app이 아닌 다른 폴더 경로(예: <code>C:\\Windows</code>, 문서, 다운로드)가 보일 때 · <code>delete</code> <code>rm</code> <code>del</code> <code>Remove</code> 같은 <b>삭제</b> 단어가 보일 때 · 처음 보는 프로그램을 설치하려 할 때</div>
<h3>실수로 ‘항상 허용’을 눌렀어요</h3>
<p>그 명령 하나가 이 폴더 설정(<code>.claude/settings.local.json</code>)에 남아 <b>새 대화에서도 다시 묻지 않습니다.</b> 오늘 실습 명령이면 큰 문제는 아니에요. 걱정되면 손 들어 강사에게 알려 주세요.</p>
<h3>실수로 No를 눌렀어요</h3>
<p>괜찮아요. 이렇게 입력하면 다시 시도합니다.</p>
<div class="prompt">방금 거절한 작업 다시 해줘. 이번엔 허용할게.</div>`;
const D_WAIT = `
<h3>얼마나 기다려요?</h3>
<p>${WAIT_TXT}. 요청 내용·서버 혼잡·인터넷 상태에 따라 더 걸릴 수 있어요. <b>길면 정상</b>입니다.</p>
<h3>일하는 중인지, 멈춘 건지 어떻게 알아요?</h3>
<ul>
  <li>입력창 근처에 돌아가는 표시나 <code>Thinking…</code> 같은 글자, <b>중지(■) 버튼</b>이 보이면 → 일하는 중</li>
  <li>화면 아래에 <b>질문이나 버튼</b>(Yes/No)이 떠 있으면 → 선생님 대답을 기다리는 중 (스크롤을 내려 확인)</li>
  <li>서브에이전트 이름(기획·디자인·개발)이 화면에 <b>안 보여도</b> 결과 파일이 생기면 정상입니다. 일을 <b>동시에</b> 나눌지 <b>차례로</b> 할지는 클로드가 정합니다.</li>
</ul>
<h3>계획만 말하고 파일을 안 만들어요</h3>
<p>계획(Plan) 모드일 수 있어요. 키 조합은 버전마다 달라서 외울 필요 없습니다. 계획만 보여 주고 파일을 안 만들면 이렇게 입력하세요. (계획 끝에 ‘진행·승인’ 비슷한 버튼이 보이면 그 버튼을 눌러도 됩니다)</p>
<div class="prompt">계획대로 실행해줘.</div>
<h3>“사용량 한도(usage limit)” 문구가 떴어요</h3>
<p>유료 요금제에도 일정 시간 사용량 한도가 있어요. 화면에 적힌 <b>다시 쓸 수 있는 시각</b>까지 기다리는 동안 <b>짝 선생님 화면을 함께 보며</b> 참여하세요. 결제·업그레이드 버튼은 누르지 말고 강사에게 알려 주세요.</p>`;
const D_OPEN = `
<h3>index.html은 어디 있어요?</h3>
<ol>
  <li>작업 표시줄의 <b>노란 폴더 아이콘(파일 탐색기)</b>을 누릅니다.</li>
  <li><b>바탕 화면 → my-class-app → public</b> 폴더로 들어갑니다.</li>
  <li><code>index</code> 또는 <code>index.html</code> 파일을 <b>더블클릭</b>합니다. (확장자 .html이 안 보여도 크롬·엣지 모양 아이콘이면 그 파일)</li>
</ol>
<h3>메모장이나 한글 프로그램이 열려요</h3>
<ol>
  <li>창을 닫고, index.html을 <b>오른쪽 클릭 → 연결 프로그램</b> 선택</li>
  <li><b>Google Chrome</b> 또는 <b>Microsoft Edge</b>를 고릅니다.</li>
</ol>
<p>그래도 어려우면 클로드 코드에 이렇게 입력하세요.</p>
<div class="prompt">public/index.html 브라우저로 열어줘.</div>
<h3>전자칠판처럼 크게 보려면</h3>
<p><b>F11</b> = 전체화면 (노트북은 <b>Fn + F11</b>일 수 있어요). 나올 때도 F11.</p>
<h3>노트북을 교실 TV·전자칠판에 연결하려면</h3>
<ol>
  <li><b>HDMI 케이블</b>로 노트북과 TV·전자칠판을 연결합니다. (TV 입력이 HDMI인지 확인)</li>
  <li>키보드에서 <b>Windows 키 + P</b> → <b>복제</b>를 고릅니다. (두 화면에 같은 그림)</li>
  <li>브라우저에서 index.html을 열고 <b>F11</b> 전체화면.</li>
</ol>
<div class="tip">소리가 TV로 안 나오면 노트북 오른쪽 아래 🔊 아이콘에서 출력 장치를 TV로 바꾸세요. 전자칠판에 내장 PC가 있으면 USB로 index.html을 옮겨 열어도 됩니다.</div>
<h3>고쳤는데 화면이 그대로예요</h3>
<p>브라우저에서 <b>F5</b>(새로고침). 그래도 그대로면 <b>Ctrl + F5</b>(강력 새로고침: 브라우저에 저장된 옛 화면을 버리고 다시 불러오기).</p>
<h3>public 폴더가 아예 없어요</h3>
<p>아직 만드는 중이거나, 다른 폴더에서 클로드 코드를 열었을 수 있어요 → 클로드에게 <code>public 폴더 어디에 만들었어?</code></p>`;
const D_NEW = `
<h3>새 대화는 왜 시작해요?</h3>
<p>클로드는 <b>같은 대화 안의 내용을 기억</b>합니다. 과학 시연 대화에 이어서 내 교과를 시키면 과학 내용이 섞여 나올 수 있어요. 그래서 내 교과는 <b>새 대화</b>에서 시작합니다.</p>
<h3>Code 탭에서 새 대화 여는 법</h3>
<ol>
  <li>Code 탭 왼쪽 위(또는 목록 위)의 <b>＋ 새 세션</b> 버튼을 누릅니다. (‘New session’ · ‘New chat’ · ‘새 대화’와 <b>비슷한 이름</b>)</li>
  <li>폴더가 <code>my-class-app</code>인지 확인합니다. 다르면 폴더를 다시 고르세요.</li>
  <li>빈 입력창이 나오면 준비 완료.</li>
</ol>
<p>터미널을 쓰는 분은 입력창에 <code>/clear</code> 입력 후 Enter (대화 기억 비우기).</p>
<p>분석은 새 대화에서 처음부터 다시 하니 <b>잃는 것은 없어요.</b> textbook 자료만 바꿔 두면 됩니다.</p>
<div class="tip">새 대화를 시작해도 <b>파일은 지워지지 않아요.</b> 지워지는 건 대화 기억뿐입니다. 과학 결과물(public/index.html)은 내 교과 결과물로 덮어써집니다 — 남기고 싶으면 public 폴더를 복사해 <code>public-과학연습</code> 같은 이름으로 따로 두세요(선택).</div>`;
const D_PDF = `
<h3>어떤 자료를 넣을 수 있어요?</h3>
<table>
  <thead><tr><th>자료</th><th>넣는 방법</th></tr></thead>
  <tbody>
    <tr><td>교과서·지도서 <b>PDF</b></td><td>그대로 넣기. 단, <b>필요한 2~4쪽만</b> 따로 저장하면 더 정확해요 (아래).</td></tr>
    <tr><td>한글 파일 <b>(.hwp / .hwpx)</b></td><td>AI가 직접 못 읽는 경우가 많아요 → <b>PDF로 저장</b>해서 넣기 (아래).</td></tr>
    <tr><td>휴대폰 <b>사진</b></td><td>jpg·png로 넣기. 아이폰 사진(HEIC)은 안 읽힐 수 있어요 → 스크린샷을 찍어 보내면 jpg/png가 됩니다.</td></tr>
    <tr><td>수업 <b>메모</b></td><td>메모장에 핵심 개념 3~5줄 써서 저장(.txt). 스캔 PDF를 못 읽거나 틀리게 읽을 때도 이 방법. (PDF 글자를 마우스로 끌었을 때 파랗게 선택되면 글자가 있는 PDF, 안 되면 스캔본)</td></tr>
    <tr><td>자료가 <b>없어요</b></td><td>my-class-app → <b>practice-kit/samples</b> 폴더에서 <b>내 교과 이름의 파일</b>(예: 국어.md)을 textbook 폴더로 복사. 레시피와 같은 단원의 연수용 예시입니다.</td></tr>
  </tbody>
</table>
<h3>한글(.hwp) → PDF로 바꾸기</h3>
<ol>
  <li>한글에서 파일을 엽니다.</li>
  <li>메뉴 <b>파일 → PDF로 저장하기</b> (버전에 따라 ‘다른 이름으로 저장’ → 파일 형식 <b>PDF</b>).</li>
  <li>저장 위치를 <b>my-class-app → textbook</b> 폴더로 고르고 저장.</li>
</ol>
<h3>두꺼운 교과서 PDF에서 필요한 쪽만 저장하기</h3>
<ol>
  <li>PDF를 <b>엣지나 크롬</b>으로 엽니다 (파일 오른쪽 클릭 → 연결 프로그램).</li>
  <li><b>Ctrl + P</b> (인쇄) → 프린터를 <b>‘PDF로 저장’</b> 또는 <b>‘Microsoft Print to PDF’</b>로 바꿉니다.</li>
  <li>페이지를 <b>사용자 지정</b>으로 바꾸고 예: <code>34-37</code> 입력 → 저장(인쇄).</li>
  <li>저장 위치: <b>my-class-app → textbook</b>.</li>
</ol>
<h3>휴대폰 사진을 노트북으로 옮기기</h3>
<p>카카오톡 <b>‘나와의 채팅’</b>에 사진 보내기 → 노트북 PC 카톡에서 사진 오른쪽 클릭 → 저장 → textbook 폴더로.</p>
<h3>메모장으로 핵심 메모 만들기</h3>
<ol>
  <li>textbook 폴더 빈 곳 <b>오른쪽 클릭 → 새로 만들기 → 텍스트 문서</b></li>
  <li>이름을 <code>메모</code>로 바꾸고 더블클릭 → 핵심 개념 3~5줄 입력 → <b>Ctrl + S</b> 저장</li>
</ol>
<div class="warn"><b>넣지 마세요:</b> 학생 이름·사진·연락처·성적 등 개인정보.<br><b>공개 주의:</b> PART 06에서 올리는 주소는 <b>누구나 볼 수 있는 공개 웹</b>입니다. 교과서 그림·사진·본문 통째, 시 전문, 악보·음원·가사는 결과물에 그대로 넣지 말고 요약·직접 쓴 문장·직접 그린 도형으로 바꾸세요. 자세한 기준은 학교·교육청 저작권 지침을 따르세요.</div>`;
/* 백업 한 단계 (r2 결정 I): 코딩 후·배포 전 index-백업.html 복사 */
const P_BACKUP = 'public/index.html을 public/index-백업.html로 복사해줘.';
const P_RESTORE = 'public/index-백업.html 내용으로 public/index.html을 되돌려줘.';
const D_BACKUP = `
<h3>잘 된 화면은 백업해 두세요 (코딩 후 한 번)</h3>
<p>화면이 처음 잘 뜨면, 고치기 전에 이 한 줄로 복사본을 만들어 둡니다.</p>
<div class="prompt">${P_BACKUP}</div>
<p>고치다가 망가지거나, 실수로 index.html이 바뀌면 이렇게 되돌립니다.</p>
<div class="prompt">${P_RESTORE}</div>
<div class="tip">“방금 바꾼 것 되돌려줘”는 <b>항상 완벽하지는 않아요.</b> 백업 파일이 가장 확실한 안전장치입니다.</div>`;
/* 코딩 프롬프트 뒤에 붙이는 선택 한 줄 (r2 결정 K, 모든 문서 동일) */
const P_OPTION = '인터넷 없이도 열리게 외부 파일 없이 한 파일로 만들고, 학생 개인정보는 넣지 마.';
/* 교사의 눈 30초 점검 — 모든 교과 공통 3항목 */
const CHECK30 = ['용어·개념이 우리 교과서와 같다', '우리 학년 수준에 맞다', '도입–전개–정리가 45분에 맞다'];
window.P4_DETAIL = { WAIT_TXT, FOLDER:D_FOLDER, PERM:D_PERM, WAIT:D_WAIT, OPEN:D_OPEN, NEW:D_NEW, PDF:D_PDF, BACKUP:D_BACKUP, P_BACKUP, P_RESTORE, P_OPTION, CHECK30 };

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
  [진행 팁] 실습 키트의 <code>demo-science/textbook/상태변화.md</code>를 각자 <code>my-class-app/textbook/</code>에 복사해 두었는지 손으로 확인하고 시작하세요. 아직인 분이 많으면 1분 드립니다. 복사 방법은 오른쪽 위 ‘📖 자세히 보기’에 클릭 순서로 있습니다.`,
  detail:`
<h3>시작 전에 이렇게 되어 있어야 해요</h3>
<pre style="font-size:20px;line-height:1.5;background:#f3f6fd;border-radius:10px;padding:12px 18px">📁 my-class-app      ← 바탕 화면에 있는 연수 폴더
 ├ 📁 practice-kit    ← 실습 키트 (압축 푼 것)
 └ 📁 textbook
     └ 📄 상태변화.md</pre>
<h3>상태변화.md는 어디서 받아요?</h3>
<ol>
  <li>실습 키트 받는 곳: <code>https://penedu.web.app/edutech/practice-kit.zip</code> (강사 화면의 QR도 같은 주소)</li>
  <li>받은 <code>practice-kit.zip</code>을 <b>오른쪽 클릭 → 모두 압축 풀기</b> → 풀린 폴더를 <b>my-class-app 폴더 안으로</b> 옮깁니다.</li>
  <li><code>practice-kit → demo-science → textbook</code> 안에 <code>상태변화.md</code>가 있습니다.</li>
</ol>
<p>인터넷이 막히면 강사가 안내한 메신저·USB로 받아도 됩니다.</p>
<h3>.md 파일이 뭐예요?</h3>
<p>글자만 들어 있는 <b>메모 파일</b>입니다. 메모장으로 열어 볼 수 있어요. AI가 가장 잘 읽는 형식이라 시연용으로 씁니다.</p>
<h3>textbook 폴더에 복사하는 순서</h3>
<ol>
  <li>my-class-app → practice-kit → demo-science → textbook 폴더를 엽니다.</li>
  <li><code>상태변화.md</code>를 <b>오른쪽 클릭 → 복사</b> (또는 클릭 후 Ctrl+C)</li>
  <li>바탕 화면 → my-class-app → <b>textbook</b> 폴더를 엽니다. (없으면 빈 곳 오른쪽 클릭 → 새로 만들기 → 폴더 → 이름 <code>textbook</code>)</li>
  <li>폴더 안 빈 곳을 <b>오른쪽 클릭 → 붙여넣기</b> (또는 Ctrl+V)</li>
</ol>
<div class="tip">오늘 순서: ① 교과서 읽히기 → ② 멀티 에이전트 코딩 → ③ 브라우저로 열기 → ④ 말하듯 고치기. 휴식 뒤 같은 순서로 <b>내 교과</b>를 만듭니다.</div>`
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
        <div>· 상태가 변하는 동안 <b>온도는 일정</b>, <b>질량은 그대로</b></div>
      </div>
      <div class="p4-sum">
        <div class="t">1차시 흐름 (45분)</div>
        <div>도입 5′ “얼음이 녹는 동안 온도는?” → 전개 30′ 입자 모형·가열 그래프 → 정리 10′ 확인 퀴즈</div>
      </div>
      <div style="font-size:22px;font-weight:800;color:var(--muted);margin-top:4px">👀 교사의 눈으로 체크 (눌러서 표시)</div>
      <div class="col" style="gap:10px" id="p4-s1chk">
        ${CHECK30.map(t=>`<button class="p4-chk"><span class="bx"></span>${t}</button>`).join('')}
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
  detail: D_FOLDER + `
<h3>프롬프트는 어디에 붙여넣어요?</h3>
<ol>
  <li>슬라이드의 프롬프트 상자 오른쪽 <b>복사</b> 버튼을 누릅니다.</li>
  <li>Claude 앱 Code 탭 아래쪽 <b>입력창</b>을 한 번 클릭합니다.</li>
  <li><b>Ctrl + V</b>(붙여넣기) → <b>Enter</b>. (줄을 바꾸고 싶을 땐 Shift + Enter)</li>
</ol>
<h3>“파일을 읽어도 될까요?”라고 물어요</h3>
<p>textbook 폴더 안 파일을 읽는 것이니 <b>Yes / Allow(허용)</b>를 누르세요.</p>
<h3>결과가 이상할 때 (교사의 눈으로 30초)</h3>
<ul>
  <li><b>“textbook 폴더를 찾을 수 없다”</b> → 폴더를 잘못 열었어요. 위의 ‘폴더 고르기’를 다시.</li>
  <li><b>내 교과가 아니라 뭘 봐야 할지 모르겠다</b> → 지금은 과학이라 괜찮아요. 어느 교과든 같은 3가지만 보세요: ① 용어·개념이 교과서와 같나 ② 학년 수준에 맞나 ③ 도입–전개–정리가 45분에 맞나.</li>
  <li><b>용어가 교과서와 다르다</b> → 한 줄로 고칩니다. 예: <code>‘○○’ 대신 우리 교과서 용어 ‘△△’로 바꿔서 다시 짜줘.</code></li>
  <li><b>답이 너무 길고 많다</b> → <code>핵심 개념 2개만 남기고 다시 짜줘.</code></li>
</ul>`,
  notes:`첫 번째 프롬프트입니다. 클로드 코드를 <b>my-class-app 폴더에서</b> 열었는지 먼저 확인하세요. 데스크톱 앱의 <b>Code 탭</b>에서 폴더를 이 폴더로 고르시면 됩니다(터미널이 익숙한 분은 이 폴더에서 <code>claude</code> 실행). 폴더 고르는 클릭 순서는 ‘📖 자세히 보기’에 있습니다.<br>
  왼쪽 프롬프트를 복사해서 그대로 붙여넣고 엔터를 누르세요. “textbook 폴더 읽고 핵심 개념과 1차시 수업 흐름 짜줘.”<br>
  답이 나오면 <b>교사의 눈으로 딱 30초</b>만 보세요. 용어가 우리 교과서와 같은지, 학년 수준에 맞는지, 흐름이 자연스러운지. 빠진 게 보이면 아래처럼 “정리 단계에 OX 퀴즈 3문제 넣어줘” 한 줄만 더 하시면 됩니다.<br>
  AI가 교과서를 잘못 읽으면 그 위에 만든 화면도 다 틀립니다. 그래서 코딩 전에 이 확인 한 번이 가장 중요합니다.<br>
  [진행 팁] ‘2분 타이머’를 누르고 강사 화면에서도 같이 입력해 실제 답을 보여 주세요. 오른쪽 체크 3개를 강사가 직접 눌러 가며 “이렇게 보시면 됩니다” 하고 시범을 보이면 좋습니다. 폴더를 잘못 열어 “파일을 찾을 수 없다”는 답이 나오는 분이 꼭 있습니다 → 마지막 ‘막혔을 때’ 슬라이드 참고. ‘용어 체크’는 “‘○○’ 대신 우리 교과서 용어 ‘△△’로”처럼 한 줄 고치는 모습만 보여 주세요(예: 교과서가 ‘입자’ 대신 ‘분자’라고 쓴다면). 시연 자료는 ‘핵심만’ 판(핵심 개념 2개)이라 답이 짧게 나옵니다. 승화·열 출입·부피 변화 같은 다음 차시 내용은 textbook 밖 <code>demo-science/교사메모.md</code>에 따로 두었습니다.`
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
      <div class="prompt" data-label="이 한 마디만 넣으면 됩니다 (다음 장 프롬프트에 이미 들어 있음)" style="font-size:29px">글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</div>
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
  어렵게 설명할 필요 없이 <b>“글씨 크고 터치 버튼 큼직하게, 스크롤 없게”</b> 이 한 마디만 넣으면 AI가 알아서 맞춰 줍니다. 다음 장의 프롬프트와 교과 레시피 프롬프트에 모두 들어 있습니다.<br>
  [진행 팁] 노트북용 → 맨 뒷자리 보기 → 전자칠판용 순서로 직접 눌러 보이면 설명이 필요 없습니다. 1~2분이면 충분합니다.`,
  detail:`
<h3>16:9가 뭐예요?</h3>
<p>화면의 가로:세로 비율입니다. 전자칠판·TV·노트북 화면 대부분이 가로 16, 세로 9 비율이에요. “16:9 한 화면”은 <b>스크롤(위아래로 내리기) 없이 한 화면에 다 보이게</b>라는 뜻입니다.</p>
<h3>왜 꼭 큰 글씨·큰 버튼이어야 해요?</h3>
<ul>
  <li>교실 맨 뒷자리는 화면에서 7~8m 떨어져 있어요. 노트북에서 적당한 글씨는 거기서 거의 안 보입니다.</li>
  <li>전자칠판은 <b>손가락</b>으로 누릅니다. 마우스보다 훨씬 굵어서 작은 버튼은 빗나가요.</li>
</ul>
<h3>이미 만든 화면이 작으면요?</h3>
<p>한 줄로 고치면 됩니다.</p>
<div class="prompt">전체 글씨를 1.5배 크게, 버튼은 손가락으로 누르기 쉽게 크게 해줘. 스크롤 없이 한 화면에 보이게.</div>
<div class="tip">확인 요령: 만든 화면을 F11(전체화면)로 띄우고 <b>두 걸음 물러나서</b> 제목과 버튼 글씨가 읽히는지 보세요.</div>`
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
      <div class="prompt" data-label="따라하기 2 · 멀티 에이전트 제작 주문 (그대로 입력)" data-copy="이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘. 기획·디자인·개발 서브에이전트로 나눠 작업하고 public/index.html에 저장해. 글씨 크고 터치 버튼 큼직하게, 스크롤 없게." style="font-size:31px">이 흐름대로 전자칠판용 HTML 수업 웹 만들어줘.
기획·디자인·개발 서브에이전트로 나눠 작업하고
public/index.html에 저장해.
글씨 크고 터치 버튼 큼직하게, 스크롤 없게.</div>
      <div class="callout blue" style="font-size:26px"><span class="ci">🔐</span><div>허락 질문: my-class-app 안 파일·오늘 실습 명령 → <b>허용</b> · 다른 폴더·삭제·모르는 설치 → <b>아니오</b> 후 손 들기 · ‘항상 허용’은 누르지 않기</div></div>
      <div class="callout"><span class="ci">⏳</span><div><b>${WAIT_TXT}</b>. 길어도 정상 — 다음 화면을 구경해요.</div></div>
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
  → 키를 누르며 오른쪽을 보겠습니다. 클로드 코드는 이 일을 <b>기획, 디자인, 개발</b> 세 서브에이전트에게 나눠 맡길 수 있습니다. 동시에 일할지 차례로 일할지는 클로드가 작업에 맞게 정합니다. 서브에이전트는 클로드 코드의 기본 기능이라 따로 설치할 것이 없습니다.<br>
  그리고 결과를 <b>public 폴더</b>에 저장하게 했습니다. 이 public 폴더가 나중에 파이어베이스에 통째로 올라가는 상자입니다. 처음부터 여기에 만들어 두면 업로드 때 옮길 필요가 없습니다.<br>
  중간에 허락을 물으면 기준은 이렇습니다. 파일 만들기·고치기는 <b>my-class-app 안이면 허용</b>, 명령 실행은 오늘 실습 단계에서 나오는 것(npm, firebase, node 등)이면 허용. 다른 폴더·삭제·모르는 프로그램 설치는 ‘아니오’를 누르고 손을 들어 주세요. ‘항상 허용’은 누르지 않습니다. 시간은 ${WAIT_TXT}입니다.<br>
  ‘📖 자세히 보기’의 <b>선택 한 줄</b>(인터넷 없이도 열리게…)은 학교망이 자주 막히는 교실이라면 코딩 프롬프트 끝에 붙여 주세요.<br>
  [진행 팁] 모두 엔터를 누른 것을 확인한 뒤 바로 다음 장(시뮬레이터)으로 넘어가 기다리는 시간을 채우세요. 사용량 한도 문구가 뜬 분은 짝 선생님 화면을 함께 보며 참여하게 하세요.`,
  detail: `
<h3>“이 흐름대로”가 뭐예요?</h3>
<p>방금 따라하기 1에서 AI가 짜 준 <b>수업 흐름</b>을 가리킵니다. 그래서 <b>같은 대화창에 이어서</b> 입력해야 합니다. (새 대화를 열면 AI가 흐름을 몰라요)</p>
<h3>public 폴더가 뭐예요?</h3>
<p>인터넷에 올릴 파일을 담는 상자입니다. 클로드가 my-class-app 안에 <b>public</b> 폴더를 만들고 그 안에 <code>index.html</code>(수업 웹 파일)을 저장합니다. PART 06에서 이 폴더를 통째로 올립니다.</p>
<h3>짧은 한 줄이라더니 왜 네 줄이에요?</h3>
<p>‘만들 것 · 일하는 방식 · 저장 위치 · 전자칠판 조건’ 네 조각을 한 번에 넣은 것입니다. 복사 버튼으로 통째로 붙여넣으면 됩니다.</p>
<h3>(선택) 끝에 붙일 수 있는 한 줄</h3>
<p>인터넷이 막히는 교실에서도 열리게 하고, 개인정보를 막아 줍니다. 코딩 프롬프트 뒤에 이어 붙이세요.</p>
<div class="prompt">${P_OPTION}</div>` + D_PERM + D_WAIT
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
      <div class="term-bar"><i></i><i></i><i></i><span style="margin-left:10px">my-class-app — Claude Code</span><span class="p4-ex">예시 화면 · 앱에선 대화창 모양</span></div>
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
        <div class="p4-stage"><span class="n">3</span>서브에이전트 작업 (동시·차례)</div>
        <div class="p4-stage"><span class="n">4</span>public/index.html 저장</div>
        <div class="p4-stage"><span class="n">5</span>완료 → 브라우저로 열기</div>
      </div>
      <div class="callout blue" style="font-size:24px;padding:18px 22px;margin-top:auto"><span class="ci" style="font-size:36px">⏱️</span><div>실제로는 <b>보통 3~10분</b>. 이 화면은 1분 남짓으로 줄였습니다.</div></div>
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
        line('  <span class="cmd">Read</span> textbook/상태변화.md <span class="dim">(약 45줄)</span>'); await w(1100);
        line('<span class="ok">●</span> 핵심 개념 2개, 수업 흐름, 확인 문제 4개를 찾았습니다.'); await w(900);
        line('  작업을 서브에이전트 셋으로 나눕니다.'); await w(800);
        setStage(2);
        const ag=line('','ag');
        ag.innerHTML=[['🧭 기획','교과서 → 화면 4장 흐름'],['🎨 디자인','16:9 · 큰 글씨 · 큰 버튼'],['🛠️ 개발','대기 중 (기획안 기다림)']]
          .map(([n,s])=>`<div class="p4-ag"><span class="nm">${n}</span><span class="bar"><i></i></span><span class="st">${s}</span></div>`).join('');
        const rows=[...ag.querySelectorAll('.p4-ag')];
        const setRow=(r,p,txt)=>{ rows[r].querySelector('i').style.width=p+'%'; if(txt) rows[r].querySelector('.st').textContent=txt; if(p>=100) rows[r].classList.add('done'); };
        let asked=false;
        for(let i=0;i<=60;i++){
          const pl=Math.min(100,i*4), ds=Math.min(100,Math.round(i*3.2)), dv=i>25?Math.min(100,(i-25)*3):0;
          setRow(0,pl, pl>=100?'완료 ✓ 화면 4장 구성':null);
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
        line('  · 화면 4장: 도입 질문 → 입자 모형 → 가열 그래프 → 정리 퀴즈'); await w(600);
        line('  · 가열 슬라이더(녹는 동안 0 ℃ 유지) · 정답 뒤집기 카드 · 큰 터치 버튼'); await w(600);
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
  ① 프롬프트를 입력하면 ② 클로드 코드가 먼저 <b>textbook 폴더의 교과서 파일을 읽습니다</b>. ③ 그다음 일을 나눕니다. 이 예시에서는 기획·디자인 에이전트가 먼저 일하고 기획안이 나오면 개발 에이전트가 이어받지만, 실제로는 <b>동시에 할 수도, 차례로 할 수도</b> 있습니다 — 클로드가 작업에 맞게 정합니다. 에이전트 이름이 화면에 안 보여도 결과 파일이 생기면 정상입니다.<br>
  ④ 파일을 쓰기 전에 “만들어도 될까요?” 하고 묻습니다. 예를 누르면 public/index.html이 생깁니다. ⑤ 완성되면 브라우저로 열어 보라고 알려 줍니다.<br>
  [진행 팁] 선생님들 실제 화면이 아직 돌아가는 동안 이 시뮬레이터를 2× 속도로 틀어 두면 기다림이 덜 지루합니다. 실제 진행 화면(특히 앱 Code 탭)은 이 터미널 모양과 다르게 대화창처럼 보여도 정상이라고 꼭 말해 주세요. 대기 시간은 보통 3~10분입니다. 10분이 훨씬 넘게 그대로면 화면 아래에 허락 질문이 떠 있지 않은지 먼저 보게 하고, 그다음 ‘막혔을 때’ 슬라이드의 해결법을 안내합니다.`,
  detail: D_WAIT + `
<h3>이 화면과 내 화면이 달라요</h3>
<p>이 슬라이드는 <b>터미널 모양의 예시</b>입니다. Claude 앱의 Code 탭에서는 대화창처럼 말풍선과 ‘파일 만들기·고치기’ 표시가 차례로 나타납니다. 문구와 순서가 달라도 마지막에 <code>public/index.html</code>이 생기면 성공입니다.</p>
<h3>기다리는 동안 할 일</h3>
<ul><li>레시피 갤러리(PART 05)에서 내 교과 아이디어 미리 보기</li><li>휴식 뒤 넣을 내 교과서 자료(PDF·사진·메모) 찾아 두기</li></ul>`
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
            <div class="p4-temp" id="p4-lTemp">-12 ℃ · 물(얼음)</div>
            <canvas id="p4-curve" width="440" height="120" style="width:100%;height:120px;flex:none;border-radius:10px;background:#fff;border:1px solid var(--line)"></canvas>
            <input type="range" class="p4-range" id="p4-lRange" min="0" max="100" step="1" value="5" aria-label="가열한 정도">
            <div class="p4-hb"><button id="p4-lCold">❄️ 냉각</button><button class="h" id="p4-lHot">🔥 가열</button></div>
            <div class="p4-trans" id="p4-lTrans"></div>
            <div class="p4-desc" id="p4-lDesc"></div>
          </div>
        </div>
        <div class="p4-pane" data-p="1" style="gap:18px">
          ${[['얼음이 녹아 물이 되는<br>상태 변화는?','융해','고체 → 액체<br>입자 배열이 불규칙해져요'],
             ['얼음이 녹는 동안<br>온도는 어떻게 될까?','일정','0 ℃에서 그대로!<br>열은 상태를 바꾸는 데 쓰여요'],
             ['상태가 변해도<br>변하지 않는 것은?','질량','입자의 종류와 수가 그대로<br>(배열·거리는 달라져요)']]
            .map(([q,a,e],i)=>`<div class="p4-flip" style="flex:1"><div class="in"><div class="f"><small>문제 ${i+1} · 눌러서 정답</small>${q}</div><div class="b"><b>${a}</b>${e}</div></div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="card" style="padding:24px 28px">
        <div style="font-size:24px;font-weight:800;color:var(--muted);margin-bottom:8px">해 볼 것</div>
        <ul class="list check" style="gap:10px"><li style="font-size:26px">🔥 가열 버튼을 여러 번 누르기</li><li style="font-size:26px">0 ℃·100 ℃에서 <b>온도가 멈추는</b> 구간 찾기</li><li style="font-size:26px">② 탭에서 카드 눌러 정답 공개</li></ul>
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
    // 입자 실험실 — 슬라이더 = '가열한 정도(열을 가한 시간)'. 온도는 가열 곡선에서 계산:
    // 상태가 변하는 동안(0 ℃ 융해, 100 ℃ 끓음)에는 열을 가해도 온도가 일정하다.
    const cv=el.querySelector('#p4-cv'), ctx=cv.getContext('2d'), W=cv.width, H=cv.height;
    const cc=el.querySelector('#p4-curve'), cx=cc.getContext('2d'), CW=cc.width, CH=cc.height;
    const rng=el.querySelector('#p4-lRange'); noSwipe(rng); noSwipe(cv);
    const N=36, R=15, COLS=6, GAP=2*R+3;
    const x0=(W-(COLS-1)*GAP)/2, y0=H-R-10-5*GAP;
    const lat=[...Array(N)].map((_,i)=>({x:x0+(i%COLS)*GAP, y:y0+Math.floor(i/COLS)*GAP}));
    const P=lat.map(l=>({x:l.x,y:l.y,vx:0,vy:0}));
    const ph=new Array(N).fill(0);   // 입자별 상태 0 고체 · 1 액체 · 2 기체
    // 가열 곡선: q(0~100) → 온도(℃). 같은 세기로 가열할 때 끓는 구간(기화, 30칸)이 녹는 구간(융해, 15칸)보다 길다(기화열 > 융해열).
    // 구간: 고체 가열 0~12 · 융해 12~27 · 액체 가열 27~57 · 끓음 57~87 · 기체 가열 87~100 (가로축 눈금은 모형)
    const QT=q=> Math.round(q<12 ? -20+q*20/12 : q<=27 ? 0 : q<57 ? (q-27)*100/30 : q<=87 ? 100 : 100+(q-87)*1.5);
    const STAGE=q=> q<12?'s': q<=27?'m': q<57?'l': q<=87?'b':'g';
    let Q=+rng.value, T=QT(Q), raf=0, dir=1;
    const COL={s:'#2b8ed8',m:'#1f6fd0',l:'#2547d0',b:'#c2531f',g:'#f2652f'};
    const NAME={s:'고체',m:'고체 + 액체',l:'액체',b:'액체 + 기체',g:'기체'};
    const SUB={s:'물(얼음)',m:'얼음과 물',l:'물',b:'물과 수증기',g:'물(수증기)'};
    const DESC={s:'입자 배열 <b>매우 규칙적</b> · 제자리에서 <b>진동</b>',
                m:'열은 <b>입자 배열을 바꾸는 데</b> 쓰여서<br>다 녹을 때까지 <b>0 ℃ 그대로</b>',
                l:'배열 <b>조금 불규칙</b> · 서로 <b>위치를 바꾸며</b> 움직임',
                b:'열은 <b>입자 사이를 떼어 놓는 데</b> 쓰여서<br>다 끓을 때까지 <b>100 ℃ 그대로</b>',
                g:'배열 <b>매우 불규칙</b> · 사방으로 <b>활발히</b> 운동'};
    const lState=el.querySelector('#p4-lState'), lTemp=el.querySelector('#p4-lTemp'), lDesc=el.querySelector('#p4-lDesc'), lTrans=el.querySelector('#p4-lTrans');
    function drawCurve(){
      cx.clearRect(0,0,CW,CH);
      const L=52, Rr=CW-10, Tp=10, B=CH-24, X=q=>L+(Rr-L)*q/100, Y=t=>B-(B-Tp)*(t+20)/140;
      cx.strokeStyle='#c9d4ee'; cx.lineWidth=1; cx.setLineDash([4,4]);
      [0,100].forEach(t=>{ cx.beginPath(); cx.moveTo(L,Y(t)); cx.lineTo(Rr,Y(t)); cx.stroke(); });
      cx.setLineDash([]); cx.strokeStyle='#8e9bc6'; cx.beginPath(); cx.moveTo(L,Tp); cx.lineTo(L,B); cx.lineTo(Rr,B); cx.stroke();
      cx.fillStyle='#56607a'; cx.font='bold 15px sans-serif'; cx.textAlign='right';
      cx.fillText('100℃',L-4,Y(100)+5); cx.fillText('0℃',L-4,Y(0)+5);
      cx.textAlign='left'; cx.fillText('가열한 시간 →',L+4,CH-6);
      cx.textAlign='right'; cx.fillText('물 · 1기압 기준 (모형)',Rr,CH-6);
      cx.strokeStyle='#f2652f'; cx.lineWidth=4; cx.beginPath();
      for(let q=0;q<=100;q++){ const x=X(q), y=Y(QT(q)); if(q) cx.lineTo(x,y); else cx.moveTo(x,y); } cx.stroke();
      cx.fillStyle='#e0384a'; cx.beginPath(); cx.arc(X(Q),Y(T),8,0,Math.PI*2); cx.fill();
      cx.strokeStyle='#fff'; cx.lineWidth=3; cx.stroke();
    }
    function setQ(v){
      const old=Q; Q=Math.max(0,Math.min(100,v)); rng.value=Q; if(Q!==old) dir=Q>old?1:-1;
      T=QT(Q); const st=STAGE(Q);
      // 입자별 상태: 녹을 때는 위쪽 줄부터 액체가 되고, 끓을 때는 앞 번호부터 기체가 된다
      const liqN = st==='s'?0 : st==='m'?Math.round((Q-12)/15*N) : N;
      const gasN = st==='b'?Math.round((Q-57)/30*N) : st==='g'?N : 0;
      for(let i=0;i<N;i++) ph[i] = i<gasN ? 2 : i<liqN ? 1 : 0;
      lState.textContent=NAME[st]; lState.style.color=COL[st];
      lTemp.textContent=`${T} ℃ · ${SUB[st]}`;
      lDesc.innerHTML=DESC[st]+'<br><span style="color:var(--muted)">입자 수 36개 (변하지 않음)</span>';
      lTrans.textContent = st==='m' ? (dir>0?'🔥 융해 중 — 온도 일정!':'❄️ 응고 중 — 온도 일정!')
                         : st==='b' ? (dir>0?'🔥 기화(끓음) 중 — 온도 일정!':'❄️ 액화 중 — 온도 일정!') : '';
      drawCurve();
    }
    rng.oninput=()=>setQ(+rng.value);
    el.querySelector('#p4-lHot').onclick=()=>setQ(Q+5);
    el.querySelector('#p4-lCold').onclick=()=>setQ(Q-5);
    function step(){
      const sa=0.8+(Math.min(T,0)+20)/8;                 // 고체 진동 폭 (온도가 오를수록 커짐)
      const vL=1.4+Math.max(0,Math.min(T,100))/45, vG=4.2+Math.max(0,T-100)/12;
      P.forEach((p,i)=>{
        const k=ph[i], l=lat[i];
        if(k===0){ p.x+=(l.x-p.x)*0.12+(Math.random()-.5)*sa; p.y+=(l.y-p.y)*0.12+(Math.random()-.5)*sa; p.vx=0; p.vy=0; return; }
        const liq=k===1;
        p.vx+=(Math.random()-.5)*(liq?2.2:.7);
        p.vy+=(Math.random()-.5)*(liq?1.1:.7)+(liq?.4:0);
        const sp=Math.hypot(p.vx,p.vy)||1;
        if(liq){ const m=vL*1.7; if(sp>m){ p.vx*=m/sp; p.vy*=m/sp; } }
        else{ const f=(sp+(vG-sp)*0.15)/sp; p.vx*=f; p.vy*=f; }
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<R){p.x=R;p.vx=Math.abs(p.vx);} if(p.x>W-R){p.x=W-R;p.vx=-Math.abs(p.vx);}
        if(p.y<R){p.y=R;p.vy=Math.abs(p.vy);} if(p.y>H-R){p.y=H-R;p.vy=-Math.abs(p.vy)*(liq?.3:1);}
      });
      for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){
        if(ph[i]===0 && ph[j]===0) continue;
        const a=P[i], b=P[j], dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy);
        if(d>0 && d<2*R){ const o=(2*R-d)/2, nx=dx/d, ny=dy/d;
          if(ph[i]!==0){ a.x-=nx*o; a.y-=ny*o; } if(ph[j]!==0){ b.x+=nx*o; b.y+=ny*o; }
          if(ph[i]===2 && ph[j]===2){ const tvx=a.vx, tvy=a.vy; a.vx=b.vx; a.vy=b.vy; b.vx=tvx; b.vy=tvy; } }
      }
      // 그리기
      ctx.clearRect(0,0,W,H);
      const st=STAGE(Q), g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#f7faff');
      g.addColorStop(1, st==='s'||st==='m'?'#e3f1ff': st==='l'?'#e6ecff':'#fff1e8');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      P.forEach(p=>{
        const gr=ctx.createRadialGradient(p.x-5,p.y-5,2,p.x,p.y,R); gr.addColorStop(0,'#9cc0ff'); gr.addColorStop(1,'#2547d0');
        ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(p.x,p.y,R,0,Math.PI*2); ctx.fill();
      });
      ctx.fillStyle='rgba(17,26,51,.72)'; ctx.font='bold 26px sans-serif'; ctx.textAlign='left'; ctx.fillText(`🌡 ${T} ℃`,16,36);
      raf=requestAnimationFrame(step);
    }
    // 처음 들어올 때 고체 상태로
    P.forEach((p,i)=>{ p.x=lat[i].x; p.y=lat[i].y; p.vx=p.vy=0; });
    dir=1; setQ(5);
    tabs[0].click();
    raf=requestAnimationFrame(step);
    return ()=>{ cancelAnimationFrame(raf); };
  },
  notes:`선생님들 화면에 결과가 뜨기 전에, 어떤 걸 받게 되는지 먼저 보여 드리겠습니다. 이건 같은 프롬프트로 만든 결과물을 슬라이드 안에 줄여 넣은 <b>예시</b>입니다.<br>
  🔥 가열 버튼을 여러 번 눌러 보겠습니다. 영하에서는 입자가 줄 맞춰 <b>제자리에서 떨리기만</b> 합니다. 0 ℃가 되면 위쪽 입자부터 자리를 바꾸기 시작하는데, 보세요 — <b>계속 가열해도 온도가 0 ℃에서 멈춰 있습니다.</b> 아래 작은 그래프의 평평한 구간이죠. 가해 준 열이 온도를 올리는 대신 입자 배열을 바꾸는 데 쓰이기 때문입니다. 다 녹은 뒤에야 다시 온도가 오르고, 100 ℃에서 또 한 번 멈춰 끓습니다. 그리고 어느 상태에서도 입자는 36개 그대로 — 질량이 변하지 않는다는 걸 화면으로 보여 줄 수 있습니다.<br>
  ② 탭은 전자칠판에서 가장 많이 쓰는 ‘정답 뒤집기 카드’입니다. 학생이 나와서 직접 눌러 보게 하면 좋습니다.<br>
  같은 프롬프트라도 AI는 매번 조금씩 다르게 만듭니다. 화면이 이것과 달라도 정상입니다.<br>
  [진행 팁] 과학 선생님이 계시면 나와서 버튼을 직접 눌러 달라고 부탁해 보세요. “우리 교과라면 슬라이더로 무엇을 바꿀까?”(수학: 기울기, 사회: 연도·도시, 음악: 빠르기, 체육: 운동 시간) 질문을 던지면 휴식 후 실습의 아이디어가 됩니다. 이 예시는 단순화한 모형입니다(1기압의 순수한 물 기준, 부피 변화는 표현하지 않음). 끓는 평평한 구간을 녹는 구간보다 2배 길게 그렸습니다(실제 기화열은 융해열의 약 7배). 과학 선생님 질문 대비 메모: ① 소금물처럼 섞인 물질은 끓는 동안 온도가 조금씩 오른다 ② 실제로는 같은 열에서 얼음 구간이 물 구간보다 가파르다(그래프 기울기는 모형) ③ 100 ℃의 물과 수증기는 입자의 평균 운동 에너지가 같다(교과서의 ‘기체가 가장 활발’은 단순화한 서술).`,
  detail:`
<h3>이 화면은 무엇인가요?</h3>
<p>같은 프롬프트로 만든 결과물을 <b>예시로 줄여 넣은 것</b>입니다. 선생님 화면에 나올 결과는 모양이 다를 수 있어요.</p>
<h3>슬라이더는 ‘온도’가 아니라 ‘가열한 정도’예요</h3>
<ul>
  <li>슬라이더(또는 🔥 버튼)는 <b>열을 얼마나 가했는지</b>를 나타냅니다.</li>
  <li>얼음이 녹는 동안(0 ℃)과 물이 끓는 동안(100 ℃)에는 열을 계속 가해도 <b>온도가 일정</b>합니다. 오른쪽 작은 그래프의 <b>평평한 부분</b>이 그 구간입니다.</li>
  <li>같은 세기로 가열하면 <b>끓는 구간이 녹는 구간보다 깁니다</b>(물을 끓여 수증기로 만드는 데 열이 훨씬 많이 들어요). 그래프도 그렇게 그렸어요.</li>
  <li>수치는 <b>1기압의 순수한 물</b> 기준입니다. 소금물처럼 섞인 물질은 끓는 동안에도 온도가 조금씩 오릅니다(오늘은 다루지 않음).</li>
  <li>그래서 “0 ℃를 넘는 순간 바로 액체가 된다”는 오해를 막을 수 있어요.</li>
</ul>
<h3>AI가 만든 시뮬레이션을 볼 때 확인할 점</h3>
<ul>
  <li>입자 <b>크기</b>가 상태에 따라 커지거나 작아지면 오개념(잘못 알기 쉬운 개념) → <code>입자 크기는 바뀌지 않게 해줘.</code></li>
  <li>상태가 바뀌는 동안 온도가 계속 오르면 → <code>녹는 동안과 끓는 동안은 온도가 일정하게 고쳐줘.</code></li>
  <li>입자 수가 바뀌면 → <code>입자 수는 처음과 끝이 같게 해줘.</code></li>
</ul>
<div class="tip">시뮬레이션은 개념을 <b>단순화</b>한 모형입니다. 수업에 쓰기 전 교과서와 한 번 대조하세요.</div>`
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
      <div class="step" style="padding:22px 28px"><div class="num">3</div><div><h3>💾 백업 한 줄 → 고칠 점 1~2개 고르기</h3><p>잘 뜨면 먼저 백업(📖 자세히 보기). 고친 뒤에는 <span class="chip" style="font-size:24px;padding:2px 12px">F5</span> 새로고침만 누르면 바로 반영됩니다.</p></div></div>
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
  [진행 팁] 손 든 인원을 ‘+1’로 세면서 분위기를 띄우세요(숫자는 이 기기 브라우저에만 저장됩니다). 2분 타이머 동안 아직인 분 자리로 가서 확인합니다. 가장 흔한 원인: ① 아직 만드는 중(보통 3~10분, 기다리면 됨) ② 허락 질문이 화면 아래에 떠서 멈춰 있음 ③ 다른 폴더에서 클로드 코드를 열어 public 폴더가 엉뚱한 곳에 생김 → “public 폴더 어디에 만들었어?”라고 물어보게 하세요. 더블클릭했더니 메모장이 열리는 분은 ‘📖 자세히 보기’의 ‘연결 프로그램’ 방법을 보여 주세요. 화면이 뜬 분은 고치기 전에 <b>백업 한 줄</b>(“public/index.html을 public/index-백업.html로 복사해줘.”)을 먼저 넣게 하세요. 교실 TV·전자칠판 연결 방법(HDMI → Windows 키+P → 복제 → F11)도 자세히 보기에 있습니다.`,
  detail: D_OPEN + D_BACKUP
});

/* =====================================================================
   8. 기능 갤러리 — 한 줄 프롬프트 + 미니 데모
   ===================================================================== */
const FEATS=[
  {em:'🃏', t:'정답 뒤집기 카드', p:'정답은 카드를 누르면 뒤집혀서 나오게 해줘.'},
  {em:'⏱️', t:'활동 타이머', p:'오른쪽 위에 시작·멈춤 되는 카운트다운 타이머 넣어줘.'},
  {em:'✏️', t:'판서 펜', p:'화면 위에 펜으로 쓰고 지울 수 있는 판서 버튼 넣어줘.'},
  {em:'🏆', t:'모둠 점수판 + 축하', p:'모둠 점수판 넣고, 점수 올릴 때 축하 효과 나오게 해줘.'},
  {em:'🎚️', t:'슬라이더 실험실', p:'슬라이더를 움직이면 그래프(결과)가 바로 바뀌는 화면 넣어줘.'},
  {em:'🎲', t:'랜덤 발표자 뽑기', p:'1번부터 30번까지 랜덤 발표자 뽑기 버튼 하나 추가해줘.'}
];
window.P4_FEATS = FEATS;   /* 기능 추가 6종 기준 문구 (r2 결정 H4) — p5-feature 도 이 문장을 그대로 씀 */
const DEMOS=[
  // 0 뒤집기 카드
  (box)=>{ box.innerHTML=`<div class="p4-flip" style="width:420px;height:300px"><div class="in"><div class="f"><small>역사 예시 · 눌러서 정답 보기</small>훈민정음을<br>반포한 해는?</div><div class="b"><b>1446년</b>세종 · 창제는 1443년</div></div></div>`;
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
  // 4 슬라이더 실험실 (수학 예시: 일차함수 기울기)
  (box)=>{ box.innerHTML=`<canvas width="420" height="300" data-c style="background:#fff;border-radius:12px;border:2px solid var(--line)"></canvas>
      <input type="range" class="p4-range" min="-6" max="6" step="1" value="2" style="width:420px" data-r>
      <div style="font-size:26px;font-weight:800" data-l></div>`;
    const cv=box.querySelector('[data-c]'), g=cv.getContext('2d'), r=box.querySelector('[data-r]'), l=box.querySelector('[data-l]'); noSwipe(r); noSwipe(cv);
    const W=cv.width, H=cv.height, U=30, ox=W/2, oy=H/2;   // 한 칸 30px, 가로세로 같은 비율
    const draw=()=>{ const a=+r.value/2; g.clearRect(0,0,W,H);
      g.strokeStyle='#e3e8f4'; g.lineWidth=1;
      for(let x=ox%U;x<W;x+=U){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,H); g.stroke(); }
      for(let y=oy%U;y<H;y+=U){ g.beginPath(); g.moveTo(0,y); g.lineTo(W,y); g.stroke(); }
      g.strokeStyle='#8e9bc6'; g.lineWidth=2; g.beginPath(); g.moveTo(0,oy); g.lineTo(W,oy); g.moveTo(ox,0); g.lineTo(ox,H); g.stroke();
      g.strokeStyle='#f2652f'; g.lineWidth=5; g.beginPath(); g.moveTo(0,oy+a*ox); g.lineTo(W,oy-a*ox); g.stroke();
      const n=String(a).replace('-','−'), eq=a===0?'0':a===1?'x':a===-1?'−x':n+'x';
      l.textContent=`y = ${eq}  → 기울기 ${n} ${a>0?'(오른쪽 위로)':a<0?'(오른쪽 아래로)':'(x축과 평행)'}`; };
    r.oninput=draw; draw(); },
  // 5 랜덤 발표자
  (box, api)=>{ box.innerHTML=`<div class="p4-big" data-n style="font-size:150px">?</div><button class="btn orange" data-go>🎲 뽑기 (1~30번)</button><div class="muted" style="font-size:22px" data-u>뽑힌 번호는 다시 안 나와요</div>`;
    const n=box.querySelector('[data-n]'), u=box.querySelector('[data-u]'); const used=new Set(); let h=null;
    box.querySelector('[data-go]').onclick=()=>{ if(h) return; if(used.size>=30) used.clear(); let v; do{ v=1+Math.floor(Math.random()*30); }while(used.has(v)); used.add(v);
      let k=0; h=setInterval(()=>{ n.textContent=1+Math.floor(Math.random()*30); if(++k>16){ clearInterval(h); h=null; n.textContent=v; api.beep(); u.textContent='뽑힌 번호: '+[...used].sort((a,b)=>a-b).join(', '); } },60); };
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
  미리보기 예시도 일부러 여러 교과로 넣었습니다. 뒤집기 카드는 역사, 슬라이더는 수학 일차함수입니다. 음악이면 “빠르기 슬라이더”, 체육이면 “운동 시간 슬라이더”처럼 바꿔 쓰시면 됩니다.<br>
  [진행 팁] 6개를 다 시연하지 말고 2~3개만 눌러 보이세요(뒤집기 카드 → 모둠 점수판 → 랜덤 뽑기 추천). 3분 정도 각자 1개를 골라 넣어 보게 하고, 모둠 점수판처럼 반응이 큰 것을 마지막에 보여 주면 분위기가 좋아집니다. 점수판 점수는 그 브라우저에만 남아서 새로고침하거나 다른 기기에서 열면 사라질 수 있다고 한마디 해 주세요.`,
  detail:`
<h3>기능은 어떻게 넣어요?</h3>
<ol>
  <li>카드 아래 <b>복사</b> 버튼을 누릅니다.</li>
  <li>Claude 앱 Code 탭 입력창(따라하기 1·2와 <b>같은 대화</b>)에 Ctrl+V → Enter.</li>
  <li>허락을 물으면 <b>Yes(허용)</b> — index.html을 고치는 것이니까요.</li>
  <li>끝나면 브라우저에서 <b>F5</b>(새로고침)로 확인.</li>
</ol>
<div class="tip"><b>한 번에 하나씩!</b> 여러 개를 한꺼번에 넣으면 무엇 때문에 화면이 깨졌는지 알기 어렵습니다.</div>
<h3>기능별 주의</h3>
<table>
  <thead><tr><th>기능</th><th>알아 둘 점</th></tr></thead>
  <tbody>
    <tr><td>🏆 모둠 점수판</td><td>점수는 <b>그 브라우저에만</b> 저장돼요. 새로고침·다른 기기에서는 사라질 수 있어요.</td></tr>
    <tr><td>🎲 랜덤 뽑기</td><td>우리 반 인원에 맞게 숫자를 바꾸세요. 학생 <b>이름은 넣지 말고 번호로</b>.</td></tr>
    <tr><td>⏱️ 타이머</td><td>소리가 안 나면: 화면을 한 번 누른 뒤 시작해야 소리가 나는 브라우저가 있어요.</td></tr>
    <tr><td>✏️ 판서 펜</td><td>전자칠판 자체 펜과 겹치면 칠판 펜 모드를 끄고 쓰세요.</td></tr>
  </tbody>
</table>
<h3>넣었더니 화면이 깨졌어요</h3>
<div class="prompt">방금 추가한 기능 되돌려줘. 나머지는 그대로 두고.</div>`
});

/* =====================================================================
   9. [따라하기 4] 말하듯 한 줄로 고치기 (전/후 매칭)
   ===================================================================== */
const FIXES=[
  {e:'🔍', c:'글씨가 작아서 뒤에서 안 보여요', p:'전체 글씨 크기 훨씬 크게 키워줘. 교실 맨 뒤에서도 보이게.',
   b:`<div style="font-size:15px;font-weight:800">물질의 상태 변화</div><div style="font-size:12px;color:#555">고체·액체·기체의 입자 배열을 비교해 봅시다. 입자 사이의 거리와 운동을 살펴보세요.</div>`,
   a:`<div style="font-size:42px;font-weight:900">물질의 상태 변화</div><div style="font-size:28px">입자 배열을 비교해요</div>`},
  {e:'📚', c:'한 화면에 너무 빽빽해요', p:'설명은 3줄로 줄이고, 나머지는 다음 화면으로 나눠줘.',
   b:`<div style="font-size:13px;line-height:1.35;color:#444">고체는 입자 배열이 매우 규칙적이고 제자리에서 진동한다. 액체는 고체보다 불규칙하며 위치를 바꾼다. 기체는 매우 불규칙하고 활발히 운동한다. 융해, 응고, 기화, 액화, 승화가 있으며 상태가 변해도 질량은 변하지 않지만 부피는 변한다. 융해·기화·승화(고체→기체)는 열을 흡수하고 응고·액화·승화(기체→고체)는 열을 방출한다. 물은 얼 때 부피가 커진다…</div>`,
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
  [진행 팁] 각자 화면에서 고칠 점 1개를 골라 실제로 입력해 보게 하세요(약 2분). ‘버튼이 안 눌려요’ 칸의 ‘고치기 전’ 정답 버튼을 눌러 반응 없는 모습을 보여 주고, ‘후’ 버튼을 눌러 비교하면 재미있어합니다.`,
  detail:`
<h3>어떻게 말해야 잘 고쳐 줘요?</h3>
<p>공식: <b>[어디]의 [무엇]을 [어떻게] 바꿔줘. 나머지는 그대로 두고.</b></p>
<table>
  <thead><tr><th>😕 막연한 말</th><th>🙂 잘 통하는 말</th></tr></thead>
  <tbody>
    <tr><td>예쁘게 해줘</td><td>제목 글씨를 지금의 2배로, 배경은 밝은 하늘색으로 바꿔줘.</td></tr>
    <tr><td>퀴즈 이상해</td><td>퀴즈 3번 정답이 ‘액화’여야 하는데 ‘기화’로 나와. 고쳐줘.</td></tr>
    <tr><td>다 고쳐줘</td><td>(한 번에 하나씩) 버튼이 안 눌려. 전자칠판 터치로도 눌리게 고쳐줘.</td></tr>
  </tbody>
</table>
<h3>빨간 에러 글씨는 어디에 떠요? 어떻게 복사해요?</h3>
<ul>
  <li>대부분 <b>클로드 코드 대화창</b>에 빨간 글씨로 보입니다. 브라우저 화면만 하얗고 에러가 안 보이면 “화면이 하얗게 나와. 고쳐줘.”라고만 하세요.</li>
  <li>복사: 빨간 글씨 시작 부분에서 마우스를 누른 채 끝까지 <b>끌어서 선택</b> → <b>Ctrl+C</b> (또는 오른쪽 클릭 → 복사) → 입력창에 <code>이 에러 고쳐줘:</code> 쓰고 Ctrl+V.</li>
</ul>
<h3>고쳤는데 화면이 그대로예요</h3>
<p>브라우저에서 <b>F5</b>. 그래도 그대로면 <b>Ctrl+F5</b>(강력 새로고침: 저장된 옛 화면을 버리고 다시 불러오기).</p>
<h3>고치다가 더 망가졌어요</h3>
<div class="prompt">방금 바꾼 것 되돌려줘.</div>
<div class="tip">되돌리기가 항상 완벽하진 않아요. 마음에 드는 화면이 나오면 <code>${P_BACKUP}</code> 한 줄로 백업해 두면 안전합니다. 되돌릴 때: <code>${P_RESTORE}</code></div>`
});

/* =====================================================================
   10. [함께 실습 1] 정리 체크리스트 + 막혔을 때
   ===================================================================== */
const HELPS=[
  {e:'🟥', t:'빨간 에러가 떴어요', h:'읽지 말고 <b>그대로 복사해서 붙여넣기</b>만 하세요. 에러가 여러 줄이면 전부 복사해도 됩니다.', p:'이 에러 고쳐줘: (빨간 글씨 붙여넣기)'},
  {e:'📁', t:'“파일을 못 찾겠다”고 해요', h:'클로드 코드를 <b>textbook 폴더가 들어 있는 my-class-app 폴더</b>에서 열었는지 확인하세요. Code 탭에서 <b>폴더를 다시 고르고</b> 새로 시작합니다. (방법: 📖 자세히 보기)', p:'지금 작업 폴더가 어디야? 안에 어떤 파일이 있는지 보여줘.'},
  {e:'⏹️', t:'엉뚱하게 계속 진행해요', h:'멈추고 다시 짧게 말하면 됩니다. Code 탭은 입력창 옆 <b>중지(■) 버튼</b>. (터미널은 <b>Esc</b>(키보드 왼쪽 위 ‘나가기’ 키)로 멈춤, 대화는 유지)', p:'방금 한 거 취소하고, 처음 말한 대로 public/index.html 하나만 만들어줘.'},
  {e:'⬜', t:'화면이 하얗게 나와요', h:'잠깐 기다렸다가 <b>F5</b>. 그래도 하얗다면 그대로 말해 주세요.', p:'index.html을 열었더니 화면이 하얗게 나와. 고쳐줘.'},
  {e:'🐢', t:'너무 오래 걸려요', h:'<b>보통 3~10분</b>은 정상입니다. 먼저 화면 아래에 <b>허락 질문</b>이 떠 있는지 보세요. 그래도 10분 넘게 그대로면 멈추고 더 단순하게:', p:'서브에이전트 없이 한 번에 간단하게 public/index.html 만들어줘.'},
  {e:'📝', t:'계획만 말하고 파일이 없어요', h:'계획(Plan) 모드일 수 있어요. 키를 외울 필요 없이 이렇게 입력하면 됩니다. (계획 끝에 ‘진행·승인’ 비슷한 버튼이 보이면 눌러도 돼요)', p:'계획대로 실행해줘.'}
];
DECK.add({
  id:'p4-practice', part:4, minutes:3,
  kicker:'PART 04 · 함께 실습 1', title:'나만의 첫 전자칠판 자료 <em>띄우기</em>',
  subtitle:'완벽함보다 ‘내 화면에 띄우기’가 첫 번째 성공입니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" style="flex:1;min-width:0;gap:12px">
      ${[['폴더 고르기','Code 탭에서 my-class-app 폴더 선택'],['교과서 읽히기','“textbook 폴더 읽고 … 흐름 짜줘”'],['멀티 에이전트 코딩','public/index.html 생성'],['브라우저 확인','더블클릭 → F11 전체화면'],['한 번 다듬기','아쉬운 점 1~2개만 말로 고치기']]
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
  오른쪽은 막혔을 때 보는 곳입니다. 가장 많은 건 세 가지입니다. ① <b>빨간 에러</b> — 읽지 말고 복사해서 “이 에러 고쳐줘.” ② <b>파일을 못 찾는다</b> — 클로드 코드를 엉뚱한 폴더에서 연 경우입니다. Code 탭에서 textbook이 들어 있는 my-class-app 폴더를 다시 고르세요. ③ <b>엉뚱하게 계속 진행</b> — Code 탭의 중지(■) 버튼을 누른 뒤 다시 짧게 말하면 됩니다(터미널은 Esc). 계획만 말하고 파일을 안 만들면 “계획대로 실행해줘.”라고 입력하게 하세요.<br>
  첫 작품이 화면에 뜬 분들은 옆자리 선생님 화면도 구경해 보세요. 같은 프롬프트인데도 서로 다르게 나온 걸 보는 것도 재미있습니다.<br>
  [진행 팁] 이 장은 뒤처진 분들이 따라잡는 완충 시간입니다. 3분 또는 5분 타이머를 켜고 강사는 돌아다니며 도와주세요. 다 된 분이 많으면 기능 갤러리로 돌아가 기능 1개를 더 넣어 보게 합니다. 시간이 밀리면 이 장을 짧게 하고 바로 휴식으로 넘어가세요. 막힌 분을 도울 때는 마우스를 뺏지 말고 세 가지만 물어보세요: ① 폴더가 my-class-app인가? ② 화면 아래에 허락 질문이 떠 있나? ③ 빨간 글씨가 있나?`,
  detail: `<h3>5단계 중 어디서 막혔는지 먼저 찾기</h3>
<ol>
  <li><b>폴더 고르기</b> — 입력창 근처에 my-class-app이 보이나요?</li>
  <li><b>교과서 읽히기</b> — 수업 흐름 답이 나왔나요?</li>
  <li><b>코딩</b> — “public/index.html을 만들었다”는 말이 나왔나요?</li>
  <li><b>브라우저 확인</b> — 더블클릭으로 화면이 떴나요?</li>
  <li><b>다듬기</b> — 한 줄 고치고 F5를 눌렀나요?</li>
</ol>` + D_FOLDER + D_PERM + D_WAIT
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
        <div style="font-size:26px;font-weight:800;color:var(--sky)">휴식 후 · 50분</div>
        <div style="font-size:48px;font-weight:900;line-height:1.25;margin:8px 0 22px">★ <span style="color:var(--yellow)">내 교과 단원</span><br>만들기</div>
        <div style="font-size:28px;line-height:1.6">쉬는 동안 미리 해 두면 좋아요</div>
        <ul class="list check" style="margin-top:10px;gap:12px">
          <li style="color:#fff;font-size:27px">① textbook 속 <code>상태변화.md</code> <b style="color:var(--yellow)">빼기</b> (다른 곳으로 옮기기)</li>
          <li style="color:#fff;font-size:27px">② <b style="color:var(--yellow)">내 단원 자료</b> 넣기 — 교과서 PDF(필요한 쪽만)·사진·메모 · 한글 파일은 <b style="color:var(--yellow)">PDF로 저장</b>해서 · 없으면 practice-kit/samples에서 <b style="color:var(--yellow)">내 교과 이름의 파일</b>(예: 국어.md) 복사</li>
          <li style="color:#fff;font-size:27px">③ 클로드 코드에서 <b style="color:var(--yellow)">새 대화</b> (휴식 뒤 함께 해요)</li>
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
  휴식 뒤에는 오늘의 핵심, <b>선생님 교과의 단원 하나</b>를 직접 만드는 50분입니다. 쉬는 동안 ① textbook 폴더에서 과학 자료(상태변화.md)를 빼고 ② 가르치실 단원의 교과서 PDF·사진·메모를 넣어 두시면 바로 시작할 수 있습니다. 한글 파일은 PDF로 저장해서 넣어 주세요. ③ 새 대화 시작은 휴식 뒤에 함께 하겠습니다. 자료가 없으시면 practice-kit/samples 폴더에서 내 교과 이름의 파일(예: 국어.md)을 textbook 폴더로 복사하세요. 방법은 오른쪽 위 ‘📖 자세히 보기’에 있습니다.<br>
  노트북과 클로드 코드는 켜 둔 채로 쉬셔도 됩니다.<br>
  [진행 팁] ‘휴식 시작’을 누르면 화면 카운트다운과 떠 있는 타이머가 함께 시작되고 끝날 때 알림음이 납니다. 휴식 중에도 아직 화면을 못 띄운 분 2~3명을 먼저 도와 드리면 후반 실습이 훨씬 수월합니다. 휴대폰으로 교과서 사진을 찍어 오신다면 노트북으로 옮기는 방법(카톡 나와의 채팅 등)을 미리 안내하세요.`,
  detail: D_PDF
});
})();
