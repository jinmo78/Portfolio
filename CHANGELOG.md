# Changelog

이 프로젝트의 주요 변경 이력입니다.

## [2.1.0] — 2026-12-24

### 문의

- 첫 화면 버튼을 월간 관리, 건별 프로젝트, 상황 진단 세 갈래로 변경
- 문의 섹션에 상황 카드와 유형별 문의 양식 추가 (작성한 내용이 채워진 메일을 여는 방식)

---

## [2.0.0] — 2026-12-24

### 전면 개편

- 채용용 포트폴리오에서 외주·협업 클라이언트를 위한 1인 스튜디오 사이트로 전환
- 서비스 3가지, 대표 프로젝트 4개, 접힌 프로젝트 목록, 압축한 경력으로 재구성
- 밝은 단색 디자인과 Pretendard 적용, 모바일 하단 문의 바와 이메일 복사 추가
- 빌드할 때 본문을 HTML에 포함해 검색엔진이 바로 읽을 수 있게 변경
- 화면 이미지 슬롯과 와이어프레임 추가, 공유 이미지와 파비콘 교체

---

## [1.7.0] — 2026-09-09

### 배포

- 커스텀 도메인 `https://johnk.co.kr/` 연결 (GitHub Pages)
- Vite `base`를 `/`로 변경, `public/CNAME` 추가
- `www`는 apex로 리다이렉트. `woorimal.johnk.co.kr`은 기존 DNS 유지

---

## [1.6.3] — 2026-09-03

### 수료증

- 스파르타클럽 수료증 2장 추가: AI 서비스 엔지니어링 트랙 9기, 데이터 분석 파이썬 종합반

---

## [1.6.2] — 2026-08-22

### 기술 스택

- 출시 앱 기준으로 Python, Fastify, Socket.io, SQLite, OpenAI 배지 추가
- 웹·모바일·백엔드·AI·게임 순으로 배지 재배치

---

## [1.6.1] — 2026-08-22

### 개인 프로젝트

- 프로젝트 카드에서 GitHub Code 버튼 제거

---

## [1.6.0] — 2026-08-22

### 개인 프로젝트

- 출시 앱 6개를 정책 사이트 기준으로 반영: 우리말 달인, 정산 계산기, insquare, 1941 Galaxy, 나의 스크랩, 루미
- 플레이스홀더(Flutter 일정 앱, Godot 퍼즐) 제거
- App Store / Google Play / 앱 소개 / GitHub 버튼을 프로젝트 카드에 추가
- 기술 배지에 Expo, FastAPI, Supabase, Firebase, TypeScript 추가

---

## [1.5.1] — 2026-06-28

### 모바일 UX

- 개인 프로젝트·회사 경력 모바일 기본 표시 **3개**로 통일
- 각 섹션 **더 보기** 버튼으로 나머지 항목 펼침
- 경력 섹션 모바일/데스크톱 설명 문구 분리

---

## [1.5.0] — 2026-06-28

### 콘텐츠 · 브랜딩 · 배포 준비

- 표시 이름 **John.K**로 통일, 태그라인·연락처(이메일만) 정리
- 애니메 스타일 프로필 이미지 및 OG 공유 이미지(`og-image.png`) 추가
- Open Graph / Twitter Card 메타 태그 (카카오톡 링크 미리보기)

### 프로젝트 · 경력

- 실제 프로젝트 7개 등록, Live Demo URL 연결
- `ProjectCarousel.jsx` — 모바일 3개+더보기, 데스크톱 6개 슬라이드 캐러셀
- 이력서 기반 경력 10건, 22년+ 라벨, 기술 스택·성과 상세 보강
- 경력 섹션 데스크톱 내부 스크롤 + 스크롤 체이닝

### UI / UX

- Intro 모바일·PC 레이아웃 조정 (헤드라인, CTA, 프로필 간격)
- `ScrollToTopButton` 추가
- 경력 섹션 설명 2줄 고정 표시
- 푸터 단순화 (`© {year} John.K`)

---

## [1.4.0] — 2026-06-26

### Experience 섹션 리디자인

- 버티컬 타임라인 (`border-l-2 border-slate-800`) 적용
- 2단 분할: 왼쪽 기간·직무·SI 배지 / 오른쪽 업무 성과
- 에메랄드 체크 아이콘 성과 목록
- 경력 카드 하단 기술 태그 (`PHP 8.4`, `MariaDB` 등) 노출
- `portfolio.js`에 `sector`, `tech` 필드 추가

---

## [1.3.0] — 2026-06-26

### Project 카드 UI 개편

- `ProjectCard.jsx` 컴포넌트 분리
- 네온 카테고리 라벨 (`FLUTTER APP`, `GODOT GAME`, `REACT WEBAPP`)
- 호버 시 `scale-[1.02]` + 에메랄드/스카이 테두리·그림자
- **Live Demo** (filled) / **GitHub Code** (outline) CTA 버튼

---

## [1.2.0] — 2026-06-26

### Hero · Tech Stack 업그레이드

- Hero 2열 레이아웃 (아이덴티티 + 프로필 이미지 영역)
- 대형 헤드라인: *"플랫폼을 넘나드는 솔루션 빌더, 개발자 강진모입니다."*
- `TechBadge.jsx` — 인터랙티브 기술 배지 스타일
- `skillBadges` 데이터 분리
- 프로필 정보 업데이트: 강진모, ilovejs97@gmail.com

---

## [1.1.0] — 2026-06-26

### 테크 다크모드 테마 전면 개편

- 배경 `#0B0F19` + `GlowBackground` 글로우·그리드 패턴
- Slate 팔레트 + Emerald/Sky 포인트 컬러
- Sticky 글래스모피즘 네비게이션
- 섹션 순서 재배치: Hero → Tech → Projects → Experience → Contact
- `max-w-5xl` 레이아웃 확장

---

## [1.0.1] — 2026-06-26

### GitHub Pages 배포

- `.github/workflows/deploy.yml` GitHub Actions 워크플로우
- `vite.config.js` `base: '/Portfolio/'` 설정
- README 배포 가이드 추가

---

## [1.0.0] — 2026-06-26

### 초기 프로젝트 생성

- Vite + React + Tailwind CSS 4 스캐폴딩
- 섹션: 소개, 기술스택, 회사경력, 개인프로젝트, 연락처
- `portfolio.js` 데이터 분리 구조
- GitHub 저장소 생성 및 최초 push
