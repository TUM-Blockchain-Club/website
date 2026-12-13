"use client";

import Link from "next/link";
import classNames from "classnames";
import { Button } from "@/components/button";
import { APPLY_PATH } from "@/content/site";
import { useRecruitingPhase } from "@/components/recruiting/useRecruitingPhase";
import type { PublicCycle } from "@/types/recruiting";
import { closedSentence, formatDateTime, lowerFirst, upcomingSentence } from "@/util/recruitingCycle";

const NEWSLETTER_ID = "newsletter";

/** Scrolls to the footer newsletter form and puts the cursor in its email field. */
const focusNewsletter = () => {
  const form = document.getElementById(NEWSLETTER_ID);
  if (!form) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  form.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
};

export interface ApplicationStatusProps {
  /** Live cycle from the platform; null shows the closed fallback from src/content/site.ts. */
  cycle: PublicCycle | null;
  className?: string;
  /** Hide the "Apply now" button while open (e.g. on the form page itself). */
  hideApplyButton?: boolean;
}

/**
 * Apply button and deadline while applications are open; the opening date
 * before; otherwise when the next intake is and a way to get notified.
 * Switches at the exact minute from the cycle's dates.
 */
export const ApplicationStatus = ({ cycle, className, hideApplyButton = false }: ApplicationStatusProps) => {
  const phase = useRecruitingPhase(cycle);

  if (cycle && phase === "open") {
    return (
      <div
        className={classNames("flex flex-col items-center gap-3", className)}
        data-recruiting-phase="open"
        data-closes-at={cycle.closesAt}
      >
        {!hideApplyButton && (
          <Button asChild buttonType="cta" className="min-h-11 px-8 text-xl">
            <Link href={APPLY_PATH}>Apply now</Link>
          </Button>
        )}
        <p className="max-w-xl text-center font-body text-white/90">
          Applications for the {lowerFirst(cycle.name)} close on{" "}
          <strong className="font-semibold text-white">{formatDateTime(cycle.closesAt)}</strong>.
        </p>
      </div>
    );
  }

  return (
    <div
      className={classNames("flex flex-col items-center gap-4", className)}
      data-recruiting-phase={cycle && phase === "upcoming" ? "upcoming" : "closed"}
      data-opens-at={cycle?.opensAt}
    >
      <p className="max-w-xl text-center font-body text-white/90">
        {cycle && phase === "upcoming" ? upcomingSentence(cycle) : closedSentence(cycle)}
      </p>
      <Button asChild buttonType="cta" className="min-h-11 px-8">
        <Link
          href={`#${NEWSLETTER_ID}`}
          onClick={(event) => {
            event.preventDefault();
            focusNewsletter();
          }}
        >
          Get notified
        </Link>
      </Button>
    </div>
  );
};
