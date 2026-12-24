import profileImage from '../assets/profile-avatar.webp'
import lumiHome from '../assets/shots/lumi-home.webp'
import lumiScene from '../assets/shots/lumi-scene.webp'
import scrapFolders from '../assets/shots/scrap-folders.webp'
import scrapOcr from '../assets/shots/scrap-ocr.webp'
import insquareLogin from '../assets/shots/insquare-login.webp'
import insquareRoom from '../assets/shots/insquare-room.webp'

export const appCatalog = 'https://my-app-policies-blond.vercel.app/ko'
const appPage = `${appCatalog}/apps`

export const site = {
  name: 'JOHN.K',
  positioning: 'Independent AI & Product Studio',
  email: 'ilovejs97@gmail.com',
  intro: [
    '웹 서비스를 개발하고 서버를 운영한 지 22년이 됐습니다.',
    '지금은 모바일 앱과 AI 업무 도구도 만듭니다.',
    '첫 상담부터 출시 후 관리까지 제가 직접 맡습니다.',
  ],
  profileImage,
}

export const navItems = [
  { id: 'services', label: '서비스' },
  { id: 'work', label: '작업' },
  { id: 'about', label: '소개' },
  { id: 'contact', label: '문의하기' },
]

export const experience = [
  { icon: 'history', title: '22년 개발 경력', detail: '2004년부터 웹·기업 시스템 구축' },
  { icon: 'spark', title: 'AI & Automation', detail: 'AI Agent · RAG · 업무 자동화' },
  { icon: 'mobile', title: 'iOS & Android', detail: 'Flutter 앱 개발과 스토어 출시' },
  { icon: 'server', title: 'Backend & Infra', detail: 'PHP · DB · Linux 서버 운영' },
]

export const services = [
  {
    id: 'backend',
    icon: 'server',
    title: '웹 서비스 유지보수',
    description: '기존 개발자가 떠난 뒤에도 서비스를 계속 운영할 수 있도록 코드와 서버를 인수합니다. 장애가 잦거나 느린 부분부터 원인을 찾아 고칩니다.',
    scope: ['웹 서비스 유지보수와 장애 대응', 'ASP·PHP 레거시 정비와 이전', 'DB·서버 성능 개선', 'Linux·Windows 서버 운영'],
    tech: 'PHP, Node.js, MariaDB, MS-SQL, Oracle',
    related: '기업·미디어 서비스 구축',
    project: 'enterprise',
    inquiry: 'monthly',
    action: '유지보수 상담',
  },
  {
    id: 'agent',
    icon: 'spark',
    title: 'AI Agent·업무 자동화',
    description: '직원이 매번 규정을 찾아 답하거나 영수증을 보고 금액을 입력하는 일을 줄입니다. 사내 문서 검색과 데이터 추출 기능을 지금 쓰는 업무 도구에 연결합니다.',
    scope: ['사내 문서 검색(RAG)', '대화형 AI 에이전트 개발', '반복 업무 자동화', '기존 업무 도구와 API 연동'],
    tech: 'Python, FastAPI, LangGraph, OpenAI, n8n',
    related: 'PDF OCR 웹앱',
    project: 'pdf-ocr',
    inquiry: 'project',
    action: 'AI 자동화 견적',
  },
  {
    id: 'app',
    icon: 'mobile',
    title: '웹·모바일 앱 개발과 출시',
    description: '아이디어나 시제품을 보고 첫 출시에 꼭 필요한 기능을 함께 정합니다. 화면을 설계하고 로그인과 데이터 저장 기능을 붙여 웹에 배포하거나 앱스토어에 등록합니다.',
    scope: ['Flutter 기반 iOS·Android 앱 개발', '웹 서비스 기획과 개발', 'API·백엔드 구축과 소셜 로그인', '스토어 등록과 심사 대응'],
    tech: 'Flutter, Next.js, Firebase, Supabase',
    related: '루미',
    project: 'lumi',
    inquiry: 'project',
    action: '앱·웹 개발 견적',
    shots: [
      { src: insquareLogin, alt: 'INSQUARE의 소셜 로그인 화면' },
      { src: scrapOcr, alt: '나의 스크랩의 메모 등록 화면' },
    ],
  },
]

export const featured = [
  {
    id: 'lumi',
    title: '루미',
    role: '앱 설계·개발, AI 대화 서버 구축, 양대 스토어 출시',
    kind: 'AI 캐릭터 대화 앱',
    problem:
      'AI 캐릭터와 대화하다 보면 앞에서 한 얘기를 잊어버리거나, 다음에 할 말이 막힐 때가 많습니다. 그래서 지난 대화를 기억하고 다음에 할 말도 추천하게 만들었습니다.',
    tech: 'Flutter, FastAPI, OpenAI, Supabase',
    frame: 'phone',
    shots: [
      { src: lumiScene, alt: '루미에서 캐릭터와 대화하는 화면' },
      { src: lumiHome, alt: '루미의 이야기 목록 화면' },
    ],
    detail: `${appPage}/lumi`,
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/id6794529020' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.jinmo78.lumi' },
    ],
  },
  {
    id: 'scrap',
    title: '나의 스크랩',
    role: '앱 개발, 기기 내 OCR·검색 구현, 양대 스토어 출시',
    kind: '온디바이스 OCR 스크랩 앱',
    problem:
      '링크나 캡처를 저장해 놓고 나중에 못 찾는 일이 많습니다. 그래서 폴더로 정리하고 검색할 수 있게 했습니다. 사진 속 글자 인식은 서버를 거치지 않고 휴대폰에서 처리합니다.',
    tech: 'Flutter, SQLite, 온디바이스 OCR',
    frame: 'phone',
    shots: [
      { src: scrapFolders, alt: '나의 스크랩 앱의 폴더 목록 화면' },
      { src: scrapOcr, alt: '사진 속 글자를 읽어 메모로 저장하는 화면' },
    ],
    detail: `${appPage}/my-scrap`,
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/kr/app/%EB%82%98%EC%9D%98-%EC%8A%A4%ED%81%AC%EB%9E%A9/id6793531420',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.jinmo.myscrap&hl=ko',
      },
    ],
  },
  {
    id: 'pdf-ocr',
    title: 'PDF OCR 웹앱',
    role: '웹 화면 개발, 문서 인식 서버와 API 구축',
    kind: '영수증 자동 정리',
    problem:
      '영수증을 보고 일일이 입력하던 상품명과 금액을 자동으로 뽑아 줍니다. 메모리를 많이 쓰는 OCR은 별도 서버에서 돌립니다.',
    tech: 'Python, FastAPI, Streamlit, EasyOCR',
    frame: 'browser',
    wireframe: 'receipt',
    shots: [],
    links: [],
    status: '데모 준비 중',
  },
  {
    id: 'insquare',
    title: 'INSQUARE',
    role: '앱 개발, 로그인·초대 기능 구현, App Store 출시',
    kind: '초대로만 입장하는 사진 공유 앱',
    problem:
      '가까운 사람끼리만 사진을 공유할 앱이 마땅치 않았습니다. 그래서 공개 피드를 없애고, 초대 코드나 QR을 받은 사람만 들어올 수 있게 했습니다.',
    tech: 'Flutter, Firebase, Google·Apple·카카오 로그인',
    frame: 'phone',
    shots: [
      { src: insquareRoom, alt: 'INSQUARE의 사진 공유 방 화면' },
      { src: insquareLogin, alt: 'INSQUARE의 소셜 로그인 화면' },
    ],
    detail: `${appPage}/insquare`,
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/insquare/id6771190865' },
    ],
  },
]

export const archive = [
  {
    group: 'AI·자동화',
    items: [
      { title: '이슈 블로그 자동화', summary: '이슈 선정부터 초안, 삽화, 검수까지 처리하는 블로그 제작 도구', href: 'https://uncletrue.tistory.com/' },
      { title: '기술 블로그 스튜디오', summary: '여러 AI 에이전트가 역할을 나눠 기술 글을 만드는 도구', href: 'https://truelab-dev.tistory.com/' },
      { title: '밤의 여백', summary: '고전을 소재로 한 쇼츠와 롱폼 영상 제작 자동화', href: 'https://www.youtube.com/@nightmargin_kr' },
      { title: '뮤직비디오 스튜디오', summary: '음원, 가사, 이미지로 가사 영상을 만드는 렌더링 도구', href: 'https://www.youtube.com/@letter_to_human' },
    ],
  },
  {
    group: '웹·앱',
    items: [
      { title: '금손95 재고관리', summary: '의료기기 재고, 입출고, 주문, 거래처를 관리하는 시스템' },
      { title: '정산 계산기', summary: '모임 지출을 나눠 계산하고 계좌로 안내하는 웹앱', href: 'https://jeongsan-calculator.vercel.app', detail: `${appPage}/jeongsan-calculator` },
      { title: 'HealthCoach', summary: '목표 날짜에 맞춰 식단과 운동을 관리하는 개인용 앱' },
      { title: '능곡5구역 재개발', summary: '공개 자료로 정리한 재개발 정보 사이트', href: 'https://n5.johnk.co.kr/' },
      { title: '내 주식 현황', summary: '국내·미국 보유 주식을 한눈에 보는 모바일 웹앱', href: 'https://jinmo78.github.io/my-stocks/' },
      { title: '운동 기록', summary: '큰 버튼으로 쉽게 쓰는 운동 시간·거리 기록 웹앱', href: 'https://jinmo78.github.io/exercise-log/' },
      { title: '앱 소개·약관', summary: '출시한 앱의 소개와 약관을 모은 사이트', href: appCatalog },
    ],
  },
  {
    group: '게임',
    items: [
      { title: '삼국지: 무장편성록', summary: '장수로 부대를 짜는 덱빌딩 전략 웹게임', href: 'https://jinmo78.github.io/ThreeKingdoms/' },
      { title: 'Marble Runner 3D', summary: '기울기로 조종하는 3D 볼 롤러 웹게임', href: 'https://jinmo78.github.io/marble-runner-3d/' },
      { title: 'Stat Eleven', summary: '경기를 1분 단위로 계산하는 축구 매니지먼트', href: 'https://jinmo78.github.io/StatEleven/' },
      { title: '우리말 달인', summary: '맞춤법과 어휘로 겨루는 실시간 퀴즈 게임', detail: `${appPage}/woorimal-dalin` },
      { title: '1941 Galaxy', summary: '한 손으로 즐기는 종스크롤 슈팅 게임', detail: `${appPage}/shooter-1941` },
    ],
  },
]

export const about = {
  title: '2004년부터 웹을 만들어 왔습니다.',
  body: '쇼핑몰과 교육 사이트로 시작해 대기업 홈페이지와 미디어 플랫폼을 만들었습니다. 직접 서버와 데이터베이스를 운영하며 배운 점을 지금의 AI 서비스와 앱 개발에도 적용합니다. 출시한 뒤에 누가, 어떻게 관리할지까지 설계할 때 함께 생각합니다.',
  career: [
    {
      period: '2020–2026',
      company: 'DEJAY',
      role: '개발팀 수석연구원',
      summary: '웹 서비스 개발과 운영, Windows·Linux 서버와 데이터베이스 관리',
    },
    {
      period: '2014–2018',
      company: '더이엔엠',
      role: '웹팀 연구원',
      summary: '팝콘티비 리뉴얼과 운영, 셀럽티비 신규 런칭',
    },
    {
      period: '2011–2014',
      company: '애드캡슐소프트',
      role: '개발팀 선임연구원',
      summary: 'KT 올레비즈, S-OIL, 세븐일레븐 등 기업 사이트 개발과 운영',
    },
  ],
  others:
    '이 밖에 내일투어, 기가월드, 드림교육, 워킹홀리데이협회, 비바빅스, 오티에이치이에서 일했고, 2007년에는 프리랜서로 쇼핑몰과 기업 사이트를 만들었습니다.',
  education: '스파르타클럽 AI 서비스 엔지니어링 트랙 9기, 데이터 분석 파이썬 종합반 수료(2026)',
}

export const contact = {
  title: '어떤 일로 찾으셨나요?',
  description: '해당하는 항목을 고르고 간단히 적어 주세요. 기획서는 없어도 됩니다.',
}

// 첫 화면 버튼, 상황 카드, 문의 양식이 모두 이 목록을 씁니다.
export const inquiryTypes = [
  {
    id: 'monthly',
    cta: '운영·유지보수 상담',
    ctaStyle: 'primary',
    title: '월간 관리',
    summary: '운영 중인 서비스를 맡기고 싶을 때',
    situations: [
      '담당자가 없거나 퇴사해서 불안해요.',
      '자잘한 수정이나 장애가 매달 생겨요.',
      '오래된 PHP·DB·서버를 관리해 줄 사람이 필요해요.',
    ],
    fields: [
      {
        name: 'environment',
        type: 'checks',
        label: '운영 중인 환경',
        options: ['PHP·웹사이트', '모바일 앱', 'DB·리눅스 서버', 'AI 자동화·API 연동', '잘 모름'],
      },
      {
        name: 'budget',
        type: 'select',
        label: '월 예산',
        options: ['월 80만 원 이하', '월 150만 원 이하', '월 250만 원 이하', '월 250만 원 초과', '협의 필요'],
      },
      {
        name: 'message',
        type: 'text',
        label: '가장 급한 문제',
        placeholder: '예: 가끔 사이트가 느려지는데 원인을 모르겠습니다.',
      },
    ],
  },
  {
    id: 'project',
    cta: '앱 출시·AI 자동화 프로젝트 견적',
    ctaStyle: 'secondary',
    title: '건별 프로젝트',
    summary: '만들 것이 정해져 있을 때',
    situations: [
      '이번 분기 안에 앱이나 자동화를 출시해야 해요.',
      'AI로 초안은 만들었는데 배포랑 연동에서 막혔어요.',
      '엑셀 보고서랑 수작업을 자동화하고 싶어요.',
    ],
    fields: [
      {
        name: 'result',
        type: 'checks',
        label: '필요한 결과물',
        options: ['웹·앱 출시', 'AI로 만든 초안 배포·수습', '이커머스·광고 데이터 자동화', 'RAG·OCR 사내 도구', '기타'],
      },
      {
        name: 'deadline',
        type: 'select',
        label: '희망 완료 시기',
        options: ['2~4주 이내 (급함)', '1~2개월 이내', '3개월 이내', '미정'],
      },
      {
        name: 'budget',
        type: 'select',
        label: '예산',
        options: ['150~400만 원', '400~1,000만 원', '1,000만 원 이상', '견적 후 결정'],
      },
      {
        name: 'message',
        type: 'text',
        label: '프로젝트 설명',
        placeholder: '만들고 싶은 것이나 참고할 서비스를 적어 주세요.',
      },
    ],
  },
  {
    id: 'unsure',
    cta: '아직 정해지지 않았습니다 (상황 진단)',
    ctaStyle: 'text',
    title: '아직 잘 모르겠어요',
    summary: '상황을 알려 주시면 어떻게 진행하면 좋을지 말씀드리겠습니다.',
    situations: [],
    fields: [
      {
        name: 'message',
        type: 'text',
        label: '지금 상황',
        required: true,
        placeholder: '한두 줄만 적으셔도 됩니다.',
      },
    ],
  },
]

export const channels = [
  { type: '블로그', name: '엉클트루', href: 'https://uncletrue.tistory.com/' },
  { type: '블로그', name: '엉클트루의 AI 개발 노트', href: 'https://truelab-dev.tistory.com/' },
  { type: '유튜브', name: '밤의 여백', href: 'https://www.youtube.com/@nightmargin_kr' },
  { type: '유튜브', name: '사람의 편지', href: 'https://www.youtube.com/@letter_to_human' },
  { type: '유튜브', name: '그때의 주파수', href: 'https://www.youtube.com/@johnk.5879' },
]
