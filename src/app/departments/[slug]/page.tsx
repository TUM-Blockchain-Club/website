import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stegaClean, type PortableTextBlock } from "next-sanity";
import { RichText } from "@/components/RichText";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { DEPARTMENT_QUERY, type Department, type TeamMember } from "@/sanity/lib/queries";
import { findDesignPage } from "@/designs";

export async function generateMetadata({ params }: PageProps<"/departments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await sanityFetch({ query: DEPARTMENT_QUERY, params: { slug }, stega: false });
  const department = data as Department | null;
  if (!department) return {};
  const design = findDesignPage(slug, department, "");
  if (design) return { title: design.page.title, description: design.page.description };
  return { title: department.name, description: department.tagline };
}

export default async function DepartmentPage({ params }: PageProps<"/departments/[slug]">) {
  const { slug } = await params;
  const { data } = await sanityFetch({ query: DEPARTMENT_QUERY, params: { slug } });
  const department = data as Department | null;

  if (!department) notFound();

  // Departments with their own design (see src/designs) render it; the rest use the default page below.
  const design = findDesignPage(slug, department, "");
  if (design) return design.element;

  const people: TeamMember[] = [department.team?.head, ...(department.team?.members ?? [])].filter(
    (person): person is TeamMember => !!person?.fullName,
  );

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-8 sm:py-16">
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
        ← All departments
      </Link>

      <header className="mt-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{department.name}</h1>
        {department.tagline && (
          <p className="mt-4 text-xl text-zinc-600 dark:text-zinc-400">{department.tagline}</p>
        )}
      </header>

      {department.coverImage?.asset && (
        <img
          src={urlFor(department.coverImage).width(1600).height(700).url()}
          alt={department.coverImage.alt ?? ""}
          className="mt-10 aspect-[16/7] w-full rounded-2xl object-cover"
        />
      )}

      {department.whatWeDo && (
        <Section title="What We Do">
          <p className="whitespace-pre-line text-lg leading-relaxed">{department.whatWeDo}</p>
        </Section>
      )}

      {!!department.projects?.length && (
        <Section title="Featured Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {department.projects.map((project) => (
              <article
                key={project._key}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800"
              >
                {project.image?.asset && (
                  <img
                    src={urlFor(project.image).width(800).height(450).url()}
                    alt={project.image.alt ?? ""}
                    className="aspect-video w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  {project.result && (
                    <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {project.result}
                    </p>
                  )}
                  {project.description && (
                    <div className="mt-4 text-zinc-700 dark:text-zinc-300">
                      <RichText value={project.description} />
                    </div>
                  )}
                  {project.publicLink && (
                    <a
                      href={stegaClean(project.publicLink)}
                      className="mt-auto pt-4 text-sm font-medium underline underline-offset-2"
                    >
                      Learn more →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {!!people.length && (
        <Section title="Team">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((person, index) => (
              <li key={person._key ?? "head"} className="flex items-center gap-4">
                {person.photo?.asset ? (
                  <img
                    src={urlFor(person.photo).width(160).height(160).url()}
                    alt=""
                    className="size-14 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-14 items-center justify-center rounded-full bg-zinc-200 text-lg font-semibold dark:bg-zinc-800">
                    {stegaClean(person.fullName)?.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-medium">{person.fullName}</p>
                  {(person.role || (index === 0 && department.team?.head)) && (
                    <p className="text-sm text-zinc-500">{person.role || "Department Head"}</p>
                  )}
                  {person.email && (
                    <a href={`mailto:${stegaClean(person.email)}`} className="text-sm text-zinc-500 underline">
                      {person.email}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <TagList title="Partners" items={department.partners} />
      <RichTextSection title="Hackathons" value={department.hackathons} />
      <RichTextSection title="More Things We Build and Run" value={department.moreWeBuild} />
      <RichTextSection title="Tech Stack" value={department.techStack} />
      <TagList title="Tools We Use" items={department.tools} />
      <RichTextSection title="How We Work" value={department.howWeWork} />
      <TextSection title="What's Next" value={department.whatsNext} />
      <TextSection title="How to Join" value={department.howToJoin} />

      {department.contactEmail && (
        <Section title="Contact">
          <a href={`mailto:${stegaClean(department.contactEmail)}`} className="text-lg underline underline-offset-2">
            {department.contactEmail}
          </a>
        </Section>
      )}
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function TextSection({ title, value }: { title: string; value?: string }) {
  if (!value) return null;
  return (
    <Section title={title}>
      <p className="whitespace-pre-line text-lg leading-relaxed">{value}</p>
    </Section>
  );
}

function RichTextSection({ title, value }: { title: string; value?: PortableTextBlock[] }) {
  if (!value?.length) return null;
  return (
    <Section title={title}>
      <div className="text-lg leading-relaxed">
        <RichText value={value} />
      </div>
    </Section>
  );
}

function TagList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <Section title={title}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <li key={index} className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm dark:bg-zinc-800">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
