"use client";

import Link from "next/link";
import classNames from "classnames";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/button";
import { useRecruitingPhase } from "@/components/recruiting/useRecruitingPhase";
import { ApplicationStatus } from "@/app/membership/ApplicationStatus";
import type { ApplyResponse, RecruitingCycle, RecruitingFormDefinition } from "@/types/recruiting";
import { deadlinePassedSentence, formatDateTime, lowerFirst } from "@/util/recruitingCycle";
import { Field, fieldId } from "./fields";
import { Turnstile, type TurnstileHandle } from "./Turnstile";
import { UploadError, uploadCv } from "./uploadCv";
import { buildPayload, isFieldVisible, validateStep, type FieldError, type RawAnswers } from "./validation";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

interface Draft {
  answers: RawAnswers;
  step: number;
  idempotencyKey: string;
  savedAt: string;
}

type SubmitState =
  | { phase: "idle" }
  | { phase: "uploading"; progress: number }
  | { phase: "submitting" }
  | { phase: "done"; reference: string; email: string; firstName: string };

const draftKey = (cycle: RecruitingCycle) => `tbc-application-draft:${cycle.id}:v${cycle.formVersion}`;

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (Number(c) ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))).toString(16),
      );

export interface ApplicationFormProps {
  cycle: RecruitingCycle;
  definition: RecruitingFormDefinition;
}

/**
 * Multi-step application form rendered from the cycle's form definition.
 * Shown while the cycle is open; before and after, the open/closed message.
 */
export const ApplicationForm = ({ cycle, definition }: ApplicationFormProps) => {
  const phase = useRecruitingPhase(cycle);
  // Once the form is on screen it stays there, even if the deadline passes
  // while someone fills it in (the server then refuses the submission).
  const [started, setStarted] = useState(phase === "open");
  useEffect(() => {
    if (phase === "open") setStarted(true);
  }, [phase]);

  if (!started) {
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        <ApplicationStatus cycle={cycle} />
        <Link href="/membership" className="font-body text-white underline underline-offset-2">
          Back to Membership
        </Link>
      </div>
    );
  }

  return <ApplicationSteps cycle={cycle} definition={definition} deadlinePassed={phase === "closed"} />;
};

const ApplicationSteps = ({
  cycle,
  definition,
  deadlinePassed,
}: ApplicationFormProps & { deadlinePassed: boolean }) => {
  const steps = definition.steps;
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<RawAnswers>({});
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [restoredAt, setRestoredAt] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState<string | null>(null);
  const [submit, setSubmit] = useState<SubmitState>({ phase: "idle" });
  const [loaded, setLoaded] = useState(false);

  const idempotencyKey = useRef<string>("");
  const uploaded = useRef<{ file: File; path: string } | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;
  const busy = submit.phase === "uploading" || submit.phase === "submitting";

  // Restore the draft (answers only; files cannot be stored) after mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftKey(cycle));
      const draft = raw ? (JSON.parse(raw) as Draft) : null;
      if (draft && typeof draft.answers === "object" && draft.answers) {
        setAnswers(draft.answers);
        setStepIndex(Math.min(Math.max(0, draft.step | 0), steps.length - 1));
        idempotencyKey.current = draft.idempotencyKey || newKey();
        setRestoredAt(draft.savedAt);
      }
    } catch {
      // A broken draft is ignored.
    }
    if (!idempotencyKey.current) idempotencyKey.current = newKey();
    setLoaded(true);
  }, [cycle, steps.length]);

  // Save the draft on every change.
  useEffect(() => {
    if (!loaded || submit.phase === "done") return;
    try {
      const draft: Draft = {
        answers,
        step: stepIndex,
        idempotencyKey: idempotencyKey.current,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(draftKey(cycle), JSON.stringify(draft));
    } catch {
      // Storage full or disabled: the form still works without a draft.
    }
  }, [answers, stepIndex, loaded, cycle, submit.phase]);

  // Move focus to the new step's heading (not on first render).
  useEffect(() => {
    if (moved.current) stepHeadingRef.current?.focus();
  }, [stepIndex]);

  // Focus the error summary after each failed Next/Submit, not while fixing fields.
  const [failedAttempts, setFailedAttempts] = useState(0);
  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus();
  }, [failedAttempts]);
  const showErrors = (fieldErrors: FieldError[], message: string | null = null) => {
    setErrors(fieldErrors);
    setFormError(message);
    setFailedAttempts((count) => count + 1);
  };

  useEffect(() => {
    if (submit.phase === "done") successRef.current?.focus();
  }, [submit.phase]);

  const setValue = useCallback((key: string, value: unknown) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setErrors((current) => current.filter((error) => error.key !== key));
  }, []);

  const goTo = (index: number) => {
    moved.current = true;
    setErrors([]);
    setFormError(null);
    setStepIndex(index);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const startOver = () => {
    localStorage.removeItem(draftKey(cycle));
    idempotencyKey.current = newKey();
    setAnswers({});
    setCvFile(null);
    setRestoredAt(null);
    goTo(0);
  };

  const validateAll = (): boolean => {
    for (let index = 0; index < steps.length; index++) {
      const stepErrors = validateStep(definition, steps[index].key, answers, cvFile);
      if (stepErrors.length > 0) {
        if (index !== stepIndex) goTo(index);
        showErrors(stepErrors);
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateAll()) return;
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      showErrors([], turnstileError ?? "Verification is running automatically. Please try again in a moment.");
      return;
    }

    try {
      let cvPath: string | null = null;
      if (cvFile) {
        if (uploaded.current?.file === cvFile) {
          cvPath = uploaded.current.path;
        } else {
          setSubmit({ phase: "uploading", progress: 0 });
          cvPath = await uploadCv(cvFile, (progress) => setSubmit({ phase: "uploading", progress }));
          uploaded.current = { file: cvFile, path: cvPath };
        }
      }

      setSubmit({ phase: "submitting" });
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: buildPayload(definition, answers),
          cv_path: cvPath,
          idempotency_key: idempotencyKey.current,
          turnstile_token: turnstileToken,
        }),
      });
      const result = (await res.json()) as ApplyResponse;

      if (result.ok) {
        localStorage.removeItem(draftKey(cycle));
        const fullName = typeof answers.full_name === "string" ? answers.full_name.trim() : "";
        setSubmit({
          phase: "done",
          reference: result.reference,
          email: typeof answers.email === "string" ? answers.email.trim() : "",
          firstName: fullName.split(/\s+/)[0] ?? "",
        });
        window.scrollTo({ top: 0 });
        return;
      }

      setSubmit({ phase: "idle" });
      // A Turnstile token is single-use: get a fresh one for the next attempt.
      turnstileRef.current?.reset();
      if (result.error === "cv_missing" || (result.error === "invalid_field" && result.field === "cv")) {
        uploaded.current = null;
      }
      const field = result.field ? definition.fields.find((f) => f.key === result.field) : undefined;
      if (field && (result.error === "invalid_field" || result.error === "duplicate_email" || result.error === "cv_missing")) {
        const index = steps.findIndex((s) => s.key === field.step);
        if (index >= 0 && index !== stepIndex) goTo(index);
        showErrors([{ key: field.key, message: result.message }]);
      } else {
        showErrors([], result.message);
      }
    } catch (error) {
      setSubmit({ phase: "idle" });
      turnstileRef.current?.reset();
      showErrors(
        [],
        error instanceof UploadError
          ? error.message
          : "Your application could not be sent. Please check your connection and try again.",
      );
    }
  };

  const handleNext = (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (isLast) {
      void handleSubmit();
      return;
    }
    const stepErrors = validateStep(definition, step.key, answers, cvFile);
    if (stepErrors.length > 0) {
      showErrors(stepErrors);
      return;
    }
    goTo(stepIndex + 1);
  };

  if (submit.phase === "done") {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 py-8 text-center" data-testid="apply-success">
        <h2 ref={successRef} tabIndex={-1} className="font-heading text-3xl font-bold outline-none lg:text-4xl">
          Application received
        </h2>
        <p className="font-body text-lg text-white/90">
          Thank you{submit.firstName ? `, ${submit.firstName}` : ""}! Your application for the{" "}
          {lowerFirst(cycle.name)} is in.
        </p>
        <div className="rounded-2xl border border-white/15 bg-white/5 px-8 py-5">
          <p className="font-body text-sm uppercase tracking-widest text-white/70">Your reference number</p>
          <p className="font-heading text-3xl font-bold tracking-wider" data-testid="apply-reference">
            {submit.reference}
          </p>
        </div>
        {process.env.NEXT_PUBLIC_RECRUITING_PREVIEW === "true" ? (
          <p className="font-body text-white/90">
            This preview saves your application in the shared database. Preview sends confirmations only to the designated test address.
          </p>
        ) : (
          <p className="font-body text-white/90">
            A confirmation email with a link to withdraw your application is on its way
            {submit.email ? (
              <>
                {" "}
                to <strong className="font-semibold text-white">{submit.email}</strong>
              </>
            ) : null}
            . It can take a minute to arrive.
          </p>
        )}
        <Button asChild buttonType="outline" className="min-h-11 px-8">
          <Link href="/membership">Back to Membership</Link>
        </Button>
      </div>
    );
  }

  const visibleFields = definition.fields.filter((f) => f.step === step.key && isFieldVisible(f, answers));
  const errorFor = (key: string) => errors.find((error) => error.key === key)?.message;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
      {deadlinePassed && (
        <div role="alert" className="rounded-2xl border border-amber-300/60 bg-amber-300/10 p-4 font-body text-amber-100">
          {deadlinePassedSentence(cycle.name)} Applications can no longer be submitted.
        </div>
      )}

      {/* Progress */}
      <nav aria-label="Application progress">
        <p className="mb-3 font-body text-sm text-white/80">
          Step {stepIndex + 1} of {steps.length}
        </p>
        <ol className="flex gap-1.5">
          {steps.map((s, index) => (
            <li
              key={s.key}
              aria-current={index === stepIndex ? "step" : undefined}
              className="flex-1"
            >
              <span
                aria-hidden="true"
                className={classNames(
                  "block h-1.5 rounded-full",
                  index < stepIndex ? "bg-white" : index === stepIndex ? "bg-violet-400" : "bg-white/20",
                )}
              />
              <span
                className={classNames(
                  "mt-2 hidden font-body text-xs lg:block",
                  index === stepIndex ? "font-semibold text-white" : "text-white/60",
                )}
              >
                {s.title}
                {index < stepIndex && <span className="sr-only"> (completed)</span>}
              </span>
              <span className="sr-only lg:hidden">
                {s.title}
                {index < stepIndex ? " (completed)" : ""}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {restoredAt && stepIndex === 0 && (
        <div className="flex flex-col gap-2 rounded-xl border border-white/15 bg-white/5 p-4 font-body text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>We restored the answers you saved on this device.</p>
          <button type="button" onClick={startOver} className="self-start font-semibold text-white underline underline-offset-2">
            Start over
          </button>
        </div>
      )}

      {(errors.length > 0 || formError) && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="apply-error-summary-title"
          className="rounded-2xl border-2 border-red-300 bg-red-300/10 p-5 font-body outline-none"
          data-testid="apply-error-summary"
        >
          <h3 id="apply-error-summary-title" className="mb-2 font-heading text-lg font-bold">
            {errors.length > 0 ? "Please check your answers" : "Your application was not sent"}
          </h3>
          {formError && <p className="text-white">{formError}</p>}
          {errors.length > 0 && (
            <ul className="list-disc space-y-1 pl-5">
              {errors.map((error) => {
                const field = definition.fields.find((f) => f.key === error.key);
                return (
                  <li key={error.key}>
                    <a
                      href={`#${fieldId(error.key)}`}
                      className="text-red-200 underline underline-offset-2"
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(fieldId(error.key))?.focus();
                      }}
                    >
                      {field ? `${field.label} – ` : ""}
                      {error.message}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      <form noValidate onSubmit={handleNext} className="flex flex-col gap-8" aria-labelledby="apply-step-title">
        <h2
          id="apply-step-title"
          ref={stepHeadingRef}
          tabIndex={-1}
          className="font-heading text-2xl font-bold outline-none lg:text-3xl"
        >
          {step.title}
        </h2>

        {visibleFields.map((field) => (
          <Field
            key={field.key}
            field={field}
            value={answers[field.key]}
            error={errorFor(field.key)}
            onChange={(value) => setValue(field.key, value)}
            cvFile={cvFile}
            onCvFile={(file) => {
              setCvFile(file);
              setErrors((current) => current.filter((error) => error.key !== field.key));
            }}
          />
        ))}

        {isLast && TURNSTILE_SITE_KEY && (
          <div className="flex flex-col gap-2">
            <Turnstile
              ref={turnstileRef}
              siteKey={TURNSTILE_SITE_KEY}
              onToken={setTurnstileToken}
              onError={setTurnstileError}
            />
            {turnstileError && <p className="font-body text-sm text-red-300">{turnstileError}</p>}
          </div>
        )}

        {submit.phase === "uploading" && (
          <div className="flex flex-col gap-2" role="status">
            <label htmlFor="cv-upload-progress" className="font-body text-sm text-white/80">
              Uploading your CV… {Math.round(submit.progress * 100)}%
            </label>
            <progress
              id="cv-upload-progress"
              max={100}
              value={Math.round(submit.progress * 100)}
              className="h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-violet-400 [&::-webkit-progress-bar]:bg-white/20 [&::-webkit-progress-value]:bg-violet-400"
            />
          </div>
        )}
        {submit.phase === "submitting" && (
          <p role="status" className="font-body text-sm text-white/80">
            Sending your application…
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          {stepIndex > 0 ? (
            <Button type="button" buttonType="outline" className="min-h-11 px-6" onClick={() => goTo(stepIndex - 1)} disabled={busy}>
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" buttonType="cta" className="min-h-11 px-8" disabled={busy}>
            {isLast ? (busy ? "Sending…" : "Submit application") : "Next"}
          </Button>
        </div>
      </form>

      <p className="font-body text-sm text-white/60">
        Applications for the {lowerFirst(cycle.name)} close on {formatDateTime(cycle.closesAt)}. Your answers are
        saved on this device until you submit.
      </p>
    </div>
  );
};
