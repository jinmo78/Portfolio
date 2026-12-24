import { channels, site } from '../data/portfolio'
import ExternalLink from './ExternalLink'

const groups = ['블로그', '유튜브']

export default function Footer() {
  return (
    <footer className="on-dark bg-ink py-12 text-[15px] text-[#b9b9b4]">
      <div className="shell">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto_auto] sm:gap-16">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          {groups.map((group) => (
            <div key={group}>
              <h2 className="font-semibold tracking-normal text-white">{group}</h2>
              <ul className="mt-1">
                {channels
                  .filter(({ type }) => type === group)
                  .map((channel) => (
                    <li key={channel.href}>
                      <ExternalLink href={channel.href} className="inline-block py-2.5 hover:text-white">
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
