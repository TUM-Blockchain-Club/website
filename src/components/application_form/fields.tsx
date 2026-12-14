"use client";

import classNames from "classnames";
import { CV_ACCEPT } from "@/util/recruitingCv";
import { LINKS } from "@/content/site";
import type { RecruitingFormField } from "@/types/recruiting";
import { charLength, type Ratings } from "./validation";

export const fieldId = (key: string) => `field-${key}`;
const errorId = (key: string) => `${fieldId(key)}-error`;
const helpId = (key: string) => `${fieldId(key)}-help`;
const countId = (key: string) => `${fieldId(key)}-count`;

const inputClass = (invalid: boolean) =>
  classNames(
    "w-full rounded-xl border bg-white/10 px-4 py-3 font-body text-base text-white placeholder:text-white/45",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300",
    invalid ? "border-red-300" : "border-white/25",
  );

const labelClass = "font-heading text-base font-bold text-white";

// Pill radios: the native input stays focusable for keyboard and screen readers.
const pillClass = classNames(
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl border border-white/25 px-4 font-body text-white transition-colors",
  "hover:bg-white/10 peer-checked:border-white peer-checked:bg-white peer-checked:font-bold peer-checked:text-black",
  "peer-focus-visible:ring-2 peer-focus-visible:ring-violet-300 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
);

const formatBytes = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export interface FieldProps {
  field: RecruitingFormField;
  value: unknown;
  error?: string;
  onChange: (value: unknown) => void;
  cvFile: File | null;
  onCvFile: (file: File | null) => void;
}

const FieldMeta = ({ field, error }: { field: RecruitingFormField; error?: string }) => (
  <>
    {field.help && (
      <p id={helpId(field.key)} className="font-body text-sm text-white/70">
        {field.help}
      </p>
    )}
    {error && (
      <p id={errorId(field.key)} className="font-body text-sm font-semibold text-red-300">
        <span className="sr-only">Error: </span>
        {error}
      </p>
    )}
  </>
);

const Optional = ({ field }: { field: RecruitingFormField }) =>
  field.required ? null : <span className="ml-2 font-body text-sm font-normal text-white/60">(optional)</span>;

const describedBy = (field: RecruitingFormField, error?: string, extra?: string) =>
  [field.help ? helpId(field.key) : null, extra ?? null, error ? errorId(field.key) : null]
    .filter(Boolean)
    .join(" ") || undefined;

/** One form field, rendered from its definition. */
export const Field = ({ field, value, error, onChange, cvFile, onCvFile }: FieldProps) => {
  const id = fieldId(field.key);
  const invalid = Boolean(error);

  switch (field.type) {
    case "short_text":
    case "email":
    case "url":
    case "number": {
      const listId = field.suggestions?.length ? `${id}-suggestions` : undefined;
      const autoComplete =
        field.type === "email" ? "email" : field.key === "full_name" ? "name" : field.type === "url" ? "url" : "off";
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={id} className={labelClass}>
            {field.label}
            <Optional field={field} />
          </label>
          <FieldMeta field={field} error={error} />
          <input
            id={id}
            name={field.key}
            className={classNames(inputClass(invalid), field.type === "number" && "max-w-40")}
            type={field.type === "short_text" ? "text" : field.type === "number" ? "number" : field.type}
            inputMode={field.type === "number" ? "numeric" : undefined}
            min={field.type === "number" ? field.min : undefined}
            max={field.type === "number" ? field.max : undefined}
            step={field.type === "number" ? 1 : undefined}
            maxLength={field.maxLength}
            placeholder={field.placeholder}
            list={listId}
            autoComplete={autoComplete}
            required={field.required}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy(field, error)}
            value={typeof value === "string" ? value : value === undefined || value === null ? "" : String(value)}
            onChange={(event) => onChange(event.target.value)}
          />
          {listId && (
            <datalist id={listId}>
              {field.suggestions?.map((suggestion) => <option key={suggestion} value={suggestion} />)}
            </datalist>
          )}
        </div>
      );
    }

    case "long_text": {
      const text = typeof value === "string" ? value : "";
      const length = charLength(text);
      const nearLimit = field.maxLength !== undefined && length > field.maxLength * 0.9;
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={id} className={labelClass}>
            {field.label}
            <Optional field={field} />
          </label>
          <FieldMeta field={field} error={error} />
          <textarea
            id={id}
            name={field.key}
            rows={6}
            className={classNames(inputClass(invalid), "min-h-36 resize-y")}
            maxLength={field.maxLength}
            required={field.required}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy(field, error, field.maxLength ? countId(field.key) : undefined)}
            value={text}
            onChange={(event) => onChange(event.target.value)}
          />
          {field.maxLength !== undefined && (
            <p
              id={countId(field.key)}
              className={classNames("self-end font-body text-sm", nearLimit ? "text-amber-300" : "text-white/60")}
            >
              {length} / {field.maxLength} characters
            </p>
          )}
        </div>
      );
    }

    case "select":
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={id} className={labelClass}>
            {field.label}
            <Optional field={field} />
          </label>
          <FieldMeta field={field} error={error} />
          <select
            id={id}
            name={field.key}
            className={classNames(inputClass(invalid), "appearance-none [&>option]:bg-[#1d1b36]")}
            required={field.required}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy(field, error)}
            value={typeof value === "string" ? value : ""}
            onChange={(event) => onChange(event.target.value)}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='white' stroke-width='2'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 1rem center",
            }}
          >
            <option value="">Select…</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      );

    case "yes_no":
      return (
        <fieldset className="flex flex-col gap-2" aria-describedby={describedBy(field, error)}>
          <legend className={classNames(labelClass, "mb-2")}>
            {field.label}
            <Optional field={field} />
          </legend>
          <FieldMeta field={field} error={error} />
          <div className="flex gap-3">
            {[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ].map((option, index) => (
              <label key={option.label} className="relative">
                <input
                  id={index === 0 ? id : undefined}
                  type="radio"
                  name={field.key}
                  className="peer sr-only"
                  checked={value === option.value}
                  onChange={() => onChange(option.value)}
                />
                <span className={pillClass}>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );

    case "checkbox":
    case "consent":
      return (
        <fieldset className="flex flex-col gap-2" aria-describedby={describedBy(field, error)}>
          <legend className={classNames(labelClass, "mb-2")}>
            {field.label}
            <Optional field={field} />
          </legend>
          <FieldMeta field={field} error={error} />
          <label htmlFor={id} className="flex cursor-pointer items-start gap-3 font-body text-white/90">
            <input
              id={id}
              name={field.key}
              type="checkbox"
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-violet-500"
              checked={value === true}
              required={field.required}
              aria-invalid={invalid || undefined}
              onChange={(event) => onChange(event.target.checked)}
            />
            <span>{field.checkboxLabel ?? field.label}</span>
          </label>
          {field.type === "consent" && (
            <p className="font-body text-sm text-white/70">
              Read our{" "}
              <a
                href={LINKS.privacyPolicy}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline underline-offset-2"
              >
                Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          )}
        </fieldset>
      );

    case "rating_group": {
      const ratings = (value && typeof value === "object" ? value : {}) as Ratings;
      const min = field.min ?? 0;
      const max = field.max ?? 5;
      const scale = Array.from({ length: max - min + 1 }, (_, i) => min + i);
      const firstMissing = field.options?.find((option) => ratings[option.value] === undefined)?.value;
      return (
        <fieldset className="flex flex-col gap-3" aria-describedby={describedBy(field, error)}>
          <legend className={classNames(labelClass, "mb-2")}>
            {field.label}
            <Optional field={field} />
          </legend>
          <FieldMeta field={field} error={error} />
          <div className="flex flex-col gap-3">
            {field.options?.map((option) => {
              const missing = invalid && ratings[option.value] === undefined;
              return (
                <fieldset
                  key={option.value}
                  className={classNames(
                    "flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between",
                    missing ? "border-red-300" : "border-white/10",
                  )}
                >
                  <legend className="sr-only">{option.label}</legend>
                  <span aria-hidden="true" className="font-body font-semibold text-white">
                    {option.label}
                  </span>
                  <div className="flex gap-1.5">
                    {scale.map((score) => (
                      <label key={score} className="relative">
                        <input
                          id={option.value === (firstMissing ?? field.options?.[0]?.value) && score === min ? id : undefined}
                          type="radio"
                          name={`${field.key}-${option.value}`}
                          className="peer sr-only"
                          checked={ratings[option.value] === score}
                          onChange={() => onChange({ ...ratings, [option.value]: score })}
                        />
                        <span className={classNames(pillClass, "w-11 px-0")}>{score}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
          </div>
        </fieldset>
      );
    }

    case "file":
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={id} className={labelClass}>
            {field.label}
            <Optional field={field} />
          </label>
          <FieldMeta field={field} error={error} />
          <input
            id={id}
            name={field.key}
            type="file"
            accept={CV_ACCEPT}
            required={field.required}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy(field, error, `${id}-selected`)}
            className={classNames(
              "w-full rounded-xl border bg-white/10 p-2 font-body text-sm text-white/80",
              "file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:font-bold file:text-black",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300",
              invalid ? "border-red-300" : "border-white/25",
            )}
            onChange={(event) => onCvFile(event.target.files?.[0] ?? null)}
          />
          <p id={`${id}-selected`} className="font-body text-sm text-white/70">
            {cvFile ? `Selected: ${cvFile.name} (${formatBytes(cvFile.size)})` : "No file selected. Files are not kept in your saved draft."}
          </p>
        </div>
      );
  }
};
