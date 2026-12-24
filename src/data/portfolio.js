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
  positioning: 'Maintenance & Development',
  email: 'ilovejs97@gmail.com',
  // 줄이 바뀌는 단위로 나눕니다. 마지막 줄이 포인트 색으로 표시됩니다.
  headline: ['담당자가 없는 서비스,', '맡아서 관리합니다.'],
  intro: ['코드와 서버를 넘겨받아 수정과 장애 대응을 합니다.', '새로운 개발도 의뢰하실 수 있습니다.'],
}

export const navItems = [
  { id: 'services', label: '서비스' },
  { id: 'work', label: '작업' },
  { id: 'about', label: '경력' },
  { id: 'contact', label: '문의하기' },
]

// 앞의 두 개는 한 줄에 두 칸, 뒤의 세 개는 세 칸으로 놓입니다. 그림은 ServiceVisual.jsx에서 id로 연결합니다.
export const services = [
  {
    id: 'maintenance',
    icon: 'server',
    title: '유지보수·운영',
    description: '다른 곳에서 만든 서비스도 맡습니다. 코드와 서버를 넘겨받아 수정 요청과 장애를 처리하고, 느린 부분을 고칩니다.',
    scope: ['담당자가 떠난 서비스 인수', '기능 수정과 장애 대응', 'DB·서버 속도 개선', '서버 관리와 이전', '오래된 시스템 개편', 'AI로 만든 서비스의 배포·오류 해결'],
    inquiry: 'monthly',
    action: '유지보수 상담',
  },
  {
    id: 'system',
    icon: 'layers',
    title: '웹·업무 시스템 개발',
    description: '회원, 주문, 재고, 정산처럼 회사 업무에 맞춘 시스템을 만듭니다. 데이터베이스와 서버까지 함께 구축합니다.',
    scope: ['관리자·업무 시스템', '쇼핑몰·예약·회원 서비스', '재고·주문·거래처 관리', 'DB 설계와 외부 API 연동'],
    inquiry: 'project',
    action: '시스템 개발 견적',
  },
  {
    id: 'app',
    icon: 'mobile',
    title: '모바일 앱 개발',
    description: 'iOS와 Android 앱을 한 번에 개발합니다. 화면 설계부터 앱스토어 등록까지 해 드립니다.',
    scope: ['iOS·Android 앱', '로그인·알림·결제 연동', '앱 서버와 관리자 화면', '스토어 등록과 심사 대응'],
    inquiry: 'project',
    action: '앱 개발 견적',
    shots: [
      { src: insquareLogin, alt: 'INSQUARE의 소셜 로그인 화면' },
      { src: scrapOcr, alt: '나의 스크랩의 메모 등록 화면' },
    ],
  },
  {
    id: 'agent',
    icon: 'spark',
    title: 'AI 개발·업무 자동화',
    description: '사내 문서를 찾아 답하는 AI, 영수증을 읽어 입력하는 자동화처럼 반복 업무를 줄이는 기능을 만듭니다. 지금 쓰시는 시스템에도 붙일 수 있습니다.',
    scope: ['AI 챗봇·에이전트', '사내 문서 검색(RAG)', '문서·영수증 인식(OCR)', '엑셀·보고서 자동화'],
    inquiry: 'project',
    action: 'AI 개발 견적',
  },
  {
    id: 'homepage',
    icon: 'browser',
    title: '홈페이지 제작',
    description: '회사 소개, 매장 안내, 행사 페이지를 만듭니다. 디자인부터 도메인 연결까지 해 드립니다.',
    scope: ['회사·매장 홈페이지', '랜딩·이벤트 페이지', '기존 홈페이지 리뉴얼', '도메인·호스팅 연결'],
    inquiry: 'project',
    action: '홈페이지 견적',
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

export const contact = {
  title: '어떤 일로 찾으셨나요?',
  description: '해당하는 항목을 고르고 간단히 적어 주세요. 기획서는 없어도 됩니다.',
}

// 첫 화면 버튼, 상황 카드, 문의 양식이 모두 이 목록을 씁니다.
export const inquiryTypes = [
  {
    id: 'monthly',
    cta: '유지보수 상담',
    ctaStyle: 'primary',
    title: '유지보수·운영',
    summary: '운영 중인 서비스를 맡기고 싶을 때',
    situations: [
      '담당자가 없거나 퇴사해서 불안해요.',
      '자잘한 수정이나 장애가 매달 생겨요.',
      '오래된 시스템을 관리해 줄 사람이 필요해요.',
    ],
    fields: [
      {
        name: 'environment',
        type: 'checks',
        label: '운영 중인 환경',
        options: ['홈페이지', '웹·업무 시스템', '모바일 앱', '서버·데이터베이스', 'AI·업무 자동화', '잘 모름'],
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
    cta: '프로젝트 의뢰하기',
    ctaStyle: 'secondary',
    title: '프로젝트 의뢰',
    summary: '홈페이지, 앱, 시스템, AI를 새로 만들 때',
    situations: [
      '회사 홈페이지를 새로 만들고 싶어요.',
      'AI로 초안은 만들었는데 배포랑 연동에서 막혔어요.',
      '엑셀 보고서랑 수작업을 자동화하고 싶어요.',
    ],
    fields: [
      {
        name: 'result',
        type: 'checks',
        label: '필요한 결과물',
        options: ['홈페이지', '웹·업무 시스템', '모바일 앱', 'AI·업무 자동화', '기타'],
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
        options: ['150만 원 이하', '150~400만 원', '400~1,000만 원', '1,000만 원 이상', '견적 후 결정'],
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
    cta: '먼저 상담만 받아 보기',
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
