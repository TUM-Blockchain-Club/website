# 11. Research: peer sites

Research round two, 2026-12-21. Planning only. ("Ledger" is avoided as a word in this plan: `02` lists a "statistics ledger" among tum.ai's moves.) **Method.** Sites were found by web search (student blockchain clubs at Berkeley, Stanford, MIT, Princeton, Harvard, Oxford, Cambridge, Imperial, ETH Zurich, EPFL, UZH, HSG, RWTH Aachen, WHU, TU Wien, WU Vienna and Berlin; TUM Hyperloop, WARR, TUfast and TUM Boring); no URL was guessed into this document. Each home page, and up to six subpages of the stronger sites, were rendered on 2026-12-21 with Playwright (Chromium): a text and link dump, full-page screenshots at 1440 px and 390 px (mobile user agent), a check for sideways overflow at 390 px (`scrollWidth` wider than the window), and one click on the first visible menu button to see the mobile menu. Screenshots and dumps stay in the scratchpad, not in this repository. About 50 page loads in total, no crawling. tum.ai is not repeated (see `02`). No member of another club is named here, no copy is pasted, and prices are noted but not reproduced. Slot IDs are those of the iteration-2 brief.

## Sites looked at

| # | Site | Group | What it runs | Verdict |
|---|---|---|---|---|
| 1 | [Blockchain at Berkeley](https://blockchain.studentorg.berkeley.edu/) | International | Consulting, design, research and education departments; recruitment each semester | Most crafted; only two pages |
| 2 | [Stanford Blockchain Club](https://blockchain.stanford.edu/) | International | Course list, events, an accelerator, a magazine | Hand-made, thin on evidence |
| 3 | [MIT Bitcoin Club](http://bitcoin.mit.edu/) | International | Expo, hackathon, reading group | Dated template; playful. HTTPS did not answer (curl, 2026-12-21) |
| 4 | [Princeton Blockchain Club](https://crypto.princeton.edu/) | International | Not clear from the site | Weak: default blog theme, "Sample Page" in the menu, newest post from 2022 |
| 5 | [Oxford Blockchain Society](https://oxblockchain.com/) | International | Conference, bootcamps, funded hackathon trips, sponsorship | Best pages for companies; looks like a component library |
| 6 | [ETH Blockchain Club](https://eth-blockchain.org/) | DACH | Events, education hub, committees | Generated look; contradictory numbers |
| 7 | [BSA EPFL](https://www.bsaepfl.ch/) | DACH | Conferences, hackathons, articles, member startups | Best evidence pages of all clubs |
| 8 | [Aachen Blockchain Club](https://aachen-blockchain.de/) | DACH | Meetups, workshops, a hackathon build station | Template feel; one good milestones page |
| 9 | [WHU Web3 Technology Club](https://www.whu.edu/en/about-whu/campus-life/student-clubs/whu-web3-technology-club/) | DACH | Keynotes, panels | Weak: one page on the university's CMS |
| 10 | [TUfast Racing Team](https://tufast-racingteam.de/) | TUM | A Formula Student car each season | Best overall; relaunched 14 Dec 2026 (its own news entry) |
| 11 | [WARR](https://warr.de/) | TUM | Rocketry, satellites, space labs, robotics | Plain WordPress; best joining and publications pages |
| 12 | [TUM Boring](https://tum-boring.com/) | TUM | A tunnel boring machine for a competition | Strong press list; footer still says 2021, so probably unmaintained (uncertain) |
| 13 | [TUM Hyperloop](https://tumhyperloop.com/) | TUM | Demonstrator, competition pods | Product microsite; good press kit. Now presented as a research programme more than a student team ([TUM, 2023](https://tum.de/en/news-and-events/all-news/press-releases/details/tum-hyperloop-begins-test-operations); uncertain) |

Searched but no own site found: UZH Blockchain Club (a student-union portfolio page only, [vsuzh.ch](https://impulsfabrik.vsuzh.ch/en/portfolio/blockchain-club)), TU Wien Blockchain Student Association (mentioned on an event page only), WU Vienna crypto clubs (named in WU's club list only), any club at HSG, LMU, KIT, Mannheim or in Berlin. Among DACH peers, only ETH, EPFL and Aachen run their own sites.

## What each site does, by slot

**Blockchain at Berkeley** ([home](https://blockchain.studentorg.berkeley.edu/), [recruitment](https://blockchain.studentorg.berkeley.edu/apply))
- H-HERO: club name in a large serif and one sentence; the other half is a picture built from gold hexadecimal strings, like hashes (signature).
- H-PROOF: four figures, each followed by a full sentence saying what it counts and for whom. The clients section adds more figures with one- or two-word labels (a row on mobile), which fails `09`.
- H-PROOF, P-PART: a grid of client logos; in the page text each department lists three named clients with a year (on screen probably shown on hover; uncertain).
- P-MEM: the recruitment page names the semester and lists eight dated open events before one deadline (one-to-one chats, mixers, an information session, a hands-on workshop). Applicants book a chat with a current member from a card. The schedule moves sideways as you scroll down (scroll hijacking, ruled out in `06`).
- G-NAV, G-MOBILE: no menu; social icons and an Apply arrow. The two pages are linked only from the footer. G-FOOT ends with one oversized serif line.

**Stanford Blockchain Club** ([home](https://blockchain.stanford.edu/), [events](https://blockchain.stanford.edu/events.html))
- H-HERO: centred pixel logo, one line, one "Join Us" button that goes to the club's X profile, not a join page (link in the dump).
- P-RES, P-MEM: a carousel of the university's blockchain courses with code, credits, term and lecturer. Useful, but hidden behind arrows.
- P-ABOUT: officers with role, personal email and social links; "Contact" in the header jumps there. F-TYPE: the whole site, body text included, is set in one monospaced face.
- G-MOBILE: no hamburger; the five header links stay inline at a small size. P-EVT: a summit and a talk series, with a link to recordings.

**MIT Bitcoin Club** ([home](http://bitcoin.mit.edu/), [community](http://bitcoin.mit.edu/community.html)): an old template, but a community page lists related university courses and other campus groups (P-RES), and a mock price widget that always reads one bitcoin equals one bitcoin (F-VOICE: a joke only a club would make).

**Oxford Blockchain Society** ([home](https://oxblockchain.com/), [sponsorship](https://oxblockchain.com/sponsorship), [media kit](https://oxblockchain.com/media-kit), [partners](https://oxblockchain.com/partners), [opportunities](https://oxblockchain.com/opportunities))
- G-NAV: six flat items; two are for companies (Partners, Sponsorship) and one for job offers to members (Opportunities). H-PEOPLE: six event photos straight under the hero.
- P-PART: the sponsorship page publishes three termly tiers and several one-off event packages with prices, a comparison table, and an enquiry form that asks for a budget band (amounts not copied). A separate impact and media-kit page is written to be forwarded inside a company: audience counted per channel, a track record, event photos companies may reuse with credit, a deck download and a promised reply time in term.
- P-PART: a partner directory; each company has a sector tag, one line on what it is and its own profile page.
- P-EVT: upcoming events carry date, time, time zone and venue in one line; blog entries carry a category and date line, and one post is a write-up of what the committee learned running the conference.
- G-EMPTY: the empty opportunities board says so and offers the weekly newsletter instead. Look: gradient headline, pill buttons, rounded cards (fails `09`).

**ETH Blockchain Club** ([home](https://eth-blockchain.org/), [join](https://eth-blockchain.org/join), [collaborate](https://eth-blockchain.org/collaborate))
- H-HERO, H-PROOF: outlined words in the headline, a glowing logo, three figures in the hero and four more in a column beside the vision statement. The hero says 35+ members, the column 12+ team members, on the same page. Four equal icon cards follow. Fails `09` on most counts; the column beside a mission is also off limits in `02`.
- P-MEM: two tracks (member, committee), an open-positions list (empty) and three generic steps. P-PART: ways to work together by type (event, sponsorship, hackathon track, job board), no prices.
- G-FOOT: columns by intent (Club, Participate, Learn, Contact, Legal) with the full postal address. G-MOBILE: the home page is wider than a 390 px screen (overflow measured).

**BSA EPFL** ([home](https://www.bsaepfl.ch/), [wins](https://www.bsaepfl.ch/wins), [events](https://www.bsaepfl.ch/events), [media kit](https://www.bsaepfl.ch/media-kit), [startups](https://www.bsaepfl.ch/startups))
- G-NAV: evidence pages sit in the header: Articles, Startups, Members, Wins, Media kit.
- H-PROOF: a row of four figures with short labels (fails `09`), then the useful proof: the academic labs members contributed to, the universities members come from, startups built by members (some with funding raised).
- P-PROJ: the wins page is a running record grouped by year, with a count per year; each entry has month, event, placement and track, team and prize. 20 wins on 2026-12-21.
- P-EVT: each past event has a one-line outcome (attendees, projects, hours) and a line naming that event's sponsors. P-RES: articles by month with topic tags.
- P-PART: a brand page with logo files, colours and usage rules; no sponsorship page. G-MOBILE: full-screen menu with numbered entries in large serif (the numbers mean nothing, `09`).
- Several home sections stayed blank in our full-page capture; they appear only on scroll (uncertain whether visitors see the same).

**Aachen Blockchain Club** ([home](https://aachen-blockchain.de/), [milestones](https://aachen-blockchain.de/milestones/)): gradient title, two pill buttons, two rows of three equal cards (fails `09`); a professor as patron. P-ABOUT: the milestones page has nine dated entries from 2015 to 2025, each a heading and two sentences; one records a delegation at the first TUM Blockchain Conference in September 2023.

**TUfast Racing Team** ([home](https://tufast-racingteam.de/), [success](https://tufast-racingteam.de/our-success), [garage](https://tufast-racingteam.de/garage), [become a partner](https://tufast-racingteam.de/become-a-partner), [join](https://tufast-racingteam.de/join), [sponsors](https://tufast-racingteam.de/sponsors))
- H-HERO: the car on track, two buttons for the two audiences (partner, join), three figures with short labels (the one weak spot).
- H-PROOF: a results list in hairline rows (position code, competition, year, discipline) with a link to all results; a sponsor logo strip under the hero and again above the footer on every page.
- P-PROJ: the garage lists every car since 2004 by series, one dated paragraph per series. The success page has a badge per overall win, four totals each with a sentence saying what it counts, and a list of moments: year, headline, two sentences, photo, link to that car.
- P-PART: reach figures, what partners get, how they can help (knowledge, manufacturing, money; parts and machining time count toward a package), and four levels as a benefit matrix with logo area on the car and no prices. The sponsors page is tiered, by last season.
- P-MEM: a subteam chooser (one sentence each; say if you are open to several), a season timeline from concept to competitions, the application window, three steps and blunt tips: be honest about hours, write it yourself without AI, name your favourite subteam.
- F-PHOTO: a photo credit on each photo. F-VOICE: plain and specific throughout.

**WARR** ([home](https://warr.de/), [kick-offs](https://warr.de/en/kickoff/), [publications](https://warr.de/publications/), [sponsors](https://warr.de/about-us/sponsors/))
- G-NAV: two rows, club pages on top and the five projects on a permanent second row. G-NOW: a notice box above the hero about the next kick-off round (no date on the box).
- H-PROOF: figures that count up (captured mid-count). On the home page, an FAQ answers where the name comes from, who organises, where the money comes from and how to join.
- P-PROG: each project has its own lockup (club mark plus project name) and photos. P-MEM: who can join as a checklist, then the semester's kick-offs per team with date, time and room.
- P-RES: a publications table (year, title, team, venue) with search, sort and paging; 36 entries. P-PART: sponsors by tier.

**TUM Boring** ([home](https://tum-boring.com/), [partners](https://tum-boring.com/our-partners/)): on mobile the hero is the team gathered round the cutting head they built (video on desktop). H-PROOF: a "featured on" row of newspaper and magazine logos, each linked to its article. P-PART: a patron quote from the university's president, supporters and legacy partners, and a named sponsor contact beside a form.

**TUM Hyperloop** ([home](https://tumhyperloop.com/), [press](https://tumhyperloop.com/press/)): hero slides each state one milestone as a first, with an Explore link; a mega menu deep-links to sections of each page; the press page offers an information sheet, logos and image packages with file type and size, and asks users to get in touch before using them.

## What the strongest sites share

1. **A result is a line with a place, a date and a rank**, not a number in a circle: TUfast's results list, EPFL's wins page. Totals get a sentence saying what they count (TUfast success page, Berkeley desktop).
2. **One archive per kind of output, grouped by year, with a count per group**: EPFL wins, TUfast garage, WARR publications. Old work keeps earning trust, which is what the logbook in `06` aims at.
3. **Sponsors are attached to what they paid for**: EPFL names sponsors under each event; Berkeley lists clients under each department with a year. Even TUfast and WARR, which keep tiered walls, explain the help in kind.
4. **The company page answers what you get, how you can help and who replies.** Oxford publishes prices; TUfast shows a benefit matrix without prices; both say what in-kind help counts for and how fast someone answers.
5. **Joining is a dated sequence tied to the semester, starting before the deadline**: Berkeley's eight open events, WARR's kick-off list per team with rooms, TUfast's application window and season timeline.
6. **Evidence pages are promoted to the header**: EPFL (Wins, Startups, Media kit), Oxford (Opportunities, Sponsorship), TUfast (Race cars). Nobody hides proof behind "About".
7. **Hand-made comes from specifics and voice, not effects**: TUfast's application tips, MIT's joke, Oxford's lessons post, photo credits and real team photos with the thing they built (TUfast, TUM Boring).

## Moves to avoid

**Signature moves of specific sites.** None of these may appear in ours.

| Site | Move | Nearest risk in our plan |
|---|---|---|
| Berkeley | Pictures drawn from hexadecimal strings; one character-drawn object per department in a row of four; a small numbered square before each section; a giant serif sign-off line in the footer | D17 (one dot object per department, `10`): a near cousin. Keep round white dots on one grid, never characters or hashes, never four objects in a row |
| EPFL | Serif display headline with spaced mono labels; right-aligned mono prize figures in green; a floating pill bar on scroll; numbered full-screen menu | The mono meta line and dated entries (`06`): EPFL and Oxford already use the pattern, so distinction must come from taped photos, stickers and voice |
| Oxford | Gradient blue headline, pill buttons, public price tiers with a comparison table and budget bands | `/partners` (`07`): no prices, no tiers |
| TUfast | Laurel badge per win; condensed italic display face; orange on black; a closing call that offers sponsors space on next season's car | A results list (R11-01) must stay text in our tokens |
| Stanford | Whole site in one mono face; pixel-square logo | D3/D16: mono for labels and data only |
| ETH | Outlined headline words, glowing logo, figures column beside the vision | Already off limits (`02`, `09`) |
| WARR, Hyperloop | Yellow notice box; numbers counting up; product-launch slides with a trailer button | G-NOW and F-MOTION |

**Generic patterns that fail `09`** (seen here): figures over one-word labels (ETH, EPFL, TUfast hero, WARR, Berkeley mobile); equal icon cards (ETH, Aachen); a mono label above every heading (EPFL, ETH); numbering where order means nothing (Berkeley, EPFL menu); "empowering" in place of a fact (Aachen, ETH); figures that contradict each other on one page (ETH); "stay tuned" empty blocks (ETH); content that only appears on scroll (EPFL, uncertain); carousels that hide content (Stanford courses, WARR hero); a schedule that scrolls sideways (Berkeley); template leftovers in the menu (Princeton).

## Feeds the catalogue

Alternatives for `15-alternatives.md`. "Differs" names the proposal in `05` to `07` it stands beside.

| ID | Slot | Alternative | Seen at | Fit for us |
|---|---|---|---|---|
| R11-01 | H-PROOF | Results list: one hairline row per result, rank first (1st, 2nd, 3rd), then event, edition, track; three to five rows, then "all results" | [TUfast home](https://tufast-racingteam.de/) | Suits: Hackathon 2026 placements are in `03`. Differs from 07's three featured projects: results, not projects |
| R11-02 | H-PROOF | Two to four totals, each followed by a full sentence: what it counts, since when, one exception | [TUfast success](https://tufast-racingteam.de/our-success); [Berkeley](https://blockchain.studentorg.berkeley.edu/) desktop | Passes `09` where a one-word label fails; only `03` figures. Differs from the fact strip (mono key/value) |
| R11-03 | H-PROOF, P-RES | Named institutions in text: the chairs, labs and universities members' work has gone into; no logos | [EPFL home](https://www.bsaepfl.ch/) | Fits once Research confirms its two collaborations (`site.ts` flags them). Text keeps it off the logo-wall look |
| R11-04 | H-PROOF | Press list: outlet, date, headline, link to the article, newest first | [TUM Boring](https://tum-boring.com/) | Coverage of the conference exists in trade press; each row needs a `03` entry (Marketing) |
| R11-05 | H-PROOF, P-PART | Partners grouped under the programme they worked with, each with a year | [Berkeley](https://blockchain.studentorg.berkeley.edu/) | Uses the BlockSprint partner list per semester in `03`; meets the rule "a logo only attached to a project or event" |
| R11-06 | P-PROJ | Year sections with a running count; each entry: month, event, rank and track, link; no filters | [EPFL wins](https://www.bsaepfl.ch/wins) | Simpler than 07's filters while entries stay under about 40. Team names only with consent |
| R11-07 | P-PROJ, P-PROG | Series archive: past work grouped by edition or cohort, one dated paragraph per series, then its entries | [TUfast garage](https://tufast-racingteam.de/garage) | Fits conference editions and BlockSprint semesters; editions before TBC25 need the Board |
| R11-08 | P-RES | Plain publications table: year, title, team, venue, link; sortable; search only past about 25 rows | [WARR publications](https://warr.de/publications/) | Cheapest to build and keep current; a table, not cards. Waits for cleared outputs (Research) |
| R11-09 | P-ABOUT | Milestones with evidence: year, one-line headline, two sentences, photo, link to the thing itself | [TUfast success](https://tufast-racingteam.de/our-success); text-only at [Aachen](https://aachen-blockchain.de/milestones/) | Same slot as 07's timeline (D8), but every entry must link to a source, which suits the facts rule |
| R11-10 | P-PART | A forwardable partner brief: audience per channel with dates, track record, reusable photos with credit terms, deck, reply time | [Oxford media kit](https://oxblockchain.com/media-kit) | Drop prices and budget bands. Reach figures need sources (Marketing) |
| R11-11 | P-PART | Support by kind (knowledge, in kind, money), with examples and a note that in-kind help counts | [TUfast partner](https://tufast-racingteam.de/become-a-partner) | A second axis beside 07's ways by programme; audit credits at the hackathon are an in-kind example in `03` |
| R11-12 | P-PART | Partner directory: sector tag, one line on the company, one line on what it did with us | [Oxford partners](https://oxblockchain.com/partners) | Without the "what it did" line it is a logo wall in words; source each line in `03` |
| R11-13 | P-PART | Benefit matrix per level, without prices | [TUfast partner](https://tufast-racingteam.de/become-a-partner) | Conflicts with `07` (no packages or tiers) and `02`; listed so the owner sees the strongest form of the other choice |
| R11-14 | P-PART, G-FOOT | Brand and press kit: logo files, colours, usage rules, an information sheet with file sizes; linked from the footer | [EPFL media kit](https://www.bsaepfl.ch/media-kit); [Hyperloop press](https://tumhyperloop.com/press/) | Answers the press route in D13; Marketing owns it |
| R11-15 | P-PART, P-MEM | Opportunities board: partners' roles for members; when empty, it points to the newsletter | [Oxford](https://oxblockchain.com/opportunities); [ETH](https://eth-blockchain.org/collaborate) | Overlaps the industry talent pool link in `07`; needs an owner to keep it current |
| R11-16 | P-EVT | Under each archived event, an outcome line (participants, projects, hours) and a line naming its sponsors | [EPFL events](https://www.bsaepfl.ch/events) | Fits 07's archive block; every figure needs a source |
| R11-17 | P-EVT | A short dated "what we learned" note per edition, linked from its archive entry | [Oxford blog](https://oxblockchain.com/blog/oxford-blockchain-conference-lessons) | Hand-made by nature; needs an author per edition, no invented numbers |
| R11-18 | P-MEM | The weeks before the deadline as a dated list of open events (information evening, open meeting, workshop), then one deadline | [Berkeley](https://blockchain.studentorg.berkeley.edu/apply); [WARR](https://warr.de/en/kickoff/) | 07's "your semester" starts at the application; this covers the run-up. Dates per cycle (Board). Vertical, never sideways |
| R11-19 | P-MEM, P-DEPT | Department chooser: each department as one sentence of what you would actually do; "open to several" is allowed | [TUfast join](https://tufast-racingteam.de/join) | Uses `DEPARTMENT_DESCRIPTIONS`; check against the form on `feat/recruiting` |
| R11-20 | P-MEM, F-VOICE | Honest tips from members: hours per week, write it yourself, name your preferred department | [TUfast join](https://tufast-racingteam.de/join) | Cheap and human; the hours figure needs the Board |
| R11-21 | H-PATHS, P-MEM | Two ways in, side by side: apply to a department (selective, dated) or follow the open community (newsletter, events, no application) | [ETH join](https://eth-blockchain.org/join) | Maps onto join and follow; take the structure, not ETH's look |
| R11-22 | G-NAV | A permanent second header row listing the programmes | [WARR](https://warr.de/) | Alternative to the Programmes disclosure in `05`: no click, more height; folds into the mobile menu |
| R11-23 | G-MOBILE | A sheet that drops under the header, page visible below; or, with five short items, no hamburger at all | [Oxford](https://oxblockchain.com/); [Stanford](https://blockchain.stanford.edu/) | Alternative to the full-screen violet menu (`05`); the no-hamburger form only if the header shrinks |
| R11-24 | G-NOW | A notice box above the hero for one dated thing, with its end date in the text | [WARR](https://warr.de/) | Alternative to the header Now slot; room for a date and a sentence; must vanish on its end date (WARR's has none) |
| R11-25 | H-HERO, P-PROG | A real photo of the team with what it made, plus two buttons, one per audience (partner, join) | [TUfast](https://tufast-racingteam.de/); [TUM Boring](https://tum-boring.com/) mobile | Home keeps the globe (`06`); fits programme intros, e.g. a conference stage photo |

## Limits

- Captures are one day's state. Video heroes (TUM Boring desktop), scroll-revealed sections (EPFL, Berkeley) and cookie banners (WARR, Hyperloop) hid parts of some screenshots; claims about those parts are marked uncertain.
- Whether each club's figures are true was not checked; only whether the page says what they count.
- Hyperloop's mobile menu did not visibly open on click, so it is not described. Cambridge, Imperial and Harvard clubs were found only on student-union or university listings, not on their own sites, and were not rendered.
