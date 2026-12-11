# 프로젝트 파일

포트폴리오에 보여줄 프로젝트를 **한 프로젝트당 파일 하나**로 나눠 둔 폴더입니다.

## 새 프로젝트 추가하기

1. 아래 템플릿으로 `projects/영문_이름.js` 파일을 만듭니다. (예: `matching_site.js`)
2. 사진은 `images/영문_이름/` 폴더에 넣고 `images/영문_이름/사진.png`로 적습니다.
3. `index.html` 맨 아래의 `<script src="projects/...">` 줄들 사이에 새 파일을 한 줄 추가합니다.
   같은 해에 만든 프로젝트는 이 줄 순서대로 보입니다.

```js
// 프로젝트: my_project
(window.PROJECTS ||= []).push({
  id: "my-project",
  title: "프로젝트 이름",
  summary: "한 줄 소개",
  details: ["첫 번째 문단", "두 번째 문단"],
  features: ["기능 1", "기능 2"],
  stack: ["Python"],
  category: "AI",
  year: 2026,
  image: "",
  icon: "🚀",
  links: [{ label: "GitHub", url: "https://github.com/nyarq/..." }],
  featured: false,
  en: {
    title: "Project name",
    summary: "One-line summary",
    details: ["First paragraph", "Second paragraph"],
    features: ["Feature 1", "Feature 2"]
  }
});
```

## 항목 설명

| 항목 | 설명 |
|---|---|
| `id` | 영문/숫자로 된 고유 이름. 주소 `#id`로 상세 창을 바로 열 수 있습니다 |
| `title` | 프로젝트 이름 |
| `summary` | 카드에 보이는 한 줄 소개 |
| `details` | 상세 창에 보이는 문단들 (배열, 한 항목 = 한 문단) |
| `features` | 주요 기능 목록 (선택) |
| `sections` | 상세 창에 추가로 보일 제목 달린 칸들 (선택). `[{ title: "실행 방법", blocks: [...] }]` |
| `stack` | 사용 기술. 필터 버튼이 여기서 자동으로 만들어집니다 |
| `category` | `"AI"`, `"웹"`, `"도구"` 등 자유롭게 |
| `year` | 만든 해 |
| `image` | 대표 이미지 경로. 비우면 `icon`으로 썸네일을 만듭니다 |
| `icon` | 이미지가 없을 때 썸네일에 들어갈 이모지 |
| `links` | `[{ label: "GitHub", url: "https://..." }]` (선택) |
| `featured` | `1`, `2`, `3`을 적으면 Projects 맨 위 '대표작' 칸에 그 순서로 크게 보입니다 (최대 3개). 대표작도 '전체 프로젝트' 목록에는 그대로 나옵니다 |
| `en` | 영어 화면(EN)에서 보일 내용 (선택). `title`, `summary`, `details`, `features`, `category`, `sections`를 적을 수 있고, 빠진 항목은 한국어가 그대로 보입니다 |

### `sections`의 `blocks`에 쓸 수 있는 것

| 쓰는 법 | 보이는 모양 |
|---|---|
| `"문장"` | 문단 |
| `{ sub: "소제목" }` | 소제목 |
| `{ list: ["항목", "항목"] }` | 목록 |
| `{ code: "코드" }` | 코드 블록 |
| `{ img: "images/폴더/사진.png", caption: "설명" }` | 사진 (`caption`은 선택) |
