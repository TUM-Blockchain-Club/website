"use client";

import { useEffect, useRef, useState } from "react";
import { COPY, pad } from "../copy";
import type { RdPage } from "../content";

const STAT_COLUMNS = ["", "md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1000);
          setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{pad(display)}</span>;
}

export function Hero({ page, joinHref }: { page: RdPage; joinHref?: string }) {
  const c = COPY.hero;
  const stats = [
    { value: page.subDepartments.length, label: c.stats.subDepartments },
    { value: page.team.length, label: c.stats.members },
    { value: page.projects.length, label: c.stats.projects },
    { value: page.partners.length, label: c.stats.partners },
  ].filter((stat) => stat.value > 0);

  return (
    <section id="top" className="relative isolate w-full overflow-hidden bg-background-50 pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="pointer-events-none absolute -top-56 right-[-12%] h-[620px] w-[620px] rounded-full bg-primary-500/25 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background-50" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 md:px-6">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-foreground-50/15 bg-foreground-50/[0.04] px-3.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
          <span className="font-label text-[11px] font-medium uppercase tracking-[0.18em] text-foreground-300">{c.kicker}</span>
        </div>

        <h1 className="mt-8 max-w-3xl font-heading text-[1.55rem] font-bold leading-[1.15] tracking-[-0.03em] text-foreground-50 md:text-[2.35rem]">
          {page.hero.heading || page.name}
        </h1>

        {page.hero.text ? (
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-foreground-400 md:text-[16.5px]">{page.hero.text}</p>
        ) : null}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          {page.projects.length ? (
            <a
              href="#projects"
              className="group inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-7 py-3.5 text-[14px] font-semibold text-foreground-50 transition-colors duration-200 hover:bg-primary-400"
            >
              {c.exploreCta}
              <i className="ri-arrow-down-line text-base transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          ) : null}
          {joinHref ? (
            <a
              href={joinHref}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-foreground-50/20 px-7 py-3.5 text-[14px] font-semibold text-foreground-100 transition-colors duration-200 hover:border-foreground-50/50 hover:text-foreground-50"
            >
              {COPY.join}
              <i className="ri-arrow-right-up-line text-base transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ) : null}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-foreground-500">
          <span className="flex items-center gap-2">
            <i className="ri-map-pin-2-line text-base text-primary-400" />
            {COPY.location}
          </span>
          {page.subDepartments.length ? (
            <span className="flex items-center gap-2">
              <i className="ri-flask-line text-base text-primary-400" />
              {c.subDepartments(page.subDepartments.length)}
            </span>
          ) : null}
          {page.projects.length ? (
            <span className="flex items-center gap-2">
              <i className="ri-file-list-3-line text-base text-primary-400" />
              {c.projects(page.projects.length)}
            </span>
          ) : null}
        </div>

        {stats.length ? (
          <div
            className={`mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-foreground-50/10 bg-foreground-50/10 md:mt-20 ${STAT_COLUMNS[stats.length]}`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-background-50 px-5 py-7 md:px-7 md:py-8">
                <p className="font-heading text-4xl font-bold leading-none text-foreground-50 md:text-5xl">
                  <Counter value={stat.value} />
                </p>
                <p className="mt-3 font-label text-[11px] uppercase tracking-[0.16em] text-foreground-500">{stat.label}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
