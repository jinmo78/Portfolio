import { useEffect, useRef } from 'react'
import { channels, site } from '../data/portfolio'
import ExternalLink from './ExternalLink'
import { Brand } from './Header'
import Icon from './Icon'

const groups = ['블로그', '유튜브']

export default function Footer() {
  const channelsMenu = useRef(null)

  useEffect(() => {
    const menu = channelsMenu.current
    const dismiss = event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false
    }
    const escape = event => {
      if (menu.open && event.key === 'Escape') {
        menu.open = false
        menu.querySelector('summary').focus({ preventScroll: true })
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  return (
    <footer className="pt-8 pb-[calc(5rem+env(safe-area-inset-bottom))] text-[15px] md:pt-10">
      <div className="shell">
        <Brand />
        <div className="mt-4 grid items-start gap-3 border-t border-line pt-4 md:grid-cols-[1fr_auto]">
          <div>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-12 items-center text-muted hover:text-accent">{site.email}</a>
            <p className="text-sm text-muted">© {site.name}</p>
          </div>
          <details ref={channelsMenu} className="group relative md:min-w-80">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:border-accent/40 hover:text-accent md:ml-auto md:w-fit [&::-webkit-details-marker]:hidden">
              블로그·유튜브
              <Icon name="down" className="size-4 rotate-180 transition-transform group-open:rotate-0 motion-reduce:transition-none" />
            </summary>
            <div className="absolute right-0 bottom-full z-40 mb-2 grid max-h-[calc(100dvh-15rem)] w-full gap-3 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-4 shadow-lg md:w-max md:grid-cols-[auto_auto] md:gap-8 md:p-5">
              {groups.map(group => (
                <div key={group}>
                  <h2 className="mb-1 text-sm font-semibold tracking-normal text-muted">{group}</h2>
                  <ul>
                    {channels.filter(channel => channel.type === group).map(channel => (
                      <li key={channel.href}>
                        <ExternalLink href={channel.href} className="inline-flex min-h-12 items-center gap-2 font-medium hover:text-accent">
                          {channel.name}
                          <Icon name="external" className="size-3.5 text-muted" />
                        </ExternalLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </footer>
  )
}
