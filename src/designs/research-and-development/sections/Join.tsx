import { COPY } from "../copy";
import type { RdPage } from "../content";
import { Reveal } from "./base";

export function Join({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.joinSection;
  return (
    <section id="join" className="relative w-full scroll-mt-20 overflow-hidden bg-background-200 py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(var(--rd-foreground-200)) 1px, transparent 1px), linear-gradient(to bottom, oklch(var(--rd-foreground-200)) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-primary-500/70" />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full opacity-40 blur-3xl"
        style={{ background: "oklch(var(--rd-primary-500) / 0.18)" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className={`grid grid-cols-1 gap-12 lg:items-center lg:gap-16 ${page.contact ? "lg:grid-cols-[1fr_400px]" : ""}`}>
          <div>
            <div className="flex items-center gap-3">
              <span className="font-label text-[11px] font-medium tracking-[0.18em] text-primary-400">[{index}]</span>
              <span className="h-px w-6 bg-primary-700" />
              <span className="font-label text-[11px] font-medium uppercase tracking-[0.24em] text-foreground-400">{c.eyebrow}</span>
            </div>

            <Reveal delay={70} variant="up">
              <h2 className="mt-6 max-w-2xl text-[2rem] leading-[1.03] tracking-[-0.03em] text-foreground-50 md:text-[3.2rem]">{c.title}</h2>
            </Reveal>

            {page.howToJoin ? (
              <Reveal delay={150}>
                <p className="mt-6 max-w-xl whitespace-pre-line text-[14px] leading-relaxed text-foreground-300 md:text-[15px]">
                  {page.howToJoin}
                </p>
              </Reveal>
            ) : null}
          </div>

          {page.contact ? (
            <Reveal delay={180} variant="scale">
              <div className="rounded-lg border border-background-400/60 bg-background-50 p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <p className="font-label text-[10px] uppercase tracking-[0.18em] text-primary-400">{c.kicker}</p>
                  <span className="flex h-6 w-6 items-center justify-center rounded-[2px] bg-primary-500/15">
                    <i className="ri-question-line text-sm text-primary-400" />
                  </span>
                </div>

                <h3 className="mt-5 text-[1.15rem] leading-[1.2] tracking-[-0.02em] text-foreground-50 md:text-[1.3rem]">{c.cardTitle}</h3>

                <p className="mt-3 text-[12.5px] leading-relaxed text-foreground-300">{c.cardText}</p>

                <a
                  href={`mailto:${page.contact.email}`}
                  className="mt-5 flex items-center gap-2 truncate rounded-[3px] border border-background-400/60 bg-background-100/60 px-3 py-2 font-label text-[10.5px] tracking-[0.06em] text-foreground-300 transition-colors duration-300 hover:border-primary-500/50 hover:text-primary-300"
                >
                  <i className="ri-at-line text-sm text-primary-400" />
                  <span className="truncate">{page.contact.email}</span>
                </a>

                <a
                  href={`mailto:${page.contact.email}`}
                  className="group mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-primary-500 px-5 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-950 transition-colors duration-300 hover:bg-primary-400"
                >
                  <i className="ri-mail-send-line text-base" />
                  {c.button(page.contact.viaHead)}
                  <i className="ri-arrow-right-up-line text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
