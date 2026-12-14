import "server-only";
import { after } from "next/server";

type Confirmation =
  | { kind: "application_received"; key: string; cycleId: string }
  | { kind: "withdrawal_confirmed"; key: string };

/** The RPC has already committed the outbox row. A failed wake-up must never
 * turn a successful application or withdrawal into a failed form submission. */
export function requestConfirmation(confirmation: Confirmation) {
  const secret = process.env.RECRUITING_DISPATCH_SECRET;
  const preview = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_GIT_COMMIT_REF === "feat/recruiting";
  if (!preview && process.env.VERCEL_ENV !== "production") return;
  if (!secret) {
    console.warn("Recruiting confirmation dispatch is not configured");
    return;
  }
  const origin = preview
    ? "https://membership-management-plattf-git-b343a0-tumblockchains-projects.vercel.app"
    : "https://plattform.tum-blockchain.com";

  after(async () => {
    try {
      const response = await fetch(origin + "/api/recruiting/confirmations", {
        method: "POST",
        headers: { Authorization: "Bearer " + secret, "Content-Type": "application/json" },
        body: JSON.stringify(confirmation),
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) console.warn("Recruiting confirmation deferred", response.status);
    } catch {
      console.warn("Could not reach recruiting confirmation service");
    }
  });
}
