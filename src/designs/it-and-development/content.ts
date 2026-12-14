import { stegaClean, type PortableTextBlock } from "next-sanity";
import type { Department } from "@/sanity/lib/queries";
import type { Img, Rec } from "./ui";
import { cap, lines, markOf, out, splitLabel, splitList, type Line } from "../text";

// Turns a department document from Sanity into the sections of the IT & Development design.
// All content comes from Sanity. Only the design's own labels (small kickers, section
// headings, button texts) live in COPY below.
//
// Some sections show text from Sanity in a more structured way than a text field has, for
// example a hackathon as year + event + project. Those are read from a simple writing
// convention in the rich text fields: one bullet per entry, written as "Title: description".
// Entries that don't follow it are still shown, just without the split.

export type DesignPage = {
  kind: "home";
  /** Path inside the design; "" is the department's main page */
  path: string;
  title: string;
  description: string;
  types: string[];
  sections: Record<string, Rec>;
  images: Record<string, Img>;
  /** Where every primary button points */
  ctaHref: string;
};

/** The design is one long page. Its earlier subpages now point to their sections on it. */
export const REDIRECTS: Record<string, string> = {
  projects: "#projects",
  information: "#hackathons",
  join: "#join",
};

const COPY = {
  joinCta: "Join us",
  back: "All departments",
  // Header links, each shown only when its section is on the page
  nav: [
    { section: "whatwedo", href: "/#what-we-do", label: "What we do" },
    { section: "projects", href: "/#projects", label: "Featured projects" },
    { section: "team", href: "/#team", label: "Team" },
    { section: "hackathons", href: "/#hackathons", label: "Hackathons" },
    { section: "builds", href: "/#builds", label: "More" },
  ],
  footerNav: [
    { section: "whatwedo", href: "/#what-we-do", label: "What we do" },
    { section: "projects", href: "/#projects", label: "Featured projects" },
    { section: "team", href: "/#team", label: "Team" },
    { section: "join", href: "/#join", label: "How to join" },
  ],
  whatWeDo: { kicker: "What we do", title: "What We Do" },
  projects: { kicker: "What we build and run", title: "Featured projects", trackTitle: "Track record" },
  hackathons: { kicker: "Hackathons", title: "Built at hackathons." },
  builds: {
    kicker: "Also ours",
    title: "More things we build and run.",
    subtitle: "Beyond the featured projects and the hackathon builds: the sites, apps, learning platforms and automation that keep the club running every day.",
    note: "These are maintained in-house, by the same department, alongside everything else here.",
  },
  work: { kicker: "How we work", title: "How we work." },
  stack: { kicker: "Tech Stack", title: "What we build with.", toolsTitle: "Tools we use" },
  join: { kicker: "How to join", title: "How to join.", cta: "Write to the department" },
  contact: {
    title: "Contact Us",
    subtitle: "Tell us what you build, what you want to learn, and how much time you have each week. We answer every mail.",
    note: "TUM Blockchain Club · Engineering",
    aside: "No forms, no ticketing queue. Mail goes to the engineers who would do the work.",
  },
};

const NUMBERS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

// ───── Sections ─────

function whatWeDo(raw: string | undefined) {
  if (!raw) return null;
  const mark = markOf(raw);
  const paragraphs = stegaClean(raw).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const [intro, ...rest] = paragraphs;
  const items: Rec[] = [];
  let i = 0;
  for (; i < rest.length; i++) {
    const split = splitLabel({ text: rest[i], mark });
    if (!split) break;
    items.push({ title: out(split.title), description: out(split.body) });
  }
  const outro = rest.slice(i);
  // A closing line about the GitHub organization gets the design's GitHub note box
  const note = outro.length > 1 && /github/i.test(outro[outro.length - 1]) ? outro.pop() : undefined;
  return {
    ...COPY.whatWeDo,
    intro: out({ text: intro, mark }),
    items,
    outro: outro.map((text) => out({ text, mark })),
    note: note ? out({ text: note, mark }) : undefined,
  };
}

// A project heading like "Built on a teaching track record" moves its entries out of the
// project into the Track record list below all projects
const TRACK_RECORD = /track record/i;

function projectDetails(project: NonNullable<Department["projects"]>[number]) {
  const summary: Line[] = [];
  const blocks: { label: Line; items: Line[] }[] = [];
  for (const line of lines(project.description)) {
    if (line.kind === "heading") blocks.push({ label: line, items: [] });
    else if (blocks.length) blocks[blocks.length - 1].items.push(line);
    else summary.push(line);
  }
  const track = blocks.filter((b) => TRACK_RECORD.test(b.label.text)).flatMap((b) => b.items);
  return {
    summary: summary.map(out).join(" "),
    blocks: blocks
      .filter((b) => !TRACK_RECORD.test(b.label.text))
      .map((b) => ({ label: out(b.label), items: b.items.map(out) })),
    track,
  };
}

/** "Getting Rusty (December 2024 to February 2025): ten sessions…" → title, meta and description */
function trackItem(line: Line): Rec {
  const split = splitLabel(line);
  if (!split) return { title: out(line) };
  const dated = split.title.text.match(/^(.*?)\s*\(([^()]+)\)$/);
  return dated
    ? { title: out({ text: dated[1], mark: line.mark }), meta: out({ text: dated[2], mark: line.mark }), description: out(split.body) }
    : { title: out(split.title), description: out(split.body) };
}

function hackathons(value: PortableTextBlock[] | undefined) {
  const all = lines(value);
  if (!all.length) return null;
  const firstBullet = all.findIndex((l) => l.kind === "bullet");
  const lastBullet = all.findLastIndex((l) => l.kind === "bullet");
  const intro = firstBullet < 0 ? all : all.slice(0, firstBullet);
  const bullets = firstBullet < 0 ? [] : all.slice(firstBullet, lastBullet + 1);
  const after = firstBullet < 0 ? [] : all.slice(lastBullet + 1);

  const items: Rec[] = [];
  let more: Rec = {};
  for (const line of bullets) {
    const split = splitLabel(line);
    const year = split?.title.text.match(/\b(19|20)\d{2}\b/)?.[0];
    if (split && year) {
      // "ETHBerlin 2022: Private POAP, a more private way…" → year, event, project name, description
      const event = split.title.text.replace(/\(?\b(19|20)\d{2}\b\)?/, "").replace(/\s{2,}/g, " ").trim();
      const comma = split.body.text.indexOf(", ");
      const name = comma > 0 ? split.body.text.slice(0, comma) : split.body.text;
      const description = comma > 0 ? cap(split.body.text.slice(comma + 2)) : "";
      items.push({ year, event: out({ text: event, mark: line.mark }), name: out({ text: name, mark: line.mark }), description: out({ text: description, mark: line.mark }) });
    } else if (split) {
      // A labelled line without a year, like "More experiments: …"
      more = { moreTitle: out(split.title), more: out(split.body) };
    } else {
      items.push({ name: out(line) });
    }
  }

  // Paragraphs after the list fill the two closing columns, as "Title: text"
  const [prep, build] = after.map((line) => ({ line, split: splitLabel(line) }));
  return {
    ...COPY.hackathons,
    subtitle: intro.map(out).join(" "),
    items,
    ...more,
    prepTitle: prep?.split ? out(prep.split.title) : "",
    prep: prep ? out(prep.split?.body ?? prep.line) : "",
    buildTitle: build?.split ? out(build.split.title) : "",
    build: build ? out(build.split?.body ?? build.line) : "",
    buildLink: build?.line.link?.text,
    buildHref: build?.line.link?.href,
  };
}

function builds(value: PortableTextBlock[] | undefined) {
  const items = lines(value).map((line) => {
    const split = splitLabel(line);
    return split
      ? { title: out(split.title), description: out(split.body), href: line.link?.href }
      : { title: out(line), href: line.link?.href };
  });
  return items.length ? { ...COPY.builds, items } : null;
}

function work(value: PortableTextBlock[] | undefined) {
  const items = lines(value).map((line) => {
    // A link at the end of the line ("…our code lives at github.com/…") becomes the design's link
    const link = line.link;
    if (link && /^[\s.]*$/.test(link.after)) {
      return { text: out({ text: link.before.trim(), mark: line.mark }), link: link.text, href: link.href };
    }
    return { text: out(line) };
  });
  return items.length ? { ...COPY.work, items } : null;
}

function stack(value: PortableTextBlock[] | undefined, tools: string[] | undefined) {
  const groups = lines(value).map((line) => {
    const split = splitLabel(line);
    return split ? { label: out(split.title), items: splitList(split.body) } : { label: "", items: [out(line)] };
  });
  if (!groups.length && !tools?.length) return null;
  return { kicker: COPY.stack.kicker, title: COPY.stack.title, groups, tools: tools ?? [], toolsTitle: COPY.stack.toolsTitle };
}

// ───── Page ─────

export function buildPages(d: Department): DesignPage[] {
  const name = d.name;
  const projects = d.projects ?? [];
  const details = projects.map(projectDetails);
  const track = details.flatMap((p) => p.track).map(trackItem);

  const people = (d.members ?? []).map((m) => ({ name: m.name, role: m.role, photo: m.photo }));
  const count = people.length;

  const sections: Record<string, Rec | null> = {
    whatwedo: whatWeDo(d.whatWeDo),
    projects: projects.length
      ? {
          ...COPY.projects,
          items: projects.map((p, i) => ({
            title: p.title,
            meta: p.result,
            summary: details[i].summary,
            blocks: details[i].blocks,
            href: p.publicLink ? stegaClean(p.publicLink) : undefined,
          })),
          track,
        }
      : null,
    team: people.length
      ? { title: `${NUMBERS[count] ?? count} ${count === 1 ? "engineer" : "engineers"}, one department.`, members: people }
      : null,
    hackathons: hackathons(d.hackathons),
    builds: builds(d.moreWeBuild),
    work: work(d.howWeWork),
    stack: stack(d.techStack, d.tools),
    join: d.howToJoin
      ? { kicker: COPY.join.kicker, title: COPY.join.title, subtitle: d.howToJoin, cta: d.contactEmail ? COPY.join.cta : undefined }
      : null,
    contact: d.contactEmail ? { ...COPY.contact, email: d.contactEmail, brandLine: `TUM Blockchain Club · ${stegaClean(name)}` } : null,
  };
  const present = Object.fromEntries(Object.entries(sections).filter((entry): entry is [string, Rec] => !!entry[1]));
  const navOf = (links: typeof COPY.nav) => links.filter((l) => present[l.section]).map(({ href, label }) => ({ href, label }));

  // "Join us" leads to How to join, whose own button leads on to the contact panel
  const ctaHref = present.join ? "#join" : present.contact ? "#contact" : "";
  const cta = ctaHref ? COPY.joinCta : undefined;

  return [
    {
      kind: "home",
      path: "",
      title: `${stegaClean(name)} — TUM Blockchain Club`,
      description: stegaClean(d.tagline ?? ""),
      types: ["navbar", ...Object.keys(present), "footer", ...(cta ? ["stickybar"] : [])],
      images: {},
      ctaHref,
      sections: {
        navbar: { brand: name, back: COPY.back, cta, links: navOf(COPY.nav) },
        ...present,
        footer: { brand: name, tagline: d.tagline, links: navOf(COPY.footerNav) },
        stickybar: { button: cta },
      },
    },
  ];
}
