import { featured } from '../data/portfolio'
import Archive from './Archive'
import FeaturedProject from './FeaturedProject'

export default function Work() {
  return (
    <section id="work" className="border-y border-line bg-[#f8f9fa] py-16 sm:py-24 lg:py-28">
      <div className="shell">
        <h2 className="section-title">직접 만든 앱과 서비스</h2>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {featured.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>
        <Archive />
      </div>
    </section>
  )
}
