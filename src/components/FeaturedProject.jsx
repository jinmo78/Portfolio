import ExternalLink from './ExternalLink'
import MediaSlot from './MediaSlot'

const layouts = {
  lumi: { span: 'lg:col-span-7', tint: '#ece5f8' },
  scrap: { span: 'lg:col-span-5', tint: '#e7eefc' },
  'pdf-ocr': { span: 'lg:col-span-5', tint: '#e6edf8' },
  insquare: { span: 'lg:col-span-7', tint: '#e5eeeb' },
}

function Media({ project }) {
  const [main, second] = project.shots

  return (
    <div className="featured-media grid place-items-center overflow-hidden border-b border-line" style={{ '--visual-tint': layouts[project.id].tint }}>
      <div className="featured-art flex h-full items-center justify-center">
        {project.frame === 'browser' ? (
          <MediaSlot frame="browser" wireframe={project.wireframe} {...main} className="w-[90%] max-w-[19rem]" />
        ) : second ? (
          <>
            <MediaSlot {...second} className="w-[31%] -rotate-7" />
            <MediaSlot {...main} className="z-10 -ml-[3%] w-[35%] rotate-5" />
          </>
        ) : (
          <MediaSlot wireframe={project.wireframe} {...main} className="w-[33%]" />
        )}
      </div>
    </div>
  )
}

export default function FeaturedProject({ project }) {
  return (
    <article className={`grid grid-rows-[auto_1fr] overflow-hidden rounded-3xl border border-line bg-white shadow-card ${layouts[project.id].span}`}>
      <Media project={project} />
      <div className="flex flex-col p-5 sm:p-7">
        <h3 className="text-2xl leading-[1.25] font-bold sm:text-[1.75rem]">{project.title}</h3>
        <p className="mt-1 text-muted">{project.kind}</p>

        <dl className="mt-5 grid gap-3.5">
          <div>
            <dt className="text-sm font-semibold">해결한 문제</dt>
            <dd className="mt-0.5 text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold">핵심 기술</dt>
            <dd className="mt-0.5 text-muted">{project.tech}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {project.links.map((link) => (
            <ExternalLink
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-sm font-semibold text-accent-strong transition-colors hover:border-accent/30 hover:bg-paper motion-reduce:transition-none"
            >
              {link.label}
            </ExternalLink>
          ))}
          {project.status && <p className="py-2 text-sm font-medium text-muted">{project.status}</p>}
        </div>
      </div>
    </article>
  )
}
