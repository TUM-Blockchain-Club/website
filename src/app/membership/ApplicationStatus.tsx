"use client";

import Link from "next/link";
import classNames from "classnames";
import { Button } from "@/components/button";
import { isRecruitingOpen, recruiting } from "@/content/site";

const NEWSLETTER_ID = "newsletter";

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** Scrolls to the footer newsletter form and puts the cursor in its email field. */
const focusNewsletter = () => {
  const form = document.getElementById(NEWSLETTER_ID);
  if (!form) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  form.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
};

export interface ApplicationStatusProps {
  className?: string;
}

/**
 * Apply button while applications are open; otherwise when the next intake
 * is and a way to get notified. Driven by `recruiting` in src/content/site.ts.
 */
export const ApplicationStatus = ({ className }: ApplicationStatusProps) => {
  if (isRecruitingOpen() && recruiting.applyUrl) {
    return (
      <div className={classNames("flex flex-col items-center gap-3", className)}>
        <Button asChild buttonType="cta" className="min-h-11 px-8 text-xl">
          <a href={recruiting.applyUrl} target="_blank" rel="noopener noreferrer">
            Apply now
          </a>
        </Button>
      </div>
    );
  }

  return (
    <div className={classNames("flex flex-col items-center gap-4", className)}>
      <p className="max-w-xl text-center font-body text-white/90">
        Applications for the {recruiting.currentIntake} are closed. The next intake is the{" "}
        {lowerFirst(recruiting.nextIntake)}; applications usually open in {recruiting.usuallyOpens}.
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
