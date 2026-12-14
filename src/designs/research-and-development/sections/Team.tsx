import { stegaClean } from "next-sanity";
import { COPY, pad } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Team({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.team;
  return (
    <section id="team" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <SectionHeading
          index={index}
          eyebrow={c.eyebrow}
          title={<Highlight parts={c.title} />}
          description={c.description(page.team.length)}
        />

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-background-300/80 bg-background-300/60 sm:grid-cols-3 md:mt-14 lg:grid-cols-5">
          {page.team.map((member, i) => (
            <Reveal key={member.key} delay={(i % 10) * 55} variant="fade" className="bg-background-50">
              <article className="group relative h-full bg-background-50">
                <div className="relative aspect-square w-full overflow-hidden bg-background-100">
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- Sanity CDN image, already sized by the URL
                    <img
                      src={member.photo}
                      alt={c.photoAlt(stegaClean(member.name))}
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-90 grayscale transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="lab-dots flex h-full w-full items-center justify-center" aria-hidden="true">
                      <span
                        className="font-heading text-[3.5rem] font-semibold leading-none tracking-tight transition-transform duration-700 group-hover:scale-[1.05]"
                        style={{ WebkitTextStroke: "1px oklch(var(--rd-background-600))", color: "transparent" }}
                      >
                        {member.initials}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-background-50 via-background-50/10 to-transparent opacity-90" />

                  <span className="absolute left-2 top-2 font-label text-[9px] tracking-[0.16em] text-primary-500">{pad(i + 1)}</span>

                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-[2px] bg-background-50/70 backdrop-blur-sm">
                    <i className="ri-user-line text-[10px] text-foreground-400" />
                  </span>

                  <div
                    className={`absolute inset-x-2 bottom-2 transition-all duration-500 ${
                      member.plainMember ? "translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100" : ""
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-primary-500 px-2 py-0.5 font-label text-[8.5px] uppercase tracking-[0.12em] text-foreground-950">
                      <span className="h-1 w-1 rounded-full bg-foreground-950" />
                      {member.role}
                    </span>
                  </div>
                </div>

                <div className="border-t border-background-300/70 px-2.5 py-3">
                  <p className="truncate font-label text-[11px] text-foreground-100" title={stegaClean(member.name)}>
                    {member.name}
                  </p>
                  {member.email ? (
                    <a
                      href={`mailto:${member.email}`}
                      title={member.email}
                      className="mt-1 flex items-center gap-1.5 truncate font-label text-[9.5px] text-foreground-400 transition-colors duration-300 hover:text-primary-500"
                    >
                      <i className="ri-at-line text-[10px]" />
                      <span className="truncate">{member.email}</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
