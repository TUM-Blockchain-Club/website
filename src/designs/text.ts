import { stegaClean, type PortableTextBlock } from "next-sanity";

// Text helpers shared by the department designs.
// In draft mode, every text from Sanity ends in invisible characters that tell the Presentation
// tool which field it came from. When one text is split into several pieces, each piece gets
// those characters again, so every piece stays clickable in the Studio.

export const markOf = (raw: string) => {
  const clean = stegaClean(raw);
  return raw.startsWith(clean) ? raw.slice(clean.length) : "";
};
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export type Piece = { text: string; mark: string };
export const out = (p: Piece) => (p.text ? p.text + p.mark : "");

/** "Title: description" → both parts; null when the text has no such label */
export function splitLabel({ text, mark }: Piece): { title: Piece; body: Piece } | null {
  const at = text.indexOf(":");
  if (at <= 0 || at > 80) return null;
  return { title: { text: text.slice(0, at).trim(), mark }, body: { text: cap(text.slice(at + 1).trim()), mark } };
}

/** Splits "a, b (c, d), and e." into its items, keeping commas inside brackets */
export function splitList({ text, mark }: Piece): string[] {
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
export type Line = Piece & { kind: "heading" | "bullet" | "paragraph"; link?: { text: string; href: string; before: string; after: string } };

/** Rich text as plain lines, with the first link in each line */
export function lines(value: PortableTextBlock[] | undefined): Line[] {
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
