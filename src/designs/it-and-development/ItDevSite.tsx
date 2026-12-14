"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import "./flash.css";
import { PageContext, type PageCtx, type SectionProps } from "./context";
import type { DesignPage } from "./content";
import { fontsHref, themeStyle } from "./theme";
import { scrollToTop, scrollToTarget, useSmoothScroll } from "./smoothScroll";
import MagneticHero from "./cube/MagneticHero";
import SysNavbar from "./system/nav";
import SysWhatWeDo from "./system/whatwedo";
import SysFeatured from "./system/featured";
import SysTeam from "./system/team";
import SysContact from "./system/contact";
import { SysFooter } from "./system/footer";
import { SysPageIntro } from "./system/subpages";
import SysProjects from "./system/projects";
import SysHackathons from "./system/hackathons";
import SysBuilds from "./system/builds";
import SysWork from "./system/work";
import SysStack from "./system/stack";
import StickyBar from "./system/stickybar";

// The IT & Development design, ported from the Readdy export. A page is a list of section
// types rendered in order; the content for each section is built from Sanity in content.ts.

const RENDERERS: Record<string, ComponentType<SectionProps>> = {
  navbar: SysNavbar,
  hero: MagneticHero,
  whatwedo: SysWhatWeDo,
  featured: SysFeatured,
  team: SysTeam,
  contact: SysContact,
  footer: SysFooter,
  stickybar: StickyBar,
  pageintro: SysPageIntro,
  projects: SysProjects,
  hackathons: SysHackathons,
  builds: SysBuilds,
  work: SysWork,
  stack: SysStack,
};

const STYLE = "tech";
const SWITZER_HREF = "https://api.fontshare.com/v2/css?f[]=switzer@300,400,500&display=swap";

/** Elements with data-reveal fade in when scrolled into view; everything shows at once without IntersectionObserver or with reduced motion. */
function useReveal(deps: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || document.hidden || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    // Fallback when the observer does not fire (preview iframes, the pinned hero shifting layout, late mounts)
    const check = () => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add("is-in");
      });
    };
    const mo = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
      check();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const t = window.setTimeout(check, 600);
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearTimeout(t);
    };
  }, [deps]);
}

function useStylesheet(href: string) {
  useEffect(() => {
    if (document.head.querySelector(`link[data-flash-fonts][href="${href}"]`)) return;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    l.setAttribute("data-flash-fonts", "");
    document.head.appendChild(l);
  }, [href]);
}

export default function ItDevSite({ page, brand, basePath }: { page: DesignPage; brand: string; basePath: string }) {
  const ctx: PageCtx = {
    brand,
    ui: { skip_to_content: "Skip to main content", menu: "Menu" },
    kind: page.kind,
    style: STYLE,
    basePath,
    // Every primary button goes to the contact panel on the "How to join" page;
    // on that page itself it jumps straight to the email panel.
    ctaHref: page.kind === "join" ? "#contact" : "/join",
    images: page.images,
  };

  const [js, setJs] = useState(false);
  useEffect(() => setJs(true), []);
  useStylesheet(fontsHref(STYLE));
  useStylesheet(SWITZER_HREF);
  useSmoothScroll();
  useReveal(page.path + js);

  // Jump to the top before the new page paints; with a #hash, scroll to that section instead.
  // The target may only measure correctly after the pinned hero, fonts and images settle, so
  // retry for a few frames, and stop as soon as the visitor scrolls themselves.
  const lastPath = useRef(page.path);
  useLayoutEffect(() => {
    const pathChanged = lastPath.current !== page.path;
    lastPath.current = page.path;
    const id = window.location.hash.replace(/^#/, "");
    if (!id) {
      scrollToTop();
      return undefined;
    }
    if (pathChanged) scrollToTop();

    let cancelled = false;
    let stopped = false;
    let tries = 0;
    const timers: number[] = [];
    const rafs: number[] = [];
    const stop = () => {
      stopped = true;
    };
    const jump = () => {
      tries += 1;
      if (cancelled || stopped) return;
      const el = document.getElementById(id);
      if (!el) {
        if (tries <= 8) timers.push(window.setTimeout(jump, 100));
        return;
      }
      scrollToTarget(el, -76);
      if (tries <= 3) timers.push(window.setTimeout(jump, 240));
    };
    rafs.push(requestAnimationFrame(() => rafs.push(requestAnimationFrame(jump))));
    const opts = { passive: true } as const;
    window.addEventListener("wheel", stop, opts);
    window.addEventListener("touchstart", stop, opts);
    window.addEventListener("keydown", stop);
    return () => {
      cancelled = true;
      rafs.forEach((r) => cancelAnimationFrame(r));
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [page.path]);

  // Navbar first, footer and phone bar last, everything else inside <main>.
  const render = (type: string) => {
    const C = RENDERERS[type];
    const props = page.sections[type];
    if (!C || !props) return null;
    return <C key={type} {...props} />;
  };
  const head: string[] = page.types.filter((t) => t === "navbar");
  const tail: string[] = page.types.filter((t) => t === "footer" || t === "stickybar");
  const body = page.types.filter((t) => !head.includes(t) && !tail.includes(t));
  return (
    <PageContext.Provider value={ctx}>
      <div
        className={`flash-site flex w-full flex-col max-md:pb-20${js ? " flash-js" : ""}`}
        data-style={STYLE}
        style={themeStyle("cyan", "dark", STYLE)}
      >
        <a href="#main" className="flash-skip">
          {ctx.ui.skip_to_content}
        </a>
        {head.map(render)}
        {/* keyed per route: fresh mount (hero/ScrollTrigger clean up + re-init) and an opacity-only fade.
            No transform here, so the pinned hero's containing block is never altered. */}
        <main id="main" key={page.path} className="flash-route flex flex-col">
          {body.map(render)}
        </main>
        {tail.map(render)}
      </div>
    </PageContext.Provider>
  );
}
