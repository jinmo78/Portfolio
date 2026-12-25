# 2026년 12월 25일 JOHN.K 작업 일지

[운영 홈페이지](https://johnk.co.kr/) 푸터에 **앱 소개 ↗** 링크를 추가하고 배포했다. 모든 시각은 한국 시간(KST) 기준이다.

## 변경 내용

- 기존 포트폴리오의 `appCatalog` 주소를 재사용해 [앱 소개](https://my-app-policies-blond.vercel.app/ko)와 [엉클트루](https://truelab-dev.tistory.com/)를 나란히 배치했다.
- 두 링크에 기존 외부 링크 컴포넌트를 사용했다. 새 탭으로 열리고 화살표와 민트색 호버 효과가 동일하게 적용된다.
- 모바일에서는 두 링크 아래에 저작권 정보를 배치했다. 프로젝트 문의 버튼, 이메일 복사 기능, 문의 폼과 다른 섹션은 그대로 유지했다.

| 변경 파일 | 작업 내용 |
| --- | --- |
| [Footer.jsx](../../../src/components/Footer.jsx) | 앱 소개 링크 추가 및 블로그와 함께 내비게이션으로 구성 |
| [index.css](../../../src/index.css) | 푸터 링크 간격, 호버 효과, 모바일 정렬 조정 |

## 검증 및 배포

| 시각 | 결과 |
| --- | --- |
| 16:29 | [코드 변경 c098b44](https://github.com/jinmo78/Portfolio/commit/c098b44) 커밋 |
| 16:32 | main 반영 후 GitHub Actions 실행 |
| 16:33 | [GitHub Pages 배포 성공](https://github.com/jinmo78/Portfolio/actions/runs/51748105905) |

- 로컬에서 `npm run lint`, `npm run build`, `git diff --check`를 통과했다.
- 1440, 1024, 768, 390, 360, 320px에서 두 링크가 겹치지 않고 터치 영역 높이가 44px 이상임을 확인했다.
- 배포 후 운영 사이트에서 HTTP 200 응답을 확인했다. 1440px과 390px에서 링크 배치를 재검증하고 앱 소개 링크가 지정한 주소로 새 탭에서 열리는지 확인했다.

## 후속 점검

배포는 성공했으며 GitHub Actions에 Node.js 20 지원 종료 관련 경고가 표시됐다. 향후 배포 워크플로의 액션 버전을 점검한다.
