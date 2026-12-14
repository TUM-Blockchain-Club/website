/**
 * Applicant-facing messages for every error code of
 * `recruiting_submit_application` (platform contracts §1, §2.3).
 */
import { CONTACT } from "@/content/site";
import type { ApplyErrorCode, RecruitingFormDefinition } from "@/types/recruiting";
import { deadlinePassedSentence, lowerFirst } from "@/util/recruitingCycle";

const REASONS: Record<string, string> = {
  required: "is required",
  type: "has an invalid value",
  too_long: "is too long",
  option: "has an option we do not know",
  range: "is out of range",
  format: "has an invalid format",
  consent: "must be accepted",
  too_large: "is larger than 5 MB",
};

export const STATUS_FOR_ERROR: Record<ApplyErrorCode, number> = {
  not_open: 400,
  deadline_passed: 400,
  duplicate_email: 409,
  invalid_field: 400,
  cv_missing: 400,
  rate_limited: 429,
  turnstile_failed: 400,
  invalid_request: 400,
  unavailable: 503,
};

export const applyErrorMessage = (
  error: ApplyErrorCode,
  context: {
    cycleName?: string | null;
    field?: string;
    reason?: string;
    definition?: RecruitingFormDefinition | null;
  } = {},
): string => {
  switch (error) {
    case "duplicate_email":
      return `You have already applied with this email; write to ${CONTACT.recruiting} if you need to change something.`;
    case "deadline_passed":
      return `${deadlinePassedSentence(context.cycleName ?? null)} Your application was not stored.`;
    case "not_open":
      return context.cycleName
        ? `Applications for the ${lowerFirst(context.cycleName)} are not open yet. Your application was not stored.`
        : "Applications are not open right now. Your application was not stored.";
    case "invalid_field": {
      if (context.field === "cv") {
        return context.reason === "too_large"
          ? "Your CV is larger than 5 MB. Please upload a smaller file."
          : "Your CV must be a PDF or DOCX file. Please choose it again.";
      }
      const label = context.definition?.fields.find((f) => f.key === context.field)?.label;
      const reason = REASONS[context.reason ?? ""] ?? "is invalid";
      return label ? `“${label}” ${reason}.` : "One of your answers is invalid. Please check the form.";
    }
    case "cv_missing":
      return context.reason === "already_used"
        ? "This CV upload was already used. Please choose your CV again and resubmit."
        : "We could not find your uploaded CV. Please choose the file again and resubmit.";
    case "rate_limited":
      return "Too many attempts from your network. Please wait 10 minutes and try again.";
    case "turnstile_failed":
      return "Verification failed or expired. Please wait a moment and submit again.";
    case "invalid_request":
      return "Your application could not be read. Please reload the page and try again.";
    case "unavailable":
    default:
      return `We cannot accept applications right now. Please try again in a few minutes or write to ${CONTACT.recruiting}.`;
  }
};
