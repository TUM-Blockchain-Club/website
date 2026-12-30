# Agent Notes

## Project Structure

- `src/app/` contains Next.js App Router layouts and pages. Components used by only one route live in `_components/` next to that route (`src/app/_components/` for the home page).
- `src/components/<name>/` contains shared UI components (header, footer, buttons, accordion, dialogs, ...): the component, an `index.ts` barrel, its stories and its CSS module.
- `src/content/site.ts` contains every site fact, number, link and label (see `docs/site-content.md`).
- `src/lib/` contains server and shared helpers: `memberData.ts` fetches `/about` data at build time from Supabase `public_members` and `cms_departments` using server-only `SUPABASE_URL` and `SUPABASE_ANON_KEY`, copies profile pictures into `public/members/` (build output, gitignored), and fails the production build rather than shipping an empty team page (`/about` is rebuilt on deploy); `utils.ts` has `cn()`.
- `src/assets/` contains images imported by components; `public/images/<area>/` contains served images; `design/` contains design source files.
- Storybook stories sit next to their components (`Component.stories.tsx`).
- `scripts/mock-supabase.mjs` is a stand-in member API for builds without the database (used by CI).
- `docs/` contains agent-facing notes about meaningful changes; `docs/codebase-cleanup-2026-12.md` has the conventions and the old-to-new path table.

## Tooling

- Use `pnpm` (11.28.9, Node 22) for dependency installation and scripts. Do not add a `package-lock.json`.
- Use a Python virtual environment for any Python work.
- This is a Next.js and React project styled with Tailwind CSS 4; the theme lives in `@theme` in `src/app/globals.css` (there is no `tailwind.config.ts`).
- Before committing run `pnpm format`, `pnpm lint` and `pnpm typecheck`. Storybook: `pnpm storybook`, `pnpm build-storybook`.
- A local production build needs member data: run `pnpm mock:supabase` and build with `SUPABASE_URL=http://127.0.0.1:54321`, `SUPABASE_ANON_KEY=mock` and `NODE_EXTRA_CA_CERTS=/tmp/mock-supabase-tls/cert.pem`.

## Conventions

- Keep route-level changes in `src/app/` and shared UI changes in `src/components/`.
- Naming (enforced by ESLint): folders kebab-case, React component files PascalCase (one component per file, file named like the component), hooks `useThing.ts`, other modules camelCase, stories `Component.stories.tsx`, CSS modules `Component.module.css`, served images `public/images/<area>/kebab-case.ext`.
- Components use named exports; default exports only where Next.js requires them (`page`, `layout`, `route`, `not-found`, ...). Import shared components from their barrel (`@/components/button`). Put `"use client"` in the component file, not the barrel.
- Styling: Tailwind classes first; a CSS module where Tailwind cannot express it (rules that `className` utilities must override go in `@layer components`). Join classes with `cn()` from `src/lib/utils.ts`. `globals.css` is the only global stylesheet and stays the first import in the root layout.
- Prettier formats the code (`.prettierrc.json`, shared with the membership platform): no semicolons, single quotes, trailing commas, 120 columns.
- No `console.log`; server code may use `console.warn` and `console.error`.
- Header navigation is configured from `menuLinks` in `src/app/layout.tsx`.
- Site facts, numbers, links and labels live in `src/content/site.ts`. Do not hard-code them in components.
- Prefer existing components and patterns before introducing new abstractions.
- Newsletter signups use `src/app/api/newsletter/route.ts`, encrypted confirmation tokens in `src/lib/newsletterToken.ts`, Mailgun calls in `src/lib/mailgunNewsletter.ts`, and Mailgun environment variables: `MAILGUN_API_KEY`, `MAILGUN_LIST_ADDRESS`, `MAILGUN_DOMAIN`, `NEWSLETTER_CONFIRMATION_SECRET`, `NEWSLETTER_FROM`, and optional `MAILGUN_API_BASE`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
