import { appCatalog, featured } from '../data/portfolio'
import Archive from './Archive'
import ExternalLink from './ExternalLink'
import FeaturedProject from './FeaturedProject'
import GameShowcase from './GameShowcase'
import Icon from './Icon'

export default function Work() {
  return (
    <section id="work" className="section-space">
      <div className="shell">
        <p className="studio-label" lang="en">Selected Works</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          <h2 className="section-title">직접 만든 앱과 서비스</h2>
          <ExternalLink href={appCatalog} className="inline-flex min-h-12 items-center gap-2 font-semibold text-accent hover:underline">
            전체 앱 소개 보기
            <Icon name="external" className="size-4" />
          </ExternalLink>
        </div>
        <nav aria-label="작업 종류" className="mt-5 flex flex-wrap gap-2">
          {[['#work-apps', '앱·서비스'], ['#work-games', '웹게임'], ['#work-archive', '다른 작업']].map(([href, label]) => (
            <a key={href} href={href} className="button button-secondary min-h-11 px-4 py-2">{label}</a>
          ))}
        </nav>
        <div id="work-apps" className="mt-6 grid gap-6">
          {featured.map(project => <FeaturedProject key={project.id} project={project} />)}
        </div>
        <GameShowcase />
        <Archive />
      </div>
    </section>
  )
}
