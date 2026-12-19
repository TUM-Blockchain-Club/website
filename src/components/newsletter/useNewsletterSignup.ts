"use client";

import React from "react";

export type NewsletterStatus = "idle" | "loading" | "success" | "error";

export interface UseNewsletterSignupOptions {
  /** Where the signup came from, stored with the subscriber in Mailgun. */
  source: string;
  initialMessage: string;
  successMessage: string;
}

/**
 * Form state and submit handler shared by every newsletter form. Posts to
 * /api/newsletter, which sends the double opt-in confirmation email.
 */
export function useNewsletterSignup({
  source,
  initialMessage,
  successMessage,
}: UseNewsletterSignupOptions) {
  // Unique ids, so the form can appear more than once on a page.
  const fieldId = React.useId();
  const [email, setEmailValue] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [status, setStatus] = React.useState<NewsletterStatus>("idle");
  const [message, setMessage] = React.useState(initialMessage);

  const setEmail = (value: string) => {
    setEmailValue(value);
    if (status !== "idle") {
      setStatus("idle");
      setMessage(initialMessage);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "loading") {
      return;
    }

    setStatus("loading");
    setMessage("Sending confirmation email...");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, source, website }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(result.error || "Could not subscribe right now.");
        return;
      }

      setStatus("success");
      setMessage(successMessage);
      setEmailValue("");
    } catch {
      setStatus("error");
      setMessage("Could not subscribe right now.");
    }
  };

  return {
    emailId: `${fieldId}-email`,
    honeypotId: `${fieldId}-website`,
    messageId: `${fieldId}-message`,
    email,
    setEmail,
    website,
    setWebsite,
    status,
    message,
    handleSubmit,
  };
}
