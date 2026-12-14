import type { SectionProps } from "../context";
import { A, rv, str } from "../ui";
import { Kicker, MaskTitle, Shell } from "./kit";

/**
 * How to join — the recruiting note, sitting immediately above the contact panel.
 * Positions, not semantics: the recruiting round, what we look for, and one direct action.
 */
export default function SysJoin({ kicker, title, subtitle, cta }: SectionProps) {
  return (
    <section id="join" className="scroll-mt-24 border-t border-white/[.06]">
      <Shell className="grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Kicker>{str(kicker) || "How to join"}</Kicker>
          <MaskTitle className="sx-display-sm max-w-sm">{str(title)}</MaskTitle>
        </div>
        <div className="flex min-w-0 flex-col gap-8 lg:col-span-7 lg:pt-2">
          {subtitle ? <p {...rv()} className="max-w-xl text-[17px] leading-relaxed text-foreground/85">{str(subtitle)}</p> : null}
          {cta ? (
            <div {...rv(1)}>
              <A to="#contact" className="sx-btn-solid h-11 px-6 text-[14px]">
                {str(cta)}
              </A>
            </div>
          ) : null}
        </div>
      </Shell>
    </section>
  );
}