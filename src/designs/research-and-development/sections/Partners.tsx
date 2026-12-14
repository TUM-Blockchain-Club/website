import { COPY, PARTNER_ICONS } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Partners({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.partners;
  return (
    <section id="partners" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={c.description} />

        <Reveal delay={80} variant="fade">
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 rounded-2xl border border-foreground-50/10 bg-background-100 px-6 py-7 md:mt-14 md:px-9 md:py-9">
            {page.partners.map((name, i) => (
              <span key={i} className="font-heading text-[15px] font-semibold tracking-tight text-foreground-500 md:text-lg">
                {name}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-4 grid grid-cols-1 gap-4 md:mt-5 md:grid-cols-2 md:gap-5">
          {page.partners.map((partner, i) => (
            <Reveal key={i} delay={i * 100}>
              <article className="group flex h-full flex-col rounded-2xl border border-foreground-50/10 bg-background-100 p-6 transition-colors duration-300 hover:border-foreground-50/25 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-500/12 text-primary-300">
                    <i className={`${PARTNER_ICONS[i % PARTNER_ICONS.length]} text-lg`} />
                  </span>
                  <span className="rounded-full border border-foreground-50/12 px-3 py-1 text-[11px] text-foreground-400">{c.kind}</span>
                </div>

                <h3 className="mt-7 max-w-sm flex-1 text-[1.2rem] leading-snug text-foreground-50 md:text-[1.35rem]">{partner}</h3>

                <div className="mt-6 flex items-center gap-2 text-[12px] font-medium text-foreground-500 transition-colors duration-300 group-hover:text-primary-300">
                  {c.footer}
                  <i className="ri-arrow-right-line text-sm transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
