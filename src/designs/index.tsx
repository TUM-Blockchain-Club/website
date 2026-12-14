import type { ComponentType } from "react";
import type { Department } from "@/sanity/lib/queries";
import ItDevSite from "./it-and-development/ItDevSite";
import { buildPages as itDevPages, type DesignPage } from "./it-and-development/content";

// Departments with their own design, keyed by slug. A department that is not listed here uses
// the default page in src/app/departments/[slug]/page.tsx. To give a department its own design,
// add a folder next to it-and-development and list it here.
type Design = {
  buildPages: (department: Department) => DesignPage[];
  Site: ComponentType<{ page: DesignPage; brand: string; basePath: string }>;
};

const DESIGNS: Record<string, Design> = {
  "it-and-development": { buildPages: itDevPages, Site: ItDevSite },
};

/** The design's page at `path` ("" for the main page), or null when the department has no design or no such page */
export function findDesignPage(slug: string, department: Department, path: string) {
  const design = DESIGNS[slug];
  if (!design) return null;
  const page = design.buildPages(department).find((p) => p.path === path);
  if (!page) return null;
  const { Site } = design;
  return {
    page,
    element: <Site page={page} brand={department.name} basePath={`/departments/${slug}`} />,
  };
}

export const hasDesign = (slug: string) => slug in DESIGNS;
