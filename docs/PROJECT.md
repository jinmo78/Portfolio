# 프로젝트 문서

JOHN.K 웹사이트의 구조, 디자인, 콘텐츠 관리 방법입니다.

| 항목 | 내용 |
|------|------|
| **대상** | 서비스를 관리할 담당자가 없거나 개발을 맡기려는 클라이언트 |
| **기술** | React 19, Vite 8, Tailwind CSS 4, Pretendard |
| **배포** | GitHub Pages (GitHub Actions 자동 배포) |
| **주소** | https://johnk.co.kr/ |

## 구조

```
src/
├── data/portfolio.js          # 문구와 프로젝트 데이터
├── data/inquiry.js            # 문의 카테고리와 선택 항목
├── features/inquiry/          # 문의 양식 (메일 앱으로 전송)
├── features/slop/             # AI 글투 검사기의 규칙, 점수, 고치기, 화면
├── features/workspace/        # 개인 작업실 화면 (개발 서버 전용)
├── App.jsx, SlopCheckPage.jsx # 페이지별 화면
├── entry-server.jsx          # 빌드할 때 본문을 HTML로 만드는 진입점
├── hooks/useCopyText.js       # 이메일·문의 내용 복사
├── components/
│   ├── Header, Hero, Services, Work, Contact, Footer
│   ├── FeaturedProject.jsx    # 대표 프로젝트 카드 (Bento Grid)
│   ├── GameShowcase.jsx       # 사이트 안에서 실행하는 웹게임
│   ├── Dialog.jsx             # 게임과 앱 화면을 띄우는 창
│   ├── Archive.jsx            # 접힌 프로젝트 목록
│   ├── ServiceVisual.jsx      # 서비스별 그림
│   ├── MediaSlot.jsx          # 화면 이미지 자리
│   └── MobileActionBar.jsx    # 모바일 하단 문의 바
├── assets/shots/              # 앱 화면 이미지
└── index.css                  # 색, 글꼴, 공통 스타일
```

## 디자인 기준

| 용도 | 토큰 | 값 |
|------|------|-----|
| 배경 | `paper` | `#F7F7F5` |
| 카드·밝은 섹션 | `surface` | `#FFFFFF` |
| 본문 | `ink` | `#161616` |
| 보조 글자 | `muted` | `#5C5C58` |
| 구분선 | `line` | `#DEDEDA` |
| 포인트 | `accent` | `#1F4FD8` |

- 포인트 색은 첫 화면의 무대, 문의 섹션, 버튼과 링크, 그림의 강조선에 씁니다. 다른 색은 추가하지 않습니다.
- 움직임은 첫 화면의 앱 화면에만 씁니다. 동작 줄이기 설정에서는 꺼집니다.
- 색 토큰 이름에 `base`, `sm`, `lg` 같은 글자 크기 이름을 쓰지 않습니다. `text-base`와 겹쳐 글자색이 바뀝니다.
- 375px 폭을 먼저 맞추고 넓은 화면으로 확장합니다.

## 콘텐츠 수정

`src/data/portfolio.js`에서 수정합니다.

- **대표 프로젝트** `featured`: 문제, 기술, 링크, 화면. 카드 크기는 `FeaturedProject.jsx`의 `layouts`에서 `id`로 정합니다.
- **나머지 프로젝트** `archive`: `href`가 없으면 링크 없이 표시됩니다.
- **서비스** `services`: 그림은 `ServiceVisual.jsx`에서 `id`로 연결합니다.

### 문의 항목 바꾸기

카테고리와 선택 항목은 `src/data/inquiry.js`에서 수정합니다. 금액과 기간은 사이트에 싣지 않고 '추후 협의'로만 안내합니다. 저장소가 공개되어 있으므로 코드에도 적지 않습니다.

### 페이지 추가하기

페이지마다 HTML 파일이 하나씩 있습니다(예: `tools/slop-check/index.html`). 새 페이지는 `vite.config.js`의 `input`과 `src/entry-server.jsx`의 `pages`에 넣어야 배포됩니다. `public/sitemap.xml`에도 주소를 추가합니다.

### AI 글투 검사기

규칙은 `post_draft_v2`의 `automation/studio.py`와 `automation/prompts/style_korean.md`에서 가져왔습니다. 두 저장소는 연결되어 있지 않으므로 그쪽 규칙을 바꾸면 `src/features/slop/rules.js`도 직접 고칩니다. 입력한 글은 브라우저 안에서만 처리합니다.

### 웹게임

`src/data/portfolio.js`의 `games`에서 수정합니다. 게임은 방문자가 '바로 해 보기'를 눌렀을 때만 불러옵니다. 다른 사이트에 넣는 것을 막는 헤더(`X-Frame-Options`, `frame-ancestors`)가 있는 주소는 실행되지 않습니다. 시작 화면 이미지는 960×600 WebP입니다.

### 개인 작업실

`npm run dev`를 켜고 http://localhost:5173/workspace/ 를 엽니다. 블로그 두 곳, 밤의 여백, 사람의 편지의 현황을 읽어 보여 주고, 명령어와 프롬프트를 복사할 수 있습니다.

- 개발 서버에서만 열리고 배포 결과에는 들어가지 않습니다. 이 컴퓨터에서 연 요청만 받습니다.
- 현황 파일을 읽기만 합니다. 명령은 복사해서 터미널에서 직접 실행합니다.
- 경로, 명령어, 프롬프트는 `workspace.local.json`에 있습니다. 저장소가 공개되어 있어 Git에 올리지 않으므로 따로 백업합니다. 새 컴퓨터에서는 `workspace/config.example.json`을 복사해 만듭니다.
- 현황 파일의 형식이 바뀌면 `workspace/readers.js`를 고칩니다.

경력과 연차는 사이트에 싣지 않습니다. 언어나 DB 이름도 서비스 설명에 쓰지 않습니다. 저가 제작과 겨루지 않도록 유지보수를 맨 앞에 두고, 신규 개발은 그 아래에 둡니다.

### 화면 이미지 넣기

1. 이미지를 `src/assets/shots/`에 WebP로 넣습니다. 휴대폰 화면은 9:16, 브라우저 화면은 16:10 비율입니다.
2. `portfolio.js`에서 import한 뒤 해당 프로젝트의 `shots`에 `{ src, alt }`를 추가합니다.

`shots`가 비어 있으면 `wireframe`에 지정한 와이어프레임(`phone`, `receipt`)이 나옵니다.

---

## 로컬 개발

| 명령어 | 하는 일 |
|---|---|
| `npm install` | 패키지 설치 |
| `npm run dev` | 개발 서버 (http://localhost:5173) |
| `npm test` | 문의 항목, 글투 규칙, 작업실 검사 |
| `npm run build` | `dist/` 프로덕션 빌드 (본문을 HTML에 포함) |
| `npm run preview` | 빌드 결과 미리보기 |

---

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 실행되어 GitHub Pages에 자동 배포됩니다.

### 사전 조건

1. 저장소가 **Public**이어야 함 (Free 플랜 기준)
2. Settings → Pages → Source: **GitHub Actions**
3. Settings → Pages → Custom domain: `johnk.co.kr`

### 본문을 HTML에 넣기

`npm run build`는 마지막에 `scripts/prerender.mjs`를 실행해 화면을 HTML로 만들어 `dist/index.html`에 넣습니다. 검색엔진과 JavaScript를 실행하지 않는 도구도 본문을 읽을 수 있습니다.

컴포넌트가 처음 그려질 때 `window`, 현재 시각, 임의의 값을 쓰면 빌드가 실패하거나 화면이 어긋납니다. 이런 값은 `useEffect`나 이벤트 안에서 사용합니다.

### Vite base 경로

커스텀 도메인은 사이트 루트에서 열리므로 `vite.config.js`에 `base: '/'`가 설정되어 있습니다. `public/CNAME` 값은 `johnk.co.kr`입니다.

### 커스텀 도메인 (2026-09-09)

DNS는 카페24(`ns1.hosting.co.kr` 등)에서 관리합니다. `woorimal.johnk.co.kr` 레코드는 건드리지 않습니다.

| 유형 | 호스트 | 값 |
|------|--------|-----|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `jinmo78.github.io` |
| A | `woorimal` | (기존 서버, 변경 없음) |

HTTPS는 GitHub Pages Let's Encrypt 인증서가 발급된 뒤 Settings → Pages에서 **Enforce HTTPS**를 켭니다. 기존 `https://jinmo78.github.io/Portfolio/` 는 `https://johnk.co.kr/` 로 리다이렉트됩니다.

---

## 변경 이력

- [CHANGELOG.md](../CHANGELOG.md) — 버전별 요약
