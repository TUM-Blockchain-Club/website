/**
 * Mock recruiting cycle for Vercel preview deployments (server only).
 *
 * Previews share the production database, which may have no open cycle, so the
 * recruiting UI would only ever show its closed state there. With the mock on,
 * the site shows an open "Summer semester 2027" cycle (opened yesterday, closes
 * in 14 days) with the platform's form version 2, and submissions return a fake
 * reference without writing anything to the database.
 *
 * On by default for preview deployments (VERCEL_ENV=preview); set
 * RECRUITING_MOCK_CYCLE=false to turn it off there, or =true to use it locally.
 * Never active in production.
 */
import type { RecruitingCycle, RecruitingFormDefinition } from "@/types/recruiting";
import mockForm from "./recruitingMockForm.json";

const DAY_MS = 24 * 60 * 60 * 1000;

export const isRecruitingMockEnabled = (): boolean => {
  if (process.env.VERCEL_ENV === "production") return false;
  const flag = process.env.RECRUITING_MOCK_CYCLE?.trim().toLowerCase();
  if (flag === "true") return true;
  if (flag === "false") return false;
  return process.env.VERCEL_ENV === "preview";
};

export const mockRecruitingCycle = (now = Date.now()): RecruitingCycle => ({
  id: "sose-2027",
  name: "Summer semester 2027",
  opensAt: new Date(now - DAY_MS).toISOString(),
  closesAt: new Date(now + 14 * DAY_MS).toISOString(),
  phase: "open",
  formVersion: mockForm.version,
  formDefinition: mockForm as unknown as RecruitingFormDefinition,
});

/** Storage path prefix that tells the browser to skip the real upload. */
export const MOCK_UPLOAD_URL = "mock:upload";
