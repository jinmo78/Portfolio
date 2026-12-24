import { services } from '../data/portfolio'
import Icon from './Icon'
import ServiceVisual from './ServiceVisual'

const monthlyWork = [
  ['예약 화면 오류 수정', '완료'],
  ['데이터 백업 확인', '완료'],
  ['보안 인증서 갱신', '완료'],
  ['주문 목록 속도 개선', '진행 중'],
]

function MonthlyBoard() {
  return (
    <figure className="rounded-xl bg-paper p-4">
      <figcaption className="flex items-center justify-between gap-3">
        <strong className="text-base">이번 달 작업</strong>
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
    </figure>
  )
}

export default function Services({ onInquire }) {
  return (
    <section id="services" className="section-space">
      <div className="shell">
        <p className="studio-label" lang="en">Services</p>
        <h2 className="section-title mt-3">유지보수부터 개발까지</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:has-[details[open]]:items-start">
          {services.map((service, index) => (
            <article key={service.id} className="lift flex md:max-lg:first:col-span-2 lg:col-span-3 lg:nth-[n+3]:col-span-2 min-w-0 flex-col rounded-2xl border border-line bg-white p-5 shadow-card xl:p-7">
              <div className="flex items-center justify-between">
                <span className="service-icon"><Icon name={service.icon} className="size-6" /></span>
                <span className="serial" aria-hidden="true">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold">{service.title}</h3>
              <p className="mt-4 text-muted">{service.description}</p>
              <ul className="my-5 grid content-start gap-2 md:max-lg:in-[article:first-child]:grid-cols-2 lg:in-[article:nth-child(-n+2)]:grid-cols-2 border-t border-line pt-5 text-[15px]">
                {service.scope.map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <Icon name="check" className="size-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <details className="group border-y border-line open:pb-4">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-muted [&::-webkit-details-marker]:hidden">
                    예시 보기
                    <Icon name="down" className="size-4 group-open:rotate-180" />
                  </summary>
                  {service.id === 'maintenance' ? <MonthlyBoard /> : <ServiceVisual service={service} />}
                </details>
                <a href="#contact" className="button button-secondary mt-5 w-full" onClick={() => onInquire(service.inquiry)}>
                  {service.action}
                  <Icon name="arrow" className="action-arrow size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
