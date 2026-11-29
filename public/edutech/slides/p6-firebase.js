/* PART 6 · 파이어베이스 업로드 (25분) — 원본 29~35장 고도화 */
(function(){
const C = DECK.CONFIG;
const DEMO_URL = 'https://my-class-app-xxxx.web.app';

/* ---- 파트 전용 스타일 (한 번만 주입, p6- 접두어) ---- */
if(!document.getElementById('p6-style')){
  const st=document.createElement('style'); st.id='p6-style';
  st.textContent=`
  .p6-q{font-family:var(--mono);font-size:26px;line-height:1.45;color:#0b1633;background:#eef2fb;border-radius:14px;padding:16px 20px;font-weight:700}
  .p6-ko{font-size:27px;line-height:1.45;color:var(--ink-2)}
  .p6-opts{display:flex;flex-direction:column;gap:12px}
  .p6-opt{font:inherit;font-size:26px;font-weight:700;text-align:left;padding:12px 22px;border-radius:14px;border:3px solid var(--line);background:#fff;cursor:pointer;color:var(--ink);display:flex;gap:14px;align-items:center}
  .p6-opt:hover{border-color:var(--blue)}
  .p6-opt .k{font-family:var(--mono);color:var(--blue)}
  .p6-opt.bad{border-color:var(--red);background:var(--red-soft)}
  .p6-opt.soft{border-color:var(--orange);background:var(--orange-soft)}
  .p6-opt.good{border-color:var(--green);background:var(--green-soft)}
  .p6-fb{border-radius:16px;padding:18px 22px;font-size:26px;line-height:1.45;min-height:94px;display:flex;gap:16px;align-items:flex-start}
  .p6-fb.bad{background:var(--red-soft);border:2px solid #f7c3ca}
  .p6-fb.soft{background:var(--orange-soft);border:2px solid #ffd3bf}
  .p6-fb.good{background:var(--green-soft);border:2px solid #bfe9d4}
  .p6-fb.idle{background:#f5f7fc;border:2px dashed var(--line);color:var(--muted)}
  .p6-fb .e{font-size:36px;flex:none;line-height:1.1}
  .p6-prog{display:flex;gap:8px}
  .p6-prog i{flex:1;height:10px;border-radius:5px;background:var(--line)}
  .p6-prog i.on{background:var(--green)}.p6-prog i.cur{background:var(--orange)}
  .p6-welcome{margin-top:10px;background:#fff;border-radius:12px;border:2px solid #f7c3ca;padding:12px 16px;font-family:var(--font);font-size:20px;color:#333;line-height:1.35}
  .p6-welcome b{display:block;color:#039be5;font-size:24px}
  .p6-faqbtn{font:inherit;font-size:26px;font-weight:700;text-align:left;padding:13px 20px;border-radius:14px;border:2px solid var(--line);background:#fff;cursor:pointer;display:flex;gap:14px;align-items:center;color:var(--ink)}
  .p6-faqbtn:hover{border-color:var(--blue)}
  .p6-faqbtn.on{background:var(--navy);color:#fff;border-color:var(--navy)}
  .p6-faqbtn .e{font-size:30px;width:40px;text-align:center;flex:none}
  .p6-ans h3{font-size:36px;margin:0 0 16px;line-height:1.3}
  .p6-ans .why{font-size:26px;color:var(--muted);margin-bottom:16px}
  .p6-ans ol{margin:0;padding-left:36px;font-size:28px;line-height:1.5;display:flex;flex-direction:column;gap:10px}
  .p6-ans .cmdline{display:block;font-family:var(--mono);background:#0b1020;color:#7dd3fc;border-radius:12px;padding:12px 18px;font-size:26px;margin-top:8px;cursor:pointer}
  .p6-ans .cmdline:hover{outline:3px solid var(--sky)}
  .p6-url{font-family:var(--mono);font-size:29px;font-weight:800;color:var(--blue);word-break:break-all}
  .p6-hand{font-size:150px;line-height:1;cursor:pointer;user-select:none}
  `;
  document.head.appendChild(st);
}

/* ========== 1. 섹션 표지 ========== */
DECK.add({
  id:'p6-section', part:6, layout:'dark', raw:true, minutes:1,
  title:'파이어베이스에 내 수업자료 올리기',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="section-num">06</div>
    <div class="kicker" style="margin-top:20px">코딩 후 바로 업로드</div>
    <div class="section-title">파이어베이스(Firebase)에<br><span style="color:var(--yellow)">내 수업자료</span> 하나 올려보기</div>
    <div class="subtitle" style="font-size:34px;margin-top:28px">내 노트북에서만 보던 자료를 <b style="color:#fff">교실 전자칠판과 스마트폰 링크</b>로 바꿉니다</div>
  </div>`,
  notes:`자, 방금 만든 내 교과 단원 수업자료를 이제 <b>진짜 웹 주소</b>로 바꿔 보겠습니다.<br>
  지금은 선생님 노트북 안에만 있어서, 교실 전자칠판에서 쓰려면 USB로 옮기거나 메일로 보내야 하죠. 파이어베이스에 한 번 올려두면 <b>주소 하나로 어디서나</b> 열립니다. 학생들 스마트폰에서도요.<br>
  [진행 팁] 이 파트는 25분입니다. 설명 10분, 실습 10분, 문제 해결·축하 5분으로 생각하세요. 아직 5파트 결과물이 덜 된 분도 <b>지금 있는 그대로</b> 올려 보시게 하세요. 올리는 경험이 우선이고, 고친 뒤 다시 올리는 건 한 줄이면 됩니다.`
});

/* ========== 2. 왜 파이어베이스 ========== */
DECK.add({
  id:'p6-why', part:6, minutes:2,
  kicker:'PART 06 · 파이어베이스 업로드', title:'파이어베이스 호스팅, 왜 <em>교실에 딱</em> 맞을까요?',
  subtitle:'구글 계정만 있으면 몇 분 만에 나만의 수업 웹 주소가 생깁니다',
  html:`
  <div class="row fill" style="gap:44px">
    <div class="col" style="flex:1.35;justify-content:center;gap:16px">
      <div class="card top-blue" style="display:flex;gap:26px;align-items:center;padding:18px 30px">
        <div style="font-size:52px">🆓</div>
        <div><h3 style="margin:0 0 2px;font-size:34px">무료로 시작</h3><p style="font-size:26px;line-height:1.4">구글 계정으로 로그인 · 기본(Spark) 요금제는 <b>카드 등록 없이</b> 무료 — 수업자료 몇 개는 넉넉합니다</p></div>
      </div>
      <div class="card top-green" style="display:flex;gap:26px;align-items:center;padding:18px 30px">
        <div style="font-size:52px">🔒</div>
        <div><h3 style="margin:0 0 2px;font-size:34px">자동 HTTPS 주소</h3><p style="font-size:26px;line-height:1.4">보안 경고 없이 열려서 학생 스마트폰·전자칠판 어디서나 <b>바로 접속</b></p></div>
      </div>
      <div class="card top-orange" style="display:flex;gap:26px;align-items:center;padding:18px 30px">
        <div style="font-size:52px">⚡</div>
        <div><h3 style="margin:0 0 2px;font-size:34px">빠른 로딩 · 다시 올리기 한 줄</h3><p style="font-size:26px;line-height:1.4">전 세계 CDN으로 빠르게 뜨고, 고친 뒤엔 <code>firebase deploy</code> 한 줄이면 <b>같은 주소</b>가 갱신</p></div>
      </div>
      <div class="card navy" style="padding:18px 30px">
        <div style="font-size:24px;color:#9fb2ff;font-weight:800">발급되는 주소 모양</div>
        <div style="font-family:var(--mono);font-size:38px;font-weight:800;margin-top:2px">https://<span style="color:var(--yellow)">프로젝트ID</span>.web.app</div>
        <div style="font-size:24px;color:#c5d0f0;margin-top:4px">예) https://sajik-sci-light.web.app · <span style="color:#9fb2ff">.firebaseapp.com 주소로도 똑같이 열립니다</span></div>
      </div>
    </div>
    <div class="col center" style="flex:1">
      <img src="assets/img/firebase.jpg" alt="수업자료가 로켓처럼 웹으로 발사되는 그림" style="height:700px;max-width:100%;object-fit:contain;border-radius:26px;box-shadow:var(--shadow)">
    </div>
  </div>`,
  notes:`파이어베이스 호스팅은 구글이 제공하는 웹 호스팅 서비스입니다. 오늘 만든 것처럼 <b>HTML 파일로 된 수업자료</b>를 올리기에 가장 간편합니다.<br>
  세 가지만 기억하세요. 첫째, 구글 계정으로 <b>무료</b>로 시작합니다. 기본 요금제는 카드 등록이 필요 없어요. 둘째, 주소가 자동으로 <b>https</b>라서 학생 폰에서도 경고 없이 열립니다. 셋째, 고친 뒤에는 한 줄로 다시 올리면 <b>같은 주소</b>가 새 내용으로 바뀝니다.<br>
  주소는 '프로젝트ID 점 web 점 app' 모양입니다. 그래서 프로젝트 ID를 무엇으로 정하느냐가 곧 내 수업 주소가 됩니다.<br>
  [진행 팁] "프로젝트 ID = 주소"라는 점을 강조해 두면 다음 실습에서 프로젝트 만들 때 이름을 신중히 짓습니다. 학생 개인정보(이름·사진)는 올리지 않는다는 점도 한마디 덧붙이세요 — 주소를 아는 누구나 볼 수 있는 공개 웹입니다.`
});

/* ========== 3. 원리 4줄 ========== */
DECK.add({
  id:'p6-four', part:6, minutes:2,
  kicker:'PART 06 · 원리 이해', title:'올리는 원리는 <em>딱 4줄</em>이면 끝납니다',
  subtitle:'1~3번은 처음 한 번만 — 다음부터는 마지막 한 줄이면 됩니다',
  html:`
  <div class="grid-2 fill" style="grid-auto-rows:1fr;gap:24px">
    <div class="step frag"><div class="num">1</div><div><h3>설치 <span class="badge">컴퓨터당 1회</span></h3><p style="margin-bottom:10px">Node.js가 깔린 컴퓨터에 파이어베이스 도구를 설치</p><code style="font-size:28px">npm install -g firebase-tools</code></div></div>
    <div class="step frag"><div class="num">2</div><div><h3>로그인 <span class="badge">컴퓨터당 1회</span></h3><p style="margin-bottom:10px">브라우저가 열리면 내 구글 계정 클릭 → 허용</p><code style="font-size:28px">firebase login</code></div></div>
    <div class="step frag"><div class="num">3</div><div><h3>연결 <span class="badge">폴더당 1회</span></h3><p style="margin-bottom:10px">프로젝트 선택 + 공개 폴더 <b>public</b> 지정</p><code style="font-size:28px">firebase init hosting</code></div></div>
    <div class="step frag" style="border:3px solid var(--orange)"><div class="num" style="background:var(--orange)">4</div><div><h3>업로드! <span class="badge orange">고칠 때마다</span></h3><p style="margin-bottom:10px"><b>Hosting URL</b>이 출력되면 완료</p><code style="font-size:28px">firebase deploy</code></div></div>
  </div>
  <div class="callout blue frag"><span class="ci">💡</span><div>이 4줄을 <b>외울 필요는 없습니다.</b> 다음 장처럼 클로드 코드에게 시키면 되고, 선생님은 <b>원리만</b> 알고 계시면 막혔을 때 덜 당황합니다.</div></div>`,
  notes:`공식 문서에 나온 파이어베이스 호스팅 순서는 이 네 줄입니다. → 키로 하나씩 보여 드릴게요.<br>
  1번 설치는 컴퓨터마다 한 번, Node.js라는 프로그램이 먼저 깔려 있어야 합니다. 2번 로그인도 컴퓨터마다 한 번. 3번 연결은 수업자료 폴더마다 한 번입니다. 그리고 <b>4번 deploy</b>가 실제로 올리는 명령이에요. 앞으로 자료를 고칠 때마다 쓰는 건 이 4번 한 줄뿐입니다.<br>
  [진행 팁] 네 줄을 다 보여 준 뒤 "이건 외우는 게 아니라 지도처럼 보시는 것"이라고 말하고 넘어가세요. 3번 init 단계에서 나오는 질문은 잠시 뒤 연습기로 직접 눌러 봅니다.`
});

/* ========== 4. 클로드 코드에게 시키기 ========== */
DECK.add({
  id:'p6-prompt', part:6, minutes:2,
  kicker:'PART 06 · 명령어 외우지 마세요', title:'클로드 코드에게 <em>“올려 줘”</em> 한 번이면 됩니다',
  subtitle:'선생님 할 일은 프로젝트 ID 알려주기와 구글 로그인 클릭 — 나머지는 클로드 코드가',
  html:`
  <div class="row fill" style="gap:36px">
    <div class="col" style="flex:1.3">
      <div class="prompt" data-label="📋 클로드 코드에 붙여 넣기 · 업로드 요청">지금 폴더의 수업자료를 파이어베이스 호스팅에 배포해줘.
프로젝트 ID는 <code>여기에-내-프로젝트ID</code> 야.
index.html 은 public 폴더에 두고, 단계별로 설명하면서 진행해줘.
로그인이 필요하면 내가 직접 칠 명령을 알려줘.
끝나면 Hosting URL 을 알려줘.</div>
      <div class="callout"><span class="ci">🙋</span><div><b>선생님 할 일 2가지</b> — ① 콘솔에서 만든 <b>프로젝트 ID</b>를 위 칸에 바꿔 넣기 ② 브라우저 로그인 창에서 <b>내 구글 계정 클릭 → 허용</b></div></div>
    </div>
    <div class="col" style="flex:1">
      <div class="card navy" style="flex:1">
        <div style="font-size:26px;color:#9fb2ff;font-weight:800;margin-bottom:18px">클로드 코드가 대신 하는 일</div>
        <ul class="list check">
          <li style="color:#fff"><b style="color:var(--yellow)">도구 점검</b> — Node.js·firebase-tools 설치 확인</li>
          <li style="color:#fff"><b style="color:var(--yellow)">설정 파일</b> — <code>firebase.json</code>·<code>.firebaserc</code> 작성, index.html을 public으로</li>
          <li style="color:#fff"><b style="color:var(--yellow)">업로드</b> — <code>firebase deploy</code> 실행 후 주소 알려 줌</li>
        </ul>
      </div>
      <div class="callout blue" style="font-size:26px"><span class="ci">🔐</span><div>명령 실행 전 <b>“허용할까요?”</b>를 물어보면 내용을 읽고 허용하세요. 로그인처럼 <b>대화형 명령</b>은 터미널에 직접 치라고 안내할 수 있습니다.</div></div>
    </div>
  </div>`,
  notes:`명령어 철자를 외우실 필요는 전혀 없습니다. 클로드 코드에게 이 문장을 그대로 붙여 넣고, 가운데 <b>프로젝트 ID만 내 것으로</b> 바꾸면 됩니다.<br>
  클로드 코드는 보통 init 질문에 일일이 답하는 대신 <b>firebase.json, .firebaserc 같은 설정 파일을 직접 만들어서</b> 바로 deploy 합니다. 그래서 대부분은 질문을 보실 일이 없어요.<br>
  다만 <b>firebase login</b>은 브라우저 창에서 사람이 직접 계정을 눌러야 하는 대화형 명령이라, 클로드 코드가 "터미널에서 이 명령을 직접 쳐 주세요"라고 안내할 수 있습니다. 그때는 터미널(PowerShell)을 열어 그대로 치시면 됩니다.<br>
  [진행 팁] 복사 버튼을 눌러 보여 주고, <b>프로젝트 ID 부분을 지우고 내 것으로 바꾸는 장면</b>을 강사 화면에서 시연하세요. 명령 실행 허용 질문이 뜨면 "읽어 보고 허용"이 원칙이라고 짚어 주세요.`
});

/* ========== 5. firebase init 질문 연습기 ========== */
const INIT_Q = [
  { pre:['<span class="cmd">PS C:\\Users\\teacher\\Desktop\\my-class-app&gt;</span> firebase init','','<span class="warn" style="font-weight:800">  🔥 FIREBASE</span>','<span class="dim">  You\'re about to initialize a Firebase project in this directory:</span>','<span class="dim">  C:\\Users\\teacher\\Desktop\\my-class-app</span>',''],
    q:'? Are you ready to proceed? (Y/n)', ko:'이 폴더에서 파이어베이스 설정을 시작할까요?', ans:'Yes',
    opts:[ {t:'<span class="k">Y</span> 예, 시작', ok:1, fb:'좋아요. 이제 진짜 질문이 시작됩니다.'},
           {t:'<span class="k">n</span> 아니요', fb:'바로 <b>취소(Aborted)</b>됩니다. 명령을 처음부터 다시 쳐야 해요.'} ] },
  { pre:[], q:'? Which Firebase features do you want to set up for this directory?', ko:'어떤 기능을 쓸까요? <span style="font-size:23px">(스페이스바로 체크 → 엔터 · <code>firebase init hosting</code>으로 치면 이 질문은 건너뜀)</span>', ans:'Hosting',
    opts:[ {t:'Firestore', fb:'Firestore는 <b>데이터베이스</b>입니다. HTML 수업자료를 올리는 데는 필요 없어요.'},
           {t:'Functions', fb:'Functions는 <b>서버 코드</b> 실행용이고 종량제(Blaze) 요금제 등록이 필요합니다.'},
           {t:'App Hosting', fb:'가장 많이 헷갈리는 함정! App Hosting은 <b>서버형 앱</b>용이고 <b>Blaze(카드 등록)</b> 요금제가 필요해요.'},
           {t:'Hosting: Configure files for Firebase Hosting …', ok:1, fb:'정답! 우리 수업자료는 그냥 <b>Hosting</b>입니다.'} ] },
  { pre:['','<span class="ok">=== Project Setup</span>'], q:'? Please select an option:', ko:'어느 파이어베이스 프로젝트에 연결할까요?', ans:'Use an existing project',
    opts:[ {t:'Use an existing project', ok:1, fb:'정답! <b>콘솔에서 미리 만든 프로젝트</b>를 목록에서 고르면 됩니다.'},
           {t:'Create a new project', soft:1, fb:'가능은 하지만 <b>프로젝트 ID 중복·약관 미동의</b>면 여기서 오류가 납니다. <b>콘솔에서 미리 만들고 → 기존 프로젝트 사용</b>이 안전해요.'},
           {t:'Don\'t set up a default project', fb:'연결을 안 하면 deploy 때 <b>“어느 프로젝트에 올릴지 모른다”</b>는 오류가 납니다.'} ] },
  { pre:['<span class="dim">? Select a default Firebase project for this directory:</span> <span class="cmd">my-class-app-xxxx (my-class-app)</span>','','<span class="ok">=== Hosting Setup</span>','<span class="dim">Your public directory is the folder that will contain Hosting assets…</span>'],
    q:'? What do you want to use as your public directory? (public)', ko:'인터넷에 공개할 폴더 이름은? (내 index.html이 들어 있는 폴더)', ans:'public',
    opts:[ {t:'<span class="k">public</span> (그냥 엔터)', ok:1, fb:'정답! 기본값이 public이라 <b>엔터만</b> 쳐도 됩니다. 내 index.html이 public 안에 있어야 해요.'},
           {t:'<span class="k">.</span> (지금 폴더 전체)', fb:'폴더 안의 <b>모든 파일</b>(교과서 PDF, 메모, 설정 파일)이 인터넷에 공개됩니다. 위험해요!'},
           {t:'<span class="k">dist</span>', fb:'없는 폴더가 새로 생기고 그 안의 <b>기본 안내 화면</b>이 올라갑니다. 내 자료는 public에 있어요.'} ] },
  { pre:[], q:'? Configure as a single-page app (rewrite all urls to /index.html)? (y/N)', ko:'모든 주소를 index.html 한 장으로 돌릴까요? (단일 페이지 앱 설정)', ans:'No',
    opts:[ {t:'<span class="k">N</span> 아니요', ok:1, fb:'정답! 오늘 수업자료는 평범한 웹페이지라 <b>N</b>입니다.'},
           {t:'<span class="k">y</span> 예', fb:'틀린 주소도 전부 첫 화면으로 돌아가고 404 안내 페이지도 안 만들어집니다. 페이지가 여러 장인 자료에서 <b>헷갈리는 원인</b>이 돼요.'} ] },
  { pre:[], q:'? Set up automatic builds and deploys with GitHub? (y/N)', ko:'GitHub와 연결해 자동 배포를 설정할까요?', ans:'No',
    opts:[ {t:'<span class="k">N</span> 아니요', ok:1, fb:'정답! 오늘은 <b>deploy 한 줄</b>로 충분합니다.'},
           {t:'<span class="k">y</span> 예', fb:'GitHub 로그인 → 저장소 선택 → 권한·비밀키 설정이 <b>줄줄이</b> 이어집니다. 개발자용이에요.'} ] },
  { pre:[], q:'? File public/index.html already exists. Overwrite? (y/N)', ko:'public/index.html 이 이미 있네요. 덮어쓸까요?', ans:'No', danger:1,
    opts:[ {t:'<span class="k">N</span> 아니요 — 내 파일 지키기', ok:1, fb:'정답!! 가장 중요한 질문이었습니다. <b>내가 만든 수업자료가 그대로</b> 남습니다.'},
           {t:'<span class="k">y</span> 예', fb:'<b>내가 만든 수업자료가 파이어베이스 기본 화면으로 덮어써집니다!</b> 이대로 올리면 아래 화면만 떠요.<div class="p6-welcome"><b>Welcome</b>Firebase Hosting Setup Complete<br><span style="color:#888">You\'re seeing this because you\'ve successfully setup Firebase Hosting…</span></div>'} ] }
];
const INIT_END = ['<span class="ok">✔  Skipping write of public/index.html</span>','<span class="ok">✔  Wrote public/404.html</span>','','<span class="dim">i  Writing configuration info to firebase.json...</span>','<span class="dim">i  Writing project information to .firebaserc...</span>','','<span class="ok">✔  Firebase initialization complete!</span>'];

DECK.add({
  id:'p6-init', part:6, minutes:3,
  kicker:'PART 06 · 눌러 보는 연습기', title:'<code style="font-size:.85em">firebase init</code> 질문, 미리 <em>답해 보기</em>',
  subtitle:'영어 질문 7개 — 틀리면 무슨 일이 생기는지 바로 보여 드립니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="term" style="flex:1.05;min-width:0">
      <div class="term-bar"><i></i><i></i><i></i>&nbsp;Windows PowerShell — firebase init</div>
      <div class="term-body" id="p6-initLog" style="font-size:22px;line-height:1.5"></div>
    </div>
    <div class="col" style="flex:1;min-width:0;gap:16px">
      <div class="row" style="align-items:center;gap:16px"><span class="badge dark" id="p6-initStep">질문 1 / 7</span><div class="p6-prog fill" id="p6-initProg" style="align-self:center"></div><button class="btn ghost sm" id="p6-initReset">↺ 처음부터</button></div>
      <div class="p6-q" id="p6-initQ"></div>
      <div class="p6-ko" id="p6-initKo"></div>
      <div class="p6-opts" id="p6-initOpts"></div>
      <div class="p6-fb idle" id="p6-initFb"><span class="e">👆</span><div>답을 눌러 보세요. 틀려도 괜찮아요 — 결과를 보여 드립니다.</div></div>
    </div>
  </div>`,
  mount(el, api){
    const log=el.querySelector('#p6-initLog'), qEl=el.querySelector('#p6-initQ'), koEl=el.querySelector('#p6-initKo'),
          optsEl=el.querySelector('#p6-initOpts'), fb=el.querySelector('#p6-initFb'), stepEl=el.querySelector('#p6-initStep'), prog=el.querySelector('#p6-initProg');
    let i=0, firstTry=0, tried=false;
    const add=lines=>{ lines.forEach(l=>{ const d=document.createElement('div'); d.innerHTML=l||'&nbsp;'; log.appendChild(d); }); log.scrollTop=log.scrollHeight; };
    const setFb=(cls,emoji,html)=>{ fb.className='p6-fb '+cls; fb.innerHTML=`<span class="e">${emoji}</span><div>${html}</div>`; };
    function drawProg(){ prog.innerHTML=INIT_Q.map((_,k)=>`<i class="${k<i?'on':k===i?'cur':''}"></i>`).join(''); }
    function show(){
      drawProg();
      if(i>=INIT_Q.length){
        add(INIT_END);
        stepEl.textContent='완료!';
        qEl.innerHTML='✔ Firebase initialization complete!';
        koEl.innerHTML=`설정 끝! 이제 <code>firebase deploy</code> 한 줄이면 올라갑니다.`;
        optsEl.innerHTML='';
        setFb('good','🎉',`7문항 중 <b>${firstTry}문항</b>을 한 번에 맞혔습니다. 기억할 것: <b>Hosting · public · N · N · N(덮어쓰기 금지!)</b>`);
        api.beep(); return;
      }
      const Q=INIT_Q[i]; tried=false;
      add(Q.pre);
      stepEl.textContent=`질문 ${i+1} / ${INIT_Q.length}`;
      qEl.textContent=Q.q; qEl.style.outline=Q.danger?'4px solid var(--red)':'';
      koEl.innerHTML=(Q.danger?'<b class="c-red">⚠ 가장 중요한 질문! </b>':'')+Q.ko;
      optsEl.innerHTML=Q.opts.map((o,k)=>`<button class="p6-opt" data-k="${k}">${o.t}</button>`).join('');
      optsEl.querySelectorAll('.p6-opt').forEach(b=>b.onclick=()=>answer(+b.dataset.k,b));
    }
    function answer(k,b){
      const Q=INIT_Q[i], o=Q.opts[k];
      if(o.ok){
        if(!tried) firstTry++;
        b.classList.add('good');
        setFb('good','✅',o.fb);
        add([`<span class="dim">${Q.q.replace(/\s*\((Y\/n|y\/N|public)\)$/,'')}</span> <span class="cmd">${Q.ans}</span>`]);
        optsEl.querySelectorAll('.p6-opt').forEach(x=>x.disabled=true);
        i++; setTimeout(()=>{ if(el.classList.contains('active')) show(); },1300);
      }else{
        tried=true;
        b.classList.add(o.soft?'soft':'bad');
        setFb(o.soft?'soft':'bad', o.soft?'🤔':'💥', o.fb+' <b>다른 답을 골라 보세요.</b>');
      }
    }
    function reset(){ i=0; firstTry=0; log.innerHTML=''; setFb('idle','👆','답을 눌러 보세요. 틀려도 괜찮아요 — 결과를 보여 드립니다.'); show(); }
    el.querySelector('#p6-initReset').onclick=reset;
    reset();
  },
  notes:`클로드 코드가 보통은 알아서 처리하지만, 직접 <code>firebase init</code>을 치시거나 클로드 코드가 "이 질문에 어떻게 답할까요?"라고 물어볼 때를 대비해 <b>질문 7개를 미리 눌러 보겠습니다.</b> 틀린 답을 누르면 무슨 일이 생기는지 보여 줍니다.<br>
  ① 시작할까요 → Y. ② 기능은 <b>Hosting</b> — App Hosting과 헷갈리지 마세요, 그건 카드 등록이 필요한 서버형입니다. ③ 프로젝트는 <b>콘솔에서 미리 만든 것 사용</b>. ④ 공개 폴더는 <b>public</b>, 엔터만 치면 됩니다. ⑤ 단일 페이지 앱? <b>N</b>. ⑥ GitHub 자동 배포? <b>N</b>.<br>
  ⑦ 그리고 제일 중요한 질문, <b>"index.html이 이미 있는데 덮어쓸까요?" — 반드시 N</b>입니다. 여기서 Y를 누르면 오늘 만든 수업자료가 파이어베이스 기본 환영 화면으로 바뀌어 버립니다. 현장에서 가장 많이 나오는 사고예요.<br>
  [진행 팁] 선생님들께 "몇 번이요?" 하고 묻고 다수결로 누르세요. 일부러 ⑦에서 y를 한 번 눌러 기본 화면이 뜨는 결과를 보여 주면 기억에 오래 남습니다. ↺ 버튼으로 처음부터 다시 할 수 있습니다.`
});

/* ========== 6. 배포 터미널 시뮬레이션 ========== */
DECK.add({
  id:'p6-deploy', part:6, minutes:2,
  kicker:'PART 06 · 업로드 미리 보기', title:'<code style="font-size:.85em">firebase deploy</code> 하면 <em>이렇게</em> 뜹니다',
  subtitle:'마지막 줄의 Hosting URL — 그게 바로 내 수업 주소입니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="term" style="flex:1.55;min-width:0">
      <div class="term-bar"><i></i><i></i><i></i>&nbsp;Windows PowerShell — firebase deploy</div>
      <div class="term-body" id="p6-depLog" style="font-size:23px;line-height:1.5"></div>
    </div>
    <div class="col" style="flex:1;min-width:0">
      <button class="btn orange" id="p6-depPlay" style="font-size:32px;padding:24px">▶ 업로드 재생</button>
      <div class="card" style="padding:26px 30px">
        <h4>내 수업 주소</h4>
        <div class="p6-url" id="p6-depUrl" style="color:#b9c2da">https://…web.app</div>
        <button class="btn green" id="p6-depQR" disabled style="margin-top:18px;width:100%;opacity:.4">▦ QR로 교실에 나누기</button>
      </div>
      <div class="card soft" style="padding:22px 28px;font-size:26px">
        <b>✔ Deploy complete!</b> 가 보이면 성공.<br>고친 뒤 다시 deploy → <b>같은 주소</b>가 새 내용으로 바뀝니다.
      </div>
    </div>
  </div>`,
  mount(el, api){
    const log=el.querySelector('#p6-depLog'), play=el.querySelector('#p6-depPlay'), urlEl=el.querySelector('#p6-depUrl'), qrB=el.querySelector('#p6-depQR');
    const P='my-class-app-xxxx';
    const L=[
      [400,'<span class="dim">i  deploying hosting</span>'],
      [500,`<span class="dim">i  hosting[${P}]: beginning deploy...</span>`],
      [700,`<span class="dim">i  hosting[${P}]: found 3 files in public</span>`],
      [1200,`<span class="ok">✔  hosting[${P}]: file upload complete</span>`],
      [500,`<span class="dim">i  hosting[${P}]: finalizing version...</span>`],
      [600,`<span class="ok">✔  hosting[${P}]: version finalized</span>`],
      [400,`<span class="dim">i  hosting[${P}]: releasing new version...</span>`],
      [700,`<span class="ok">✔  hosting[${P}]: release complete</span>`],
      [400,''],
      [300,'<span class="ok" style="font-weight:800">✔  Deploy complete!</span>'],
      [300,''],
      [300,`<span class="dim">Project Console: https://console.firebase.google.com/project/${P}/overview</span>`],
      [500,`Hosting URL: <span class="cmd" style="font-weight:800;text-decoration:underline">${DEMO_URL}</span>`]
    ];
    let timers=[];
    const clear=()=>{ timers.forEach(clearTimeout); timers=[]; };
    const line=h=>{ const d=document.createElement('div'); d.innerHTML=h||'&nbsp;'; log.appendChild(d); log.scrollTop=log.scrollHeight; return d; };
    function init(){
      clear(); log.innerHTML='';
      line('<span class="cmd">PS C:\\Users\\teacher\\Desktop\\my-class-app&gt;</span> <span id="p6-typed"></span><span class="dim">▍</span>');
      urlEl.textContent='https://…web.app'; urlEl.style.color='#b9c2da';
      qrB.disabled=true; qrB.style.opacity=.4; play.textContent='▶ 업로드 재생';
    }
    function run(){
      init(); play.textContent='⏳ 올리는 중…';
      const cmd='firebase deploy', typed=log.querySelector('#p6-typed'); let t=0;
      for(let k=1;k<=cmd.length;k++){ t+=70; timers.push(setTimeout(()=>typed.textContent=cmd.slice(0,k),t)); }
      t+=400;
      timers.push(setTimeout(()=>{ typed.nextSibling && typed.nextSibling.remove(); line(''); line(`<span class="ok">=== Deploying to '${P}'...</span>`); line(''); },t));
      L.forEach(([d,h])=>{ t+=d; timers.push(setTimeout(()=>line(h),t)); });
      timers.push(setTimeout(()=>{
        urlEl.textContent=DEMO_URL; urlEl.style.color='';
        qrB.disabled=false; qrB.style.opacity=1; play.textContent='↺ 다시 재생'; api.beep();
      },t+200));
    }
    play.onclick=run;
    qrB.onclick=()=>api.qr(DEMO_URL);
    init();
    return clear;
  },
  notes:`실제로 deploy를 하면 터미널에 이런 글자가 올라갑니다. ▶ 재생을 눌러 보겠습니다.<br>
  파일을 찾고, 올리고, 버전을 확정하고, 공개하는 순서예요. 마지막에 <b>Deploy complete!</b>와 함께 <b>Hosting URL</b>이 나오면 성공입니다. 이 주소를 Ctrl 누른 채 클릭하면 바로 열립니다.<br>
  그리고 이 주소를 학생들에게 어떻게 나눠 줄까요? 길게 받아 적게 할 필요 없이, <b>QR 코드</b>로 띄우면 됩니다. [QR 버튼 클릭] 스마트폰 카메라로 비추면 바로 열리죠.<br>
  [진행 팁] 이 QR은 <b>예시 주소</b>라 실제로 열리지는 않습니다. 실제 주소가 생기면 아래 툴바의 ▦ 버튼(단축키 Q)에 붙여 넣어 같은 방법으로 띄우시면 된다고 안내하세요.`
});

/* ========== 7. 함께 실습 2 ========== */
DECK.add({
  id:'p6-lab', part:6, minutes:7,
  kicker:'PART 06 · 함께 실습 2', title:'[함께 실습 2] 내 수업자료 <em>첫 업로드</em>',
  subtitle:'방금 만든 내 교과 단원이 진짜 웹 주소로 열리는 순간입니다',
  html:`
  <div class="row fill" style="gap:32px">
    <div class="steps fill" style="grid-template-rows:repeat(4,1fr);gap:18px;flex:1.6">
      <div class="step" style="padding:20px 28px"><div class="num">1</div><div><h3>콘솔에서 프로젝트 만들기</h3><p><code>console.firebase.google.com</code> → <b>프로젝트 만들기</b> → 이름 입력. 아래 회색 <b>프로젝트 ID = 내 주소</b> (애널리틱스는 꺼도 됨)</p></div></div>
      <div class="step" style="padding:20px 28px"><div class="num">2</div><div><h3>클로드 코드에게 업로드 요청</h3><p>앞 장의 프롬프트 복사 → <b>프로젝트 ID만 바꿔서</b> 붙여 넣기 → 실행 허용</p></div></div>
      <div class="step" style="padding:20px 28px"><div class="num">3</div><div><h3>구글 로그인 · 주소 확인</h3><p>로그인 창에서 내 계정 클릭 → 허용. 터미널에 뜬 <b>Hosting URL</b>을 클릭</p></div></div>
      <div class="step" style="padding:20px 28px;border:3px solid var(--orange)"><div class="num" style="background:var(--orange)">4</div><div><h3>교실 테스트</h3><p>툴바 <b>▦ QR</b>에 내 주소를 넣고 <b>내 스마트폰</b>으로 찍어서 열어 보기</p></div></div>
    </div>
    <div class="col" style="flex:1">
      <div class="card navy center" style="flex:1;flex-direction:column;text-align:center;gap:16px">
        <div style="font-size:84px">🚀</div>
        <div class="big" style="color:#fff">1호 작품 출시</div>
        <div style="font-size:27px;color:#c5d0f0">스마트폰에서 열리면<br>오늘 마중물 미션 <b style="color:var(--yellow)">대성공!</b></div>
        <button class="btn orange" id="p6-labTimer" style="margin-top:10px">⏱ 실습 10분 시작</button>
      </div>
      <div class="callout red" style="font-size:26px;padding:18px 24px"><span class="ci">🧑‍🏫</span><div>막히면 <b>빨간 화면 그대로 복사</b>해서 클로드 코드에 붙여 넣기 → 그래도 안 되면 손!</div></div>
    </div>
  </div>`,
  mount(el, api){
    el.querySelector('#p6-labTimer').onclick=()=>{ api.timer(10); api.toast('실습 10분 타이머를 시작했습니다'); };
  },
  notes:`자, 이제 다 같이 내 수업자료를 올려 보겠습니다. 네 단계입니다.<br>
  ① 크롬에서 <b>console.firebase.google.com</b>에 들어가 '프로젝트 만들기'를 누르고 이름을 넣습니다. 이름 아래 작게 나오는 <b>프로젝트 ID가 곧 주소</b>입니다. 연필 아이콘으로 바꿀 수 있어요. 예: sajik-kor-poem 처럼 영어 소문자와 하이픈으로. 애널리틱스는 꺼도 됩니다.<br>
  ② 앞 장의 업로드 프롬프트를 복사해 프로젝트 ID만 바꿔 클로드 코드에 붙여 넣습니다.<br>
  ③ 로그인 창이 뜨면 방금 콘솔에서 쓴 <b>같은 구글 계정</b>을 고르고 허용합니다. 터미널에 Hosting URL이 뜨면 클릭!<br>
  ④ 툴바의 QR 버튼에 내 주소를 붙여 넣고 스마트폰으로 찍어 보세요.<br>
  [진행 팁] 여기서 <b>10분 타이머</b>를 누르세요. 순회하며 가장 흔한 막힘 세 가지를 확인합니다: (a) 콘솔 계정과 로그인 계정이 다름, (b) index.html이 public 밖에 있음, (c) 학교 계정이라 콘솔이 막힘 → 개인 Gmail 권장. 다음 장 FAQ를 띄워 두고 순회하셔도 좋습니다. 먼저 끝난 분은 옆 선생님 도와주기를 부탁하세요.`
});

/* ========== 8. 체크포인트 ========== */
DECK.add({
  id:'p6-check', part:6, minutes:2,
  kicker:'PART 06 · 체크포인트', title:'📱 내 스마트폰에서 열렸으면 <em>손!</em>',
  subtitle:'열린 분은 손을 들고, 옆 선생님 화면도 한 번 열어 봐 주세요',
  html:`
  <div class="row fill" style="gap:36px">
    <div class="card center" style="flex:1.2;flex-direction:column;gap:12px;text-align:center">
      <div class="p6-hand" id="p6-hand" title="누르면 +1">🙋</div>
      <div class="huge c-blue" id="p6-handN">0</div>
      <div style="font-size:26px" class="muted">손 든 선생님 수 · 손 그림을 누르면 +1</div>
      <div class="row" style="gap:12px;margin-top:10px">
        <button class="btn sm ghost" id="p6-handM">−1</button><button class="btn sm ghost" id="p6-handZ">0으로</button>
      </div>
    </div>
    <div class="col" style="flex:1">
      <div class="card green" style="padding:26px 30px">
        <h3>✅ 열렸어요</h3><p>주소를 <b>메신저로 강사에게</b> 보내 주세요 (마지막 갤러리 워크에서 QR로 띄웁니다)</p>
      </div>
      <div class="card orange" style="padding:26px 30px">
        <h3>🤔 아직이에요</h3><p>다음 장 <b>문제 해결 카드</b>에서 내 증상을 찾아 보세요</p>
      </div>
      <div class="row" style="gap:14px">
        <button class="btn" id="p6-t3" style="flex:1">⏱ 3분 더</button>
        <button class="btn ghost" id="p6-t5" style="flex:1">⏱ 5분 더</button>
      </div>
    </div>
  </div>`,
  mount(el, api){
    let n=api.store.get('p6-hands',0);
    const nEl=el.querySelector('#p6-handN');
    const set=v=>{ n=Math.max(0,v); nEl.textContent=n; api.store.set('p6-hands',n); };
    set(n);
    el.querySelector('#p6-hand').onclick=()=>{ set(n+1); if(n%5===0) api.beep(); };
    el.querySelector('#p6-handM').onclick=()=>set(n-1);
    el.querySelector('#p6-handZ').onclick=()=>set(0);
    el.querySelector('#p6-t3').onclick=()=>api.timer(3);
    el.querySelector('#p6-t5').onclick=()=>api.timer(5);
  },
  notes:`자, 체크포인트입니다. <b>내 스마트폰에서 내 수업자료가 열린 분, 손 들어 주세요!</b> [손 그림을 눌러 인원 세기]<br>
  열리신 분은 박수 한 번 받으시고요, 그 주소를 메신저로 저에게 보내 주세요. 마지막에 몇 분 작품을 전자칠판에 QR로 띄워 함께 구경하겠습니다.<br>
  아직인 분은 괜찮습니다. 다음 장에 자주 막히는 증상과 해결법을 모아 두었어요.<br>
  [진행 팁] 절반 이상 손을 들면 다음 장(FAQ)으로 넘어가고, 그렇지 않으면 '3분 더' 타이머를 누르고 순회하세요. 먼저 성공한 분을 '도우미'로 지정해 옆자리를 돕게 하면 속도가 빨라집니다.`
});

/* ========== 9. 문제 해결 FAQ ========== */
const FAQ = [
  { e:'🏠', t:'기본 Firebase 안내 화면만 떠요', why:'init 때 index.html을 덮어썼거나(Y), 내 파일이 public 폴더 밖에 있어요.',
    fix:['내 index.html이 <b>public 폴더 안</b>에 있는지 확인 (탐색기에서 열어 보기)','덮어썼다면 클로드 코드에게: <b>“public/index.html 을 내가 만든 수업자료로 되돌려줘”</b>','다시 올리기<span class="cmdline" data-c="firebase deploy">firebase deploy</span>'] },
  { e:'🔄', t:'고쳤는데 웹에 안 바뀌어요', why:'파일만 고치고 다시 올리지 않았거나, 브라우저가 옛 화면을 기억(캐시)하고 있어요.',
    fix:['고친 뒤에는 꼭 다시 올리기<span class="cmdline" data-c="firebase deploy">firebase deploy</span>','브라우저에서 <b>Ctrl + F5</b> (강력 새로고침) · 스마트폰은 새로고침 또는 시크릿 창','1~2분 기다린 뒤 다시 열기'] },
  { e:'❓', t:'‘firebase’ 명령을 찾을 수 없대요', why:'Node.js 또는 firebase-tools가 설치되지 않았거나, 설치 후 터미널을 다시 열지 않았어요.',
    fix:['<b>nodejs.org</b>에서 LTS 버전 설치 (이미 있으면 생략)','터미널(또는 클로드 앱)을 <b>완전히 닫았다 다시</b> 열기','도구 설치<span class="cmdline" data-c="npm install -g firebase-tools">npm install -g firebase-tools</span>'] },
  { e:'🚫', t:'로그인 창이 안 떠요 (학교망)', why:'학교 방화벽·보안 프로그램이 로그인용 로컬 주소(localhost)를 막는 경우가 있어요.',
    fix:['터미널에 아래 명령 입력<span class="cmdline" data-c="firebase login --no-localhost">firebase login --no-localhost</span>','나오는 주소를 브라우저에서 열어 로그인 → 받은 <b>인증 코드</b>를 터미널에 붙여 넣기','그래도 안 되면 휴대폰 핫스팟으로 잠깐 연결'] },
  { e:'🏷️', t:'프로젝트 ID가 이미 있대요', why:'프로젝트 ID는 전 세계에서 하나뿐이라 흔한 이름은 이미 누군가 쓰고 있어요.',
    fix:['학교·교과·단원을 섞어 고유하게: <b>sajik-sci-light-2026</b>','콘솔이 뒤에 붙여 주는 숫자를 그대로 써도 OK','<b>프로젝트 ID는 나중에 못 바꿉니다</b> — 만들 때 확인!'] },
  { e:'🔗', t:'주소가 너무 길어요', why:'학생들이 받아 적다 보면 오타가 나기 쉬워요.',
    fix:['덱 아래 툴바 <b>▦ QR</b>(단축키 Q)에 주소를 붙여 넣어 전자칠판에 띄우기','클로드 코드에게: <b>“이 주소 QR코드를 화면 구석에 넣어줘”</b>','학급 메신저·클래스룸에 링크로 올리기'] },
  { e:'🛑', t:'PowerShell “스크립트를 실행할 수 없습니다”', why:'윈도우 보안 설정(실행 정책)이 npm으로 설치한 firebase.ps1 실행을 막는 거예요.',
    fix:['가장 쉬운 길: <b>명령 프롬프트(cmd)</b>를 열어 같은 명령 실행','또는 PowerShell에서 <b>내 계정에만</b> 로컬 스크립트 허용 (관리자 권한 불필요)<span class="cmdline" data-c="Set-ExecutionPolicy -Scope CurrentUser RemoteSigned">Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</span>','RemoteSigned = 내 PC 스크립트는 허용, 인터넷에서 받은 건 서명 필요'] },
  { e:'🏫', t:'학교 계정으로 콘솔이 안 열려요', why:'학교 Google Workspace는 관리자가 Firebase 사용을 막아 둔 경우가 많아요.',
    fix:['<b>개인 Gmail 계정</b>으로 콘솔 접속 후 프로젝트 만들기','터미널 로그인도 <b>같은 개인 계정</b>으로 (다른 계정이면 로그아웃)<span class="cmdline" data-c="firebase logout">firebase logout</span>','공개 주소이므로 학생 개인정보는 올리지 않기'] }
];
DECK.add({
  id:'p6-faq', part:6, minutes:3,
  kicker:'PART 06 · 막혔을 때', title:'증상을 누르면 <em>해결법</em>이 나옵니다',
  subtitle:'현장에서 가장 자주 나오는 8가지 — 명령어 칸은 누르면 복사됩니다',
  html:`
  <div class="row fill" style="gap:30px">
    <div class="col" id="p6-faqList" style="flex:1;gap:10px;min-width:0"></div>
    <div class="card p6-ans" id="p6-faqAns" style="flex:1.25;min-width:0;padding:32px 38px"></div>
  </div>`,
  mount(el, api){
    const list=el.querySelector('#p6-faqList'), ans=el.querySelector('#p6-faqAns');
    list.innerHTML=FAQ.map((f,k)=>`<button class="p6-faqbtn" data-k="${k}"><span class="e">${f.e}</span><span>${f.t}</span></button>`).join('');
    function open(k){
      const f=FAQ[k];
      list.querySelectorAll('.p6-faqbtn').forEach((b,j)=>b.classList.toggle('on',j===k));
      ans.innerHTML=`<h3>${f.e} ${f.t}</h3><div class="why">원인 · ${f.why}</div><ol>${f.fix.map(x=>`<li>${x}</li>`).join('')}</ol>`;
      ans.querySelectorAll('.cmdline').forEach(c=>c.onclick=()=>api.copyText(c.dataset.c));
    }
    list.querySelectorAll('.p6-faqbtn').forEach(b=>b.onclick=()=>open(+b.dataset.k));
    open(0);
  },
  notes:`막히신 분들을 위해 현장에서 가장 자주 나오는 증상 여덟 가지를 모았습니다. 왼쪽 증상을 누르면 오른쪽에 원인과 해결법이 나오고, 검은 명령어 칸은 누르면 복사됩니다.<br>
  가장 많은 건 첫 번째, <b>기본 안내 화면만 뜨는 경우</b>입니다. 아까 연습기에서 본 것처럼 덮어쓰기에 Y를 눌렀거나, 내 파일이 public 밖에 있는 경우예요.<br>
  두 번째, <b>고쳤는데 안 바뀐다</b> — deploy를 다시 했는지, 그리고 Ctrl+F5로 강력 새로고침을 했는지 확인하세요.<br>
  윈도우에서 PowerShell을 쓰시면 '스크립트를 실행할 수 없다'는 빨간 글씨가 나오기도 합니다. 가장 쉬운 방법은 <b>cmd(명령 프롬프트)</b>에서 같은 명령을 치는 것이고, 아니면 'Set-ExecutionPolicy -Scope CurrentUser RemoteSigned' 한 줄로 <b>내 계정에서만</b> 내 컴퓨터의 스크립트 실행을 허용하는 방법이 있습니다. 컴퓨터 전체 보안을 끄는 게 아니라는 점 안심하셔도 됩니다.<br>
  [진행 팁] 전체 설명보다는 <b>손 든 선생님의 증상을 눌러서</b> 함께 보는 방식이 효율적입니다. 그 외 오류는 "빨간 글씨 통째로 복사 → 클로드 코드에 붙여 넣기"가 원칙입니다. 학교망에서 로그인 문제가 많으면 강사 휴대폰 핫스팟을 준비해 두세요.`
});

/* ========== 10. 축하 ========== */
DECK.add({
  id:'p6-celebrate', part:6, layout:'dark', raw:true, minutes:1,
  title:'축하합니다! 첫 마중물을 길어 올렸습니다',
  html:`
  <div class="slide-inner" style="justify-content:center">
    <div class="quote-mark">“</div>
    <div class="quote-text">축하합니다! <span style="color:var(--yellow)">첫 번째 마중물</span>을 길어 올렸습니다.<br>한 번 올려 본 선생님은 이제<br>무엇이든 혼자 만드실 수 있습니다.</div>
    <div style="display:flex;gap:16px;margin-top:44px;flex-wrap:wrap;align-items:center">
      <span class="badge" style="font-size:28px;padding:12px 26px;background:var(--yellow);color:var(--navy)">🎉 오늘 연수의 본 실습 완료</span>
      <span class="subtitle" style="margin:0;font-size:30px">다음 순서: 서로의 작품 구경하기 → 한 걸음 더(추가 과제)</span>
    </div>
  </div>`,
  mount(el, api){ api.beep(); },
  notes:`정말 고생 많으셨습니다! 박수 한번 쳐 주세요.<br>
  오늘 한 일을 정리하면, 내 교과 단원 하나를 AI와 함께 수업자료로 만들었고, 그걸 <b>진짜 웹 주소</b>로 세상에 올렸습니다. 처음 한 번 끝까지 해 보는 이 경험이 가장 중요합니다. 다음부터는 같은 길을 혼자 걸으시면 됩니다.<br>
  [진행 팁] 아직 업로드를 못 하신 분께는 "오늘 실습지의 순서대로 연구실에서 다시 해 보시면 된다"고 안심시켜 드리고, 다음 갤러리 워크로 넘어가세요.`
});
})();
