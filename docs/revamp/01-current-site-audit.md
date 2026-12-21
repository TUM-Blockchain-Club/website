# 1. Current site audit

Audited on 2026-12-21 against `main` at 3206d7e.

## Repository findings

- `src/content/site.ts` already holds every fact, link and label. The revamp should extend this pattern, not replace it.
- `/about` reads members and departments from Supabase at build time and fails the build if the data is missing.
- **`department-pages` has no common ancestor with `main`.** It is a separate Next.js app (Sanity Studio, GSAP, Lenis, Tailwind 4) with its own home page, header and layout. `git merge` will refuse it without `--allow-unrelated-histories`, and merging it that way would collide on every root file. It needs a deliberate port.
- `feat/recruiting` (native application form) is 16 commits ahead of `main` and not merged. It touches the membership pages, so it should land before the membership work starts.
- `main` uses Tailwind 3 and `department-pages` uses Tailwind 4.
