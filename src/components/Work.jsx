import { appCatalog, featured } from '../data/portfolio'
import Archive from './Archive'
import ExternalLink from './ExternalLink'
import FeaturedProject from './FeaturedProject'
import Icon from './Icon'

export default function Work() {
  return (
    <section id="work" className="section-space border-y border-line bg-paper">
      <div className="shell">
        <p className="studio-label" lang="en">Selected Works</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          <h2 className="section-title">직접 만든 앱과 서비스</h2>
          <ExternalLink href={appCatalog} className="inline-flex min-h-12 items-center gap-2 font-semibold text-accent hover:underline">
            전체 앱 소개 보기
            <Icon name="external" className="size-4" />
          </ExternalLink>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map(project => <FeaturedProject key={project.id} project={project} />)}
        </div>
        <Archive />
      </div>
    </section>
  )
}
