import { channels, site } from '../data/portfolio'
import ExternalLink from './ExternalLink'
import { Brand } from './Header'
import Icon from './Icon'

const groups = [
  { type: '블로그', label: 'BLOG' },
  { type: '유튜브', label: 'YOUTUBE' },
]

const linkStyle = 'inline-flex min-h-12 items-center rounded-lg transition-colors duration-200 hover:text-accent focus-visible:text-accent motion-reduce:transition-none'

export default function Footer({ copyEmail, copyLabel }) {
  return (
    <footer className="bg-white pt-9 pb-[calc(5rem+env(safe-area-inset-bottom))] text-[15px] md:pt-14 lg:pt-16">
      <div className="shell grid items-start gap-y-8 md:grid-cols-[1fr_30%_20%] md:gap-x-6 lg:gap-x-10">
        <div>
          <Brand />
          <div>
            <a href={`mailto:${site.email}`} className={`${linkStyle} text-muted`}>{site.email}</a>
            <button type="button" className="inline-grid size-12 place-items-center align-middle hover:text-accent" aria-label={copyLabel} title={copyLabel} onClick={copyEmail}>
              <Icon name="copy" className="size-4" />
            </button>
          </div>
          <p className="text-sm text-muted md:mt-3">© {site.name}</p>
        </div>

        {groups.map(({ type, label }) => (
          <nav key={type} aria-label={type}>
            <details className="group/channels">
              <summary className="inline-flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-lg text-xs font-semibold tracking-[0.14em] text-muted transition-colors duration-200 hover:text-accent motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
                <span lang="en">{label}</span>
                <Icon name="down" className="size-3.5 transition-transform duration-200 group-open/channels:rotate-180 motion-reduce:transition-none" />
              </summary>
              <ul>
                {channels.filter(channel => channel.type === type).map(channel => (
                  <li key={channel.href}>
                    <ExternalLink href={channel.href} className={`group ${linkStyle} gap-2 font-medium text-ink`}>
                      {channel.name}
                      <Icon
                        name="external"
                        className="size-3.5 shrink-0 text-muted transition-[color,transform,translate] duration-200 group-hover:text-accent group-focus-visible:text-accent motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      />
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
