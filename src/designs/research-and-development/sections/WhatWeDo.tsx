import { COPY, SUB_DEPARTMENT_ICONS, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function WhatWeDo({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.whatWeDo;
  const description = [page.intro, page.subNote && `${page.subNote}.`].filter(Boolean).join(" ");
  return (
    <section id="what-we-do" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={description} />

        {page.subDepartments.length ? (
          <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
            {page.subDepartments.map((dept, i) => (
              <Reveal key={i} delay={i * 100}>
                <article className="group flex h-full flex-col rounded-2xl border border-foreground-50/10 bg-background-100 p-6 transition-colors duration-300 hover:border-foreground-50/25 md:p-8">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500/12 text-primary-300">
                      <i className={`${SUB_DEPARTMENT_ICONS[i % SUB_DEPARTMENT_ICONS.length]} text-xl`} />
                    </span>
                    <span className="font-label text-xs font-semibold tracking-[0.14em] text-foreground-600">{pad(i + 1)}</span>
                  </div>

                  <h3 className="mt-7 text-[1.25rem] leading-snug text-foreground-50 md:text-[1.4rem]">{dept.name}</h3>

                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-foreground-400">{dept.description}</p>

                  {dept.topics.length ? (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {dept.topics.map((topic) => (
                        <li key={topic} className="rounded-full border border-foreground-50/12 px-3 py-1 text-[11.5px] text-foreground-400">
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

        {page.howWeWork.length ? (
          <Reveal delay={60}>
            <div className="mt-5 grid grid-cols-1 gap-8 rounded-2xl border border-foreground-50/10 bg-background-100 p-6 md:grid-cols-[240px_1fr] md:gap-12 md:p-10">
              <div>
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-400">{c.howWeWorkKicker}</p>
                <p className="mt-4 text-[1.4rem] leading-snug text-foreground-50">
                  {c.howWeWorkTitle[0]}
                  <br />
                  {c.howWeWorkTitle[1]}
                </p>
              </div>

              <div>
                <div className="space-y-4">
                  {page.howWeWork.map((paragraph, i) => (
                    <p key={i} className="max-w-2xl text-[14px] leading-relaxed text-foreground-400">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {page.focusAreas.length ? (
                  <div className="mt-8 flex flex-wrap gap-2">
                    {page.focusAreas.map((area) => (
                      <span key={area} className="rounded-full bg-foreground-50/[0.06] px-3 py-1.5 text-[11.5px] text-foreground-300">
                        {area}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
