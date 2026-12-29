import { useState } from 'react'
import stack from '../assets/stack.webp'
import MediaSlot from './MediaSlot'
import { featured, inquiryActions, site } from '../data/portfolio'
import Icon from './Icon'

const ctaClass = { primary: 'button-primary', secondary: 'button-secondary', text: 'button-text' }

const apps = featured.filter(project => project.shots.length)
const count = apps.length + 1

function Showcase() {
  const [index, setIndex] = useState(0)
  const project = apps[index - 1]
  const step = delta => setIndex(current => (current + delta + count) % count)

  return (
    <div className="showcase">
      <div className="artboard">
        <span aria-hidden="true" className="marks" />
        {project ? (
          <a key={project.id} className="app-pair" href={`#work-${project.id}`}>
            {project.shots.map(shot => <MediaSlot key={shot.src} {...shot} eager />)}
          </a>
        ) : (
          <img className="stack" src={stack} fetchPriority="high" width="1254" height="1254" alt="" />
        )}
      </div>
      <div className="pager">
        <button type="button" className="showcase-prev" onClick={() => step(-1)} aria-label="이전 이미지">
          <Icon name="arrow" className="size-4 rotate-180" />
        </button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{project?.title ?? site.positioning}</span>
          0{index + 1}
          <span className="track"><span style={{ width: `${100 * (index + 1) / count}%` }} /></span>
          <span className="text-muted">0{count}</span>
        </span>
        <button type="button" className="showcase-next" onClick={() => step(1)} aria-label="다음 이미지">
          <Icon name="arrow" className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function Hero({ onInquire }) {
  return (
    <section id="top">
      <div className="shell hero-layout">
        <div>
          <p className="studio-label" lang="en">{site.positioning}</p>
          <h1 className="hero-title">
            {site.headline.map(line => (
              <span key={line} className="block last:text-accent">{line}{' '}</span>
            ))}
          </h1>
          <p className="hero-intro">
            {site.intro.map(sentence => (
              <span key={sentence} className="block text-balance">{sentence}</span>
            ))}
          </p>
          <nav aria-label="문의 유형 바로가기" className="hero-actions">
            {inquiryActions.map(({ label, style, category }) => (
              <a key={label} href="#contact" onClick={() => onInquire({ category, kind: '' })} className={`button ${ctaClass[style]}`}>
                {style === 'text' && <Icon name="help" className="size-4" />}
                {label}
                {style !== 'text' && <Icon name="arrow" className="action-arrow size-4" />}
              </a>
            ))}
          </nav>
        </div>
        <Showcase />
      </div>
    </section>
  )
}
