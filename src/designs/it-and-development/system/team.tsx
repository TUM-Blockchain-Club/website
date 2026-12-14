import { type SectionProps } from "../context";
import { arr, rv, str } from "../ui";
import { Kicker, MaskTitle, Shell } from "./kit";

type Member = { name?: string; role?: string; email?: string; photo?: string };

const IMG_OK = /^(https:\/\/|\/(?!\/))/;

/**
 * The department's people, as a portrait directory.
 * Names, roles and emails are optional: an empty field renders as a dash so the grid
 * stays balanced while the list is still being filled in.
 */
export default function SysTeam({ title, subtitle, members }: SectionProps) {
  const list = arr(members).slice(0, 24) as Member[];
  return (
    <section id="team" className="relative border-t border-white/[.06] py-24 md:py-36">
      <Shell>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Kicker>The team</Kicker>
            <MaskTitle className="sx-display-sm max-w-xs">{str(title)}</MaskTitle>
            {subtitle ? (
              <p {...rv(1)} className="max-w-xs text-[15px] leading-relaxed text-muted-foreground">
                {str(subtitle)}
              </p>
            ) : null}
          </div>

          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
            {list.map((m, i) => {
              const name = str(m.name).trim();
              const role = str(m.role).trim();
              const email = str(m.email).trim();
              const photo = str(m.photo).trim();
              return (
                <li key={i} {...rv(i)} className="flex min-w-0 flex-col gap-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] border border-white/[.08] bg-white/[.02]">
                    {IMG_OK.test(photo) ? (
                      <img
                        src={photo}
                        alt={name ? `${name}, ${role || "team member"}` : `Portrait slot ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center font-mono text-[11px] uppercase tracking-[.2em] text-muted-foreground/60" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <p className="truncate text-[14px] leading-snug text-foreground">{name || "\u2014"}</p>
                    <p className="truncate text-[12px] text-muted-foreground">{role || "\u2014"}</p>
                    {email ? (
                      <a href={`mailto:${email}`} className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary">
                        {email}
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-muted-foreground/40">{"\u2014"}</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Shell>
    </section>
  );
}