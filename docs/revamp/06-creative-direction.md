# 6. Creative direction

Drafted on 2026-12-21 in session 2 and reviewed the same day: contrast values recomputed, claims about the code checked. Planning only: nothing here is approved, and no product code changes until the plan is signed off. It builds on `01` (what to keep), `02` (what is off limits) and `03` (facts we may publish). Contrast ratios are WCAG 2 relative-luminance ratios against `#03000b` unless another background is named.

**Added later, read with this file:** `09` (references, component map, checklist) and `10` (dot illustrations and image prompts). They raise three choices made here for a decision: D16 (mono labels), D17 (dot illustrations) and D18 (square photos) in `08`.

## 1. Concept: the logbook

The site reads as the club's logbook: a record of work that only grows. Each piece of work is an entry with a date, a place, what it was and one piece of evidence next to it (a result, a public page, a photo). A blockchain is a public, append-only record of dated entries that anyone can check. A student blockchain club that publishes its own work the same way shows what it is without needing a slogan. The logbook raises density in the ways `02` ("Why it works") describes: claims carry evidence, past events and projects build up into an archive, and research entries name the collaborator, status and start year. The look comes from our own parts: bold Manrope, a typed monospaced metadata line, square edges, real photos taped in, stickers and the hard violet shadow. It stays hand-made: students write the logbook, so it should look kept by hand, not polished by an agency. Section 11 checks it against every off-limits item.

## 2. What stays exactly as it is

| Element | Stays | Only change |
|---|---|---|
| Dotted globe hanging from the top edge (home only) | Position, colour, blend | Show a still frame when the visitor asks for reduced motion (today it always turns) |
| Near-black canvas `#03000b` | Every page | None |
| Square white CTA; hover lifts it with a hard 4 px violet offset shadow, no blur (`.tbc-button-cta`); outlined twin (`.tbc-button-outline`) | As they are | The same shadow also shows on `:focus-visible`, together with the white outline |
| Solid violet footer `#672eb3`, white text (8.0:1) | As it is | Social icons and the newsletter field lose their round corners |
| Photo wall: two rows drifting in opposite directions, edge fade, reduced-motion fallback | As it is | Square corners (`rounded-xl` goes) |
| Short two-line headings with a small label above | The pattern | The label is set in the mono face, in `#c29fff`, and becomes a `<p>`, not an `h3` |
| Real club photos, the join-dialog stickers, Inter for body text | As they are | None |

## 3. Typography

**Headings: keep Manrope (recommendation).** It is part of the look we keep, and tum.ai's recognisable move is light-weight oversized headings, not the face itself; the distance comes from weight, the mono layer and layout. A face change is a Marketing decision: if Marketing wants one, test a single alternative on the home hero first. The logbook does not depend on it.

**Add one monospaced face** for labels, dates, metadata, fact strips and captions, never for paragraphs or headings. Load two weights and the `latin-ext` subset only, through `next/font` (self-hosted, no request to Google). The export names below were not checked against the installed Next.js when this was written, so check them in `node_modules/next/dist/docs/` before coding (`AGENTS.md`).

| Candidate | `next/font/google` export | Licence | Note |
|---|---|---|---|
| IBM Plex Mono (recommended) | `IBM_Plex_Mono` | SIL OFL 1.1 | Reads like a typed record; clear digits; static weights, so load 400 and 500 |
| JetBrains Mono | `JetBrains_Mono` | SIL OFL 1.1 | Variable font, very legible at 12 px, reads more like code |
| DM Mono | `DM_Mono` | SIL OFL 1.1 | Softest, closest to Manrope's shapes; three weights only |

| Role | Face | Weight | Desktop | Mobile | Line height | Notes |
|---|---|---|---|---|---|---|
| Home `h1` | Manrope | 800 | 72 px | 40 px | 1.05 | Home only; tracking -0.02em |
| Page `h1` | Manrope | 800 | 64 px | 36 px | 1.05 | One per page |
| Section `h2` | Manrope | 700 | 48 px | 30 px | 1.1 | Two lines at most |
| Entry `h3` | Manrope | 700 | 24 px | 20 px | 1.25 | Entries, member names |
| Body | Inter | 400 | 18 px | 16 px | 1.6 | 15 px for small print |
| Label | Mono | 500 | 13 px | 12 px | 1.4 | Uppercase, tracking 0.08em, `#c29fff` |
| Meta line, fact value | Mono | 400 | 14 px | 13 px | 1.4 | Tabular figures |
| Caption | Mono | 400 | 12 px | 12 px | 1.4 | Smallest size on the site |

Rule: headings are bold (700 or 800) and never lighter than 600 anywhere. No heading is larger than 72 px.

## 4. Colour tokens

No new hue. Every value already exists in `globals.css`, Tailwind or the newsletter forms.

| Token | Hex | Comes from | Role | On `#03000b` |
|---|---|---|---|---|
| `--tbc-canvas` | `#03000b` | `--background` | Page background | n/a |
| `--tbc-ink` | `#ffffff` | `--foreground` | Headings, body, CTA fill, focus ring | 20.8:1 |
| `--tbc-ink-2` | `#b3b2b6` | Solid form of today's `text-white/70` | Secondary text, captions | 9.9:1 |
| `--tbc-label` | `#c29fff` | `--violet-11` (dark mode) | Labels, meta lines, fact keys | 9.6:1 |
| `--tbc-fill` | `#672eb3` | `--accent`, `--violet-9` | Footer, hard shadow, selected states. Never text on the canvas | 2.6:1 (white on it: 8.0:1) |
| `--tbc-paper` | `#e7d8ff` | `--violet-12` | Tape strips | 15.5:1 |
| `--tbc-surface` | `#1a1329` | `--violet-1` | Solid quiet blocks (FAQ, external frame) | white 18.0:1, label 8.3:1 |
| `--tbc-rule` | `#302e37` | Solid form of white at 18% | Hairlines (decorative) | 1.6:1 |
| `--tbc-field` | `#9a999d` | Solid form of white at 60% | Input borders on the canvas | 7.4:1 (UI needs 3:1) |
| `--tbc-ok` / `--tbc-error` | `#6ee7b7` / `#fca5a5` | `emerald-300` / `red-300` in the newsletter forms | Form status only; a form error needs a signal that is not violet | 13.7:1 / 11.0:1 |
| `--tbc-shadow`, `--tbc-radius` | `4px 4px 0 0 #672eb3`, `0` | `.tbc-button-cta` | The one shadow and the one radius (section 5) | n/a |

- `--violet-11` is `#c29fff` only in dark mode (`#7648c3` in light mode), so components use `--tbc-label`, not the scale step. On the cleanup branch (Tailwind 4) the tokens become `@theme` variables.
- `--tbc-label` is for the canvas only: on the violet footer it drops to 3.7:1, so footer text and the footer field border stay white (8.0:1). Alpha text (`text-white/85`, `/80`, `/70`) becomes a solid token so every ratio is fixed and testable.

## 5. Shape and elevation

- **Square corners everywhere, photos included** (`--tbc-radius: 0`). Round corners in code today: home and about photos (`rounded-2xl`), the photo wall (`rounded-xl`), event cards and membership cards (`rounded-2xl`), the newsletter field (`rounded-xl`), social icons, member avatars, member socials and the team filter (`rounded-full`).
- **Flat at rest.** One shadow, `--tbc-shadow` (hard 4 px offset, no blur), shown only on hover or focus of interactive things: the CTA, the "Now" slot and linked photo tiles. No blurred shadows, no glows: `.tbc-button-glow`, `-sheen`, `-sunray` and `-aurora` go, and so does the radial glow behind the membership page.
- **No glass or translucent cards.** No `backdrop-blur`, no `bg-white/5` or `bg-[#1d1b36]/70`. A block that needs a background uses solid `--tbc-surface`. The join-dialog scrim stays dark but loses its blur.
- **No pills.** Header links, filters, tags and social icons are square. A tag is mono text in a 1 px square border.

## 6. Signature elements

| Element | What it is | Use it on | Never |
|---|---|---|---|
| Entry header | Mono meta line (date · place · type · partner where public), `h3` title, one sentence, evidence line ("Result" or "Source", linked) | `/projects`, events archive, `/research`, hackathon results, department project lists, past editions on programme pages | Hero, mission or about intro, team grid, legal pages; never without a date; never with an invented result |
| Fact strip | Full-width row of 3 to 6 mono key/value pairs under a heading and its intro, with hairlines above and below and one "Source" link at the end; wraps to two columns on mobile | Top of programme pages, event entries, project detail | As a side column; beside a paragraph or mission statement; in the home hero; with oversized numerals; with any figure not in `03` |
| Taped photo | Square photo, one solid `--tbc-paper` strip (about 64 × 18 px, tilted -4° to 4°, angle fixed per image so server and client render match) across the top edge, mono caption below: place, then date | Entries, about story, programme and department pages | Photo wall, partner logos, member portraits, the globe area; stock or generated images |
| Stickers | Existing set (MetaMask, git, Hardhat, bag) plus club-made ones (department marks, event marks) that Marketing designs. Status stickers ("Applications open", "1st place") are real HTML text in a tilted white square, canvas-coloured text (20.8:1) | Join dialog, membership, one per department page, hackathon results | Over text or faces; more than two per screen; on `/partners`, legal pages or the footer; third-party marks next to partner content or claims (it reads as endorsement) |
| Hairline list | Entries in one column, newest first, split by 1 px `--tbc-rule` lines; years or semesters are sub-headings in the same column | Archives, project index, research, FAQ | Boxed card grids; parallel columns per semester |
| "Now" slot | Square outlined header button with a mono "NOW" prefix in `--tbc-label`, driven by `site.ts` | Header only | Glow, gradient or animation |
| External link mark | A mono "↗" after the link text, plus visually hidden "(leaves this site)" | Every link that leaves the site, sub-sites included | Internal links; an icon with no text alternative |

```text
30–31 OCT 2026 · HACKATHON · API3 TRACK
CreatorPay: 1st place
Also 3rd place in the TUM Blockchain Track. Source: hackathon.tum-blockchain.com

PROGRAMME BlockSprint | DURATION 3/6 months | TEAMS 2–4 students | TIME 15–20 h/week | PUBLIC PROJECTS 19
```

## 7. Motion

| Motion | Decision |
|---|---|
| Photo wall drift | Keep as it is: CSS only; still and scrollable sideways under reduced motion |
| Globe rotation and flying dots | Keep; render one still frame under `prefers-reduced-motion` (missing today) |
| CTA hover lift (150 ms) | Keep; under reduced motion keep the shadow and drop the movement |
| 350 ms page fade (`template.tsx`, `feat/recruiting`) | Keep: opacity plus an 8 px rise, already off under reduced motion. No extra per-section reveals on top of it |
| Accordion slide (300 ms) | Keep; add the reduced-motion guard it lacks |
| Vision slideshow auto-advance (5 s); framer-motion entrances on membership (`whileInView`) | Retire: the slideshow hides four of five texts and moves on its own; content is visible on load |
| Lenis smooth scroll and GSAP (`department-pages`) | Drop in the port. Lenis replaces native scrolling, which is the scroll hijacking we rule out; in the branch GSAP is imported only in `smoothScroll.ts` to keep ScrollTrigger in step with Lenis. Use native scroll and `scroll-margin` for anchors. **Decision: IT & Development** |

No scroll snapping, pinning, parallax or scroll-linked animation anywhere.

## 8. Component inventory

| Component (today) | Decision | Notes |
|---|---|---|
| `globe`, `photo_wall`, `container`, `cta_pair`, `hero_cta`, `join_dialog` | Keep | Globe: reduced-motion still frame. Wall: square corners. Dialog: stickers stay, scrim without blur |
| `button`: `cta`, `outline`, `link` | Keep | Shadow also on focus |
| `button`: `primary`, `secondary` | Restyle | Drop `hover:backdrop-blur-sm` and the soft shadow |
| `button`: `glow`, `sheen`, `sunray`, `aurora` | Retire | `glow` is replaced by the "Now" slot; the other three are unused |
| `header` | Restyle | Programmes menu and "Now" slot (see `05`); square, no glow |
| `footer`, `social`, `newsletter` | Restyle | Square icons and field; solid field background with a `--tbc-field` border (white in the footer) |
| `accordion` (FAQ) | Restyle | Hairline list on `--tbc-surface`; reduced-motion guard |
| `partner_logos` | Restyle | One untiered grid; on `/partners` each logo names its project or event |
| `member_card` | Restyle | Square badge (keep the lanyard-slot idea), square portrait, name as `h3`, violet or white ribbons instead of blue and green |
| Team filter chips (`Team.tsx`), club structure diagram | Restyle | Square tabs (selected = `--tbc-fill`); square boxes with white and `#c29fff` lines |
| Events `EventCard` (rounded, translucent) | Restyle | Entry with a taped photo |
| Pulse ecosystem calendar (`YardCalendar`) | Restyle | See below |
| Membership translucent rounded icon cards and stat cards (`info.tsx`) | Retire | Entries and a fact strip from `site.ts`; the unconfirmed 20+/15+/50+ never show |
| `slideshow`, `constellar`, about timeline, contact page | Retire | Programme entries replace the slideshow, the archive replaces the timeline (club history needs the Board, `03`); the other two are commented out |
| Label, entry, fact strip, taped photo, sticker, hairline list, "Now" slot, external frame | New | One Storybook story each |

**Pulse calendar.** Frame it as an external insert taped into the logbook, so it stops reading as a third style. It goes last on `/events`, under its own `h2` with the label "External · curated by Pulse". It sits inside a square 1 px `--tbc-rule` frame with a mono bar saying the club does not organise these events. It loads only when the visitor presses "Show the ecosystem calendar", which also keeps the third-party script off by default. Its cards never mix with club entries. Whether the embed can take dark colours or a shorter list needs IT & Development to check; the current code already injects a text-colour fix into it.

## 9. Department pages

`department-pages` gives each department its own design. The IT & Development design runs on a theme system (14 accents, style packs with their own radii and fonts) and uses its "tech" pack with Inter Tight. The Research design uses Sora, DM Sans and its own oklch palette. Both use pill buttons and translucent rounded cards. The content model fits the logbook well, so the port keeps the content and replaces the look.

- **Shared, not negotiable:** header, footer, canvas, tokens, Manrope, Inter and the mono face, square shapes, CTA, entry, fact strip, hairline list, motion rules.
- **Department character, up to three items:** a cover photo (Sanity `coverImage`, taped in); one club-made department sticker (Marketing); one accent illustration in white and `#c29fff` line work drawn by the department (for example an IT & Development stack block in mono, or a Research protocol diagram). No stock art.
- **Field mapping:** `tagline` becomes the label; `heroTitle` the page `h1`; `heroText` the intro; `projects` (title, description, result, publicLink, image) become entries with the result as the evidence line and `publicLink` as the source; `techStack` and `tools` become square mono tags; `whatWeDo`, `howWeWork`, `whatsNext` and `howToJoin` become sections with two-line headings; `partners` becomes a logo list that names the project; `contactEmail` shows only a public role address.
- **Retire in the port:** theme and style packs, per-department fonts and palettes, pills, glass cards, Lenis and GSAP. Also the Research design's direct stylesheet link to `fonts.googleapis.com`: it sends every visitor's IP address to Google, which a Munich court (LG München I, January 2022) found unlawful without consent. `next/font` serves fonts from our own domain, so all fonts go through it.

**Decision needed: IT & Development** (owner of `department-pages` and the port) **and Marketing** (character limits, stickers).

## 10. Accessibility rules

- Contrast: text at least 7:1 on the canvas (every text token in section 4 clears it), UI boundaries at least 3:1, and `#672eb3` never as text on the canvas.
- One `h1` per page: the home page's five `h1`s become one `h1` and `h2`s; on `/about`, member names become `h3` under the "Team" `h2`. Labels are not headings: the small label is a `<p>` before the heading, not an `h3`.
- Focus: a 2 px white outline with a 2 px offset on every interactive element (20.8:1 on the canvas, 8.0:1 on the footer). The violet shadow alone is not a focus indicator (2.6:1). Anything shown on hover also shows on focus.
- Alt text and captions live in `site.ts` with each image (add an optional `caption`). Tape, stickers without text and the globe are decorative (`alt=""`, `aria-hidden`); a portrait next to its `h3` name uses `alt=""` so the name is not read twice.
- Touch targets at least 44 px (the existing `min-h-11` pattern). Motion follows section 7.

## 11. Distance from tum.ai

| Off-limits item (`02`) | How this direction avoids it |
|---|---|
| Logo-shaped photo mask in the hero | The hero keeps the dotted globe and text; photos are never masked, only square |
| Alternating dark and white full-page sections | One canvas on every page; the only colour block is the violet footer; the white Pulse calendar sits in a framed, on-demand insert |
| Pill buttons and floating pill navigation bar | Square buttons, tags and tabs; the header stays a full-width bar |
| Light-weight oversized headings | Headings are 700 or 800 and 72 px at most |
| Right-hand statistics column beside a mission statement | Numbers sit only in full-width fact strips below a heading, at body size, never in a side column and never next to the mission text |
| Service list with a photo that swaps on hover | Each programme entry shows its own photo, always visible; the slideshow is retired |
| "Two quick questions" partner matcher | `/partners` is a plain list of ways to partner, evidence and a contact |
| Semester grid with parallel tracks | Archives are one column, newest first, with semester sub-headings |
| Research page styled as a paper, with a globe of arcs | Research uses the same entry header as everything else; the globe stays on the home page only |
| Tiered Gold/Silver/Bronze logo wall | One untiered logo grid; logos are labelled by project or event, not by tier |
| Any of their phrases | Copy is written from `03` and `site.ts` under the voice rules below |

## 12. Voice

1. Every entry has a date and a place. Past work is in the past tense.
2. Be specific: name the project, partner, track and result. Use only partner names that a public project page already gives (`03` as corrected in `04`).
3. Put the evidence next to the claim: every number says what it counts and links its source in the same block. Counts that the site can compute (members, projects) are computed, never typed in.
4. No "leading", "biggest", "largest" or "best" without a public source. This covers the home `h1`, the "biggest student-run" line and the `layout.tsx` meta description.

| Today | Rewrite (label · heading) | Source |
|---|---|---|
| Home `h1`: "Germany's Leading Blockchain Student Initiative" | Option A. REGISTERED E.V. · ACCREDITED TUM STUDENT CLUB · "19 industry projects. / Five semesters, one club." | `03` industry list; count computed from the project list once it is in `site.ts` (see `07`) |
| Same | Option B. TUM BLOCKCHAIN CLUB E.V. · "{n} active members, seven departments, / one registered club" | `03`: member count from Supabase at build time; departments and e.V. from `site.ts` |
| Same | Option C. ACCREDITED TUM STUDENT CLUB · "We run a conference, a hackathon / and industry projects" | conference26, hackathon and industry sub-sites (`03`) |
| "A Growing Family … the biggest student-run blockchain club in Germany" | THE TEAM · "{n} active members / in seven departments" | Member count from Supabase at build time; departments from `site.ts` |
| "From the best, For the best" | BLOCKSPRINT · "Student teams of two to four / on partner projects", with the fact strip from section 6 | industry.tum-blockchain.com (`03` as corrected in `04`) |

## Open decisions

- Marketing: keep Manrope (recommended); mono face (IBM Plex Mono recommended); home headline (options A to C in section 12); framing the Pulse calendar (section 8); new club-made stickers; dated photo captions (each date needs owner confirmation).
- IT & Development: drop Lenis and GSAP in the port; check the Pulse embed's theming and load it on demand.
- IT & Development and Marketing together: department character limited to three items (section 9).
