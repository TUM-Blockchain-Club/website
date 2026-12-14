import { createContext, useContext } from "react";
import type { Img, Rec } from "./ui";

export type UIText = { skip_to_content?: string; menu?: string; [k: string]: string | undefined };

export type PageCtx = {
  brand: string;
  ui: UIText;
  /** Page kind: home | projects | information | join */
  kind: string;
  /** Style pack name, see theme.ts */
  style: string;
  /** Where every primary button points */
  ctaHref: string;
  /** Image slots of this page */
  images: Record<string, Img>;
  /** The department's address on the site, e.g. /departments/it-and-development. Design links like "/projects" live under it. */
  basePath: string;
  phone?: string;
};

export const PageContext = createContext<PageCtx>({ brand: "", ui: {}, kind: "home", style: "tech", ctaHref: "#", images: {}, basePath: "" });
export const usePage = () => useContext(PageContext);

export type SectionProps = Rec & { tone?: "default" | "muted" };
