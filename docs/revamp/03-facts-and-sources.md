# 3. Facts we can publish

Every fact here is already public on one of the club's own sites, read on 2026-12-21. Use the source given. Anything under "Needs confirmation" must not go on a page until the named owner confirms it. Each row was re-checked against its source in session 2; see `04-research-review.md`.

## Confirmed by a public source

| Fact | Source |
|---|---|
| Registered non-profit (e.V.) and accredited TUM student club | `src/content/site.ts`, home page |
| Seven departments: External Relations, Industry, IT & Development, Legal & Finance, Marketing, Research, Web3 Talents | `src/content/site.ts` |
| Active member count | Computed from Supabase at build time. Never hard-code it |
| TBC26: 29 to 31 October 2026, House of Communication, Munich; Conference Day (29 Oct), Digital Assets Day curated by Bundesblock (30 Oct), two-day Blockchain & AI Hackathon (30 to 31 Oct). No TBC26 attendance or speaker figures are published | conference26.tum-blockchain.com |
| TBC25: 1,200+ attendees, 125+ speakers, 57 talks, 12 panels, 4 workshops, 1 ideathon, 1 researchathon, 18 sponsors. Always label these as the 2025 edition | conference26.tum-blockchain.com, "Last edition in numbers" |
| Past speakers include Justin Drake (Ethereum), Dr. Friederike Ernst (Gnosis), Benedikt Bünz (Espresso Systems), Paul Brody (EY), Patrick Hansen (Circle), Jordi Baylina (Zisk), Kostas Chalkias (Mysten Labs) | conference26.tum-blockchain.com |
| Hackathon 2026: EUR 12,000+ in prizes, USD 16,000 in audit credits, four tracks (BSV Association, Cardano, API3, TUM Blockchain Club) | hackathon.tum-blockchain.com |
| Hackathon 2026 winning projects per track, e.g. Hedgy, Kiko, CreatorPay, AfterLife | hackathon.tum-blockchain.com |
| Industry projects run as **BlockSprint**: start of each semester, 3 or 6 months, teams of 2 to 4 students, 15 to 20 hours per week, paid ("highly competitive", depends on the project). The industry home page shows an hourly maximum under "Key Facts" while the applicants page gives none, so do not repeat a rate until Industry confirms it | industry.tum-blockchain.com/applicants |
| BlockSprint for partners: the club turns a problem statement into a project, selects the team, provides a mentor with weekly calls, and runs kick-off, mid-term and final events | industry.tum-blockchain.com/partners |
| Partner quotes from Bosch, WM Innovation Lab, Solana Beach and Deloitte | industry.tum-blockchain.com/partners |
| Trading Challenge: online 1 to 21 March 2027, finale 3 April 2027 at TUM Audimax, two rankings (return, Sharpe ratio), virtual capital | trading.tum-blockchain.com |
| Ways to partner on the conference: request the sponsorship deck, become a community or media partner, apply to speak | conference26.tum-blockchain.com, "Partner With Us" |
| Ways to partner on the hackathon: sponsor it or run your own track, via sponsors@tum-blockchain.com | hackathon.tum-blockchain.com |
| The Trading Challenge seeks sponsors for both rankings; individual awards depend on the funding secured. Do not publish the funding goal | trading.tum-blockchain.com, "Prize funding" |
| Web3 Talents lectures: an industry expert opens each topic with a live lecture; past speakers came from companies and TUM | web3-talents.com, "How Our Courses Work", "Past speakers" |
| Web3 Talents: free, 20 weeks, 10 topics, online Wednesdays 18:00 Berlin time, peer teaching in teams of three | web3-talents.com |
| Web3 Talents participant quotes | web3-talents.com |
| Research collaborations with the TUM Institute for Network Architectures and Services (transaction privacy) and zkSecurity (zero-knowledge virtual machine for industrial control) | `/about` (from `src/content/site.ts`). Live, but `site.ts` still asks the Research lead to confirm the wording |
| Membership fee: EUR 20 per semester | `/membership` FAQ (from `src/content/site.ts`) |
| Homepage partner logos: Bosch, Deloitte, PwC, Munich Re, Roland Berger and Börse Stuttgart each have a public industry project; Ledger, Base, Solana and Polkadot appear among the conference sponsor logos | industry.tum-blockchain.com/projects, conference26.tum-blockchain.com |

Quotes are published on our sub-sites, but ask the person before moving a quote to the main site.

## Industry projects already public

Listed on industry.tum-blockchain.com/projects. 17 of the 19 link to a public detail page (Notion); the two Spring 2024 projects link only to the partner's material. Every partner below is named on the project's own public page or material.

| Semester | Project | Partner |
|---|---|---|
| Spring 2026 (listed as current; needs a status update) | Blockchain Strategy, Prototyping and Security Foundations | Herita |
| | Orbitport Platform Expansion | Space Computer |
| | Web3 Loyalty Platform Enhancement | DG Nexolution |
| Fall 2025 | Enterprise Blockchain Research | PwC |
| | Exchange and Broker Fee Comparison | Bitvavo |
| | Digital Currencies Research | Roland Berger |
| | ENVITED-X to Etherlink | BMW and ASC-S (list); BMW and Tezos (detail page) |
| Spring 2025 | AI-Driven DAO Governance | StableLab |
| | Mobile App Development (a Solana blockchain explorer) | Solana Beach |
| | Crypto AI Agents Security | Munich Re |
| | Automated Asset Monitoring | Börse Stuttgart |
| | Blockchain Testing Infrastructure | Staking Facilities |
| | Institutional Wallet Connectivity | Hauck Aufhäuser Digital Custody |
| Fall 2024 | Decentralized Marketplace | Bosch |
| | DeFi Market Research | WM Datenservice |
| | Web3 Community Building | Superteam Germany |
| | Fast Stake Shift | Solana Beach |
| Spring 2024 | Digital Product Passport | Deloitte (pitch document, no detail page) |
| | Client Research | Solana Beach (project deck, no detail page) |

That is 19 projects over five semesters. Some public detail pages state an outcome in a sentence ("the team developed..."); none gives a measured result.

## Needs confirmation

| Item | Problem | Owner |
|---|---|---|
| Hackathon wins | The site says 20+. Other club material differs. Best fix: publish the list, then count it | Marketing |
| Countries, events organised | Marked unverified in `site.ts` | Marketing |
| TBC26 attendance and speakers | No official figure published. The home page says "150+ speakers" and the membership page "1,000+ attendees and 150+ speakers"; neither has a source. Do not reuse the 2025 numbers for 2026 | Legal & Finance, Marketing |
| Industry site dates | The industry site's timeline and iteration numbers contradict each other, Spring 2026 is still "current", and the applicants page shows April 2026 dates as upcoming. Fix the source before copying from it | Industry |
| Industry project outcomes | The public list has no measured results. Ask each team for one, and clear it with the partner | Industry |
| Research outputs and authors | Publish only submitted or accepted work the authors have cleared | Research |
| "Biggest", "largest" and "leading" claims | No source. They appear in the home headline, the home photo-wall text and the site description. Replace with evidence or remove | Marketing |
| Founding date and club timeline | Commented-out timeline in the code stops at 2024 | Board |
| Imprint representatives | Waiting on the register entry | Legal & Finance |
| Alumni destinations | Needs consent from each person | External Relations |

## Content gaps to fill

These are the pieces that would raise density most, in order:

1. One measured result and one photo or screenshot for each of the 19 public industry projects
2. The full hackathon list: event, year, project, placement, repository link
3. Three to five research entries: question, collaborator, status, output
4. Eight to twelve short member quotes with name, degree and what they did
5. An archive of past events with date, place and one photo each
