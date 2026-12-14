import { COPY, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Projects({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.projects;
  const count = page.projects.length;
  return (
    <section id="projects" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title(count)} />} description={c.description} />

          <div className="flex shrink-0 items-center gap-2.5 self-start whitespace-nowrap rounded-full border border-foreground-50/12 px-4 py-2 text-[11.5px] text-foreground-400 md:self-end">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
            {c.active(count)}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 md:mt-16">
          {page.projects.map((project, i) => (
            <Reveal key={project.key} delay={i * 90} threshold={0.05}>
              <article
                id={`project-${i + 1}`}
                className="scroll-mt-24 rounded-2xl border border-foreground-50/10 bg-background-100 p-6 transition-colors duration-300 hover:border-foreground-50/25 md:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-label text-xs font-semibold tracking-[0.14em] text-primary-400">{pad(i + 1)}</span>
                    <span className="h-px w-6 bg-foreground-50/20" />
                    <span className="rounded-full bg-primary-500/12 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-primary-300">
                      {c.status}
                    </span>
                  </div>
                  <span className="hidden font-label text-[11px] text-foreground-600 sm:block">{project.path}</span>
                </div>

                <h3 className="mt-6 max-w-3xl text-[1.45rem] leading-[1.2] text-foreground-50 md:text-[2rem]">{project.title}</h3>

                {project.bullets.length ? (
                  <ul className="mt-8 space-y-4">
                    {project.bullets.map((bullet, b) => (
                      <li key={b} className="flex gap-4">
                        <span className="mt-0.5 shrink-0 text-[11px] font-semibold text-primary-400">{pad(b + 1)}</span>
                        <p className="text-[13.5px] leading-relaxed text-foreground-300">{bullet}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {project.result ? (
                  <div className="mt-8 flex flex-col gap-4 rounded-xl bg-primary-500/10 p-5 sm:flex-row sm:items-center sm:gap-8">
                    {project.result.value ? (
                      <p className="font-heading text-3xl font-bold leading-none text-foreground-50 md:text-4xl">{project.result.value}</p>
                    ) : (
                      <p className="shrink-0 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-300">{c.result}</p>
                    )}
                    <p className="max-w-xl text-[13px] leading-relaxed text-foreground-300">{project.result.label}</p>
                  </div>
                ) : null}

                {project.next.map((line, n) => (
                  <div key={n} className="mt-6 flex items-start gap-3">
                    <i className="ri-arrow-right-up-line mt-0.5 text-sm text-accent-400" />
                    <p className="text-[13px] leading-relaxed text-foreground-500">{line}</p>
                  </div>
                ))}

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-primary-300 transition-colors hover:text-primary-200"
                  >
                    {c.link}
                    <i className="ri-arrow-right-up-line text-sm" />
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
