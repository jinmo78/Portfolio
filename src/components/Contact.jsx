import { contact, site } from '../data/portfolio'
import InquiryForm from './InquiryForm'

export default function Contact({ type, onTypeChange, copyEmail, copyLabel }) {
  return (
    <section id="contact" className="shell pb-10 sm:pb-16">
      <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-9 lg:p-11">
        <h2 className="section-title">{contact.title}</h2>
        <p className="mt-4 mb-7 text-[17px] leading-[1.65] text-muted sm:mb-9">{contact.description}</p>
        <InquiryForm type={type} onTypeChange={onTypeChange} />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6">
          <p className="text-muted">
            메일로 바로 보내셔도 됩니다. <strong className="font-semibold break-all text-ink">{site.email}</strong>
          </p>
          <button type="button" onClick={copyEmail} className="button button-secondary min-w-30">
            {copyLabel}
          </button>
        </div>
      </div>
    </section>
  )
}
