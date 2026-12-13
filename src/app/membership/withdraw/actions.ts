"use server";

import { RecruitingUnavailableError, withdrawApplication } from "@/service/recruiting";

export type WithdrawState =
  | { status: "idle" }
  | { status: "withdrawn" | "decided" | "invalid" | "error" };

/** The only place an application is withdrawn: the button's POST, never a GET. */
export async function withdrawAction(_previous: WithdrawState, formData: FormData): Promise<WithdrawState> {
  const token = formData.get("token");
  if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) return { status: "invalid" };
  try {
    const result = await withdrawApplication(token);
    return { status: result.status };
  } catch (error) {
    console.error(
      "recruiting_withdraw_application failed:",
      error instanceof RecruitingUnavailableError ? error.message : String(error),
    );
    return { status: "error" };
  }
}
