import { services } from '../data/portfolio'
import Icon from './Icon'
import ServiceVisual from './ServiceVisual'

export default function Services({ onInquire }) {
  return (
    <section id="services" className="section-space shell">
      <p className="studio-label" lang="en">Services</p>
      <h2 className="section-title mt-3">주요 업무</h2>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {services.map(service => (
          <article key={service.id} className="lift flex min-w-0 flex-col rounded-3xl border border-line bg-white p-5 shadow-card xl:p-7">
            <Icon name={service.icon} className="size-7 text-accent" />
            <h3 className="mt-5 text-2xl font-bold">{service.title}</h3>
            <p className="mt-4 text-muted">{service.description}</p>
            <ul className="my-5 grid gap-2 border-t border-line pt-5 text-[15px]">
              {service.scope.map(item => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <details className="group border-y border-line">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-muted [&::-webkit-details-marker]:hidden">
                  작업 예시와 사용 기술
                  <Icon name="down" className="size-4 group-open:rotate-180" />
                </summary>
                <ServiceVisual service={service} />
                <p className="py-3 text-sm text-muted">{service.tech}</p>
              </details>
              <a className="inline-flex min-h-12 items-center gap-2 text-sm font-medium text-muted hover:text-accent" href={`#work-${service.project}`}>
                관련 작업 · {service.related}
                <Icon name="down" className="size-3.5" />
              </a>
              <a href="#contact" className="button button-secondary mt-2 w-full" onClick={() => onInquire(service.inquiry)}>
                {service.action}
                <Icon name="arrow" className="action-arrow size-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
