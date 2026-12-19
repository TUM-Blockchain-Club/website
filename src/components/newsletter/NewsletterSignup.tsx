"use client";

import classNames from "classnames";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useNewsletterSignup } from "./useNewsletterSignup";

interface NewsletterSignupProps {
  className?: string;
  /** id of the form, e.g. for links that scroll to it. */
  id?: string;
  label?: string;
  initialMessage?: string;
  source?: string;
  successMessage?: string;
}

export function NewsletterSignup({
  className,
  id,
  label = "Newsletter",
  initialMessage = "Get club updates, events, and opportunities in your inbox.",
  source = "website-footer",
  successMessage = "Successfully sent email.",
}: NewsletterSignupProps) {
  const {
    emailId,
    honeypotId,
    email,
    setEmail,
    website,
    setWebsite,
    status,
    message,
    handleSubmit,
  } = useNewsletterSignup({ source, initialMessage, successMessage });

  return (
    <form
      id={id}
      className={classNames("flex flex-col gap-3", className)}
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-1">
        <label
          className="font-heading text-sm font-bold uppercase text-white"
          htmlFor={emailId}
        >
          {label}
        </label>
        <p
          className="min-h-5 font-body text-sm text-white/80"
          role="status"
        >
          {status === "success" ? (
            <span className="inline-flex items-center gap-2 text-emerald-300">
              <Check className="h-4 w-4" aria-hidden="true" />
              {message}
            </span>
          ) : (
            message
          )}
        </p>
      </div>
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
      <div
        className={classNames(
          "flex min-h-12 overflow-hidden rounded-xl border bg-white/10",
          status === "error" ? "border-red-300" : "border-white/25",
        )}
      >
        <input
          id={emailId}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 font-body text-sm text-white outline-none placeholder:text-white/45"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          disabled={status === "loading"}
          autoComplete="email"
        />
        <button
          className="flex w-12 shrink-0 items-center justify-center bg-white text-accent transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={status === "loading"}
          aria-label="Subscribe to newsletter"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : status === "success" ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}
