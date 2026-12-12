"use client";

import classNames from "classnames";
import { Loader2 } from "lucide-react";
import React from "react";
import { LINKS } from "@/content/site";

type Status = "idle" | "pending" | "success" | "error";

export interface NewsletterSignupProps {
  /**
   * `inline`: one row with a label above, no card (hero).
   * `band`: title and description on the left, form on the right from `md` up (footer).
   */
  variant: "inline" | "band";
  /** Sent to the API so signups can be attributed to a placement. */
  source?: string;
  /** id of the wrapper, e.g. to scroll to the form. */
  id?: string;
  className?: string;
}

const TITLE = "Club newsletter";
const DESCRIPTION = "Events, opportunities and club news, about once a month.";
const SUCCESS = "Check your inbox to confirm your subscription.";
const FALLBACK_ERROR = "Could not subscribe right now. Please try again later.";

export function NewsletterSignup({ variant, source, id, className }: NewsletterSignupProps) {
  const fieldId = React.useId();
  const emailId = `${fieldId}-email`;
  const honeypotId = `${fieldId}-website`;
  const titleId = `${fieldId}-title`;

  const [email, setEmail] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "pending") return;

    setStatus("pending");
    setError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: source ?? (variant === "inline" ? "website-hero" : "website-footer"),
          website,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setError(result.error || FALLBACK_ERROR);
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setError(FALLBACK_ERROR);
    }
  };

  const pending = status === "pending";

  const form = (
    <form className="flex w-full flex-col gap-2" onSubmit={handleSubmit} aria-labelledby={titleId}>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={honeypotId}>Website</label>
        <input
          id={honeypotId}
          name="website"
          tabIndex={-1}
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="flex w-full flex-col gap-2 sm:flex-row">
        <label htmlFor={emailId} className="sr-only">
          Email address
        </label>
        <input
          id={emailId}
          className={classNames(
            "min-h-11 min-w-0 flex-1 rounded-lg border bg-white/10 px-4 py-2 font-body text-base text-white placeholder:text-white/50",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
            status === "error" ? "border-red-300" : "border-white/30",
          )}
          type="email"
          name="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error" || status === "success") setStatus("idle");
          }}
          required
          autoComplete="email"
          aria-invalid={status === "error" || undefined}
          aria-describedby={`${fieldId}-feedback`}
        />
        <button
          type="submit"
          disabled={pending}
          className={classNames(
            "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-2 font-body text-base font-bold",
            "bg-white text-accent transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-70",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
          )}
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />}
          {pending ? "Subscribing..." : "Subscribe"}
        </button>
      </div>
      <div id={`${fieldId}-feedback`} className="min-h-5 font-body text-sm">
        <p role="status" className="text-emerald-300">
          {status === "success" ? SUCCESS : ""}
        </p>
        <p role="alert" className="text-red-200">
          {status === "error" ? error : ""}
        </p>
      </div>
      <p className="font-body text-xs text-white/70">
        By subscribing you agree to our{" "}
        <a
          href={LINKS.privacyPolicy}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-white"
        >
          Privacy Policy
        </a>
        . You can unsubscribe at any time.
      </p>
    </form>
  );

  if (variant === "band") {
    return (
      <section
        id={id}
        className={classNames("grid gap-4 md:grid-cols-[1fr_minmax(0,28rem)] md:items-start md:gap-10", className)}
      >
        <div className="flex flex-col gap-1">
          <h2 id={titleId} className="font-heading text-xl font-bold text-white">
            {TITLE}
          </h2>
          <p className="font-body text-sm text-white/80">{DESCRIPTION}</p>
        </div>
        {form}
      </section>
    );
  }

  return (
    <div id={id} className={classNames("flex w-full flex-col gap-2", className)}>
      <div className="flex flex-col gap-0.5">
        <h2 id={titleId} className="font-heading text-base font-bold text-white">
          {TITLE}
        </h2>
        <p className="font-body text-sm text-white/80">{DESCRIPTION}</p>
      </div>
      {form}
    </div>
  );
}
