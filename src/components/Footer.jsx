import { channels, site } from '../data/portfolio'
import ExternalLink from './ExternalLink'
import { Brand } from './Header'
import Icon from './Icon'

const groups = [
  { type: '블로그', label: 'BLOG' },
  { type: '유튜브', label: 'YOUTUBE' },
]

export default function Footer({ copyEmail, copyLabel }) {
  return (
    <footer className="site-footer">
      <div className="shell grid gap-y-8 md:grid-cols-[40%_34%_26%]">
        <div>
          <Brand />
          <div className="mt-4 flex items-center gap-2">
            <a href={`mailto:${site.email}`} className="inline-flex min-h-12 items-center text-lg tracking-tight">
              {site.email}
            </a>
            <button type="button" className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white/10"
              aria-label={copyLabel} title={copyLabel} onClick={copyEmail}>
              <Icon name="copy" className="size-4" />
            </button>
          </div>
          <p className="mt-3 text-sm text-white/65">© {site.name}</p>
        </div>
        {groups.map(({ type, label }) => (
          <nav key={type} aria-label={type}>
            <details open>
              <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 text-xs font-bold tracking-[.15em] [&::-webkit-details-marker]:hidden">
                <span lang="en">{label}</span>
              </summary>
              <ul>
                {channels.filter(channel => channel.type === type).map(channel => (
                  <li key={channel.href}>
                    <ExternalLink href={channel.href} className="group inline-flex min-h-11 items-center gap-2 font-medium">
                      {channel.name}
                      <Icon name="external" className="size-3.5 text-white/60 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </details>
          </nav>
        ))}
      </div>
    </footer>
  )
}
