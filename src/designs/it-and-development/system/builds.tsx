import { ArrowUpRight } from "lucide-react";
import type { SectionProps } from "../context";
import { arr, rv, str } from "../ui";
import { Kicker, Shell, pad2 } from "./kit";

type Entry = { title?: string; description?: string; href?: string };

/** One platform, site or automation the department runs, with an optional public link. */
function Row({ entry, index }: { entry: Entry; index: number }) {
  const href = str(entry.href);
  const external = href.startsWith("https://") ? href : "";
  return (
    <li {...rv(index)} className="group grid gap-3 border-t border-white/[.08] py-7 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-6">
      <span className="font-mono text-[11px] tabular-nums leading-6 tracking-[.1em] text-primary md:col-span-1">
        {pad2(index + 1)}
      </span>
      <div className="min-w-0 md:col-span-11">
        <h3 className="text-[16px] font-medium leading-snug tracking-[-0.01em] text-foreground">
          {external ? (
            <a
              href={external}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors duration-300 hover:text-primary"
            >
              {str(entry.title)}
              <ArrowUpRight className="size-3.5 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" strokeWidth={1.5} aria-hidden />
            </a>
          ) : (
            str(entry.title)
          )}
        </h3>
        <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">{str(entry.description)}</p>
      </div>
    </li>
  );
}

/** The rest of the department's portfolio: club sites, apps, learning platforms and automation. */
export default function SysBuilds({ kicker, title, subtitle, items, note }: SectionProps) {
  const list = arr(items) as Entry[];
  return (
    <section id="builds" className="border-t border-white/[.06] bg-white/[.012]">
      <Shell className="grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <div {...rv()} className="flex flex-col gap-5">
            <Kicker>{str(kicker) || "Also ours"}</Kicker>
            <h2 className="sx-display-sm max-w-xs">{str(title)}</h2>
            {subtitle ? <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">{str(subtitle)}</p> : null}
          </div>
          {str(note) ? (
            <p {...rv(1)} className="mt-8 max-w-xs border-t border-white/[.08] pt-5 text-[13px] leading-relaxed text-muted-foreground/80">
              {str(note)}
            </p>
          ) : null}
        </div>

        <ul className="lg:col-span-8">
          {list.map((entry, i) => (
            <Row key={`${str(entry.title)}-${i}`} entry={entry} index={i} />
          ))}
        </ul>
      </Shell>
    </section>
  );
}