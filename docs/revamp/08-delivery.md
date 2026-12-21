# 8. Delivery order and open decisions

How the plan in `05` to `07` turns into work, in what order, and what has to be decided before each step. Nothing here starts until the Board signs off the plan (task 10 in `STATUS.md`), with one exception: phase 1 only corrects claims that are live today, so it can go to Marketing for approval straight away.

## What sign-off covers

The Board approves the direction: the site map (`05`), the logbook concept and its rules (`06`), the page plan and content model (`07`) and the order below. It does not have to settle every open decision at once. Each decision at the end of this page has an owner and blocks only the phase it names, so work starts as soon as the plan is approved.

## Before the revamp: land the open branches

Updated on 2026-12-21 (session 1, second part). `chore/codebase-cleanup` was merged into `main` that day (fcf9b23), before the other two branches. `main` now has Tailwind 4, pnpm and the renamed folders. That changes the work left on the other two:

| Order | Branch | State | What to do | Owner |
|---|---|---|---|---|
| Done | `chore/codebase-cleanup` | Merged at fcf9b23 | Nothing | n/a |
| 1 | `feat/recruiting` | 16 ahead, 24 behind. A trial merge conflicts in about 19 files: `layout.tsx`, `page.tsx`, `HomeView.tsx`, `globals.css`, `site.ts`, the membership pages, the join dialog, `memberData.ts` and the docs | Merge `main` into it and resolve by hand, then run `scripts/e2e/recruiting-apply.e2e.mjs` before merging. Do this before any revamp work on membership | IT & Development |
| 2 | `department-pages` | No common ancestor with `main` | Port the routes, Sanity schema and studio by hand, not with `git merge`. Both sides now use Tailwind 4, which makes this easier. Leave its home page and layout behind | IT & Development |

Revamp branches can start from today's `main` for anything that does not touch the membership pages, the join dialog or the header in `layout.tsx`. Those wait for step 1. Phase 1 edits the membership copy, so ship it right after step 1.

File paths in `01` to `07` that were read before the merge use the old names. The folder map is in `docs/codebase-cleanup-2026-12.md` on `main`, for example `src/components/photo_wall` is now `src/components/photo-wall`, and page-only components live in `_components/` next to their route.

## Phases

Each phase is one pull request, or a few small ones, and ships on its own. No phase waits for missing content: a block whose content is not ready is left out and added when it arrives (`07`).

| Phase | What ships | Needs | Content status |
|---|---|---|---|
| 1. Fixes | The "Copy to fix" table in `07`: remove or replace the unsourced claims ("leading", "biggest", "150+ speakers", the community statistics); move the hard-coded facts from `info.tsx` and `JoinDialog.tsx` into `site.ts`; one `h1` per page (member names become `h3`); label colour to `#c29fff` | Marketing approves the replacement lines, including the headline (D5) | Rows with a source are ready; rows waiting on an owner ship when that owner answers |
| 2. Foundations | Tokens, type and shape from `06`; square corners everywhere; retire the glow buttons and translucent cards; reduced motion for the globe and accordion; the header with the Programmes menu and the Now slot; the footer site map from `05` | D2, D3, D9, D10 | Ready |
| 3. Evidence pages | `/projects` (19 industry projects, hackathon 2026 results), `/partners`, and the six programme pages. Remove the `/conference` redirect in `next.config.ts` in the same release (`05`) | D4, D12, D13, D14 | Ready from `03`; quotes wait for consent (D7); `/research` waits for Research |
| 4. Home | Programmes replace the slideshow; evidence next to each programme; three paths (join, partner, follow) | Phase 3 live, so the links have somewhere to go | Ready |
| 5. Events, Membership, About | Events archive by semester; membership explained as a semester; About with departments linking to `/departments` | `feat/recruiting` merged; D6, D8, D11, D15 | Archive needs Marketing; timeline needs Board |
| 6. Department pages | The ported department pages restyled into the shared system, without Lenis, GSAP or per-department fonts (`06`) | D1 | Department text is in Sanity already; stickers need Marketing |

## Working at the same time

Phases 2 and 3 can be split between agents without two of them editing the same files. Each row is one branch and one pull request. Paths are the ones on `main` after the cleanup merge.

| Package | Owns these files | Waits for | Done when |
|---|---|---|---|
| A. Tokens and primitives | `src/app/globals.css`, `src/components/button`, new `label`, `entry`, `fact-strip`, `taped-photo`, `hairline-list`, their stories | D2, D3, D16, D18 | Every new component has a story at 390 and 1440 px, with focus and reduced-motion states |
| B. Content model | `src/content/site.ts` and any file split from it | D4, D14 | The types in `07` exist, the 19 projects and 12 hackathon placements are entered with a `source`, and types pass |
| C. Header and footer | `src/components/header`, `src/components/footer`, `src/app/layout.tsx` | `feat/recruiting` merged; D9, D10 | Keyboard, Escape and focus rules from `05` work at both widths |
| D. Globe | `src/components/globe` | Nothing | Still frame with reduced motion; the animation loop stops when the page is left (today it keeps running) |
| E. Illustrations | `public/images/illustrations`, `docs/revamp/assets` | D17 | One set, same grid, checked side by side |
| F. Projects page | `src/app/projects` | A, B | Block list in `07` |
| G. Partners page | `src/app/partners` | A, B | Block list in `07` |
| H. Programme pages | `src/app/{conference,hackathon,trading-challenge,industry,web3-talents,research}`, `next.config.ts` | A, B | Block list in `07`; the old redirect is removed in the same release |

Order: A, B, D and E start together. C starts once recruiting is merged. F, G and H start once A and B are merged. Only B edits `site.ts`; F, G and H ask B for a field instead of adding it. One git worktree per package, because agents that share a checkout switch each other's branch.

## Checks for every revamp pull request

- **Sources.** Every number and claim on the page is in `03`, or its `site.ts` entry carries a `source` link. A reviewer opens each new source.
- **Rules.** Nothing from the off-limits list in `02`. Nothing non-public (see `README.md`).
- **Look.** Before and after screenshots at 1440 px and 390 px for every page touched. The page passes the checklist in `09`.
- **Accessibility.** Text uses the tokens in `06` (7:1 or more on the canvas; never below the WCAG AA 4.5:1); one `h1`; labels are not headings; visible focus; works with reduced motion.
- **Privacy.** No font or script requests to third-party servers on page load: fonts go through `next/font`, and third-party embeds such as the Pulse calendar load only when the visitor asks.
- **Build.** `pnpm build` passes with the stand-in environment from the cleanup branch's CI.
- **Content model.** No new fact, link or label hard-coded in a component.

## Content track (runs alongside, owned outside the code)

These raise density most. Each can ship as soon as it arrives, because the pages in phase 3 are built to grow.

| Content | Feeds | Owner |
|---|---|---|
| One measured result per industry project, cleared with the partner | `/projects`, `/industry`, `/partners` | Industry |
| Full hackathon list: event, year, project, placement, repository | `/projects`, `/hackathon` | Marketing |
| Three to five research entries cleared by their authors | `/research`, `/projects` | Research |
| Consent to move partner and participant quotes to the main site | `/partners`, `/industry`, `/web3-talents` | Industry, Web3 Talents |
| Archive of past events with date, place and one photo | `/events` | Marketing |
| Founding date and club timeline | `/about` | Board |
| Fix the industry site's dates and iteration numbers at the source | `/industry` | Industry |
| Club-made stickers: one per department, plus event marks | Phase 2 onwards, department pages | Marketing |
| Date and place for each photo caption | Taped photos (`06`) | Marketing |
| The dated steps of a member's semester, each recruiting cycle | `/membership` | Board |

## Open decisions

Each decision names who makes it, what it blocks and what the plan recommends.

| # | Decision | Recommendation | Owner | Blocks |
|---|---|---|---|---|
| D1 | Department pages: keep each department's own design, or restyle them into the shared system | Shared system, with department character from photo, sticker and one illustration (`06`) | IT & Development, Marketing | Phase 6 |
| D2 | Heading typeface: keep Manrope or change it | Keep Manrope, bold only (`06`, section 3) | Marketing | Phase 2 |
| D3 | Add a monospaced face for labels, dates and data | Yes: IBM Plex Mono; JetBrains Mono or DM Mono as alternatives (`06`, section 3) | Marketing | Phase 2 |
| D4 | Where `/projects` entries live: `site.ts` or Sanity | `site.ts` for the first version, so every `source` is checked in review; revisit if departments add projects often (`07`, Part B) | IT & Development | Phase 3 |
| D5 | The home headline that replaces "Germany's Leading Blockchain Student Initiative" | Pick one of the three sourced options in `06`, section 12 | Marketing | Phase 1 |
| D6 | The Pulse ecosystem calendar on `/events`: keep, frame or move | Keep it, last on the page, in a framed insert that loads on request (`06`, section 8). IT & Development checks whether it can be themed | Marketing | Phase 5 |
| D7 | Moving each published quote to the main site | Ask each person; publish only with a yes | Industry, Web3 Talents | Quotes in phase 3 |
| D8 | Publish a club timeline on `/about` | Only once the Board confirms dates | Board | Timeline in phase 5 |
| D9 | The Now slot: who picks the entry, and how its end date takes effect on a pre-built site | Marketing picks. Check the date in the browser as well as at build, so the slot disappears on the day without a deploy | Marketing; IT & Development for the mechanism | Phase 2 |
| D10 | External links: same tab or new tab, once for the whole site | Same tab, with a visible "leaves the site" mark (`05`, `06`) | Marketing, IT & Development | Phase 2 |
| D11 | Department text lives in three places (`cms_departments.description`, `DEPARTMENT_DESCRIPTIONS`, the FAQ's own answers) plus Sanity on department pages. One must win; and the Research slug (`research` or the branch's `research-and-development`) | Sanity `tagline` and `whatWeDo` win once the port lands (`07`); slug `research`, matching the public name | IT & Development, Research | Phase 5 |
| D12 | Which department runs the Conference and the Hackathon, for the "Run by" line | Leave the line out until confirmed | Board | Phase 3 |
| D13 | Contact routes for press and for research partners | Until decided, both use the contact form (`LINKS.contactForm`) | Marketing, Research | Phase 3 |
| D14 | Semester labels: the industry site's "Spring 2026" and "Fall 2025", or TUM's terms | TUM's terms written out ("Summer semester 2026", "Winter semester 2025/26"), as `site.ts` already does for recruiting; map the industry labels once | Marketing, Industry | Phase 3 |
| D15 | Who can join: "all university students in Munich" or "enrolled at a university or in an apprenticeship" | One wording in `site.ts`, used on every page | Board | Phase 1 if decided early, otherwise phase 5 |
| D16 | Section labels: set every small label in uppercase mono (`06`, section 6), or only where it carries a date, place or status | Only where it carries information. Uppercase mono labels above every heading are among the most common signs of a generated site (`09`), and avoiding that look is the point of the brief | Marketing | Phase 2 |
| D17 | Dot illustrations as the one accent illustration per department and on empty pages (`10`) | Yes. They extend the globe, which is already ours, and tum.ai has nothing like them | Marketing | Phase 2 for the style, phase 6 for the set |
| D18 | Photo corners: square (`06`, section 5) or rounded as today | Try both on the home page and pick by eye. This is the most visible departure from "keep the look" | Marketing | Phase 2 |
