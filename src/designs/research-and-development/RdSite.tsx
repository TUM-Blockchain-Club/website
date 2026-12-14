import { Fragment, type ReactNode } from "react";
import "./rd.css";
import { COPY, pad } from "./copy";
import type { RdPage } from "./content";
import { Footer, Navbar, type NavLink } from "./sections/chrome";
import { Hero } from "./sections/Hero";
import { WhatWeDo } from "./sections/WhatWeDo";
import { Projects } from "./sections/Projects";
import { Team } from "./sections/Team";
import { Partners } from "./sections/Partners";
import { Tools } from "./sections/Tools";
import { NextSteps } from "./sections/NextSteps";
import { Join } from "./sections/Join";

// The Research & Development design, ported from the Readdy export: one long page with anchor
// navigation. A section is left out when its field in Sanity is empty, and the remaining
// sections are numbered in order.

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap";
const ICONS_HREF = "https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.5.0/remixicon.min.css";

type Section = { id: string; show: boolean; render: (index: string) => ReactNode };

export default function RdSite({ page }: { page: RdPage; brand: string; basePath: string }) {
  const all: Section[] = [
    { id: "what-we-do", show: !!page.intro || page.subDepartments.length > 0, render: (i) => <WhatWeDo page={page} index={i} /> },
    { id: "projects", show: page.projects.length > 0, render: (i) => <Projects page={page} index={i} /> },
    { id: "team", show: page.team.length > 0, render: (i) => <Team page={page} index={i} /> },
    { id: "partners", show: page.partners.length > 0, render: (i) => <Partners page={page} index={i} /> },
    { id: "tools", show: page.tools.length > 0, render: (i) => <Tools page={page} index={i} /> },
    { id: "whats-next", show: page.whatsNext.length > 0, render: (i) => <NextSteps page={page} index={i} /> },
    { id: "join", show: !!page.howToJoin || !!page.contact, render: (i) => <Join page={page} index={i} /> },
  ];
  const sections = all.filter((s) => s.show);
  const links: NavLink[] = sections
    .filter((s) => COPY.nav[s.id])
    .map((s) => ({ href: `#${s.id}`, label: COPY.nav[s.id] }));
  const joinHref = sections.some((s) => s.id === "join") ? "#join" : undefined;

  return (
    // overflow-x-clip: cards that slide in from the side must not widen the page on phones
    <div className="rd-site min-h-screen w-full overflow-x-clip">
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
      <link rel="stylesheet" href={ICONS_HREF} precedence="default" />
      <Navbar name={page.name} links={links} joinHref={joinHref} />
      <main className="w-full">
        <Hero page={page} />
        {sections.map((s, i) => (
          <Fragment key={s.id}>{s.render(pad(i + 1))}</Fragment>
        ))}
      </main>
      <Footer
        name={page.name}
        text={page.footerText}
        email={page.contact?.email}
        columns={[
          { title: COPY.footer.department, links: links.slice(0, 3) },
          { title: COPY.footer.collaborate, links: links.slice(3) },
        ]}
      />
    </div>
  );
}
