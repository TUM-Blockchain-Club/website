"use client";

import { useEffect, useState } from "react";
import type { PublicCycle } from "@/types/recruiting";

let request: Promise<PublicCycle | null> | null = null;

const loadCycle = () => {
  request ??= fetch("/api/recruiting/cycle")
    .then((res) => (res.ok ? res.json() : { cycle: null }))
    .then((body: { cycle: PublicCycle | null }) => body.cycle ?? null)
    .catch(() => null);
  return request;
};

/**
 * The live recruiting cycle for components on statically built pages (the
 * pop-up in the root layout). Pages that need it in their HTML read it on the
 * server with `fetchRecruitingCycle` instead. `undefined` while loading.
 */
export function usePublicCycle(): PublicCycle | null | undefined {
  const [cycle, setCycle] = useState<PublicCycle | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    loadCycle().then((value) => {
      if (active) setCycle(value);
    });
    return () => {
      active = false;
    };
  }, []);

  return cycle;
}
