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
      <div className="shell footer-layout">
        <div className="footer-identity">
          <Brand />
          <div className="footer-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <button type="button" aria-label={copyLabel} title={copyLabel} onClick={copyEmail}>
              <Icon name="copy" className="size-4" />
            </button>
          </div>
        </div>

        <nav aria-label="블로그 및 유튜브">
          {groups.map(({ type, label }) => (
            <details key={type} open>
              <summary>
                <span lang="en">{label}</span>
                <span className="footer-toggle" aria-hidden="true" />
              </summary>
              <ul>
                {channels.filter(channel => channel.type === type).map(channel => (
                  <li key={channel.href}>
                    <ExternalLink href={channel.href} className="footer-link">
                      <span>{channel.name}</span>
                      <Icon name="external" className="size-4" />
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <p className="footer-credit">© {site.name}</p>
      </div>
    </footer>
  )
}
