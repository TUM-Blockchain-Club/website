import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { ApplicationForm } from "@/components/application_form";
import { BRAND_NAME } from "@/content/site";
import { fetchRecruitingCycle, toPublicCycle } from "@/service/recruiting";
import { ApplicationStatus } from "../ApplicationStatus";

// The cycle (dates and form definition) is cached for 60 seconds.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Apply",
  description: `Apply to become a member of ${BRAND_NAME}.`,
};

export default async function ApplyPage() {
  const cycle = await fetchRecruitingCycle();
  const definition = cycle?.formDefinition ?? null;

  return (
    <Container asChild className="pt-[160px] lg:pt-[200px] text-foreground">
      <section className="flex flex-col gap-10" aria-labelledby="apply-heading">
        <div className="flex flex-col gap-3 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-accent brightness-150">
            Membership
          </p>
          <h1 id="apply-heading" className="font-heading text-4xl font-bold leading-tight lg:text-[56px]">
            {definition?.title ?? `Apply to ${BRAND_NAME}`}
          </h1>
          {cycle && <p className="font-body text-lg text-white/90">{cycle.name}</p>}
        </div>
        {cycle && definition ? (
          <ApplicationForm cycle={cycle} definition={definition} />
        ) : (
          // Platform unreachable or no cycle: the closed fallback from src/content/site.ts.
          <div className="flex flex-col items-center gap-6 py-8">
            <ApplicationStatus cycle={toPublicCycle(cycle)} />
            <Link href="/membership" className="font-body text-white underline underline-offset-2">
              Back to Membership
            </Link>
          </div>
        )}
      </section>
    </Container>
  );
}
