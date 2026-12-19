"use client";

import classNames from "classnames";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useNewsletterSignup } from "./useNewsletterSignup";

const heights = {
  sm: { box: "h-10", square: "w-10" },
  md: { box: "h-11", square: "w-11" },
  lg: { box: "h-12", square: "w-12" },
};

interface NewsletterInlineProps {
  className?: string;
  /** Accessible name of the email field; also shown when labelPlacement is visible. */
  label?: string;
  /**
   * above: small caps label over the box. inline: label left of the box.
   * hidden: label for screen readers only (put the text in the placeholder).
   */
  labelPlacement?: "above" | "inline" | "hidden";
  placeholder?: string;
  /** Text on the submit button. Without it the button is an arrow. */
  submitText?: string;
  size?: keyof typeof heights;
  source?: string;
  successMessage?: string;
}

/**
 * Compact newsletter form: one email box with a submit button, in the square
 * outlined style of the CTA buttons so it can sit next to them. Status
 * messages appear under the box without moving the row.
 */
export function NewsletterInline({
  className,
  label = "Register for our newsletter",
  labelPlacement = "above",
  placeholder = "you@example.com",
  submitText,
  size = "md",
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

  const statusIcon =
    status === "loading" ? (
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
    ) : status === "success" ? (
      <Check className="h-4 w-4" aria-hidden="true" />
    ) : submitText ? null : (
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    );

  return (
    <form
      className={classNames(
        "relative flex gap-2",
        labelPlacement === "inline" ? "flex-col sm:flex-row sm:items-center sm:gap-4" : "flex-col",
        className,
      )}
      onSubmit={handleSubmit}
    >
      <label
        className={classNames(
          labelPlacement === "hidden"
            ? "sr-only"
            : labelPlacement === "inline"
              ? "shrink-0 text-center font-body text-sm text-white/70 sm:text-start"
              : "text-center font-heading text-xs font-bold uppercase tracking-widest text-white/80 sm:text-start",
        )}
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
          "flex min-w-0 border bg-white/5 backdrop-blur-sm transition-colors focus-within:border-white",
          heights[size].box,
          labelPlacement === "inline" && "sm:flex-1",
          status === "error" ? "border-red-400" : "border-white/50 hover:border-white/80",
        )}
      >
        <input
          id={emailId}
          className="min-w-0 flex-1 bg-transparent px-4 font-body text-base text-white outline-none placeholder:text-white/55"
          type="email"
          name="email"
          placeholder={placeholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          disabled={status === "loading"}
          autoComplete="email"
          aria-describedby={messageId}
          aria-invalid={status === "error" || undefined}
        />
        <button
          className={classNames(
            "flex shrink-0 items-center justify-center gap-2 bg-foreground font-bold text-background transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60",
            submitText ? "px-4 text-sm" : heights[size].square,
          )}
          type="submit"
          disabled={status === "loading"}
          aria-label={submitText ? undefined : "Subscribe to newsletter"}
        >
          {statusIcon}
          {submitText && status !== "loading" && status !== "success" && submitText}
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
