import type { ComponentType } from "react";
import type { Department } from "@/sanity/lib/queries";
import ItDevSite from "./it-and-development/ItDevSite";
import { buildPages as itDevPages } from "./it-and-development/content";
import RdSite from "./research-and-development/RdSite";
import { buildPages as rdPages } from "./research-and-development/content";

// Departments with their own design, keyed by slug. A department that is not listed here uses
// the default page in src/app/departments/[slug]/page.tsx. To give a department its own design,
// add a folder next to it-and-development and list it here.

/** What every design page has; each design adds its own content on top */
type BasePage = { path: string; title: string; description: string };

type Design<P extends BasePage> = {
  buildPages: (department: Department) => P[];
  Site: ComponentType<{ page: P; brand: string; basePath: string }>;
};

// Each design's page type is its own; the registry only needs the shared fields.
const design = <P extends BasePage>(d: Design<P>) => d as unknown as Design<BasePage>;

const DESIGNS: Record<string, Design<BasePage>> = {
  "it-and-development": design({ buildPages: itDevPages, Site: ItDevSite }),
  "research-and-development": design({ buildPages: rdPages, Site: RdSite }),
};

/** The design's page at `path` ("" for the main page), or null when the department has no design or no such page */
export function findDesignPage(slug: string, department: Department, path: string) {
  const found = DESIGNS[slug];
  if (!found) return null;
  const page = found.buildPages(department).find((p) => p.path === path);
  if (!page) return null;
  const { Site } = found;
  return {
    page,
    element: <Site page={page} brand={department.name} basePath={`/departments/${slug}`} />,
  };
}

export const hasDesign = (slug: string) => slug in DESIGNS;
