import { navItems, site } from '../data/portfolio'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="shell flex h-15 items-center justify-between">
        <a href="#top" className="py-2 text-lg font-bold tracking-tight">
          {site.name}
        </a>
        <nav aria-label="주요 메뉴" className="-mr-3 flex items-center md:mr-0 md:gap-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full px-3 py-2.5 text-[15px] font-medium text-muted transition-colors hover:bg-white hover:text-ink motion-reduce:transition-none"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="button button-primary ml-3 hidden min-h-10 py-1.5 md:inline-flex"
          >
            문의하기
          </a>
        </nav>
      </div>
    </header>
  )
}
