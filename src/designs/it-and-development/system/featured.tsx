import { ArrowUpRight } from "lucide-react";
import { usePage, type SectionProps } from "../context";
import { A, arr, rv, str } from "../ui";
import { GhostLink, Kicker, MaskTitle, Pic, Shell, pad2 } from "./kit";

type Item = { tag?: string; title?: string; summary?: string; meta?: string; image?: string; href?: string };

/**
 * Featured projects — three project entries on the home page, each one linking through to
 * the full write-up on the projects page. Static editorial grid; rows fade in on scroll.
 */
export default function SysFeatured({ kicker, title, subtitle, items, more, allHref, allLabel }: SectionProps) {
  const { images } = usePage();
  const list = arr(items).slice(0, 3) as Item[];
  return (
    <section id="featured" className="sx-env relative scroll-mt-20 py-24 md:py-36">
      <Shell>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Kicker className="lg:col-span-4">{str(kicker) || "Selected work"}</Kicker>
          <div className="flex flex-col gap-4 lg:col-span-8">
            <MaskTitle className="sx-display-md max-w-2xl">{str(title)}</MaskTitle>
            {subtitle ? (
              <p {...rv(1)} className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {str(subtitle)}
              </p>
            ) : null}
          </div>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3 md:gap-6">
          {list.map((p, i) => (
            <li key={i} {...rv(i)} className="min-w-0">
              <A
                to={str(p.href) || "/projects"}
                className="group flex h-full flex-col rounded-[3px] border border-white/[.08] bg-white/[.015] p-2 transition-colors duration-300 hover:border-primary/40 hover:bg-white/[.035]"
              >
                <div className="relative">
                  <Pic
                    img={images[str(p.image)]}
                    reveal={false}
                    className="aspect-[16/11] w-full rounded-[2px]"
                    imgClass="object-center transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                    sizes="(min-width:768px) 33vw, 100vw"
                  />
                  <span className="absolute start-3 top-3 rounded-[2px] bg-black/45 px-2 py-1 font-mono text-[11px] tabular-nums text-white/80 backdrop-blur-sm">
                    {pad2(i + 1)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                  {p.tag ? <span className="font-mono text-[11px] uppercase tracking-[.18em] text-primary">{str(p.tag)}</span> : null}
                  <h3 className="font-display text-[19px] leading-snug tracking-[-0.02em] md:text-[21px]">{str(p.title)}</h3>
                  {p.summary ? <p className="text-[14px] leading-relaxed text-muted-foreground">{str(p.summary)}</p> : null}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[.08] pt-4">
                    <span className="min-w-0 text-[12px] leading-snug text-muted-foreground">{str(p.meta)}</span>
                    <span className="inline-flex flex-none items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-foreground/85 transition-colors duration-300 group-hover:text-primary">
                      {str(more) || "View project"}
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                    </span>
                  </div>
                </div>
              </A>
            </li>
          ))}
        </ul>

        {allLabel ? (
          <div {...rv(list.length)} className="mt-10 flex justify-end md:mt-12">
            <GhostLink to={str(allHref) || "/projects"}>{str(allLabel)}</GhostLink>
          </div>
        ) : null}
      </Shell>
    </section>
  );
}