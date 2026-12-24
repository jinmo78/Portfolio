import { featured } from '../data/portfolio'
import Archive from './Archive'
import FeaturedProject from './FeaturedProject'

export default function Work() {
  return (
    <section id="work" className="on-dark bg-ink py-20 text-white sm:py-32">
      <div className="shell">
      <h2 className="text-[2rem] leading-tight font-bold sm:text-5xl">직접 만든 제품</h2>
      <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-12 lg:gap-5">
        {featured.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      </div>
      <Archive />
      </div>
    </section>
  )
}
