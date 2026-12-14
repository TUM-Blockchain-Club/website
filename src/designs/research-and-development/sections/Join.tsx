import { COPY } from "../copy";
import type { RdPage } from "../content";
import { Eyebrow, Reveal } from "./base";

export function Join({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.joinSection;
  return (
    <section id="join" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <div
          className={`grid grid-cols-1 gap-10 rounded-3xl border border-foreground-50/10 bg-background-100 p-6 md:p-12 lg:items-center lg:gap-16 ${
            page.contact ? "lg:grid-cols-[1fr_360px]" : ""
          }`}
        >
          <div>
            <Eyebrow index={index}>{c.eyebrow}</Eyebrow>

            <Reveal delay={60}>
              <h2 className="mt-5 max-w-xl text-[2rem] leading-[1.05] tracking-[-0.035em] text-foreground-50 md:text-[2.9rem]">{c.title}</h2>
            </Reveal>

            {page.howToJoin ? (
              <Reveal delay={130}>
                <p className="mt-5 max-w-xl whitespace-pre-line text-[15px] leading-relaxed text-foreground-400 md:text-base">{page.howToJoin}</p>
              </Reveal>
            ) : null}
          </div>

          {page.contact ? (
            <Reveal delay={160} variant="scale">
              <div className="rounded-2xl border border-foreground-50/12 bg-background-50 p-6 md:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-400">{c.kicker}</p>

                <h3 className="mt-4 text-[1.3rem] leading-tight tracking-[-0.02em] text-foreground-50">{c.cardTitle}</h3>

                <p className="mt-3 text-[13px] leading-relaxed text-foreground-400">{c.cardText}</p>

                <a
                  href={`mailto:${page.contact.email}`}
                  className="mt-5 flex items-center gap-2 truncate rounded-xl border border-foreground-50/12 px-3.5 py-2.5 text-[12px] text-foreground-300 transition-colors duration-200 hover:border-primary-400/60 hover:text-primary-300"
                >
                  <i className="ri-at-line text-sm text-primary-400" />
                  <span className="truncate">{page.contact.email}</span>
                </a>

                <a
                  href={`mailto:${page.contact.email}`}
                  className="group mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-5 py-3 text-[13px] font-semibold text-foreground-50 transition-colors duration-200 hover:bg-primary-400"
                >
                  <i className="ri-mail-send-line text-base" />
                  {c.button}
                </a>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
