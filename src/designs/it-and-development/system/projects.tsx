import { ArrowUpRight } from "lucide-react";
import { type SectionProps } from "../context";
import { arr, cn, rv, str, strs } from "../ui";
import { Kicker, MaskTitle, Shell, pad2 } from "./kit";

type Block = { label?: string; items?: unknown };
type Project = {
  tag?: string;
  meta?: string;
  title?: string;
  summary?: string;
  blocks?: Block[];
  note?: string;
  href?: string;
};
type TrackItem = { title?: string; meta?: string; description?: string };

/**
 * The department's project register: one editorial entry per project, stacked, with the
 * facts grouped into labelled lists. Static layout — the page's motion stays with the hero
 * and the chapter sequence, this section only fades its rows in.
 */
export default function SysProjects({ kicker, title, subtitle, items, trackTitle, track }: SectionProps) {
  const list = arr(items) as Project[];
  const archive = arr(track) as TrackItem[];
  return (
    <section id="projects" className="relative scroll-mt-24">
      <Shell className="border-t border-white/[.08] pt-14 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Kicker>{str(kicker) || "Projects"}</Kicker>
            <MaskTitle className="sx-display-sm max-w-sm">{str(title)}</MaskTitle>
          </div>
          {subtitle ? (
            <p {...rv()} className="max-w-xl text-[15px] leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6 lg:pt-2">
              {str(subtitle)}
            </p>
          ) : null}
        </div>

        <div className="mt-16 flex flex-col md:mt-24">
          {list.map((p, i) => (
            <article key={i} id={`project-${i + 1}`} {...rv(i)} className="scroll-mt-24 grid gap-8 border-t border-white/[.08] py-12 md:py-16 lg:grid-cols-12 lg:gap-8">
              <div className="flex flex-col gap-4 lg:col-span-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
                  {p.tag ? <span className="font-mono text-[11px] uppercase tracking-[.18em] text-primary">{str(p.tag)}</span> : null}
                </div>
                <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.1] tracking-[-0.03em]">{str(p.title)}</h3>
                {p.meta ? <p className="text-[13px] text-muted-foreground">{str(p.meta)}</p> : null}
                {str(p.href).startsWith("https://") ? (
                  <a
                    href={str(p.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-fit cursor-pointer items-center gap-1.5 border-b border-white/20 pb-1 text-[13px] text-foreground/85 transition-colors hover:border-primary hover:text-primary"
                  >
                    {str(p.href).replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                  </a>
                ) : null}
              </div>

              <div className="flex min-w-0 flex-col gap-8 lg:col-span-7 lg:col-start-6">
                {p.summary ? <p className="max-w-2xl text-[17px] leading-relaxed text-foreground/85">{str(p.summary)}</p> : null}

                {arr(p.blocks).length > 0 ? (
                  <div className="grid gap-8 sm:grid-cols-2">
                    {arr(p.blocks).map((b, j) => (
                      <div key={j} className={cn("flex min-w-0 flex-col gap-3", j === 0 && arr(p.blocks).length % 2 === 1 && "sm:col-span-2")}>
                        <p className="font-mono text-[11px] uppercase tracking-[.18em] text-muted-foreground">{str(b.label)}</p>
                        <ul className="flex flex-col divide-y divide-white/[.07] border-t border-white/[.07]">
                          {strs(b.items).map((it) => (
                            <li key={it} className="flex items-start gap-3 py-2.5 text-[14px] leading-relaxed text-foreground/75">
                              <span className="mt-[.55rem] size-1 flex-none rounded-full bg-primary/70" aria-hidden />
                              <span className="min-w-0">{it}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}

                {p.note ? (
                  <p className="max-w-2xl border-s border-white/15 ps-4 text-[13px] leading-relaxed text-muted-foreground">{str(p.note)}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {archive.length > 0 ? (
          <div className="mt-4 border-t border-white/[.08] pt-12 md:pt-16">
            <div className="flex flex-col gap-3">
              <Kicker>{str(trackTitle) || "Track record"}</Kicker>
              <h3 className="font-display max-w-xl text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight tracking-[-0.025em]">
                Built before, still in use.
              </h3>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {archive.map((a, i) => (
                <li key={i} {...rv(i)} className="flex flex-col gap-3 rounded-[3px] border border-white/[.08] bg-white/[.015] p-5 md:p-6">
                  <h4 className="font-display text-[17px] leading-snug">{str(a.title)}</h4>
                  {a.meta ? <span className="font-mono text-[11px] uppercase tracking-[.16em] text-primary">{str(a.meta)}</span> : null}
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{str(a.description)}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Shell>
    </section>
  );
}