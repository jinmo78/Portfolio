import SectionHeading from '../ui/SectionHeading'
import ProjectCarousel from '../ui/ProjectCarousel'
import { projects } from '../../data/portfolio'

export default function Projects() {
  return (
    <section className="border-t border-slate-800/50 py-14 sm:py-16">
      <SectionHeading
        id="projects"
        label="02 — Projects"
        title="프로젝트"
        description="AI 자동화부터 앱, 웹, 게임까지 직접 기획하고 만든 프로젝트입니다."
      />
      <ProjectCarousel projects={projects} />
    </section>
  )
}
