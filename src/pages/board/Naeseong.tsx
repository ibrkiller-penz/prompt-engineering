import { Callout, Code, Ext, H2, P, PageNav, PageTitle, Steps, Table } from "./kit";

// 내성초 연수 꼭지(2026-12-02) — 웹에서 굽기·연수 교안·이어서 하기 md 를 한곳에.
// 굽기 쪽·교안·md 는 public/board/naeseong/ 의 정적 파일(굽기는 ESP Web Tools, 판은 board-kit 5c732ba)
const BTN = "inline-flex min-h-[48px] items-center rounded-card px-5 font-bold";

export default function Naeseong() {
  return (
    <>
      <PageTitle
        tag="연수 · 4인치 교실 알림판"
        title="내성초등학교 피지컬 컴퓨팅"
        lead="부산 내성초 4인치 알림판(초등 모드 + 교장·교감실 화면)을 굽고, 연수 교안을 보고, 이어서 고칠 때 쓰는 쪽이에요."
      />

      <div className="flex flex-wrap gap-3">
        <a href="/board/naeseong/flash/" className={`${BTN} bg-accent text-accent-ink hover:brightness-110`}>
          웹에서 바로 굽기
        </a>
        <a href="/board/naeseong/gyoan/" className={`${BTN} border border-line bg-surface hover:border-accent`}>
          수업 화면(전자칠판용)
        </a>
        <a href="/board/naeseong/gyoan/guide.html" className={`${BTN} border border-line bg-surface hover:border-accent`}>
          따라 하기 안내서(인쇄용)
        </a>
        <a href="/board/naeseong/next.md" className={`${BTN} border border-line bg-surface hover:border-accent`}>
          이어서 하기 md
        </a>
      </div>

      <H2 id="claude">다른 컴퓨터의 Claude로 빌드하고 고쳐 쓰기</H2>
      <P>
        다른 컴퓨터의 Claude 데스크톱 앱(Code 탭)에 아래 한 줄을 붙여 넣으면, Claude가 소스를 가져와 첫 빌드(35~45분)를 걸고 보드에 굽고, 그다음 부탁대로 고쳐 줘요.
        소스는 공개 저장소 <Ext href="https://github.com/ibrkiller-penz/prompt-engineering/tree/main/board-kit/4inch">prompt-engineering / board-kit/4inch</Ext> 이고, 고친 것은 내 가지(branch)에 쌓여요.
      </P>
      <Code label="부탁 문장 복사">{"https://penedu.web.app/board/naeseong/claude.md 를 읽고 차례대로 해 줘. 소스 가져오기 → 첫 빌드 → 보드에 굽기까지 하고, 그다음 내가 부탁하는 대로 고쳐 줘."}</Code>
      <P>
        Claude가 읽는 안내서: <a href="/board/naeseong/claude.md" className="font-semibold text-accent underline">claude.md</a> (가져오기 명령, 빌드·굽기, 고칠 곳, 지킬 것). 필요한 것: 윈도 노트북, 파이썬(PATH 체크), git, 데이터 USB-C 케이블.
      </P>

      <H2 id="class">수업 화면 쓰는 법(전자칠판)</H2>
      <P>
        [수업 화면]을 열고 <b>전체 화면</b>을 누르면 바로 수업할 수 있어요. 양옆 큰 ‹ › 단추·손으로 밀기·키보드 ← →·발표 리모컨으로 넘기고, 아래 막대에서 <b>펜</b>(빨강·노랑·파랑·흰색, 장마다 따로),{" "}
        <b>타이머</b>(1·3·5·10분), <b>메모</b>(말할 것), <b>목차</b>를 써요. 나눠 줄 글은 따라 하기 안내서를 인쇄하면 돼요.
      </P>

      <H2 id="flash">웹에서 굽기</H2>
      <P>설치할 것 없이 크롬·엣지에서 바로 보드에 넣어요. USB 메모리나 굽기 묶음이 없어도 돼요.</P>
      <Steps>
        {[
          <>컴퓨터의 <b>크롬</b> 또는 <b>엣지</b>로 굽기 쪽을 열어요(휴대폰·사파리는 안 돼요).</>,
          <>보드를 <b>데이터</b> USB-C 케이블로 꽂아요.</>,
          <>[알림판 굽기] → ‘USB JTAG/serial debug unit’ 고르기 → [연결] → [INSTALL …].</>,
          <>지울지 묻는 칸은 <b>체크하지 않고</b> [NEXT] → [INSTALL]. 체크하면 보드에 저장한 와이파이·[컴퓨터만]·볼 시간표가 지워져요.</>,
          <>30초쯤 뒤 끝나면 USB를 뽑았다 꽂거나 PWR 단추로 켜요.</>,
        ]}
      </Steps>
      <Callout tone="info" title="알아 둘 것">
        <p>굽는 동안 삐 소리는 보드 안 부저예요(고장 아님). 배터리로 쓰려면 켠 뒤 PWR을 한 번 누르고 뽑아요. 끄기는 두 번.</p>
      </Callout>

      <H2 id="new">이번 판에 들어간 것</H2>
      <Table
        head={["화면", "무엇"]}
        rows={[
          ["교장·교감실", "학교 일정·행사, 학사 D-day, 미세먼지·실외활동 권장, 수업일수(예: 158/190), 급식·알레르기 — 설정 [항목]에서 골라 켜고 끔"],
          ["담임 교실", "‘지금’ 줄 아래 남은 시간 막대, 점심에 알레르기 번호, 마지막 수업이 끝나면 하교 전 점검표"],
          ["학사일정", "나이스에서 매일 자동. 겨울방학처럼 며칠 이어지는 일정은 한 줄로"],
        ]}
      />
      <P>
        교장·교감실로 쓰려면 설정 장을 <b>길게 눌러</b> 열고 → 볼 시간표 <b>‘교장실’</b> → 옆 <b>[항목]</b>. 와이파이가 없는 곳은 [컴퓨터만]을 켜고 컴퓨터에{" "}
        <a href="/deck" className="font-semibold text-accent underline">탭덱</a>을 켜 둬요.
      </P>

      <H2 id="next">다음에 만들 것</H2>
      <P>
        <b>학교에서 입력하기</b> — 탭덱에서 써서 모든 보드에 긴급 알림 한 줄(예: “오늘 미세먼지 나쁨, 실내 체육”)과 이번 주 메모를 띄우고, 담임이 오늘 준비물·1인1역을 넣는 기능이에요.
      </P>

      <PageNav current="/board/naeseong" />
    </>
  );
}
