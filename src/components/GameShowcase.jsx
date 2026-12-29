import { useState } from 'react'
import { games } from '../data/portfolio'
import Dialog from './Dialog'
import ExternalLink from './ExternalLink'
import Icon from './Icon'

export default function GameShowcase() {
  const [playing, setPlaying] = useState(null)

  return (
    <section id="work-games" className="mt-14">
      <h3 className="text-2xl font-bold">바로 해 보는 웹게임</h3>
      <p className="mt-2 text-muted">설치나 가입 없이 이 화면에서 바로 실행됩니다.</p>
      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {games.map(game => (
          <li key={game.id} className="lift flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <img src={game.shot} alt={`${game.title} 시작 화면`} width="960" height="600" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <h4 className="text-xl font-bold">{game.title}</h4>
              <p className="mt-1 mb-5 text-muted">{game.summary}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1">
                <button type="button" onClick={() => setPlaying(game)} className="button button-primary flex-1">
                  <Icon name="play" className="size-4" />
                  <span><span className="sr-only">{game.title} </span>바로 해 보기</span>
                </button>
                <ExternalLink href={game.href} className="inline-flex min-h-12 items-center gap-1 text-sm font-semibold text-accent hover:underline">
                  <span className="sr-only">{game.title} </span>새 탭
                  <Icon name="external" className="size-3.5" />
                </ExternalLink>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {playing && (
        <Dialog
          title={playing.title}
          onClose={() => setPlaying(null)}
          className="game-dialog"
          actions={
            <ExternalLink href={playing.href} className="inline-flex min-h-12 shrink-0 items-center gap-1 text-sm font-semibold text-accent hover:underline">
              새 탭에서 열기
              <Icon name="external" className="size-3.5" />
            </ExternalLink>
          }
        >
          <iframe
            src={playing.href}
            title={playing.title}
            allow="accelerometer; autoplay; fullscreen; gyroscope"
            className="block h-full w-full bg-ink"
          />
        </Dialog>
      )}
    </section>
  )
}
