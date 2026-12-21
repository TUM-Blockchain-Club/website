# 7. Page plan and content model

Drafted on 2026-12-21 in session 2. Planning only: nothing here is approved and no product code changes on this branch. Routes are the agreed site map in `05`. Visual treatment is in `06` and left out here. Decisions (D1, D2 and so on) are listed in `08`.

**How to read the tables.** Source: `KEY` is an existing export of `src/content/site.ts`; `NEW KEY` is one to add there; Supabase is member and recruiting data read at build time; Sanity is the `department-pages` CMS; Link is a sub-site. Status: **ready** names its row in `03`; **owner** names the department that must confirm first. A block waiting on an owner is left out of the page, never filled with a placeholder. Every page has exactly one `h1`; block labels are not headings (`01`).

## Part A. Pages

### / (home)

For: everyone. Action: open one programme page. Three paths stay visible: join, partner, follow (`08`, phase 4).

| # | Block | Source | Status |
|---|---|---|---|
| 1 | Hero: globe, `h1`, one-line description, then the existing `HeroCta` row unchanged: "Get in touch", the inline newsletter form and the "Follow us" line. That row was chosen from five previewed layouts in December 2026 (`docs/homepage-hero-cta.md`); only the target of "Get in touch" moves to /partners once that page exists. Joining stays in the header | NEW `HOME.hero`; `CTA.getInTouch` (href → /partners); `HERO_SOCIALS` | headline: Marketing (D5, options in `06`) |
| 2 | Partner logos, "Collaborated with" | `FEATURED_PARTNERS` (+ `source`) | ready (03: homepage partner logos) |
| 3 | What we are: mission paragraph and team photo. No statistics beside it (`02`, off limits) | NEW `MISSION`; `PHOTOS.teamBanner` | ready (03: e.V. and accredited TUM club) |
| 4 | Programmes: all six visible at once, each with name, one sentence, one labelled fact and a link to its page. Replaces the Vision slideshow, which hides four of five texts | NEW `PROGRAMMES` (replaces `VISION_TABS`) | ready for five; Research: owner Research |
| 5 | Recent work: three featured entries → /projects | NEW `PROJECTS` (`featured`) | ready (03: industry projects) |
| 6 | A growing family: active members across seven departments, photo wall, "Meet the team", "How to join" | Supabase `fetchActiveMemberCount`; `DEPARTMENTS`; `PHOTO_WALL` | ready |
| 7 | Open for collaboration: TUM context, "Become a partner" → /partners | `TUM_RANKING` | owner Marketing (QS source not in 03) |

A number appears only next to what it counts, with its edition: "1,200+ attendees (TBC25)" with the conference, "EUR 12,000+ in prizes (Hackathon 2026)" with the hackathon. The member count is computed, never typed.

### Programme pages: /conference, /hackathon, /trading-challenge, /industry, /web3-talents, /research

For: that programme's visitor. Action: go to the sub-site to buy a ticket, register or apply (Research: contact the department). The sub-sites stay; the on-site page explains and links. The CTA sits in the first screen; on /conference it is the ticket button, because `/conference` used to redirect to the conference site (`05`).

Shared template. Everything comes from NEW `PROGRAMMES[slug]` unless named.

| # | Block | Source |
|---|---|---|
| 1 | Intro: label, `h1`, two-sentence summary, primary CTA to the sub-site; a date line when the `NOW` slot points here | `.summary`, `.cta`; NEW `NOW` |
| 2 | Key facts: three to five, each labelled with its edition | `.facts` (each with `source`) |
| 3 | How it works: format as dated steps or days, in one list | `.format` |
| 4 | Evidence for this programme only: results, projects, speakers, quotes | `PROJECTS`, `HACKATHON_RESULTS`, `QUOTES` filtered by programme |
| 5 | Photos: two to four real photos from this programme | `PHOTOS` |
| 6 | For partners: one line → /partners | `PARTNER_WAYS` |
| 7 | Run by: the department → /departments/[slug], contact address | `.department`; `CONTACT` |
| 8 | Closing CTA, same as block 1 | `.cta` |

| Route | Key facts | Evidence | CTA, contact | Status |
|---|---|---|---|---|
| /conference | TBC26: 29 to 31 Oct 2026, House of Communication; Conference Day, Digital Assets Day curated by Bundesblock, hackathon. TBC25 numbers, labelled TBC25 | past speakers named in 03; `LINKS.youtubeVideos` | `LINKS.conferenceHome`; `CONTACT.partnerships` | ready (03: TBC26, TBC25). No TBC26 figures exist. Running department: owner Board |
| /hackathon | Hackathon 2026: 30 to 31 Oct 2026; four tracks; EUR 12,000+ in prizes; USD 16,000 in audit credits | `HACKATHON_RESULTS` with Devfolio links | `LINKS.hackathon`; `CONTACT.hackathon` | ready (03: Hackathon 2026). Wins at other hackathons: owner Marketing |
| /trading-challenge | 2027: online 1 to 21 March; finale 3 April, TUM Audimax; two rankings; virtual capital; registration not open | past editions: owner External Relations | `LINKS.tradingChallenge`; `CONTACT.tradingChallenge` | ready (03: Trading Challenge). Leave out the sub-site's sponsorship goal |
| /industry | BlockSprint: start of each semester, 3 or 6 months, teams of 2 to 4, 15 to 20 h a week, paid ("highly competitive", no rate); 19 public projects | `PROJECTS` type industry; partner quotes after D7 | `LINKS.industry`; NEW `LINKS.industryTalentPool`; /partners | ready (03: BlockSprint). Next iteration dates: owner Industry (03: industry site dates) |
| /web3-talents | free; 20 weeks; 10 topics; online Wednesdays 18:00 Berlin time; peer teaching in teams of three | participant quotes after D7 | `LINKS.web3Talents` | ready (03: Web3 Talents). Cohort dates: owner Web3 Talents |
| /research | collaborations with the TUM Institute for Network Architectures and Services and zkSecurity | entries: question, collaborator, status, output | NEW `CONTACT.research`; until confirmed, `LINKS.contactForm` (`05`) | owner Research (whole page; `site.ts` already flags it) |

### /projects

For: partners, applicants, press. Action: open a project's detail page.

| # | Block | Source | Status |
|---|---|---|---|
| 1 | Intro: `h1`, one line on what is listed; counts per type computed from the entries | `PROJECTS`, `HACKATHON_RESULTS` | ready |
| 2 | Filters: type (industry, hackathon, research) and semester. A type shows only when it has entries. Types are also the stable anchors `#industry`, `#hackathon`, `#research` (`05`) | computed | ready |
| 3 | List, newest semester first: title, partner, semester, type, one-line summary, result, detail link | `PROJECTS` | ready (03: 19 industry projects); results: owner Industry |
| 4 | Hackathon 2026: 12 placements across four tracks; CreatorPay is one entry with two placements | `HACKATHON_RESULTS` | ready (03: winning projects) |
| 5 | Research: only submitted or accepted work its authors cleared | `PROJECTS` type research | owner Research |
| 6 | Next step: "Partner on a project" → /partners; "Join a BlockSprint team" → /industry | `CTA` | ready |

Seed data is the 03 table: 19 projects (Spring 2026: 3, Fall 2025: 4, Spring 2025: 6, Fall 2024: 4, Spring 2024: 2) with the partner each public page names. 17 link to a Notion detail page; the two Spring 2024 entries link only to the partner's material (03). Spring 2026 still reads "current" on the industry site: owner Industry. Semester labels follow the industry site (Spring, Fall); switching to TUM's SoSe and WiSe is open (Marketing).

### /partners

For: companies. Action: contact us about one way to partner.

| # | Block | Source | Status |
|---|---|---|---|
| 1 | Intro: `h1`, one line on what companies do with the club | NEW `PARTNERS_PAGE` | owner External Relations (copy review) |
| 2 | Ways to partner, one block each: what it involves, who runs it, link. No prices, packages or tiers | NEW `PARTNER_WAYS` | see below |
| 3 | Evidence: industry projects with partner and result; the four partner quotes once each person agrees | `PROJECTS`; NEW `QUOTES` | projects ready; quotes: owner Industry (D7) |
| 4 | Process for an industry project: you define the problem; the club turns it into a project with milestones and a goal; the club selects the team; kick-off, mid-term and final events; a club mentor runs weekly calls | `PARTNER_WAYS` industry `steps` | ready (03: BlockSprint for partners) |
| 5 | Contact: email and partner form; industry address and form | `CONTACT.partnerships`, `LINKS.partnerForm`; NEW `CONTACT.industry`, `LINKS.industryPartnerForm` | ready (both public on industry.tum-blockchain.com/partners) |

| Way | What it involves (public wording only) | Status |
|---|---|---|
| Industry project (BlockSprint) | A Web3 problem from the partner (research, a prototype, an improvement); a selected team of 2 to 4 students for 3 or 6 months | ready (03: BlockSprint) |
| Conference and hackathon sponsorship | Sponsor TBC or the hackathon, or run a hackathon track; community, media and speaker roles. Details on request | ready (03: ways to partner on the conference, on the hackathon) |
| Trading Challenge sponsorship | Sponsor the prizes for the two rankings | ready (03: Trading Challenge sponsors). No funding goal |
| Research collaboration | A small team of mostly master's students works part-time on an open problem, aiming for a paper | owner Research |
| Web3 Talents lecture | An industry expert opens a topic with a live lecture; participants then research and teach it | ready (03: Web3 Talents lectures). How to offer one: owner Web3 Talents |

The industry site's FAQ question on financial commitment stays off the main site and is answered by contact. No tiered logo wall (`02`): on this page a logo appears only attached to a project or event.

### /events

For: attendees. Action: register for the next club event.

| # | Block | Source | Status |
|---|---|---|---|
| 1 | Intro: `h1`, one line | NEW `EVENTS_PAGE` | ready |
| 2 | Upcoming club events: date, place, what, register link | `UPCOMING_EVENTS` (+ `source`) | ready (03: Trading Challenge) |
| 3 | Archive by semester: a list, not a grid, newest first; one line per event: date, place, link, optional photo | NEW `EVENT_ARCHIVE` (replaces `RECENT_EVENTS`) | TBC26, Hackathon 2026: ready (03). TBC25 dates, Devcon 8 hub: add sources to 03 (Marketing). Older: owner Marketing (03 gap 5) |
| 4 | Talks on YouTube; follow on Luma | `LINKS.youtubeVideos`; `SOCIAL_LINKS` | ready |
| 5 | Ecosystem calendar by Pulse, last, labelled as curated by Pulse | third-party embed | ready; treatment D6, see `06` |

### /membership, /membership/apply, /membership/withdraw

For: students. Action: apply while a cycle is open, otherwise get notified. Built on `feat/recruiting`: live cycle from the membership platform, the form at /apply and the withdraw flow, which keep their content.

| # | Block | Source | Status |
|---|---|---|---|
| 1 | Intro: `h1`, who can join, group photo | NEW `MEMBERSHIP.intro`; `PHOTOS.membershipGroup` | owner Board (see copy to fix, row 14) |
| 2 | Application status: upcoming, open or closed, with dates | Supabase cycle (feat/recruiting); fallback `recruiting` | ready |
| 3 | Your semester, dated, as one ordered list: application window, interview, decision, welcome meeting, onboarding weekend in person, department work for at least two semesters | NEW `MEMBER_SEMESTER`; window from the cycle | window ready; other dates: owner Board, each cycle |
| 4 | What members do: one line per activity linking to its programme page, no numbers | NEW `MEMBER_ACTIVITIES` (from `info.tsx`) | ready after copy fixes 4, 5, 8, 10, 11 |
| 5 | Admission criteria | NEW `ADMISSION_CRITERIA` (from `info.tsx`) | owner Board (wording) |
| 6 | Fee line | `MEMBERSHIP_FEE` | ready (03: membership fee) |
| 7 | FAQ | NEW `MEMBERSHIP_FAQ` (from `faq.tsx`); department answers from one source (Part B) | ready after copy fix 13 |
| 8 | Apply call to action, recruiting contact | `ApplicationStatus`; `CONTACT.recruiting` (feat/recruiting) | ready |

Removed: the community statistics block (20+, 15+, 50+) and the numbers in "What awaits you".

### /about

For: press and everyone. Action: find the right department or person.

| # | Block | Source | Status |
|---|---|---|---|
| 1 | Intro: the page's only `h1`, mission line, team photo | `MISSION` (shared with home); `PHOTOS.teamBanner` | ready |
| 2 | One sentence: e.V., accredited TUM club, seven departments, active members | `LEGAL_NAME`, `DEPARTMENTS`; Supabase count | ready (03) |
| 3 | Story: founding and dated milestones | NEW `TIMELINE` (each with `source`) | owner Board (D8); hidden until then |
| 4 | Departments (`#departments`): seven entries, one line each → /departments/[slug] | `DEPARTMENTS`; Sanity `tagline` | ready once ported |
| 5 | Team: board first, filter by department; member names are `h3`, not `h1` | Supabase `fetchMembers` | ready |
| 6 | Contact | `CONTACT.general`, `LINKS.contactForm` | ready |

### /departments, /departments/[slug]

For: applicants. Action: apply to the club for this department (→ /membership). Ported from `department-pages`. Index: seven entries (name, `tagline`). Detail: hero (`heroTitle`, `heroText`, `coverImage`), `whatWeDo`, projects, team (Supabase by `membersDepartment`), `howWeWork`, `howToJoin` → /membership, `contactEmail`. Each department confirms its own page; restyle is D1, see `06`. `/departments/[slug]/[page]` keeps the extra pages some departments have (`05`).

Programme or department page (Industry, Web3 Talents and Research are both): the programme page is the work, for outsiders, and holds every programme fact and all evidence. The department page is the team, how it works and how to join, for applicants. It does not repeat programme facts; it links to the programme page, and template block 7 links back.

### /imprint, /privacy-policy

`LEGAL_NAME`, `ADDRESS`, `IMPRINT_REPRESENTATIVES` (waiting on the register entry) and the privacy policy from `feat/recruiting`. Owner Legal & Finance.

## Part B. Content model

### What lives where (D4, owner IT & Development)

| Store | Holds | Why |
|---|---|---|
| `src/content/site.ts` | Every fact, number, date, link and label, and every list shown on more than one page: programmes, projects, hackathon results, events, partners, quotes | AGENTS.md rule. Changes go through a pull request, so each `source` is checked in review |
| Sanity | Prose a department writes about itself: hero, what we do, how we work, tech stack, how to join, showcase work not listed on /projects | Departments edit without a code change |
| Supabase | People and recruiting: `public_members`, `cms_departments` names, the recruiting cycle | Already the source; counts are computed, never copied |
| Sub-sites | Tickets, registration, applications, full programme detail | The main site links and copies only sourced facts |

Guard rails: no number or club-wide claim in Sanity text, because it has no `source` field and no review step. In the port, the Sanity `partners` (free-text tags) and `hackathons` (rich text) fields give way to `site.ts` entries filtered by department. Department text gets one home: today it lives in three places (`cms_departments.description`, `DEPARTMENT_DESCRIPTIONS`, `departmentAnswers` in `faq.tsx`); after the port, Sanity `tagline` and `whatWeDo` replace all three.

| Where /projects lives | For | Against |
|---|---|---|
| A. `PROJECTS` in `site.ts` (recommended for the first version) | Reviewed with its `source`; no extra service in the build; the 19 projects and 11 hackathon projects are public already and change once a semester | Departments need a pull request to add one; the file grows, so it may move to `src/content/projects.ts`, re-exported from `site.ts` |
| B. A new top-level Sanity `project` document | Departments add entries themselves | `departmentProject` has no semester, type, partner, source or clearance field; needs a schema change; no review step for the sources rule; the build depends on Sanity |

Under A, department pages list their own `PROJECTS` entries (by `department`) and keep the Sanity `projects` field for other work.

### New `site.ts` collections (sketch)

```ts
/** A public URL, or the GitHub issue or PR comment where the owner confirmed the fact. */
type Source = string;
type Semester = string; // "Spring 2026", as on industry.tum-blockchain.com
type ProgrammeSlug = "conference" | "hackathon" | "trading-challenge" | "industry" | "web3-talents" | "research";
type Status = "ready" | "needs-owner"; // "needs-owner" entries do not render

interface Fact { value: string; label: string; edition?: string; source: Source } // edition: "TBC25"
interface NowHighlight { label: string; href: string; endsAfter: string; source: Source } // fields as in `05`; last day shown, Europe/Berlin

interface Programme {
  slug: ProgrammeSlug; name: string; menuLabel: string; summary: string;
  department: DepartmentName | null; facts: Fact[]; format: { when?: string; text: string }[];
  cta: CtaLink; status: Status;
}

interface Project {
  id: string; type: "industry" | "research"; title: string; semester: Semester;
  partner?: string; // only as named on the public page
  department: DepartmentName; summary: string; detailUrl?: string; featured?: boolean;
  result?: { text: string; clearedBy: "partner" | "authors"; source: Source };
  source: Source;
}

interface HackathonResult {
  edition: string; semester: Semester; project: string;
  placements: { track: string; place: 1 | 2 | 3 }[]; url: string; source: Source;
}

interface ArchivedEvent { title: string; semester: Semester; date: string; place: string; href?: string; image?: SiteImage; source: Source }
interface PartnerWay { slug: string; title: string; involves: string[]; steps?: string[]; contact: string; href: string; source: Source; status: Status }
interface MemberStep { step: string; when: string | "from-cycle"; source: Source }

interface Quote {
  text: string; name: string; role: string; organisation: string;
  programme: ProgrammeSlug; source: Source; // the sub-site page where it is published
  consent: "pending" | "granted" | "declined"; // only "granted" renders; the consent record stays internal
}
```

Also add `source` to `FEATURED_PARTNERS` and `UPCOMING_EVENTS`, and remove `VISION_TABS`, `COMMUNITY_STATS` and `RECENT_EVENTS` once replaced.

### Copy to fix

| # | Claim on the live site | Where | Action | Owner |
|---|---|---|---|---|
| 1 | "Germany's Leading Blockchain Student Initiative" | home hero `h1` | Remove; new headline is D5 | Marketing |
| 2 | "we are the biggest student-run blockchain club in Germany" | home, photo-wall text | Remove; keep the computed member count and seven departments | Marketing |
| 3 | "The largest student-led blockchain club in Germany." | `layout.tsx` site description | Replace with a sourced line (e.V., accredited TUM student club) in NEW `SITE_DESCRIPTION` | Marketing |
| 4 | "150+ speakers" | `VISION_TABS` (TBC26) and `info.tsx` | Remove. If a number is wanted: "125+ speakers (TBC25)" with the conference | Marketing |
| 5 | "1,000+ attendees" | `info.tsx` | Replace with "1,200+ attendees (TBC25)" with the conference, or remove | Marketing |
| 6 | 20+ hackathon wins, 15+ countries, 50+ events | `COMMUNITY_STATS`, `info.tsx` | Remove now; publish the hackathon list and event archive, then count | Marketing |
| 7 | "the biggest student-led blockchain conference in Europe" | `Timeline.tsx` (unused) | Delete with the old timeline data | Board |
| 8 | "partners like Bitvavo, Boerse Stuttgart Digital & StableLab" | `info.tsx`, Industry Projects | Link to /projects; use names as on the project pages ("Börse Stuttgart"). BlockSprint takes applications from any enrolled student (industry/applicants), so say so rather than list it as a member benefit | Industry |
| 9 | "3-month Web3 projects" | `VISION_TABS`, Industry | Replace with "3 or 6 months" (03: BlockSprint) | Industry |
| 10 | "Winning teams" | `info.tsx`, Hackathons | Wait for the hackathon list | Marketing |
| 11 | "member NFT, DAO delegations" | `info.tsx`, Web3 Dev Projects | Confirm or remove | IT & Development |
| 12 | "worldwide mock trading competition" | `VISION_TABS`, `DEPARTMENT_DESCRIPTIONS` | The trading site does not say worldwide; use its own wording or confirm | External Relations |
| 13 | "becoming the leading student Blockchain club worldwide"; "around 10 hours a week" | `faq.tsx` | Remove the first; the second needs confirming | Board |
| 14 | "open to all university students in Munich" against "enrolled at a university or in an apprenticeship" | membership intro and metadata; `info.tsx` criteria | Pick one wording | Board |
| 15 | TUM ranked 25th in QS 2027 and highest in the EU | `TUM_RANKING`, home | Add the QS source to 03, or remove | Marketing |
| 16 | Research collaborations | `DEPARTMENT_DESCRIPTIONS`, `faq.tsx` | Live but flagged in `site.ts`; confirm the wording | Research |
| 17 | TBC25 dates; Devcon 8 Fragmentation Hub | `RECENT_EVENTS` | Add sources to 03. The linked Devcon forum thread is the hub proposal, not proof it took place; conference25 blocks automated reads, so check it by hand | Marketing |
