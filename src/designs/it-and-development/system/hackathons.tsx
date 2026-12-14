import { ArrowUpRight } from "lucide-react";
import type { SectionProps } from "../context";
import { arr, rv, str } from "../ui";
import { Kicker, Shell } from "./kit";

type Entry = { year?: string; event?: string; name?: string; description?: string };

/** One row per hackathon: year and event on the left, the thing they built on the right. */
function Row({ entry, index }: { entry: Entry; index: number }) {
  return (
    <article {...rv(index)} className="group grid gap-4 border-t border-white/[.08] py-8 md:grid-cols-12 md:gap-8 md:py-10">
      <div className="flex items-baseline gap-3 md:col-span-4 md:flex-col md:items-start md:gap-2">
        <span className="font-mono text-[12px] tabular-nums text-primary">{str(entry.year)}</span>
        <span className="font-mono text-[11px] uppercase leading-relaxed tracking-[.16em] text-muted-foreground">{str(entry.event)}</span>
      </div>
      <div className="min-w-0 md:col-span-7 md:col-start-6">
        <h3 className="font-display text-[clamp(1.35rem,2vw,1.8rem)] leading-tight tracking-[-0.025em] transition-colors duration-300 group-hover:text-primary">
          {str(entry.name)}
        </h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{str(entry.description)}</p>
      </div>
    </article>
  );
}

/** Hackathon register for the "Other" page: events, side experiments, and what the team does at them. */
export default function SysHackathons({
  kicker,
  title,
  subtitle,
  items,
  moreTitle,
  more,
  prepTitle,
  prep,
  buildTitle,
  build,
  buildLink,
  buildHref,
}: SectionProps) {
  const list = arr(items) as Entry[];
  const link = str(buildHref);
  const external = link.startsWith("https://") ? link : "";
  return (
    <section id="hackathons" className="border-t border-white/[.06]">
      <Shell className="py-20 md:py-28">
        <div {...rv()} className="flex flex-col gap-5">
          <Kicker>{str(kicker) || "Hackathons"}</Kicker>
          <h2 className="sx-display-md max-w-2xl">{str(title)}</h2>
          {subtitle ? <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground">{str(subtitle)}</p> : null}
        </div>

        <div className="mt-14 flex flex-col md:mt-20">
          {list.map((entry, i) => (
            <Row key={`${str(entry.name)}-${i}`} entry={entry} index={i} />
          ))}
        </div>

        {str(more) ? (
          <div {...rv()} className="mt-4 grid gap-3 rounded-[4px] border border-white/[.09] bg-white/[.02] p-6 md:grid-cols-12 md:items-baseline md:gap-8 md:p-8">
            <span className="font-mono text-[11px] uppercase tracking-[.16em] text-muted-foreground md:col-span-4">{str(moreTitle) || "More experiments"}</span>
            <p className="max-w-2xl text-[15px] leading-relaxed text-foreground/80 md:col-span-8">{str(more)}</p>
          </div>
        ) : null}

        <div className="mt-16 grid gap-12 border-t border-white/[.08] pt-12 md:mt-20 md:grid-cols-2 md:gap-16 md:pt-16">
          {str(prep) ? (
            <div {...rv()}>
              <h3 className="font-display max-w-sm text-[clamp(1.3rem,1.9vw,1.7rem)] leading-tight tracking-[-0.025em]">{str(prepTitle)}</h3>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">{str(prep)}</p>
            </div>
          ) : null}

          {str(build) ? (
            <div {...rv(1)}>
              <h3 className="font-display max-w-sm text-[clamp(1.3rem,1.9vw,1.7rem)] leading-tight tracking-[-0.025em]">{str(buildTitle)}</h3>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">{str(build)}</p>
              {external ? (
                <a
                  href={external}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex cursor-pointer items-center gap-2 border-b border-white/20 pb-1 text-[14px] text-foreground/85 transition-colors hover:border-primary hover:text-primary"
                >
                  {str(buildLink) || "hackathon.tum-blockchain.com"}
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </Shell>
    </section>
  );
}