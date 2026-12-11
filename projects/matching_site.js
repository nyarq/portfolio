// 프로젝트: matching_site
(window.PROJECTS ||= []).push({
  id: "roommate-matching",
  title: "기숙사 룸메이트 성향 매칭 사이트 (팀 프로젝트)",
  summary: "생활 성향 검사로 잘 맞는 룸메이트를 추천하고, 모집 게시판과 1:1 채팅으로 룸메이트를 정하는 웹 서비스",
  details: [
    "기숙사 룸메이트는 보통 무작위로 배정되거나 커뮤니티 글 몇 줄만 보고 정해서, 잠드는 시간·청결·소리 같은 생활 습관이 맞지 않아 한 학기 내내 불편하게 지내는 경우가 많습니다. 그래서 생활 성향을 먼저 검사하고, 같은 생활관에서 잘 맞는 사람과 대화해 본 뒤 룸메이트를 정할 수 있는 사이트를 5명이 함께 만들었습니다.",
    "저는 팀장으로 저장소와 PR 병합을 맡았고, 팀원들이 localStorage로 만든 페이지들을 실제 서버(Firebase)에 연결하는 공용 모듈(firebase.js), Firestore 보안 규칙, 로그인·메인 페이지, 관리자 권한, 배포를 담당했습니다."
  ],
  features: [
    "학번 + 비밀번호 회원가입·로그인",
    "생활 성향 25문항 + 생활 정보 검사 → 성향 코드(예: MCQH-I)와 설명",
    "같은 생활관·같은 흡연 여부 사용자 중 잘 맞는 룸메이트 상위 3명 추천",
    "룸메이트 모집 게시판 (작성·수정·삭제, 검색, 생활관·모집 상태 필터)",
    "1:1 채팅과 룸메이트 채택 요청 → 수락/거절 → 매칭 완료",
    "마이페이지 (프로필, 검사 결과, 내 글, 채팅 목록)",
    "관리자 페이지 (글 숨기기·복구, 모집 상태 변경, 처리 이력)"
  ],
  sections: [
    {
      title: "프로젝트 소개",
      blocks: [
        { sub: "성향 검사와 추천" },
        "5개 축(생활 시간 M/N, 청결 C/F, 소리 Q/L, 방 사용 H/O, 교류 I/T)의 왼쪽·오른쪽 글자를 이어 성향 코드를 만듭니다. 추천 점수는 축별 성향 비율이 얼마나 가까운지에 가중치를 곱해 더하고, 코골이와 소리 민감, 선호 온도, 방 안 음식 기준이 맞지 않으면 감점해서 계산합니다. 점수와 함께 '잘 맞는 점'과 '미리 정하면 좋은 점'을 보여 줍니다.",
        { sub: "팀원과 역할" },
        { list: [
          "nyarq (나, 팀장): 저장소 관리·PR 병합, Firebase 로그인·DB 공용 모듈, 보안 규칙, 메인/로그인 페이지, 관리자 권한, 배포",
          "foam0315: 성향 검사, 성향 점수 계산, 룸메이트 추천",
          "khan: 룸메이트 모집 게시판",
          "dreamingh07: 1:1 채팅",
          "byunsiwoo106-pixel: 마이페이지, 관리자 페이지"
        ] },
        "기능별 브랜치(feature/survey, feature/posts, feature/chat …)에서 작업하고 Pull Request로 main에 병합했습니다."
      ]
    },
    {
      title: "실행 방법",
      blocks: [
        { sub: "사이트 주소" },
        "https://domitory-match.in-out.kr/",
        { sub: "시험용 계정 (비밀번호는 모두 000000)" },
        { list: [
          "일반 계정: 2026888999 (테스트아이디(일반1)), 2026888888 (테스트아이디(일반2))",
          "관리자 계정: 2026999999 (테스트아이디(관리자1)), 2026999888 (테스트아이디(관리자2))"
        ] },
        "채팅과 룸메이트 채택 요청을 시험하려면 일반 계정 두 개로 각각 로그인해서 시험할 수 있습니다. 회원가입 탭에서 학번(숫자 6~12자리), 비밀번호(6자 이상), 닉네임을 입력해 새 계정을 만들 수도 있습니다.",
        { sub: "1. 로그인" },
        "학번과 비밀번호로 로그인할 수 있습니다.",
        { img: "images/matching_site/login.png", caption: "로그인 / 회원가입 화면" },
        { sub: "2. 메인 화면" },
        "로그인하면 성향 검사, 룸메이트 구하기, 마이페이지로 갈 수 있습니다. 관리자 계정으로 로그인하면 관리자 페이지로도 갈 수 있습니다.",
        { img: "images/matching_site/main.png", caption: "메인 화면 (관리자 계정)" },
        { sub: "3. 생활 성향 검사" },
        "검사 시작하기를 눌러 25문항과 생활 정보(생활관, 흡연, 코골이, 방 온도, 방에서 음식)에 답할 수 있습니다.",
        { img: "images/matching_site/survey.png", caption: "성향 검사 시작 화면" },
        { sub: "4. 검사 결과와 룸메이트 추천" },
        "나의 성향 코드와 축별 결과, 종합 설명을 볼 수 있고, 같은 생활관에서 잘 맞는 룸메이트를 점수와 함께 추천받을 수 있습니다.",
        { img: "images/matching_site/survey-result.png", caption: "검사 결과 화면" },
        { sub: "5. 룸메이트 모집 게시판" },
        "글쓰기로 모집 글을 올리고, 검색·생활관·모집 상태로 글을 찾을 수 있습니다. 다른 사람의 모집 글에서 바로 채팅을 시작할 수도 있습니다.",
        { img: "images/matching_site/posts.png", caption: "모집 게시판" },
        { sub: "6. 채팅과 룸메이트 채택" },
        "미리 준비된 질문으로 서로의 생활 습관을 물어보고, 마음에 들면 채택 요청을 보낼 수 있습니다. 요청을 받은 사람이 수락하면 매칭이 완료됩니다.",
        { img: "images/matching_site/chat.png", caption: "채팅 화면 (채택 요청을 받은 쪽)" },
        { sub: "7. 마이페이지" },
        "닉네임과 한 줄 소개를 수정하고, 내 검사 결과·모집 글·채팅을 한곳에서 확인할 수 있습니다.",
        { img: "images/matching_site/mypage.png", caption: "마이페이지" },
        { sub: "로컬에서 실행하기" },
        "페이지들이 <script type=\"module\">로 firebase.js를 불러오기 때문에, HTML 파일을 더블클릭해서 열면(file://) 동작하지 않습니다. 아래처럼 로컬 서버로 열면 실행할 수 있습니다.",
        { code: "git clone https://github.com/nyarq/matching_site.git\ncd matching_site\npython -m http.server 5500\n# 브라우저에서 http://localhost:5500 접속" },
        "VS Code를 쓴다면 Live Server 확장을 설치하고 index.html을 우클릭 → Open with Live Server로도 열 수 있습니다."
      ]
    },
    {
      title: "내가 맡은 부분 중 중요한 부분",
      blocks: [
        { sub: "1. 학번으로 로그인하기" },
        "Firebase Auth는 이메일 형식의 ID가 필요합니다. 학생들이 이메일 대신 학번으로 가입할 수 있도록, 학번을 실제로 메일이 가지 않는 내부용 이메일로 바꿔 썼습니다. 로그인이 필요한 페이지는 requireLogin() 한 줄만 부르면 로그인을 확인할 수 있고, 로그인 후에는 원래 보던 페이지로 돌아옵니다.",
        { code: "const STUDENT_EMAIL_DOMAIN = \"students.roommate-match.example.com\";\n\nfunction studentEmail(studentId) {\n  return `${String(studentId).trim()}@${STUDENT_EMAIL_DOMAIN}`;\n}" },
        { sub: "2. 두 사람당 채팅방 하나" },
        "같은 두 사람이 채팅을 여러 번 시작해도 방이 하나만 생기도록, 두 사람의 uid를 정렬해 이어 붙인 값을 채팅방 ID로 썼습니다. 누가 먼저 걸든 ID가 같아서 따로 찾지 않아도 같은 방이 열립니다. 보안 규칙에서도 이 형식을 강제해서 남의 채팅방에 끼어들 수 없게 했습니다.",
        { code: "export function chatIdWith(otherUid) {\n  const uid = requireUid();\n  return [uid, otherUid].sort().join(\"_\");\n}" },
        { sub: "3. Firestore 보안 규칙" },
        "화면에서 버튼을 숨겨도 개발자 도구로 요청을 조작할 수 있기 때문에, 중요한 검사는 모두 서버 쪽 보안 규칙에서 하도록 했습니다.",
        { list: [
          "관리자 권한 위조 방지: 가입할 때 admin은 반드시 0이고, 본인은 이름·자기소개만 수정 가능. 관리자는 콘솔에서만 지정",
          "학번 위조 방지: 저장하는 학번이 로그인한 계정의 학번과 같은지 확인",
          "채택 요청을 보낸 사람이 스스로 '수락'하는 것을 차단",
          "바꿀 수 있는 필드와 글자 수(제목 60자, 본문 1500자, 메시지 500자) 제한, 규칙에 없는 컬렉션은 모두 차단"
        ] },
        { code: "// 채택 요청을 보낸 사람이 직접 수락(matched)할 수 없음\n&& !(resource.data.status == 'requested'\n     && request.resource.data.status == 'matched'\n     && resource.data.requestedBy == request.auth.uid)" },
        { sub: "4. 관리자 숨기기·복구를 트랜잭션으로" },
        "글 숨기기는 '글 상태 변경'과 '처리 이력 저장'이 함께 일어나야 해서 runTransaction으로 묶었습니다. 다른 관리자가 같은 글을 먼저 처리했다면 처리 시각이 달라지므로, 늦게 누른 쪽은 저장하지 않고 false를 돌려줍니다.",
        { code: "return runTransaction(db, async (tx) => {\n  const current = (await tx.get(ref)).data();\n  const sameState = (current.moderation?.hidden === true) === (post.moderation?.hidden === true)\n    && toIso(current.moderation?.processedAt) === (post.moderation?.processedAt ?? null);\n  if (!sameState) return false; // 다른 관리자가 먼저 처리함\n\n  tx.update(ref, { moderation: { hidden, processedAt: serverTimestamp(), processedBy: uid } });\n  tx.set(logRef, { postId: post.id, action: hidden ? \"hide\" : \"restore\", reason });\n  return true;\n});" },
        { sub: "5. 고친 버그" },
        { list: [
          "isAdmin()이 네트워크 오류가 나도 false를 돌려줘서, 진짜 관리자가 인터넷이 잠깐 끊기면 쫓겨났습니다. 오류를 그대로 던지게 바꿔 '관리자 아님'과 '확인 실패(다시 시도)'를 구분했습니다.",
          "Cloudflare Pages는 survey.html을 /survey처럼 .html 없이 보냅니다. 로그인 후 돌아갈 주소 검사가 .html이 붙은 주소만 허용해서 배포 환경에서만 원래 페이지로 못 돌아갔습니다. .html이 있어도 없어도 허용하도록 정규식을 고쳤습니다."
        ] }
      ]
    },
    {
      title: "느낀 점 · 향후 수정할 부분",
      blocks: [
        { sub: "느낀 점" },
        { list: [
          "여러 명이 각자 만든 페이지를 하나의 DB에 연결하면서, 함수 이름·필드 이름 같은 약속을 먼저 정하고 문서(FIREBASE_GUIDE.md)로 남기는 것이 코드만큼 중요하다는 걸 느꼈습니다.",
          "화면에서 막는 것만으로는 보안이 되지 않고, 서버에서 다시 검사해야 한다는 걸 보안 규칙을 직접 쓰면서 배웠습니다.",
          "로컬에서는 잘 되던 기능이 배포 환경에서만 깨지는 걸 겪으면서, 배포한 사이트에서도 꼭 테스트해야 한다는 걸 알게 되었습니다."
        ] },
        { sub: "향후 수정할 부분" },
        { list: [
          "비밀번호 찾기: 학번을 내부용 이메일로 바꿔 쓰기 때문에 메일로 비밀번호를 재설정할 수 없습니다. 학교 이메일 인증으로 바꿀 계획입니다.",
          "학생 인증: 지금은 형식만 맞으면 아무 학번으로나 가입할 수 있습니다.",
          "닉네임을 바꿔도 이미 쓴 글과 기존 채팅방에는 예전 이름이 남습니다.",
          "새 메시지·채택 요청 알림과 사용자 신고 기능이 없습니다."
        ] }
      ]
    },
    {
      title: "기타",
      blocks: [
        { sub: "DB 구조 (Firestore)" },
        { list: [
          "users/{uid}: 학번, 닉네임, 자기소개, 관리자 여부(admin)",
          "surveys/{uid}: 성향 검사 응답, 생활 정보, 성향 코드",
          "posts/{postId}: 모집 글 (제목, 본문, 생활관, 모집 상태, 숨김 정보)",
          "chats/{uid1_uid2}: 채팅방 (상태: chatting / requested / matched / ended), 하위 messages",
          "moderationLogs: 관리자 숨김·복구 처리 이력 (관리자만 읽기, 수정·삭제 불가)"
        ] }
      ]
    }
  ],
  en: {
    title: "Dorm Roommate Matching Site (Team Project)",
    summary: "A web service that recommends compatible roommates from a lifestyle survey, with a recruiting board and 1:1 chat",
    category: "Web",
    details: [
      "Dorm roommates are usually assigned at random or picked from a few lines on a community board, so many students spend a whole semester with someone whose sleep schedule, tidiness or noise habits don't match. Five of us built a site where you take a lifestyle survey first, then talk with well-matched people in the same dorm before choosing a roommate.",
      "As team lead I managed the repository and merged PRs, and I connected the pages my teammates had built on localStorage to a real backend (Firebase): the shared module (firebase.js), the Firestore security rules, the login and main page, admin permissions and deployment."
    ],
    features: [
      "Sign-up and login with student ID + password",
      "25-question lifestyle survey + living info → a type code (e.g. MCQH-I) with explanations",
      "Top 3 roommate recommendations among users in the same dorm with the same smoking status",
      "Roommate recruiting board (create, edit, delete, search, dorm and status filters)",
      "1:1 chat with roommate requests → accept/decline → matched",
      "My page (profile, survey result, my posts, chat list)",
      "Admin page (hide/restore posts, change recruiting status, action history)"
    ],
    sections: [
      {
        title: "Overview",
        blocks: [
          { sub: "Survey and recommendations" },
          "The type code joins the left or right letter of five axes (sleep M/N, tidiness C/F, noise Q/L, time in room H/O, socializing I/T). The match score adds up how close each axis ratio is, times a weight, then subtracts points when snoring vs. noise sensitivity, preferred temperature or eating-in-room rules clash. Each match shows what fits well and what to agree on in advance.",
          { sub: "Team and roles" },
          { list: [
            "nyarq (me, team lead): repository and PR merges, Firebase auth/DB shared module, security rules, main/login page, admin permissions, deployment",
            "foam0315: survey, score calculation, roommate recommendations",
            "khan: roommate recruiting board",
            "dreamingh07: 1:1 chat",
            "변시우: my page, admin page"
          ] },
          "We worked on feature branches (feature/survey, feature/posts, feature/chat …) and merged into main through pull requests."
        ]
      },
      {
        title: "How to run",
        blocks: [
          { sub: "Site" },
          "https://domitory-match.in-out.kr/",
          { sub: "Test accounts (password for all: 000000)" },
          { list: [
            "Regular: 2026888999 (테스트아이디(일반1)), 2026888888 (테스트아이디(일반2))",
            "Admin: 2026999999 (테스트아이디(관리자1)), 2026999888 (테스트아이디(관리자2))"
          ] },
          "To try chat and roommate requests, log in with the two regular accounts separately. To make a new account, use the Sign-up tab with a student ID (6–12 digits), a password (6+ characters) and a nickname.",
          { sub: "1. Log in" },
          "Log in with a student ID and password.",
          { img: "images/matching_site/login.png", caption: "Login / sign-up screen" },
          { sub: "2. Main page" },
          "After logging in you can go to the survey, the roommate board and My page. Admin accounts also see an Admin page card.",
          { img: "images/matching_site/main.png", caption: "Main page (admin account)" },
          { sub: "3. Lifestyle survey" },
          "Press Start and answer 25 questions plus living info (dorm, smoking, snoring, room temperature, eating in the room).",
          { img: "images/matching_site/survey.png", caption: "Survey start screen" },
          { sub: "4. Result and recommendations" },
          "You get your type code, per-axis results and a summary, followed by the best-matching roommates in your dorm with their scores.",
          { img: "images/matching_site/survey-result.png", caption: "Survey result" },
          { sub: "5. Roommate board" },
          "Post a recruiting message and find posts by keyword, dorm or status. Start a chat from someone else's post.",
          { img: "images/matching_site/posts.png", caption: "Recruiting board" },
          { sub: "6. Chat and roommate requests" },
          "Ask about each other's habits with ready-made questions and send a roommate request. When the other person accepts, you're matched.",
          { img: "images/matching_site/chat.png", caption: "Chat (receiving a request)" },
          { sub: "7. My page" },
          "Edit your nickname and intro, and see your survey result, posts and chats in one place.",
          { img: "images/matching_site/mypage.png", caption: "My page" },
          { sub: "Running locally" },
          "The pages load firebase.js with <script type=\"module\">, so opening an HTML file directly (file://) doesn't work. Serve the folder with a local server.",
          { code: "git clone https://github.com/nyarq/matching_site.git\ncd matching_site\npython -m http.server 5500\n# open http://localhost:5500 in a browser" },
          "In VS Code you can also install the Live Server extension and right-click index.html → Open with Live Server."
        ]
      },
      {
        title: "Key parts I built",
        blocks: [
          { sub: "1. Logging in with a student ID" },
          "Firebase Auth needs an email-style ID. So students can sign up with their student ID instead, the ID is turned into an internal email address that never receives mail. Pages that need login just call requireLogin(), and after logging in you return to the page you were on.",
          { code: "const STUDENT_EMAIL_DOMAIN = \"students.roommate-match.example.com\";\n\nfunction studentEmail(studentId) {\n  return `${String(studentId).trim()}@${STUDENT_EMAIL_DOMAIN}`;\n}" },
          { sub: "2. One chat room per pair" },
          "So that the same two people always share one room, the room ID is their two uids sorted and joined. Whoever starts the chat, the ID is the same, so the room opens without a lookup. The security rules enforce this format, so nobody can slip into someone else's room.",
          { code: "export function chatIdWith(otherUid) {\n  const uid = requireUid();\n  return [uid, otherUid].sort().join(\"_\");\n}" },
          { sub: "3. Firestore security rules" },
          "Hiding a button doesn't stop someone from forging requests in the developer tools, so every important check happens in the server-side security rules.",
          { list: [
            "No fake admins: admin must be 0 at sign-up, users can only edit their name and intro, and admins are set only in the console",
            "No fake student IDs: the stored ID must match the logged-in account's ID",
            "Whoever sent a roommate request can't accept it themselves",
            "Limits on which fields can change and on length (title 60, body 1500, message 500 characters); any collection not listed is blocked"
          ] },
          { code: "// The requester can't mark their own request as matched\n&& !(resource.data.status == 'requested'\n     && request.resource.data.status == 'matched'\n     && resource.data.requestedBy == request.auth.uid)" },
          { sub: "4. Hide/restore in one transaction" },
          "Hiding a post must update the post and write a history entry together, so both run inside runTransaction. If another admin handled the same post first, its processed time differs, and the later click saves nothing and returns false.",
          { code: "return runTransaction(db, async (tx) => {\n  const current = (await tx.get(ref)).data();\n  const sameState = (current.moderation?.hidden === true) === (post.moderation?.hidden === true)\n    && toIso(current.moderation?.processedAt) === (post.moderation?.processedAt ?? null);\n  if (!sameState) return false; // another admin got there first\n\n  tx.update(ref, { moderation: { hidden, processedAt: serverTimestamp(), processedBy: uid } });\n  tx.set(logRef, { postId: post.id, action: hidden ? \"hide\" : \"restore\", reason });\n  return true;\n});" },
          { sub: "5. Bugs I fixed" },
          { list: [
            "isAdmin() returned false on network errors, so a real admin got kicked out when the connection dropped for a moment. It now throws the error, so 'not an admin' and 'check failed (retry)' are told apart.",
            "Cloudflare Pages serves survey.html as /survey without .html. The return-after-login check only accepted addresses ending in .html, so it failed only on the deployed site. I changed the regex to accept both."
          ] }
        ]
      },
      {
        title: "Takeaways · Next steps",
        blocks: [
          { sub: "Takeaways" },
          { list: [
            "Connecting pages built by different people to one database taught me that agreeing on function and field names first, and writing them down (FIREBASE_GUIDE.md), matters as much as the code.",
            "Writing the security rules myself showed me that blocking things in the UI isn't security; the server has to check again.",
            "A feature that worked locally broke only after deployment, so I learned to always test on the deployed site too."
          ] },
          { sub: "Next steps" },
          { list: [
            "Password reset: since student IDs become internal emails, passwords can't be reset by mail. I plan to switch to school email verification.",
            "Student verification: right now any well-formed student ID can sign up.",
            "Changing a nickname doesn't update existing posts or chat rooms.",
            "No notifications for new messages or requests, and no user report feature."
          ] }
        ]
      },
      {
        title: "Other",
        blocks: [
          { sub: "Database structure (Firestore)" },
          { list: [
            "users/{uid}: student ID, nickname, intro, admin flag",
            "surveys/{uid}: survey answers, living info, type code",
            "posts/{postId}: recruiting posts (title, body, dorm, status, moderation)",
            "chats/{uid1_uid2}: chat rooms (status: chatting / requested / matched / ended) with a messages subcollection",
            "moderationLogs: admin hide/restore history (admins only, no edits or deletes)"
          ] }
        ]
      }
    ]
  },
  stack: ["JavaScript", "HTML/CSS", "Firebase", "Firestore", "Cloudflare Pages"],
  category: "웹",
  year: 2026,
  image: "",
  icon: "🏠",
  links: [
    { label: "사이트 열기", url: "https://domitory-match.in-out.kr/" },
    { label: "GitHub", url: "https://github.com/nyarq/matching_site" }
  ],
  featured: 3
});
