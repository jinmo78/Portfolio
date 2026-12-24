import ExternalLink from './ExternalLink'
import Icon from './Icon'
import MediaSlot from './MediaSlot'

const tints = {
  lumi: '#f3e3d9',
  scrap: '#d4e7de',
  'pdf-ocr': '#dce6ff',
  insquare: '#e6e0f3',
}

function Media({ project }) {
  const [main, second] = project.shots
  return (
    <div className="featured-media grid place-items-center overflow-hidden border-b border-line" style={{ '--visual-tint': tints[project.id] }}>
      <div className="featured-art flex h-full items-center justify-center gap-[5%]">
        {project.frame === 'browser' ? (
          <MediaSlot frame="browser" wireframe={project.wireframe} {...main} className="w-[88%]" />
        ) : (
          <>
            <MediaSlot {...main} className="w-[33%] -translate-y-[3%]" />
            {second && <MediaSlot {...second} className="w-[33%] translate-y-[3%]" />}
          </>
        )}
      </div>
    </div>
  )
}

export default function FeaturedProject({ project }) {
  return (
    <article id={`work-${project.id}`} className="lift flex min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      <Media project={project} />
      <div className="flex flex-1 flex-col p-5 lg:p-7">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-[1.75rem] font-bold">{project.title}</h3>
          <p className="font-medium text-muted">{project.kind}</p>
        </div>
        <p className="mt-4 text-muted">{project.problem}</p>
        <dl className="project-meta">
          <dt>담당 범위</dt><dd>{project.role}</dd>
          <dt>핵심 기술</dt><dd>{project.tech}</dd>
        </dl>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5">
          {project.detail && (
            <ExternalLink href={project.detail} className="button button-secondary w-full px-4 text-accent md:mr-auto md:w-auto">
              <span className="sr-only">{project.title} </span>상세 보기
              <Icon name="external" className="size-4" />
            </ExternalLink>
          )}
          {project.links.map(link => (
            <ExternalLink key={link.label} href={link.href} className="inline-flex min-h-12 items-center gap-1 text-sm font-semibold text-accent hover:underline">
              {link.label}
              <Icon name="external" className="size-3.5" />
            </ExternalLink>
          ))}
          {project.status && <p className="py-3 text-sm font-medium text-muted">{project.status}</p>}
        </div>
      </div>
    </article>
  )
}
