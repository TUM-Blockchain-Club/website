# 1. Current site audit

Audited on 2026-12-21 against `main` at 3206d7e.

## Repository findings

- `src/content/site.ts` already holds every fact, link and label. The revamp should extend this pattern, not replace it.
- `/about` reads members and departments from Supabase at build time and fails the build if the data is missing.
- **`department-pages` has no common ancestor with `main`.** It is a separate Next.js app (Sanity Studio, GSAP, Lenis, Tailwind 4) with its own home page, header and layout. `git merge` will refuse it without `--allow-unrelated-histories`, and merging it that way would collide on every root file. It needs a deliberate port.
- `feat/recruiting` (native application form) is 16 commits ahead of `main` and not merged. It touches the membership pages, so it should land before the membership work starts.
- `main` uses Tailwind 3 and `department-pages` uses Tailwind 4.

## Visual audit (live site, desktop 1440 px)

**Keep (this is what makes it look hand-made):**

- The dotted globe hanging from the top edge of the home page.
- Near-black canvas (`#03000b`), white square-cornered buttons, solid violet footer.
- Real, slightly imperfect club photos. The two-row photo wall is the strongest section on the site.
- Short two-line headings with a small label above them.

**Problems:**

- **Low density.** The home page has five text blocks and one is a slogan. A visitor cannot learn what a department does, what a project produced or what a partner gets.
- **Key work lives off-site.** Industry, Web3 Talents, Conference, Hackathon and Trading Challenge are all external links. Leaving the site is the main path through it.
- **No partner page.** "Become a partner" and "Get in touch" both open a bare form.
- **Accent text fails contrast.** Section labels use `#672eb3` on `#03000b`, a ratio of 2.6:1 (WCAG AA needs 4.5:1). `#a37bff` gives 6.8:1 and `#c29fff` gives 9.6:1; both are already in the palette or code.
- **Two styles on one site.** Membership uses translucent rounded icon cards that do not match the square buttons and open layout on the home page.
- **Dead weight.** The About timeline is commented out and its data stops at 2024. Icon cards use absolute positioning inside fixed heights, so longer text will overlap.
- **Heading order.** Pages use several `h1` elements with `h3` labels above them.
