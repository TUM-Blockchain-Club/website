# Application Cycle Update

- Application deadline: Sunday, 15 November 2026 at 23:59 CET (`applicationDeadline` in `src/app/layout.tsx` hides the join dialog once passed).
- Membership page (`src/app/membership/page.tsx` and `src/app/membership/_components/MembershipInfo.tsx`) and home page (`src/app/page.tsx`) now display the straightened/cropped high-resolution cohort photo (`public/group_photo_2026.jpg`), and the membership page disables/greys out both "Apply Now" CTA buttons with the closed deadline notice.
- The online info event and Q&A session are removed entirely: no CTAs on the membership page or in the join dialog, and `/info-event` redirects to `/membership` (`next.config.ts`).
- The conference is over: its CTAs and date lines are gone from the membership page and the join dialog, and the "Can I meet the club before applying?" FAQ entry is removed.
