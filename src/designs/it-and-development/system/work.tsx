import { ArrowUpRight } from "lucide-react";
import type { SectionProps } from "../context";
import { arr, rv, str } from "../ui";
import { Kicker, Shell, pad2 } from "./kit";

type Entry = { text?: string; link?: string; href?: string };

/** Three short statements about how the department runs, one per column. */
export default function SysWork({ kicker, title, items }: SectionProps) {
  const list = arr(items) as Entry[];
  return (
    <section id="how-we-work" className="border-t border-white/[.06]">
      <Shell className="py-20 md:py-28">
        <div {...rv()} className="flex flex-col gap-5">
          <Kicker>{str(kicker) || "How we work"}</Kicker>
          <h2 className="sx-display-sm max-w-xl">{str(title)}</h2>
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-10 md:mt-20 md:grid-cols-3">
          {list.map((entry, i) => {
            const href = str(entry.href);
            const external = href.startsWith("https://") ? href : "";
            return (
              <li key={`${str(entry.text)}-${i}`} {...rv(i)} className="flex flex-col">
                <span className="sx-rule" aria-hidden />
                <span className="mt-6 font-mono text-[12px] tabular-nums tracking-[.1em] text-primary">{pad2(i + 1)}</span>
                <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-foreground/85">
                  {str(entry.text)}
                  {external && str(entry.link) ? (
                    <>
                      {" "}
                      <a
                        href={external}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex cursor-pointer items-baseline gap-1 border-b border-white/25 pb-0.5 transition-colors duration-300 hover:border-primary hover:text-primary"
                      >
                        {str(entry.link)}
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                      </a>
                    </>
                  ) : null}
                </p>
              </li>
            );
          })}
        </ol>
      </Shell>
    </section>
  );
}