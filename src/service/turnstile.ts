/**
 * Server-side Cloudflare Turnstile verification.
 * TURNSTILE_SECRET_KEY: secret key (test keys: 1x0000000000000000000000000000000AA
 * always passes, 2x0000000000000000000000000000000AA always fails).
 * TURNSTILE_VERIFY_URL: siteverify endpoint (default Cloudflare; tests may point it at a fake).
 */
const DEFAULT_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type TurnstileResult = "passed" | "failed" | "not_configured";

export const verifyTurnstile = async (
  token: unknown,
  options: { remoteIp?: string | null; idempotencyKey?: string } = {},
): Promise<TurnstileResult> => {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    if (process.env.NODE_ENV === "development") {
      console.warn("TURNSTILE_SECRET_KEY is not set; skipping the spam check in development.");
      return "passed";
    }
    console.error("TURNSTILE_SECRET_KEY is not set; refusing applications.");
    return "not_configured";
  }
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return "failed";

  const body = new URLSearchParams({ secret, response: token });
  if (options.remoteIp) body.set("remoteip", options.remoteIp);
  if (options.idempotencyKey) body.set("idempotency_key", options.idempotencyKey);

  try {
    const res = await fetch(process.env.TURNSTILE_VERIFY_URL?.trim() || DEFAULT_VERIFY_URL, {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const result = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (result.success === true) return "passed";
    console.warn("Turnstile verification failed:", result["error-codes"]?.join(", ") || `HTTP ${res.status}`);
    return "failed";
  } catch (error) {
    console.error("Turnstile verification unavailable:", error instanceof Error ? error.message : String(error));
    return "failed";
  }
};
