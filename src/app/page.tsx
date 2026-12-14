import Link from "next/link";
import { stegaClean } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { DEPARTMENTS_QUERY, type DepartmentListItem } from "@/sanity/lib/queries";

export default async function Home() {
  const { data } = await sanityFetch({ query: DEPARTMENTS_QUERY });
  const departments = data as DepartmentListItem[];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-8 sm:py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Departments</h1>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {departments.map((department) => (
          <li key={department._id}>
            <Link
              href={`/departments/${stegaClean(department.slug)}`}
              className="block h-full rounded-2xl border border-zinc-200 p-6 transition hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
            >
              <h2 className="text-xl font-semibold">{department.name}</h2>
              {department.tagline && (
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">{department.tagline}</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
