import { COPY, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Projects({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.projects;
  const count = page.projects.length;
  return (
    <section
      id="projects"
      className="relative w-full scroll-mt-20 overflow-hidden border-y border-background-300/60 bg-background-50 py-20 md:py-28"
    >
      <div className="lab-grid pointer-events-none absolute inset-0 opacity-[0.18]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title(count)} />} description={c.description} />

          <div className="flex w-fit items-center gap-2.5 rounded-[4px] border border-background-400/60 px-3.5 py-2 font-label text-[10px] uppercase tracking-[0.16em] text-foreground-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-500" />
            {c.active(count)}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 md:mt-16 md:gap-8">
          {page.projects.map((project, i) => (
            <Reveal key={project.key} delay={i * 100} variant="up" threshold={0.05}>
              <article
                id={`project-${i + 1}`}
                className="group relative overflow-hidden rounded-lg border border-background-300/90 bg-background-100 transition-colors duration-500 hover:border-primary-500/45"
              >
                <span className="absolute left-0 top-0 z-10 h-px w-0 bg-primary-500 transition-all duration-700 group-hover:w-full" />

                <div className="flex flex-wrap items-center gap-2 border-b border-background-300/70 bg-background-50 px-4 py-2.5 md:px-6">
                  <span className="h-2 w-2 rounded-full bg-primary-500/90" />
                  <span className="h-2 w-2 rounded-full bg-accent-500/80" />
                  <span className="h-2 w-2 rounded-full bg-background-500" />
                  <span className="ml-2 font-label text-[10px] tracking-[0.08em] text-foreground-500">{project.path}</span>
                  <span className="ml-auto flex items-center gap-1.5 rounded-[3px] border border-accent-700/50 bg-accent-950/40 px-2 py-0.5 font-label text-[9px] uppercase tracking-[0.14em] text-accent-300">
                    <i className="ri-flask-line text-[11px]" />
                    {c.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-[220px_1fr] lg:gap-12 lg:p-10">
                  <div>
                    <p
                      className="font-heading text-[4rem] font-semibold leading-none tracking-tight md:text-[4.5rem]"
                      style={{ WebkitTextStroke: "1px oklch(var(--rd-background-500))", color: "transparent" }}
                    >
                      {pad(i + 1)}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <h3 className="max-w-3xl text-[1.375rem] leading-[1.2] text-foreground-50 md:text-[2rem]">{project.title}</h3>

                    {project.bullets.length ? (
                      <ul className="mt-7 space-y-4 border-t border-background-300/80 pt-6">
                        {project.bullets.map((bullet, b) => (
                          <li key={b} className="flex gap-3.5">
                            <span className="mt-0.5 shrink-0 font-label text-[10px] text-primary-500">{pad(b + 1)}</span>
                            <p className="text-[13px] leading-relaxed text-foreground-200 md:text-[13.5px]">{bullet}</p>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.result ? (
                      <div className="mt-7 flex flex-col gap-3 rounded-[4px] border border-primary-800/60 bg-primary-950/25 p-5 sm:flex-row sm:items-center sm:gap-7">
                        {project.result.value ? (
                          <p className="font-heading text-3xl leading-none text-primary-500 md:text-4xl">{project.result.value}</p>
                        ) : (
                          <p className="shrink-0 font-label text-[10px] uppercase tracking-[0.18em] text-primary-500">{c.result}</p>
                        )}
                        <p className="max-w-xl text-[12.5px] leading-relaxed text-foreground-300">{project.result.label}</p>
                      </div>
                    ) : null}

                    {project.next.map((line, n) => (
                      <div key={n} className="mt-6 flex items-start gap-3 border-l border-background-400/60 pl-4">
                        <i className="ri-arrow-right-up-line mt-0.5 text-sm text-accent-500" />
                        <p className="text-[12.5px] leading-relaxed text-foreground-400">{line}</p>
                      </div>
                    ))}

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center gap-2 font-label text-[10.5px] uppercase tracking-[0.14em] text-primary-500 transition-colors hover:text-primary-300"
                      >
                        {c.link}
                        <i className="ri-arrow-right-up-line text-sm" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
