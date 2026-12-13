/**
 * Recruiting cycle helpers that run on the server and in the browser.
 *
 * The platform decides the dates; the website recomputes the phase from them in
 * the browser, so every recruiting element switches at the exact minute even
 * though the server data is cached for up to a minute.
 */
import { RECRUITING_USUALLY_OPENS, recruiting } from "@/content/site";
import type { PublicCycle, RecruitingCyclePhase, WebsitePhase } from "@/types/recruiting";

const TIME_ZONE = "Europe/Berlin";

export const toWebsitePhase = (phase: RecruitingCyclePhase): WebsitePhase =>
  phase === "screening" ? "closed" : phase;

/** Phase of the cycle at `now` (ms). No cycle means closed. */
export const phaseAt = (cycle: PublicCycle | null, now: number): WebsitePhase => {
  if (!cycle) return "closed";
  const opens = Date.parse(cycle.opensAt);
  const closes = Date.parse(cycle.closesAt);
  if (now < opens) return "upcoming";
  if (now < closes) return "open";
  return "closed";
};

/** The next moment (ms) the phase changes after `now`, or null. */
export const nextPhaseChange = (cycle: PublicCycle | null, now: number): number | null => {
  if (!cycle) return null;
  const opens = Date.parse(cycle.opensAt);
  const closes = Date.parse(cycle.closesAt);
  if (now < opens) return opens;
  if (now < closes) return closes;
  return null;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  timeZoneName: "short",
});

/** "Sunday, 15 November 2026" (Munich time). */
export const formatDate = (iso: string) => dateFormat.format(new Date(iso));

/** "Sunday, 15 November 2026 at 23:59 CET" (Munich time). */
export const formatDateTime = (iso: string) => {
  const date = new Date(iso);
  return `${dateFormat.format(date)} at ${timeFormat.format(date)}`;
};

export const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/**
 * The intake after a cycle, derived from its id (`sose-2027` → winter semester
 * 2027/28, `wise-2026-27` → summer semester 2027). Null for unknown ids.
 */
export const nextIntakeAfter = (
  cycleId: string,
): { name: string; usuallyOpens: string } | null => {
  const match = /^(sose|wise)-(\d{4})/.exec(cycleId);
  if (!match) return null;
  const year = Number(match[2]);
  if (match[1] === "sose") {
    const nextYear = String((year + 1) % 100).padStart(2, "0");
    return { name: `Winter semester ${year}/${nextYear}`, usuallyOpens: RECRUITING_USUALLY_OPENS.winter };
  }
  return { name: `Summer semester ${year + 1}`, usuallyOpens: RECRUITING_USUALLY_OPENS.summer };
};

/** "The next intake is the summer semester 2027; applications usually open in April." */
export const nextIntakeSentence = (cycle: PublicCycle | null): string => {
  const next = cycle ? nextIntakeAfter(cycle.id) : null;
  const name = next?.name ?? recruiting.nextIntake;
  const month = next?.usuallyOpens ?? recruiting.usuallyOpens;
  return `The next intake is the ${lowerFirst(name)}; applications usually open in ${month}.`;
};

/** Sentence for a closed cycle (or the fallback when the platform has none). */
export const closedSentence = (cycle: PublicCycle | null): string => {
  const intake = cycle ? lowerFirst(cycle.name) : recruiting.currentIntake;
  return `Applications for the ${intake} are closed. ${nextIntakeSentence(cycle)}`;
};

export const upcomingSentence = (cycle: PublicCycle) =>
  `Applications for the ${lowerFirst(cycle.name)} open on ${formatDateTime(cycle.opensAt)}.`;

export const openSentence = (cycle: PublicCycle) =>
  `Applications for the ${lowerFirst(cycle.name)} are open until ${formatDateTime(cycle.closesAt)}.`;

export const deadlinePassedSentence = (cycleName: string | null) =>
  cycleName
    ? `The deadline for the ${lowerFirst(cycleName)} intake has passed.`
    : "The application deadline has passed.";
