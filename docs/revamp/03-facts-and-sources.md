# 3. Facts we can publish

Every fact here is already public on one of the club's own sites, read on 2026-12-21. Use the source given. Anything under "Needs confirmation" must not go on a page until the named owner confirms it.

## Confirmed by a public source

| Fact | Source |
|---|---|
| Registered non-profit (e.V.) and accredited TUM student club | `src/content/site.ts`, home page |
| Seven departments: External Relations, Industry, IT & Development, Legal & Finance, Marketing, Research, Web3 Talents | `src/content/site.ts` |
| Active member count | Computed from Supabase at build time. Never hard-code it |
| TBC26: 29 to 31 October 2026, House of Communication, Munich; Conference Day, Digital Assets Day curated by Bundesblock, two-day hackathon | conference26.tum-blockchain.com |
| TBC25: 1,200+ attendees, 125+ speakers, 57 talks, 12 panels, 4 workshops, 18 sponsors | conference26.tum-blockchain.com, "Last edition in numbers" |
| Past speakers include Justin Drake (Ethereum), Dr. Friederike Ernst (Gnosis), Benedikt Bünz (Espresso Systems), Paul Brody (EY), Patrick Hansen (Circle), Jordi Baylina (Zisk), Kostas Chalkias (Mysten Labs) | conference26.tum-blockchain.com |
| Hackathon 2026: EUR 12,000+ in prizes, USD 16,000 in audit credits, four tracks (BSV Association, Cardano, API3, TUM Blockchain Club) | hackathon.tum-blockchain.com |
| Hackathon 2026 winning projects per track, e.g. Hedgy, Kiko, CreatorPay, AfterLife | hackathon.tum-blockchain.com |
| Industry projects: 3 months, 2 to 4 students, 15 to 20 hours per week, start of semester, paid up to EUR 25 per hour | industry.tum-blockchain.com |
| Partner quotes from Bosch, WM Innovation Lab, Solana Beach and Deloitte | industry.tum-blockchain.com |
| Trading Challenge: online 1 to 21 March 2027, finale 3 April 2027 at TUM Audimax, two rankings (return, Sharpe ratio), virtual capital | trading.tum-blockchain.com |
| Web3 Talents: free, 20 weeks, 10 topics, online Wednesdays 18:00 Berlin time, peer teaching in teams of three | web3-talents.com |
| Web3 Talents participant quotes | web3-talents.com |
| Research collaborations with the TUM Institute for Network Architectures and Services (transaction privacy) and zkSecurity (zero-knowledge virtual machine for industrial control) | `src/content/site.ts` |
| Membership fee: EUR 20 per semester | `src/content/site.ts` |

Quotes are published on our sub-sites, but ask the person before moving a quote to the main site.

## Industry projects already public

Listed on industry.tum-blockchain.com/projects with a detail page each. This is enough for the first version of a project index without new writing.

| Semester | Projects |
|---|---|
| Spring 2026 (listed as current; needs a status update) | Blockchain Strategy, Prototyping and Security Foundations (Herita); Orbitport Platform Expansion (Space Computer); Web3 Loyalty Platform Enhancement |
| Fall 2025 | Enterprise Blockchain Research; Exchange and Broker Fee Comparison; Digital Currencies Research; ENVITED-X to Etherlink (BMW & ASC-S) |
| Spring 2025 | AI-Driven DAO Governance (StableLab); Mobile Blockchain Explorer (Solana); Crypto AI Agents Security; Automated Asset Monitoring; Blockchain Testing Infrastructure; Institutional Wallet Connectivity |
| Fall 2024 | Decentralized Marketplace (Bosch); DeFi Market Research (WM Datenservice); Web3 Community Building (Superteam Germany); Fast Stake Shift (Solana) |
| Spring 2024 | Digital Product Passport; Client Research (Solana Beach) |

That is 19 projects over five semesters. Name a partner only where its public project page already names it.

## Needs confirmation

| Item | Problem | Owner |
|---|---|---|
| Hackathon wins | The site says 20+. Other club material differs. Best fix: publish the list, then count it | Marketing |
| Countries, events organised | Marked unverified in `site.ts` | Marketing |
| TBC26 attendance | No official figure published. Do not reuse the 2025 number for 2026 | Legal & Finance, Marketing |
| Industry project outcomes | The public list has no measured results. Ask each team for one, and clear it with the partner | Industry |
| Research outputs and authors | Publish only submitted or accepted work the authors have cleared | Research |
| "Biggest" and "leading" claims | No source. Replace with evidence or remove | Marketing |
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
