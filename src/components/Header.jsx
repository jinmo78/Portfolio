import { useEffect, useRef, useState } from 'react'
import { navItems, site } from '../data/portfolio'
import Icon from './Icon'

// home은 메인 페이지로 가는 앞부분입니다. 메인에서는 비어 있고, 다른 페이지에서는 '/'입니다.
export function Brand({ home = '' }) {
  return (
    <a href={home || '#top'} className="brand inline-flex min-h-12 items-center text-[23px] font-extrabold tracking-[-0.055em]">
      {site.name}
    </a>
  )
}

export default function Header({ path = '/' }) {
  const home = path === '/' ? '' : '/'
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return
    const dismiss = event => {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  useEffect(() => {
    const sections = navItems.map(({ id }) => id && document.getElementById(id)).filter(Boolean)
    const update = () => {
      header.current.classList.toggle('scrolled', window.scrollY > 12)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 110)
      setActive(atEnd ? sections.at(-1)?.id ?? '' : current?.id ?? '')
    }
    const desktop = matchMedia('(min-width: 48rem)')
    const close = () => setOpen(false)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    desktop.addEventListener('change', close)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      desktop.removeEventListener('change', close)
    }
  }, [])

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 site-header"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          trigger.current.focus()
        }
      }}
      onClick={event => {
        if (event.target.closest('a')) setOpen(false)
      }}
    >
      <div className="shell flex h-16 items-center justify-between md:h-19">
        <Brand home={home} />
        <button
          type="button"
          ref={trigger}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-12 place-items-center md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="size-6" />
        </button>
        <nav id="navigation" aria-label="주요 메뉴" className={`navigation ${open ? 'flex' : 'hidden'} md:flex`}>
          {navItems.map(({ id, href, label }) => (
            <a key={label} href={href ?? `${home}#${id}`}
              aria-current={href === path ? 'page' : id && active === id ? 'location' : undefined}
              className={id === 'contact' ? 'button button-primary' : 'nav-link'}>
              {label}
              {id === 'contact' && <Icon name="external" className="action-arrow size-4" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
