import { COPY, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

const ICONS = ["ri-shield-keyhole-line", "ri-building-2-line"];

export function Partners({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.partners;
  // Repeat the names until one copy is wide enough, then render that copy twice so the
  // ticker loops without a jump when it has moved by half its width.
  const copy = Array.from({ length: Math.ceil(6 / page.partners.length) }, () => page.partners).flat();
  return (
    <section
      id="partners"
      className="relative w-full scroll-mt-20 overflow-hidden border-y border-background-300/60 bg-background-100 py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={c.description} />
      </div>

      <div className="marquee-mask relative mt-12 w-full overflow-hidden border-y border-background-300/70 py-6 md:mt-16 md:py-8">
        <div className="marquee-track flex w-max items-center gap-12 pr-12">
          {[...copy, ...copy].map((name, i) => (
            <span
              key={i}
              className="flex items-center gap-12 whitespace-nowrap font-heading text-3xl tracking-tight md:text-5xl"
              style={{ WebkitTextStroke: "1px oklch(var(--rd-background-500))", color: "transparent" }}
              aria-hidden={i >= page.partners.length || undefined}
            >
              {name}
              <i className="ri-add-line text-lg text-primary-500 md:text-2xl" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {page.partners.map((partner, i) => (
            <Reveal key={i} delay={i * 120} variant="right">
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-background-300/80 bg-background-50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary-500/60 md:p-8">
                <span className="absolute left-0 top-0 h-px w-0 bg-primary-500 transition-all duration-700 group-hover:w-full" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-background-400/60 text-primary-500 transition-colors duration-500 group-hover:bg-primary-500 group-hover:text-foreground-950">
                      <i className={`${ICONS[i % ICONS.length]} text-lg`} />
                    </span>
                    <p className="font-label text-[10px] uppercase tracking-[0.18em] text-foreground-500">{c.kind}</p>
                  </div>
                  <span className="font-label text-[10px] tracking-[0.16em] text-foreground-600">/{pad(i + 1)}</span>
                </div>

                <h3 className="mt-8 max-w-md text-xl leading-snug text-foreground-50 md:text-[1.55rem]">{partner}</h3>

                <div className="mt-6 flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.16em] text-foreground-600 transition-colors duration-300 group-hover:text-primary-500">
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
