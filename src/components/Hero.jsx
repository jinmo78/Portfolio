import { heroShots, site } from '../data/portfolio'
import MediaSlot from './MediaSlot'

// 화면마다 시작 높이, 등장 순서, 스크롤할 때 움직이는 거리
const positions = [
  { className: 'hidden lg:block mt-40', delay: '160ms', drift: '-140px' },
  { className: 'mt-24', delay: '80ms', drift: '-90px' },
  { className: 'mt-10 lg:mt-12', delay: '0ms', drift: '-30px' },
  { className: 'mt-28', delay: '80ms', drift: '-70px' },
  { className: 'hidden lg:block mt-44', delay: '160ms', drift: '-120px' },
]

export default function Hero() {
  return (
    <section id="top" className="pt-12 sm:pt-20">
      <div className="shell">
        <h1 className="text-[2.375rem] leading-[1.2] font-bold tracking-[-0.035em] sm:text-6xl sm:leading-[1.15] lg:text-[4.75rem]">
          {site.headline.map((phrase) => (
            <span key={phrase}>
              <span className="inline-block">{phrase}</span>{' '}
            </span>
          ))}
        </h1>
        <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-[17px] leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{site.intro}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#contact"
              className="rounded-lg bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-accent"
            >
              프로젝트 문의하기
            </a>
            <a
              href="#work"
              className="py-3 font-semibold underline decoration-[#bdbdb8] underline-offset-8 hover:decoration-ink"
            >
              작업 보기
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 h-[23rem] overflow-hidden bg-accent sm:mt-16 sm:h-[32rem]">
        <div className="flex items-start justify-center gap-4 sm:gap-8">
          {heroShots.map((shot, index) => {
            const { className, delay, drift } = positions[index]
            return (
              <div
                key={shot.src}
                className={`stage-drift w-[58vw] max-w-[19rem] shrink-0 ${className}`}
                style={{ '--drift': drift }}
              >
                <div className="stage-phone" style={{ '--delay': delay }}>
                  <MediaSlot {...shot} eager />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
