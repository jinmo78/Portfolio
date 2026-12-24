import { inquiryTypes, site } from '../data/portfolio'
import Icon from './Icon'

const ctaClass = { primary: 'button-primary', secondary: 'button-secondary', text: 'button-text' }

const monthlyWork = [
  ['예약 화면 오류 수정', '완료'],
  ['데이터 백업 확인', '완료'],
  ['보안 인증서 갱신', '완료'],
  ['주문 목록 속도 개선', '진행 중'],
]

function MonthlyBoard() {
  return (
    <figure className="hero-stage">
      <div className="w-full max-w-md rounded-3xl border border-line bg-white p-6 shadow-[0_2px_4px_#15244d14,0_24px_40px_-20px_#15244d42] sm:p-8">
        <figcaption className="flex items-center justify-between gap-3">
          <strong className="text-xl">이번 달 작업</strong>
          <span className="rounded-full bg-paper px-3 py-1 text-sm text-muted">예시</span>
        </figcaption>
        <ul className="mt-4 divide-y divide-line">
          {monthlyWork.map(([name, status]) => (
            <li key={name} className="flex items-center justify-between gap-3 py-3.5">
              {name}
              <span className={`inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold ${status === '완료' ? 'text-muted' : 'text-accent'}`}>
                {status === '완료' && <Icon name="check" className="size-4" />}
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}

export default function Hero({ onInquire }) {
  return (
    <section id="top">
      <div className="shell hero-layout">
        <div>
          <p className="studio-label" lang="en">{site.positioning}</p>
          <h1 className="hero-title">
            {site.headline.map(line => (
              <span key={line} className="block last:text-accent">{line}{' '}</span>
            ))}
          </h1>
          <p className="hero-intro">
            {site.intro.map(sentence => (
              <span key={sentence} className="block text-balance">{sentence}</span>
            ))}
          </p>
          <nav aria-label="문의 유형 바로가기" className="hero-actions">
            {inquiryTypes.map(({ id, cta, ctaStyle }) => (
              <a key={id} href="#contact" onClick={() => onInquire(id)} className={`button ${ctaClass[ctaStyle]}`}>
                {id === 'unsure' && <Icon name="help" className="size-4" />}
                {cta}
                {id !== 'unsure' && <Icon name="arrow" className="action-arrow size-4" />}
              </a>
            ))}
          </nav>
        </div>
        <MonthlyBoard />
      </div>
    </section>
  )
}
