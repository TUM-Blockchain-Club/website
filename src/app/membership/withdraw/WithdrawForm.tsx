"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/button";
import { withdrawAction, type WithdrawState } from "./actions";
import { WithdrawMessage } from "./WithdrawMessage";

export interface WithdrawFormProps {
  token: string;
  cycleName: string;
}

export const WithdrawForm = ({ token, cycleName }: WithdrawFormProps) => {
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
    <form action={formAction} className="flex flex-col items-center gap-4">
      <input type="hidden" name="token" value={token} />
      <Button type="submit" buttonType="cta" className="min-h-11 px-8" disabled={pending}>
        {pending ? "Withdrawing…" : "Withdraw my application"}
      </Button>
      <p className="text-center font-body text-sm text-white/70">
        Want to keep your application? Just close this page; nothing changes.
      </p>
    </form>
  );
};
