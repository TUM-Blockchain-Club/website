import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/live";
import { DEPARTMENT_QUERY, type Department } from "@/sanity/lib/queries";
import { findDesignPage, findDesignRedirect } from "@/designs";
import { getDepartmentMembers } from "@/lib/members";

// Extra pages of a department design, e.g. /departments/<slug>/<page>.
// Departments without a design (or without that page) have no extra pages. Pages a design
// no longer has redirect to where their content moved.

export async function generateMetadata({ params }: PageProps<"/departments/[slug]/[page]">): Promise<Metadata> {
  const { slug, page } = await params;
  const { data } = await sanityFetch({ query: DEPARTMENT_QUERY, params: { slug }, stega: false });
  const design = data ? findDesignPage(slug, data as Department, page) : null;
  return design ? { title: design.page.title, description: design.page.description } : {};
}

export default async function DepartmentSubpage({ params }: PageProps<"/departments/[slug]/[page]">) {
  const { slug, page } = await params;
  const moved = findDesignRedirect(slug, page);
  if (moved) redirect(moved);
  const { data } = await sanityFetch({ query: DEPARTMENT_QUERY, params: { slug } });
  const department = data as Department | null;
  if (!department) notFound();
  department.members = await getDepartmentMembers(department.membersDepartment);
  const design = findDesignPage(slug, department, page);
  if (!design) notFound();
  return design.element;
}
