import { COPY, SUB_DEPARTMENT_ICONS, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

const TINTS = ["bg-primary-500 text-foreground-950", "bg-accent-500 text-foreground-950"];

export function WhatWeDo({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.whatWeDo;
  return (
    <section id="what-we-do" className="relative w-full scroll-mt-20 border-t border-background-200 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className={`grid grid-cols-1 gap-12 lg:gap-16 ${page.subDepartments.length ? "lg:grid-cols-[340px_1fr]" : ""}`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={page.intro} />

            {page.subNote ? (
              <Reveal delay={120}>
                <div className="mt-8 flex items-center gap-3 border-l-2 border-primary-500/70 pl-4">
                  <p className="font-label text-[10.5px] uppercase leading-relaxed tracking-[0.16em] text-foreground-500">
                    {page.subNote}
                  </p>
                </div>
              </Reveal>
            ) : null}
          </div>

          {page.subDepartments.length ? (
            <div className="flex flex-col gap-4 md:gap-5">
              {page.subDepartments.map((dept, i) => (
                <Reveal key={i} delay={i * 130} variant="right">
                  <article className="group relative overflow-hidden rounded-lg border border-background-300/80 bg-background-100 p-6 transition-colors duration-500 hover:border-primary-500/60 md:p-8">
                    <span
                      className="pointer-events-none absolute -right-2 -top-6 select-none font-heading text-[6.5rem] font-semibold leading-none text-background-200/70 transition-colors duration-500 group-hover:text-background-300/70"
                      aria-hidden="true"
                    >
                      {pad(i + 1)}
                    </span>

                    <div className="relative flex items-start gap-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] transition-colors duration-500 ${TINTS[i % TINTS.length]}`}
                      >
                        <i className={`${SUB_DEPARTMENT_ICONS[i % SUB_DEPARTMENT_ICONS.length]} text-lg`} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-foreground-500">{c.subDepartment}</p>
                        <h3 className="mt-1.5 text-xl leading-snug text-foreground-50 md:text-[1.6rem]">{dept.name}</h3>
                      </div>
                    </div>

                    <p className="relative mt-5 max-w-xl text-[14px] leading-relaxed text-foreground-400">{dept.description}</p>

                    {dept.topics.length ? (
                      <ul className="relative mt-6 flex flex-wrap gap-2">
                        {dept.topics.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-[3px] border border-background-400/60 px-2.5 py-1 font-label text-[10px] uppercase tracking-[0.12em] text-foreground-400 transition-colors duration-300 group-hover:border-background-500/70"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>

        {page.howWeWork.length ? (
          <Reveal delay={60} variant="scale">
            <div className="mt-6 grid grid-cols-1 gap-8 rounded-lg border border-background-300/70 bg-background-100/60 p-6 md:mt-8 md:grid-cols-[260px_1fr] md:gap-14 md:p-10">
              <div>
                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-primary-500">{c.howWeWorkKicker}</p>
                <p className="mt-4 text-2xl leading-snug text-foreground-50">
                  {c.howWeWorkTitle[0]}
                  <br />
                  {c.howWeWorkTitle[1]}
                </p>
              </div>

              <div className="space-y-4">
                {page.howWeWork.map((paragraph, i) => (
                  <p key={i} className="max-w-2xl text-[14px] leading-relaxed text-foreground-400">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
