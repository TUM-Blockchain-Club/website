"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { COPY } from "../copy";

export type NavLink = { href: string; label: string };

export function Navbar({ name, links, joinHref }: { name: string; links: NavLink[]; joinHref?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        solid ? "border-b border-foreground-50/10 bg-background-50/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-[72px] w-full items-center justify-between gap-6 px-5 md:h-[84px] md:px-8">
        <div className="flex min-w-0 flex-col items-start gap-1">
          {/* Back to the list of all departments, outside this design */}
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-500 transition-colors duration-200 hover:text-primary-300"
          >
            <i className="ri-arrow-left-line text-sm transition-transform duration-200 group-hover:-translate-x-0.5" />
            {COPY.back}
          </Link>
          <a href="#top" className="truncate font-heading text-[15px] font-bold tracking-tight text-foreground-50">
            {name}
          </a>
        </div>

        <nav className="hidden items-center gap-1.5 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium text-foreground-300 transition-colors duration-200 hover:bg-foreground-50/10 hover:text-foreground-50"
            >
              {link.label}
            </a>
          ))}
          {joinHref ? (
            <a
              href={joinHref}
              className="ml-2 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-5 py-2.5 text-[13px] font-semibold text-foreground-50 transition-colors duration-200 hover:bg-primary-400"
            >
              {COPY.joinCta}
              <i className="ri-arrow-right-line text-sm" />
            </a>
          ) : null}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-foreground-50/15 text-foreground-100 transition-colors duration-200 hover:border-foreground-50/40 lg:hidden"
        >
          <i className={`${menuOpen ? "ri-close-line" : "ri-menu-line"} text-lg`} />
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-foreground-50/10 bg-background-50 px-5 pb-8 pt-3 lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-foreground-50/10 py-3.5 text-[14px] text-foreground-200"
              >
                {link.label}
                <i className="ri-arrow-right-up-line text-sm text-foreground-600" />
              </a>
            ))}
            {joinHref ? (
              <a
                href={joinHref}
                onClick={() => setMenuOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-5 py-3 text-[13px] font-semibold text-foreground-50"
              >
                {COPY.joinCta}
                <i className="ri-arrow-right-line text-sm" />
              </a>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function Footer({ name, email, columns }: { name: string; email?: string; columns: { title: string; links: NavLink[] }[] }) {
  const c = COPY.footer;
  return (
    <footer className="w-full bg-primary-600">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 md:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start">
          <div>
            <p className="font-heading text-[1.6rem] font-bold leading-tight tracking-[-0.03em] text-foreground-50 md:text-[2.2rem]">
              {c.organisation}
            </p>

            <p className="mt-5 text-[13.5px] leading-relaxed text-foreground-50/80">
              {name}
              {c.address.map((line) => (
                <span key={line}>
                  <br />
                  {line}
                </span>
              ))}
            </p>

            {email ? (
              <a
                href={`mailto:${email}`}
                className="mt-4 inline-flex items-center gap-2 break-all text-[13.5px] text-foreground-50 transition-opacity duration-200 hover:opacity-70"
              >
                <i className="ri-mail-line text-sm" />
                {email}
              </a>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2">
              {c.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground-50 text-primary-600 transition-colors duration-200 hover:bg-foreground-50/85"
                >
                  <i className={`${social.icon} text-base`} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {columns
              .filter((column) => column.links.length)
              .map((column) => (
                <div key={column.title}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground-50/70">{column.title}</p>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} className="text-[13.5px] text-foreground-50/90 transition-opacity duration-200 hover:opacity-70">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-foreground-50/25 pt-6 text-[12px] text-foreground-50/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COPY.club} — {name}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 whitespace-nowrap text-foreground-50 transition-opacity duration-200 hover:opacity-70">
            {c.backToTop}
            <i className="ri-arrow-up-line text-sm" />
          </a>
        </div>
      </div>
    </footer>
  );
}
