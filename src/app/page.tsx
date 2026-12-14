import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Inter_Tight } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { stegaClean } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { DEPARTMENTS_QUERY, type DepartmentListItem } from "@/sanity/lib/queries";

// The list of all departments, in the look the department designs share: near-black canvas,
// violet accents, bold tight headings, pill buttons and a violet footer.

const display = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-home-display" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-home-body" });

const COPY = {
  club: "TUM Blockchain Club",
  clubSite: { label: "tum-blockchain.com", href: "https://www.tum-blockchain.com" },
  kicker: "TUM Blockchain Club · Munich",
  title: "Departments",
  intro: "The teams that run the club. Each department has its own page: what it works on, its projects, its people and how to join.",
  count: (n: number) => `${String(n).padStart(2, "0")} ${n === 1 ? "department" : "departments"}`,
  open: "View department",
  organisation: "TUM Blockchain Club e.V.",
  address: ["Arcisstraße 21 (c/o AStA)", "80333 Munich, Germany"],
};

export const metadata: Metadata = {
  title: `${COPY.title} — ${COPY.club}`,
  description: COPY.intro,
};

const pad = (n: number) => String(n).padStart(2, "0");

export default async function Home() {
  const { data } = await sanityFetch({ query: DEPARTMENTS_QUERY });
  const departments = data as DepartmentListItem[];

  return (
    <div
      className={`${display.variable} ${body.variable} flex min-h-screen w-full flex-col bg-[#0a0a0b] text-zinc-100 antialiased [font-family:var(--font-home-body)]`}
    >
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex h-[76px] w-full max-w-5xl items-center justify-between gap-6 px-5 md:px-6">
          <span className="text-[17px] font-bold tracking-[-0.03em] text-white [font-family:var(--font-home-display)]">{COPY.club}</span>
          <a
            href={COPY.clubSite.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            {COPY.clubSite.label}
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </header>

      <main className="relative isolate flex-1 overflow-hidden">
        <div className="pointer-events-none absolute -top-56 right-[-12%] -z-10 h-[620px] w-[620px] rounded-full bg-violet-600/25 blur-[140px]" />

        <section className="mx-auto w-full max-w-5xl px-5 pb-14 pt-36 md:px-6 md:pb-20 md:pt-44">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-300">{COPY.kicker}</span>
          </div>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h1 className="text-[3.2rem] font-bold leading-[0.95] tracking-[-0.045em] text-white [font-family:var(--font-home-display)] md:text-[5.5rem]">
              {COPY.title}
              <span className="text-violet-400">.</span>
            </h1>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 md:pb-3">{COPY.count(departments.length)}</p>
          </div>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-400 md:text-[16.5px]">{COPY.intro}</p>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 pb-24 md:px-6 md:pb-32">
          <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
            {departments.map((department, i) => (
              <li key={department._id}>
                <Link
                  href={`/departments/${stegaClean(department.slug)}`}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-violet-400/60 hover:bg-white/[0.05] md:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold tracking-[0.14em] text-violet-400">{pad(i + 1)}</span>
                    <span className="h-px w-6 bg-white/20" />
                  </div>

                  <h2 className="mt-6 text-[1.5rem] font-bold leading-tight tracking-[-0.03em] text-white [font-family:var(--font-home-display)] md:text-[1.85rem]">
                    {department.name}
                  </h2>

                  {department.tagline ? (
                    <p className="mt-3 flex-1 text-[14px] leading-relaxed text-zinc-400">{department.tagline}</p>
                  ) : (
                    <span className="flex-1" />
                  )}

                  <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-300 group-hover:bg-violet-500">
                    {COPY.open}
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="w-full bg-violet-700">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-6 md:py-16">
          <div>
            <p className="text-[1.6rem] font-bold leading-tight tracking-[-0.03em] text-white [font-family:var(--font-home-display)] md:text-[2.2rem]">
              {COPY.organisation}
            </p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-white/80">
              {COPY.address.map((line, i) => (
                <span key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
          </div>
          <p className="text-[12px] text-white/75">
            © {new Date().getFullYear()} {COPY.club}
          </p>
        </div>
      </footer>
    </div>
  );
}
