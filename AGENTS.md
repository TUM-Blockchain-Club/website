# Agent Notes

## Project Structure

- `src/app/` contains Next.js App Router layouts and pages.
- `src/components/` contains shared UI components such as the header, footer, buttons, accordions, and dialogs.
- `src/service/` contains server-side data service helpers (e.g. `memberData.ts`, which fetches `/about` data at build time from Supabase `public_members` and `cms_departments` using server-only `SUPABASE_URL` and `SUPABASE_ANON_KEY`, copies profile pictures into `public/members/`, and fails the production build rather than shipping an empty team page; `/about` is rebuilt on deploy).
- `src/service/recruiting.ts` reads the live recruiting cycle (`recruiting_public_cycle`, 60 s cache) and calls the platform's website RPCs; the application form is `src/app/membership/apply` + `src/components/application_form/`, route handlers are `src/app/api/apply/**` and `src/app/api/recruiting/cycle`, withdrawal is `src/app/membership/withdraw` (see `docs/recruiting-integration.md`).
- `scripts/e2e/` contains end-to-end scripts (Playwright) run against the platform's local stand-in.
- `src/stories/` contains Storybook stories.
- `public/` contains static assets served by Next.js.
- `docs/` contains agent-facing notes about meaningful changes.

## Tooling

- Use `pnpm` for Node.js dependency installation and scripts.
- Use a Python virtual environment for any Python work.
- This is a Next.js and React project styled with Tailwind CSS.
- Storybook is available through the package scripts.

## Conventions

- Keep route-level changes in `src/app/` and shared UI changes in `src/components/`.
- Header navigation is configured from `menuLinks` in `src/app/layout.tsx`.
- Site facts, numbers, links and labels live in `src/content/site.ts` (see `docs/site-content.md`). Do not hard-code them in components.
- Prefer existing components and patterns before introducing new abstractions.
- Recruiting dates are never hard-coded: every recruiting element follows the platform's cycle through `useRecruitingPhase`. Recruiting env vars: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, optional `TURNSTILE_VERIFY_URL`, `RECRUITING_FINGERPRINT_SALT` (plus the existing `SUPABASE_URL`, `SUPABASE_ANON_KEY`). Never log submitted answers.
- Newsletter signups use `src/app/api/newsletter/route.ts`, encrypted confirmation tokens in `src/util/newsletterToken.ts`, and Mailgun environment variables: `MAILGUN_API_KEY`, `MAILGUN_LIST_ADDRESS`, `MAILGUN_DOMAIN`, `NEWSLETTER_CONFIRMATION_SECRET`, `NEWSLETTER_FROM`, and optional `MAILGUN_API_BASE`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
