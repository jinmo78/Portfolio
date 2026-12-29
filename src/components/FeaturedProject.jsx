import { useState } from 'react'
import Dialog from './Dialog'
import ExternalLink from './ExternalLink'
import Icon from './Icon'
import MediaSlot from './MediaSlot'

const tints = {
  lumi: '#f3e3d9',
  scrap: '#d4e7de',
  'pdf-ocr': '#dce6ff',
  insquare: '#e6e0f3',
}

function ShotButton({ shot, onOpen, className }) {
  return (
    <button type="button" onClick={onOpen} className={`shot-button ${className}`}>
      <MediaSlot {...shot} />
      <span className="sr-only"> 크게 보기</span>
    </button>
  )
}

function ShotViewer({ project, index, onIndex, onClose }) {
  const { shots, title } = project
  return (
    <Dialog
      title={title}
      onClose={onClose}
      className="shot-dialog"
      actions={shots.length > 1 && (
        <button type="button" onClick={() => onIndex((index + 1) % shots.length)} className="inline-flex min-h-12 shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:underline">
          다음 화면 <span className="text-muted tabular-nums">{index + 1}/{shots.length}</span>
          <Icon name="arrow" className="size-3.5" />
        </button>
      )}
    >
      <img src={shots[index].src} alt={shots[index].alt} className="h-full w-full bg-paper object-contain p-3" />
    </Dialog>
  )
}

function Media({ project }) {
  const [main, second] = project.shots
  const [open, setOpen] = useState(null)
  return (
    <div className="featured-media grid place-items-center overflow-hidden border-b border-line md:border-0 md:in-[article:nth-child(even)]:order-last" style={{ '--visual-tint': tints[project.id] }}>
      <div className="featured-art flex h-full items-center justify-center gap-[5%]">
        {project.frame === 'browser' ? (
          <MediaSlot frame="browser" wireframe={project.wireframe} {...main} className="w-[88%]" />
        ) : (
          <>
            <ShotButton shot={main} onOpen={() => setOpen(0)} className="w-[33%] -translate-y-[3%]" />
            {second && <ShotButton shot={second} onOpen={() => setOpen(1)} className="w-[33%] translate-y-[3%]" />}
          </>
        )}
      </div>
      {open !== null && <ShotViewer project={project} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  )
}

export default function FeaturedProject({ project }) {
  return (
    <article id={`work-${project.id}`} className="lift grid min-w-0 md:grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <Media project={project} />
      <div className="flex flex-col justify-center p-5 lg:p-10 xl:p-12">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-[1.75rem] font-bold lg:text-4xl">{project.title}</h3>
          <p className="font-medium text-muted">{project.kind}</p>
        </div>
        <p className="mt-4 text-muted">{project.problem}</p>
        <dl className="project-meta">
          <dt>담당 범위</dt><dd>{project.role}</dd>
          <dt>핵심 기술</dt>
          <dd className="tags">
            {project.tech.split(', ').map((item, index) => (
              <span key={item}>{index > 0 && <span className="sr-only">, </span>}{item}</span>
            ))}
          </dd>
        </dl>
        <div className="mt-3 flex flex-wrap items-center gap-2 pt-5">
          {project.links.map(link => (
            <ExternalLink key={link.label} href={link.href} className="button button-primary flex-1 px-4 lg:flex-none">
              <span><span className="sr-only">{project.title} </span>{link.label}</span>
              <Icon name="external" className="size-4" />
            </ExternalLink>
          ))}
          {project.detail && (
            <ExternalLink href={project.detail} className="inline-flex min-h-12 items-center gap-1 px-3 text-sm font-semibold text-accent hover:underline">
              <span className="sr-only">{project.title} </span>상세 보기
              <Icon name="external" className="size-3.5" />
            </ExternalLink>
          )}
          {project.status && <p className="py-3 text-sm font-medium text-muted">{project.status}</p>}
        </div>
      </div>
    </article>
  )
}
