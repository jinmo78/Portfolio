import { archive } from '../data/portfolio'
import ExternalLink from './ExternalLink'

const total = archive.reduce((sum, { items }) => sum + items.length, 0)
const rowClass = 'grid gap-x-6 gap-y-0.5 py-4 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline'

function Row({ item }) {
  const content = (
    <>
      <span className={`font-semibold ${item.href ? 'underline decoration-[#777] underline-offset-4 sm:no-underline sm:group-hover:underline' : ''}`}>{item.title}</span>
      <span className="text-[15px] leading-relaxed text-[#b9b9b4]">{item.summary}</span>
    </>
  )

  if (!item.href) return <div className={rowClass}>{content}</div>

  return (
    <ExternalLink href={item.href} className={`group ${rowClass}`}>
      {content}
      <span className="hidden text-[15px] text-white sm:block" aria-hidden="true">
        열기
      </span>
    </ExternalLink>
  )
}

export default function Archive() {
  return (
    <details className="group/archive mt-10 border-y border-[#3a3a38]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
        <span>다른 작업 {total}개</span>
        <span className="text-[15px] font-semibold text-white">
          <span className="group-open/archive:hidden">펼쳐 보기</span>
          <span className="hidden group-open/archive:inline">접기</span>
        </span>
      </summary>
      <div className="pb-6">
        {archive.map(({ group, items }) => (
          <section key={group} className="border-t border-[#3a3a38] pt-6 pb-4">
            <h3 className="text-[15px] font-semibold text-[#b9b9b4]">{group}</h3>
            <ul className="mt-1 divide-y divide-[#3a3a38]">
              {items.map((item) => (
                <li key={item.title}>
                  <Row item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </details>
  )
}
