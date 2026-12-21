# 4. Research review

Session 2 checked every claim in `01`, `02` and `03` on 2026-12-21 before building the plan on them. Corrections are already made in those files. This page records what was checked and what changed, so nobody has to repeat it.

## How it was checked

- **Code:** `main` at 3206d7e, read file by file for each claim.
- **Branches:** `department-pages`, `feat/recruiting` and `chore/codebase-cleanup` fetched; ancestry and divergence from `git merge-base` and `git rev-list`.
- **Live sites:** each public site rendered in a browser and read as text: tum-blockchain.com, conference26, hackathon, industry (projects, applicants, partners, about), trading, web3-talents. FAQ answers were expanded. The 17 project detail pages and the two linked project documents were opened.
- **Contrast:** WCAG relative-luminance formula, computed rather than read from a tool.
- **tum.ai (`02`):** not re-read. The benchmark records observations, not facts we publish, so it was left as written.

## Confirmed

| Claim | Result |
|---|---|
| `department-pages` has no common ancestor with `main`; Sanity, GSAP, Lenis, Tailwind 4 | Confirmed |
| `feat/recruiting` is 16 commits ahead of `main` | Confirmed (also 13 behind) |
| Label contrast 2.6:1; `#a37bff` 6.8:1; `#c29fff` 9.6:1 | Confirmed |
| About timeline commented out, data stops at 2024 | Confirmed |
| Membership icon cards use absolute positioning in fixed heights | Confirmed |
| TBC26 dates, venue and format; TBC25 numbers; past speakers | Confirmed on conference26 |
| Hackathon 2026 prizes, tracks and winners | Confirmed on hackathon |
| Trading Challenge dates, venue, rankings | Confirmed on trading |
| Web3 Talents format | Confirmed on web3-talents |
| Four partner quotes | Confirmed on industry/partners |
| 19 industry projects over five semesters | Confirmed |

## Corrected

| Was | Now | Why |
|---|---|---|
| Industry projects paid "up to" a stated hourly rate | Paid, "highly competitive", depends on the project; no rate | The industry site gives no rate. One 2024 project deck linked from it does, for that project only |
| Industry projects "3 months" | 3 or 6 months, called BlockSprint | industry/applicants |
| Mobile explorer and Fast Stake Shift partner "Solana" | Solana Beach | Named on both detail pages |
| "A detail page each" | 17 of 19; the Spring 2024 two link to partner material | industry/projects |
| Partners named only for some projects | Partner named for all 19 | Every project's public page or material names it |
| `#a37bff` "already in the palette or code" | Only in unused code; `#c29fff` is `--violet-11` | `globals.css`, `Timeline.tsx` |
| `site.ts` "holds every fact" | Almost; `info.tsx` and `JoinDialog.tsx` hard-code some | Code |
| "Several `h1` elements" | Five on home; one per member card on `/about` | Rendered page |
| "Two styles on one site" | Three: the Pulse calendar on `/events` is the third | Rendered page |

## Missed, now added

- `department-pages` has its own visual language (pill buttons, translucent rounded cards), which clashes with the revamp rules. Its Sanity content model is worth keeping. (`01`)
- `chore/codebase-cleanup` already moves `main` to Tailwind 4 and pnpm and renames folders. The revamp should start from it. (`01`)
- "150+ speakers" is live in two places with no source, and the membership page shows the unconfirmed community statistics. (`01`, `03`)
- The CTA's hard violet offset shadow and the join-dialog stickers are part of the hand-made look. (`01`)
- Sources for all ten homepage partner logos. (`03`)
- The industry site contradicts itself on dates and iteration numbers. Fix it at the source before copying from it. (`03`)

## Process gaps fixed

- `README.md` tells each session to take the first unchecked task in `STATUS.md`, but `STATUS.md` had no tasks. It now has a task list.
- Session 1 left no record of how its facts were checked. This page is that record for session 2.

## Rule check

Nothing in `docs/revamp/` is non-public: no personal contact details, budgets, contract terms or internal opinions. The only amounts are ones the club already publishes (the membership fee, hackathon prizes). The only people named are speakers listed publicly on the conference site. The pay-rate line was the one item that stretched a public source into a general claim; it is removed.
