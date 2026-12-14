import { stegaClean } from "next-sanity";
import { urlFor } from "@/sanity/lib/image";
import type { Department, TeamMember } from "@/sanity/lib/queries";
import { cap, lines, markOf, out, splitList, type Piece } from "../text";

// Turns a department document from Sanity into the sections of the Research & Development
// design. All content comes from Sanity; the design's own labels live in COPY in RdSite.tsx.
//
// "What We Do" is one text field, so its parts are found by how the text is written:
//   - the first paragraph introduces the department;
//   - a paragraph that names sub-departments ("In <Name>, we work on…" or
//     "…sub-department, <Name>, applies…") becomes one card per sub-department;
//   - the other paragraphs are shown in the "How we work" panel.
// In project descriptions, a bullet starting with "Next" or "Later" is shown as the
// project's next step.

export type RdProject = {
  key: string;
  path: string;
  title: string;
  bullets: string[];
  next: string[];
  /** The project's result; `value` is a leading number such as "50x" when the result starts with one */
  result?: { value?: string; label: string };
  link?: string;
};

export type RdPerson = {
  key: string;
  name: string;
  role: string;
  /** True for the default "Member" role, which the design only shows on hover */
  plainMember: boolean;
  initials: string;
  email?: string;
  photo?: string;
};

export type RdPage = {
  path: string;
  title: string;
  description: string;
  name: string;
  tagline: string;
  heroImage: string;
  ticker: string[];
  intro: string;
  subDepartments: { name: string; description: string; topics: string[] }[];
  subNote: string;
  howWeWork: string[];
  projects: RdProject[];
  team: RdPerson[];
  partners: string[];
  tools: string[];
  whatsNext: string[];
  howToJoin: string;
  contact?: { email: string; viaHead: boolean };
  footerText: string;
};

const HERO_IMAGE = "/departments/research-and-development/hero.jpg";

const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-Z"“])/).map((s) => s.trim()).filter(Boolean);

/** "In Cryptography & Distributed Systems, we…" or "Our second sub-department, Quantitative Decentralized Finance, applies…" */
const subDepartmentName = (sentence: string) =>
  sentence.match(/^In ([A-Z][^,]{2,60}), /)?.[1] ?? sentence.match(/sub-department, ([A-Z][^,]{2,60}), /)?.[1];

function whatWeDo(raw: string | undefined) {
  const mark = markOf(raw ?? "");
  const paragraphs = stegaClean(raw ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const [intro = "", ...rest] = paragraphs;
  const withMark = (text: string) => out({ text, mark });

  const subDepartments: RdPage["subDepartments"] = [];
  let subNote = "";
  const howWeWork: string[] = [];
  for (const paragraph of rest) {
    const parts = sentences(paragraph);
    if (!parts.some(subDepartmentName)) {
      howWeWork.push(withMark(paragraph));
      continue;
    }
    for (const sentence of parts) {
      const name = subDepartmentName(sentence);
      if (!name) {
        subNote = withMark(sentence.replace(/\.$/, ""));
        continue;
      }
      const topics = sentence.match(/such as (.+)$/)?.[1];
      subDepartments.push({
        name: withMark(name),
        description: withMark(sentence),
        topics: topics ? splitList({ text: topics, mark }).map(cap) : [],
      });
    }
  }
  return { intro: withMark(intro), firstSentence: withMark(sentences(intro)[0] ?? ""), subDepartments, subNote, howWeWork };
}

const slugWords = (title: string) =>
  title.split(":")[0].toLowerCase().replace(/[^a-z0-9\s-]/g, "").split(/\s+/).filter(Boolean).slice(0, 3).join("-");

function project(p: NonNullable<Department["projects"]>[number]): RdProject {
  const bullets: string[] = [];
  const next: string[] = [];
  for (const line of lines(p.description)) {
    (/^(Next|Later|Afterwards)\b/.test(line.text) ? next : bullets).push(out(line));
  }
  let result: RdProject["result"];
  if (p.result) {
    const mark = markOf(p.result);
    const text = stegaClean(p.result).trim();
    // "A 50x end-to-end speedup…" → "50x" + "end-to-end speedup…"
    const m = text.match(/^(?:\S+\s){0,2}?(\d[\d.,]*\s?(?:%|x|×)?)\s+(.+)$/);
    result = m ? { value: m[1] + mark, label: cap(m[2]) + mark } : { label: out({ text, mark }) };
  }
  return {
    key: p._key,
    path: `~/projects/${slugWords(stegaClean(p.title))}`,
    title: p.title,
    bullets,
    next,
    result,
    link: p.publicLink ? stegaClean(p.publicLink) : undefined,
  };
}

function person(m: TeamMember, fallbackRole: string, key: string): RdPerson | null {
  if (!m.fullName) return null;
  const mark = markOf(m.fullName);
  let name: Piece = { text: stegaClean(m.fullName).trim(), mark };
  let role = m.role;
  // A role written into the name, like "Ivan von Greiff (Advisor)", counts as the role
  const inName = name.text.match(/^(.+?)\s*\(([^)]+)\)$/);
  if (inName && !role) {
    name = { text: inName[1], mark };
    role = inName[2] + mark;
  }
  const initials = name.text.split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).map((w) => w[0]);
  return {
    key: m._key ?? key,
    name: out(name),
    role: role || fallbackRole,
    plainMember: !role && fallbackRole === "Member",
    initials: (initials.length > 1 ? initials[0] + initials[initials.length - 1] : initials[0] ?? "?").toUpperCase(),
    email: m.email ? stegaClean(m.email) : undefined,
    photo: m.photo?.asset ? urlFor(m.photo).width(600).height(600).fit("crop").url() : undefined,
  };
}

export function buildPages(d: Department): RdPage[] {
  const about = whatWeDo(d.whatWeDo);
  const whatsNext = d.whatsNext ? splitList({ text: stegaClean(d.whatsNext).trim(), mark: markOf(d.whatsNext) }).map(cap) : [];
  const team = [
    d.team?.head && person(d.team.head, "Department Head", "head"),
    ...(d.team?.members ?? []).map((m, i) => person(m, "Member", `member-${i}`)),
  ].filter((p): p is RdPerson => !!p);
  const contactEmail = d.contactEmail || d.team?.head?.email;
  const ticker = [...about.subDepartments.flatMap((s) => s.topics), ...whatsNext];

  return [
    {
      path: "",
      title: stegaClean(d.name),
      description: stegaClean(d.tagline ?? ""),
      name: d.name,
      tagline: d.tagline ?? "",
      heroImage: HERO_IMAGE,
      ticker: ticker.length ? ticker : (d.tools ?? []),
      intro: about.intro,
      subDepartments: about.subDepartments,
      subNote: about.subNote,
      howWeWork: about.howWeWork,
      projects: (d.projects ?? []).map(project),
      team,
      partners: d.partners ?? [],
      tools: d.tools ?? [],
      whatsNext,
      howToJoin: d.howToJoin ?? "",
      contact: contactEmail ? { email: stegaClean(contactEmail), viaHead: !d.contactEmail } : undefined,
      footerText: about.firstSentence,
    },
  ];
}
