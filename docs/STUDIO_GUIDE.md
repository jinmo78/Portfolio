# 유지보수 가이드

혼자서 사이트를 고치고 배포할 때 보는 문서입니다. 디자인 기준과 도메인 설정은 [PROJECT.md](PROJECT.md)에 있습니다.

> 이 저장소는 공개되어 있습니다. 단가, 개인 경로, 비밀 키, 작업 프롬프트는 커밋하지 않습니다.

## 1. 수정하고 배포하는 순서

처음 한 번, 또는 `package.json`이 바뀌었을 때 설치합니다.

```bash
npm install
```

개발 서버를 켜고 http://localhost:5173 에서 확인하며 고칩니다. 끄려면 `Ctrl+C`를 누릅니다.

```bash
npm run dev
```

다 고치면 테스트(문의 항목, 글투 규칙, 작업실), 코드 검사, 빌드를 차례로 실행합니다.

```bash
npm test
npm run lint
npm run build
```

세 가지 검사를 모두 통과하면 커밋합니다. **`main`에 push하면 johnk.co.kr에 자동으로 배포됩니다.** 배포 결과는 [GitHub Actions](https://github.com/jinmo78/Portfolio/actions)에서 봅니다.

배포한 뒤 문제가 생기면 해당 커밋을 되돌려 다시 push합니다. 먼저 커밋 번호를 찾습니다.

```bash
git log --oneline -5
```

일반 커밋은 이렇게 되돌립니다.

```bash
git revert 커밋번호
```

제목이 `Merge branch ...`인 병합 커밋은 `-m 1`을 붙입니다.

```bash
git revert -m 1 병합커밋번호
```

되돌린 내용을 배포합니다.

```bash
git push origin main
```

> 명령어 뒤에 `#`으로 설명을 붙이지 않습니다. Mac 터미널(zsh)은 붙여넣은 `#` 뒤의 글자도 명령으로 읽어 오류가 납니다.

## 2. 무엇을 고치려면 어떤 파일을 보나

| 고칠 것 | 파일 |
|---|---|
| 첫 화면 문구, 서비스 설명, 앱·게임·작업 목록, 메뉴 | `src/data/portfolio.js` |
| 문의 카테고리와 선택 항목 | `src/data/inquiry.js` |
| 문의 양식 화면 / 메일 내용 | `src/features/inquiry/InquiryForm.jsx` / `inquiry.js` |
| 글투 검사 규칙 | `src/features/slop/rules.js` |
| 글투 점수 계산 / 바로 고치기와 교정 프롬프트 | `src/features/slop/analyze.js` / `fix.js` |
| 색, 글꼴, 간격 | `src/index.css` |
| 검색·공유 제목과 설명 | `index.html`, `tools/slop-check/index.html` |
| 작업실의 경로, 명령어, 프롬프트 | `workspace.local.json` (Git에 없음) |
| 작업실이 현황을 읽는 방법 | `workspace/readers.js` |

## 3. 문의 항목 바꾸기

`src/data/inquiry.js`만 고칩니다. 화면과 문의 메일에 함께 반영됩니다.

처음에 만든 견적 계산기(`estimate.js`)는 없습니다. 금액과 기간을 사이트에 싣지 않기로 하면서 이름을 `inquiry.js`로 바꾸고 숫자를 모두 지웠습니다. 이 파일에 금액을 적으면 `npm test`가 실패합니다.

**선택 항목 추가:** `options`에 이름을 넣고, 보여 줄 종류의 `options` 목록에도 넣습니다.

```js
// 2. 옵션 이름
export const options = {
  mapSearch: '지도·위치 검색',   // 추가
  ...
}

// 1. 카테고리 → 앱 개발 → kinds
options: ['login', 'payment', 'mapSearch', ...],   // 추가
```

- **이름만 바꾸기:** `options`의 오른쪽 글자만 고칩니다.
- **빼기:** 종류의 `options` 목록에서 지웁니다. 다른 곳에서도 쓰지 않으면 `options`에서도 지웁니다.
- **안내 문구 '추후 협의':** 맨 위의 `terms`를 고칩니다.
- **카테고리 `id` 바꾸기:** `src/data/portfolio.js`의 `inquiry`와 `inquiryActions`가 같은 `id`를 쓰므로 함께 고칩니다.

## 4. AI 글투 검사기 규칙 바꾸기

`src/features/slop/rules.js`의 `rules` 목록에 추가합니다. 화면의 설명과 교정 프롬프트에는 자동으로 들어갑니다.

```js
{
  id: 'conclusion',              // 다른 규칙과 겹치지 않는 영문 이름
  name: '‘결론적으로’ 반복',       // 화면에 나오는 이름
  limit: 1,                      // 3,500자 글에서 허용하는 횟수
  weight: 6,                     // 넘었을 때 점수에 반영하는 정도 (기존 규칙은 3~14)
  pattern: /결론적으로|요약하자면/g, // 찾을 표현. 끝에 g가 꼭 있어야 합니다.
  how: '이 말을 빼고 결론을 바로 씁니다.',
  before: '결론적으로 속도가 중요합니다.',
  after: '속도가 중요합니다.',
},
```

- **너무 자주 걸릴 때:** `limit`를 올리거나 `weight`를 내립니다. `limit: 0`은 한 번만 나와도 걸립니다.
- **규칙 끄기:** 그 규칙의 `{ ... },` 묶음을 지웁니다. 규칙마다 확인하는 테스트가 있는 경우 `tests/slop.test.js`에서도 지웁니다.
- **바로 고치기에 넣기:** 뜻이 절대 바뀌지 않는 표현만 `fix.js`의 `fixers`에 추가합니다. 넣지 않으면 고치는 방법만 보여 줍니다.
- **예문:** `after`가 그 규칙에 다시 걸리면 `npm test`가 실패합니다.

규칙은 `post_draft_v2`의 `automation/studio.py`와 `automation/prompts/style_korean.md`에서 가져왔습니다. 두 저장소는 연결되어 있지 않으니 한쪽을 바꾸면 다른 쪽도 직접 맞춥니다.

## 5. 로컬 작업실

`npm run dev`를 켜고 http://localhost:5173/workspace/ 를 엽니다. 개발 서버에서만 열리고 배포되지 않습니다.

### 설정 파일 구조

프로젝트 폴더 맨 위의 `workspace.local.json`입니다. 작업실의 '명령어·프롬프트 편집' 버튼으로도 열 수 있습니다. 저장한 뒤 작업실에서 새로고침을 누르면 반영됩니다.

| 항목 | 뜻 |
|---|---|
| `root` | 프로젝트들이 모여 있는 폴더 |
| `projects[].name` | 화면에 나오는 이름 |
| `projects[].dir` | `root` 아래의 폴더 이름 |
| `projects[].reader` | 현황을 읽는 방법(아래 표). 생략 가능 |
| `projects[].schedule` | 일정 안내 문구. 생략 가능 |
| `projects[].links` | `{ "label", "url" }` 목록 |
| `projects[].commands` | `{ "label", "run", "warn" }` 목록. 복사할 때 폴더 이동(`cd`)이 앞에 붙습니다. `warn`은 주의 문구 |
| `projects[].prompts` | `{ "label", "text" }` 또는 `{ "label", "file" }`. `file`은 그 프로젝트 폴더 안의 파일을 읽습니다 |

| `reader` | 읽는 것 |
|---|---|
| `postDraft` | `automation/state/날짜.json` |
| `blogStudio` | `automation/state/날짜.json`, `automation/series.json` |
| `nightMargin` | `drafts/publish_checklist.md` |
| `musicStudio` | `tracks/번호_곡명/` |
| 생략 | Git 현황만 |

### 새 프로젝트 추가

`projects` 목록에 묶음을 하나 넣습니다. 앞 묶음의 `}` 뒤에 쉼표를 붙입니다.

```json
{
  "name": "정산 계산기",
  "dir": "jeongsan-calculator",
  "commands": [{ "label": "개발 서버 켜기", "run": "npm run dev" }],
  "prompts": [{ "label": "오류 수정", "text": "README.md를 읽고 [증상]의 원인을 찾아 줘." }]
}
```

진행 상황까지 보여 주려면 `workspace/readers.js`의 `readers`에 읽는 함수를 추가합니다. `music` 함수가 가장 짧은 예시입니다.

### 백업과 복원

`workspace.local.json`은 Git에 올라가지 않습니다. 지우면 되살릴 수 없으므로 고칠 때마다 백업합니다. 아래 명령은 프로젝트 폴더에서 실행합니다.

백업: 오늘 날짜를 붙여 문서 폴더에 저장합니다.

```bash
mkdir -p ~/Documents/johnk-backup
cp workspace.local.json ~/Documents/johnk-backup/workspace-$(date +%Y-%m-%d).json
```

복원: 날짜를 백업한 날로 바꿔서 실행합니다. 지금 파일을 덮어씁니다.

```bash
cp ~/Documents/johnk-backup/workspace-2026-12-29.json workspace.local.json
```

파일 형식이 맞는지 확인합니다. `정상`이 나오면 됩니다.

```bash
node -e "JSON.parse(require('fs').readFileSync('workspace.local.json','utf8')); console.log('정상')"
```

컴퓨터가 고장 나도 남도록 백업 폴더를 외장 디스크나 비공개 클라우드에도 복사합니다. 새 컴퓨터에서는 복원한 뒤 `root`를 바꿉니다. 백업이 없으면 `workspace/config.example.json`을 복사해 다시 만듭니다.

## 6. 토큰을 아끼며 수정 요청하기

문구, 문의 항목, 프롬프트처럼 글자만 바꾸는 일은 2번 표의 파일을 직접 고치는 편이 가장 빠릅니다. AI에 맡길 때는 이렇게 합니다.

1. **파일 이름을 적습니다.** 전체를 훑는 비용이 가장 큽니다.
2. **한 번에 한 가지만 맡깁니다.** 끝나면 새 대화로 시작합니다.
3. **읽지 말 것을 적습니다.** `node_modules`, `dist`, `package-lock.json`, `src/assets`는 볼 필요가 없습니다.
4. **화면 문제는 해당 부분만 캡처해서** 보여 줍니다.

```text
[파일 경로]만 읽고 고쳐 줘. 다른 파일이 필요하면 먼저 이유를 말해 줘.
- 바꿀 것:
- 그대로 둘 것:
끝나면 npm test, npm run lint, npm run build를 실행하고 결과만 짧게 알려 줘.
커밋과 push는 하지 마.
```

| 요청 | 함께 적을 파일 |
|---|---|
| 앱·게임·서비스 추가 | `src/data/portfolio.js` |
| 문의 항목 수정 | `src/data/inquiry.js` |
| 문의 양식 동작 수정 | `src/features/inquiry/` 폴더 |
| 글투 규칙 추가 | `src/features/slop/rules.js`, `tests/slop.test.js` |
| 작업실 현황 오류 | `workspace/readers.js`, 형식이 바뀐 현황 파일 한 개 |
| 새 페이지 추가 | `vite.config.js`, `src/entry-server.jsx`, `tools/slop-check/index.html`, `src/SlopCheckPage.jsx`, `public/sitemap.xml` |
| 배포 실패 | GitHub Actions 오류 문구, `.github/workflows/deploy.yml`, `scripts/prerender.mjs` |

## 7. 자주 나는 문제

| 증상 | 확인할 것 |
|---|---|
| `Found another Vite dev process` | 이미 켜 둔 개발 서버가 있습니다. 그 창을 쓰거나 끄고 다시 켭니다 |
| 작업실에 '현황을 읽지 못했습니다' | `dir`, `root` 경로와 `reader` 이름 |
| 작업실에 '읽지 못했습니다: ... JSON' | 쉼표나 따옴표. 5번의 형식 확인 명령을 실행합니다 |
| 빌드 중 `본문이 비어 있습니다` | 화면을 처음 그릴 때 `window`나 현재 시각을 쓰지 않았는지. `useEffect` 안으로 옮깁니다 |
| 게임이 창에서 안 열림 | '새 탭에서 열기'로 되는지, 게임 주소가 바뀌지 않았는지 |
