import { stegaClean, type PortableTextBlock } from "next-sanity";
import { urlFor } from "@/sanity/lib/image";
import type { Department, SanityImage } from "@/sanity/lib/queries";
import type { Img, Rec } from "./ui";

// Turns a department document from Sanity into the sections of the IT & Development design.
// All content comes from Sanity. Only the design's own labels (small kickers, section
// headings, button texts) live in COPY below.
//
// Some sections show text from Sanity in a more structured way than a text field has, for
// example a hackathon as year + event + project. Those are read from a simple writing
// convention in the rich text fields: one bullet per entry, written as "Title: description".
// Entries that don't follow it are still shown, just without the split.

export type DesignPage = {
  kind: "home" | "projects" | "information" | "join";
  /** Path inside the design; "" is the department's main page */
  path: string;
  title: string;
  description: string;
  types: string[];
  sections: Record<string, Rec>;
  images: Record<string, Img>;
};

const COPY = {
  eyebrow: "TUM BLOCKCHAIN CLUB",
  joinCta: "Join us",
  projectsCta: "See our projects",
  nav: [
    { href: "/projects", label: "Featured projects" },
    { href: "/information", label: "Other" },
    { href: "/join", label: "How to join" },
  ],
  whatWeDo: { kicker: "What we do", title: "What We Do" },
  featured: { kicker: "Selected work", title: "Featured projects", more: "View project", allLabel: "See the full project pages" },
  contact: { title: "Contact Us" },
  projectsPage: { kicker: "Featured projects", title: "What we build and run.", sectionKicker: "Selected work", sectionTitle: "The projects, in detail." },
  information: { title: "Other" },
  hackathons: { kicker: "Hackathons", title: "Built at hackathons." },
  builds: { kicker: "Also ours", title: "More things we build and run." },
  work: { kicker: "How we work", title: "How we work." },
  stack: { kicker: "Tech Stack", title: "What we build with.", toolsTitle: "Tools we use" },
  join: {
    title: "How to Join",
    contactTitle: "Write to the department",
    contactSubtitle: "Tell us what you build, what you want to learn, and how much time you have each week. We answer every mail.",
    note: "TUM Blockchain Club · Engineering",
    aside: "No forms, no ticketing queue. Mail goes to the engineers who would do the work.",
  },
};

/** Design images shipped with the site, used where Sanity has no image */
const DESIGN_IMAGES = {
  hero: { src: "/departments/it-and-development/manifesto.webp", alt: "" },
  projects: [
    { src: "/departments/it-and-development/structure.webp", alt: "" },
    { src: "/departments/it-and-development/wall.webp", alt: "" },
    { src: "/departments/it-and-development/topology.webp", alt: "" },
  ],
  manifesto: { src: "/departments/it-and-development/manifesto.webp", alt: "Machined metallic cube separating into modules" },
  evidence: { src: "/departments/it-and-development/evidence.webp", alt: "Sphere of metallic cube modules glowing at the horizon" },
};

// ───── Text helpers ─────
// In draft mode, every text from Sanity ends in invisible characters that tell the Presentation
// tool which field it came from. When one text is split into several pieces, each piece gets
// those characters again, so every piece stays clickable in the Studio.

const markOf = (raw: string) => {
  const clean = stegaClean(raw);
  return raw.startsWith(clean) ? raw.slice(clean.length) : "";
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Piece = { text: string; mark: string };
const out = (p: Piece) => (p.text ? p.text + p.mark : "");

/** "Title: description" → both parts; null when the text has no such label */
function splitLabel({ text, mark }: Piece): { title: Piece; body: Piece } | null {
  const at = text.indexOf(":");
  if (at <= 0 || at > 80) return null;
  return { title: { text: text.slice(0, at).trim(), mark }, body: { text: cap(text.slice(at + 1).trim()), mark } };
}

/** Splits "a, b (c, d), and e." into its items, keeping commas inside brackets */
function splitList({ text, mark }: Piece): string[] {
  const items: string[] = [];
  let depth = 0;
  let current = "";
  for (const ch of text.replace(/\.$/, "")) {
    if (ch === "(") depth += 1;
    if (ch === ")") depth -= 1;
    if (ch === "," && depth === 0) {
      items.push(current);
      current = "";
    } else current += ch;
  }
  items.push(current);
  return items.map((s) => s.trim().replace(/^and /, "")).filter(Boolean).map((s) => s + mark);
}

type Block = {
  _type: string;
  style?: string;
  listItem?: string;
  children?: { text?: string; marks?: string[] }[];
  markDefs?: { _key: string; _type: string; href?: string }[];
};
type Line = Piece & { kind: "heading" | "bullet" | "paragraph"; link?: { text: string; href: string; before: string; after: string } };

/** Rich text as plain lines, with the first link in each line */
function lines(value: PortableTextBlock[] | undefined): Line[] {
  return ((value ?? []) as Block[])
    .filter((b) => b._type === "block")
    .map((b) => {
      const spans = (b.children ?? []).map((c) => ({ text: c.text ?? "", marks: c.marks ?? [] }));
      const raw = spans.map((s) => s.text).join("");
      const line: Line = {
        text: stegaClean(raw).trim(),
        mark: markOf(spans[0]?.text ?? ""),
        kind: b.style === "h3" ? "heading" : b.listItem ? "bullet" : "paragraph",
      };
      const linkDef = (b.markDefs ?? []).find((d) => d._type === "link" && d.href);
      const linked = linkDef ? spans.findIndex((s) => s.marks.includes(linkDef._key)) : -1;
      if (linkDef && linked >= 0) {
        const plain = (from: number, to: number) => stegaClean(spans.slice(from, to).map((s) => s.text).join(""));
        line.link = {
          text: stegaClean(spans[linked].text),
          href: stegaClean(linkDef.href!),
          before: plain(0, linked),
          after: plain(linked + 1, spans.length),
        };
      }
      return line;
    })
    .filter((l) => l.text);
}

const imageUrl = (image: SanityImage | undefined, w: number, h: number) =>
  image?.asset ? urlFor(image).width(w).height(h).fit("crop").url() : undefined;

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

function projectDetails(project: NonNullable<Department["projects"]>[number]) {
  const summary: Line[] = [];
  const blocks: { label: string; items: string[] }[] = [];
  for (const line of lines(project.description)) {
    if (line.kind === "heading") blocks.push({ label: out(line), items: [] });
    else if (blocks.length) blocks[blocks.length - 1].items.push(out(line));
    else summary.push(line);
  }
  return { summary: summary.map(out).join(" "), firstParagraph: summary[0] ? out(summary[0]) : "", blocks };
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

// ───── Pages ─────

export function buildPages(d: Department): DesignPage[] {
  const name = d.name;
  const navbar = { brand: name, cta: COPY.joinCta, links: COPY.nav };
  const footer = { brand: name, tagline: d.tagline, links: COPY.nav };
  const stickybar = { button: COPY.joinCta };
  const projects = d.projects ?? [];
  const details = projects.map(projectDetails);
  const projectImages = Object.fromEntries(
    projects.map((p, i) => [
      `project${i}`,
      imageUrl(p.image, 1000, 690)
        ? { src: imageUrl(p.image, 1000, 690), alt: p.image?.alt ?? "" }
        : DESIGN_IMAGES.projects[i % DESIGN_IMAGES.projects.length],
    ]),
  );

  const people = [
    ...(d.team?.head?.fullName ? [{ ...d.team.head, role: d.team.head.role || "Department Head" }] : []),
    ...(d.team?.members ?? []).filter((m) => m.fullName).map((m) => ({ ...m, role: m.role || "Member" })),
  ].map((m) => ({ name: m.fullName, role: m.role, email: m.email, photo: imageUrl(m.photo, 480, 600) }));
  const count = people.length;

  const home: DesignPage = {
    kind: "home",
    path: "",
    title: `${stegaClean(name)} — TUM Blockchain Club`,
    description: stegaClean(d.tagline ?? ""),
    types: ["navbar", "hero", "whatwedo", "featured", "team", "contact", "footer", "stickybar"],
    images: { hero: DESIGN_IMAGES.hero, ...projectImages },
    sections: {
      navbar,
      hero: {
        eyebrow: COPY.eyebrow,
        title: name,
        subtitle: d.tagline,
        primaryCta: COPY.joinCta,
        secondaryCta: projects.length ? COPY.projectsCta : undefined,
        secondaryHref: "/projects",
      },
      ...(whatWeDo(d.whatWeDo) ? { whatwedo: whatWeDo(d.whatWeDo)! } : {}),
      ...(projects.length
        ? {
            featured: {
              ...COPY.featured,
              allHref: "/projects",
              items: projects.map((p, i) => ({
                title: p.title,
                summary: details[i].firstParagraph,
                image: `project${i}`,
                href: `/projects#project-${i + 1}`,
              })),
            },
          }
        : {}),
      ...(people.length
        ? { team: { title: `${NUMBERS[count] ?? count} ${count === 1 ? "engineer" : "engineers"}, one department.`, members: people } }
        : {}),
      ...(d.contactEmail ? { contact: { title: COPY.contact.title, email: d.contactEmail, brandLine: `TUM Blockchain Club · ${stegaClean(name)}` } } : {}),
      footer,
      stickybar,
    },
  };

  const projectsPage: DesignPage = {
    kind: "projects",
    path: "projects",
    title: `Featured projects — ${stegaClean(name)}`,
    description: details[0] ? stegaClean(details[0].firstParagraph) : "",
    types: ["navbar", "pageintro", "projects", "footer", "stickybar"],
    images: { manifesto: DESIGN_IMAGES.manifesto },
    sections: {
      navbar,
      pageintro: { kicker: COPY.projectsPage.kicker, title: COPY.projectsPage.title, image: "manifesto" },
      projects: {
        kicker: COPY.projectsPage.sectionKicker,
        title: COPY.projectsPage.sectionTitle,
        items: projects.map((p, i) => ({
          title: p.title,
          meta: p.result,
          summary: details[i].summary,
          blocks: details[i].blocks,
          href: p.publicLink ? stegaClean(p.publicLink) : undefined,
        })),
      },
      footer,
      stickybar,
    },
  };

  const hack = hackathons(d.hackathons);
  const builtList = builds(d.moreWeBuild);
  const workList = work(d.howWeWork);
  const stackList = stack(d.techStack, d.tools);
  const informationPage: DesignPage = {
    kind: "information",
    path: "information",
    title: `Other — ${stegaClean(name)}`,
    description: hack ? stegaClean(hack.subtitle) : "",
    types: ["navbar", "pageintro", "hackathons", "builds", "work", "stack", "footer", "stickybar"],
    images: { evidence: DESIGN_IMAGES.evidence },
    sections: {
      navbar,
      pageintro: { title: COPY.information.title, align: "center", image: "evidence" },
      ...(hack ? { hackathons: hack } : {}),
      ...(builtList ? { builds: builtList } : {}),
      ...(workList ? { work: workList } : {}),
      ...(stackList ? { stack: stackList } : {}),
      footer,
      stickybar,
    },
  };

  const joinPage: DesignPage = {
    kind: "join",
    path: "join",
    title: `How to join — ${stegaClean(name)}`,
    description: stegaClean(d.howToJoin ?? ""),
    types: ["navbar", "pageintro", "contact", "footer"],
    images: {},
    sections: {
      navbar,
      pageintro: { title: COPY.join.title, subtitle: d.howToJoin },
      contact: { title: COPY.join.contactTitle, subtitle: COPY.join.contactSubtitle, email: d.contactEmail, note: COPY.join.note, aside: COPY.join.aside },
      footer,
    },
  };

  return [home, projectsPage, informationPage, joinPage];
}
