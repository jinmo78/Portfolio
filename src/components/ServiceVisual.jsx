import MediaSlot from './MediaSlot'

function AgentVisual() {
  return (
    <div className="mx-auto flex h-full max-w-md flex-col justify-center gap-3 p-5 text-[15px] leading-relaxed sm:p-8">
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-white">
        반품은 언제까지 받을 수 있어?
      </p>
      <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-white p-4">
        <p>
          상품을 받은 날부터 <mark className="bg-[#d5dffb] text-ink">7일 안에</mark> 신청하면 받을 수 있습니다.
        </p>
        <div className="mt-3 border-t border-line pt-3 text-sm text-muted">
          <p className="font-semibold text-ink">답변 근거</p>
          <p>교환·반품 운영 기준, 3쪽</p>
        </div>
      </div>
      <p className="max-w-[92%] rounded-2xl bg-white px-4 py-2.5 text-sm">
        <span className="font-semibold text-accent">다음 작업</span> 반품 접수서 초안 만들기
      </p>
    </div>
  )
}

function AppVisual({ shots }) {
  return (
    <div className="flex h-full justify-center gap-4 overflow-hidden sm:gap-8">
      <MediaSlot {...shots[0]} className="mt-8 w-36 shrink-0 self-start sm:mt-10 sm:w-56" />
      <MediaSlot {...shots[1]} className="mt-16 w-36 shrink-0 self-start sm:mt-28 sm:w-56" />
    </div>
  )
}

const tables = [
  { name: '거래처', fields: ['거래처 번호', '이름'], x: 16, y: 24 },
  { name: '주문', fields: ['주문 번호', '거래처 번호', '상품 번호'], x: 180, y: 70, active: true },
  { name: '상품', fields: ['상품 번호', '재고 수량'], x: 344, y: 24 },
  { name: '입출고', fields: ['상품 번호', '변동 수량'], x: 344, y: 178 },
]

function BackendVisual() {
  return (
    <svg viewBox="0 0 490 300" className="mx-auto h-full w-full max-w-xl px-2 sm:p-6">
      <g fill="none" stroke="#1f4fd8" strokeWidth="2">
        <path d="M146 71h17v78h17" />
        <path d="M310 177h17V71h17" />
        <path d="M409 126v52" />
      </g>
      {tables.map(({ name, fields, x, y, active }) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <rect width="130" height={46 + fields.length * 28} rx="8" fill="#fff" stroke={active ? '#1f4fd8' : '#c9c9c4'} strokeWidth={active ? 2 : 1} />
          <text x="14" y="26" fontSize="19" fontWeight="700" fill="#161616">
            {name}
          </text>
          <path d="M0 38h130" stroke="#dededa" />
          {fields.map((field, index) => (
            <text key={field} x="14" y={61 + index * 28} fontSize="17" fill="#5c5c58">
              {field}
            </text>
          ))}
        </g>
      ))}
    </svg>
  )
}

const visuals = {
  agent: { Visual: AgentVisual, label: '문서를 근거로 답하고 다음 작업을 제안하는 AI 화면 예시' },
  app: { Visual: AppVisual },
  backend: { Visual: BackendVisual, height: 'h-64', label: '거래처, 주문, 상품, 입출고 테이블이 연결된 DB 구조 예시' },
}

export default function ServiceVisual({ service }) {
  const { Visual, label, height = 'h-80' } = visuals[service.id]

  return (
    <div
      {...(label && { role: 'img', 'aria-label': label })}
      className={`overflow-hidden rounded-2xl bg-[#e9e9e5] sm:h-[27rem] ${height}`}
    >
      <Visual shots={service.shots} />
    </div>
  )
}
