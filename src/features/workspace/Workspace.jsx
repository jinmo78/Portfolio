import { useCallback, useEffect, useState } from 'react'
import { Brand } from '../../components/Header'
import Icon from '../../components/Icon'
import useCopyText from '../../hooks/useCopyText'

const REFRESH_MS = 60_000

const tones = {
  ok: 'bg-[#e6f2ea] text-accent-strong',
  run: 'bg-[#dce8fb] text-[#1d4a8c]',
  wait: 'bg-[#fbf0d3] text-[#6f4a00]',
  warn: 'bg-[#fbe3dc] text-[#8f2f16]',
}
const dots = { ok: 'bg-accent', run: 'bg-[#2f6fd0]', wait: 'bg-[#d19a2a]', warn: 'bg-[#c8553a]' }

// Vite 개발 서버가 제공하는 기능으로, 쓰고 있는 편집기에서 파일을 엽니다.
const openInEditor = file => fetch(`/__open-in-editor?file=${encodeURIComponent(file)}`)

function Copyable({ label, text, warn, file }) {
  const { copy, label: status } = useCopyText(text ?? '', { idle: '복사' })
  return (
    <li className="py-2.5">
      <div className="flex items-center gap-3">
        <details className="min-w-0 flex-1">
          <summary className="cursor-pointer py-1 font-medium">{label}</summary>
          <pre className="mt-2 max-h-60 overflow-auto rounded-lg bg-paper p-3 text-[13px] leading-relaxed break-all whitespace-pre-wrap">{text ?? '파일을 읽지 못했습니다.'}</pre>
        </details>
        {file && <button type="button" onClick={() => openInEditor(file)} className="min-h-11 shrink-0 text-sm font-semibold text-accent hover:underline">열기</button>}
        <button type="button" onClick={copy} disabled={!text} className="button button-secondary min-h-11 shrink-0 self-start px-4 py-2 text-sm">
          <Icon name="copy" className="size-3.5" />
          <span aria-live="polite">{status}<span className="sr-only"> {label}</span></span>
        </button>
      </div>
      {warn && <p className="text-sm text-[#8f2f16]">{warn}</p>}
    </li>
  )
}

function CopyList({ title, items }) {
  if (!items.length) return null
  return (
    <section className="mt-5 border-t border-line pt-4">
      <h3 className="font-bold">{title}</h3>
      <ul className="mt-1 divide-y divide-line">
        {items.map(({ label, run, text, warn, file }) => <Copyable key={label} label={label} text={run ?? text} warn={warn} file={file} />)}
      </ul>
    </section>
  )
}

function Status({ project }) {
  const { facts, items, attention, progress, git } = project
  return (
    <>
      <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
        {facts.map(([name, value]) => (
          <div key={name} className="flex gap-2"><dt className="text-muted">{name}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>
        ))}
      </dl>
      {progress && (
        <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full bg-accent" style={{ width: `${(100 * progress.done) / Math.max(1, progress.total)}%` }} />
        </div>
      )}
      {attention.length > 0 && (
        <section className={`mt-4 rounded-xl p-4 text-[15px] ${tones.wait}`}>
          <h3 className="font-bold">확인할 일</h3>
          <ul className="mt-1 grid list-disc gap-1 pl-5">{attention.map(text => <li key={text}>{text}</li>)}</ul>
        </section>
      )}
      <ul className="mt-4 divide-y divide-line">
        {items.map(({ title, meta, tone, file }) => (
          <li key={`${title}${meta}`} className="flex items-center gap-3 py-2.5">
            <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dots[tone]}`} />
            <span className="min-w-0 flex-1">
              <span className="line-clamp-2 leading-snug font-medium">{title}</span>
              <span className="text-sm text-muted">{meta}</span>
            </span>
            {file && <button type="button" onClick={() => openInEditor(file)} className="min-h-11 shrink-0 text-sm font-semibold text-accent hover:underline">열기<span className="sr-only"> {title}</span></button>}
          </li>
        ))}
      </ul>
      {git && (
        <p className="mt-3 text-sm text-muted">
          마지막 커밋 {git.date} · {git.subject}
          {git.changes > 0 && <strong className="text-[#6f4a00]"> · 커밋 안 한 파일 {git.changes}개</strong>}
          {git.ahead > 0 && <strong className="text-[#6f4a00]"> · push 안 한 커밋 {git.ahead}개</strong>}
        </p>
      )}
    </>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="min-w-0 rounded-2xl border border-line bg-white p-5 shadow-card md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-bold">{project.name}</h2>
          <p className="text-sm text-muted">{[project.id, project.schedule].filter(Boolean).join(' · ')}</p>
        </div>
        {project.badge && <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${tones[project.badge.tone]}`}>{project.badge.text}</span>}
      </div>
      {project.error ? <p className={`mt-4 rounded-xl p-4 ${tones.warn}`}>현황을 읽지 못했습니다: {project.error}</p> : <Status project={project} />}
      {project.links.length > 0 && (
        <p className="mt-2 flex flex-wrap gap-x-4">
          {project.links.map(({ label, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent hover:underline">
              {label}<Icon name="external" className="size-3.5" />
            </a>
          ))}
        </p>
      )}
      <CopyList title="명령어" items={project.commands} />
      <CopyList title="프롬프트" items={project.prompts} />
    </article>
  )
}

export default function Workspace() {
  const [data, setData] = useState(null)
  const [failure, setFailure] = useState('')
  const [updated, setUpdated] = useState('')

  const load = useCallback(async () => {
    try {
      const response = await fetch('/__workspace/status')
      if (!response.ok) throw new Error(await response.text())
      setData(await response.json())
      setFailure('')
      setUpdated(new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }))
    } catch (error) {
      setFailure(`현황을 불러오지 못했습니다: ${error.message}`)
    }
  }, [])

  useEffect(() => {
    load()
    const refresh = () => document.visibilityState === 'visible' && load()
    const timer = setInterval(refresh, REFRESH_MS)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [load])

  return (
    <div className="shell pt-5 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Brand home="/" />
        <div className="flex flex-wrap items-center gap-2">
          {data?.n8n && (
            <a href={data.n8n.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${data.n8n.running ? tones.ok : tones.warn}`}>
              n8n {data.n8n.running ? '켜짐' : '꺼짐'}
            </a>
          )}
          {data?.configFile && !data.error && (
            <button type="button" onClick={() => openInEditor(data.configFile)} className="button button-secondary min-h-11 px-4 py-2">명령어·프롬프트 편집</button>
          )}
          <button type="button" onClick={load} className="button button-secondary min-h-11 px-4 py-2">
            <Icon name="refresh" className="size-4" />새로고침
          </button>
        </div>
      </header>
      <main>
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4">
          <h1 className="text-3xl font-bold">작업실</h1>
          {updated && <p className="text-sm text-muted">{updated} 기준 · 1분마다 갱신</p>}
        </div>
        {(failure || data?.error) && <p role="alert" className={`mt-5 rounded-xl p-4 ${tones.warn}`}>{failure || data.error}</p>}
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          {data?.projects?.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </main>
    </div>
  )
}
