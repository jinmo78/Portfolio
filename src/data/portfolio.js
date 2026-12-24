import profileImage from '../assets/profile-anime.webp'
import certAiEngineering from '../assets/certificates/ai-engineering.jpg'
import certPythonData from '../assets/certificates/python-data.jpg'

export const site = {
  name: 'John.K',
  role: 'Freelance AI Developer',
  identityLead: '기획부터 운영까지 직접 하는,',
  identityTail: '프리랜서 AI 개발자',
  tagline:
    '22년+ 다양한 개발 경험으로 웹·앱과 AI 서비스를 만들어 드립니다.',
  email: 'ilovejs97@gmail.com',
  profileImage,
}

export const channels = [
  {
    type: '블로그',
    name: '엉클트루',
    description: '이슈와 일상을 다루는 블로그',
    href: 'https://uncletrue.tistory.com/',
  },
  {
    type: '블로그',
    name: '엉클트루의 AI 개발 노트',
    description: 'AI 에이전트·자동화와 웹 개발 기록',
    href: 'https://truelab-dev.tistory.com/',
  },
  {
    type: '유튜브',
    name: '밤의 여백',
    description: '고전으로 짚는 철학과 처세',
    href: 'https://www.youtube.com/@nightmargin_kr',
  },
  {
    type: '유튜브',
    name: '사람의 편지',
    description: '위로와 희망을 전하는 노래',
    href: 'https://www.youtube.com/@letter_to_human',
  },
  {
    type: '유튜브',
    name: '그때의 주파수',
    description: '8090 가요와 추억의 노래',
    href: 'https://www.youtube.com/@johnk.5879',
  },
]

export const navItems = [
  { id: 'intro', label: '소개' },
  { id: 'tech', label: '기술스택' },
  { id: 'projects', label: '프로젝트' },
  { id: 'experience', label: '경력' },
  { id: 'certificates', label: '수료증' },
  { id: 'contact', label: '연락처' },
]

export const certificates = [
  {
    title: '프로 캠프 AI 서비스 엔지니어링 트랙 9기',
    issuer: '스파르타클럽',
    period: '2026.04.20 — 2026.08.11',
    issued: '2026.09.03',
    image: certAiEngineering,
  },
  {
    title: '데이터 분석 파이썬 종합반',
    issuer: '스파르타클럽',
    period: '2026.04.13 — 2026.08.12',
    issued: '2026.09.03',
    image: certPythonData,
  },
]

export const skillBadges = [
  { name: 'Python', accent: 'emerald' },
  { name: 'FastAPI', accent: 'emerald' },
  { name: 'OpenAI', accent: 'emerald' },
  { name: 'LangChain', accent: 'emerald' },
  { name: 'LangGraph', accent: 'emerald' },
  { name: 'RAG', accent: 'emerald' },
  { name: 'OCR', accent: 'emerald' },
  { name: 'Streamlit', accent: 'emerald' },
  { name: 'Flutter', accent: 'sky' },
  { name: 'React', accent: 'sky' },
  { name: 'Next.js', accent: 'sky' },
  { name: 'TypeScript', accent: 'sky' },
  { name: 'Supabase', accent: 'sky' },
  { name: 'Node.js', accent: 'emerald' },
  { name: 'PHP', accent: 'emerald' },
  { name: 'MariaDB', accent: 'emerald' },
  { name: 'Git', accent: 'sky' },
]

export const techStack = [
  {
    category: 'AI / Agent',
    items: ['Python', 'FastAPI', 'OpenAI', 'LangChain', 'LangGraph', 'RAG', 'OCR', 'Streamlit'],
  },
  {
    category: '앱·프론트',
    items: ['Flutter', 'React', 'Next.js', 'TypeScript'],
  },
  {
    category: '백엔드·DB',
    items: ['Supabase', 'Node.js', 'PHP', 'MariaDB'],
  },
  {
    category: '업무 (SI)',
    items: ['PHP', 'MariaDB', 'JavaScript', 'HTML/CSS', 'Linux'],
  },
  {
    category: '게임 & 기타',
    items: ['Godot', 'GDScript', 'Git', 'Figma'],
  },
]

export const experiences = [
  {
    company: 'DEJAY',
    role: '개발팀 수석연구원',
    sector: 'AI',
    period: '2020.07 — 2026.12',
    description:
      '웹 서비스 개발·운영과 서버·데이터베이스 관리를 담당했습니다.',
    highlights: [
      '스파르타클럽 프로캠프 AI 서비스 엔지니어링 트랙 9기 수료(2026.04–08, 국비지원). LangChain/LangGraph Agent, RAG(FAISS), OCR/PDF, n8n 업무 자동화.',
      'Windows 및 Linux 서버 환경 운영·관리',
      'Oracle, MariaDB, MySQL, MS-SQL 데이터베이스 연동 및 유지보수',
    ],
    tech: [
      'Python',
      'FastAPI',
      'OpenAI',
      'ASP',
      'PHP',
      'JSP',
      'JavaScript',
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Flutter',
      'Dart',
      'Oracle',
      'MySQL',
      'MS-SQL',
      'MariaDB',
      'Supabase',
      'Node.js',
      'Git',
      'Linux',
    ],
  },
  {
    company: '내일투어',
    role: 'E-BIZ팀 차장(수석연구원)',
    sector: 'WEB',
    period: '2019.05 — 2020.01',
    description: '여행·E-BIZ 플랫폼 사이트 개발 및 유지보수 업무를 수행했습니다.',
    highlights: ['사이트 신규 기능 개발', '운영 중 이슈 대응 및 유지보수'],
    tech: ['ASP', 'PHP', 'MySQL'],
  },
  {
    company: '기가월드',
    role: '웹개발팀',
    sector: 'WEB',
    period: '2018.04 — 2019.04',
    description: '쇼핑몰 구축·운영과 Windows 서버 세팅·운영을 담당했습니다.',
    highlights: ['쇼핑몰 구축 및 운영', 'Windows 서버 환경 구성·관리'],
    tech: ['ASP', 'PHP', 'MySQL', 'Windows Server', 'Wowza', 'WebRTC'],
  },
  {
    company: '더이엔엠',
    role: '웹팀 사원(연구원)',
    sector: 'WEB',
    period: '2014.12 — 2018.04',
    description: '팝콘티비·셀럽티비 등 미디어 플랫폼 신규 런칭, 리뉴얼 및 사이트 운영을 담당했습니다.',
    highlights: [
      '팝콘티비 홈페이지 리뉴얼 및 운영',
      '셀럽티비 신규 런칭·리뉴얼 및 운영',
    ],
    tech: ['Classic ASP', 'MS-SQL', 'Windows', 'Wowza', 'WebRTC'],
  },
  {
    company: '애드캡슐소프트',
    role: '개발팀 과장(선임연구원)',
    sector: 'SI',
    period: '2011.10 — 2014.12',
    description: '대기업·공공기관 웹사이트 구축 및 유지보수 SI 프로젝트를 다수 수행했습니다.',
    highlights: [
      '후지필름 아스타리프트 브랜드 사이트 신규 구축',
      'KT 올레비즈·S-OIL·세븐일레븐 등 사이트 개발·운영',
      '한국전파진흥협회 PHP 기반 사이트 유지보수',
    ],
    tech: ['Classic ASP', 'PHP', 'MySQL', 'MS-SQL'],
  },
  {
    company: '드림교육',
    role: '시스템운영 대리(주임연구원)',
    sector: 'WEB',
    period: '2010.10 — 2011.08',
    description: 'Classic ASP·MS-SQL 기반 LMS 시스템 유지보수, 사이트 리뉴얼 및 운영을 담당했습니다.',
    highlights: ['LMS 시스템 유지보수', '교육 사이트 리뉴얼 및 운영'],
    tech: ['Classic ASP', 'MS-SQL', 'Windows'],
  },
  {
    company: '워킹홀리데이협회',
    role: '마케팅 대리(주임연구원)',
    sector: 'WEB',
    period: '2008.03 — 2010.09',
    description: 'Classic ASP·MS-SQL 기반 회사 홈페이지 신규 개발 및 운영을 담당했습니다.',
    highlights: ['홈페이지 신규 개발', '콘텐츠·채널 관리 및 사이트 운영'],
    tech: ['Classic ASP', 'MS-SQL'],
  },
  {
    company: '프리랜서',
    role: '웹개발자',
    sector: 'FREELANCE',
    period: '2007.04 — 2008.02',
    description: 'Classic ASP·PHP로 쇼핑몰 및 기업 사이트 신규 개발·유지보수 업무를 수행했습니다.',
    highlights: ['쇼핑몰 신규 개발', '기업 홈페이지 구축 및 유지보수'],
    tech: ['Classic ASP', 'PHP', 'MySQL'],
  },
  {
    company: '비바빅스',
    role: '개발팀 대리(주임연구원)',
    sector: 'WEB',
    period: '2005.11 — 2007.03',
    description: 'Classic ASP·PHP로 쇼핑몰 및 기업 사이트 신규 개발·유지보수 업무를 수행했습니다.',
    highlights: ['쇼핑몰 신규 개발', '기업 홈페이지 구축 및 유지보수'],
    tech: ['Classic ASP', 'PHP', 'MySQL'],
  },
  {
    company: '오티에이치이',
    role: 'R&D사업부 사원(연구원)',
    sector: 'WEB',
    period: '2004.05 — 2005.10',
    description: 'Classic ASP·PHP를 활용한 쇼핑몰·기업 사이트 신규 개발 및 유지보수를 담당했습니다.',
    highlights: ['쇼핑몰·기업 사이트 신규 개발', '사이트 유지보수 및 기능 개선'],
    tech: ['Classic ASP', 'PHP'],
  },
]

export const projects = [
  {
    title: '루미',
    slogan: '대화를 기억하고 이어 쓰는 AI 캐릭터',
    category: 'AI',
    categoryLabel: 'AI AGENT APP',
    description:
      '장면 선택, 자유 채팅/에피소드, 대화 기억, 다음 발화 제안, 스튜디오. Flutter + FastAPI + OpenAI + Supabase. Android/iOS 배포.',
    tech: ['Flutter', 'FastAPI', 'OpenAI', 'Supabase'],
    link: 'https://my-app-policies-blond.vercel.app/ko/apps/lumi',
    linkLabel: '앱 소개',
    appStoreUrl: 'https://apps.apple.com/kr/app/id6794529020',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jinmo78.lumi',
  },
  {
    title: 'PDF OCR 웹앱',
    category: 'Python',
    categoryLabel: 'PYTHON WEBAPP',
    description:
      'FastAPI+Streamlit 웹앱. EasyOCR로 영수증 상품명·금액을 추출하고, Render 메모리 한계로 OCR을 Hugging Face Space로 분리했습니다.',
    tech: ['Python', 'FastAPI', 'Streamlit', 'EasyOCR'],
    status: '준비중',
  },
  {
    title: '나의 스크랩',
    slogan: '웹에서 본 좋은 정보, 기기 안에만 모아 두는 스크랩 앱',
    category: 'Flutter',
    categoryLabel: 'ON-DEVICE OCR',
    description:
      '온디바이스 OCR·로컬 SQLite·공유하기·백업을 지원합니다. 데이터는 서버에 올리지 않습니다.',
    tech: ['Flutter', 'Dart', 'SQLite'],
    link: 'https://my-app-policies-blond.vercel.app/ko/apps/my-scrap',
    linkLabel: '앱 소개',
    appStoreUrl: 'https://apps.apple.com/kr/app/%EB%82%98%EC%9D%98-%EC%8A%A4%ED%81%AC%EB%9E%A9/id6793531420',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jinmo.myscrap&hl=ko',
  },
  {
    title: 'insquare',
    slogan: '초대한 사람들과만 나누는 프라이빗 사진 공간',
    category: 'Flutter',
    categoryLabel: 'FLUTTER APP',
    description:
      '공개 피드가 없는 프라이빗 사진 공간. 방을 만들고 초대·QR로만 입장하며, Google·Apple·카카오 로그인을 지원합니다.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    link: 'https://my-app-policies-blond.vercel.app/ko/apps/insquare',
    linkLabel: '앱 소개',
  },
  {
    title: '우리말 달인',
    slogan: '실시간으로 겨루는 우리말 퀴즈',
    category: 'Game',
    categoryLabel: 'MULTIPLAYER GAME',
    description:
      '맞춤법·어휘를 부저 퀴즈로 겨루는 실시간 멀티플레이 게임. 솔로 연습, 초대 코드 친구 플레이, 실시간 대전을 지원하고 Google 로그인으로 기록을 이어갈 수 있습니다.',
    tech: ['Expo', 'TypeScript', 'Socket.io', 'Fastify'],
  },
  {
    title: '정산 계산기',
    slogan: '모임 지출을 나눠 계산하고 계좌로 안내하는 정산 도구',
    category: 'Next.js',
    categoryLabel: 'NEXT.JS WEBAPP',
    description:
      '이메일 가입 후 모임을 만들고 지출을 나눠 계산합니다. 이름·계좌를 저장하고 초대 코드로 참가자를 부르며, 송금은 하지 않는 계산 도구입니다.',
    tech: ['Next.js', 'TypeScript', 'Supabase'],
    link: 'https://jeongsan-calculator.vercel.app',
  },
  {
    title: '삼국지: 무장편성록',
    slogan: '삼국지 장수로 부대를 짜는 덱빌딩 전략 게임',
    category: 'Game',
    categoryLabel: 'DECK-BUILDING GAME',
    description:
      '장수를 모아 6인 부대를 편성하고 시너지 연쇄 전법으로 싸우는 웹 게임. 자동 전투 엔진과 상대 맞춤 편성 추천을 갖췄고, 설치와 오프라인 플레이를 지원합니다.',
    tech: ['React', 'TypeScript', 'Firebase', 'PWA'],
    link: 'https://jinmo78.github.io/ThreeKingdoms/',
    linkLabel: '플레이하기',
  },
  {
    title: 'Marble Runner 3D',
    slogan: '네온 트랙을 질주하는 3D 볼 롤러 게임',
    category: 'Game',
    categoryLabel: '3D WEB GAME',
    description:
      '스테이지, 타임어택, 무한 러너 모드를 제공하는 3D 아케이드 게임. 모바일 기울기 조향과 PWA 설치를 지원합니다.',
    tech: ['Three.js', 'cannon-es', 'JavaScript', 'PWA'],
    link: 'https://jinmo78.github.io/marble-runner-3d/',
    linkLabel: '플레이하기',
  },
  {
    title: 'Stat Eleven',
    slogan: '데이터로 승부하는 축구 매니지먼트',
    category: 'Game',
    categoryLabel: 'SIMULATION GAME',
    description:
      '포메이션과 전술 상성을 반영해 90분 경기를 1분 단위로 시뮬레이션하는 축구 매니지먼트 게임. 스쿼드 구성, 영입, 리그 운영을 브라우저에서 즐길 수 있습니다.',
    tech: ['React', 'TypeScript', 'Zustand', 'Supabase'],
    link: 'https://jinmo78.github.io/StatEleven/',
    linkLabel: '플레이하기',
  },
  {
    title: '이슈 블로그 자동화',
    slogan: '이슈 선정부터 초안·삽화·검수까지',
    category: 'AI',
    categoryLabel: 'AI AUTOMATION',
    description:
      '이슈 선정, 리서치, 초안 작성, 삽화 제작, 검수를 단계별로 잇는 블로그 콘텐츠 파이프라인. 정해진 일정에 자동 실행되고, 완성본은 사람이 확인합니다.',
    tech: ['Python', 'n8n', 'Claude'],
    link: 'https://uncletrue.tistory.com/',
    linkLabel: '블로그 보기',
  },
  {
    title: '기술 블로그 스튜디오',
    slogan: '역할을 나눈 AI 에이전트의 콘텐츠 제작',
    category: 'AI',
    categoryLabel: 'AI AGENT WORKFLOW',
    description:
      '설계, 개발, 칼럼, 편집 등 역할을 나눈 AI 에이전트로 기술 콘텐츠를 기획하고 제작하는 워크플로.',
    tech: ['Python', 'n8n', 'Claude', 'PHP'],
    link: 'https://truelab-dev.tistory.com/',
    linkLabel: '블로그 보기',
  },
  {
    title: '밤의 여백',
    slogan: '철학·처세 유튜브 쇼츠 자동화',
    category: 'AI',
    categoryLabel: 'VIDEO AUTOMATION',
    description:
      '동서양 고전을 소재로 한 쇼츠와 롱폼 영상 제작을 자동화한 파이프라인. 음성, 배경 이미지, 자막을 합성해 영상을 만듭니다.',
    tech: ['Python', 'n8n', 'FFmpeg'],
    link: 'https://www.youtube.com/@nightmargin_kr',
    linkLabel: '유튜브 보기',
  },
  {
    title: '뮤직비디오 스튜디오',
    slogan: '음원과 이미지로 만드는 가사 영상',
    category: 'Python',
    categoryLabel: 'VIDEO AUTOMATION',
    description:
      '음원, 가사, 이미지를 넣으면 가사 자막이 들어간 본편과 세로형 쇼츠를 자동으로 렌더링하는 제작 도구.',
    tech: ['Python', 'FFmpeg', 'Whisper'],
    link: 'https://www.youtube.com/@letter_to_human',
    linkLabel: '유튜브 보기',
  },
  {
    title: 'HealthCoach',
    slogan: '식단·운동·목표를 관리하는 개인 건강 코치',
    category: 'Flutter',
    categoryLabel: 'HYBRID APP',
    description:
      '목표 날짜에 맞춰 식단과 운동 계획을 관리하는 앱. ChatGPT용 요청문을 만들고 답변을 붙여넣으면 플랜으로 저장하며, 데이터는 폰 안에만 보관합니다.',
    tech: ['Flutter', 'Next.js', 'SQLite'],
    status: '개인용 앱',
  },
  {
    title: '능곡5구역 재개발',
    slogan: '공개 자료로 정리한 재개발 정보 사이트',
    category: 'Web',
    categoryLabel: 'INFO SITE',
    description:
      '능곡5구역 재개발의 사업 개요, 입지, 추진 현황을 공개 자료로 안내하는 정보 사이트.',
    tech: ['HTML', 'JavaScript', 'Vercel'],
    link: 'https://n5.johnk.co.kr/',
    linkLabel: '사이트 보기',
  },
  {
    title: '내 주식 현황',
    slogan: '보유 주식을 한눈에 보는 모바일 웹앱',
    category: 'Web',
    categoryLabel: 'PWA',
    description:
      '국내·미국 보유 주식의 시세와 현황을 보여주는 웹앱. 보유 내역은 브라우저에만 저장하고, 시세는 Cloudflare Workers 프록시로 조회합니다.',
    tech: ['JavaScript', 'PWA', 'Cloudflare Workers'],
    link: 'https://jinmo78.github.io/my-stocks/',
  },
  {
    title: '운동 기록',
    slogan: '출발·도착 버튼으로 남기는 운동 시간',
    category: 'Web',
    categoryLabel: 'WEB APP',
    description:
      '큰 버튼과 글자로 어르신도 쓰기 쉽게 만든 운동 기록 웹앱. GPS로 거리와 평균 속도를 계산하고, 로그인 없이 기록을 브라우저에 저장합니다.',
    tech: ['HTML', 'JavaScript', 'Geolocation'],
    link: 'https://jinmo78.github.io/exercise-log/',
  },
  {
    title: '1941 Galaxy',
    slogan: '한 손으로 즐기는 종스크롤 슈팅',
    category: 'Godot',
    categoryLabel: 'GODOT GAME',
    description:
      '프롭 전투기로 탄막을 피하고 보스를 격파하는 캐주얼 슈팅 게임. 자동 발사·캠페인·협동 모드를 제공하며, 최고 점수는 기기에 저장됩니다.',
    tech: ['Godot 4', 'GDScript'],
    link: 'https://my-app-policies-blond.vercel.app/ko/apps/shooter-1941',
    linkLabel: '앱 소개',
  },
  {
    title: '앱 소개 · 약관',
    slogan: '출시 앱의 소개와 개인정보·이용약관을 한곳에',
    category: 'Next.js',
    categoryLabel: 'APP HUB',
    description:
      '루미, 나의 스크랩, INSQUARE 등 개인 앱의 소개·개인정보처리방침·이용약관을 제공하는 허브. Markdown을 Next.js로 렌더링합니다.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    link: 'https://my-app-policies-blond.vercel.app/ko',
    linkLabel: '사이트 보기',
  },
  {
    title: '금손95 재고관리',
    category: 'PHP',
    categoryLabel: 'INVENTORY SYSTEM',
    description:
      '의료기기 재고·입출고·주문·거래처를 관리하는 웹 기반 재고관리 시스템. ABC 분석·재고 실사 지원.',
    tech: ['PHP', 'MariaDB', 'PhpSpreadsheet'],
    link: '#',
  },
  {
    title: 'React 포트폴리오',
    category: 'React',
    categoryLabel: 'REACT WEBAPP',
    description: 'Tailwind CSS 기반 다크모드 개발자 포트폴리오 웹사이트.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    link: 'https://johnk.co.kr/',
  },
]
