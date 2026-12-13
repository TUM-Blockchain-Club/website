"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/button";
import { lowerFirst } from "@/util/recruitingCycle";
import { withdrawAction, type WithdrawState } from "./actions";
import { WithdrawMessage } from "./WithdrawMessage";

export interface WithdrawFormProps {
  token: string;
  cycleName: string;
  firstName: string | null;
}

/**
 * The question and the button; after the POST both make way for the result, so the page does not
 * keep asking "Withdraw your application?" above "Your application has been withdrawn".
 */
export const WithdrawForm = ({ token, cycleName, firstName }: WithdrawFormProps) => {
  const [state, formAction, pending] = useActionState<WithdrawState, FormData>(withdrawAction, { status: "idle" });
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") resultRef.current?.focus();
  }, [state.status]);

  if (state.status !== "idle") {
    return (
      <div ref={resultRef} tabIndex={-1} className="outline-none" role="status">
        <WithdrawMessage status={state.status} cycleName={cycleName} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <h2 className="font-heading text-2xl font-bold lg:text-3xl">
          Withdraw your application for the {lowerFirst(cycleName || "current intake")}?
        </h2>
        <p className="max-w-xl font-body text-white/90">
          {firstName ? `Hi ${firstName}, ` : ""}
          if you withdraw, we stop reviewing your application. This cannot be undone online.
        </p>
      </div>
      <form action={formAction} className="flex flex-col items-center gap-4">
        <input type="hidden" name="token" value={token} />
        <Button type="submit" buttonType="cta" className="min-h-11 px-8" disabled={pending}>
          {pending ? "Withdrawing…" : "Withdraw my application"}
        </Button>
        <p className="text-center font-body text-sm text-white/70">
          Want to keep your application? Just close this page; nothing changes.
        </p>
      </form>
    </div>
  );
};
