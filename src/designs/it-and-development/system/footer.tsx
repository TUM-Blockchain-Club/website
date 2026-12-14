import { usePage, type SectionProps } from "../context";
import { A, arr, safeHref, str, tel } from "../ui";
import { Shell } from "./kit";

export function SysFooter({ brand, tagline, links }: SectionProps) {
  const { phone } = usePage();
  const call = tel(phone);
  const year = new Date().getFullYear();
  return (
    <footer className="flash-footer">
      <Shell className="flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between md:gap-16 md:py-20">
        <div className="flex flex-col gap-3">
          <strong className="font-display ft-strong text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.05] tracking-[-0.035em]">{str(brand)}</strong>
          {tagline ? <p className="ft-muted max-w-xs text-[15px] leading-relaxed">{str(tagline)}</p> : null}
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end" aria-label="Footer">
          {arr(links).slice(0, 10).map((l, i) => (
            <A key={i} to={safeHref(l.href)} className="ft-link whitespace-nowrap text-[14px] transition-colors">
              {str(l.label)}
            </A>
          ))}
          {call ? (
            <a href={call} className="ft-link whitespace-nowrap text-[14px] tabular-nums transition-colors">
              {str(phone)}
            </a>
          ) : null}
        </nav>
      </Shell>
      <Shell className="ft-line flex flex-col gap-2 border-t py-6 text-[13px] sm:flex-row sm:justify-between md:py-7">
        <span className="ft-muted">
          © {year} {str(brand)}
        </span>
        {tagline ? <span className="ft-muted">{str(tagline)}</span> : null}
      </Shell>
    </footer>
  );
}
