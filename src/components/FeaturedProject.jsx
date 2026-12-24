import ExternalLink from './ExternalLink'
import MediaSlot from './MediaSlot'

const layouts = {
  lumi: { dark: true, tile: 'lg:col-span-7', body: 'sm:grid-cols-[1fr_1fr]', media: 'h-80 sm:h-auto sm:min-h-[30rem]' },
  scrap: { tile: 'lg:col-span-5', body: '', media: 'h-72 sm:h-80' },
  'pdf-ocr': { tile: 'lg:col-span-5', body: '', media: '' },
  insquare: { dark: true, tile: 'lg:col-span-7', body: 'sm:grid-cols-[1fr_1fr]', media: 'h-72 sm:h-auto sm:min-h-[26rem]' },
}

function Media({ project, wide, className }) {
  if (project.frame === 'browser') {
    return (
      <div className="self-end px-6 pb-6 sm:px-8 sm:pb-8">
        <MediaSlot frame="browser" wireframe={project.wireframe} {...project.shots[0]} />
      </div>
    )
  }

  const [main, second] = project.shots
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {second ? (
        <>
          <MediaSlot {...second} className="absolute top-4 right-6 w-40 sm:-right-16 sm:top-10 sm:w-60" />
          <MediaSlot {...main} className="absolute top-14 left-6 w-44 sm:top-auto sm:-bottom-10 sm:left-0 sm:w-64" />
        </>
      ) : (
        <MediaSlot
          wireframe={project.wireframe}
          {...main}
          className={`absolute top-4 left-1/2 -translate-x-1/2 ${
            wide ? 'w-52 sm:top-1/2 sm:w-[17rem] sm:-translate-y-1/2' : 'w-52 sm:top-8 sm:w-60'
          }`}
        />
      )}
    </div>
  )
}

export default function FeaturedProject({ project }) {
  const layout = layouts[project.id]
  const dark = layout.dark
  const quiet = dark ? 'text-[#b9b9b4]' : 'text-muted'

  return (
    <article
      className={`grid overflow-hidden rounded-2xl ${layout.tile} ${layout.body} ${
        dark ? 'bg-[#262625] text-white' : 'on-light bg-paper text-ink'
      }`}
    >
      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-bold sm:text-[1.75rem]">{project.title}</h3>
        <p className={`mt-1 ${quiet}`}>{project.kind}</p>

        <dl className="mt-6 grid gap-5 text-[15px] leading-relaxed">
          <div>
            <dt className="font-semibold">해결한 문제</dt>
            <dd className={`mt-1 ${quiet}`}>{project.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold">핵심 기술</dt>
            <dd className={`mt-1 ${quiet}`}>{project.tech}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-x-5 sm:mt-auto sm:pt-6">
          {project.links.map((link) => (
            <ExternalLink
              key={link.label}
              href={link.href}
              className={`py-2.5 font-semibold underline underline-offset-4 ${
                dark ? 'decoration-[#777] hover:decoration-white' : 'text-accent decoration-accent/30 hover:decoration-accent'
              }`}
            >
              {link.label}
            </ExternalLink>
          ))}
          {project.status && <p className={`py-2.5 ${quiet}`}>{project.status}</p>}
        </div>
      </div>
      <Media project={project} wide={Boolean(layout.body)} className={layout.media} />
    </article>
  )
}
