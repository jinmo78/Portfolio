// 문의 섹션의 선택 항목입니다. 여기서 바꾸면 화면과 문의 메일에 함께 반영됩니다.
// 금액과 기간은 사이트에 싣지 않습니다. 저장소가 공개되어 있으므로 이 파일에도 적지 않습니다.

export const terms = { label: '금액·기간', value: '추후 협의' }

// ── 1. 카테고리 ───────────────────────────────────────────────
// kinds가 하나뿐인 카테고리는 종류를 묻지 않고 바로 옵션을 보여 줍니다.
// options에는 아래 '2. 옵션 이름'의 이름을 적습니다. 적은 순서대로 화면에 나옵니다.
export const categories = [
  {
    id: 'maintenance',
    icon: 'server',
    title: '유지보수',
    summary: '운영 중인 서비스를 맡기고 싶을 때',
    placeholder: '예: 가끔 사이트가 느려지는데 원인을 모르겠습니다.',
    kinds: [
      {
        id: 'maintenance',
        title: '월 유지보수',
        includes: '코드·서버 인수, 수정 요청 처리, 장애 대응',
        options: ['serverMove', 'speedUp', 'renewal', 'securityCheck', 'featureChange'],
      },
    ],
  },
  {
    id: 'web',
    icon: 'layers',
    title: '웹·시스템 개발',
    summary: '홈페이지나 업무 시스템이 필요할 때',
    placeholder: '만들고 싶은 것이나 참고할 서비스를 적어 주세요.',
    kinds: [
      {
        id: 'homepage',
        title: '홈페이지',
        summary: '회사·매장 소개, 랜딩 페이지',
        includes: '디자인, 모바일 화면, 도메인 연결',
        options: ['login', 'payment', 'admin', 'booking', 'dataMove', 'externalApi', 'multilingual'],
      },
      {
        id: 'system',
        title: '웹·업무 시스템',
        summary: '주문, 재고, 정산, 회원 서비스',
        includes: '화면·DB 설계, 로그인, 관리자 화면',
        options: ['payment', 'booking', 'externalApi', 'dataMove', 'notification', 'excelReport', 'aiFeature', 'multilingual'],
      },
    ],
  },
  {
    id: 'app',
    icon: 'mobile',
    title: '앱 개발',
    summary: 'iOS·Android 앱을 만들 때',
    placeholder: '어떤 앱인지, 비슷한 앱이 있는지 적어 주세요.',
    kinds: [
      {
        id: 'app',
        title: '모바일 앱',
        includes: '화면 설계, iOS·Android 앱, 스토어 등록',
        options: ['login', 'payment', 'admin', 'notification', 'chat', 'externalApi', 'aiFeature', 'multilingual'],
      },
    ],
  },
  {
    id: 'ai',
    icon: 'spark',
    title: 'AI 자동화',
    summary: '챗봇, 문서 검색, 반복 업무 자동화',
    placeholder: '지금 손으로 하고 있는 일을 적어 주세요.',
    kinds: [
      {
        id: 'ai',
        title: 'AI 기능·업무 자동화',
        includes: '업무 분석, AI 모델 연결, 시험과 배포',
        options: ['docSearch', 'ocr', 'excelReport', 'messenger', 'externalApi', 'admin', 'dataMove'],
      },
    ],
  },
]

// ── 2. 옵션 이름 ──────────────────────────────────────────────
// 여러 카테고리가 같은 옵션을 함께 씁니다. 여기서 바꾸면 모든 곳에 적용됩니다.
export const options = {
  // 개발 옵션
  login: '회원가입·로그인',
  payment: '결제',
  admin: '관리자 화면',
  booking: '예약·주문',
  chat: '실시간 채팅',
  notification: '푸시·문자 알림',
  externalApi: '외부 서비스 연동',
  dataMove: '기존 데이터 이전',
  multilingual: '다국어',

  // AI 옵션
  aiFeature: 'AI 기능 추가',
  docSearch: '사내 문서 검색(RAG)',
  ocr: '문서·영수증 인식(OCR)',
  excelReport: '엑셀·보고서 자동화',
  messenger: '슬랙·카카오톡 연결',

  // 유지보수를 시작할 때 한 번 하는 작업
  serverMove: '서버 이전',
  speedUp: '느린 화면·DB 개선',
  renewal: '오래된 시스템 개편',
  securityCheck: '보안·백업 점검',
  featureChange: '기능 추가·수정',
}

// ── 3. 추가 질문 ──────────────────────────────────────────────
// 유지보수를 고르면 운영 환경을, 개발을 고르면 희망 시기를 묻습니다.
export const environments = ['홈페이지', '웹·업무 시스템', '모바일 앱', '서버·데이터베이스', 'AI·업무 자동화', '잘 모름']
export const deadlines = ['2~4주 이내 (급함)', '1~2개월 이내', '3개월 이내', '미정']

// 항목을 고르지 않고 문의만 남기는 선택지
export const unsure = {
  id: 'unsure',
  icon: 'help',
  title: '아직 잘 모르겠어요',
  summary: '상황을 알려 주시면 어떻게 진행하면 좋을지 말씀드리겠습니다.',
  placeholder: '한두 줄만 적으셔도 됩니다.',
}
