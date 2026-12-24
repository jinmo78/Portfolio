function PhoneWireframe() {
  return (
    <div className="flex h-full flex-col gap-[5%] bg-[#fbfbfa] p-[9%]">
      <div className="h-[4%] w-1/2 rounded bg-[#c9c9c4]" />
      <div className="h-[24%] rounded-lg bg-[#e4e4df]" />
      {[80, 65, 72].map((width) => (
        <div key={width} className="flex h-[11%] items-center gap-[6%] rounded-lg border border-line px-[6%]">
          <div className="aspect-square h-1/2 rounded bg-[#d6d6d1]" />
          <div className="h-[16%] rounded bg-[#d6d6d1]" style={{ width: `${width * 0.7}%` }} />
        </div>
      ))}
      <div className="mt-auto h-[8%] rounded-lg bg-[#c9c9c4]" />
    </div>
  )
}

const receiptRows = [
  [58, 26],
  [44, 20],
  [66, 30],
  [50, 22],
]

function ReceiptWireframe() {
  return (
    <div className="grid h-full grid-cols-[2fr_3fr] gap-[5%] bg-[#fbfbfa] p-[5%]">
      <div className="flex flex-col justify-between border border-line bg-white px-[10%] py-[14%]">
        <div className="mx-auto h-1.5 w-1/2 bg-[#bdbdb8]" />
        <div className="-mx-[6%] grid gap-2 border-[1.5px] border-accent px-[6%] py-2.5 sm:gap-3 sm:py-3">
          {receiptRows.map(([name, price]) => (
            <div key={name} className="flex h-1.5 justify-between">
              <div className="bg-[#d6d6d1]" style={{ width: `${name}%` }} />
              <div className="bg-[#d6d6d1]" style={{ width: `${price}%` }} />
            </div>
          ))}
        </div>
        <div className="flex h-1.5 justify-between">
          <div className="w-1/4 bg-[#bdbdb8]" />
          <div className="w-1/3 bg-[#bdbdb8]" />
        </div>
      </div>
      <div className="flex flex-col text-[11px] text-muted sm:text-xs">
        <div className="flex justify-between border-b border-ink pb-2 font-semibold text-ink">
          <span>상품명</span>
          <span>금액</span>
        </div>
        {receiptRows.map(([name, price]) => (
          <div key={name} className="flex flex-1 items-center justify-between border-b border-line">
            <div className="h-2 rounded-sm bg-[#d6d6d1]" style={{ width: `${name}%` }} />
            <div className="h-2 rounded-sm bg-[#bdbdb8]" style={{ width: `${price}%` }} />
          </div>
        ))}
      </div>
    </div>
  )
}

const wireframes = { phone: PhoneWireframe, receipt: ReceiptWireframe }

/**
 * 프로젝트 화면 자리. src가 있으면 이미지를, 없으면 와이어프레임을 보여줍니다.
 * frame: 'phone' | 'browser'
 */
export default function MediaSlot({ frame = 'phone', src, alt = '', wireframe = 'phone', eager = false, className = '' }) {
  const Wireframe = wireframes[wireframe]
  const content = src ? (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  ) : (
    <div aria-hidden="true" className="h-full">
      <Wireframe />
    </div>
  )

  if (frame === 'browser') {
    return (
      <div className={`overflow-hidden rounded-lg border border-line bg-white ${className}`}>
        <div aria-hidden="true" className="flex h-7 items-center border-b border-line px-3">
          <div className="h-2.5 w-2/5 rounded-sm bg-[#e4e4df]" />
        </div>
        <div className="aspect-[16/10]">{content}</div>
      </div>
    )
  }

  return (
    <div className={`overflow-hidden rounded-[1.5rem] border-[5px] border-[#0c0c0c] bg-white ${className}`}>
      <div className="aspect-[9/16]">{content}</div>
    </div>
  )
}
