import { ArrowUpRight } from "lucide-react";
import { usePage, type SectionProps } from "../context";
import { cn, rv, str } from "../ui";
import { Kicker, MaskTitle, Shell } from "./kit";

/**
 * Contact as an integrated technical panel.
 * The site no longer collects submissions itself: the single contact channel is a direct
 * email address, so there is no form endpoint, no honeypot and no success state to fake.
 */
export default function SysContact({ title, subtitle, email, note, brandLine, aside }: SectionProps) {
  const { brand } = usePage();
  const mail = str(email).trim();
  const line = str(brandLine) || str(brand);
  return (
    <section id="contact" className="relative pb-24 pt-12 md:pb-36 md:pt-16">
      <Shell className="grid gap-12 border-t border-white/[.08] pt-14 md:pt-20 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Kicker>Contact</Kicker>
          <MaskTitle className="sx-display-sm max-w-sm">{str(title)}</MaskTitle>
          {subtitle ? (
            <p {...rv(1)} className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              {str(subtitle)}
            </p>
          ) : null}
          {note ? <p className="text-[13px] text-muted-foreground">{str(note)}</p> : null}
        </div>

        <div {...rv(1)} className="min-w-0 lg:col-span-7">
          <div
            className="rounded-[4px] border border-white/[.08] bg-white/[.015] p-5 md:p-8"
            style={{ transform: "translateY(-32px)" }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[.22em] text-muted-foreground">Direct line</p>
            {mail ? (
              <a
                href={`mailto:${mail}`}
                className="group mt-5 flex items-center justify-between gap-4 border-b border-white/[.12] pb-6 transition-colors hover:border-primary"
              >
                <span className="sx-display-sm break-all text-[clamp(1.35rem,3.4vw,2.25rem)] leading-tight transition-colors group-hover:text-primary">
                  {mail}
                </span>
                <span className="grid size-10 flex-none place-items-center rounded-full border border-white/15 text-foreground/70 transition-all duration-200 group-hover:border-primary group-hover:text-primary">
                  <ArrowUpRight className="size-4" strokeWidth={1.6} aria-hidden />
                </span>
              </a>
            ) : null}
            <div className={cn("mt-6 flex flex-col gap-2", !mail && "mt-0")}>
              {aside ? (
                <p className="text-[13px] leading-relaxed text-muted-foreground">{str(aside)}</p>
              ) : null}
              {line ? <p className="font-mono text-[11px] uppercase tracking-[.18em] text-muted-foreground/70">{line}</p> : null}
            </div>
          </div>
        </div>
      </Shell>
    </section>
  );
}