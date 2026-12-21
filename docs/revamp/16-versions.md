# 16. Three versions

Iteration 2, task 22, 2026-12-21. Planning only. Each version is a complete concept, written as one pick for each of the 29 slots in `15`. `17` is the sheet for choosing. You do not have to take a version whole: section 6 says which parts mix and which clash.

`SLOT-n` is the one pick for a slot. `+n` is an add-on. `-1` is always what `05` to `08` propose today. Facts come from `03`. The hackathon placements below were read on hackathon.tum-blockchain.com on 2026-12-21, the source `03` names.

## 1. At a glance

| | V1 Logbook | V2 Workshop | V3 What's on |
|---|---|---|---|
| Idea | What we did: a dated record with the evidence beside each claim | Who does the work, and how: people and work in progress | What is next, and how to take part |
| Best for | Partners, press | Students thinking about joining | Attendees and programme applicants |
| Leads the home page | One sourced headline, then partners and projects | A wide photo of members at work | The next date, then programmes sorted by date |
| Looks like | Typed meta lines, square taped photos, hairline lists | Large rounded photos, no labels, stickers, spoken text | Dates and status first, dot objects, very short text |
| Needs that we do not have | Captions with date and place; headline (D5) | Photos of people working; consent for quotes; a cleared research topic | Someone who keeps dates current; more than one public upcoming date; a set of dot objects |
| Effort | L, most of it already planned in `07` and `08` | L, plus photo and interview work outside the code | M to L: fewer pages, but status fields and a drawing set |
| Main risk | Reads as an archive; a student may not see themselves in it | Stalls on consent, or fills up with posed group photos | Looks empty or out of date between events |

**In short.** V1 can ship with the least missing content. V2 says the most about the people. V3 gives the quickest answer to "can I take part now?".

## 2. What all three share

- The globe on the home page (fixed, R14-21), the near-black canvas, the white square button with the hard violet shadow, the violet footer.
- Manrope for headings, Inter for text, the colour tokens in `06` section 4 and the accessibility rules in `06` section 10.
- The stickers in the join dialog. The photo wall: on the home page in V1 and V2, on `/about` in V3.
- Every number names its edition and its source. Quotes only with consent (D7). No prices, packages or tiers on `/partners`.
- The same technical picks: F-MOTION-2, A-CONTENT-1, A-MEASURE-1, A-I18N-1.
- The fixes that are not a matter of taste ("Do anyway" in `15`), the copy fixes in `07`, and the speed and accessibility targets in `12`.

## 3. V1: Logbook

**The idea.** The concept in `06`. The site is a record that only grows. Each piece of work is an entry with a date, a place and one piece of evidence. The reader checks instead of believing.

**How it looks**

| Part | Treatment |
|---|---|
| Type (F-TYPE-1) | Manrope, Inter, and IBM Plex Mono for dates, places and fact strips |
| Labels (F-LABEL-1) | Mono in `--tbc-label`, only where they carry a date, place or status |
| Photos (F-PHOTO-1) | Square, one `--tbc-paper` tape strip, caption with place and date |
| Illustration (F-ILLU-1) | One dot object per department page, on the 404 page and in link previews |
| Layout | One column of entries split by `--tbc-rule` hairlines; full-width fact strips |
| Motion (F-MOTION-2) | Globe, photo wall drift, button lift. Nothing else |
| Voice (F-VOICE-1) | Past tense, dated, the result first |

**Home page, desktop**

```text
[logo]  Programmes v  Projects  Partners  Events  About   [NOW Trading Challenge 2027] [Join us]
                               ( globe )
19 industry projects.                                      <- D5, option A in 06
Five semesters, one club.
[Get in touch] [newsletter field ->]   Follow us: X  Instagram  LinkedIn  Luma
------------------------------------------------------------------------------
Collaborated with   Bosch · Deloitte · PwC · ... (ten logos, one size)
------------------------------------------------------------------------------
What we are: registered non-profit, accredited TUM student club      [team photo, taped]
------------------------------------------------------------------------------
Programmes                                    (six entries, all visible)
  Conference          TBC25: 1,200+ attendees                                   ->
  Hackathon           2026: four tracks, EUR 12,000+ in prizes                  ->
  Trading Challenge   Online 1 to 21 March 2027                                 ->
  Industry Projects   Teams of 2 to 4, 3 or 6 months                            ->
  Web3 Talents        Free, 20 weeks, 10 topics                                 ->
  Research            (needs owner: Research)
------------------------------------------------------------------------------
Recent work                                   (one large entry, two small)
  FALL 2025 · INDUSTRY · ROLAND BERGER   Digital Currencies Research            ->
  SPRING 2025 · INDUSTRY · MUNICH RE     Crypto AI Agents Security              ->
  FALL 2024 · INDUSTRY · BOSCH           Decentralized Marketplace              ->
------------------------------------------------------------------------------
{n} active members in seven departments       [photo wall, two rows]
------------------------------------------------------------------------------
Join ->   Partner ->   Follow ->
[violet footer with site map columns]
```

The three projects are examples from `03`. Which ones are featured is for Industry to say.

**What changes on the other pages**

| Page | In this version |
|---|---|
| Programmes (P-PROG-1 +1) | The eight blocks in `07`, plus a "Who can take part" row: eligibility, prior knowledge, cost or pay, selection |
| Partners (P-PART-1 +1 +2) | Ways by programme, project evidence, the BlockSprint process, then one table that says whom to write to and what happens next |
| Events (P-EVT-1 +2) | The next event, then one line per past event by semester. The Pulse calendar is last, framed, and loads on request |
| Membership (P-MEM-1 +1 +2) | Your semester as one dated list, a "before you apply" list, an FAQ grouped by stage |

**Mobile.** The violet full-screen menu, repaired (G-MOBILE-1). Entries keep their one column; the meta line wraps above the title. Fact strips go to two columns.

**Must be true before it ships**

- D2, D3, D9, D10, D16, D17 and D18 answered, and D5 for the headline.
- D4 and D14 before `/projects`. Dated photo captions from Marketing: a photo without a known date gets a caption with the place only.
- Not blocking: project results (Industry), the club timeline (D8), research entries (Research). Each block stays out until it is cleared.

**Staying distinct**

- tum.ai (`02`): bold headings, full-width fact strips that never sit beside the mission, a single-column archive, a square full-width header.
- Peers (`11`): EPFL and Oxford already use dated entries with a mono line. The difference has to come from tape, stickers and voice. The dots stay round, on one grid, and never four in a row (Berkeley).
- Checklist (`09`): the danger is the same height and rhythm in every section. "Recent work" uses one large and two small entries, and the photo wall breaks the list.

**What we lose.** Warmth in the first screen: no person is visible until the visitor scrolls. The newest work in the record gets old if nobody adds entries. The page explains what the club did better than what it is like to be there.

## 4. V2: Workshop

**The idea.** The visitor walks into the room where the work happens. Pictures show people making something, and members say in their own words what they did. A student should think "I could be sitting there".

**How it looks**

| Part | Treatment |
|---|---|
| Type (F-TYPE-2) | Manrope and Inter only. No mono face |
| Labels (F-LABEL-3) | None. An entry shows its date in Inter, bold, with even-width figures, on the line below its title; a photo carries it in the caption |
| Photos (F-PHOTO-2) | Rounded as on the live site, large, uneven sizes, a caption under each. No tape |
| Illustration (F-ILLU-3) | Club-made stickers: one per department and programme, at most two per screen, never over faces, none on `/partners` or legal pages (`06`). Department pages therefore get a photo and a sticker, no drawing |
| Layout | Two columns of unequal width that swap sides; text beside the photo it explains |
| Motion (F-MOTION-2) | As V1 |
| Voice (F-VOICE-2) | First person, named, about the work. Without consent the text falls back to plain third person |

**Home page, desktop**

```text
[logo]  Programmes v  Projects  Partners  Events  About                          [Join us]
                               ( globe )
{n} active members, seven departments,                     <- D5, option B in 06
one registered club
[Join us]  [Become a partner]
[ wide photo: members at work                                                      ]
  Caption: what they are making, where, when          (new photo; until then the 2026
                                                       hackathon photo in site.ts)
------------------------------------------------------------------------------
[ large photo: hackathon ]        Hackathon
                                  Two days at the conference in October 2026, four tracks ->
     Industry Projects            [ photo: a project team ]          (new photo)
     Teams of two to four work on a partner's problem ->
[ photo: conference ]  Conference ->            Web3 Talents ->  [ photo ] (new)
     Trading Challenge ->  [ artwork, no photo yet ]     Research (needs owner: Research)
------------------------------------------------------------------------------
Who we worked with                             (text, grouped, each with a semester)
  Industry Projects   Fall 2025: PwC, Bitvavo, Roland Berger, ...   Fall 2024: Bosch, ...
  Conference          (partner names and year: needs owner External Relations)
------------------------------------------------------------------------------
[ photo wall, two rows ]   Meet the team ->
"..."  a member on what they built             (H-PEOPLE-3, only once cleared, D7)
------------------------------------------------------------------------------
Two ways in
  Apply to a department                        Follow along
  Applications: status from the cycle ->       Newsletter, Luma, open events ->
[violet footer: Join / Partner / Attend / Contact]
```

**What changes on the other pages**

| Page | In this version |
|---|---|
| Programmes (P-PROG-1 +1 +2 +3) | The `07` template, opened by a real photo from that programme, plus "Who can take part" and a status line. V2 has no highlight in the header, so this is where a visitor sees what is open |
| Partners (P-PART-3 +1 +2) | A directory: company, project, semester, and one sentence on what the team did. Then whom to write to |
| Events (P-EVT-3 +1 +3) | Past events with a photo, an outcome line and that event's sponsors, plus a "what we learned" note by an organiser. Pulse becomes a plain link |
| Membership (P-MEM-3 +1 +2 +3) | Opens with the seven departments, one sentence each on what you would do. Then what to prepare, honest tips from members, the FAQ |
| Projects (P-PROJ-3) | One line per project that opens in place |
| About (P-ABOUT-3 +1) | The team by department comes first, the press block last |

**Mobile.** Photos go full width, one under the other, always followed by their text. The first screen holds the globe, headline and both buttons; the photo starts at the fold. With this many pictures the limits in `12` matter most here: 1,500 KB per page, 200 KB per picture.

**Must be true before it ships**

- A photo day. `10` says most existing photos show groups posing. The list there (work at a laptop, a project team, a lecture room, the hackathon at night) is the minimum for the home page.
- Agreement from everyone recognisable, and from partners for rooms and screens. Written consent for every quote (D7).
- One research topic cleared for `/research` (P-RES-3, needs owner: Research).
- Stickers from Marketing: seven departments first.
- D1, D2, D5, D10, D18, and Marketing's agreement to replace the call-to-action row chosen in December 2026 (`docs/homepage-hero-cta.md`): the newsletter field moves to "Follow along" and the footer.

**Staying distinct**

- tum.ai (`02`): photos are never masked, never swap on hover, and always show together with their text. Sections do not alternate between dark and white.
- Peers (`11`): TUfast and TUM Boring also open with a team and what it built. Ours keeps the globe above the photo. No sponsor tiers, no laurel badges.
- Checklist (`09`): no labels, no equal cards and no number row, so it passes easily. The danger is staged photos and quotes that say nothing. A quote names a task, not a feeling.

**What we lose.** The typed, dated layer that sets V1 apart. Fast scanning: numbers and dates sit inside sentences. A partner has to scroll further for evidence. Rounded photos beside square buttons keep a mismatch that `01` lists as a problem. If the photos do not come, this is the weakest of the three.

## 5. V3: What's on

**The idea.** The site works like the board by the door: what is next, what is open, how to take part. Everything else is one step further away.

**How it looks**

| Part | Treatment |
|---|---|
| Type (F-TYPE-1) | IBM Plex Mono for dates and status, Manrope for names |
| Labels (F-LABEL-1) | A label is always a date or a status: open, opens soon, closed |
| Photos (F-PHOTO-3) | Square, no tape, caption with photo credit. Fewer of them |
| Illustration (F-ILLU-1) | Dot objects carry the look: one per department section, on empty states and in link previews |
| Layout | Rows. The date in the first column, the name in the second, the action in the third |
| Motion (F-MOTION-2) | As V1 |
| Voice (F-VOICE-3) | Verbs and dates first, present and future tense, one or two sentences at most |

**Home page, desktop**

```text
[logo]  Projects  Partners  Events  About                                        [Join us]
Conference  Hackathon  Trading Challenge  Industry Projects  Web3 Talents  Research
                               ( globe )
We run a conference, a hackathon                           <- D5, option C in 06
and industry projects
Next: 1 to 21 March 2027 · Trading Challenge, online ->
------------------------------------------------------------------------------
[ six event photos, each with a caption and credit ]
------------------------------------------------------------------------------
Take part                                       (sorted by next date)
  1 to 21 March 2027   Trading Challenge    Registration not open yet. Finale 3 April  ->
  (no public date)     Industry Projects    status: needs owner Industry              ->
  (no public date)     Web3 Talents         status: needs owner Web3 Talents          ->
  (no public date)     Conference           Last held 29 to 31 October 2026           ->
  (no public date)     Hackathon            Last held 30 to 31 October 2026           ->
  (always)             Research             needs owner Research                      ->
------------------------------------------------------------------------------
Results, Hackathon 2026
  1st   CreatorPay   API3 track
  1st   Hedgy        BSV Association track
  1st   Kiko         Cardano track
  1st   AfterLife    TUM Blockchain Club track             all results ->
------------------------------------------------------------------------------
Join: applications {status from the cycle} ->
Partner: {n} ways to work with us ->
Follow: next event 1 March 2027 ->
Which application is yours?  membership | Talent Pool | Web3 Talents | hackathon | trading
[violet footer: Join / Partner / Attend / Contact, plus contact by topic]
```

There is no extra highlight in the header or above the hero (G-NOW-3). It would repeat the "Next" line, and with the second header row it would put three lines above the headline.

The wireframe shows the problem as it stands: **one of six rows has a public date today.** Sorted by date, five rows are ties. V3 only works if Industry, Web3 Talents and the conference team give a next date, or at least a status, each semester.

**What changes on the other pages**

| Page | In this version |
|---|---|
| Programmes (P-PROG-2 +1 +2) | One compact page: status, facts, who can take part, one result, the button to the sub-site |
| Partners (P-PART-2 +1 +2) | Ways to help by kind (knowledge, in kind, money) instead of by programme, then whom to write to |
| Events (P-EVT-2 +2) | Only what is coming, large. The archive is behind one link. Pulse is framed below and loads on request, which helps while our own list is short |
| Membership (P-MEM-2 +1 +2) | The weeks before the deadline as a dated list of open events, then the one deadline. Dates: needs owner Board, each cycle |
| Departments (P-DEPT-3, A-IA-3) | No separate pages for now: seven sections on `/about`, each with its dot object |

**Mobile.** A sheet drops under the header with the page visible below it; the second header row folds into it (G-MOBILE-2). The date sits above the name instead of beside it. The next date must be visible without scrolling at 390 px.

**Must be true before it ships**

- A named person who keeps status and dates current. Without that, do not choose V3.
- A status from each programme's owner, using R13-15's three states, so a row is never empty.
- Expired dates disappear by themselves (R14-12, best with the daily redeploy R14-14).
- The recruiting status from `feat/recruiting`.
- Six event photos with date, place and credit from Marketing. Nine or so dot objects (seven departments, 404, empty list).
- D3, D5, D6, D16, D17, D18.

**Staying distinct**

- tum.ai (`02`): a list by date in one column, never a semester grid with parallel tracks. No hover images.
- Peers (`11`): WARR also has two header rows, plus a notice box. Ours has no box, and the next date is a line of text under the headline. Berkeley scrolls its schedule sideways; ours never does. TUfast has a results list too: ours is plain text in our tokens, without badges.
- Checklist (`09`): rows of the same height can look monotonous. The first row, the next event, is larger than the others.

**What we lose.** Depth. The 19 projects move down a level, which weakens the case for partners and press. Department pages, and the work already on `department-pages`, wait. In the months between events the home page has little to say, and the site needs care every week, not every semester.

## 6. All picks

| Slot | V1 Logbook | V2 Workshop | V3 What's on |
|---|---|---|---|
| H-HERO | 1 | 3 | 2 |
| H-PROOF | 1 | 4 | 2 |
| H-PROG | 1 | 4 | 3 |
| H-PATHS | 1 | 3 | 2 +1 |
| H-PEOPLE | 1 | 1 (then 3 once quotes are cleared) | 2 |
| P-PROG | 1 +1 | 1 +1 +2 +3 | 2 +1 +2 |
| P-PROJ | 1 | 3 | 2 |
| P-PART | 1 +1 +2 | 3 +1 +2 | 2 +1 +2 |
| P-EVT | 1 +2 | 3 +1 +3 | 2 +2 |
| P-MEM | 1 +1 +2 | 3 +1 +2 +3 | 2 +1 +2 |
| P-ABOUT | 1 +1 | 3 +1 | 1 +1 |
| P-DEPT | 1 | 1 | 3 |
| P-RES | 1 +1 | 3 +1 | 1 +1 |
| G-NAV | 1 | 1 | 2 |
| G-MOBILE | 1 | 1 | 2 |
| G-NOW | 1 | 3 | 3 |
| G-FOOT | 1 | 2 | 2 +1 |
| G-OG | 1 +1 | 2 +1 | 1 +1 |
| G-EMPTY | 1 +1 | 2 +1 | 1 +1 |
| F-TYPE | 1 | 2 | 1 |
| F-LABEL | 1 | 3 | 1 |
| F-PHOTO | 1 | 2 | 3 |
| F-ILLU | 1 | 3 | 1 |
| F-MOTION | 2 | 2 | 2 |
| F-VOICE | 1 +1 | 2 +1 | 3 +1 |
| A-IA | 1 | 1 | 3 |
| A-CONTENT | 1 | 1 | 1 |
| A-MEASURE | 1 | 1 | 1 |
| A-I18N | 1 | 1 | 1 |

### Mixes that work

| Take | Into | Why |
|---|---|---|
| H-PROOF-2 (results list) | V1 | It is already dated evidence. Keep the logo row above it |
| P-PROJ-3 (opens in place) | V1, V3 | Same data, less scrolling |
| P-MEM+3 (honest tips) | V1, V3 | Adds a human voice where V1 needs it most |
| P-PROG+2 (status without a date) | V1 | Never goes stale if each programme has one status field |
| H-PATHS+1 (which application is yours) | V1, V2 | Answers a real confusion found in `13` |
| P-PROG+3 (photo intro) | V1 | One good photo per programme, taped |
| P-EVT-3 (photo, outcome, sponsors) | V1 | The logbook entry with more in it, once Marketing has the content |

### Picks that clash

| Pair | Problem |
|---|---|
| F-PHOTO-2 with F-PHOTO-1 or -3 | Rounded and square photos on one site. Choose once for every page |
| F-ILLU-1 with F-ILLU-3 | Dot objects and stickers as the main illustration compete. Stickers in the join dialog stay either way |
| F-TYPE-2 with H-PROG-3 or P-PROG-2 | Rows of dates and status lose their scanning help without a face for data |
| H-HERO-2 with G-NOW-1 or -2 | The same single date twice in the first screen. Show it once |
| G-NAV-2 with G-NOW-2 | Three lines above the hero. Only with a low header, and test it at 390 px and 720 px high |
| H-PEOPLE-2 with H-HERO-3 | Seven photos before the first fact |
| P-DEPT-3 without A-IA-3 | Links to department pages that do not exist |
| G-OG-1 or G-EMPTY-1 without F-ILLU-1 | They need the dot objects |

None of the three versions contains a pair from this list.

## 7. Decisions each version settles

"Settles" means that choosing the version answers the question, and the named owner in `08` agrees to it. "Open" means it still has to be asked.

| # | V1 | V2 | V3 |
|---|---|---|---|
| D1 department pages | Shared system | Shared system | Postponed: no pages yet |
| D2 Manrope | Keep | Keep | Keep |
| D3 mono face | IBM Plex Mono | None | IBM Plex Mono |
| D4 where projects live | `site.ts` modules | same | same |
| D5 headline | Open; option A fits | Open; option B fits | Open; option C fits |
| D6 Pulse calendar | Framed, on request | Plain link | Framed, on request |
| D7 quotes | Open, not blocking | Open, and the voice depends on it | Open, not blocking |
| D8 timeline | Open, hidden until then | Open, hidden until then | Open, hidden until then |
| D9 Now slot | Header slot; who picks is open | Not needed | Not needed, but who keeps dates and status current is open and blocking |
| D10 external links | Open | Open | Open |
| D11 department text | Open | Open, and needed early for the chooser | Partly: text stays in `site.ts` until the port |
| D12 who runs what | Open | Open | Open |
| D13 press, research contact | Open | Open | Open |
| D14 semester labels | Open | Open | Open |
| D15 who can join | Open | Open | Open |
| D16 labels | Only with information | None at all | Only with information |
| D17 dot illustrations | Yes | No, stickers | Yes |
| D18 photo corners | Square | Rounded | Square |

Every version answers D2, D3, D4, D6, D16, D17 and D18. None answers D5, D7, D8, D10, or D12 to D15: those are questions of fact or policy, not of style.
