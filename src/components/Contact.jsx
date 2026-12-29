import { contact, site } from '../data/portfolio'
import Icon from './Icon'
import InquiryForm from '../features/inquiry/InquiryForm'

export default function Contact({ selection, onSelect, copyEmail, copyLabel }) {
  return (
    <section id="contact" className="section-space border-b border-line">
      <div className="shell">
        <p className="studio-label" lang="en">Contact</p>
        <h2 className="section-title mt-3">{contact.title}</h2>
        <p className="mt-3 text-[17px] text-muted">{contact.description}</p>
        <InquiryForm selection={selection} onSelect={onSelect} />
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-muted">
            이메일 문의 <a href={`mailto:${site.email}`} className="ml-1 inline-flex min-h-12 items-center font-semibold break-all text-ink hover:text-accent">{site.email}</a>
          </p>
          <button type="button" onClick={copyEmail} className="button button-secondary w-full md:w-auto">
            <Icon name="copy" className="size-4" />
            {copyLabel}
          </button>
        </div>
      </div>
    </section>
  )
}
