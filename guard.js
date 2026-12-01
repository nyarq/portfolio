/*
 * 사이트 내용을 쉽게 가져가지 못하게 막는 코드.
 *
 *  1. F12, 소스 보기, 오른쪽 클릭 같은 흔한 경로를 막아요.
 *  2. 개발자 도구가 열리면 감지해요.
 *  3. 누군가 페이지 글자나 요소를 바꾸면(개발자 도구로 수정 등) 감지해요.
 *  4. ALLOWED_HOSTS 가 아닌 주소(저장한 파일, 다른 서버)나 다른 사이트의 iframe 안에서 열리면 감지해요.
 *  → 2·3·4가 감지되면 화면 내용을 지우고 REDIRECT_URL 로 바로 이동시켜요.
 *
 * ※ 사이트 주소를 바꾸면 ALLOWED_HOSTS 도 꼭 같이 바꾸세요. 안 그러면 내 사이트에서도 튕겨 나가요.
 *
 * 브라우저에 보이는 내용은 이미 방문자 컴퓨터로 내려받아진 상태라 100% 막을 수는 없어요.
 * 진짜 비밀(API 키, 개인정보 등)은 사이트 파일에 절대 넣지 마세요.
 *
 * ※ 사이트를 직접 고치면서 F12를 써야 할 때는 index.html 의
 *    <script src="guard.js"></script> 줄을 잠깐 지우고 작업하세요.
 */
(() => {
  // 감지되면 이동할 주소
  const REDIRECT_URL = "https://chzzk.naver.com/32fb866e323242b770cdc790f991a6f6";

  let kicked = false;
  let mutationObserver = null;

  // ---------- 감지되면: 내용을 지우고 다른 사이트로 이동 ----------
  function kick() {
    if (kicked) return;
    kicked = true;
    mutationObserver?.disconnect();
    document.documentElement.innerHTML = "";
    if (window.top !== window.self) {
      try { window.top.location.replace(REDIRECT_URL); return; } catch { /* 다른 사이트 iframe 이면 막혀요 */ }
    }
    location.replace(REDIRECT_URL);
  }

  // ---------- 0. 정해 둔 주소에서만 열리게 ----------
  // 저장해 간 파일(file://), 다른 서버, 다른 사이트의 iframe 안에서 열리면 바로 튕겨 내요.
  const ALLOWED_HOSTS = ["nyarqportfolio.in-out.kr"];
  if (!ALLOWED_HOSTS.includes(location.hostname) || window.top !== window.self) {
    kick();
    return;
  }

  // ---------- 1. 단축키·오른쪽 클릭 막기 ----------
  const blockedKey = e => {
    const key = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    return (
      key === "f12" ||
      (mod && e.shiftKey && ["i", "j", "c", "k"].includes(key)) || // 개발자 도구, 콘솔, 요소 검사
      (mod && e.altKey && ["i", "j", "c", "u"].includes(key)) ||   // macOS 단축키
      (mod && ["u", "s"].includes(key))                            // 소스 보기, 페이지 저장
    );
  };

  document.addEventListener("keydown", e => {
    if (blockedKey(e)) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  document.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("dragstart", e => {
    if (e.target.tagName === "IMG") e.preventDefault();
  });

  // ---------- 2-1. 창 크기 변화로 감지 (창 안에 붙어서 열리는 개발자 도구) ----------
  // 개발자 도구가 붙으면 브라우저 창(outer)은 그대로인데 페이지 영역(inner)만 줄어들어요.
  // 화면 확대/축소는 devicePixelRatio 가 바뀌므로, 그때는 기준값만 다시 잡아요.
  const isDesktop = window.outerWidth > 0 && !matchMedia("(pointer: coarse)").matches;
  const GAP = 160;
  let base = null;

  function measure() {
    return {
      w: window.outerWidth - window.innerWidth,
      h: window.outerHeight - window.innerHeight,
      dpr: window.devicePixelRatio
    };
  }

  function checkSize() {
    if (!isDesktop) return;
    const now = measure();
    if (!base || now.dpr !== base.dpr) { base = now; return; }
    if (now.w - base.w > GAP || now.h - base.h > GAP) kick();
  }

  // ---------- 2-2. 콘솔 속도로 감지 (따로 떨어진 창으로 연 개발자 도구까지) ----------
  // 개발자 도구가 닫혀 있으면 console.table 은 거의 시간이 안 걸리지만,
  // 열려 있으면 큰 표를 실제로 그리느라 눈에 띄게 느려져요.
  const bigTable = Array.from({ length: 50 }, () => {
    const row = {};
    for (let i = 0; i < 500; i++) row[i] = i;
    return row;
  });
  let consoleHits = 0;

  function checkConsole() {
    let t = performance.now();
    console.table(bigTable);
    const tableTime = performance.now() - t;
    t = performance.now();
    console.log(bigTable);
    const logTime = performance.now() - t;
    console.clear();

    // 한 번의 우연한 지연으로 쫓아내지 않도록 두 번 연속 걸리면 감지로 봐요.
    const slow = tableTime > 20 && tableTime > logTime * 10;
    consoleHits = slow ? consoleHits + 1 : 0;
    if (consoleHits >= 2) kick();
  }

  // ---------- 3. 페이지 변경 감지 ----------
  // 사이트 코드(main.js)가 화면을 바꿀 때는 Guard.allow(() => ...) 로 감싸서 허용해요.
  // 그 밖의 글자·요소 변경은 누군가 손댄 것으로 봐요.
  // 브라우저 확장 프로그램은 보통 body 끝에 요소를 붙이므로, 사이트 본문만 지켜봐요.
  const WATCHED = ["main", "#modal", ".footer", ".nav"];

  mutationObserver = new MutationObserver(records => {
    if (records.length) kick();
  });

  WATCHED.forEach(sel => {
    const el = document.querySelector(sel);
    if (el) mutationObserver.observe(el, { childList: true, characterData: true, subtree: true });
  });

  window.Guard = Object.freeze({
    allow(fn) {
      if (kicked) return;
      fn();
      mutationObserver.takeRecords(); // 방금 사이트가 한 변경은 감지 기록에서 지워요
    }
  });

  // ---------- 감지 시작 ----------
  checkSize();
  window.addEventListener("resize", checkSize);
  setInterval(() => {
    if (kicked) return;
    checkSize();
    checkConsole();
  }, 1000);
})();
