# 8. Delivery order and open decisions

How the plan in `05` to `07` turns into work, in what order, and what has to be decided before each step. Nothing here starts until the Board signs off the plan (task 10 in `STATUS.md`), with one exception: phase 1 only corrects claims that are live today, so it can go to Marketing for approval straight away.

## What sign-off covers

The Board approves the direction: the site map (`05`), the logbook concept and its rules (`06`), the page plan and content model (`07`) and the order below. It does not have to settle every open decision at once. Each decision at the end of this page has an owner and blocks only the phase it names, so work starts as soon as the plan is approved.

## Before the revamp: land the open branches

Three branches change the same files the revamp will touch. Merging them first avoids rewriting the revamp three times.

| Order | Branch | Why first | Owner |
|---|---|---|---|
| 1 | `feat/recruiting` | Rebuilds the membership pages and adds `/membership/apply`, `/membership/withdraw` and `/privacy-policy` | IT & Development |
| 2 | `department-pages` | No common ancestor with `main`: port the routes, Sanity schema and studio by hand, not with `git merge` | IT & Development |
| 3 | `chore/codebase-cleanup` | Tailwind 4, pnpm, folder renames and CI. Its own notes say it goes right after 1 and 2 | IT & Development |

The revamp branches start from `main` after step 3. Phase 1 below can be approved now, but it edits files that steps 1 and 3 also change (`info.tsx`, `faq.tsx`, `site.ts`). Ship it right after step 1 as a copy-only change, or after step 3.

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

## Checks for every revamp pull request

- **Sources.** Every number and claim on the page is in `03`, or its `site.ts` entry carries a `source` link. A reviewer opens each new source.
- **Rules.** Nothing from the off-limits list in `02`. Nothing non-public (see `README.md`).
- **Look.** Before and after screenshots at 1440 px and 390 px for every page touched.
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
