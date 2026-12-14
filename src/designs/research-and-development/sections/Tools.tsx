import { stegaClean } from "next-sanity";
import { COPY, DEFAULT_TOOL_ICON, TOOL_ICONS, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Tools({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.tools;
  return (
    <section id="tools" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={c.description} />

          <Reveal delay={140} variant="fade">
            <p className="font-label text-[10px] uppercase tracking-[0.16em] text-foreground-600">{c.count(page.tools.length)}</p>
          </Reveal>
        </div>

        <div className="mt-10 border-t border-background-300/70 md:mt-14">
          {page.tools.map((tool, i) => (
            <Reveal key={i} delay={i * 90} variant="fade">
              <div className="group relative flex items-center gap-3 border-b border-background-300/70 py-5 transition-colors duration-500 hover:bg-background-100/60 md:gap-8 md:px-3">
                <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-primary-500 transition-transform duration-500 group-hover:scale-y-100" />

                <div className="flex flex-1 items-center gap-3 md:gap-4">
                  <span className="font-label text-[10px] tracking-[0.16em] text-foreground-600 transition-colors duration-300 group-hover:text-primary-500">
                    {pad(i + 1)}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-background-400/60 text-foreground-300 transition-colors duration-500 group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-foreground-950">
                    <i className={`${TOOL_ICONS[stegaClean(tool).trim().toLowerCase()] ?? DEFAULT_TOOL_ICON} text-base`} />
                  </span>
                  <span className="text-lg text-foreground-100 transition-transform duration-500 group-hover:translate-x-1 md:text-xl">
                    {tool}
                  </span>
                </div>

                <i className="ri-arrow-right-up-line hidden text-base text-foreground-700 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-primary-500 md:block" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
