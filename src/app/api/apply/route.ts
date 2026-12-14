export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 20;

import { NextResponse } from "next/server";
import { STATUS_FOR_ERROR, applyErrorMessage } from "@/service/applyMessages";
import { clientFingerprint, clientIp } from "@/service/clientFingerprint";
import {
  RecruitingUnavailableError,
  callRecruitingRpc,
  fetchRecruitingCycle,
} from "@/service/recruiting";
import { verifyTurnstile } from "@/service/turnstile";
import { isRecruitingMockEnabled, mockRecruitingCycle } from "@/service/recruitingMock";
import type { ApplyErrorCode, ApplyResponse } from "@/types/recruiting";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const KNOWN_ERRORS: readonly ApplyErrorCode[] = [
  "not_open",
  "deadline_passed",
  "duplicate_email",
  "invalid_field",
  "cv_missing",
  "rate_limited",
];

interface ApplyRequest {
  answers?: unknown;
  cv_path?: unknown;
  idempotency_key?: unknown;
  turnstile_token?: unknown;
}

type SubmitResult =
  | { ok: true; reference: string; cycle_id: string }
  | { ok: false; error: string; field?: string; reason?: string; cycle_id?: string };

/**
 * Submits an application: verifies Turnstile, then calls the platform's
 * `recruiting_submit_application` (which checks the window, every answer, the
 * uploaded CV and duplicates). Answers are never logged.
 */
export const POST = async (request: Request): Promise<NextResponse<ApplyResponse>> => {
  const fail = (error: ApplyErrorCode, message: string, extra: { field?: string; reason?: string } = {}) =>
    NextResponse.json<ApplyResponse>({ ok: false, error, message, ...extra }, { status: STATUS_FOR_ERROR[error] });

  let body: ApplyRequest;
  try {
    body = await request.json();
  } catch {
    return fail("invalid_request", applyErrorMessage("invalid_request"));
  }

  const { answers, cv_path: cvPath, idempotency_key: idempotencyKey } = body;
  if (
    !answers ||
    typeof answers !== "object" ||
    Array.isArray(answers) ||
    (cvPath !== null && typeof cvPath !== "string") ||
    typeof idempotencyKey !== "string" ||
    !UUID_PATTERN.test(idempotencyKey)
  ) {
    return fail("invalid_request", applyErrorMessage("invalid_request"));
  }

  // Preview mock: accept without Turnstile and without touching the database.
  if (isRecruitingMockEnabled()) {
    const reference = `PREVIEW-${idempotencyKey.slice(0, 5).toUpperCase()}`;
    return NextResponse.json<ApplyResponse>({ ok: true, reference, cycleId: mockRecruitingCycle().id });
  }

  const turnstile = await verifyTurnstile(body.turnstile_token, {
    remoteIp: clientIp(request),
    idempotencyKey,
  });
  if (turnstile === "not_configured") return fail("unavailable", applyErrorMessage("unavailable"));
  if (turnstile === "failed") return fail("turnstile_failed", applyErrorMessage("turnstile_failed"));

  let result: SubmitResult;
  try {
    result = await callRecruitingRpc<SubmitResult>("recruiting_submit_application", {
      p_payload: answers,
      p_cv_path: cvPath,
      p_client_fingerprint: clientFingerprint(request),
      p_idempotency_key: idempotencyKey,
    });
  } catch (error) {
    console.error(
      "recruiting_submit_application failed:",
      error instanceof RecruitingUnavailableError ? error.message : String(error),
    );
    return fail("unavailable", applyErrorMessage("unavailable"));
  }

  if (result.ok) {
    return NextResponse.json<ApplyResponse>({ ok: true, reference: result.reference, cycleId: result.cycle_id });
  }

  const error = (KNOWN_ERRORS as readonly string[]).includes(result.error)
    ? (result.error as ApplyErrorCode)
    : "unavailable";
  if (error === "unavailable") console.error("recruiting_submit_application returned", result.error);

  // Names come from the cached cycle; only the error path needs them.
  const cycle = await fetchRecruitingCycle();
  const cycleName = cycle && (!result.cycle_id || result.cycle_id === cycle.id) ? cycle.name : null;
  return fail(
    error,
    applyErrorMessage(error, {
      cycleName,
      field: result.field,
      reason: result.reason,
      definition: cycle?.formDefinition,
    }),
    { field: result.field, reason: result.reason },
  );
};
