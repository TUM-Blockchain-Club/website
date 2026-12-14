import type { SectionProps } from "../context";
import { arr, rv, str, strs } from "../ui";
import { Kicker, Shell } from "./kit";

type Group = { label?: string; items?: string[] };

/** One stack area: small area name, then the technologies used in it. */
function GroupRow({ group, index }: { group: Group; index: number }) {
  const items = strs(group.items);
  return (
    <div {...rv(index % 4)} className="border-t border-white/[.08] py-6 md:py-7">
      <h3 className="font-mono text-[11px] uppercase leading-relaxed tracking-[.16em] text-primary">{str(group.label)}</h3>
      <p className="mt-3 text-[14px] leading-[1.9] text-foreground/80">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>
            {i > 0 ? <span className="mx-2 text-white/20" aria-hidden>·</span> : null}
            {item}
          </span>
        ))}
      </p>
    </div>
  );
}

/** Tech stack grouped by area, followed by the everyday tools the club runs on. */
export default function SysStack({ kicker, title, groups, tools, toolsTitle, toolsNote }: SectionProps) {
  const list = arr(groups) as Group[];
  const toolList = strs(tools);
  return (
    <section id="tech-stack" className="border-t border-white/[.06] bg-white/[.012]">
      <Shell className="py-20 md:py-28">
        <div {...rv()} className="flex flex-col gap-5">
          <Kicker>{str(kicker) || "Tech Stack"}</Kicker>
          <h2 className="sx-display-sm max-w-xl">{str(title)}</h2>
        </div>

        <div className="mt-12 grid gap-x-12 md:mt-16 md:grid-cols-2">
          {list.map((group, i) => (
            <GroupRow key={`${str(group.label)}-${i}`} group={group} index={i} />
          ))}
        </div>

        {toolList.length ? (
          <div className="mt-14 md:mt-20">
            <div {...rv()} className="flex flex-col gap-2 border-t border-white/[.08] pt-8">
              <h3 className="font-display text-[clamp(1.3rem,1.9vw,1.7rem)] leading-tight tracking-[-0.025em]">
                {str(toolsTitle) || "Tools we use"}
              </h3>
              {str(toolsNote) ? <p className="max-w-lg text-[14px] leading-relaxed text-muted-foreground">{str(toolsNote)}</p> : null}
            </div>
            <ul {...rv(1)} className="mt-7 flex flex-wrap gap-2">
              {toolList.map((tool) => (
                <li key={tool} className="rounded-[3px] border border-white/[.12] bg-white/[.02] px-3 py-1.5 text-[13px] text-foreground/80">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Shell>
    </section>
  );
}