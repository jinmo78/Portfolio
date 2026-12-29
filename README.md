# Portfolio

운영 중인 서비스의 유지보수와 웹·앱·AI 개발을 의뢰받는 JOHN.K 웹사이트입니다.

- **Live:** https://johnk.co.kr/
- **문서:** [docs/PROJECT.md](docs/PROJECT.md)
- **유지보수 가이드:** [docs/STUDIO_GUIDE.md](docs/STUDIO_GUIDE.md)
- **변경 이력:** [CHANGELOG.md](CHANGELOG.md)

## 로컬 실행

```bash
npm install
npm run dev
```

## 배포

`main` 브랜치에 push하면 GitHub Actions가 자동으로 GitHub Pages에 배포합니다. 라이브 주소는 **https://johnk.co.kr/** 입니다.

### 최초 1회 설정

1. [Settings → Pages](https://github.com/jinmo78/Portfolio/settings/pages) → **Source: GitHub Actions**
2. Custom domain: `johnk.co.kr`
3. 저장소가 **Public**이어야 합니다

DNS·HTTPS 상세는 [docs/PROJECT.md](docs/PROJECT.md) 배포 섹션을 참고하세요.

## 기술 스택

- React 19 · Vite 8 · Tailwind CSS 4
- GitHub Actions · GitHub Pages

## 콘텐츠 수정

`src/data/portfolio.js`에서 문구, 서비스, 프로젝트를 수정합니다.

자세한 구조·디자인 가이드·필드 설명은 [docs/PROJECT.md](docs/PROJECT.md)를 참고하세요.
