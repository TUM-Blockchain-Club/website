# Application Cycle Update

**Recruiting dates now come from the membership platform** (since the recruiting integration, see
`docs/recruiting-integration.md`). The President or Vice President sets `opens_at`, `closes_at` and
the screening deadline for each cycle on the platform; the pop-up, Apply buttons, FAQ timing, key
dates, home CTA and the application form at `/membership/apply` follow them within a minute and
switch at the exact moment in the browser. Nothing in this repo has to change for a new intake.

What still lives here:

- The closed fallback (`recruiting` in `src/content/site.ts`), shown only when the platform cannot be
  reached or has no cycle, and `RECRUITING_USUALLY_OPENS` for the "applications usually open in …"
  line after a cycle closes.
- The application questions come from the platform's form definition, not from this repo.

History (before the integration):

- The WiSe 2026/27 deadline (15 November 2026, 23:59 CET) was hard-coded in `src/app/layout.tsx`
  and applications went to a Tally form (`recruiting.applyUrl`); both are gone.
- Membership page (`src/app/membership/page.tsx` and `src/app/membership/info/info.tsx`) and home page show the cohort photo.
- The online info event and Q&A session are removed: `/info-event` redirects to `/membership` (`next.config.ts`).
- The conference is over: its CTAs and date lines are gone from the membership page and the join dialog, and the "Can I meet the club before applying?" FAQ entry is removed.
