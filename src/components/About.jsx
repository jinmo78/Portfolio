import { about, site } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section-space">
      <div className="shell grid gap-7 lg:grid-cols-[5fr_7fr] lg:gap-12">
        <div>
          <p className="studio-label mb-6" lang="en">About</p>
          <img
            src={site.profileImage}
            alt={`${site.name} 프로필 그림`}
            width="240"
            height="240"
            loading="lazy"
            className="size-24 rounded-3xl border border-line bg-white"
          />
          <h2 className="section-title mt-5">{about.title}</h2>
          <p className="mt-4 max-w-md text-[17px] leading-[1.65] text-muted">{about.body}</p>
        </div>

        <div className="rounded-3xl border border-line bg-paper p-5 sm:p-8">
          <ol className="relative grid gap-6 before:absolute before:top-3.5 before:bottom-0 before:left-[5px] before:w-px before:bg-line">
            {about.career.map((job) => (
              <li key={job.company} className="relative grid gap-2.5 pl-6 before:absolute before:top-2 before:left-0 before:size-3 before:rounded-full before:border before:border-accent/30 before:bg-accent before:ring-4 before:ring-paper sm:grid-cols-[6.75rem_1fr] sm:gap-4">
                <p className="w-fit self-start rounded-full border border-line bg-white px-2.5 py-0.5 text-sm font-semibold text-muted tabular-nums">{job.period}</p>
                <div>
                  <h3 className="text-lg leading-[1.25] font-bold">
                    {job.company}{' '}
                    <span className="inline-block text-sm font-medium tracking-normal text-muted">{job.role}</span>
                  </h3>
                  <p className="mt-1 text-muted">{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-2.5 border-t border-line pt-5 text-muted">
            <p>{about.others}</p>
            <p>{about.education}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
