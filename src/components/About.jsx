import { about, site } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="bg-surface py-20 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-10">
        <div>
          <img
            src={site.profileImage}
            alt={`${site.name} 프로필 그림`}
            width="240"
            height="240"
            loading="lazy"
            className="size-20 rounded-full"
          />
          <h2 className="mt-6 text-[2rem] leading-tight font-bold sm:text-5xl sm:leading-[1.2]">{about.title}</h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">{about.body}</p>
        </div>

        <div>
          <ol className="border-b border-line">
            {about.career.map((job) => (
              <li key={job.company} className="grid gap-x-6 gap-y-1 border-t border-line py-6 sm:grid-cols-[7rem_1fr]">
                <p className="text-[15px] leading-7 text-muted tabular-nums">{job.period}</p>
                <div>
                  <h3 className="text-lg font-bold">
                    {job.company}
                    <span className="ml-2 text-[15px] font-normal tracking-normal text-muted">{job.role}</span>
                  </h3>
                  <p className="mt-1 leading-relaxed">{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-3 text-[15px] leading-relaxed text-muted">
            <p>{about.others}</p>
            <p>{about.education}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
