# 12. Research: the live site today, measured

Iteration 2, task 18 (R12), session 3, 2026-12-21. Planning only. These are the numbers the revamp has to beat. `01` says how the site looks, `14` covers the code, and `13` covers search results.

## Method

Measured on 2026-12-21 against `https://www.tum-blockchain.com` (deployment `dpl_8fgUtzxaYiAxLh4PqivNKcxxZycn`), pages `/`, `/about`, `/membership`, `/events` and `/imprint`, with Playwright and Chromium.

- **Speed:** emulated phone (390 × 844, 3x pixels), 1.6 Mbit/s down, 150 ms latency, CPU slowed 4 times, empty cache, no scrolling. Three runs; the tables give the median. These are lab values from one computer, not data from real visitors. Lighthouse was not used, so do not compare these numbers with a Lighthouse score.
- **Accessibility:** axe-core 4.14.0 with its WCAG 2.0 to 2.2 A and AA rules plus best practices, at 390 and 1440 px, after scrolling through the page. Automated rules find only part of all problems. No screen reader was used.
- **Layout:** the same pages at 320, 390 and 1440 px, with full-page screenshots.
- **Search and link previews:** the HTML and status codes, read with `curl`.

## Summary

1. **The first screen is fast; the images are not.** On the home page the headline shows after 1.5 s, but the page goes on to load 3.1 MB. `/about` loads 7.3 MB and its main picture takes about 10 s.
2. **Two fixes are worth the most:** send resized slideshow images on the home page and resized member portraits on `/about`.
3. **No page scrolls sideways**, even at 320 px, and nothing jumps while loading. The revamp must keep both.
4. **Accessibility problems repeat:** violet label text on every page but the imprint, and 75 links on `/about` that have no name for a screen reader.
5. **Shared links show no picture**, and `robots.txt` and `sitemap.xml` are missing (task 24).

## Speed on a phone

| Page | First text (FCP) | Main content (LCP) | What the main content is | Blocked time (TBT) | Layout shift (CLS) | Load finished | Requests | Transferred |
|---|---|---|---|---|---|---|---|---|
| `/` | 1.5 s | 1.5 s | the `h1` | 109 ms | 0.001 | 16.7 s | 42 | 3,134 KB |
| `/about` | 1.6 s | **10.4 s** (7.2 to 13.5) | team banner photo | 30 ms | 0 | 38.2 s | 92 | 7,306 KB |
| `/membership` | 1.5 s | **3.8 s** | group photo | 19 ms | 0 | 3.8 s | 31 | 769 KB |
| `/events` | 1.4 s | 2.3 s | first event photo | 165 ms | 0 | 7.0 s | 39 to 41 | 1,209 KB |
| `/imprint` | 1.3 s | 1.3 s | a heading | 26 ms | 0 | 2.7 s | 26 | 541 KB |

Google calls an LCP of 2.5 s or less good, for real visitors ([web.dev](https://web.dev/articles/lcp)). `/about` and `/membership` miss it in this lab setup.

Where the bytes go (KB, first of the three runs):

| Page | Images | Scripts | Fonts | Rest |
|---|---|---|---|---|
| `/` | 2,593 | 331 | 170 | 40 |
| `/about` | 6,710 | 381 | 170 | 45 |
| `/membership` | 179 | 382 | 170 | 39 |
| `/events` | 319 | 646 | 170 | 74 |
| `/imprint` | 5 | 331 | 170 | 35 |

**Causes**

- **Home:** the four pictures of the Vision slideshow (`VISION_TABS` in `site.ts`) are sent as the original files: 752, 720, 460 and 372 KB, about 2.3 MB together. All four load before any scrolling, although only one tab is open. Every version in `16` drops this slideshow; its replacement must use `next/image`.
- **`/about`:** member portraits are served as original JPEGs from `/members/` and shown 78 px wide on a phone. The five heaviest files on the page include four of them, at 131 to 240 KB each. They are marked lazy, but on a slow connection Chromium starts loading far ahead, so most of them compete with the banner photo.
- **`/about` and `/membership`:** the main photo is not marked as important, so the browser finds out late that it matters. Next 16 has `preload` on `next/image` for this (`14`, section 7).
- **Every page:** about 330 KB of scripts, even on the imprint. The globe adds three.js on the home page only (`14`), and it starts late enough not to delay the headline here.
- **`/events`:** the Pulse calendar brings about 250 KB of extra scripts and ten requests to `yard.global` hosts on page load, before the visitor asks for it. It set no cookies and stored nothing in the browser in this test. Whether contacting a third party on load is acceptable is for Legal & Finance. D6 (load on request) would settle it.

## Accessibility

| Finding | Pages | Count at 390 px | WCAG | Settled by |
|---|---|---|---|---|
| Violet label text (`#672eb3` on `#03000b`), contrast 2.6:1 | home, about, membership, events | 5 on home, 2 on events, 1 or more on the others | 1.4.3 | Label colour in `06`, section 4 |
| Grey role text on member cards (`text-gray-500`, `MemberCard.tsx`), contrast 4.3:1 | about | most of the 81 contrast findings | 1.4.3 | `--tbc-ink-2` in `06` |
| Links that are only an icon, with no accessible name (`MemberCard.tsx`, social links) | about | 75 | 2.4.4, 4.1.2 | New: R12-03 |
| A slideshow tab that contains a link | home | 1 | 4.1.2 | Slideshow retired (`06`) |
| Several `h1`: 78 on about, 5 on home, 3 on membership | home, about, membership | n/a | best practice | `06`, section 10 |
| Empty headings (members without a role line) | about | 2 | best practice | New: R12-03 |
| No "skip to content" link; the header has about ten stops before the content | all | n/a | 2.4.1, to be judged by hand | New: R12-04 |
| Footer links Imprint, Privacy Policy and Contact are 20 px high | all | 3 | 2.5.8 asks for 24 px or enough spacing | 44 px rule in `06`, section 10 |

axe could not decide the contrast of 8 to 117 texts per page, mostly text over pictures or gradients, so those need a look by hand. The keyboard focus ring is the browser's own; it is visible, but thin.

**Works already, keep it:** `lang="en"` is set, every image has an `alt` attribute, `header`, `nav`, `main` and `footer` are present, no text is smaller than 12 px, and pinch zoom is not blocked.

## Phone layout

| Page | Height at 390 px | Note |
|---|---|---|
| `/` | 5,036 px (6 screens) | The headline, "Get in touch", the newsletter and the social icons fit on the first screen |
| `/about` | 14,420 px (17 screens) | One long team list. The only way to shorten it is the department filter |
| `/membership` | 5,466 px (6.5 screens) | The three unconfirmed statistics (`07`, copy fix 6) take a full screen of their own |
| `/events` | 3,928 px, and 9,994 px at 320 px once Pulse had loaded | The outside calendar can be longer than everything about the club |

- The membership cards under "What awaits you" are invisible until scrolled to, then fade in within about half a second. Without JavaScript, in print or in a page capture they stay blank. `06` already retires these entrances.
- The mobile menu's problems are in `14`, section 2.

## Search and link previews

| Check | Result |
|---|---|
| Titles | Unique on every page |
| Descriptions | Unique, but home says "The largest student-led blockchain club in Germany" (`07`, copy fix 3) and membership says "all university students in Munich" (D15) |
| `og:` and `twitter:` tags | None on any page, so shared links have no picture |
| Canonical address | None on any page |
| Structured data (JSON-LD) | None |
| `robots.txt`, `sitemap.xml` | 404 |
| `/conference` | 308 to the conference site. Browsers remember a 308, which is the problem `05` describes |
| `/info-event` | 307 to `/membership` |
| Unknown address | Answers with a real 404 status, which is right |
| The two vercel.app copies (`13`) | Both still answer 200 |

## Targets for the revamp

Measured the same way as above. These are proposals; IT & Development sets the final values.

| Target | Today | Proposed |
|---|---|---|
| LCP on every page | 1.3 to 10.4 s | 2.5 s or less |
| CLS on every page | 0.001 or less | stays below 0.1, best at 0 |
| Data before scrolling | 541 to 7,306 KB | 1,000 KB or less; 1,500 KB on photo-heavy pages |
| Largest single image on a phone | 752 KB | 200 KB |
| Requests to other companies on load | `/events` only | none |
| axe findings, serious or critical | on 4 of 5 pages | none |
| Sideways scrolling at 320 px | none | none |

## Feeds the catalogue

| ID | Slot | Requirement | Measured | Effort |
|---|---|---|---|---|
| R12-01 | H-PROG, F-PHOTO | Every photo goes through `next/image` with a real `sizes` value. No original file is sent to a phone | 2.3 MB of slideshow images | S |
| R12-02 | P-ABOUT | Resize member portraits when they are copied at build time (`memberData.ts`) or serve them through `next/image` | 131 to 240 KB for a 78 px picture | S |
| R12-03 | P-ABOUT | Name each social link ("LinkedIn, {member name}"); leave out the role heading when it is empty | 75 unnamed links, 2 empty headings | S |
| R12-04 | G-NAV | A "Skip to content" link as the first focus stop. More important with a second header row (G-NAV-2) | none today | S |
| R12-05 | F-PHOTO | Mark the first large photo of a page with `preload` | LCP 10.4 s on about, 3.8 s on membership | S |
| R12-06 | P-EVT | Nothing from Pulse loads until the visitor asks (P-EVT+2), or it is only a link (P-EVT+3) | ten requests on load | S |
| R12-07 | G-OG | `Organization` structured data with name, logo and social links, all from `site.ts` | none today | S |
| R12-08 | F-MOTION | Content is visible without JavaScript; no entrance starts from invisible | 17 hidden elements on `/membership` | S |

R12-01 to R12-05 and R12-08 are fixes, not matters of taste, so they apply to every version. R12-02, R12-03 and R12-05 can ship on today's site before the revamp.

## Not covered

- Real visitors: the site has no analytics, and Google's field data was not queried.
- Screen readers, Safari and Firefox.
- `/membership/apply` and `/privacy-policy`, which are not on `main` yet, and the sub-sites.
