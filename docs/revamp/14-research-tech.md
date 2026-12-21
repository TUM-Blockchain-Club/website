# 14. Research: build options

Iteration 2, task 20 (R14), 2026-12-21. Planning only. Slots as in the shared taxonomy (see `15-alternatives.md`).

## Method

On 2026-12-21 I made a detached worktree of `origin/main` at `fcf9b23` outside the repository, ran `pnpm install --frozen-lockfile` (pnpm 11.1.3, 8.6 s) and read the guides that ship with the installed Next.js 16.4.6 in `node_modules/next/dist/docs/` (475 files; every doc path below is relative to that folder). I read `AGENTS.md`, `docs/codebase-cleanup-2026-12.md`, `docs/site-content.md`, `package.json`, `next.config.ts`, the header, globe, photo wall, layout and `src/content/site.ts` on `main`, and the Sanity files on `department-pages` with `git show`. I built `main` the way CI does (`.github/workflows/ci.yml`): mock member API from `scripts/mock-supabase.mjs`, stand-in `SUPABASE_*` values, then `pnpm build`. JS sizes are the files in `.next/static/chunks` that each prerendered page references (raw bytes, and `gzip -9`). Behaviour was measured with Playwright (headless Chromium) against `next start` on the local build: rAF callbacks per second on `/` and after a client-side link to `/about`, with and without emulated reduced motion; and the mobile menu at 390 px (Tab order, Escape, wheel scroll). One scratch build added test OG files to the worktree to see the output, then removed them. Platform facts come from the vendors' docs (URLs given); legal points are flags for Legal & Finance, not advice.

## Baseline on `main` (all slots)

| Fact | Evidence |
|---|---|
| `pnpm build` passes with stand-in env vars in 15 s (compile 6.8 s, TypeScript 6.3 s), Turbopack. `pnpm build-storybook` passes in 14 s | Measured |
| All five pages are static; only the two newsletter API routes are dynamic. `next start` serves `/` with `Cache-Control: s-maxage=31536000`, `x-nextjs-cache: HIT` | Build output; `curl -I` |
| `cacheComponents` is off, so the previous caching model applies (`revalidate`, `dynamic` segment configs) | `next.config.ts`; `01-app/02-guides/caching-without-cache-components.md` |
| Page JS (gzip): imprint 238 KB, about 290 KB, home 366 KB. The only extra chunk on home is three.js plus the globe: 503,576 B raw, 124,478 B gzip, about a third of the home page's JS | Measured |
| framer-motion sits in a 135,521 B raw / 43,763 B gzip chunk loaded by `/about` and `/membership` | Measured (`MotionValue` in the chunk) |
| No `og:` or `twitter:` tags in any page head; the description is still "The largest student-led blockchain club in Germany." | `.next/server/app/index.html` |
| Fonts are already self-hosted: no `fonts.googleapis.com` or `gstatic` in built HTML or CSS; woff2 files under `/_next/static/media`, two preloaded | Measured |
| Radix on `main`: accordion, avatar, dialog 1.3.1, icons, slot. `react-navigation-menu` was removed in the cleanup as unused | `package.json`; cleanup doc, "Removed" |
| The App Router runs Next's built-in React `19.3.0-canary`; the installed `react` package (used by Storybook) is 19.2.9 | `node_modules/next/dist/compiled/react/cjs/react.production.js` |
| Vercel builds a Preview deployment for every pushed branch; the latest commits on `main`, `department-pages` and `revamp/creative-plan` all show "Vercel: success" | GitHub REST API, `commits/<sha>/statuses` and `deployments` |

## 1. A-CONTENT: where content lives

| Option | How "every fact has a source" is enforced | Effort | Risk, dependencies |
|---|---|---|---|
| `site.ts` as today (415 lines) | Make `source: Source` a required field on every fact type (`07` Part B); `pnpm typecheck` in CI fails if one is missing; the reviewer opens the URL in the pull request | S | None. The file keeps growing |
| `site.ts` split into `src/content/programmes.ts`, `projects.ts`, `events.ts`, `partners.ts`, re-exported from `site.ts` | Same as above; optional scheduled job that checks each `source` URL still answers | S | None; update `AGENTS.md` and `docs/site-content.md`, which name `site.ts` |
| MDX for long prose (programme stories, about) | Prose cannot carry facts: numbers are imported from `site.ts` into the MDX. MDX exports are not type-checked, so "no numbers in MDX" is a review rule or a small lint script | M | Four packages (`@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`), `pageExtensions`, a required `mdx-components.tsx`; no frontmatter by default; with Turbopack, plugins are named as strings (`01-app/02-guides/mdx.md`) |
| Sanity, as on `department-pages` | A `source` field with `rule.required().uri()` in the schema; checked in the Studio, but publishing skips pull-request review. Today `department` and `departmentProject` have no source field | L | `next-sanity` 13 and `sanity` 6, Studio at `/studio`, `SanityLive` and `draftMode()` in the root layout; `src/sanity/env.ts` throws if the project id or dataset is missing; the branch is on Next 16.5.1, `main` on 16.4.6 |
| A Supabase table next to `cms_departments` | `source text not null` plus a check constraint; read at build like `memberData.ts` | L | No review step; needs an editing screen in the membership platform; a change shows only after a redeploy, because pages are built ahead |

Recommendation: split `site.ts` into modules now (it is the same rule, easier to review); MDX only if prose outgrows strings; Sanity only for department prose, as `07` already says.

## 2. G-NAV and G-MOBILE: Programmes menu and mobile menu

Today: `Header` is a client component that renders `menuLinks` as buttons; four of them open other sites in a new tab. `FullScreenMenu` swaps the hamburger for a full-screen `div`. Measured at 390 px: no `role` or `aria-modal`; focus falls to `body` on opening because the trigger unmounts; the page scrolls behind the menu (wheel moved `scrollY` to 800); Tab leaves the menu after "Join Us" into the page; Escape does nothing.

| Option | Programmes (desktop disclosure) | Mobile menu | Effort | Risk |
|---|---|---|---|---|
| Plain React and native elements | `button` with `aria-expanded` and `aria-controls`, Escape closes and refocuses the button, outside `pointerdown` closes | `inert` on the rest of the page, `overflow: hidden` on `html`, focus moved in and back by hand | S desktop, M mobile | Focus containment written and tested by us |
| Radix | `@radix-ui/react-navigation-menu`, re-added (1.4.6 on npm, `pnpm view`) | `@radix-ui/react-dialog`, already installed and used by `JoinDialog`; its dependencies include `@radix-ui/react-focus-scope`, `@radix-ui/react-dismissable-layer` and `react-remove-scroll` (`node_modules/@radix-ui/react-dialog/package.json`), so focus trap, Escape and scroll lock come with it | S mobile, M desktop | Desktop re-adds a dependency the cleanup removed |
| HTML features | Popover API (`popovertarget`), light dismiss and Escape without JS; React 19 types already have `popover` and `popoverTarget` (`@types/react`) | `<dialog>` with `showModal()`: Escape and an inert background ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)); scroll lock still needs CSS such as `html:has(dialog[open])` | S | Popover arrived in Firefox 125 and Safari 17, and tap-outside on iOS was fixed only in Safari 18.3 ([web.dev](https://web.dev/blog/popover-baseline)); Next's floor is Safari 16.4 and Firefox 111 (`03-architecture/supported-browsers.md`) |

If Cache Components is ever enabled, routes stay mounted in a hidden `<Activity>` and open menus can survive navigation; close them on `Link`'s `onNavigate` (`01-app/02-guides/preserving-ui-state.md`). Recommendation: the mobile menu on Radix Dialog (no new dependency); Programmes as a plain React disclosure, which is what `05` specifies.

## 3. G-NOW: a dated highlight on a site built ahead of time

The root layout already decides at build time (`isRecruitingOpen()`), and no route sets `revalidate`.

| Option | What the docs say | Effort | Risk |
|---|---|---|---|
| Build-time filter plus a pre-paint browser check: drop expired entries at build; an inline script compares today in Europe/Berlin (`Intl.DateTimeFormat` with `timeZone`) with `data-ends-after` and hides the slot before first paint | The inline-script pattern and `suppressHydrationWarning` are the documented way to correct server HTML before paint; `useEffect` flashes (`01-app/02-guides/preventing-flash-before-hydration.md`) | S | The expired entry stays in the HTML (crawlers, no-JS) until the next deploy |
| Hourly ISR: `export const revalidate = 3600` in the root layout | The lowest `revalidate` of a route's layouts wins, so every route regenerates hourly; the value must be a literal (`caching-without-cache-components.md`); the first request after expiry still gets the stale page; on error the last good page is served (`01-app/02-guides/incremental-static-regeneration.md`) | M | `/about` would rerun `memberData.ts` at request time, which writes pictures into `public/members/`; that write may fail on a serverless host (not tested) |
| Daily redeploy: a GitHub Actions `schedule` calls a Vercel [Deploy Hook](https://vercel.com/docs/deploy-hooks) just after midnight Berlin time | Not a Next feature. Bonus: the member count and team page refresh daily | S | Needs the hook URL as a repository secret; GitHub disables schedules in public repositories after 60 days without activity ([GitHub docs](https://docs.github.com/en/enterprise-server@3.16/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows)) |
| Vercel Schedule calling a route that runs `revalidatePath('/', 'layout')` | `crons` in `vercel.json` is now legacy, replaced by `schedules` ([Vercel](https://vercel.com/docs/schedules/migrate-from-cron-jobs)); Hobby runs at most every 15 minutes ([Vercel CLI](https://vercel.com/docs/cli/schedules)) | M | Needs a secret on the route and inherits the ISR caveats above |
| Cache Components: `cacheComponents: true` with `partialPrefetching: true`, and the slot in a `'use cache'` component with `cacheLife('hours')` | Changes the rendering model for the whole site; `revalidate` and `dynamic` segment configs are removed; `Date.now()` in a prerender must sit inside `use cache` or after `connection()` (`03-api-reference/05-config/01-next-config-js/cacheComponents.md`, `01-app/01-getting-started/08-caching.md`, `03-api-reference/04-functions/cacheLife.md`) | L | Too large a change for one header item |

Recommendation: build-time filter plus the pre-paint check (D9's own wording), optionally with the daily deploy hook.

## 4. G-OG: link previews

A scratch build added `src/app/opengraph-image.png` (with `.alt.txt`) and `src/app/events/opengraph-image.tsx`. Both produced `og:image` and `twitter:image` tags; the generated image was prerendered at build (22 KB PNG). Without `metadataBase` the build warned and every image URL became `http://localhost:3000/...`. Set `metadataBase` from `SITE_DOMAIN` first, whichever option wins (`03-api-reference/04-functions/generate-metadata.md`).

| Option | Notes | Effort |
|---|---|---|
| None (today) | Shared links show no picture | none |
| Static files: `opengraph-image.png` per route folder, designed by Marketing | The OG file must stay under 8 MB and the Twitter one under 5 MB or the build fails (`03-api-reference/03-file-conventions/01-metadata/opengraph-image.md`, `01-app/01-getting-started/14-metadata-and-og-images.md`). Goes stale when titles change | S |
| Generated: `opengraph-image.tsx` with `ImageResponse` from `next/og` | Generated at build unless it reads request data. Flexbox and a subset of CSS, no grid; 500 KB limit including fonts and images; fonts must be TTF, OTF or WOFF, not WOFF2, so the `next/font` files cannot be reused: commit Manrope as TTF and read it once at module scope (`03-api-reference/04-functions/image-response.md`) | M |

Recommendation: one generated template (`10`, "Link previews") plus a static root fallback.

## 5. F-TYPE: loading the faces

Export names confirmed in `node_modules/next/dist/compiled/@next/font/dist/google/index.d.ts`: `IBM_Plex_Mono` (line 6665), `JetBrains_Mono` (7391), `DM_Mono` (3985), `Manrope` (9225); `Inter` (7089). From the bundled `font-data.json`: IBM Plex Mono has static weights 100 to 700 and `weight` is required; DM Mono has only 300, 400 and 500, `weight` required, subsets `latin` and `latin-ext` only; JetBrains Mono and Manrope are variable (`wght`), so `weight` is optional. All four offer `latin-ext`. The docs say Google fonts are served from our own domain and "no requests are sent to Google by the browser" (`01-app/01-getting-started/13-fonts.md`); the built output confirms it (baseline table).

| Option | Trade-off | Effort |
|---|---|---|
| `next/font/google`, as Manrope and Inter today | Files are fetched during the build, so the build needs to reach Google | S |
| `next/font/local` with committed font files | Builds work offline; the same family can be committed as TTF for OG images; keep the OFL licence file next to the fonts | S |

Recommendation: `next/font/google` for the mono face, like the other two; switch to local only if OG images need the files anyway.

## 6. F-MOTION and the globe

Measured on the local build: the home page makes about 607 rAF callbacks per second; after a client-side link to `/about` the canvas is gone but 1,535 callbacks per second keep running, against 0 on `/about` loaded directly. With reduced motion emulated the globe still turns (293 per second). CPU figures from headless Chromium use software WebGL and are not representative. The code explains it: cleanup removes the resize listener and disposes the renderer, but never cancels the frame loop, never stops the `setTimeout` that spawns flying dots, and every flying dot creates a geometry and material that are never disposed. The canvas is up to 1820 × 1820 px. The globe has 2,080 dots (2,019 distinct positions).

| Option | Effort | Notes |
|---|---|---|
| Fix in place: cancel the loop and timers, reuse one dot geometry, pause off-screen (`IntersectionObserver`, `visibilitychange`), draw one frame and stop with reduced motion | S | Task 15. Bytes unchanged (124 KB gzip) |
| As above, loaded after first paint with `next/dynamic` and `ssr: false` inside the client `HomeView`, a still image in its place until then | S | `ssr: false` works only from Client Components (`01-app/02-guides/lazy-loading.md`). Same bytes, off the critical path |
| Pre-rendered still (and optionally a short loop) instead of WebGL for reduced motion or slow devices | S to M | A loop needs a pause button and no autoplay with reduced motion (`10`, "Video") |
| A 2D canvas dot globe without three.js: about 2,000 points projected per frame, arcs as curves | M | Saves about 124 KB gzip on home; must match the look by eye, so keep both as Storybook stories |

Other motion: CSS only (Tailwind `motion-safe` and `motion-reduce`; the page fade on `feat/recruiting` is already a CSS class in `template.tsx`); framer-motion, installed, 44 KB gzip on `/about` and `/membership`, and `06` retires its entrances; React `<ViewTransition>`, which the docs say ships with React 19.3 (`01-app/02-guides/view-transitions.md`) and which Next's built-in React exports, but Storybook's React 19.2.9 does not. Recommendation: fix in place plus lazy loading now; the 2D globe as a measured alternative; CSS only, and drop framer-motion when its two users are restyled.

## 7. F-PHOTO: images, taped photos, D18

`next.config.ts` allows qualities 75, 90 and 95 (Next 16 requires the list; the default is `[75]`) and keeps the default WebP output; `priority` is deprecated in favour of `preload`, and `JoinDialog` still uses it (`03-api-reference/02-components/image.md`). Photos are prepared by hand: originals in the git-ignored `public/originals/`, metadata stripped, WebP quality 90 (`docs/site-content.md`; `scripts/` has no image script), then re-encoded by the optimiser at 90 or 95.

| Option | Effort | Notes |
|---|---|---|
| Taped photo, CSS: a `::before` strip on the photo wrapper, angle from a per-image `tapeAngle` in `site.ts` passed as a CSS variable | S | Server component, no JS; a fixed angle avoids hydration mismatches, as `06` asks |
| Taped photo, asset: two or three tape pieces made by Marketing (transparent image), placed over the corner | S plus the asset | Most hand-made; decorative, `aria-hidden` |
| Taped photo, CSS with torn ends via `clip-path` | S | Middle ground |
| D18 comparison: a `--radius-photo` token in `@theme` (Tailwind 4 turns it into `rounded-photo`), used on every photo wrapper | S | One line flips square or rounded; a Storybook decorator can toggle a `data-photo` attribute the way `.storybook/preview.ts` already toggles `data-mode` |
| AVIF as well as WebP | S | About 20% smaller, 50% slower to encode, cached per format; the docs still recommend WebP for most sites (`03-api-reference/02-components/image.md`, `formats`) |

Recommendation: CSS tape, the radius token with the Storybook toggle, WebP as today.

## 8. A-MEASURE: knowing whether the revamp works

The root layout loads `<Script defer data-domain={SITE_DOMAIN} src={NEXT_PUBLIC_ANALYTICS_SRC}>` only when the variable is set. `data-domain` is the attribute Plausible's script reads ([Plausible](https://plausible.io/data-policy)), so a Plausible-compatible script fits with no code change; `NEXT_PUBLIC_` values are inlined at build, so changing it needs a redeploy (`01-app/02-guides/environment-variables.md`).

| Option | What it needs | Effort |
|---|---|---|
| No site analytics; count outcomes where they land: newsletter confirmations, partner-form submissions, applications | Nothing on the site | S |
| EU-hosted cookieless tool through the existing hook (Plausible Cloud: no cookies, daily-rotated salt, data stored in the EU on servers in Germany, per its [data policy](https://plausible.io/data-policy)) | An account and the env var | S |
| Self-hosted (Plausible CE, Umami) | A server to run and patch; Umami reads `data-website-id` ([Umami](https://docs.umami.is/docs/tracker-configuration)), so the hook needs a second attribute | M |
| Vercel Web Analytics | The `@vercel/analytics` component (not the hook); cookieless, visitors identified by a request hash that resets daily ([Vercel](https://vercel.com/docs/analytics/privacy-policy)); plan limits apply | S |
| Server or CDN logs | Prerendered pages are answered from cache (`s-maxage=31536000`), so function logs do not see page views; log export depends on the Vercel plan (not checked) | M |
| Own Web Vitals endpoint with `useReportWebVitals` | Somewhere to store the data; performance only (`01-app/02-guides/analytics.md`) | M |

For Legal & Finance (flags, not advice): the legal basis under GDPR Art. 6; whether anything is stored on or read from the visitor's device ([§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), the former TTDSG); a processing agreement (GDPR Art. 28) and, for a US provider, the transfer basis; an update to the privacy policy, which today is a Drive PDF (`LINKS.privacyPolicy`). Recommendation: outcome counts now; a Plausible-compatible EU tool through the existing hook once Legal & Finance agree.

## 9. A-I18N: English only or German later

The docs route languages by sub-path: every special file moves under `app/[lang]/`, the root layout too; `generateStaticParams` keeps each language static; dictionaries load on the server (`server-only`, or `lang()` from `next/root-params`); language detection lives in `proxy.ts`, the Next 16 name for middleware (`01-app/02-guides/internationalization.md`, `03-api-reference/03-file-conventions/middleware.md`). `metadata.alternates.languages` writes the `hreflang` links (`03-api-reference/04-functions/generate-metadata.md`).

| Option | Cost |
|---|---|
| English only (today), with labels and prose kept out of components so a dictionary can be added later | S |
| German for a few pages only (for example `/de/membership`) as separate routes | M, and the two versions drift |
| Full `[lang]` routing with dictionaries | L for code (every route and `menuLinks` move; metadata per language), plus a German writer for every future change |

Recommendation: English only for the revamp. Sourced facts stay shared, so a later German version translates labels and prose, not facts.

## 10. Previewing alternatives while building

| Option | For | Effort | Risk |
|---|---|---|---|
| A Storybook story per alternative (set up, built in CI) | Components side by side, at 390 and 1440 px | S | Pages with build-time data are awkward; publishing the Storybook needs setup (the Chromatic addon is installed) |
| A preview route per variant, `src/app/preview/[variant]/page.tsx`, returning `notFound()` when `VERCEL_ENV` is `production`, `noindex` | Whole pages side by side on one deployment | M | Preview code lives in the repository until it is deleted |
| A Vercel preview per branch (already happens) | Whole site per version | S | A new mix of picks needs a new branch; preview URLs may ask for a Vercel login (not checked) |
| A picks file, `src/content/picks.ts`, mapping each slot to an alternative ID, read at build | Mixing picks across versions | M | Unpicked variants stay in the bundle until removed |

Avoid runtime flags in cookies or query strings: `cookies()` and `searchParams` are request-time APIs and would make the static pages dynamic (`01-app/01-getting-started/08-caching.md`). Recommendation: the picks file, viewed through a Vercel preview per branch; each alternative also gets a Storybook story for close comparison.

## Feeds the catalogue

| ID | Slot | Alternative | Effort | Risk | Seen or measured | Notes |
|---|---|---|---|---|---|---|
| R14-01 | A-CONTENT | `site.ts` with a required `source` on every fact type, enforced by `pnpm typecheck` | S | Low | `site.ts` on `main` | Baseline for every other row |
| R14-02 | A-CONTENT | Content modules under `src/content/`, re-exported from `site.ts` | S | Low | 415-line `site.ts` | Same rule, smaller files to review |
| R14-03 | A-CONTENT | MDX for long prose; numbers imported from `site.ts` | M | Medium | `02-guides/mdx.md` | Four new packages; prose not type-checked |
| R14-04 | A-CONTENT | Sanity with a required `source` URL field | L | High | `department-pages` | Skips review; Next 16.5.1 vs 16.4.6 |
| R14-05 | A-CONTENT | Supabase table with `source not null`, read at build | L | Medium | `memberData.ts` pattern | Needs an editing screen; redeploy to publish |
| R14-06 | G-NAV | Programmes as a plain React disclosure | S | Low | `05` spec | No dependency |
| R14-07 | G-NAV | Radix Navigation Menu, re-added | M | Medium | cleanup doc | Dependency the cleanup removed |
| R14-08 | G-NAV | Popover API panel (`popovertarget`) | S | High | web.dev | Below Next's browser floor; iOS fix in Safari 18.3 |
| R14-09 | G-MOBILE | Full-screen menu on Radix Dialog | S | Low | installed, `JoinDialog` | Focus trap, Escape, scroll lock included |
| R14-10 | G-MOBILE | Native `<dialog>` with `showModal()` and CSS scroll lock | S | Medium | MDN `dialog` page | Scroll lock by hand |
| R14-11 | G-MOBILE | Plain React with `inert` and `overflow: hidden` | M | Medium | measured gaps | Most code to test |
| R14-12 | G-NOW | Build-time filter plus pre-paint inline date check | S | Low | `preventing-flash-before-hydration.md` | Matches D9 |
| R14-13 | G-NOW | Hourly ISR in the root layout | M | Medium | ISR guide | All routes regenerate; `/about` writes files |
| R14-14 | G-NOW | Daily redeploy from a GitHub schedule and a Vercel Deploy Hook | S | Low | Vercel, GitHub docs | Also refreshes member data |
| R14-15 | G-NOW | Vercel Schedule calling `revalidatePath` | M | Medium | Vercel docs | Secret plus ISR caveats |
| R14-16 | G-NOW | Cache Components with `use cache` and `cacheLife` | L | High | `cacheComponents.md` | Site-wide model change |
| R14-17 | G-OG | Static `opengraph-image.png` per route plus `metadataBase` | S | Low | scratch build | Images go stale with titles |
| R14-18 | G-OG | Generated `opengraph-image.tsx` with committed TTF fonts | M | Low | scratch build (22 KB PNG) | No WOFF2; 500 KB limit |
| R14-19 | F-TYPE | Mono face via `next/font/google` (`IBM_Plex_Mono`, `weight` required) | S | Low | `next/font` types | Self-hosted, build needs Google |
| R14-20 | F-TYPE | Faces via `next/font/local`, files committed | S | Low | `13-fonts.md` | Offline builds; reusable for OG |
| R14-21 | F-MOTION | Globe fixed in place: loop stops, pauses off-screen, still frame | S | Low | 1,535 rAF/s after leaving `/` | Task 15 |
| R14-22 | F-MOTION | Globe loaded after first paint with a still placeholder | S | Low | 124 KB gzip chunk | Pairs with R14-21 |
| R14-23 | F-MOTION | Globe as a pre-rendered still or short loop | S | Medium | `10` video rules | Loses live arcs |
| R14-24 | F-MOTION | 2D canvas dot globe without three.js | M | Medium | 2,080 dots | Saves about a third of home JS |
| R14-25 | F-MOTION | CSS-only motion; framer-motion removed | S | Low | 44 KB gzip on two pages | Follows `06` §7 |
| R14-26 | F-PHOTO | CSS tape strip with a fixed per-image angle | S | Low | `06` §5 | No JS |
| R14-27 | F-PHOTO | Hand-made tape asset overlaid | S | Low | `06` §5 | Needs Marketing |
| R14-28 | F-PHOTO | `--radius-photo` token with a Storybook toggle for D18 | S | Low | `.storybook/preview.ts` | Decide by eye |
| R14-29 | A-MEASURE | Outcome counts at destinations, no site script | S | Low | existing forms | Nothing for Legal |
| R14-30 | A-MEASURE | EU-hosted cookieless tool through the existing hook | S | Low | Plausible data policy | Legal & Finance sign-off |
| R14-31 | A-MEASURE | Vercel Web Analytics | S | Medium | Vercel docs | US processor |
| R14-32 | A-MEASURE | Self-hosted Plausible CE or Umami | M | Medium | docs.umami.is | A server to run; Umami needs a second attribute |
| R14-33 | A-I18N | English only, labels kept out of components | S | Low | i18n guide | Keeps the door open |
| R14-34 | A-I18N | Full `[lang]` routing with dictionaries | L | Medium | i18n guide | Ongoing translation |
| R14-35 | Process | Picks file viewed through a Vercel preview per branch | M | Low | deployments API | Recommended way to compare |
| R14-36 | Process | Storybook story per alternative | S | Low | CI builds it | Component level |
| R14-37 | Process | `/preview/[variant]` routes, 404 in production | M | Medium | `VERCEL_ENV` | Side by side, then delete |
