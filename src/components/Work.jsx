import { appCatalog, featured } from '../data/portfolio'
import Archive from './Archive'
import ExternalLink from './ExternalLink'
import FeaturedProject from './FeaturedProject'
import Icon from './Icon'
import { BackendVisual } from './ServiceVisual'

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
        <article id="work-enterprise" className="lift mt-5 grid items-center gap-5 rounded-3xl border border-line bg-white p-5 shadow-card md:grid-cols-[3fr_2fr] lg:gap-10 lg:p-8">
          <div>
            <h3 className="text-2xl font-bold">레거시 시스템과 기업 서비스 구축</h3>
            <p className="mt-2 text-muted">기업 웹사이트 구축부터 미디어 플랫폼의 리뉴얼과 운영까지 맡았습니다. 기존 서비스에 기능을 추가할 때는 데이터와 서버에 미치는 영향을 함께 점검합니다.</p>
            <dl className="project-meta">
              <dt>관련 작업</dt><dd>KT 올레비즈, S-OIL, 세븐일레븐, 팝콘티비, 셀럽티비</dd>
              <dt>담당 범위</dt><dd>웹 개발·리뉴얼, 데이터베이스 관리, 서버 운영</dd>
              <dt>핵심 기술</dt><dd>PHP, DB, Linux, Windows</dd>
            </dl>
          </div>
          <figure className="rounded-2xl bg-paper p-3">
            <BackendVisual />
            <figcaption className="text-center text-sm text-muted">재고관리 시스템의 데이터 구조 예시</figcaption>
          </figure>
        </article>
        <Archive />
      </div>
    </section>
  )
}
