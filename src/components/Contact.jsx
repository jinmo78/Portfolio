import { contact, site } from '../data/portfolio'
import useCopyEmail from '../hooks/useCopyEmail'

const mailBody = contact.checklist.map((item) => `${item}:\n`).join('\n')
const mailHref = `mailto:${site.email}?subject=${encodeURIComponent('프로젝트 문의')}&body=${encodeURIComponent(mailBody)}`

export default function Contact() {
  const { copy, label } = useCopyEmail()

  return (
    <section id="contact" className="on-dark bg-accent py-20 text-white sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-10">
        <div>
          <h2 className="text-[2.25rem] leading-tight font-bold sm:text-6xl sm:leading-[1.15]">{contact.title}</h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-[#dfe7ff]">{contact.description}</p>
          <p className="mt-10 text-xl font-semibold break-all sm:text-2xl">{site.email}</p>
          <div className="mt-5 grid gap-3 sm:flex">
            <a
              href={mailHref}
              className="rounded-lg bg-white px-6 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-[#e4e4df]"
            >
              메일 쓰기
            </a>
            <button
              type="button"
              onClick={copy}
              className="min-w-40 rounded-lg border border-[#8ea9f3] px-6 py-3.5 font-semibold transition-colors hover:border-white"
            >
              <span aria-live="polite">{label}</span>
            </button>
          </div>
        </div>

        <div className="lg:pt-3">
          <h3 className="font-semibold">메일에 적어 주시면 좋은 내용</h3>
          <ul className="mt-3 divide-y divide-[#5578e2] border-y border-[#5578e2]">
            {contact.checklist.map((item) => (
              <li key={item} className="py-3.5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
