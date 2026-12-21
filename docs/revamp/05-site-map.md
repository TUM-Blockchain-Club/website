# 5. Site map and navigation

Drafted on 2026-12-21 in session 2. The routes are the agreed site map and are not changed here. This document covers structure only: how things look is in `06` (creative direction) and what each page says is in `07` (page plan and content model). Every programme fact named here is in `03`; facts about the code name their file.

```
/                          home
Programmes (menu only)     /conference  /hackathon  /trading-challenge  /industry  /web3-talents  /research
/projects  /partners  /events
/about (#team)             /departments  /departments/[slug]  (/departments/[slug]/[page])
/membership                /membership/apply  /membership/withdraw
/imprint  /privacy-policy
```

## 1. Visitors

| Visitor | Page that answers them | The one action we want |
|---|---|---|
| Prospective members (students) | `/membership` | Apply at `/membership/apply` while recruiting is open; otherwise "Get notified", which focuses the footer newsletter |
| Programme applicants (BlockSprint, Web3 Talents, Hackathon, Trading Challenge) | The programme page | Apply or register on the programme's sub-site |
| Companies and sponsors | `/partners` | Send the partner form (`CTA.becomePartner`, `LINKS.partnerForm`) |
| Attendees | `/events`, then the programme page | Get a ticket or register on the sub-site; if nothing is open, subscribe to the newsletter |
| Researchers and universities | `/research` | Contact the Research department. The contact route needs owner confirmation (Research); until then the contact form (`LINKS.contactForm`) |
| Press | `/about` | Contact the club through the contact form. A press contact and press kit need owner confirmation (Marketing) |

`/projects` is the shared evidence page. Partners, applicants and press reach it from their own page; it is nobody's first stop.

## 2. Header

| # | Item | Goes to | Notes |
|---|---|---|---|
| 1 | Logo | `/` | |
| 2 | Programmes | Opens a menu; no page of its own | Conference `/conference` · Hackathon `/hackathon` · Trading Challenge `/trading-challenge` · Industry Projects `/industry` · Web3 Talents `/web3-talents` · Research `/research` |
| 3 | Projects | `/projects` | |
| 4 | Partners | `/partners` | |
| 5 | Events | `/events` | |
| 6 | About | `/about` | Departments are reached from here |
| 7 | Now | From `site.ts`, only while active | Replaces the hard-coded "Trading Challenge" glow button |
| 8 | Join us | `/membership` | Primary button. Label and href from `CTA.join` (the header hard-codes "Join Us" today) |

Changes from today: Membership leaves the header because Join us goes there, and the four external links (Industry, Web3 Talents, Conference, Trading Challenge) become on-site programme pages. No header item leaves the site or opens a new tab.

**The Now slot.** One entry in `site.ts` (`07` names it) with three fields: `label`, the short text in the header; `href`, normally the on-site programme page, which carries the sub-site link (an external href must come from `LINKS`); and `endsAfter`, the last day the slot shows, in Europe/Berlin time. From the next day it is gone.

Today: label "Trading Challenge 2027", href `/trading-challenge`, `endsAfter` 3 April 2027 (the finale; online trading runs 1 to 21 March 2027). With no entry or a past date the header has one item fewer and nothing else changes. There is one slot only; if two things compete, someone picks one (who: needs owner confirmation, Board or Marketing). Pages are built ahead of time, so a build-time date check only hides the slot at the next deploy; `08` decides between a check in the browser and a rebuild on the day. How the slot looks is `06`.

**Desktop (1024 px and up).** One full-width row fixed to the top, as today; not a floating pill bar (off limits in `02`). Programmes is a button, not a link: click, Enter or Space opens a panel with the six links; Escape, a click outside or choosing a link closes it, and Escape returns focus to the button. Hover may also open it, but click must work alone. Build it as a disclosure (`aria-expanded`), not an ARIA menu. The current page has `aria-current="page"`, and Programmes shows as active on any programme page.

**Mobile (below 1024 px).** The hamburger opens the existing full-screen violet menu, in the same order. Programmes expands in place and starts closed, so the menu fits a small phone. Now and Join us are the last two items. Tapping a link closes the menu. Escape closes it, focus stays inside while it is open and the page behind does not scroll; today's `FullScreenMenu` does none of these three.

**What the code needs.**

- `MenuLink` in `src/components/header/Header.tsx` is a flat `{ name, url, buttonType, target }`. Add a group shape: `name` and `children: MenuLink[]`, no `url`. Children are plain links, so the type itself stops a second level.
- `menuLinks` in `src/app/layout.tsx` stays the one place the header is configured (`AGENTS.md`). It takes Join us from `CTA.join`, the Now entry from `site.ts` and the programme names from `site.ts`. Recommended: one programme list in `site.ts` that the menu, the footer and the home page all read; `07` sets its fields. The desktop `nav` and `FullScreenMenu` both render groups.
- On `chore/codebase-cleanup` the type moves to `src/components/header/types.ts` and the mobile menu to `FullScreenMenu.tsx`. The revamp starts from that branch, so the change lands there.

## 3. Footer

The solid violet footer (`bg-accent`, `#672eb3`, white text) stays, with everything in it today. It gains site map columns. It repeats the header on purpose: it is where a visitor who read to the end goes next. Layout is `06`.

| Block | Contents | Today |
|---|---|---|
| Name, address, socials | `LEGAL_NAME`, `ADDRESS`, `SOCIAL_LINKS` | Exists |
| Newsletter | `NewsletterSignup` with `id="newsletter"` (`NEWSLETTER_ANCHOR_ID`) | Exists; keep the id |
| Programmes | The six programme pages | New |
| Club | About, Team (`/about#team`), Departments, Projects, Events | New |
| Get involved | Join us (`/membership`), Partners (`/partners`), Contact (`LINKS.contactForm`) | New; Contact moves here from the legal row |
| Programme sites | The five sub-sites from `LINKS`, marked as leaving the site | New |
| Legal | Imprint (`/imprint`), Privacy policy (`LINKS.privacyPolicy`, which `feat/recruiting` points at `/privacy-policy`), copyright line | Exists |

## 4. Programme pages and sub-sites

The main-site page answers "what is this, is it any good, who runs it". The sub-site does the transaction and holds the full detail. Each programme page has one clear button to its sub-site.

| Programme | Main-site page carries | Stays on the sub-site | Sub-site (`LINKS`) |
|---|---|---|---|
| Conference (`/conference`) | What TBC is; TBC26 dates, venue and three-day format; TBC25 in numbers, labelled as 2025; past speakers; editions list (TBC26, TBC25; older editions need owner confirmation, Board); who runs it (below) | Tickets, full agenda, speakers, side events, speaker applications, sponsor and community or media partner forms | `conferenceHome` (always the current edition), `conference`, `conference25` |
| Hackathon (`/hackathon`) | What it is and that it is part of the conference; 2026 dates, four tracks, prizes and audit credits; winners per track, linking to `/projects#hackathon`; members' results at other hackathons only as a list (the "20+" count waits for Marketing) | Applications, track and prize details, schedule, FAQ, photos | `hackathon` |
| Trading Challenge (`/trading-challenge`) | What it is; 2027 dates and TUM Audimax finale; two rankings; virtual capital; run by External Relations, platform by IT & Development; past editions need owner confirmation (External Relations) | Registration (not open yet), entry rules, scoring, prizes, venue, FAQ | `tradingChallenge` (points at `#format`) |
| Industry Projects (`/industry`) | BlockSprint: format (3 or 6 months, teams of 2 to 4, 15 to 20 hours a week, paid, no rate); what partners get; 19 public projects over five semesters with partners, linking to `/projects#industry`; partner quotes only after asking; run by Industry | Student and partner applications, project detail pages | `industry` |
| Web3 Talents (`/web3-talents`) | Format (free, 20 weeks, 10 topics, online Wednesdays 18:00 Berlin time, peer teaching in teams of three); participant quotes only after asking; past cohorts need owner confirmation (Web3 Talents); run by Web3 Talents | Applications and deadlines, course pages, community, student login | `web3Talents` |
| Research (`/research`) | Everything: what the department does; the two collaborations (wording still to be confirmed by the Research lead, per `site.ts`); outputs only once authors clear them; how to collaborate and how to join | No sub-site | None |

Only facts in `03` go on these pages. "150+ speakers" and TBC26 attendance have no source. Dates that go stale (application deadlines, cohort starts) stay on the sub-sites. Buttons that need a deeper sub-site link (Trading Challenge `#register`, industry applicants and partners pages, conference speaker applications) get their own `LINKS` entries first.

## 5. Cross-links

**Who runs what.** A programme page names its department only where this is public. Marketing and Legal & Finance are named on no programme page until they confirm their part.

| Programme | Run by | Source |
|---|---|---|
| Conference | Needs owner confirmation (Board). External Relations does the fundraising | `site.ts`, `DEPARTMENT_DESCRIPTIONS` |
| Hackathon | Needs owner confirmation (Board) | None |
| Trading Challenge | External Relations; IT & Development builds the platform | `site.ts`, `DEPARTMENT_DESCRIPTIONS` |
| Industry Projects | Industry | Club structure diagram on `/about`; industry.tum-blockchain.com |
| Web3 Talents | Web3 Talents | Club structure diagram on `/about` |
| Research | Research | `site.ts`, `DEPARTMENT_DESCRIPTIONS` |

**Links each page must carry.**

| From | Links to |
|---|---|
| Home | Each programme page (not the sub-site, unlike today's Vision tabs), `/projects`, `/partners`, `/membership` |
| Programme page | Its sub-site; its department page where public; its `/projects` section; `/partners` if it takes partners; `/events` while a date is set; `/membership` |
| Department page | The programme pages it runs; `/membership`; `/departments`; `/about#team` |
| `/projects` | For each entry: its programme page and the public detail page it already has. At the end: `/partners`, `/membership` |
| `/partners` | Each programme that takes partners; `/projects` as evidence; contact from `site.ts` (`LINKS.partnerForm`, `CONTACT.partnerships`, `CONTACT.hackathon`, `CONTACT.tradingChallenge`) |
| `/events` | Each club event's programme page first, its sub-site second. The ecosystem calendar is the only external block |
| `/about` | `/departments` and each department page, `#team`, `/membership`, `/partners` |
| `/membership` | `/departments` (where to apply), `/about#team` |

Rules: every page ends with an on-site next step before the footer, and an external link is never the only way on. Results live once, on `/projects`; programme and department pages show a few and link to their `/projects` section.

## 6. Department pages

- Ported from `department-pages`, which is a separate app with no common history (`01`). Routes: `/departments` (index of the seven), `/departments/[slug]`, and `/departments/[slug]/[page]` for the extra pages of departments with their own design.
- Reached from the departments section of `/about`, from programme pages ("Run by"), from `/membership` and from the footer. Not from the header.
- They sit inside the main header and footer. The branch's own top bars and footers go, and its "All departments" link, which points at `/` today, points at `/departments`. How the department designs adapt is an open decision in `08`, with options in `06`.
- `/studio` (Sanity Studio) is linked from no page, header or footer, and is kept out of search indexing. Who can open it is for IT & Development.
- Slugs come from Sanity. Proposal: one per public name in `DEPARTMENTS` (`external-relations`, `industry`, `it-and-development`, `legal-and-finance`, `marketing`, `research`, `web3-talents`). The branch keys the Research design as `research-and-development`; the final slug needs owner confirmation (Research, IT & Development).
- Three names are both a programme and a department: Industry, Web3 Talents, Research. The programme page is the work, for outsiders; the department page is the team and how to join it, for applicants. Each links to the other. `07` sets the split.
- Department text has two sources: `DEPARTMENT_DESCRIPTIONS` plus Supabase `cms_departments` on `/about`, and Sanity on the department pages. One has to win (open decision below).

## 7. URL rules

| Must keep working | Why |
|---|---|
| `/about#team` | `CTA.meetTheTeam`; linked from the live home page |
| `/membership` | `CTA.join`, `CTA.howToJoin` and the header; `/info-event` redirects here (`next.config.ts`) and must keep doing so. `/membership/apply`, `/membership/withdraw` and `/privacy-policy` join this list once `feat/recruiting` lands |
| `/events` | Header and live home page |
| `/imprint` | Linked from the footers of the conference26, hackathon, industry and trading sub-sites |
| `#newsletter` on every page | The footer form; trading.tum-blockchain.com links to `/#newsletter`; "Get notified" on `/membership` focuses it |
| `/api/newsletter/confirm` | Confirmation emails already sent carry this link |
| `tum-blockchain.com` and `www.tum-blockchain.com` | The sub-sites use both forms |

**`/conference` changes meaning.** Today `next.config.ts` sends it to conference.tum-blockchain.com with a permanent redirect. The agreed map makes it a page, so the redirect goes. Browsers that cached the redirect keep going to the sub-site for a while, and anyone who used `/conference` as a short link to buy tickets now lands on our page, so its ticket button sits in the first screen (`07`).

- Routes are lowercase, hyphenated, without a trailing slash, and named after the programme, not the edition (`/conference`, not `/tbc26`). Editions are sections on the page.
- Anchors that other pages link to stay stable once shipped: `/about#team`, `#newsletter`, and the new `/about#departments`, `/projects#industry`, `/projects#hackathon`, `/projects#research`. `07` may rename the new ones before launch, not after.
- Every external URL, sub-site deep links included, lives in `LINKS` in `site.ts`. Components never type a URL. `conferenceHome` is the link that always means the current edition.
- A route removed later gets a redirect in `next.config.ts`.

## 8. Not in scope

- How the header, menu, Now slot and footer look (`06`).
- Page contents, copy and content model fields (`07`).
- Merge order and phases (`08`).
- Changes to the sub-sites themselves, such as linking back to the new programme pages. Worth raising with each owner later.
- Moving tickets, registration or applications onto the main site.
- A `/programmes` overview page, per-edition routes, news or blog, search, a German version.
- Changes to the club name. `BRAND_NAME` in `site.ts` is the single switch for that.

## Open decisions for `08`

- Who chooses the Now entry (Board or Marketing), and whether its end date is checked in the browser or by a rebuild.
- External links site-wide: same tab or new tab (today's header opens them in new tabs).
- Department pages: the Research slug, and which source wins for department text (`site.ts` and Supabase, or Sanity).
- Who runs the Conference and the Hackathon, for the "Run by" line (Board).
- Contact routes for press (Marketing) and research partners (Research).
