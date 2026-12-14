"use client";

import { Fragment, useEffect, useRef, useState, type MouseEvent } from "react";
import { COPY, NUMBERS, pad } from "../copy";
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
          const p = Math.min(1, (now - start) / 1100);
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

/** Every "&" in lime; the first " & " also starts a new line, as in "Research / & Development". */
function DepartmentTitle({ name }: { name: string }) {
  const amp = (text: string) =>
    text.split("&").map((part, i) => (
      <Fragment key={i}>
        {i > 0 ? <span className="text-primary-500">&amp;</span> : null}
        {part}
      </Fragment>
    ));
  const at = name.indexOf(" & ");
  if (at < 0) return <>{amp(name)}</>;
  return (
    <>
      {amp(name.slice(0, at))}
      <br />
      <span className="text-primary-500">&amp;</span> {amp(name.slice(at + 3))}
    </>
  );
}

export function Hero({ page }: { page: RdPage }) {
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
  };

  const s = COPY.hero.stats;
  const stats = [
    { value: page.subDepartments.length, label: s.subDepartments },
    { value: page.team.length, label: s.members },
    { value: page.projects.length, label: s.projects },
    { value: page.partners.length, label: s.partners },
  ].filter((stat) => stat.value > 0);

  return (
    <section id="top" onMouseMove={handleMove} className="relative isolate w-full overflow-hidden bg-background-50 pt-24 md:pt-28">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative backdrop, shipped with the design */}
        <img src={page.heroImage} alt="" fetchPriority="high" className="h-full w-full object-cover object-top opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-background-50/80 via-background-50/90 to-background-50" />
        <div className="lab-grid grid-drift absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_75%)]" />
        <div
          className="absolute inset-0 opacity-70 transition-opacity duration-300"
          style={{
            background: `radial-gradient(680px circle at ${spot.x}% ${spot.y}%, oklch(var(--rd-primary-500) / 0.10), transparent 68%)`,
          }}
        />
        <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent via-primary-500/[0.08] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-14 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-20">
        <div>
          <div className="animate-flickerIn inline-flex items-center gap-2.5 rounded-full border border-background-300/80 bg-background-100/70 px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-500" />
            </span>
            <span className="font-label text-[10px] uppercase tracking-[0.22em] text-foreground-300">{COPY.hero.kicker}</span>
          </div>

          <h1
            className="mt-7 animate-riseIn text-[2.9rem] leading-[0.94] tracking-[-0.04em] text-foreground-50 sm:text-[3.9rem] lg:text-[5.1rem]"
            style={{ animationDelay: "90ms" }}
          >
            <DepartmentTitle name={page.name} />
          </h1>

          {page.tagline ? (
            <p
              className="mt-7 max-w-xl animate-riseIn text-[14.5px] leading-relaxed text-foreground-300 md:text-base"
              style={{ animationDelay: "220ms" }}
            >
              {page.tagline}
            </p>
          ) : null}

          <div className="mt-9 flex animate-riseIn flex-col gap-3 sm:flex-row" style={{ animationDelay: "330ms" }}>
            {page.projects.length ? (
              <a
                href="#projects"
                className="group inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-primary-500 px-6 py-3.5 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-950 transition-all duration-300 hover:bg-primary-400"
              >
                {COPY.hero.exploreCta}
                <i className="ri-arrow-down-line text-base transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            ) : null}
            <a
              href="#join"
              className="group inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-background-400/80 px-6 py-3.5 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-200 transition-all duration-300 hover:border-primary-500 hover:text-primary-500"
            >
              {COPY.join}
              <i className="ri-arrow-right-up-line text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div
            className="mt-9 flex animate-riseIn flex-wrap items-center gap-x-6 gap-y-2 font-label text-[10px] uppercase tracking-[0.16em] text-foreground-600"
            style={{ animationDelay: "420ms" }}
          >
            <span className="flex items-center gap-2">
              <i className="ri-map-pin-2-line text-sm text-primary-500" />
              {COPY.location}
            </span>
            {page.subDepartments.length ? (
              <span className="flex items-center gap-2">
                <i className="ri-flask-line text-sm text-primary-500" />
                {NUMBERS[page.subDepartments.length] ?? page.subDepartments.length} {COPY.hero.stats.subDepartments}
              </span>
            ) : null}
          </div>
        </div>

        <div className="animate-riseIn float-soft" style={{ animationDelay: "300ms" }}>
          <div className="overflow-hidden rounded-lg border border-background-300/90 bg-background-100/80 backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-background-300/80 px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-primary-500" />
              <span className="h-2 w-2 rounded-full bg-accent-500" />
              <span className="h-2 w-2 rounded-full bg-background-500" />
              <span className="ml-2 font-label text-[10px] tracking-[0.12em] text-foreground-500">{COPY.hero.file}</span>
            </div>

            <div className="px-4 py-5 font-label text-[11.5px] leading-relaxed">
              <p className="text-foreground-500">
                <span className="text-primary-500">$</span> {COPY.hero.inspect}
                <span className="caret" />
              </p>

              <div className="mt-4 space-y-1.5">
                {stats.map((row) => (
                  <div key={row.label} className="flex items-baseline gap-2">
                    <span className="text-foreground-600">├─</span>
                    <span className="text-foreground-400">{row.label}</span>
                    <span className="flex-1 border-b border-dotted border-background-400/60" />
                    <span className="text-primary-500">{pad(row.value)}</span>
                  </div>
                ))}
              </div>

              {page.subDepartments.length ? (
                <>
                  <div className="my-4 h-px bg-background-300/80" />
                  <p className="text-foreground-500">
                    <span className="text-primary-500">$</span> {COPY.hero.focus}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {page.subDepartments.map((sub, index) => (
                      <li key={index} className="flex gap-2 lowercase text-foreground-300">
                        <span className="text-accent-500">{pad(index + 1)}</span>
                        {sub.name}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <div className="mt-5 flex items-center gap-2 rounded-[4px] border border-primary-800/60 bg-primary-950/40 px-3 py-2">
                <i className="ri-shield-check-line text-sm text-primary-500" />
                <span className="text-[10.5px] uppercase tracking-[0.14em] text-primary-300">{COPY.hero.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {stats.length ? (
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8">
          <div
            className={`grid grid-cols-2 gap-px overflow-hidden rounded-t-lg border border-background-300/70 bg-background-300/60 ${STAT_COLUMNS[stats.length]}`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="group bg-background-50 px-5 py-6 transition-colors duration-500 hover:bg-background-100">
                <p className="font-label text-3xl leading-none text-foreground-50 transition-colors duration-500 group-hover:text-primary-500 md:text-4xl">
                  <Counter value={stat.value} />
                </p>
                <p className="mt-2.5 font-label text-[10px] uppercase tracking-[0.18em] text-foreground-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {page.ticker.length ? (
        <div className="marquee-mask relative z-10 w-full overflow-hidden border-y border-background-300/70 bg-background-100/70 py-3">
          <div className="marquee-track-slow flex w-max items-center gap-8 pr-8">
            {[...page.ticker, ...page.ticker].map((item, index) => (
              <span
                key={index}
                className="flex items-center gap-8 whitespace-nowrap font-label text-[10px] uppercase tracking-[0.22em] text-foreground-500"
              >
                {item}
                <i className="ri-asterisk text-primary-500" />
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
