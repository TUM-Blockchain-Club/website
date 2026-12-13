import { createHash } from "crypto";

/** The client's IP as Vercel (or another proxy) reports it. */
export const clientIp = (request: Request): string | null => {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || null;
};

let warned = false;

/**
 * sha256(IP + RECRUITING_FINGERPRINT_SALT): stable per client for the
 * platform's rate limit (5 submissions per 10 minutes), without storing the IP.
 */
export const clientFingerprint = (request: Request): string => {
  let salt = process.env.RECRUITING_FINGERPRINT_SALT?.trim();
  if (!salt) {
    if (!warned) {
      console.warn("RECRUITING_FINGERPRINT_SALT is not set; falling back to TURNSTILE_SECRET_KEY as salt.");
      warned = true;
    }
    salt = process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";
  }
  return createHash("sha256")
    .update(`${clientIp(request) ?? "unknown"}|${salt}`)
    .digest("hex");
};
