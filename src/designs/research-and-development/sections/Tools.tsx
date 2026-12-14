import { stegaClean } from "next-sanity";
import { COPY, DEFAULT_TOOL_ICON, TOOL_ICONS } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Tools({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.tools;
  return (
    <section id="tools" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={c.description} />

          <Reveal delay={120} variant="fade">
            <p className="font-label text-[11px] uppercase tracking-[0.18em] text-foreground-500 md:self-end">{c.count(page.tools.length)}</p>
          </Reveal>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-foreground-50/10 md:mt-14">
          {page.tools.map((tool, i) => (
            <Reveal key={i} delay={i * 70} variant="fade">
              <div
                className={`group flex items-center gap-4 bg-background-100 px-5 py-5 transition-colors duration-300 hover:bg-background-200 md:px-7 ${
                  i === 0 ? "" : "border-t border-foreground-50/10"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground-50/[0.06] text-foreground-300 transition-colors duration-300 group-hover:bg-primary-500/15 group-hover:text-primary-300">
                  <i className={`${TOOL_ICONS[stegaClean(tool).trim().toLowerCase()] ?? DEFAULT_TOOL_ICON} text-base`} />
                </span>
                <span className="text-[15px] font-semibold text-foreground-100">{tool}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
