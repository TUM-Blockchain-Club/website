import type { RdPage } from "../content";
import { Reveal } from "./base";

/** The department's motto, from its tagline in Sanity */
export function Statement({ statement }: { statement: NonNullable<RdPage["statement"]> }) {
  return (
    <section className="w-full bg-background-50 pb-20 md:pb-28">
      <div className="mx-auto w-full max-w-5xl px-5 md:px-6">
        <Reveal>
          <figure className="relative overflow-hidden rounded-2xl border border-foreground-50/10 bg-background-100 px-6 py-14 text-center md:px-16 md:py-20">
            <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-500/15 blur-[100px]" />

            <div className="relative z-10">
              <i className="ri-double-quotes-l text-2xl text-primary-400" />

              <blockquote className="mx-auto mt-7 max-w-3xl font-heading text-[1.5rem] font-medium leading-[1.25] tracking-[-0.025em] text-foreground-50 md:text-[2.05rem]">
                {statement.quote}
              </blockquote>

              {statement.translation ? (
                <p className="mt-4 text-[13.5px] italic leading-relaxed text-foreground-500">({statement.translation})</p>
              ) : null}

              {statement.author ? (
                <figcaption className="mt-6 font-label text-[11px] uppercase tracking-[0.22em] text-foreground-500">
                  {statement.author}
                </figcaption>
              ) : null}

              {statement.text ? (
                <>
                  <div className="mx-auto mt-9 h-px w-16 bg-foreground-50/15" />
                  <p className="mx-auto mt-9 max-w-xl text-[14.5px] leading-relaxed text-foreground-300 md:text-[15.5px]">
                    {statement.text}
                  </p>
                </>
              ) : null}
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
