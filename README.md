# 포트폴리오 사이트

빌드 없이 바로 열리는 정적 사이트예요. `index.html`을 더블클릭하면 브라우저에서 볼 수 있어요.

```
portfolio_site/
├─ index.html    소개 문구, About, Skills, Contact
├─ projects.js   ← 프로젝트 목록 (여기만 고치면 돼요)
├─ main.js       카드·필터·대표작·상세 창 동작
├─ guard.js      개발자 도구·페이지 변경 감지
├─ style.css     디자인
└─ images/       프로젝트 대표 이미지 넣는 곳
```

## 프로젝트 추가하기

1. `projects.js`의 `PROJECTS` 배열에 템플릿을 복사해 붙여 넣고 내용을 바꿔요.
2. 스크린샷이나 GIF는 `images/`에 넣고 `image: "images/파일이름.png"`로 적어요.
3. `featured: 1`, `2`, `3`을 주면 '대표작' 칸에 그 순서로 보여요.

## 배포 (Cloudflare Pages)

GitHub 비공개 저장소와 연결되어 있어서, 수정한 뒤 push하면 자동으로 다시 배포돼요.

```
git add .
git commit -m "변경 내용"
git push
```

사이트를 고치면서 F12를 써야 할 때는 `index.html`의 `<script src="guard.js"></script>` 줄을
잠깐 지우고 작업하세요. 감지되면 다른 사이트로 이동돼요.
