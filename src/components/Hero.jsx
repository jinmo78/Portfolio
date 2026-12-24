import { useState } from 'react'
import { experience, featured, inquiryTypes, site } from '../data/portfolio'
import MediaSlot from './MediaSlot'
import Icon from './Icon'

const ctaClass = { primary: 'button-primary', secondary: 'button-secondary', text: 'button-text' }
const apps = featured.filter(project => project.frame === 'phone')

function Showcase() {
  const [index, setIndex] = useState(0)
  const project = apps[index]
  const move = direction => setIndex(current => (current + direction + apps.length) % apps.length)

  return (
    <figure className="showcase" aria-label="출시한 앱 미리보기">
      <a className="showcase-stage" href={`#work-${project.id}`} aria-label={`${project.title} 작업 자세히 보기`}>
        <div key={project.id} className="showcase-pair">
          {project.shots.map(shot => <MediaSlot key={shot.src} {...shot} eager />)}
        </div>
      </a>
      <figcaption className="flex items-center justify-center gap-1.5">
        <button type="button" onClick={() => move(-1)} aria-label="이전 앱" className="showcase-control">
          <Icon name="arrow" className="size-4 rotate-180" />
        </button>
        <a href={`#work-${project.id}`} aria-live="polite" aria-atomic="true" className="flex min-h-12 items-center gap-2 text-sm hover:text-accent">
          <strong>{project.title}</strong>
          <span className="text-muted">{project.kind}</span>
        </a>
        <button type="button" onClick={() => move(1)} aria-label="다음 앱" className="showcase-control">
          <Icon name="arrow" className="size-4" />
        </button>
      </figcaption>
    </figure>
  )
}

export default function Hero({ onInquire }) {
  return (
    <section id="top">
      <div className="shell hero-layout">
        <div>
          <p className="studio-label" lang="en">{site.positioning}</p>
          <h1 className="hero-title">
            안녕하세요. <span className="block">개발자 <span className="text-accent">{site.name}</span>입니다.</span>
          </h1>
          <p className="hero-intro">
            {site.intro.map(sentence => (
              <span key={sentence} className="block text-balance">{sentence}</span>
            ))}
          </p>
          <nav aria-label="문의 유형 바로가기" className="hero-actions">
            {inquiryTypes.map(({ id, cta, ctaStyle }) => (
              <a key={id} href="#contact" onClick={() => onInquire(id)} className={`button ${ctaClass[ctaStyle]}`}>
                {id === 'unsure' && <Icon name="help" className="size-4" />}
                {cta}
                {id !== 'unsure' && <Icon name="arrow" className="action-arrow size-4" />}
              </a>
            ))}
          </nav>
        </div>
        <Showcase />
      </div>
      <div className="border-y border-line bg-paper">
        <ul aria-label="주요 경력과 전문 분야" className="shell experience">
          {experience.map(({ icon, title, detail }) => (
            <li key={icon}>
              <Icon name={icon} className="size-6 text-accent" />
              <div>
                <p className="text-lg font-bold tracking-tight">{title}</p>
                <p className="text-sm text-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
