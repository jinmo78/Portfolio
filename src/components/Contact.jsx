import { contact, site } from '../data/portfolio'

const mailBody = contact.checklist.map((item) => `${item}:\n`).join('\n')
const mailHref = `mailto:${site.email}?subject=${encodeURIComponent('프로젝트 문의')}&body=${encodeURIComponent(mailBody)}`

export default function Contact({ copyEmail, copyLabel }) {
  return (
    <section id="contact" className="shell pb-10 sm:pb-16">
      <div className="grid gap-6 rounded-3xl border border-line bg-white p-5 shadow-card sm:p-9 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-10 lg:p-11">
        <div>
          <h2 className="section-title">{contact.title}</h2>
          <p className="mt-4 max-w-lg text-[17px] leading-[1.65] text-muted">{contact.description}</p>
          <p className="mt-6 text-xl font-semibold break-all sm:text-2xl">{site.email}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a href={mailHref} className="button button-primary">
              메일 쓰기
            </a>
            <button type="button" onClick={copyEmail} className="button button-secondary min-w-30">
              {copyLabel}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-paper p-4 sm:p-5">
          <h3 className="font-semibold">메일에 적어 주시면 좋은 내용</h3>
          <ul className="mt-3 divide-y divide-line border-t border-line text-muted">
            {contact.checklist.map((item) => (
              <li key={item} className="py-2.5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
