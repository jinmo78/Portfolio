function PhoneWireframe() {
  return (
    <div className="flex h-full flex-col gap-[5%] bg-paper p-[9%]">
      <div className="h-[4%] w-1/2 rounded bg-line" />
      <div className="h-[24%] rounded-lg bg-line" />
      {['w-2/3', 'w-1/2', 'w-3/5'].map((width) => (
        <div key={width} className="flex h-[11%] items-center gap-[6%] rounded-lg border border-line px-[6%]">
          <div className="aspect-square h-1/2 rounded bg-line" />
          <div className={`h-[16%] rounded bg-line ${width}`} />
        </div>
      ))}
      <div className="mt-auto h-[8%] rounded-lg bg-line" />
    </div>
  )
}

const receiptRows = [
  ['아메리카노', '4,500'],
  ['카페라테', '5,000'],
  ['크루아상', '3,800'],
]

function ReceiptWireframe() {
  return (
    <div className="grid h-full grid-cols-[minmax(0,5fr)_auto_minmax(0,6fr)] items-center gap-1.5 bg-[#f6f8fc] p-2 sm:gap-2.5 sm:p-3">
      <div className="border border-line bg-white px-1.5 py-2.5 shadow-card sm:px-2">
        <p className="text-center text-[11px] font-bold leading-tight text-ink">영수증</p>
        <div className="mt-2 grid gap-1 rounded-sm border border-dashed border-accent/55 bg-[#f1f5ff] p-1">
          {receiptRows.map(([name, price]) => (
            <div key={name} className="flex justify-between gap-0.5 text-[9px] leading-tight tabular-nums sm:text-[10px]">
              <span>{name}</span>
              <span>{price}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between gap-1 border-t border-dashed border-line pt-1 text-[10px] font-semibold tabular-nums">
          <span>합계</span>
          <span>13,300</span>
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4 text-accent sm:size-5">
        <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="overflow-hidden rounded-md border border-line bg-white shadow-card">
        <table className="w-full text-[10px] leading-tight tabular-nums sm:text-[11px]">
          <thead className="bg-[#eaf0fe] text-ink">
            <tr>
              <th scope="col" className="px-1.5 py-2 text-left font-semibold sm:px-2">상품명</th>
              <th scope="col" className="px-1.5 py-2 text-right font-semibold sm:px-2">금액</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {receiptRows.map(([name, price]) => (
              <tr key={name}>
                <td className="px-1.5 py-2 sm:px-2">{name}</td>
                <td className="px-1.5 py-2 text-right sm:px-2">{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const wireframes = { phone: PhoneWireframe, receipt: ReceiptWireframe }

export default function MediaSlot({ frame = 'phone', src, alt = '', wireframe = 'phone', eager = false, className = '' }) {
  const Wireframe = wireframes[wireframe]
  const content = src ? (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-contain object-top"
    />
  ) : (
    <div aria-hidden="true" className="h-full">
      <Wireframe />
    </div>
  )

  if (frame === 'browser') {
    return (
      <div
        role={src ? undefined : 'img'}
        aria-label={src ? undefined : '예시 영수증의 상품명과 금액이 추출되어 표로 정리되는 화면'}
        className={`overflow-hidden rounded-xl border border-[#cbd2de] bg-white shadow-card ${className}`}
      >
        <div aria-hidden="true" className="flex h-7 items-center gap-1 border-b border-line px-3">
          <span className="size-1.5 rounded-full bg-[#a5afc1]" />
          <span className="size-1.5 rounded-full bg-[#a5afc1]" />
          <span className="size-1.5 rounded-full bg-[#a5afc1]" />
          <span className="ml-2 h-2 w-2/5 rounded-full bg-line" />
        </div>
        <div className={src ? 'aspect-[16/10]' : undefined}>{content}</div>
      </div>
    )
  }

  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-screen">{content}</div>
    </div>
  )
}
