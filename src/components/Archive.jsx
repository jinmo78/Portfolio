import { useState } from 'react'
import { archive, channels } from '../data/portfolio'
import ExternalLink from './ExternalLink'
import Icon from './Icon'

const total = archive.reduce((sum, { items }) => sum + items.length, 0)
const channelUrls = new Set(channels.map(channel => channel.href))
const rowClass = 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 min-h-12 rounded-lg px-2 py-3 md:grid-cols-[minmax(8rem,1fr)_2fr_auto] md:gap-x-4 md:px-3'

function Row({ item }) {
  const content = (
    <>
      <span className="font-semibold">{item.title}</span>
      <span className="col-start-1 text-muted md:col-start-auto">{item.summary}</span>
    </>
  )

  if (!item.href && !item.detail) return <div className={rowClass}>{content}</div>

  return (
    <div className="flex flex-wrap items-center">
      <ExternalLink href={item.detail ?? item.href} className={`group flex-1 basis-72 ${rowClass} transition-colors hover:bg-paper motion-reduce:transition-none`}>
        {content}
        <span className="col-start-2 row-span-2 row-start-1 inline-flex items-center gap-1 justify-self-end rounded-full border border-line bg-white px-2.5 py-1.5 text-[13px] font-semibold text-accent-strong group-hover:border-accent/30 md:col-start-auto md:row-auto">
          {item.detail ? '상세 보기' : '열기'}
          <Icon name="external" className="size-3" />
        </span>
      </ExternalLink>
      {item.detail && item.href && (
        <ExternalLink href={item.href} className="inline-flex min-h-12 items-center gap-1 px-2 text-sm font-semibold text-accent hover:underline">
          {item.title} 열기
          <Icon name="external" className="size-3.5" />
        </ExternalLink>
      )}
    </div>
  )
}

export default function Archive() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="work-archive" className="mt-14">
      <div className="grid gap-3 md:flex md:items-center md:justify-between">
        <h3 className="text-2xl font-bold">다른 작업 {total}개</h3>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="additional-projects"
          className="button button-secondary w-full md:w-auto"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? '추가 작업 접기' : `전체 ${total}개 펼쳐 보기`}
          <Icon name="down" className={`size-4 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
      <div id="additional-projects" className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white px-4 sm:px-6">
        {archive.map(({ group, items }) => {
          const preview = items.find(item => !channelUrls.has(item.href))
          return (
            <section key={group} hidden={!expanded && !preview} className="py-4 lg:grid lg:grid-cols-[10rem_1fr]">
              <h4 className="px-2 pt-3 font-bold text-accent-strong">{group}</h4>
              <ul className="divide-y divide-line">
                {items.map(item => (
                  <li key={item.title} hidden={!expanded && item !== preview} className={expanded && item !== preview ? 'entered' : ''}>
                    <Row item={item} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </section>
  )
}
