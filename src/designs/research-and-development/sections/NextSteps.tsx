import { COPY, NEXT_ICONS, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function NextSteps({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.whatsNext;
  return (
    <section id="whats-next" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={c.description} />

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {page.whatsNext.map((topic, i) => (
            <Reveal key={i} delay={i * 90}>
              <article className="group flex h-full flex-col rounded-2xl border border-foreground-50/10 bg-background-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground-50/25 md:p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-500/12 text-accent-300 transition-colors duration-300 group-hover:bg-primary-500/15 group-hover:text-primary-300">
                    <i className={`${NEXT_ICONS[i % NEXT_ICONS.length]} text-lg`} />
                  </span>
                  <span className="font-label text-[11px] font-semibold text-foreground-600">{pad(i + 1)}</span>
                </div>

                <h3 className="mt-8 text-[1.15rem] leading-snug text-foreground-50 md:text-[1.3rem]">{topic}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
