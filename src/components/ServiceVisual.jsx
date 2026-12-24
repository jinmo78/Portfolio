import MediaSlot from './MediaSlot'

function AgentVisual() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-2xl border border-line bg-white p-2.5 text-sm shadow-card">
      <p className="ml-auto max-w-[94%] rounded-2xl rounded-br-sm bg-accent px-3.5 py-2 text-white">
        반품은 언제까지 받을 수 있어?
      </p>
      <div className="max-w-[96%] rounded-2xl rounded-tl-sm border border-line bg-[#f8f9fc] px-3.5 py-3">
        <p>
          상품을 받은 날부터 <mark className="rounded-sm bg-[#e2eaff] px-0.5 text-accent-strong">7일 안에</mark> 신청하면 받을 수 있습니다.
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-line pt-2.5 text-xs text-muted sm:text-[13px]">
          <p className="font-semibold text-ink">답변 근거</p>
          <p className="inline-flex items-center gap-1 rounded-full border border-[#dce5fb] bg-white px-2 py-0.5 font-medium text-accent-strong">
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5 shrink-0">
              <path d="M5 2.5h4l3 3v8H4v-11h1Zm2 5h2m-2 3h2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
            교환·반품 운영 기준, 3쪽
          </p>
        </div>
      </div>
      <p className="self-start rounded-lg border border-line bg-white px-3 py-1.5 text-[13px] text-muted">
        <span className="mr-1 font-semibold text-accent">다음 작업</span> 반품 접수서 초안 만들기
      </p>
    </div>
  )
}

function AppVisual({ shots }) {
  return (
    <div className="mx-auto flex w-full max-w-sm items-center justify-center gap-[6%] py-3">
      <MediaSlot {...shots[0]} className="w-[38%] max-w-32 -translate-y-2 -rotate-6" />
      <MediaSlot {...shots[1]} className="w-[38%] max-w-32 translate-y-2 rotate-6" />
    </div>
  )
}

const tables = [
  { name: '거래처', fields: ['거래처 번호', '이름'], x: 12, y: 20 },
  { name: '주문', fields: ['주문 번호', '거래처 번호', '상품 번호'], x: 242, y: 20, active: true },
  { name: '상품', fields: ['상품 번호', '재고 수량'], x: 242, y: 166 },
  { name: '입출고', fields: ['상품 번호', '변동 수량'], x: 12, y: 166 },
]

function SystemVisual() {
  return (
    <svg viewBox="0 0 424 282" className="mx-auto w-full max-w-[25rem]" role="img" aria-label="거래처, 주문, 상품, 입출고 테이블이 연결된 DB 구조 예시">
      {tables.map(({ name, fields, x, y, active }) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <rect y="3" width="170" height={45 + fields.length * 23} rx="11" fill="#e6ebf4" />
          <rect width="170" height={45 + fields.length * 23} rx="11" fill="#fff" stroke={active ? '#7995e1' : '#d7dfe9'} />
          <path d="M1 11a10 10 0 0 1 10-10h148a10 10 0 0 1 10 10v25H1Z" fill={active ? '#eaf0ff' : '#f6f8fb'} />
          <text x="15" y="24" fontSize="18" fontWeight="700" fill={active ? '#173ca6' : '#181b23'}>{name}</text>
          <path d="M1 36h168" stroke={active ? '#dce6ff' : '#e5e7eb'} />
          {fields.map((field, index) => (
            <g key={field} transform={`translate(0 ${58 + index * 23})`}>
              <circle cx="18" cy="-5" r="2.5" fill={index === 0 ? '#5278e0' : '#a5afc1'} />
              <text x="29" fontSize="16" fill="#535b68">{field}</text>
            </g>
          ))}
        </g>
      ))}
      <path d="M182 68h60m85 66v32m-85 48h-60" fill="none" stroke="#7995e1" strokeWidth="2" />
      <g fill="#fff" stroke="#5278e0" strokeWidth="1.5">
        <circle cx="182" cy="68" r="3" />
        <circle cx="242" cy="68" r="3" />
        <circle cx="327" cy="134" r="3" />
        <circle cx="327" cy="166" r="3" />
        <circle cx="242" cy="214" r="3" />
        <circle cx="182" cy="214" r="3" />
      </g>
    </svg>
  )
}

function HomepageVisual() {
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-line bg-white text-xs shadow-card">
      <div className="flex gap-1.5 border-b border-line bg-paper px-3 py-2">
        {[0, 1, 2].map(dot => <span key={dot} className="size-1.5 rounded-full bg-[#c3cad6]" />)}
      </div>
      <div className="flex items-center justify-between px-4 py-2.5">
        <p className="font-bold">우리 가게</p>
        <p className="flex gap-3 text-muted"><span>소개</span><span>메뉴</span><span>오시는 길</span></p>
      </div>
      <div className="bg-[#eaf0ff] px-4 py-6">
        <p className="text-base font-bold">매일 아침 굽는 빵</p>
        <p className="mt-2 inline-block rounded-md bg-accent px-3 py-1.5 font-semibold text-white">예약하기</p>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[0, 1, 2].map(item => <span key={item} className="h-9 rounded-md bg-line" />)}
      </div>
    </div>
  )
}

const visuals = {
  homepage: { Visual: HomepageVisual, tint: '#e5edfd', label: '매장 홈페이지 화면 예시' },
  agent: { Visual: AgentVisual, tint: '#e5edfd', label: '문서를 근거로 답하고 다음 작업을 제안하는 AI 화면 예시' },
  app: { Visual: AppVisual, tint: '#e4eae7' },
  system: { Visual: SystemVisual, tint: '#e2e9f9' },
}

export default function ServiceVisual({ service }) {
  const { Visual, tint, label } = visuals[service.id]

  return (
    <div
      role={label ? 'group' : undefined}
      aria-label={label}
      className="service-visual grid min-w-0 items-center rounded-2xl border border-line p-2"
      style={{ '--visual-tint': tint }}
    >
      <Visual shots={service.shots} />
    </div>
  )
}
