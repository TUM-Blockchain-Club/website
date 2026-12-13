"use client";

import { useEffect, useState } from "react";
import type { PublicCycle, WebsitePhase } from "@/types/recruiting";
import { nextPhaseChange, phaseAt, toWebsitePhase } from "@/util/recruitingCycle";

// setTimeout fires immediately for delays above 2^31 - 1 ms (about 24.8 days).
const MAX_TIMEOUT = 2_147_483_647;

/**
 * The cycle's phase, recomputed in the browser from its dates and updated at
 * the exact moment applications open or close. The first render uses the
 * phase the server rendered with, so hydration matches.
 */
export function useRecruitingPhase(cycle: PublicCycle | null): WebsitePhase {
  const [phase, setPhase] = useState<WebsitePhase>(() =>
    cycle ? toWebsitePhase(cycle.phase) : "closed",
  );
  const id = cycle?.id;
  const opensAt = cycle?.opensAt;
  const closesAt = cycle?.closesAt;

  useEffect(() => {
    const current: PublicCycle | null =
      id && opensAt && closesAt ? { id, name: "", opensAt, closesAt, phase: "closed" } : null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      const now = Date.now();
      setPhase(phaseAt(current, now));
      const next = nextPhaseChange(current, now);
      if (next !== null) {
        // A few ms late so the new phase is already true when we recompute.
        timer = setTimeout(update, Math.min(next - now + 25, MAX_TIMEOUT));
      }
    };
    update();
    return () => clearTimeout(timer);
  }, [id, opensAt, closesAt]);

  return phase;
}
