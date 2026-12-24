import SectionHeading from '../ui/SectionHeading'
import { channels, site } from '../../data/portfolio'

const links = [
  {
    label: site.email,
    href: `mailto:${site.email}`,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
    primary: true,
  },
]

export default function Contact() {
  return (
    <section className="border-t border-slate-800/50 py-14 sm:py-16">
      <SectionHeading
        id="contact"
        label="05 — Contact"
        title="연락처"
        description="웹·앱·AI 서비스 개발 의뢰와 협업 문의를 환영합니다."
      />
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-sm sm:p-8">
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          이메일로 편하게 연락해 주세요.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={
                link.primary
                  ? 'inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-5 py-2.5 text-sm font-medium text-emerald-400 transition hover:border-emerald-400/50 hover:bg-emerald-400/15'
                  : 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-slate-950/40 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-sky-400'
              }
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {link.icon}
              </svg>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <h3 className="mt-10 text-lg font-bold tracking-tight text-slate-50">블로그 · 유튜브</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((channel) => (
          <li key={channel.href}>
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full rounded-xl border border-slate-800 bg-slate-900 p-4 transition-colors hover:border-sky-400/40"
            >
              <span className="text-xs font-medium text-emerald-400">{channel.type}</span>
              <span className="mt-1 block text-sm font-bold text-slate-100">{channel.name}</span>
              <span className="mt-1 block text-sm text-slate-400">{channel.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
