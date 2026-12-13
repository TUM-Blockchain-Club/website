'use client';

import { usePathname } from 'next/navigation';
import { APPLY_PATH } from '@/content/site';
import { usePublicCycle } from '@/components/recruiting/usePublicCycle';
import { useRecruitingPhase } from '@/components/recruiting/useRecruitingPhase';
import { JoinDialog } from './JoinDialog';

// Pages where the pop-up would only be in the way.
const HIDDEN_ON = [APPLY_PATH, '/membership/withdraw'];

/**
 * Shows the application pop-up while the live cycle is open (from opens_at to
 * closes_at, switching at the exact minute). The cycle is read in the browser
 * from /api/recruiting/cycle, so pages in the root layout stay static.
 */
export const JoinDialogHost = () => {
  const cycle = usePublicCycle();
  const phase = useRecruitingPhase(cycle ?? null);
  const pathname = usePathname();

  if (!cycle || phase !== 'open') return null;
  if (HIDDEN_ON.some((path) => pathname === path || pathname?.startsWith(`${path}/`))) return null;

  return <JoinDialog applyUrl={APPLY_PATH} deadline={cycle.closesAt} intakeName={cycle.name} />;
};
