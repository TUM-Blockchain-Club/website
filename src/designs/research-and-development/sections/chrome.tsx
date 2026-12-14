"use client";

import { useEffect, useState } from "react";
import { COPY } from "../copy";

export type NavLink = { href: string; label: string };

function Brand({ name }: { name: string }) {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-primary-500 font-label text-[11px] font-semibold tracking-tight text-foreground-950">
        TBC
        <span className="absolute inset-0 -translate-x-full bg-foreground-950/15 transition-transform duration-500 group-hover:translate-x-0" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-label text-[9px] uppercase tracking-[0.22em] text-foreground-500">{COPY.club}</span>
        <span className="mt-1 text-[13.5px] font-medium tracking-tight text-foreground-50">{name}</span>
      </span>
    </a>
  );
}

export function Navbar({ name, links, joinHref }: { name: string; links: NavLink[]; joinHref?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      let current = "";
      links.forEach((link) => {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= 140) current = link.href;
      });
      setActive(current);
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [links]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 ${
        solid ? "border-b border-background-300/70 bg-background-50/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-[70px] w-full items-center justify-between gap-6 px-4 md:h-[76px] md:px-8">
        <Brand name={name} />

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative whitespace-nowrap px-3 py-2 font-label text-[10.5px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  isActive ? "text-primary-500" : "text-foreground-400 hover:text-foreground-100"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary-500 transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
          {joinHref ? (
            <a
              href={joinHref}
              className="ml-4 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[4px] bg-primary-500 px-4 py-2.5 font-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground-950 transition-colors duration-300 hover:bg-primary-400"
            >
              {COPY.join}
              <i className="ri-arrow-right-up-line text-sm" />
            </a>
          ) : null}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-background-400/70 text-foreground-100 transition-colors duration-300 hover:border-primary-500 hover:text-primary-500 lg:hidden"
        >
          <i className={`${menuOpen ? "ri-close-line" : "ri-menu-line"} text-lg`} />
        </button>
      </div>

      <div className="h-px w-full bg-background-300/50">
        <div
          className="h-px bg-primary-500 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%`, opacity: solid ? 1 : 0.4 }}
        />
      </div>

      {menuOpen ? (
        <div className="border-t border-background-300/70 bg-background-50 px-4 pb-8 pt-3 lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between border-b border-background-200 py-3.5 font-label text-[11px] uppercase tracking-[0.16em] text-foreground-300"
              >
                {link.label}
                <i className="ri-arrow-right-up-line text-sm text-foreground-600 transition-colors group-hover:text-primary-500" />
              </a>
            ))}
            {joinHref ? (
              <a
                href={joinHref}
                onClick={() => setMenuOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-primary-500 px-4 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-950"
              >
                {COPY.join}
                <i className="ri-arrow-right-up-line text-sm" />
              </a>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function Footer({
  name,
  text,
  email,
  columns,
}: {
  name: string;
  text: string;
  email?: string;
  columns: { title: string; links: NavLink[] }[];
}) {
  return (
    <footer className="w-full border-t border-primary-800/50 bg-primary-950">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-8 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-primary-500 font-label text-[11px] font-semibold text-foreground-950">
                TBC
              </span>
              <div className="leading-none">
                <p className="font-label text-[9px] uppercase tracking-[0.22em] text-primary-300/80">{COPY.club}</p>
                <p className="mt-1.5 text-[13.5px] font-medium text-foreground-50">{name}</p>
              </div>
            </div>

            {text ? <p className="mt-5 text-[13px] leading-relaxed text-primary-100/70">{text}</p> : null}

            {email ? (
              <a
                href={`mailto:${email}`}
                className="group mt-5 inline-flex items-center gap-2 break-all font-label text-[10px] uppercase tracking-[0.16em] text-primary-300 transition-colors duration-300 hover:text-primary-500"
              >
                <i className="ri-mail-line text-sm" />
                {email}
              </a>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            {columns
              .filter((column) => column.links.length)
              .map((column) => (
                <div key={column.title}>
                  <p className="font-label text-[10px] uppercase tracking-[0.18em] text-primary-400/80">{column.title}</p>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="group inline-flex items-center gap-2 text-[12.5px] text-primary-100/75 transition-colors duration-300 hover:text-primary-500"
                        >
                          <span className="h-px w-0 bg-primary-500 transition-all duration-300 group-hover:w-3" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-800/50 pt-6 font-label text-[10px] uppercase tracking-[0.14em] text-primary-400/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COPY.club} — {name}
          </p>
          <p className="flex items-center gap-2">
            <i className="ri-map-pin-2-line text-sm text-primary-500" />
            {COPY.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
