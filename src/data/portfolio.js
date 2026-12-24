import profileImage from '../assets/profile-avatar.webp'
import lumiHome from '../assets/shots/lumi-home.webp'
import lumiScene from '../assets/shots/lumi-scene.webp'
import scrapFolders from '../assets/shots/scrap-folders.webp'
import scrapOcr from '../assets/shots/scrap-ocr.webp'
import insquareLogin from '../assets/shots/insquare-login.webp'
import insquareRoom from '../assets/shots/insquare-room.webp'

const appPage = 'https://my-app-policies-blond.vercel.app/ko/apps'

export const site = {
  name: 'John.K',
  email: 'ilovejs97@gmail.com',
  // 줄이 바뀌어도 되는 단위로 나눕니다.
  headline: ['AI 기능부터', '앱 출시, 서버까지', '한 사람이 맡습니다.'],
  intro:
    '22년 경력 개발자가 운영하는 1인 AI\u2060·\u2060프로덕트 스튜디오입니다. 상담한 사람이 직접 설계하고 개발합니다.',
  profileImage,
}

export const navItems = [
  { id: 'services', label: '서비스' },
  { id: 'work', label: '작업' },
  { id: 'about', label: '소개' },
]

// 가운데(세 번째) 화면이 가장 앞에 보입니다. 모바일에서는 가운데 세 개만 표시됩니다.
export const heroShots = [
  { src: scrapOcr, alt: '나의 스크랩 앱의 메모 등록 화면' },
  { src: insquareLogin, alt: 'INSQUARE 앱의 로그인 화면' },
  { src: scrapFolders, alt: '나의 스크랩 앱의 폴더 목록 화면' },
  { src: lumiScene, alt: '루미 앱의 캐릭터 대화 화면' },
  { src: insquareRoom, alt: 'INSQUARE 앱의 사진 공유 방 화면' },
]

export const services = [
  {
    id: 'agent',
    title: 'AI Agent·RAG 구축',
    description:
      '자료를 찾아 답하고, 매번 손으로 옮기던 일을 AI가 처리하게 만듭니다. 쓰던 업무 도구와 연결하는 일까지 맡습니다.',
    scope: ['대화형 AI 에이전트', '문서를 근거로 답하는 검색(RAG)', '반복 업무 자동화'],
    tech: 'Python, FastAPI, LangGraph, OpenAI, n8n',
    related: '루미, 블로그·영상 제작 자동화',
  },
  {
    id: 'app',
    title: '크로스플랫폼 앱 MVP 출시',
    shots: [
      { src: insquareLogin, alt: 'INSQUARE의 소셜 로그인 화면' },
      { src: scrapOcr, alt: '나의 스크랩의 메모 등록 화면' },
    ],
    description:
      '하나의 코드로 iOS와 Android 앱을 함께 만듭니다. 화면 설계부터 스토어 심사와 출시까지 이어서 진행합니다.',
    scope: ['iOS·Android 동시 개발', '소셜 로그인과 데이터 연동', '스토어 등록과 심사 대응'],
    tech: 'Flutter, Next.js, Firebase, Supabase',
    related: '루미, 나의 스크랩, INSQUARE',
  },
  {
    id: 'backend',
    title: '백엔드·DB 아키텍처 고도화',
    description:
      '운영 중인 시스템의 느린 쿼리와 오래된 구조를 점검하고, 서비스에 맞는 순서로 고쳐 나갑니다.',
    scope: ['DB 구조와 쿼리 개선', 'ASP·PHP 레거시 정비와 이전', 'Linux·Windows 서버 운영'],
    tech: 'PHP, Node.js, MariaDB, MS-SQL, Oracle',
    related: '금손95 재고관리, 기업·미디어 사이트 구축',
  },
]

// shots를 비우고 wireframe만 두면 와이어프레임이 대신 표시됩니다.
export const featured = [
  {
    id: 'lumi',
    title: '루미',
    kind: 'AI 캐릭터 대화 앱',
    problem:
      'AI 캐릭터와의 대화는 맥락이 끊기고, 다음에 할 말을 찾기도 어렵습니다. 지난 대화를 기억하고 이어갈 말을 제안하게 만들었습니다.',
    tech: 'Flutter, FastAPI, OpenAI, Supabase',
    frame: 'phone',
    shots: [
      { src: lumiScene, alt: '루미에서 캐릭터와 대화하는 화면' },
      { src: lumiHome, alt: '루미의 이야기 목록 화면' },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/id6794529020' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.jinmo78.lumi' },
      { label: '앱 소개', href: `${appPage}/lumi` },
    ],
  },
  {
    id: 'scrap',
    title: '나의 스크랩',
    kind: '온디바이스 OCR 스크랩 앱',
    problem:
      '저장한 링크와 캡처는 흩어지면 다시 찾기 어렵습니다. 폴더와 검색으로 모으고, 사진 속 글자는 서버로 보내지 않고 기기 안에서 읽습니다.',
    tech: 'Flutter, SQLite, 온디바이스 OCR',
    frame: 'phone',
    shots: [{ src: scrapOcr, alt: '사진 속 글자를 읽어 메모로 저장하는 화면' }],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/kr/app/%EB%82%98%EC%9D%98-%EC%8A%A4%ED%81%AC%EB%9E%A9/id6793531420',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.jinmo.myscrap&hl=ko',
      },
      { label: '앱 소개', href: `${appPage}/my-scrap` },
    ],
  },
  {
    id: 'pdf-ocr',
    title: 'PDF OCR 웹앱',
    kind: '영수증 자동 정리',
    problem:
      '영수증을 보고 손으로 옮겨 적던 상품명과 금액을 자동으로 추출합니다. 메모리를 많이 쓰는 OCR은 별도 서버로 분리했습니다.',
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
    kind: '초대로만 입장하는 사진 공유 앱',
    problem:
      '가까운 사람끼리만 사진을 나눌 공간이 필요했습니다. 공개 피드를 없애고, 초대 코드나 QR을 받은 사람만 방에 들어오게 했습니다.',
    tech: 'Flutter, Firebase, Google·Apple·카카오 로그인',
    frame: 'phone',
    shots: [{ src: insquareRoom, alt: 'INSQUARE의 사진 공유 방 화면' }],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/insquare/id6771190865' },
      { label: '앱 소개', href: `${appPage}/insquare` },
    ],
  },
]

export const archive = [
  {
    group: 'AI·자동화',
    items: [
      { title: '이슈 블로그 자동화', summary: '이슈 선정부터 초안, 삽화, 검수까지 잇는 제작 파이프라인', href: 'https://uncletrue.tistory.com/' },
      { title: '기술 블로그 스튜디오', summary: '역할을 나눈 AI 에이전트로 기술 콘텐츠를 만드는 워크플로', href: 'https://truelab-dev.tistory.com/' },
      { title: '밤의 여백', summary: '고전을 소재로 한 쇼츠와 롱폼 영상 제작 자동화', href: 'https://www.youtube.com/@nightmargin_kr' },
      { title: '뮤직비디오 스튜디오', summary: '음원, 가사, 이미지로 가사 영상을 만드는 렌더링 도구', href: 'https://www.youtube.com/@letter_to_human' },
    ],
  },
  {
    group: '웹·앱',
    items: [
      { title: '금손95 재고관리', summary: '의료기기 재고, 입출고, 주문, 거래처를 관리하는 시스템' },
      { title: '정산 계산기', summary: '모임 지출을 나눠 계산하고 계좌로 안내하는 웹앱', href: 'https://jeongsan-calculator.vercel.app' },
      { title: 'HealthCoach', summary: '목표 날짜에 맞춰 식단과 운동을 관리하는 개인용 앱' },
      { title: '능곡5구역 재개발', summary: '공개 자료로 정리한 재개발 정보 사이트', href: 'https://n5.johnk.co.kr/' },
      { title: '내 주식 현황', summary: '국내·미국 보유 주식을 한눈에 보는 모바일 웹앱', href: 'https://jinmo78.github.io/my-stocks/' },
      { title: '운동 기록', summary: '큰 버튼으로 쉽게 쓰는 운동 시간·거리 기록 웹앱', href: 'https://jinmo78.github.io/exercise-log/' },
      { title: '앱 소개·약관', summary: '출시한 앱의 소개와 약관을 모은 사이트', href: 'https://my-app-policies-blond.vercel.app/ko' },
    ],
  },
  {
    group: '게임',
    items: [
      { title: '삼국지: 무장편성록', summary: '장수로 부대를 짜는 덱빌딩 전략 웹게임', href: 'https://jinmo78.github.io/ThreeKingdoms/' },
      { title: 'Marble Runner 3D', summary: '기울기로 조종하는 3D 볼 롤러 웹게임', href: 'https://jinmo78.github.io/marble-runner-3d/' },
      { title: 'Stat Eleven', summary: '경기를 1분 단위로 계산하는 축구 매니지먼트', href: 'https://jinmo78.github.io/StatEleven/' },
      { title: '우리말 달인', summary: '맞춤법과 어휘로 겨루는 실시간 퀴즈 게임' },
      { title: '1941 Galaxy', summary: '한 손으로 즐기는 종스크롤 슈팅 게임', href: `${appPage}/shooter-1941` },
    ],
  },
]

export const about = {
  title: '2004년부터 웹을 만들어 왔습니다.',
  body: '쇼핑몰과 교육 사이트에서 시작해 대기업 홈페이지와 미디어 플랫폼을 거쳤고, 지금은 AI 서비스와 앱을 만들어 직접 출시하고 운영합니다.',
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
  title: '만들고 싶은 것을 메일로 알려 주세요.',
  description: '1인 AI\u2060·\u2060프로덕트 스튜디오 의뢰와 협업 문의를 받습니다. 정리되지 않은 아이디어도 괜찮습니다.',
  checklist: ['만들거나 고치고 싶은 것', '원하는 시작 시기와 일정', '생각하는 예산 범위', '참고할 서비스나 자료'],
}

export const channels = [
  { type: '블로그', name: '엉클트루', href: 'https://uncletrue.tistory.com/' },
  { type: '블로그', name: '엉클트루의 AI 개발 노트', href: 'https://truelab-dev.tistory.com/' },
  { type: '유튜브', name: '밤의 여백', href: 'https://www.youtube.com/@nightmargin_kr' },
  { type: '유튜브', name: '사람의 편지', href: 'https://www.youtube.com/@letter_to_human' },
  { type: '유튜브', name: '그때의 주파수', href: 'https://www.youtube.com/@johnk.5879' },
]
