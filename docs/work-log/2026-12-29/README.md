# 2026년 12월 29일 JOHN.K 작업 일지

[운영 홈페이지](https://johnk.co.kr/)에 선택형 문의 양식, [AI 글투 검사기](https://johnk.co.kr/tools/slop-check/), 게임·앱 쇼케이스를 추가하고 배포했다. 모든 시각은 한국 시간(KST) 기준이다.

## 변경 내용

- 문의 섹션에서 카테고리와 필요한 항목을 고르면 문의 메일이 작성된다. 금액과 기간은 사이트에 정해 두지 않고 '추후 협의'로만 안내한다.
- AI 글투 검사기를 별도 페이지로 추가했다. 12가지 규칙으로 글을 검사하고 고치는 방법을 보여 준다. 브라우저 안에서만 동작해 외부 API와 사용 비용이 없다.
- 웹게임 3개를 사이트 안에서 바로 실행하고, 앱 화면을 크게 볼 수 있게 했다.
- 개발 서버에서만 열리는 개인 작업실을 추가했다. 배포 결과에는 들어가지 않는다.
- 여러 페이지를 빌드하도록 바꾸고 테스트(`npm test`)를 추가했다.
- 혼자 관리할 때 볼 유지보수 가이드를 작성했다.

| 주요 파일 | 작업 내용 |
| --- | --- |
| [inquiry.js](../../../src/data/inquiry.js), [features/inquiry](../../../src/features/inquiry) | 문의 항목과 양식 |
| [features/slop](../../../src/features/slop), [tools/slop-check](../../../tools/slop-check/index.html) | 글투 검사 규칙, 점수, 화면 |
| [GameShowcase.jsx](../../../src/components/GameShowcase.jsx), [Dialog.jsx](../../../src/components/Dialog.jsx) | 게임 실행과 앱 화면 크게 보기 |
| [workspace](../../../workspace), [features/workspace](../../../src/features/workspace) | 개발 서버 전용 작업실 |
| [STUDIO_GUIDE.md](../../STUDIO_GUIDE.md) | 수정, 배포, 되돌리기, 백업 방법 |

## 검증 및 배포

| 시각 | 결과 |
| --- | --- |
| 20:49 | [문의 양식과 글투 검사기 ffb5e91](https://github.com/jinmo78/Portfolio/commit/ffb5e91) 커밋 |
| 21:05 | [쇼케이스와 작업실 281f306](https://github.com/jinmo78/Portfolio/commit/281f306) 커밋 |
| 21:07 | [유지보수 가이드 8909f4f](https://github.com/jinmo78/Portfolio/commit/8909f4f) 커밋 |
| 22:50 | main 병합 후 [GitHub Pages 배포 성공](https://github.com/jinmo78/Portfolio/actions/runs/52534529963) |
| 23:00 | 가이드 명령어 수정 후 [GitHub Pages 배포 성공](https://github.com/jinmo78/Portfolio/actions/runs/52536234153) |

- 테스트 22개, `npm run lint`, `npm run build`를 통과했다. 배포 환경과 같은 Node.js 20의 깨끗한 복사본에서도 통과했다.
- 빌드 결과를 Chrome 375px과 1366px에서 열어 오류와 가로 넘침이 없음을 확인했다.
- 배포 후 두 페이지와 이미지, 스크립트, 스타일 파일이 HTTP 200으로 응답하고, 작업실 관련 주소는 모두 404임을 확인했다.
- 운영 사이트에서 문의 메일 발송, 휴대폰의 Marble Runner 기울이기 조작, 게임 창 안의 Google 로그인을 직접 확인했다.

## 후속 점검

GitHub Actions에 Node.js 20 지원 종료 경고가 계속 표시된다. 배포는 정상이며, `actions/checkout`, `setup-node`, `upload-artifact`, `deploy-pages`의 버전을 점검한다.
