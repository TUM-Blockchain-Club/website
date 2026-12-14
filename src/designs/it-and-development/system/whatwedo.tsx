import { Github } from "lucide-react";
import { type SectionProps } from "../context";
import { arr, rv, str, strs } from "../ui";
import { Kicker, MaskTitle, Shell, pad2 } from "./kit";

type Item = { title?: string; description?: string };

/**
 * What We Do — the department's short manifesto, sitting directly above the featured
 * projects. One intro paragraph, four numbered disciplines, then the boundary line and
 * the open-source note. Static editorial layout; rows fade in on scroll.
 */
export default function SysWhatWeDo({ kicker, title, intro, items, outro, note }: SectionProps) {
  const list = arr(items).slice(0, 6) as Item[];
  const closing = strs(outro).slice(0, 3);
  const tail = str(note).trim();
  return (
    <section id="what-we-do" className="scroll-mt-24 pb-24 pt-32 md:pb-32 md:pt-44">
      <Shell>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Kicker className="lg:col-span-4">{str(kicker) || "What we do"}</Kicker>
          <div className="flex flex-col gap-6 lg:col-span-8">
            <MaskTitle className="sx-display-md max-w-2xl">{str(title)}</MaskTitle>
            {intro ? (
              <p {...rv(1)} className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
                {str(intro)}
              </p>
            ) : null}
          </div>
        </div>

        <ol className="mt-14 md:mt-20">
          {list.map((it, i) => (
            <li
              key={i}
              {...rv(i)}
              className="grid gap-3 border-t border-white/[.08] py-7 md:grid-cols-[auto_minmax(0,.8fr)_minmax(0,1.7fr)] md:gap-8 md:py-9"
            >
              <span className="font-mono text-[11px] tabular-nums text-primary md:pt-1.5">{pad2(i + 1)}</span>
              <h3 className="font-display text-[19px] leading-snug tracking-[-0.02em] md:text-[21px]">{str(it.title)}</h3>
              <p className="max-w-2xl text-[14px] leading-relaxed text-muted-foreground md:text-[15px]">{str(it.description)}</p>
            </li>
          ))}
        </ol>

        {closing.length > 0 || tail ? (
          <div className="mt-4 grid gap-6 border-t border-white/[.08] pt-10 lg:grid-cols-12 lg:gap-8 md:pt-12">
            <div className="hidden lg:col-span-4 lg:block" aria-hidden />
            <div className="flex flex-col gap-5 lg:col-span-8">
              {closing.map((p, i) => (
                <p key={i} {...rv(i)} className="max-w-2xl text-[15px] leading-relaxed text-foreground/80">
                  {p}
                </p>
              ))}
              {tail ? (
                <div {...rv(closing.length)} className="mt-1 flex items-start gap-3 rounded-[3px] border border-white/[.08] bg-white/[.015] px-4 py-4">
                  <Github className="mt-0.5 size-4 flex-none text-primary" strokeWidth={1.5} aria-hidden />
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{tail}</p>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </Shell>
    </section>
  );
}