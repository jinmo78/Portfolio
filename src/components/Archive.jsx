import { archive } from '../data/portfolio'
import ExternalLink from './ExternalLink'

const total = archive.reduce((sum, { items }) => sum + items.length, 0)
const rowClass = 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-lg px-2 py-3 sm:grid-cols-[minmax(8rem,1fr)_2fr_4rem] sm:gap-x-4 sm:px-3'

function Row({ item }) {
  const content = (
    <>
      <span className="font-semibold">{item.title}</span>
      <span className="col-start-1 text-muted sm:col-start-auto">{item.summary}</span>
    </>
  )

  if (!item.href) return <div className={rowClass}>{content}</div>

  return (
    <ExternalLink href={item.href} className={`group ${rowClass} transition-colors hover:bg-paper motion-reduce:transition-none`}>
      {content}
      <span className="col-start-2 row-span-2 row-start-1 inline-flex min-h-9 items-center justify-center gap-1 justify-self-end rounded-full border border-line bg-white px-2.5 text-[13px] font-semibold text-accent-strong group-hover:border-accent/30 sm:col-start-auto sm:row-auto" aria-hidden="true">
        열기
        <svg viewBox="0 0 12 12" fill="none" className="size-3 shrink-0">
          <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </ExternalLink>
  )
}

export default function Archive() {
  return (
    <details className="archive group/archive mt-6 rounded-3xl border border-line bg-white shadow-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-3xl px-4 py-4 text-lg font-bold focus-visible:outline-offset-[-3px] sm:px-6 [&::-webkit-details-marker]:hidden">
        <span>다른 작업 {total}개</span>
        <span className="flex shrink-0 items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm font-semibold text-ink">
          <span className="group-open/archive:hidden">펼쳐 보기</span>
          <span className="hidden group-open/archive:inline">접기</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4 transition-transform group-open/archive:rotate-180 motion-reduce:transition-none">
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </summary>
      <div className="min-h-0 overflow-hidden">
        <div className="grid gap-3 px-3 pb-4 sm:px-5 sm:pb-5">
          {archive.map(({ group, items }) => (
            <section key={group} className="rounded-xl border border-line p-2 sm:p-3">
              <h3 className="px-2 pt-1 pb-2 text-sm leading-[1.25] font-bold text-muted sm:px-3">{group}</h3>
              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={item.title}>
                    <Row item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </details>
  )
}
