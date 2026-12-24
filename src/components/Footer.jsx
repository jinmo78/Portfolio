import { channels, site } from '../data/portfolio'
import ExternalLink from './ExternalLink'

const groups = ['블로그', '유튜브']

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-8 pb-[calc(2rem+var(--mobile-bar-space))] text-[15px] text-muted md:pb-10">
      <div className="shell">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto_auto] sm:gap-16">
          <p>© {site.name}</p>
          {groups.map((group) => (
            <div key={group}>
              <h2 className="font-semibold tracking-normal text-ink">{group}</h2>
              <ul className="mt-1">
                {channels
                  .filter(({ type }) => type === group)
                  .map((channel) => (
                    <li key={channel.href}>
                      <ExternalLink href={channel.href} className="inline-block py-2.5 hover:text-accent">
                        {channel.name}
                      </ExternalLink>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
