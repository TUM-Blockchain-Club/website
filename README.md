# TUM Blockchain Club website

The public website of the TUM Blockchain Club, [tum-blockchain.com](https://tum-blockchain.com): home, about
(club structure and team), membership, events and imprint, plus the newsletter signup API. Built with Next.js
(App Router), React, TypeScript and Tailwind CSS; Storybook for the shared components.

## Setup

Requirements: Node 22 (`.nvmrc`) and pnpm 11 (`corepack enable` picks the version from `packageManager`).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:3000
```

Environment variables (see `.env.example`):

| Variable                                                       | Used for                                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`                            | Member data from the membership platform's Supabase project, at build time |
| `MAILGUN_API_KEY`, `MAILGUN_LIST_ADDRESS`, `MAILGUN_DOMAIN`    | Newsletter signups (`/api/newsletter`)                                     |
| `NEWSLETTER_CONFIRMATION_SECRET`, `NEWSLETTER_FROM`            | Encrypted double opt-in links and the sender of the confirmation email     |
| `MAILGUN_API_BASE` (optional)                                  | Mailgun API region, default `https://api.eu.mailgun.net`                   |
| `NEXT_PUBLIC_ANALYTICS_SRC` (optional)                         | Analytics script; analytics is off when unset                              |

## Scripts

| Script                                    | What it does                                                    |
| ----------------------------------------- | --------------------------------------------------------------- |
| `pnpm dev`                                | Development server                                              |
| `pnpm build` / `pnpm start`               | Production build and server                                     |
| `pnpm lint`                               | ESLint over the whole repository                                |
| `pnpm typecheck`                          | `next typegen` + `tsc --noEmit`                                 |
| `pnpm format` / `pnpm format:check`       | Prettier                                                        |
| `pnpm storybook` / `pnpm build-storybook` | Storybook on port 6006 / static build in `storybook-static/`    |
| `pnpm mock:supabase`                      | Stand-in member API for builds without the database (see below) |
| `pnpm clean`                              | Remove build output and caches                                  |

## Editing content

Every fact, number, link and label the pages show lives in `src/content/site.ts`: brand name, contact
addresses, links, departments, recruiting status, events, partners, photos. Components read from it; do not
hard-code these in components. See `docs/site-content.md`.

## Member data

`/about` (team and club structure) and the member counts on `/` and `/membership` are built from the membership
platform's Supabase tables `public_members` and `cms_departments` (`src/lib/memberData.ts`). Profile pictures
are copied into `public/members/` during the build; that folder is build output and ignored by git. A
production build fails rather than ship an empty team page, so it needs `SUPABASE_URL` and `SUPABASE_ANON_KEY`;
in development the pages render without member data when they are missing. Member changes appear on the site
with the next deploy.

To build without the database (CI does this), start the mock API and point the build at it:

```bash
pnpm mock:supabase &
SUPABASE_URL=http://127.0.0.1:54321 SUPABASE_ANON_KEY=mock \
NODE_EXTRA_CA_CERTS=/tmp/mock-supabase-tls/cert.pem pnpm build
```

## Deployment

Vercel deploys through its Git integration: every push to `main` goes to production, pull requests get preview
deployments. Vercel detects pnpm from `pnpm-lock.yaml`. CI (`.github/workflows/ci.yml`) checks formatting, lint,
types, the Storybook build and a production build on every pull request.

## Conventions

Folders kebab-case, component files PascalCase with named exports, route-only components in `_components/`
next to their route, shared helpers in `src/lib/`, stories next to their components, Tailwind classes first
and CSS modules where needed. Details in `docs/codebase-cleanup-2026-12.md` and `AGENTS.md`.
