import { services } from '../data/portfolio'
import ServiceVisual from './ServiceVisual'

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32">
      <div className="shell">
        <h2 className="text-[2rem] leading-tight font-bold sm:text-5xl">이런 일을 맡길 수 있습니다</h2>
        <div className="mt-12 grid gap-16 sm:mt-20 sm:gap-24">
          {services.map((service) => (
            <article key={service.id} className="grid gap-7 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
              <div>
                <h3 className="text-2xl leading-snug font-bold sm:text-[2rem]">{service.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-6 divide-y divide-line border-y border-line font-semibold">
                  {service.scope.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{service.tech}</p>
                <p className="text-[15px] leading-relaxed text-muted">관련 작업: {service.related}</p>
              </div>
              <ServiceVisual service={service} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
