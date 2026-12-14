import { COPY } from "../copy";
import type { RdPage } from "../content";
import { Highlight, Reveal, SectionHeading } from "./base";

export function Team({ page, index }: { page: RdPage; index: string }) {
  const c = COPY.team;
  return (
    <section id="team" className="w-full scroll-mt-20 bg-background-50 py-20 md:py-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <SectionHeading index={index} eyebrow={c.eyebrow} title={<Highlight parts={c.title} />} description={c.description(page.team.length)} />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-16 md:gap-4 lg:grid-cols-5">
          {page.team.map((member, i) => (
            <Reveal key={member.key} delay={(i % 10) * 45} variant="fade">
              <article className="group">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-background-200">
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- photo from the membership platform's storage
                    <img
                      src={member.photo}
                      alt={c.photoAlt(member.name)}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
                      <span className="font-heading text-[2.75rem] font-bold leading-none text-foreground-700">{member.initials}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-background-50/25 transition-opacity duration-500 group-hover:opacity-0" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-background-50/80 px-2.5 py-1 text-[10px] font-medium text-foreground-200 backdrop-blur-sm">
                    {member.role}
                  </span>
                </div>

                <p className="mt-3 truncate text-[13px] font-medium text-foreground-100" title={member.name}>
                  {member.name}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
