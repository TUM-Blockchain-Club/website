import { useEffect, useState, type MouseEvent } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePage, type SectionProps } from "../context";
import { A, arr, cn, str, withBase } from "../ui";
import { getLenis } from "../smoothScroll";
import { Shell } from "./kit";

/** Minimal floating header: wordmark left, the section links centred, one solid CTA right */
export default function SysNavbar({ brand, back, links, cta }: SectionProps) {
  const { ctaHref, ui, basePath } = usePage();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const items = arr(links).slice(0, 5);
  const name = str(brand);
  const pathname = usePathname();
  const current = (href: unknown) => (withBase(basePath, str(href)) === pathname ? "page" : undefined);
  // A link like "/#featured" means "that section on the home page": when we are already on the
  // home page it becomes a plain in-page anchor so it scrolls down instead of reloading the route.
  const target = (href: unknown) => {
    const h = str(href);
    const at = h.indexOf("#");
    return at > 0 && withBase(basePath, h.slice(0, at)) === pathname ? h.slice(at) : h;
  };

  // On the main page itself the link has nowhere to go, so it scrolls back to the top instead
  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== basePath || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    if (window.location.hash) window.history.replaceState(null, "", basePath);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // close the mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("sx-nav fixed inset-x-0 top-0 z-50", (stuck || open) && "is-stuck")}>
      <Shell className="grid h-16 grid-cols-[1fr_auto] items-center md:h-[76px] lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex min-w-0 flex-col items-start gap-0.5">
          {/* Back to the list of all departments, outside this design */}
          {back ? (
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.14em] text-foreground/50 transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3 transition-transform duration-300 group-hover:-translate-x-0.5" strokeWidth={2} aria-hidden />
              {str(back)}
            </Link>
          ) : null}
          <A to="/" onClick={toTop} className="font-display w-fit whitespace-nowrap text-[19px] font-bold leading-tight tracking-[-0.03em] text-foreground">
            {name}
          </A>
        </div>
        <nav className="hidden items-center gap-7 lg:flex xl:gap-10" aria-label="Primary">
          {items.map((l, i) => (
            <A key={i} to={target(l.href)} aria-current={current(l.href)} className="sx-navlink whitespace-nowrap text-[14px] text-foreground/65 transition-colors hover:text-foreground">
              {str(l.label)}
            </A>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2">
          {cta ? (
            <A to={ctaHref} className="sx-btn-solid hidden h-9 px-5 text-[13.5px] sm:inline-flex">
              {str(cta)}
            </A>
          ) : null}
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center text-foreground/80 lg:hidden"
            aria-expanded={open}
            aria-label={str(ui.menu) || "Menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </Shell>
      {open ? (
        <div className="border-t border-white/[.06] lg:hidden">
          <Shell className="flex flex-col py-4">
            {items.map((l, i) => (
              <A key={i} to={target(l.href)} aria-current={current(l.href)} onClick={() => setOpen(false)} className="font-display border-b border-white/[.06] py-4 text-2xl tracking-tight text-foreground">
                {str(l.label)}
              </A>
            ))}
            {cta ? (
              <A to={ctaHref} onClick={() => setOpen(false)} className="sx-btn-solid mt-6 h-11 w-full justify-center text-[15px]">
                {str(cta)}
              </A>
            ) : null}
          </Shell>
        </div>
      ) : null}
    </header>
  );
}