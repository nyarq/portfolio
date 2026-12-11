# 포트폴리오 사이트

빌드 없이 바로 열리는 정적 사이트예요. `index.html`을 더블클릭하면 브라우저에서 볼 수 있어요.

```
portfolio_site/
├─ index.html    소개 문구, About, Skills, Contact
├─ projects/     ← 프로젝트 파일 (한 프로젝트 = 파일 하나, 예: matching_site.js)
├─ main.js       카드·필터·대표작·상세 창 동작
├─ guard.js      개발자 도구·페이지 변경 감지
├─ style.css     디자인
└─ images/       프로젝트 사진 (프로젝트별 폴더, 예: images/matching_site/)
```

## 프로젝트 추가하기

1. `projects/README.md`의 템플릿으로 `projects/영문_이름.js` 파일을 만들어요.
2. 사진은 `images/영문_이름/`에 넣고 `images/영문_이름/파일이름.png`로 적어요.
3. `index.html` 맨 아래에 `<script src="projects/영문_이름.js"></script>` 줄을 추가해요.
4. `featured: 1`, `2`, `3`을 주면 '대표작' 칸에 그 순서로 보여요.

## 배포 (Cloudflare Pages)

GitHub 비공개 저장소와 연결되어 있어서, 수정한 뒤 push하면 자동으로 다시 배포돼요.

```
git add .
git commit -m "변경 내용"
git push
```

사이트를 고치면서 F12를 써야 할 때는 `index.html`의 `<script src="guard.js"></script>` 줄을
잠깐 지우고 작업하세요. 감지되면 다른 사이트로 이동돼요.
