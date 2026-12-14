export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 10;

import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { STATUS_FOR_ERROR, applyErrorMessage } from "@/service/applyMessages";
import { fetchRecruitingCycleUncached, getSupabaseConfig, supabaseHeaders } from "@/service/recruiting";
import type { ApplyErrorCode, CvUploadUrlResponse } from "@/types/recruiting";
import { phaseAt } from "@/util/recruitingCycle";
import { MOCK_UPLOAD_URL, isRecruitingMockEnabled } from "@/service/recruitingMock";

const BUCKET = "recruiting-cvs";
const MAX_BYTES = 5 * 1024 * 1024;

const fail = (error: ApplyErrorCode, message: string) =>
  NextResponse.json<CvUploadUrlResponse>({ ok: false, error, message }, { status: STATUS_FOR_ERROR[error] });

/**
 * Creates a signed upload URL for `recruiting-cvs/incoming/<uuid>.pdf`. The
 * browser uploads the CV straight to Supabase Storage (a 5 MB file does not
 * fit through a Vercel function), then sends the path with the application.
 */
export const POST = async (request: Request): Promise<NextResponse> => {
  let body: { size?: unknown; type?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("invalid_request", applyErrorMessage("invalid_request"));
  }

  if (body.type !== "application/pdf") {
    return fail("invalid_field", applyErrorMessage("invalid_field", { field: "cv", reason: "format" }));
  }
  if (typeof body.size !== "number" || !Number.isInteger(body.size) || body.size <= 0) {
    return fail("invalid_request", applyErrorMessage("invalid_request"));
  }
  if (body.size > MAX_BYTES) {
    return fail("invalid_field", applyErrorMessage("invalid_field", { field: "cv", reason: "too_large" }));
  }

  // Refuse early when the window is not open (the submit RPC checks again).
  const cycle = await fetchRecruitingCycleUncached();
  const phase = phaseAt(cycle, Date.now());
  if (!cycle) return fail("unavailable", applyErrorMessage("unavailable"));
  if (phase === "closed") return fail("deadline_passed", applyErrorMessage("deadline_passed", { cycleName: cycle.name }));
  if (phase === "upcoming") return fail("not_open", applyErrorMessage("not_open", { cycleName: cycle.name }));

  // Preview mock: no storage involved; the browser skips the upload.
  if (isRecruitingMockEnabled()) {
    return NextResponse.json<CvUploadUrlResponse>({ ok: true, path: `incoming/${randomUUID()}.pdf`, signedUrl: MOCK_UPLOAD_URL });
  }

  const config = getSupabaseConfig();
  if (!config) return fail("unavailable", applyErrorMessage("unavailable"));

  const path = `incoming/${randomUUID()}.pdf`;
  try {
    const res = await fetch(`${config.baseUrl}/storage/v1/object/upload/sign/${BUCKET}/${path}`, {
      method: "POST",
      headers: supabaseHeaders(config),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { url?: string };
    if (typeof data.url !== "string") throw new Error("no url in response");
    return NextResponse.json<CvUploadUrlResponse>({
      ok: true,
      path,
      signedUrl: `${config.baseUrl}/storage/v1${data.url}`,
    });
  } catch (error) {
    console.error("Could not create a CV upload URL:", error instanceof Error ? error.message : String(error));
    return fail("unavailable", applyErrorMessage("unavailable"));
  }
};
