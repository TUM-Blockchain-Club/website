# 13. Research: what visitors ask

Researched on 21 December 2026 in session 2 (iteration 2). **Method.** I read every FAQ the club publishes and counted which questions recur: the membership FAQ on `main` (`src/app/membership/_components/FaqAccordion.tsx`) and on `feat/recruiting` (`src/app/membership/faq/faq.tsx`), the industry site's applicant and partner FAQs, the hackathon FAQ page, the Trading Challenge FAQ and the Web3 Talents FAQ. I opened each one in Playwright with its accordions expanded (script and output in the scratchpad, `r13/`). conference26 has no FAQ, so I read its page sections instead. I took the field labels of the membership application form from `feat/recruiting` (its privacy policy and its end-to-end test script), and those of the partner, Talent Pool and contact forms from their public pages. For search I ran nine visitor queries through the web search tool available to agents, and the brand query once more limited to our domains. Its index is US-based. Bing, Brave, DuckDuckGo and Mojeek all refused automated queries (Bing showed "no results", Brave a CAPTCHA, Mojeek a 403, DuckDuckGo a dropped connection), and Google was not tried. The positions below therefore come from that one index, not from Google Germany. I read the titles, descriptions, canonical tags and robots tags of our pages with `curl`, and five third-party pages that describe the club. No interviews or analytics were available: section 6 lists what desk research cannot answer.

## 1. Sources

| ID | Source | Questions | Notes |
|---|---|---|---|
| M | Membership FAQ: 8 questions on `main`, plus "When can I apply?" on `feat/recruiting` | 9 | Dates come from the recruiting cycle on the branch |
| IA | industry.tum-blockchain.com/applicants FAQ | 4 | Also "General Requirements" and "General Information" blocks |
| IP | industry.tum-blockchain.com/partners FAQ | 7 | Same timeline answer as IA |
| H | hackathon.tum-blockchain.com/faq | 38 in 6 groups | Grouped by topic with jump links at the top |
| T | trading.tum-blockchain.com, `#faq` | 4 | Two of the four answers say "not announced yet" |
| W | web3-talents.com/community, "Any Questions?" | 4 | |
| F | Membership application form (`feat/recruiting`) | 5 steps | What the club asks applicants (section 4) |
| PF | apply.tum-blockchain.com/partner, the partner form | 8 fields | Asks whether the company already has a partnership in mind |

## 2. Questions that recur

Counted over the six FAQs (M, IA, IP, H, T, W). "Body" means the page answers it outside its FAQ.

| Theme | FAQs that ask it | Count |
|---|---|---|
| When and where (dates, deadlines, venue, in person or online) | M, IA, IP, H, T, W | 6 of 6 |
| What it costs, or what it pays | M (fee), IP (financial commitment), H (cost, deposit, refund, student ticket: 6 questions), T (deposit), W (free?); IA in body (paid) | 5 of 6 |
| Who can take part (study, experience, membership) | M, H, T, W; IA in body | 4 of 6 |
| How to apply, and what happens next | M, IA (selection), H, W | 4 of 6 |
| Whom to contact | M, IA, IP, H | 4 of 6 |
| What it is | IA, IP, H | 3 of 6 |
| How much time it takes | M, W; IA in body (15 to 20 hours a week) | 2 of 6 |

Every FAQ answers "when" and five of six answer "what does it cost me". **Finding:** the revamp's programme template in `07` has no fixed place for who can take part, what it costs or how selection works.

**Quality of today's answers** (feeds F-VOICE):
- The applicant FAQ on the industry site answers "how are participants selected" as if speaking to a company ("your company's project").
- Its timeline answer (18 October to 10 January, teams of 3 to 4) contradicts the same page: applications 22 April to 7 May 2026, kick-off 28 May, teams of 2 to 4.
- Web3 Talents leaves one answer open: its "can I join events without being a member" answer says the rules will come with each event.
- Trading leaves two answers open (entry rules, markets).
- The membership FAQ mixes "no formal time requirement" with "around 10 hours a week". `07` copy fix 13 already flags that sentence for confirmation.

## 3. Per audience

Questions are ranked by how many sources raise them. "Revamp" names the route and block in `05` and `07`. Each gap points to a catalogue row in section 7.

### Prospective members (students)

| # | Question | Evidence | Answered today | Revamp | Gap |
|---|---|---|---|---|---|
| 1 | Can I apply now? When? | M; theme 1 | `/membership` status block; pop-up on `feat/recruiting` | `/membership` blocks 2 and 3 | Interview and decision dates: owner Board |
| 2 | Who can join (subject, which university, apprenticeship, Munich)? | M; criteria in `MembershipInfo.tsx`; page metadata; F asks "located in Munich?" (required) | Three different wordings | Block 1 and block 5; D15 | D15 should also cover being in Munich and remote applicants (P-MEM, R13-03) |
| 3 | How much time does it take? | M; F asks hours per week (1 to 40); criteria say at least two semesters | The FAQ contradicts itself (above) | Block 3; FAQ | One confirmed range, matching the form question (Board; R13-03) |
| 4 | Is there a fee? | M | FAQ | Block 6 | None |
| 5 | What happens after I apply? | M; privacy policy on `feat/recruiting` (confirmation email, screening, interview, Board decision, up to two reminders) | FAQ and privacy policy | Block 3, a dated list | Dates per cycle: owner Board |
| 6 | Which department suits me? | M (its longest answer); F asks for a 0 to 5 rating of all seven departments | FAQ, `/about` | `/departments`; FAQ (D11) | The rating step links to no department information (P-MEM, P-DEPT; R13-02) |
| 7 | What do I need to prepare? | F only | Only in the privacy policy's field list | Not planned | R13-01 (P-MEM) |
| 8 | Must I be at onboarding in person? | M | FAQ | Block 3 | Dates: owner Board |
| 9 | What would I do as a member? | M "What awaits you"; TUM's club guide says some clubs select and set deadlines (tum.de, "Your easy way in", per search snippet) | `info.tsx`, with unsourced numbers | Block 4 | `07` copy fixes 4 to 11 |
| 10 | Whom do I ask? | M | FAQ (`CONTACT.general`; `CONTACT.recruiting` on the branch) | Block 8 | None |

### Programme applicants (BlockSprint, Web3 Talents, Hackathon, Trading Challenge)

| # | Question | Evidence | Answered today | Revamp | Gap |
|---|---|---|---|---|---|
| 1 | When do applications open or close? | IA, H, T, W | Sub-sites | Date line only when `NOW` points at the page; deadlines stay on sub-sites (`05`) | A status line without a date (P-PROG, G-NOW; R13-15) |
| 2 | Who can take part, with what experience, and must I be a member? | H, T, W; IA body | Sub-sites only | No block in the template | R13-04 (P-PROG) |
| 3 | What does it cost or pay? | H, T, W; IA body | Sub-sites | Key facts: industry paid, Web3 Talents free, Trading virtual capital; hackathon cost missing | R13-04 |
| 4 | How are people selected? | IA, H, W | Sub-sites; the industry answer speaks to companies | Not in the template | R13-04, one line |
| 5 | How much time does it take? | W; IA body | Sub-sites | Key facts, format | None |
| 6 | Which application is mine? | Four routes on four hosts: the membership form, the Talent Pool, a Tally form for Web3 Talents, Devfolio for the hackathon. A similarly named TUM School of Management programme ranks first or second for join and membership queries (section 5) | Nowhere | Not planned | R13-05 (H-PATHS, P-MEM) |

### Companies and sponsors

| # | Question | Evidence | Answered today | Revamp | Gap |
|---|---|---|---|---|---|
| 1 | Which ways to partner are there? | IP; conference26 "Partner With Us" (deck, community, media, speaker); hackathon "Interested in partnering?"; PF's open question | Spread over four sites | `/partners` block 2 | None once built |
| 2 | What do we get? | IP; industry "Partner Benefits" | Industry site only | `/partners`: detail for industry only | Benefits for the other ways: owners External Relations and Research |
| 3 | What does it cost? | IP (a budget, details given by team size); conference deck on request | Vague, by design | Kept off the site (`07`) | Say how pricing is shared and what happens after contact (R13-08) |
| 4 | Which projects fit, and what must we provide? | IP (2 questions) | Industry site | `/partners` block 4 | Research and lecture ways: owners |
| 5 | What is the timeline? | IP | Stale (see section 2) | Process steps without dates | Owner Industry |
| 6 | Who else did it, and with what result? | IP quotes; industry project pages | Industry site | `/projects`; quotes after D7 | Measured results: owner Industry (`03`) |
| 7 | Whom do we write to? | Six addresses (four in `CONTACT`, one on the industry site, one on conference26), plus the partner form, the contact form and four conference forms (deck, community, media, speaker) | Scattered | `/partners` block 5 | One routing table (R13-06, R13-20) |

### Attendees

| # | Question | Evidence | Answered today | Revamp | Gap |
|---|---|---|---|---|---|
| 1 | When and where? | H, T; conference26 venue and transport; TUM events page | Sub-sites, `/events` | `/events`, programme pages | None |
| 2 | What does it cost? Is there a student ticket? | H (6 questions) | Sub-sites, Luma | `/conference` ticket button | Prices stay on sub-sites (fine) |
| 3 | Is it for me without prior knowledge? | H; tum.de's TBC26 page says no prior knowledge is needed | Sub-sites | Not in the template | R13-04 |
| 4 | Food, what to bring, overnight, accommodation | H (8 questions) | Hackathon site | Stays on the sub-site (`05`) | None |
| 5 | How do I hear about the next one? | T and conference26 both point to the newsletter | Newsletter | `/events`, footer newsletter | None |

### Researchers and universities

No FAQ exists for this audience. The only public text is the Research department answer (M, `DEPARTMENT_DESCRIPTIONS` in `site.ts`). The partner form offers "Student club" and "Public institution" as types. conference26 lists other universities' blockchain clubs among its community partners. Searches for TUM blockchain topics return TUM's own research groups (Blockchain Research Cluster, the ACE SUPPRA project, chair pages), which a visitor may confuse with the club. The likely questions (what the club researches, with whom, what a collaboration involves, how to start, how student clubs collaborate) are **inferred, not observed**. Revamp: `/research` (owner Research), and community roles under conference sponsorship on `/partners`. Gaps: the contact route (D13), a "how to work with us" block (R13-16), and nothing for club-to-club collaboration, which External Relations runs (`DEPARTMENT_DESCRIPTIONS`).

### Press

No source records press questions. The only evidence is how others describe the club (section 5). Press coverage links to the conference sub-site, not the main site, and quotes the organisers' numbers with attribution. One directory files the club under the wrong category. The likely needs (a short description, numbers labelled by edition, logo and photos with credits, a contact) are **inferred**. Revamp: contact on `/about`; the press contact and press kit wait on Marketing (D13). Gap: R13-09 (P-ABOUT).

## 4. What the application form asks

From `feat/recruiting`: the privacy policy's "Required and optional information" and `scripts/e2e/recruiting-apply.e2e.mjs`. The form definition itself lives on the membership platform.

| Step | Fields (required unless marked) |
|---|---|
| 1 About you | Full name, email, LinkedIn profile, GitHub profile (optional), in Munich next semester (yes or no); if no, why apply anyway |
| 2 Studies | University (a list plus "Other"), subject, degree, current semester |
| 3 Your story | Connection to blockchain; projects you are proudest of; what makes you stand out; hackathon before (yes or no, with experience if yes). An optional "Own Initiative!" answer also exists; its step is not confirmed |
| 4 Departments | A 0 to 5 interest rating for each of the seven departments; hours per week (1 to 40); onboarding weekend availability (optional) |
| 5 CV and consent | CV as PDF or DOCX, up to 5 MB (`src/util/recruitingCv.ts`); privacy consent |

What follows: an applicant needs a LinkedIn profile, a current CV and three written answers before starting. They must also judge all seven departments, but no page they reach from the form explains them. Only the privacy policy lists any of this before the form starts. The draft is saved in the browser, which helps. A "before you apply" list would still save a second sitting (R13-01).

The partner form asks for a company name, a contact, the type of organisation, and whether a partnership is "already in mind". It assumes the company already knows the options, which no main-site page lists today (R13-06, R13-07). The contact form's consent line mentions "the application process" and links to a policy hosted by Tally, even for general questions (forms.tum-blockchain.com/contact). That is for Legal & Finance to check.

## 5. Search today

Positions are from the agent web search tool on 21 December 2026 (US index, top 15 to 27 results). They are uncertain as a guide to Google in Germany.

| Query | Our sites in results | What ranks first | Note |
|---|---|---|---|
| TUM Blockchain Club | None of our domains; a vercel.app copy of the main site at 12 | Meetup group, GitHub organisation, a 1e9 partner page, tum.de event page | Third parties outrank us |
| TUM blockchain club membership | vercel.app copy at 4 | GitHub, then a TUM School of Management "Blockchain Talents" letter | That programme is not ours |
| TUM blockchain club join apply become a member | vercel.app copy at 6 | The same TUM School of Management letter | No membership page of ours |
| TUM Blockchain Conference | None | tum.de's 2024 event page (outdated), tum.de TBC26, Luma | Press and listings follow |
| blockchain student club Munich | vercel.app copy at 4 | Meetup, 1e9, Luma | tum.de club gallery at 12 |
| TUM blockchain industry projects BlockSprint | A vercel.app copy of the industry site at 1 | That copy | The real industry site is absent |
| TUM blockchain hackathon | None | A 2017 chair PDF, then tum.devfolio.co, Luma | hackathon.tum-blockchain.com is absent |
| Web3 Talents Blockchain Fundamentals course free | None | Coursera, edX and other courses | The course name is generic |
| TUM Blockchain Trading Challenge 2027 | None | A TUM School of Management trading challenge | Not yet announced |
| TUM Blockchain Club, limited to our domains | Home 1, conference26 2, a closed Tally form 3, the partner form 4, an old `/event/...2024` URL (404) 5, hackathon 6, conference25 7, conference24 8, industry partners 9 | n/a | Our pages are indexed; the brand query ranks them below third parties |

**What search engines are given** (`curl`, 21 December 2026):
- Home: "TUM Blockchain Club" / "The largest student-led blockchain club in Germany." The claim is unsourced (`07` copy fix 3).
- `/membership`: "open to all university students in Munich" (D15).
- Every industry page has the title "Industry" and one shared description.
- web3-talents.com: its description still says "coming soon".
- conference26: "leading" in its description, also unsourced.
- The main site has no canonical tags, no `robots.txt` and no `sitemap.xml` (both 404).
- website-five-brown-77.vercel.app serves the same deployment as the live site: same deployment id in the HTML, no canonical, no noindex. blocksprint-website-eight.vercel.app does the same for the industry site.

**How others describe the club** (own words):
- Several pages repeat our "registered non-profit and accredited TUM club" sentence: GitHub, Meetup, 1e9.
- TUM's club gallery calls it one of Germany's most active student blockchain initiatives, filed under education and technology (tum.de student-clubs gallery, page 5).
- TUM's TBC26 page calls the conference student-organised, open to the public and free of prerequisites, and links only to conference26.
- BTC-ECHO calls it a non-profit conference in its fourth edition and gives the TBC25 figures as the organisers' claims.
- A crypto directory lists the club as a "DeFi protocol" with a founding year we cannot confirm (cryptonewsnavigator.com).
- The search tool's own summary quoted an older active-member count than the live home page shows.

**What it implies.**
- (1) Today the main site's real competitor in search is its own vercel.app copy, not the sub-sites (A-MEASURE, G-OG; R13-10). `12` covers the metadata in depth.
- (2) The sub-sites and the main site do not compete yet, because the main site has no programme pages. After the revamp, `/conference`, `/hackathon` and `/industry` will chase the same names as the sub-sites, so each needs its own title and description (R13-11, R13-12).
- (3) Counts and superlatives in descriptions go stale or stay unsourced in third-party copies. Keep descriptions factual and free of numbers.
- (4) Third parties link to the conference sub-site, not the main site, so the sub-site's link back to `/conference` matters (`05`, out of scope there).
- (5) A short, accurate press description would give directories and press something correct to copy (R13-09).

## 6. What only real people can answer

| # | Open question | Why desk research cannot answer it |
|---|---|---|
| Q1 | Which questions stop students from applying, and where did they first hear of the club? | No access to inboxes, info events or social messages; no analytics |
| Q2 | Do partners read the website before getting in touch, or come through people they know? What do they forward internally? | Partner conversations are private |
| Q3 | How do visitors really reach us: Google rank, top queries, mobile share? | Search engines blocked automated queries; the live site loads no analytics (checked HTML) |
| Q4 | Do the four application routes, and TUM's similarly named programmes, confuse anyone? | Inferred from search results only |
| Q5 | Do researchers and other clubs look for a contact page, and what would they need? | No public questions exist |
| Q6 | What press asks for: logos, photos, numbers, interviews? | No record is public |
| Q7 | Is a German version needed (A-I18N)? | No visitor or language data |

**A plan the club can run in four weeks.** Nothing here puts personal data in the repository. Notes stay in the club's own drive. Only counts and themes may later be summarised in `docs/`, after the Board agrees.

| Week | Activity | Owner | Output kept |
|---|---|---|---|
| 1 to 4 | Question log: tag every message to the general, recruiting, sponsorship, industry and hackathon addresses and to social inboxes by audience and topic. No names | Each inbox's department; Marketing collects | Counts per topic and audience |
| 1 to 2 | Five 15-minute interviews with members of the latest intake: where they heard of us, what they looked for, what nearly stopped them, what they had to look up while filling in the form, which page they used | Board, with Marketing | Five anonymous summaries; themes |
| 1 to 3 | Three-question survey of past partners and sponsors: how they found us, what they needed before deciding, what the site should show | External Relations, Industry | Answers without company names in any shared summary |
| 1 | Verify tum-blockchain.com and the sub-domains in Google Search Console; read 28 days of queries and pages; check the vercel.app copies | IT & Development | Top queries and pages (aggregate data, no personal data) |
| 2 to 3 | First-click test of the new home page draft with five students at a club stand: "Where would you click to join? To partner?" | Marketing | Click counts per target |
| 2 | Two or three conversations with research collaborators and one with another university club | Research; External Relations | Themes |
| 3 | List third-party pages that describe the club wrongly (TUM's 2024 event page, the directory) and ask for corrections | Marketing | List of pages and the status of each request |
| After launch | Cookieless, EU-hosted page analytics through the existing `NEXT_PUBLIC_ANALYTICS_SRC` hook in `layout.tsx`, with outbound-click events; privacy policy updated first | IT & Development; Legal & Finance | Monthly page and event totals |

## 7. Feeds the catalogue

| ID | Slot | Alternative or requirement | Seen or measured | Suits us because / watch out |
|---|---|---|---|---|
| R13-01 | P-MEM | "Before you apply" list on `/membership` and above the form: CV (PDF or DOCX, 5 MB), LinkedIn, the three written answers, hours a week, the seven department ratings, onboarding weekend. Built from the form definition so it cannot drift | Section 4; nothing lists this outside the privacy policy | Saves a second sitting. Must read the platform definition, not copy it |
| R13-02 | P-MEM, P-DEPT | One line per department inside step 4 of the form, each with a "more" disclosure from Sanity `tagline`, so rating all seven is informed | F step 4; D11 | Answers question 6. Keep it short; do not send people off the form |
| R13-03 | P-MEM | FAQ grouped by stage (before applying, applying, after applying, being a member), with jump links. Adds "not in Munich?", "how many hours?" and "which application is this?"; dates computed from the cycle | Group pattern on hackathon.tum-blockchain.com/faq; dynamic answers on `feat/recruiting` | Matches the questions asked. Fewer than 15 entries |
| R13-04 | P-PROG | Fixed "Who can take part" row in the programme template: eligibility, prior knowledge, membership needed (yes or no), cost or pay, how selection works. One line each, from `PROGRAMMES[slug]` | 5 of 6 FAQs ask cost; 4 of 6 ask eligibility | Answers the top programme questions on the main site. Needs owner wording per programme |
| R13-05 | H-PATHS, P-MEM | "Which application is yours?" table: membership, Talent Pool, Web3 Talents course, hackathon, Trading Challenge, with who it is for, whether membership is needed, and the link | Four application routes on four hosts; search confusion (section 5) | Removes a real ambiguity. Links must come from `LINKS` |
| R13-06 | P-PART | Partner routing table: one row per way to partner with its address or form (`CONTACT`, `LINKS`) | Section 3, companies question 7 | Short and factual. Research row waits on D13 |
| R13-07 | P-PART | A printable partner one-pager made from the `/partners` content (A4, no prices): what the club is, the ways, three projects, the process, contacts | conference26 offers a deck on request; PF assumes prior knowledge | Partners may need something to forward. **Unconfirmed need**: test with the survey first |
| R13-08 | P-PART | "After you get in touch" line: what happens next and how pricing is shared (on request). No response times until External Relations confirms them | IP cost answer; `07` keeps cost off the site | Sets expectations without publishing terms |
| R13-09 | P-ABOUT | Press block at `/about#press`: the club in about 30 and about 80 words, numbers labelled by edition from `03`, logo files, photo credit line, press contact (D13) | Third-party descriptions vary or are wrong (section 5) | Gives others correct text to copy. Wording owner Marketing |
| R13-10 | G-OG, A-MEASURE | Search hygiene: `metadataBase` and a canonical URL on every page, `robots.txt` and `sitemap.xml`, and the vercel.app aliases redirected or set to noindex (sub-sites too, via their owners) | The vercel.app copies rank 1 to 12; `robots.txt` and `sitemap.xml` return 404 | Cheap and measurable. Coordinate with `12` and `14` |
| R13-11 | G-OG, F-VOICE | Route titles and descriptions that answer the audience's question ("Join: who can apply, when, how"), with no numbers or superlatives, stored per route in `site.ts` | Stale counts and unsourced claims in snippets; every industry page titled "Industry" | Fits the "no invented facts" rule |
| R13-12 | P-PROG, A-IA | Main-site programme page titled as the overview across editions; the sub-site keeps "current edition, tickets, apply"; cross-links both ways | Section 5, implication 2 | Avoids two pages chasing one query. Real effect only visible in Search Console |
| R13-13 | A-MEASURE | Cookieless analytics through the existing hook, with six outbound events: apply, Talent Pool, ticket, partner form, contact form, newsletter. No recordings, no form answers | The live site loads none today | Gives Q1 and Q3 real data. Privacy policy first |
| R13-14 | A-MEASURE | Optional "How did you hear about us?" with fixed choices on the membership and partner forms, reported monthly as totals | Q1, Q2 | Low effort. The platform form and the privacy field list must change (Legal & Finance) |
| R13-15 | P-PROG, G-NOW | Status line on each programme page in three states (open, opens soon, closed: get notified), with no date, linking to the sub-site | "When" in 6 of 6 FAQs; deadlines stay on sub-sites (`05`) | Never goes stale. Needs one status field per programme |
| R13-16 | P-RES | "How to work with us" block for researchers: what a collaboration involves (public text in `site.ts`), what a partner provides, the contact, and links to the current collaborators | Section 3, researchers | Separates the club from TUM's research groups. Owner Research |
| R13-17 | F-VOICE | FAQ writing rules: answer in the first sentence; write for the page's audience; dates from data; no emoji or superlatives; under about 60 words | Section 2 quality problems | Cheap; applies to every FAQ |
| R13-18 | P-PART | A "Student clubs and universities" way to partner, covering community partner roles and club-to-club collaboration | External Relations' remit; conference26 community partners; PF type "Student club" | Fills a gap in `07`'s list. Owner External Relations |
| R13-19 | H-PATHS | Home path cards (join, partner, follow) that each show their audience's top answer: application status, the number of ways to partner, the next event date | Per-audience rankings above | Turns slogans into answers. Data from the cycle, `PARTNER_WAYS` and `UPCOMING_EVENTS` |
| R13-20 | G-FOOT | Footer "Contact by topic": membership, partnerships, press, general, each with one address | Section 3, companies question 7 | Smaller than R13-06; both can coexist |
| R13-21 | G-EMPTY | Redirects for old indexed paths such as `/event/...` to `/events` or `/conference`, and a 404 page that offers the audience paths | An indexed old URL returns 404 (section 5) | Recovers old links. List the old paths first (IT & Development) |

## Not verified

- Rankings outside the one US search index; real Google positions in Germany.
- Whether the vercel.app hosts are wanted, for example for previews.
- The hackathon FAQ answers (only the question titles were read).
- The founding year one directory gives.
- Every need marked as inferred in section 3.
