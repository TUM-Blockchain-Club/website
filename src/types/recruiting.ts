/**
 * Recruiting types shared by the server (src/service/recruiting.ts, /api/apply)
 * and the browser. They mirror the membership platform's contract
 * (docs/recruiting/contracts.md §2 and §5 in the platform repo).
 */

/** Phase as the platform computes it (view `recruiting_public_cycle`). */
export type RecruitingCyclePhase = "upcoming" | "open" | "screening" | "closed";

/** What the website shows: screening counts as closed for applicants. */
export type WebsitePhase = "upcoming" | "open" | "closed";

export type RecruitingFieldType =
  | "short_text"
  | "long_text"
  | "email"
  | "url"
  | "select"
  | "yes_no"
  | "checkbox"
  | "number"
  | "rating_group"
  | "file"
  | "consent";

export interface RecruitingFormOption {
  value: string;
  label: string;
}

export interface RecruitingFormField {
  key: string;
  step: string;
  label: string;
  help: string | null;
  type: RecruitingFieldType;
  required: boolean;
  maps_to?: string;
  options?: RecruitingFormOption[];
  suggestions?: string[];
  min?: number;
  max?: number;
  maxLength?: number;
  showIf?: { field: string; equals: string | boolean | number };
  placeholder?: string;
  checkboxLabel?: string;
  accept?: string;
  maxBytes?: number;
}

export interface RecruitingFormStep {
  key: string;
  title: string;
}

export interface RecruitingFormDefinition {
  version: number;
  title: string;
  steps: RecruitingFormStep[];
  fields: RecruitingFormField[];
}

/** The cycle as the pop-up, buttons and texts need it (no form definition). */
export interface PublicCycle {
  id: string;
  name: string;
  /** ISO 8601 */
  opensAt: string;
  /** ISO 8601 */
  closesAt: string;
  /** Phase when the data was read; the browser recomputes it from the dates. */
  phase: RecruitingCyclePhase;
}

/** The cycle with the form definition, for /membership/apply. */
export interface RecruitingCycle extends PublicCycle {
  formVersion: number;
  formDefinition: RecruitingFormDefinition | null;
}

/** Error codes of `recruiting_submit_application` (contracts §1, §2.3) plus the website's own. */
export type ApplyErrorCode =
  | "not_open"
  | "deadline_passed"
  | "duplicate_email"
  | "invalid_field"
  | "cv_missing"
  | "rate_limited"
  | "turnstile_failed"
  | "invalid_request"
  | "unavailable";

export type ApplyResponse =
  | { ok: true; reference: string; cycleId: string }
  | {
      ok: false;
      error: ApplyErrorCode;
      message: string;
      field?: string;
      reason?: string;
    };

export type CvUploadUrlResponse =
  | { ok: true; path: string; signedUrl: string }
  | { ok: false; error: ApplyErrorCode; message: string };
