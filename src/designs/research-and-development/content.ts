import { stegaClean } from "next-sanity";
import type { Member } from "@/lib/members";
import type { Department } from "@/sanity/lib/queries";
import { cap, lines, markOf, out, splitList } from "../text";

// Turns a department document from Sanity into the sections of the Research & Development
// design. All content comes from Sanity; the design's own labels live in COPY in copy.ts.
//
// "What We Do" is one text field, so its parts are found by how the text is written:
//   - the first paragraph introduces the department;
//   - a paragraph that names sub-departments ("In <Name>, we work on…" or
//     "…sub-department, <Name>, applies…") becomes one card per sub-department;
//   - the other paragraphs are shown in the "How we work" panel.
// The hero shows the Hero Title and Hero Text fields; when they are empty, the intro's first
// sentence is the heading and the rest of the intro goes below it.
// A tagline written as a quote, “Quote” (“Translation”) — Author, year. Text, is shown as
// the quote section; any other tagline is shown there as it is.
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
  photo?: string;
};

export type RdPage = {
  path: string;
  title: string;
  description: string;
  name: string;
  hero: { heading: string; text: string };
  statement?: { quote: string; translation: string; author: string; text: string };
  /** Topic chips in the "How we work" panel */
  focusAreas: string[];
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
  contact?: { email: string };
};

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
  const [first = "", ...more] = sentences(intro);
  return {
    intro: withMark(intro),
    firstSentence: withMark(first),
    moreSentences: withMark(more.join(" ")),
    subDepartments,
    subNote,
    howWeWork,
  };
}

/** “Wir müssen wissen…” (“We must know…”) — David Hilbert, 1930. Bringing students… */
function statement(raw: string | undefined): RdPage["statement"] {
  if (!raw) return undefined;
  const mark = markOf(raw);
  const text = stegaClean(raw).trim();
  const quote = text.match(/^([“"„].+?[”"“])\s*\((.+?)\)\s*[—–-]\s*(.+?\d{4})\.?\s*(.*)$/);
  if (!quote) return { quote: out({ text, mark }), translation: "", author: "", text: "" };
  const [, original, translation, author, rest] = quote;
  return {
    quote: out({ text: original, mark }),
    translation: out({ text: translation, mark }),
    author: out({ text: author.replace(/,\s*(\d{4})$/, " · $1"), mark }),
    text: out({ text: rest, mark }),
  };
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

function person(m: Member): RdPerson {
  const initials = m.name.split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).map((w) => w[0]);
  return {
    key: m.id,
    name: m.name,
    role: m.role,
    plainMember: m.role === "Member",
    initials: (initials.length > 1 ? initials[0] + initials[initials.length - 1] : initials[0] ?? "?").toUpperCase(),
    photo: m.photo,
  };
}

export function buildPages(d: Department): RdPage[] {
  const about = whatWeDo(d.whatWeDo);
  const whatsNext = d.whatsNext ? splitList({ text: stegaClean(d.whatsNext).trim(), mark: markOf(d.whatsNext) }).map(cap) : [];
  const team = (d.members ?? []).map(person);
  const contactEmail = d.contactEmail || d.members?.find((m) => m.isHead)?.email;
  const focusAreas = [...about.subDepartments.flatMap((s) => s.topics), ...whatsNext];

  return [
    {
      path: "",
      title: stegaClean(d.name),
      description: stegaClean(d.tagline ?? ""),
      name: d.name,
      hero: { heading: d.heroTitle || about.firstSentence, text: d.heroText || about.moreSentences },
      statement: statement(d.tagline),
      focusAreas,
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
      contact: contactEmail ? { email: stegaClean(contactEmail) } : undefined,
    },
  ];
}
