# 15. Component catalogue

Iteration 2, task 21, 2026-12-21. Planning only. Every part of the site that can be built in more than one way, with its alternatives. `16` combines them into three versions, `17` is the sheet to pick on. Research behind the rows: `11` (R11), `12` (R12), `13` (R13) and `14` (R14).

## How to use this

- **`SLOT-n`: pick exactly one per slot.** `-1` is always what the plan (`05` to `08`) proposes today, marked "plan".
- **`SLOT+n`: add-ons.** Take any number, on top of the pick.
- **Build** lines say how something is coded. Visitors do not see the difference, so IT & Development decides. They keep their research id (R14-xx).
- **"Do anyway"** near the end lists fixes that are not a matter of taste. They are not picks.
- **Needs** names missing content, consent or an owner. "Ready" means the facts are in `03`. D-numbers are the open decisions in `08`.
- **Effort** is an estimate for design and code, without waiting for content: S up to a day, M a few days, L a week or more.
- Every alternative keeps the rules in `02`, `03` and `09` unless its row says otherwise. Three do not: P-PART-4, P-DEPT-2 and F-LABEL-2. They are listed so the other side of the choice is visible.

---

## Home

### H-HERO: first screen

Decides what a visitor sees before scrolling. The globe and one `h1` are in every option. The existing call-to-action row is in every option except 3.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| H-HERO-1 (plan, `07`) | Globe, one headline that a source supports, one sentence, then today's row: "Get in touch", newsletter field, follow icons | Headline: Marketing (D5) | S | Calm, and closest to today. Says nothing about what is on now |
| H-HERO-2 | As 1, with one line under the sentence: date, event name, place, link to the programme page | Ready today (Trading Challenge 2027); then someone to keep it current; D5 | S | Attendees see the next step at once. The line disappears after its date and must leave no gap |
| H-HERO-3 | Globe and headline, then one wide real photo of members at work, starting inside the first screen. Two buttons, partner and join (R11-25) | A working photo (shot list in `10`), agreement of the people in it; D5 | M | Warm; shows people first. Replaces the row chosen from five previews in December, so Marketing should agree. Joining then appears twice, here and in the header |
| H-HERO-4 | Globe and headline, then the three newest entries as text lines: date, type, title, link | Ready: `PROJECTS`, `HACKATHON_RESULTS`; D5 | S | Proof in the first screen. Looks stale if nothing new is added for a semester |

### H-PROOF: evidence on the home page

Decides which proof comes first. All figures come from `03` and carry their edition.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| H-PROOF-1 (plan, `07`) | Partner logo row, then three featured projects: one large entry, two small, link to all | Ready | M | Partners. Without a measured result the entries stay descriptive; results: owner Industry |
| H-PROOF-2 | Results list. One hairline row each: rank (1st, 2nd, 3rd), project, event and edition, track. Three to five rows, then "All results" (R11-01) | Ready: Hackathon 2026 | S | The clearest proof we have today. Shows one kind of work only, so the partner logo row stays above it as part of this option |
| H-PROOF-3 | Two to four totals, each inside a full sentence that says what it counts and for which edition (R11-02) | Ready: 19 projects over five semesters, TBC25 attendees | S | Quick to read. Set the figures at text size; large numerals fail `09` |
| H-PROOF-4 | Partners grouped under the programme they worked with, each with a semester or year (R11-05) | Ready for BlockSprint and hackathon tracks | S | Explains why a logo is there. Long on mobile: show the newest group, link to the rest |
| H-PROOF+1 | One sentence naming the institutions our research work involved, no logos (R11-03) | Research confirms the wording | S | Also usable on `/research` |
| H-PROOF+2 | Press list: outlet, date, headline, link, newest first (R11-04) | Marketing: each article added to `03` | S | Outside voices. Two rows look thin; wait for four |

### H-PROG: the six programmes

Decides how the programmes appear on the home page. Replaces the slideshow that hides four of five texts.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| H-PROG-1 (plan, `07`) | Six entries, all visible: name, one sentence, one labelled fact, link | Ready for five; Research: owner Research | M | Complete and fair to every programme. Avoid six equal cards: use hairline entries |
| H-PROG-2 | The programme that is active now, large with photo and facts; the other five as one line each | As 1, plus a rule for what counts as active | M | Clear focus. The five others get less attention; needs a sensible state when nothing is active |
| H-PROG-3 | Six rows sorted by next date, each with a status: open, opens soon, closed (R13-15). Rows without a public date follow in a fixed order and show only their status | One status per programme, kept current by its department | M | Applicants. Without upkeep it is wrong, not only old. Only one programme has an upcoming public date today |
| H-PROG-4 | One real photo per programme with name, sentence and link, in two uneven columns | One good photo per programme; Research has none | M | Shows six different kinds of work. Photos always visible: no swap on hover (`02`) |

### H-PATHS: join, partner, follow

Decides how the three main audiences find their way.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| H-PATHS-1 (plan, `08` phase 4) | Three plain text paths, each one sentence and a link | Ready | S | Simple. Says little a menu does not |
| H-PATHS-2 | The same three, each with its audience's top answer: application status, number of ways to partner, next event date (R13-19) | Recruiting cycle, `PARTNER_WAYS`, `UPCOMING_EVENTS` | M | Useful at a glance. No icons and no equal boxes, or it fails `09` |
| H-PATHS-3 | Two ways in, side by side: apply to a department (selective, dated), or follow the open community (no application) (R11-21) | Cycle dates; D15 for who can apply | S | Students. Partners need their own link elsewhere on the page |
| H-PATHS+1 | "Which application is yours?": five rows (membership, Talent Pool, Web3 Talents, Hackathon, Trading Challenge) with who it is for, whether you must be a member, and the link (R13-05) | One confirmed line per programme; links in `LINKS` | S | Clears up four application routes on four hosts. Put it on `/membership` too |

### H-PEOPLE: people on the home page

Decides how members appear.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| H-PEOPLE-1 (plan, `07`) | The two-row photo wall, computed member count, "Meet the team", "How to join" | Ready | S | The strongest section on the site today |
| H-PEOPLE-2 | Six event photos straight under the hero, each with event and date (seen at Oxford, `11`) | Date and place per photo: Marketing | S | Faster than a moving wall. Pushes the text down; move the wall to `/about` |
| H-PEOPLE-3 | Three member quotes with portrait, name, degree and what they did | Quotes and consent (`03`, content gap 4), portraits | M | Most personal. Cannot ship before the quotes exist. Show all three; no carousel |

---

## Pages

### P-PROG: programme page

Decides the template behind `/conference`, `/hackathon`, `/trading-challenge`, `/industry` and `/web3-talents`. The button to the sub-site stays in the first screen in every case.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-PROG-1 (plan, `07`) | Eight blocks: intro, key facts, how it works, evidence, photos, partners, run by, closing button | Ready for five; "run by" D12 | L | Full answer on our own site. Six pages to keep current |
| P-PROG-2 | One compact page: facts, evidence, link. Everything else on the sub-site | Ready | M | Little upkeep. Less for search engines and partners to read |
| P-PROG-3 | Past editions or cohorts as a series, newest first, one dated paragraph each, then its results (R11-07) | Editions before TBC25: Board; cohorts: Web3 Talents | M | Shows continuity. Thin for programmes with one public edition |
| P-PROG+1 | "Who can take part": eligibility, prior knowledge, membership needed, cost or pay, how selection works; one line each (R13-04) | Wording from each programme's owner | S | Answers what most FAQs are asked. Strongly recommended |
| P-PROG+2 | Status line without a date: open, opens soon, closed with "get notified" (R13-15) | One status field per programme | S | Dates stay on the sub-site, so less goes stale. The status itself still needs changing by hand |
| P-PROG+3 | Intro with a wide real photo, for example a conference stage (R11-25) | One photo per programme | S | Gives each page its own face |
| P-PROG+4 | Page title and first sentence describe the programme across editions; the sub-site keeps "current edition" (R13-12) | Agreement with sub-site owners on cross-links | S | Keeps the two pages from competing for one search |

### P-PROJ: projects page

Decides how the 19 industry projects and the hackathon results are listed.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-PROJ-1 (plan, `07`) | One list, newest first, with filters by type and semester | Ready; labels D14 | M | Grows well. Filters are heavy for about 30 entries |
| P-PROJ-2 | Semester sections with a running count, no filters (R11-06) | Ready; D14 | S | Simplest. One column only: a semester grid is off limits (`02`). Rethink above about 40 entries |
| P-PROJ-3 | One line per project (title, partner, semester); opens in place for summary, result and link (`09`, Row Expand). Newest semester first, like the others | Ready; D14 | M | Dense and quick to scan. Use native `details` so it works without JavaScript and can be linked to |

Goes with / rules out: A-IA-2 removes this slot. The anchors `#industry`, `#hackathon` and `#research` (`05`) stay in every option.

### P-PART: partners page

Decides how a company learns what it can do with us. No prices in any option.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-PART-1 (plan, `07`) | Ways to partner by programme, then evidence, then the process for an industry project | Copy: External Relations; research way: Research; quotes D7 | M | Matches how the club works. Assumes the company knows which programme fits |
| P-PART-2 | Support by kind: knowledge, in kind, money, with a real example of each (R11-11) | Examples from `03` (lecture, audit credits, track sponsorship); copy: External Relations | M | Easier for a first-time partner. Set as text sections, not three equal cards |
| P-PART-3 | Partner directory: sector, one line on the company, one line on what it did with us (R11-12) | One sourced line per partner | M | Strong evidence. Without the "what it did" line it is a logo wall |
| P-PART-4 | Benefit matrix per level, no prices (R11-13) | A Board decision to use levels | M | **Conflicts with `02` and `07`** (no tiers or packages). Not recommended |
| P-PART+1 | Routing table: one row per way to partner with its address or form (R13-06) | Research contact D13 | S | Replaces six scattered addresses |
| P-PART+2 | One line on what happens after you get in touch, and that pricing is shared on request (R13-08) | Wording: External Relations | S | No reply time until someone commits to it |
| P-PART+3 | One-page brief to forward (A4, printable from the page): the club, the ways, three projects, contacts (R11-10, R13-07) | Reach figures need sources (Marketing) | M | The need is unconfirmed: ask in the partner survey (`13`) first |
| P-PART+4 | Student clubs and universities as their own way to partner (R13-18) | External Relations | S | Fills a gap in `07` |
| P-PART+5 | Opportunities board: partners' roles for members; when empty, points to the newsletter (R11-15) | An owner who keeps it current | M | Overlaps the industry Talent Pool. Leave it out without an owner |

### P-EVT: events page

Decides the balance between what is next and what happened.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-EVT-1 (plan, `07`) | Upcoming events, then an archive by semester, one line each | Older events: Marketing (`03`, content gap 5) | M | Balanced. The archive starts short |
| P-EVT-2 | Upcoming events only, set large with date, place and link; the archive behind one link | Someone to keep dates current | S | Attendees. With one public date today the page is nearly empty |
| P-EVT-3 | Archive entries with a photo, one outcome line and the event's sponsors (R11-16); upcoming events stay on top | Photo, sourced figure and sponsor list per event: Marketing | M | Strongest evidence for sponsors. Slowest to fill |
| P-EVT+1 | A short dated "what we learned" note per edition, linked from its entry (R11-17) | One author per edition | S | Only we can write it. No figures without a source |
| P-EVT+2 | Pulse calendar last on the page, framed and labelled, loaded on request (D6) | IT & Development checks theming | S | Useful for the wider scene; third-party script stays off until asked for |
| P-EVT+3 | A plain link to the Pulse calendar instead | D6 | S | Cleanest page. Fewer people will find it |

Goes with / rules out: +2 and +3 exclude each other. Leaving out both removes the calendar.

### P-MEM: membership page

Decides what a student reads first. The live application status stays at the top in every option.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-MEM-1 (plan, `07`) | "Your semester": application, interview, decision, welcome, onboarding, department work, as one dated list | Dates each cycle: Board; D15 | M | Makes the commitment clear |
| P-MEM-2 | The run-up: open events in the weeks before one deadline, as a vertical dated list, then the steps after it (R11-18) | Events and dates each cycle: Board | M | Lets people meet us first. Useless out of season: show the steps only |
| P-MEM-3 | Department chooser first: each department as one sentence on what you would do; "open to several" is allowed (R11-19) | Department text D11 | M | Answers the longest FAQ entry. Commitment and dates come second |
| P-MEM+1 | "Before you apply": CV, LinkedIn, three written answers, hours per week, department ratings, onboarding weekend (R13-01) | Read from the form definition on the membership platform | S | Saves a second sitting. Do not copy the list by hand; it would drift |
| P-MEM+2 | FAQ grouped by stage: before, applying, after, as a member (R13-03) | Hours and Munich rule: Board, D15 | S | Fewer than 15 questions |
| P-MEM+3 | Honest tips from members: hours, write it yourself, name your preferred department (R11-20) | Hours figure: Board; tips from members | S | Human and cheap |
| P-MEM+4 | One line per department inside the form, with "more" (R13-02) | `feat/recruiting` merged; D11 | S | Applicants rate seven departments there without any description |

### P-ABOUT: about page

Decides what "about" means: the club, its history or its people.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-ABOUT-1 (plan, `07`) | Intro, seven departments, team; the timeline stays hidden until it is confirmed | D8 for the timeline | M | Ships without waiting |
| P-ABOUT-2 | Milestones: year, headline, two sentences, photo, link to the thing itself (R11-09) | D8; a source per milestone: Board | M | Fits the facts rule. Cannot start before D8 |
| P-ABOUT-3 | The team by department opens the page; the club story follows in short | Ready (Supabase) | S | People first. Press has to scroll for the facts, so pair it with +1 |
| P-ABOUT+1 | Press block at `/about#press`: the club in about 30 and 80 words, figures labelled by edition, contact (R13-09) | Wording: Marketing; contact D13 | S | Others copy descriptions of us that are wrong today |
| P-ABOUT+2 | Brand and press kit: logo files, colours, usage rules, photos with credit; linked from the footer (R11-14) | Marketing; photo permissions | M | Do +1 first |

### P-DEPT: department pages

Decides D1: how much each department differs.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-DEPT-1 (plan, `06`) | One shared layout; each department adds a cover photo, a sticker and one illustration | D1; stickers: Marketing; port of `department-pages` | L | One site, seven characters |
| P-DEPT-2 | Each department keeps the design it has on its branch | D1; port of two design systems | L | Departments keep their work. **Conflicts with `02` (pill buttons), the checklist in `09` (glass panels) and "keep the look"**; those parts would have to change anyway. Its Google Fonts link must go (`06`) |
| P-DEPT-3 | No separate pages: seven short sections on `/about` | D11 | S | Fastest. Applicants get less detail; the Sanity content waits |

Goes with / rules out: P-DEPT-3 and A-IA-3 go together. If F-ILLU is 2 or 3, P-DEPT-1 uses only the photo and the sticker.

### P-RES: research page

Decides what a researcher finds. The whole page waits for the Research lead (`07`).

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| P-RES-1 (plan, `07`) | Entries: question, collaborator, status, output | Research clears each entry | S | Works with two entries |
| P-RES-2 | Publications table: year, title, team, venue, link (R11-08) | Submitted or accepted work, cleared by its authors | S | Cheapest to keep. Looks empty until there are about five rows. A plain table, not a page styled as a paper (`02`) |
| P-RES-3 | One current topic explained in depth: the problem, why it is hard, what we try, who with | One author; Research clears it | M | Shows real understanding. Needs replacing about once a year |
| P-RES+1 | "How to work with us": what a collaboration involves, what a partner provides, contact (R13-16) | Research; contact D13 | S | Tells us apart from TUM's own research groups |

Also usable here: H-PROOF+1.

---

## Global parts

### G-NAV: header on desktop

Decides how the six programmes are reached.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| G-NAV-1 (plan, `05`) | "Programmes" opens a panel with six links, one line each, on click | D10; `feat/recruiting` merged | M | Short header. Programmes are one click away |
| G-NAV-2 | A permanent second row with the six programmes (R11-22) | As 1 | S | Everything visible, no click. Costs height on every page; test at 1024 px |
| G-NAV-3 | Flat header, no menu; programmes are reached from the home page and the footer | As 1 | S | Simplest. From inner pages the programmes are hard to find |

Build for G-NAV-1: R14-06, plain React disclosure (recommended, no new package); R14-07, Radix Navigation Menu; R14-08, Popover API (below the browser floor).

### G-MOBILE: mobile menu

Decides what the hamburger does. Every option holds focus, closes on Escape and stops the page scrolling behind it.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| G-MOBILE-1 (plan, `05`) | Today's full-screen violet menu, repaired; Programmes expands in place | Nothing | S | Recognisable. Hides the page |
| G-MOBILE-2 | A sheet that drops under the header; the page stays visible below (R11-23) | Nothing | M | Lighter. Needs its own scroll on small phones |
| G-MOBILE-3 | No hamburger: five short links in the header (R11-23) | G-NAV-3 | S | Nothing to open. Tight at 390 px beside the logo and "Join us" |

Build: R14-09, Radix Dialog (recommended, already installed); R14-10, native `<dialog>`; R14-11, plain React with `inert`.

### G-NOW: the one dated highlight

Decides where the current event is announced. Replaces the glowing header button.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| G-NOW-1 (plan, `05`) | A square header button with "Now", on every page, gone after its end date | D9: who picks the entry | S | Always seen. Room for two or three words |
| G-NOW-2 | One line above the hero with a sentence, its end date and a link (R11-24) | D9 | S | Room to explain. Home page only. Keep it plain: a yellow notice box is WARR's move (`11`) |
| G-NOW-3 | No highlight; a status shows on the programmes only | P-PROG+2 or H-PROG-3 | S | One thing fewer to maintain. A big event gets no push |

Build for 1 and 2: R14-12, filter at build plus a date check in the browser (recommended); optionally with R14-14, daily redeploy. Also possible: R14-13, hourly regeneration; R14-15, Vercel Schedule; R14-16, Cache Components (too large a change for this).

### G-FOOT: footer

Decides how the footer sorts its links. Violet, with address, newsletter (`#newsletter`) and legal links in every option.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| G-FOOT-1 (plan, `05`) | Site map columns: Programmes, Club, Get involved, Programme sites | Nothing | M | Complete. The tallest option |
| G-FOOT-2 | Columns by intent: join, partner, attend, contact (seen at ETH, `11`) | Nothing | M | Matches the audiences. Some pages fit two columns; list each once |
| G-FOOT-3 | Compact: newsletter first, one line of links, legal | Nothing | S | Calm. Fewer ways on from the end of a page |
| G-FOOT+1 | Contact by topic: membership, partnerships, press, general, one address each (R13-20) | Press contact D13 | S | With G-FOOT-2 this fills its contact column |

### G-OG: link previews

Decides what a shared link looks like. Today it has no picture.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| G-OG-1 (plan, `10`) | A picture per page, generated in code: title in Manrope and the page's dot object (R14-18) | F-ILLU-1; Manrope as a TTF file | M | Never out of date |
| G-OG-2 | A picture per page, designed by Marketing (R14-17) | Marketing: about 12 images | S | Can use real photos. Goes stale when a title changes |
| G-OG-3 | One picture for the whole site | One image | S | Good first step; every link looks the same |
| G-OG+1 | Page titles and descriptions that answer the visitor's question, no counts or superlatives (R13-11) | Wording: Marketing | S | Strongly recommended. Replaces the unsourced site description |

### G-EMPTY: 404 page and empty lists

Decides what happens when there is nothing to show.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| G-EMPTY-1 (plan, `10`) | A dot object, one plain sentence, links for join, partner and events | F-ILLU-1 | S | Fits the globe |
| G-EMPTY-2 | The same without a picture | Nothing | S | Ships now |
| G-EMPTY+1 | Empty lists say so in one sentence and offer the newsletter (seen at Oxford, R11-15) | Nothing | S | Better than "stay tuned" |

---

## Foundations

### F-TYPE: typefaces

Decides D3. Manrope for headings and Inter for body stay in every option (D2).

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| F-TYPE-1 (plan, `06`) | IBM Plex Mono for dates, data and captions | D3 | S | Reads like a typed record |
| F-TYPE-2 | No third typeface; data is set in Inter with tabular figures | D3 | S | Warmer, one font less to load. Entries need another way to stand out, such as weight and colour |
| F-TYPE-3 | JetBrains Mono instead | D3 | S | Very clear at 12 px. Looks like code |
| F-TYPE-4 | DM Mono instead | D3 | S | Softest, closest to Manrope. Weights 300 to 500 only |

Build: R14-19, `next/font/google` (recommended); R14-20, `next/font/local`, useful if G-OG-1 needs the files anyway. Never the whole site in mono: that is Stanford's look (`11`).

### F-LABEL: small labels above headings

Decides D16.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| F-LABEL-1 (plan, `08` D16) | A label only where it carries a date, place or status | D16 | S | Every label says something |
| F-LABEL-2 | A label above every section heading (`06`, section 6) | D16 | S | Closest to today's pattern. **Fails the checklist in `09`** |
| F-LABEL-3 | No labels; dates sit in the text or under the heading | D16 | S | Quietest. Entries lose their quick date line |

In every option a label is a `<p>` in `#c29fff`, not a heading.

### F-PHOTO: photo treatment

Decides D18. The photo wall never gets tape.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| F-PHOTO-1 (plan, `06`) | Square photo, one strip of tape, caption with place and date | D18; place and date per photo: Marketing | S | Most hand-made. Tape on every photo becomes a tic: entries and stories only |
| F-PHOTO-2 | Rounded as today, caption, no tape | D18; captions | S | Keeps today's look. Round photos beside square buttons is a problem `01` names |
| F-PHOTO-3 | Square, no tape, caption with photo credit | D18; credits | S | Clean, and fair to the photographer |

Build for the tape: R14-26, CSS strip with a fixed angle per image (recommended); R14-27, real tape images from Marketing. To compare by eye: R14-28, one radius token with a Storybook switch.

### F-ILLU: illustrations

Decides D17. Photos show what happened; an illustration never stands in for one.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| F-ILLU-1 (plan, `10`) | Objects made of white dots, one per department and on empty pages | D17; about nine images made with `assets/dots.py` | M | Extends the globe. Berkeley draws objects in characters (`11`): keep round dots on one grid, never four in a row |
| F-ILLU-2 | No illustrations, photos only | D17 | S | Honest and cheap. Needs more good photos |
| F-ILLU-3 | Club-made stickers: one per department, plus event marks | D17; Marketing designs them | M | Already ours. At most two per screen, none on `/partners` or legal pages (`06`) |

Goes with / rules out: with P-DEPT-3 the dot objects sit beside the seven sections on `/about`. G-OG-1 and G-EMPTY-1 need F-ILLU-1. Otherwise take G-OG-2 or G-OG-3, and G-EMPTY-2.

### F-MOTION: movement

Decides how the globe is delivered. In every option it rests when unseen and stands still with reduced motion (R14-21, see "Do anyway"), and framer-motion goes (R14-25).

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| F-MOTION-1 (plan, `06`) | Globe as today; all other movement in CSS | Nothing | S | Least risk. three.js is a third of the home page's code |
| F-MOTION-2 | The same, but the globe loads after the page has appeared, behind a still image (R14-22) | A still of the globe | S | Text is there sooner. Same total download; the swap must not jump |
| F-MOTION-3 | The same look, redrawn without three.js (R14-24) | A side-by-side check by eye | M | About 124 KB less to download. Must match the original |
| F-MOTION-4 | A still or a short loop in place of the live globe (R14-23) | A recording; a pause button for a loop | S | Lightest for old phones. Loses the live arcs |

### F-VOICE: how the site speaks

Decides tone. No superlatives without a source in any option.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| F-VOICE-1 (plan, `06`) | The record: dated, past tense, evidence beside the claim | Marketing | S | Partners and press. Can feel dry |
| F-VOICE-2 | Members speak: first person, named, about work they did | Quotes and consent per person | M | Students. Needs new quotes as members leave |
| F-VOICE-3 | What is on: verbs and dates first, present and future | Someone to keep it current | S | Applicants and attendees. Goes stale fastest |
| F-VOICE+1 | FAQ rules: answer in the first sentence, write for that page's reader, dates from data, under about 60 words (R13-17) | Nothing | S | Strongly recommended with any voice |

---

## Approach

### A-IA: site map

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| A-IA-1 (plan, `05`) | All routes in `05`: six programmes, projects, partners, events, about, departments, membership | Plan sign-off | L | Complete. The most pages to fill |
| A-IA-2 | No `/projects` page; evidence lives on the programme pages | Plan sign-off | M | One page fewer. No single place that shows everything, which partners and press lose most |
| A-IA-3 | No department pages for now; sections on `/about` instead | Plan sign-off | M | Phase 6 can wait. Add the pages later without changing links |

Goes with / rules out: A-IA-2 removes P-PROJ and turns "all results" links into anchors on programme pages. A-IA-3 goes with P-DEPT-3.

### A-CONTENT: where facts live

Decides D4. Every fact needs a source in each option.

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| A-CONTENT-1 (plan, `07`) | No visible difference. Facts in `site.ts`, split into modules, with a required `source` (R14-01, R14-02) | D4 | S | A missing source fails the build. Changes need a pull request |
| A-CONTENT-2 | As 1, plus MDX files for long prose (R14-03) | D4 | M | Only if stories outgrow a few paragraphs. Four new packages |
| A-CONTENT-3 | Facts in Sanity as well (R14-04) | D4 | L | Editing without code. Nobody reviews a source before it goes live |
| A-CONTENT-4 | Facts in a Supabase table (R14-05) | D4 | L | Same database as members. Needs an editing screen first |

### A-MEASURE: knowing if it works

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| A-MEASURE-1 (plan, `14`) | No tracking. We count results where they land: newsletter sign-ups, forms, applications (R14-29) | Nothing | S | Nothing for Legal & Finance to check. Does not show which page helped |
| A-MEASURE-2 | Cookieless, EU-hosted page counts and six outbound clicks: apply, Talent Pool, ticket, partner form, contact form, newsletter (R14-30, R13-13) | Legal & Finance; privacy policy updated first | S | Best answers for little work. The script hook already exists |
| A-MEASURE-3 | Vercel Web Analytics (R14-31) | Legal & Finance: US provider | S | Quick. Plan limits apply |
| A-MEASURE-4 | A self-hosted tool (R14-32) | A server and someone to run it | M | Full control, steady upkeep |
| A-MEASURE+1 | "How did you hear about us?" with fixed choices on the membership and partner forms (R13-14) | Legal & Finance; change on the platform form | S | Answers what no analytics tool can |

### A-I18N: language

| ID | What the visitor gets | Needs | Effort | Good for / watch out |
|---|---|---|---|---|
| A-I18N-1 (plan, `05`) | English only; text kept out of components so German can follow (R14-33) | Nothing | S | Right until someone asks for German |
| A-I18N-2 | A few German pages, for example membership and partners | A German writer | M | Reaches some partners better. The two versions drift apart |
| A-I18N-3 | Everything in both languages (R14-34) | A German writer for every change | L | Every route moves. Whether visitors need it is unknown (`13`, Q7) |

---

## Do anyway

Not a matter of taste, so not on the picks sheet.

| Fix | What | State |
|---|---|---|
| R13-10 | `metadataBase`, canonical URLs, `robots.txt`, `sitemap.xml`, and the vercel.app copies redirected or set to noindex | Task 24, open |
| R13-21 | Redirects for old indexed paths such as `/event/...` | Open; list the old paths first (IT & Development) |
| R12-01 | Every photo goes through `next/image` with a real `sizes` value. Today the home page sends 2.3 MB of original slideshow pictures | Open |
| R12-02 | Resized member portraits on `/about` | Open; can ship before the revamp |
| R12-03 | A name for every social link on member cards, and no empty role headings | Open; can ship before the revamp |
| R12-04 | A "Skip to content" link as the first focus stop | Open |
| R12-05 | The first large photo of a page loads with `preload` | Open; can ship before the revamp |
| R12-07 | `Organization` structured data from `site.ts` | Open; fits task 24 |
| R12-08 | Content is visible without JavaScript | Open; comes with R14-25 |
| R14-21 | Globe: stop when unseen, still frame with reduced motion | Task 15, done on `fix/globe-animation-loop`, not merged |

The "Copy to fix" table in `07` belongs here too: those claims go in every version. The speed and accessibility targets in `12` apply to every option.

## How to compare while building

1. **Whole site:** a picks file, `src/content/picks.ts`, that maps each slot to an ID, viewed through the Vercel preview each branch already gets (R14-35, recommended).
2. **Single component:** one Storybook story per alternative, at 390 and 1440 px, named after its ID (R14-36).
3. **Whole pages side by side:** `/preview/[variant]` routes that return 404 in production (R14-37). More code to delete later.

Remove alternatives that were not picked before a page ships.

## Where every research row went

| Research | Became | Research | Became |
|---|---|---|---|
| R11-01 | H-PROOF-2 | R11-02 | H-PROOF-3 |
| R11-03 | H-PROOF+1 | R11-04 | H-PROOF+2 |
| R11-05 | H-PROOF-4 | R11-06 | P-PROJ-2 |
| R11-07 | P-PROG-3 | R11-08 | P-RES-2 |
| R11-09 | P-ABOUT-2 | R11-10 | P-PART+3, without prices or budget bands |
| R11-11 | P-PART-2 | R11-12 | P-PART-3 |
| R11-13 | P-PART-4, not recommended | R11-14 | P-ABOUT+2 |
| R11-15 | P-PART+5, G-EMPTY+1 | R11-16 | P-EVT-3 |
| R11-17 | P-EVT+1 | R11-18 | P-MEM-2 |
| R11-19 | P-MEM-3 | R11-20 | P-MEM+3 |
| R11-21 | H-PATHS-3 | R11-22 | G-NAV-2 |
| R11-23 | G-MOBILE-2, G-MOBILE-3 | R11-24 | G-NOW-2 |
| R11-25 | H-HERO-3, P-PROG+3 | R13-01 | P-MEM+1 |
| R13-02 | P-MEM+4 | R13-03 | P-MEM+2 |
| R13-04 | P-PROG+1 | R13-05 | H-PATHS+1 |
| R13-06 | P-PART+1 | R13-07 | P-PART+3 |
| R13-08 | P-PART+2 | R13-09 | P-ABOUT+1 |
| R13-10 | Fix, task 24 | R13-11 | G-OG+1 |
| R13-12 | P-PROG+4 | R13-13 | A-MEASURE-2 |
| R13-14 | A-MEASURE+1 | R13-15 | H-PROG-3, P-PROG+2 |
| R13-16 | P-RES+1 | R13-17 | F-VOICE+1 |
| R13-18 | P-PART+4 | R13-19 | H-PATHS-2 |
| R13-20 | G-FOOT+1 | R13-21 | Fix |
| R14-01 | A-CONTENT-1 | R14-02 | A-CONTENT-1 |
| R14-03 | A-CONTENT-2 | R14-04 | A-CONTENT-3 |
| R14-05 | A-CONTENT-4 | R14-06 | Build, G-NAV-1 |
| R14-07 | Build, G-NAV-1 | R14-08 | Build, G-NAV-1; not advised, below the browser floor |
| R14-09 | Build, G-MOBILE | R14-10 | Build, G-MOBILE |
| R14-11 | Build, G-MOBILE | R14-12 | Build, G-NOW |
| R14-13 | Build, G-NOW; not advised, `/about` writes files | R14-14 | Build, G-NOW, optional extra |
| R14-15 | Build, G-NOW; not advised, same limits as R14-13 | R14-16 | Build, G-NOW; not advised, changes the whole site |
| R14-17 | G-OG-2 | R14-18 | G-OG-1 |
| R14-19 | Build, F-TYPE | R14-20 | Build, F-TYPE |
| R14-21 | Fix, task 15 | R14-22 | F-MOTION-2 |
| R14-23 | F-MOTION-4 | R14-24 | F-MOTION-3 |
| R14-25 | Part of every F-MOTION option | R14-26 | Build, F-PHOTO-1 |
| R14-27 | Build, F-PHOTO-1 | R14-28 | Build, comparing F-PHOTO |
| R14-29 | A-MEASURE-1 | R14-30 | A-MEASURE-2 |
| R14-31 | A-MEASURE-3 | R14-32 | A-MEASURE-4 |
| R14-33 | A-I18N-1 | R14-34 | A-I18N-3 |
| R14-35 | Process, recommended | R14-36 | Process |
| R14-37 | Process | R12-01 | Fix |
| R12-02 | Fix | R12-03 | Fix |
| R12-04 | Fix | R12-05 | Fix |
| R12-06 | Met by P-EVT+2 or P-EVT+3 | R12-07 | Fix, with task 24 |
| R12-08 | Fix | | |
