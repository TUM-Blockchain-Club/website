import { COPY, NEXT_ICONS, pad } from "../copy";
import type { RdPage } from "../content";
import { Reveal } from "./base";

export function NextSteps({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.whatsNext;
  return (
    <section id="whats-next" className="relative w-full scroll-mt-20 overflow-hidden bg-accent-950 py-20 md:py-28">
      <span
        className="pointer-events-none absolute -right-6 top-8 select-none font-heading text-[13rem] font-semibold leading-none text-foreground-100/[0.05] md:top-10 md:text-[20rem]"
        aria-hidden="true"
      >
        {index}
      </span>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(90% 80% at 100% 0%, oklch(var(--rd-accent-800) / 0.35) 0%, transparent 60%)" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-accent-800/70" />

      <div className="relative mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-label text-[11px] font-medium tracking-[0.18em] text-accent-400">[{index}]</span>
              <span className="h-px w-6 bg-accent-700" />
              <span className="font-label text-[11px] font-medium uppercase tracking-[0.24em] text-foreground-400">{c.eyebrow}</span>
            </div>

            <Reveal delay={70} variant="up">
              <h2 className="mt-6 max-w-xl text-[2rem] leading-[1.05] tracking-[-0.03em] text-foreground-50 md:text-[3.1rem]">{c.title}</h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <p className="text-[14px] leading-relaxed text-foreground-300 md:text-[15px]">{c.description}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {page.whatsNext.map((topic, i) => (
            <Reveal key={i} delay={i * 110} variant="up">
              <article className="group relative h-full overflow-hidden rounded-lg border border-accent-800/45 bg-background-100 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent-600/70 md:p-7">
                <span className="absolute left-0 top-0 h-px w-0 bg-accent-400 transition-all duration-700 group-hover:w-full" />

                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-background-400/60 text-accent-400 transition-colors duration-500 group-hover:border-accent-500 group-hover:text-accent-300">
                    <i className={`${NEXT_ICONS[i % NEXT_ICONS.length]} text-lg`} />
                  </span>
                  <span className="font-label text-[10px] tracking-[0.16em] text-foreground-600">/{pad(i + 1)}</span>
                </div>

                <h3 className="mt-10 text-xl leading-snug text-foreground-50 md:text-[1.45rem]">{topic}</h3>

                <div className="mt-6 h-px w-full bg-background-300/80">
                  <div className="h-px w-0 bg-accent-400 transition-all duration-700 group-hover:w-2/3" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
