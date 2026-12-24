import { heroShots, site } from '../data/portfolio'
import MediaSlot from './MediaSlot'

export default function Hero() {
  return (
    <section id="top" className="shell pt-12 sm:pt-18 lg:pt-24">
      <h1 className="max-w-[61rem] text-[clamp(2.375rem,6.3vw,4.75rem)] font-bold">
        {site.headline.map((phrase) => (
          <span key={phrase}>
            <span className="inline-block">{phrase}</span>{' '}
          </span>
        ))}
      </h1>
      <div className="mt-5 grid gap-5 sm:mt-7 sm:gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <p className="max-w-xl text-[17px] leading-[1.65] text-muted">{site.intro}</p>
        <div className="flex flex-wrap gap-2.5">
          <a href="#contact" className="button button-primary">
            프로젝트 문의하기
          </a>
          <a href="#work" className="button button-secondary">
            작업 보기
          </a>
        </div>
      </div>

      <div className="hero-stage relative mt-9 overflow-hidden rounded-[1.5rem] border border-line px-3 py-6 sm:mt-12 sm:rounded-[2rem] sm:px-8 sm:py-10 lg:py-11">
        <div className="hero-gallery">
          {heroShots.map((shot, index) => (
            <div key={shot.src} className="hero-shot">
              <MediaSlot {...shot} eager={index > 0 && index < heroShots.length - 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
