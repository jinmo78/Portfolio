import { services } from '../data/portfolio'
import ServiceVisual from './ServiceVisual'

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-28">
      <div className="shell">
        <h2 className="section-title">이런 일을 맡길 수 있습니다</h2>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-5">
          {services.map((service) => (
            <article key={service.id} className="grid gap-5 rounded-3xl border border-line bg-white p-4 shadow-card sm:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-8 lg:p-7">
              <div className="self-center px-1 pt-1 lg:py-2">
                <h3 className="text-2xl leading-[1.25] font-bold sm:text-[1.75rem]">{service.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.65] text-muted">{service.description}</p>
                <ul className="mt-4 divide-y divide-line border-y border-line font-medium">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 py-2">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent/65" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-muted">{service.tech}</p>
                <p className="text-sm text-muted">관련 작업: {service.related}</p>
              </div>
              <ServiceVisual service={service} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
