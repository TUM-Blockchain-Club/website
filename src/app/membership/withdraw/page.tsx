import type { Metadata } from "next";
import { Container } from "@/components/container";
import { RecruitingUnavailableError, previewWithdrawal, type WithdrawPreview } from "@/service/recruiting";
import { WithdrawForm } from "./WithdrawForm";
import { WithdrawMessage } from "./WithdrawMessage";

export const metadata: Metadata = {
  title: "Withdraw application",
  robots: { index: false, follow: false },
  // The token is in the URL: do not pass it on to other sites.
  referrer: "no-referrer",
};

/**
 * Opening the link from the confirmation email only shows a preview (safe for
 * email link scanners); the button's POST withdraws.
 */
export default async function WithdrawPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token: rawToken } = await searchParams;
  const token = typeof rawToken === "string" ? rawToken.trim().toLowerCase() : "";

  let preview: WithdrawPreview | "error";
  if (!/^[0-9a-f]{64}$/.test(token)) {
    preview = { ok: false, status: "invalid", cycle_name: null, first_name: null };
  } else {
    try {
      preview = await previewWithdrawal(token);
    } catch (error) {
      console.error(
        "recruiting_withdraw_preview failed:",
        error instanceof RecruitingUnavailableError ? error.message : String(error),
      );
      preview = "error";
    }
  }

  return (
    <Container asChild className="pt-[200px] text-foreground">
      <section className="flex flex-col items-center gap-8" aria-labelledby="withdraw-heading">
        <h1 id="withdraw-heading" className="text-center font-heading text-4xl font-bold leading-tight lg:text-5xl">
          Withdraw application
        </h1>
        {preview === "error" ? (
          <WithdrawMessage status="error" cycleName={null} />
        ) : preview.status === "active" ? (
          <WithdrawForm token={token} cycleName={preview.cycle_name ?? ""} firstName={preview.first_name} />
        ) : (
          <WithdrawMessage status={preview.status} cycleName={preview.cycle_name} />
        )}
      </section>
    </Container>
  );
}
