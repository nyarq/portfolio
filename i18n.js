/*
 * 한국어 / English 전환용 문장 모음.
 *
 * - index.html 의 한국어 문장은 HTML 에 그대로 두고, 영어로 바꿀 곳에 data-i18n="키" 를 달아요.
 *   여기 en 에 같은 키로 영어 문장을 적으면 돼요. (영어가 없으면 한국어가 그대로 보여요)
 *   <strong>, <em>, <br> 같은 태그도 그대로 쓸 수 있어요.
 * - aria-label(화면 읽기 프로그램용 설명)은 data-i18n-aria="키" 로 바꿔요.
 * - ui 는 main.js 가 직접 만드는 문장(필터 버튼, 상세 창 제목 등)이에요.
 * - 프로젝트의 영어 내용은 projects/ 폴더의 각 프로젝트 파일 en 에 적어요.
 */
const I18N = {
  en: {
    "hero.title": "I turn ideas into programs<br>that <em>actually move</em>.",
    "hero.bio": "I build AI-powered programs, mainly in Python.<br>I love AI and subculture, and my strength is breaking technologies into modules and combining them.",
    "hero.cta": "View projects",
    "about.body": "I like to build the programs I want to make myself, and <strong>Python</strong> is my main language. I can also make websites and games, and I'm most confident in <strong>building programs that talk naturally with users using LLMs (local and API).</strong>",
    "projects.featured": "Featured",
    "projects.all": "All projects",
    "projects.filterLabel": "Filter by tech stack",
    "projects.yearLabel": "Filter by year",
    "projects.sortLabel": "Sort",
    "sort.new": "Newest",
    "sort.old": "Oldest",
    "contact.body": "Questions or proposals about my projects are always welcome.",
    "modal.close": "Close"
  },

  ui: {
    ko: {
      all: "전체",
      allYears: "전체 년도",
      emptyNone: "조건에 맞는 프로젝트가 아직 없습니다.",
      emptySoon: "프로젝트를 준비하고 있습니다. 곧 올라올 예정입니다!",
      features: "주요 기능",
      stack: "사용 기술"
    },
    en: {
      all: "All",
      allYears: "All years",
      emptyNone: "No projects match these filters yet.",
      emptySoon: "Projects are on the way. Stay tuned!",
      features: "Key features",
      stack: "Tech stack"
    }
  }
};
