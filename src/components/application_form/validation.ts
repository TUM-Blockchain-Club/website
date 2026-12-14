import { cvContentType, CV_MAX_BYTES } from "@/util/recruitingCv";
/**
 * Client-side checks that mirror the platform's `recruiting_prepare_application`
 * (supabase/recruiting.sql) and `lib/recruiting/validate.ts` rule for rule. The
 * database stays the final authority; this only gives applicants early feedback.
 */
import type { RecruitingFormDefinition, RecruitingFormField } from "@/types/recruiting";

export type RawAnswers = Record<string, unknown>;
export type Ratings = Record<string, number>;

export type FieldErrorReason =
  | "required"
  | "type"
  | "too_long"
  | "option"
  | "range"
  | "format"
  | "consent"
  | "too_large";

export interface FieldError {
  key: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https?:\/\/[^\s/]+\.\S+$/i;
const BARE_DOMAIN_PATTERN = /^[^\s/:]+\.[^\s]+$/;

/** Characters as Postgres `char_length` counts them (code points). */
export const charLength = (value: string) => [...value].length;

/** Adds `https://` to bare links like the database does. */
export const normalizeUrl = (value: string) => {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return BARE_DOMAIN_PATTERN.test(trimmed) ? `https://${trimmed}` : trimmed;
};

/** Whether a `showIf` field is shown for the current answers. */
export const isFieldVisible = (field: RecruitingFormField, answers: RawAnswers) =>
  !field.showIf || answers[field.showIf.field] === field.showIf.equals;

const isMissing = (value: unknown) =>
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "") ||
  (typeof value === "object" && !Array.isArray(value) && Object.keys(value as object).length === 0);

/** Value as sent to the API: numbers as integers when they parse, everything else unchanged. */
export const toPayloadValue = (field: RecruitingFormField, raw: unknown): unknown => {
  if (field.type === "number" && typeof raw === "string") {
    const text = raw.trim();
    if (text === "") return null;
    return /^-?\d+$/.test(text) ? Number(text) : text;
  }
  if (field.type === "checkbox" && raw === undefined) return false;
  return raw ?? null;
};

/** Returns why a field fails, or null. `file` fields are checked with `checkCvFile`. */
export const checkField = (field: RecruitingFormField, raw: unknown): FieldErrorReason | null => {
  const value = toPayloadValue(field, raw);
  if (field.type === "file") return null;
  if (field.type === "consent") return value === true || !field.required ? null : "consent";
  if (isMissing(value)) return field.required ? "required" : null;
  const tooLong = (text: string) => field.maxLength !== undefined && charLength(text) > field.maxLength;

  switch (field.type) {
    case "short_text":
    case "long_text":
      if (typeof value !== "string") return "type";
      return tooLong(value.trim()) ? "too_long" : null;
    case "email":
      if (typeof value !== "string") return "type";
      if (tooLong(value.trim())) return "too_long";
      return EMAIL_PATTERN.test(value.trim()) ? null : "format";
    case "url": {
      if (typeof value !== "string") return "type";
      const url = normalizeUrl(value);
      if (tooLong(url)) return "too_long";
      return URL_PATTERN.test(url) ? null : "format";
    }
    case "select":
      if (typeof value !== "string") return "type";
      return field.options?.some((option) => option.value === value.trim()) ? null : "option";
    case "yes_no":
    case "checkbox":
      return typeof value === "boolean" ? null : "type";
    case "number":
      if (typeof value !== "number" || !Number.isInteger(value)) return "type";
      if ((field.min !== undefined && value < field.min) || (field.max !== undefined && value > field.max)) {
        return "range";
      }
      return null;
    case "rating_group": {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return "type";
      const ratings = value as Record<string, unknown>;
      const keys = (field.options ?? []).map((option) => option.value);
      if (Object.keys(ratings).some((key) => !keys.includes(key))) return "option";
      for (const key of keys) {
        const rating = ratings[key];
        if (rating === undefined || rating === null) return "required";
        if (typeof rating !== "number" || !Number.isInteger(rating)) return "type";
        if ((field.min !== undefined && rating < field.min) || (field.max !== undefined && rating > field.max)) {
          return "range";
        }
      }
      return null;
    }
    default:
      return null;
  }
};

export const checkCvFile = (field: RecruitingFormField, file: File | null): FieldErrorReason | null => {
  if (!file) return field.required ? "required" : null;
  if (!cvContentType(file) || !file.size) return "format";
  if (file.size > Math.min(CV_MAX_BYTES, field.maxBytes ?? CV_MAX_BYTES)) return "too_large";
  return null;
};

const formatBytes = (bytes: number) => `${Math.round((bytes / 1024 / 1024) * 10) / 10} MB`;

/** Applicant-facing message for a field error. */
export const errorMessage = (field: RecruitingFormField, reason: FieldErrorReason, raw?: unknown): string => {
  const range =
    field.min !== undefined && field.max !== undefined ? ` between ${field.min} and ${field.max}` : "";
  switch (reason) {
    case "required":
      switch (field.type) {
        case "select":
          return "Select an option.";
        case "yes_no":
          return "Choose yes or no.";
        case "file":
          return "Upload your CV as a PDF or DOCX file.";
        case "rating_group": {
          const ratings = (raw ?? {}) as Ratings;
          const missing = (field.options ?? []).filter((o) => ratings[o.value] === undefined).map((o) => o.label);
          return missing.length > 0 ? `Rate every department. Missing: ${missing.join(", ")}.` : "Rate every department.";
        }
        default:
          return "This field is required.";
      }
    case "too_long":
      return `Use at most ${field.maxLength} characters.`;
    case "format":
      if (field.type === "email") return "Enter a valid email address, like name@example.com.";
      if (field.type === "url") return "Enter a valid link, like https://www.linkedin.com/in/your-name.";
      if (field.type === "file") return "Your CV must be a PDF or DOCX file.";
      return "The format is not valid.";
    case "range":
    case "type":
      if (field.type === "number" || field.type === "rating_group") return `Enter a whole number${range}.`;
      return "This answer is not valid.";
    case "option":
      return "Select one of the options.";
    case "consent":
      return "You need to accept the privacy policy to apply.";
    case "too_large":
      return `Your CV is larger than ${formatBytes(field.maxBytes ?? CV_MAX_BYTES)}. Please upload a smaller file.`;
  }
};

/** All errors of one step, in form order. */
export const validateStep = (
  definition: RecruitingFormDefinition,
  step: string,
  answers: RawAnswers,
  cvFile: File | null,
): FieldError[] => {
  const errors: FieldError[] = [];
  for (const field of definition.fields) {
    if (field.step !== step || !isFieldVisible(field, answers)) continue;
    const reason = field.type === "file" ? checkCvFile(field, cvFile) : checkField(field, answers[field.key]);
    if (reason) errors.push({ key: field.key, message: errorMessage(field, reason, answers[field.key]) });
  }
  return errors;
};

/** Answers keyed by field key for the API: visible, non-file fields only. */
export const buildPayload = (definition: RecruitingFormDefinition, answers: RawAnswers) => {
  const payload: Record<string, unknown> = {};
  for (const field of definition.fields) {
    if (field.type === "file" || !isFieldVisible(field, answers)) continue;
    payload[field.key] = toPayloadValue(field, answers[field.key]);
  }
  return payload;
};
