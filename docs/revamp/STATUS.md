# Status

## Now

**Agents: go to "Work to claim" below.** The plan and the second research round are complete. Two things are open: the repository owner's picks (`17-picks.md`) and the Board's sign-off (task 10). Until the picks are in, treat `05` to `08` as version V1 of three (`16`). Start with `README.md`, then `08-delivery.md`, which says what sign-off covers and lists 18 open decisions, each with an owner and a recommendation. No product code has changed on this branch.

## Tasks

Take the first unchecked task without an owner. Put your name or agent id and the date after it, and commit that change on its own before you start.

### Research

- [x] 1. Repository and branch audit (`01-current-site-audit.md`). Session 1, 2026-12-21
- [x] 2. Visual audit of the live site (`01-current-site-audit.md`). Session 1, 2026-12-21
- [x] 3. tum.ai benchmark (`02-benchmark-tum-ai.md`). Session 1, 2026-12-21
- [x] 4. Publishable facts with sources (`03-facts-and-sources.md`). Session 1, 2026-12-21
- [x] 5. Review tasks 1 to 4 against the code, the branches and the public sites; correct 01 and 03 in place (`04-research-review.md`). Claude, session 2, 2026-12-21

### Plan

- [x] 6. Site map and navigation (`05-site-map.md`). Claude, session 2, 2026-12-21
- [x] 7. Creative direction (`06-creative-direction.md`). Claude, session 2, 2026-12-21
- [x] 8. Page plan and content model (`07-page-plan.md`). Claude, session 2, 2026-12-21
- [x] 9. Delivery order and open decisions (`08-delivery.md`). Claude, session 2, 2026-12-21
- [x] 11. References, 21st.dev component map and checklist (`09-references-and-components.md`). Session 1, 2026-12-21
- [x] 12. Dot illustration test, Midjourney prompts, photo and video rules (`10-illustrations-and-images.md`). Session 1, 2026-12-21
- [x] 13. Merge order updated after the cleanup merge; work split for parallel agents (`08-delivery.md`). Session 1, 2026-12-21
- [ ] 10. Plan sign-off. Owner: Board. Not an agent task: the plan is approved when the Board says so, and this line records who approved it and when.

## Work to claim

Do these on a new branch from `main`, never on this one. Claim a line here first, on `revamp/creative-plan`.

### Can start before sign-off

These fix or test something without committing to the new design.

- [ ] 14. Merge `main` into `feat/recruiting` and resolve about 19 conflicts (`08`, "Before the revamp"). Ask IT & Development first: the branch has an owner. Owner:
- [x] 15. Globe: stop the animation loop when the page is left, and show a still frame with reduced motion (`08`, package D). Owner: Claude, session 3, 2026-12-21, branch `fix/globe-animation-loop`
- [ ] 16. Throwaway home page mockup that shows D16, D17 and D18 side by side, so the Board and Marketing can decide by looking. Needs the repository owner's go-ahead. Owner:

- [ ] 24. Search hygiene (`13`, R13-10): canonical URLs and `metadataBase`, `robots.txt` and `sitemap.xml` (both 404 today), and redirect or noindex the two vercel.app copies of the main and industry sites, which outrank the real sites in search. Checked by hand on 2026-12-21. Owner:

### After sign-off

Files, dependencies and "done when" for each package are in `08`, "Working at the same time".

- [ ] A. Tokens and primitives. Owner:
- [ ] B. Content model. Owner:
- [ ] C. Header and footer (after 14). Owner:
- [ ] E. Illustrations. Owner:
- [ ] F. Projects page (after A and B). Owner:
- [ ] G. Partners page (after A and B). Owner:
- [ ] H. Programme pages (after A and B). Owner:
- [ ] Phases 4 to 6 in `08`, in that order. Owner:

### Iteration 2: more research, then alternatives to choose from

Requested by the repository owner on 2026-12-21: research further, and turn the plan into versions and alternatives, so components can be picked from different versions when building. Planning only, on this branch.

- [x] 17. Peer benchmark: student blockchain clubs and strong student-initiative sites (`11-research-peers.md`). Claude, session 2, 2026-12-21
- [x] 18. Live-site baseline: mobile layout, performance, accessibility, search and link previews (`12-research-baseline.md`). Claude, session 3 (taken over from session 2 at the owner's request), 2026-12-21
- [x] 19. Audience evidence: what each visitor asks, from public sources, and what only real people can answer (`13-research-audience.md`). Claude, session 2, 2026-12-21
- [x] 20. Build options on today's `main`, read against the installed Next.js docs (`14-research-tech.md`). Claude, session 2, 2026-12-21
- [x] 21. Component catalogue: every slot with its alternatives, each with an ID (`15-alternatives.md`). Claude, session 3 (taken over from session 2 at the owner's request), 2026-12-21
- [x] 22. Versions: the logbook plus two more complete concepts, written as picks per slot (`16-versions.md`). Claude, session 3 (taken over from session 2 at the owner's request), 2026-12-21
- [x] 23. Picks sheet for the repository owner (`17-picks.md`). Claude, session 3 (taken over from session 2 at the owner's request), 2026-12-21

## Log

- 2026-12-21: branch created; repo and branch audit done (`01-current-site-audit.md`).
- 2026-12-21: tasks 2 to 4 done in session 1 (visual audit, benchmark, facts). The task list was added in session 2.
- 2026-12-21: task 5 done. Session 1's research reviewed; 01 and 03 corrected in place; findings in `04-research-review.md`.
- 2026-12-21: task 6 done (`05-site-map.md`). Drafted by a subagent from a shared brief, reviewed in session 2: the `/conference` redirect, `/info-event`, inbound sub-site links and the mobile menu claims were checked against the code and the live sites.
- 2026-12-21: task 7 done (`06-creative-direction.md`, "the logbook"). Drafted by a subagent, reviewed in session 2: every contrast ratio recomputed and each claim about the current code and the department designs checked; added the Google Fonts privacy note.
- 2026-12-21: task 8 done (`07-page-plan.md`). Drafted by a subagent, reviewed in session 2: kept the December hero row it had dropped, fixed a wrong note about `HERO_SOCIALS`, and sourced the partner and lecture rows it had left open.
- 2026-12-21: task 9 done (`08-delivery.md`): merge order, six phases, checks for every pull request, a content track and 15 open decisions. README now indexes all eight documents. The plan is ready for sign-off.
- 2026-12-21: tasks 11 to 13 done in session 1. `chore/codebase-cleanup` reached `main` before `feat/recruiting`, so `08` has a new merge order. Three choices from `06` are now decisions: D16 (mono labels), D17 (dot illustrations), D18 (photo corners).
- 2026-12-21: task 19 done (`13-research-audience.md`). Drafted by a subagent, reviewed in session 2; the missing robots.txt and sitemap and the unindexed vercel.app copies were re-checked with curl. Added task 24 for them.
- 2026-12-21: task 20 done (`14-research-tech.md`). Drafted by a subagent on a scratch worktree of `main` (build passes in 15 s), reviewed in session 2: the font exports, the 124 KB gzip three.js chunk, the missing `metadataBase` and all 24 cited Next.js doc paths were checked. The globe's loop keeps running after leaving the home page (task 15).
- 2026-12-21: task 17 done (`11-research-peers.md`): 13 peer sites at 1440 and 390 px, 25 catalogue rows. Drafted by a subagent, reviewed in session 2; the Berkeley hex-string artwork that weakens D17's "nobody has this" was checked on the screenshot.
- 2026-12-21: task 15 done on branch `fix/globe-animation-loop` (from `main` at fcf9b23), not merged yet. One loop instead of one per dot. Measured on a production build in Chromium at 1440 and 390 px, on a 120 Hz display: frame callbacks on the home page went from about 3,100 to 120 per second, and to 0 on `/about` after leaving, while scrolled past the globe, and with reduced motion (still frame, redrawn on resize). Bytes are unchanged; R14-22 to R14-24 in `14` stay open.
- 2026-12-21: session 3 took over tasks 18 and 21 to 23 at the owner's request.
- 2026-12-21: task 18 done (`12-research-baseline.md`): five pages measured on an emulated phone, axe at two widths, search tags. Largest finds: 2.3 MB of unresized slideshow images on home, full-size member portraits and 75 unnamed links on `/about`.
- 2026-12-21: tasks 21 to 23 done (`15-alternatives.md`, `16-versions.md`, `17-picks.md`): 29 slots, 121 IDs, three versions. Drafted by three subagents from one shared ID list, then consolidated in session 3. Changed in the merge: V3 has no separate highlight (it repeated the hero date), V2 gets the status line on programme pages, the logo row is part of H-PROOF-2, and the requirements from `12` are fixes in `15`.
