"use client";

import classNames from "classnames";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useNewsletterSignup } from "./useNewsletterSignup";

interface NewsletterInlineProps {
  className?: string;
  label?: string;
  source?: string;
  successMessage?: string;
}

/**
 * Compact newsletter form: a label, then one email box with a submit arrow.
 * Matches the square, outlined CTA buttons so it can sit next to them.
 * Status messages appear under the box without moving the row.
 */
export function NewsletterInline({
  className,
  label = "Register for our newsletter",
  source = "website-hero",
  successMessage = "Check your inbox to confirm.",
}: NewsletterInlineProps) {
  const {
    emailId,
    honeypotId,
    messageId,
    email,
    setEmail,
    website,
    setWebsite,
    status,
    message,
    handleSubmit,
  } = useNewsletterSignup({ source, initialMessage: "", successMessage });

  return (
    <form
      className={classNames("relative flex flex-col gap-2", className)}
      onSubmit={handleSubmit}
    >
      <label
        className="text-center font-heading text-xs font-bold uppercase tracking-widest text-white/80 sm:text-start"
        htmlFor={emailId}
      >
        {label}
      </label>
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
          "flex h-11 border bg-white/5 backdrop-blur-sm transition-colors focus-within:border-white",
          status === "error" ? "border-red-400" : "border-white/50 hover:border-white/80",
        )}
      >
        <input
          id={emailId}
          className="min-w-0 flex-1 bg-transparent px-4 font-body text-base text-white outline-none placeholder:text-white/45"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          disabled={status === "loading"}
          autoComplete="email"
          aria-describedby={messageId}
          aria-invalid={status === "error" || undefined}
        />
        <button
          className="flex w-11 shrink-0 items-center justify-center bg-foreground text-background transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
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
      <p
        id={messageId}
        role="status"
        className={classNames(
          "font-body text-sm sm:absolute sm:left-0 sm:top-full sm:mt-2",
          status === "success" && "text-emerald-300",
          status === "error" && "text-red-300",
          status === "loading" && "text-white/70",
          status === "idle" && "sr-only",
        )}
      >
        {status === "success" && <Check className="mr-1.5 inline h-4 w-4 align-[-3px]" aria-hidden="true" />}
        {message}
      </p>
    </form>
  );
}
