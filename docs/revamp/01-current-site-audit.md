# 1. Current site audit

Audited on 2026-12-21 against `main` at 3206d7e. Reviewed and corrected the same day in session 2; see `04-research-review.md` for what changed.

## Repository findings

- `src/content/site.ts` holds almost every fact, link and label. The revamp should extend this pattern, not replace it. Two places still break the rule: `src/app/membership/info/info.tsx` hard-codes conference numbers, partner names and the admission criteria, and `JoinDialog.tsx` hard-codes a join URL and the calendar script URL.
- `/about` reads members and departments from Supabase at build time and fails the build if the data is missing.
- **`department-pages` has no common ancestor with `main`.** It is a separate Next.js app (Sanity Studio, GSAP, Lenis, Tailwind 4) with its own home page, header and layout. `git merge` will refuse it without `--allow-unrelated-histories`, and merging it that way would collide on every root file. It needs a deliberate port.
- **`department-pages` also has its own look.** Each department has its own design (from an external design tool), with pill buttons, translucent rounded cards, Inter Tight and its own palette. That clashes with "Keep the look" (square buttons) and with the off-limits list in `02` (pill buttons). Its content model is worth keeping: Sanity holds department pages and their projects (title, description, one result, public link, image), and teams load from the membership platform's Supabase.
- `feat/recruiting` (native application form) is 16 commits ahead of `main`, 13 behind, and not merged. It adds `/membership/apply`, `/membership/withdraw`, `/privacy-policy` and a page fade. It touches the membership pages, so it should land before the membership work starts. **Update, same day:** the cleanup branch below was merged first, so this branch now conflicts with `main` in about 19 files (`08`).
- `chore/codebase-cleanup` (10 ahead, 9 behind, not merged) moves `main` to Tailwind 4 and pnpm, renames folders to kebab-case, adds route `_components/` folders, `src/lib/`, CSS modules and CI. Its notes say it should merge right after `feat/recruiting` and `department-pages`. The revamp should start from it, not from today's `main`.
- `main` uses Tailwind 3 and `department-pages` uses Tailwind 4. The cleanup branch closes that gap.

## Visual audit (live site, desktop 1440 px)

**Keep (this is what makes it look hand-made):**

- The dotted globe hanging from the top edge of the home page.
- Near-black canvas (`#03000b`), white square-cornered buttons whose hover is a hard 4 px violet offset shadow (no blur), solid violet footer.
- The sticker images (MetaMask, git, Hardhat, bag) in the join dialog.
- Real, slightly imperfect club photos. The two-row photo wall is the strongest section on the site.
- Short two-line headings with a small label above them.

**Problems:**

- **Low density.** The home page has five text blocks and one is a slogan. The Vision slideshow hides four of its five programme texts behind vertical tabs. A visitor cannot learn what a department does, what a project produced or what a partner gets.
- **Key work lives off-site.** Industry, Web3 Talents, Conference, Hackathon and Trading Challenge are all external links. Leaving the site is the main path through it.
- **No partner page.** "Become a partner" and "Get in touch" both open a bare form.
- **Accent text fails contrast.** Section labels use `#672eb3` on `#03000b`, a ratio of 2.6:1 (WCAG AA needs 4.5:1). `#c29fff` gives 9.6:1 and is already the palette's text step (`--violet-11`); `#a37bff` gives 6.8:1 but appears only in the unused timeline.
- **Three styles on one site.** Membership uses translucent rounded icon cards that do not match the square buttons and open layout on the home page. On `/events`, the embedded third-party ecosystem calendar (Pulse: white cards, magenta controls) fills about two thirds of the page. Photos have rounded corners while buttons are square.
- **Unsourced claims are live.** The membership page shows the unconfirmed community statistics (20+, 15+, 50+) and "1,000+ attendees and 150+ speakers"; the home page says TBC26 had "150+ speakers". No public source gives a speaker count above 125+ (TBC25). See `03`.
- **Dead weight.** The About timeline is commented out and its data stops at 2024. Icon cards use absolute positioning inside fixed heights, so longer text will overlap.
- **The globe never stops.** `Globe.tsx` starts its animation loop and never cancels it, so it keeps running after the visitor leaves the home page. It also ignores reduced motion.
- **Heading order.** The home page has five `h1` elements with `h3` labels above them. `/about` renders an `h1` for every member card, so it has dozens.
