/**
 * Site content: every fact, number, link and label the pages show.
 * To update the site, edit this file; components read from it.
 *
 * Member counts are not stored here: they are computed from the member data
 * (see `fetchActiveMemberCount` in src/service/memberData.ts).
 */

import type { StaticImageData } from "next/image";

/* -------------------------------------------------------------------------- */
/* Brand                                                                      */
/* -------------------------------------------------------------------------- */

/** Display name. A rename is under board discussion: change it here only. */
export const BRAND_NAME = "TUM Blockchain Club";
/** Registered legal name. */
export const LEGAL_NAME = `${BRAND_NAME} e.V.`;

export const ADDRESS = {
  street: "Arcisstraße 21",
  careOf: "c/o AStA",
  postcode: "80333",
  city: "Munich",
  country: "Germany",
} as const;

/* -------------------------------------------------------------------------- */
/* Contact and links                                                          */
/* -------------------------------------------------------------------------- */

export const CONTACT = {
  privacy: "legalfinance@tum-blockchain.com",
  general: "info@tum-blockchain.com",
  partnerships: "sponsors@tum-blockchain.com",
  hackathon: "hackathon@tum-blockchain.com",
  tradingChallenge: "trading@tum-blockchain.com",
  recruiting: "recruiting@tum-blockchain.com",
} as const;

/** Legal page facts. Change the date whenever the privacy policy text changes. */
export const LEGAL = {
  privacyPolicyUpdated: "December 2026",
} as const;

export const LINKS = {
  partnerForm: "https://apply.tum-blockchain.com/partner",
  contactForm: "https://forms.tum-blockchain.com/contact",
  privacyPolicy: "/privacy-policy",
  turnstilePrivacy: "https://www.cloudflare.com/turnstile-privacy-policy/",
  tallyPrivacy: "https://tally.so/help/privacy-policy",
  mailgunPrivacy: "https://www.mailgun.com/legal/privacy-policy/",
  /** Bavarian State Office for Data Protection Supervision, the club's supervisory authority. */
  supervisoryAuthority: "https://www.lda.bayern.de/",
  youtubeVideos: "https://www.youtube.com/@TUMBlockchainClub/videos",
  /** Always points at the current edition (redirects to conference26 today). */
  conferenceHome: "https://conference.tum-blockchain.com",
  conference: "https://conference26.tum-blockchain.com",
  conference25: "https://conference25.tum-blockchain.com",
  hackathon: "https://hackathon.tum-blockchain.com",
  tradingChallenge: "https://trading.tum-blockchain.com",
  industry: "https://industry.tum-blockchain.com",
  web3Talents: "https://www.web3-talents.com",
  devconFragmentationHub: "https://forum.devcon.org/t/devcon-8-india-fragmentation-hub/8951/1",
} as const;

export type SocialPlatform =
  | "x"
  | "instagram"
  | "linkedin"
  | "discord"
  | "telegram"
  | "github"
  | "youtube"
  | "medium";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "x", label: "X (Twitter)", href: "https://twitter.com/tbc_munich" },
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/tumblockchain/" },
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/tum-blockchain-club/" },
  { platform: "discord", label: "Discord", href: "https://discord.gg/7V7KG8SESF" },
  // Needs confirmation (Marketing): hackathon.tum-blockchain.com uses
  // https://t.me/+mY6aLKS8OnlhZjJk. Keep this one until Marketing decides.
  { platform: "telegram", label: "Telegram", href: "https://t.me/+6SMYu7pub0E1MGUy" },
  { platform: "github", label: "GitHub", href: "https://github.com/TUM-Blockchain-Club" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@TUMBlockchainClub/videos" },
  { platform: "medium", label: "Medium", href: "https://medium.com/@tumblockchainclub" },
];

/* -------------------------------------------------------------------------- */
/* Club                                                                       */
/* -------------------------------------------------------------------------- */

export const EXTERNAL_RELATIONS = "External Relations";

/** The seven current departments, with the exact public names. */
export const DEPARTMENTS = [
  EXTERNAL_RELATIONS,
  "Industry",
  "IT & Development",
  "Legal & Finance",
  "Marketing",
  "Research",
  "Web3 Talents",
] as const;
export type DepartmentName = (typeof DEPARTMENTS)[number];

/**
 * Department descriptions maintained by the website. They take precedence over
 * cms_departments.description, which is outdated or empty for these departments.
 * Departments not listed here use the database text.
 */
export const DEPARTMENT_DESCRIPTIONS: Partial<Record<DepartmentName, string>> = {
  [EXTERNAL_RELATIONS]:
    "The External Relations department expands and maintains the club's network through outreach and partnership development. This includes engaging with university clubs, securing and maintaining partnerships with companies and Web3 startups, exploring new collaboration opportunities and fundraising for the TUM Blockchain Conference. The department also runs the TBC Trading Challenge, a worldwide mock trading competition. We are blockchain agnostic and look for long-term partnerships that fit the club's mission to advance the student blockchain ecosystem.",
  "IT & Development":
    "The IT & Development department builds and runs the club's platforms and infrastructure: the website, the membership platform and access management, and this term the platform for the TBC Trading Challenge. The department also runs technical workshops on Ethereum and the EVM. Join us if you want to build and run software that the whole club uses.",
  // Source: Research recruiting brief in Notion (March 2026). Confirm with the Research lead.
  Research:
    "The Research department connects students with academic and industry research. In part-time collaborations with universities, research institutes and companies, small teams of mostly master's students work on open research problems with the goal of publishing an academic paper. Current collaborations cover cryptography and distributed systems: with the Institute for Network Architectures and Services on a protocol that keeps blockchain transactions private until they are included in a block, and with zkSecurity on a zero-knowledge virtual machine for industrial control systems. New collaborations in quantitative and decentralized finance are being set up. Members are trained before they join a collaboration and are mentored by the external partners and by researchers in the club.",
};

export const MEMBERSHIP_FEE = "20 EUR per semester";

/* -------------------------------------------------------------------------- */
/* Recruiting                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Recruiting dates come from the membership platform (view
 * `recruiting_public_cycle`, read by src/service/recruiting.ts). This object
 * is only the fallback when the platform cannot be reached or has no cycle:
 * the site then shows applications as closed with the next intake below.
 */
export interface RecruitingFallback {
  /** The intake applications were last open for. */
  currentIntake: string;
  nextIntake: string;
  /** Month applications usually open for the next intake. */
  usuallyOpens: string;
}

export const recruiting: RecruitingFallback = {
  currentIntake: "winter semester 2026/27",
  nextIntake: "Summer semester 2027",
  usuallyOpens: "April",
};

/**
 * Month applications usually open, per semester type. Used for the
 * "next intake" line after a cycle from the platform has closed.
 * Winter: needs confirmation (Board); the 2026/27 deadline was 15 November.
 */
export const RECRUITING_USUALLY_OPENS = {
  summer: "April",
  winter: "October",
} as const;

/** The application form on this site. */
export const APPLY_PATH = "/membership/apply";

export const TUM_RANKING =
  "TUM ranks 25th worldwide in the QS World University Rankings 2027 and is the highest-ranked university in the European Union.";

/** Needs confirmation (Marketing): not verifiable from club records. */
export const COMMUNITY_STATS = [
  { value: "20+", label: "Hackathon Wins" },
  { value: "15+", label: "Countries Traveled" },
  { value: "50+", label: "Events Organized" },
];

/**
 * Imprint representatives. Blocked on Legal & Finance: this is still the
 * 2025/26 board until the register entry for 2026/27 is done.
 */
export const IMPRINT_REPRESENTATIVES = [
  "Amelie Leininger (Marketing)",
  "Damian Mayr (Web3 Talents)",
  "Nikolas Hack (IT & Dev)",
  "Felix Rihacek (Industry)",
  "Kerem Eskici (External Relations)",
  "Ivan von Greiff (Research)",
  "Rami Ezzeddine (Legal & Fin.)",
];

/* -------------------------------------------------------------------------- */
/* Calls to action                                                            */
/* -------------------------------------------------------------------------- */

export interface CtaLink {
  label: string;
  href: string;
}

export const CTA = {
  join: { label: "Join us", href: "/membership" },
  becomePartner: { label: "Become a partner", href: LINKS.partnerForm },
  meetTheTeam: { label: "Meet the team", href: "/about#team" },
  howToJoin: { label: "How to join", href: "/membership" },
  /** Replaces `join` while applications are open (see `joinCta`). */
  apply: { label: "Apply now", href: APPLY_PATH },
} satisfies Record<string, CtaLink>;

/* -------------------------------------------------------------------------- */
/* Images                                                                     */
/* -------------------------------------------------------------------------- */

export interface SiteImage {
  src: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
}

export const PHOTOS = {
  teamBanner: {
    src: "/images/shared/team-banner.webp",
    alt: `${BRAND_NAME} team on stage at the TUM Blockchain Conference 2026`,
    width: 2560,
    height: 991,
  },
  conferenceTab: {
    src: "/images/home/tab-conference.webp",
    alt: "A full audience on the main floor and staircase at the TUM Blockchain Conference 2026",
    width: 2400,
    height: 1602,
  },
  hackathonTab: {
    src: "/images/home/tab-hackathon.webp",
    alt: "A participant building on his laptop at the TUM Blockchain Hackathon 2026",
    width: 2400,
    height: 1799,
  },
  tradingChallenge: {
    src: "/images/shared/trading-challenge.webp",
    alt: "Illustration of a rising candlestick chart in the TBC Trading Challenge colors",
    width: 2000,
    height: 1250,
  },
  eventCardTbc26: {
    src: "/images/events/card-tbc26.webp",
    alt: "Attendees sitting on the venue staircase at the TUM Blockchain Conference 2026",
    width: 1600,
    height: 1066,
  },
  eventCardHackathon2026: {
    src: "/images/events/card-hackathon-2026.webp",
    alt: "Participants celebrating on the hackathon stage at the TUM Blockchain Hackathon 2026",
    width: 1600,
    height: 1068,
  },
  membershipGroup: {
    src: "/images/membership/group-photo.webp",
    alt: "TUM Blockchain Club members at the WiSe 2026/27 onboarding weekend",
    width: 2560,
    height: 1169,
  },
} satisfies Record<string, SiteImage>;

const wall = (file: string, alt: string, width: number, height: number): SiteImage => ({
  src: `/images/wall/${file}.webp`,
  alt,
  width,
  height,
});

/** "A Growing Family" photo wall: trips, hackathons and club moments. Two rows, in display order. */
export const PHOTO_WALL: SiteImage[][] = [
  [
    wall("solana-summit-india", "Club members at Solana Summit India", 1600, 1200),
    wall("crypto-assets-frankfurt", "Club members at the Crypto Assets Conference in Frankfurt am Main", 960, 1200),
    wall("ethglobal-prague", "Club members in the ETHGlobal Prague photo booth", 1800, 1200),
    wall("singapore-skyline", "Club members with the Singapore skyline behind them", 1600, 1200),
    wall("ethberlin", "Club members at ETHBerlin", 1024, 768),
    wall("club-hike", "Club members on a mountain hike during a club trip", 960, 1200),
    wall("tbc24-team", "The TUM Blockchain Conference 2024 team on stage at the Deutsches Museum", 1800, 1200),
    wall("paris-blockchain-week", "Club members in front of the Eiffel Tower at Paris Blockchain Week", 1008, 780),
  ],
  [
    wall("ethprague-smetana-hall", "Club members on stage in Smetana Hall at ETHPrague", 1600, 1200),
    wall("cannes", "Club members on an evening out in Cannes", 960, 1200),
    wall("onboarding-sose25", "Club members at the summer 2025 onboarding weekend in the Alps", 1600, 1200),
    wall("solana-community", "Club members at a Solana community event", 1600, 1200),
    wall("blocksprint", "Participants and partners at the TUM Blockchain Club Blocksprint", 1602, 1200),
    wall("event-backdrop", "Club members in front of an event backdrop", 1600, 1200),
    wall("ethlondon", "Club members by the Thames at ETHLondon", 1600, 1200),
    wall("0xcastle", "Hackers and club members at the 0xCastle hacker house", 1024, 768),
    wall("ethprague", "Club members in Prague for ETHPrague", 1600, 1200),
  ],
];

/* -------------------------------------------------------------------------- */
/* Homepage                                                                   */
/* -------------------------------------------------------------------------- */

export interface VisionTab {
  title: string;
  text: string;
  link: CtaLink;
  image: string | null;
}

export const VISION_TABS: VisionTab[] = [
  {
    title: "TUM Blockchain Conference",
    text: "Our flagship conference. TBC26 (29 to 31 October 2026, House of Communication, Munich) combined a Conference Day, a Digital Assets Day curated by Bundesblock and a two-day hackathon, with 150+ speakers.",
    link: { label: "Visit TBC26", href: LINKS.conference },
    image: PHOTOS.conferenceTab.src,
  },
  {
    title: "Hackathon",
    text: "We host our own: the TUM Blockchain Hackathon 2026 brought builders to the conference floor for two days, with EUR 12,000+ in prizes and USD 16,000 in audit credits across four tracks. Our members also compete at hackathons across Europe.",
    link: { label: "See the winners", href: LINKS.hackathon },
    image: PHOTOS.hackathonTab.src,
  },
  {
    title: "Trading Challenge 2027",
    text: "A worldwide mock trading competition. Trade virtual capital from 1 to 21 March 2027 and compete on two leaderboards, highest return and best Sharpe ratio. Finalists present their strategies at the TUM Audimax on 3 April 2027.",
    link: { label: "Learn more", href: LINKS.tradingChallenge },
    image: PHOTOS.tradingChallenge.src,
  },
  {
    title: "Industry Projects",
    text: "Every semester, student teams work on 3-month Web3 projects with partners such as Bosch, Deloitte, PwC, Munich Re and Börse Stuttgart.",
    link: { label: "For companies", href: LINKS.industry },
    image: "/images/home/tab-industry-projects.webp",
  },
  {
    title: "Blockchain Fundamentals",
    text: "Web3 Talents, our free peer-led program: 20 weeks, 10 topics from Bitcoin to DeFi, weekly expert lectures, open to everyone.",
    link: { label: "Web3 Talents", href: LINKS.web3Talents },
    image: "/images/home/tab-blockchain-fundamentals.webp",
  },
];

/* -------------------------------------------------------------------------- */
/* Partners                                                                   */
/* -------------------------------------------------------------------------- */

export interface Partner {
  name: string;
  href: string;
  /** scale: display height relative to the other logos, for compact or square marks. */
  logo: { src: string; width: number; height: number; scale?: number };
}

const partner = (
  name: string,
  href: string,
  file: string,
  width: number,
  height: number,
  scale?: number,
): Partner => ({
  name,
  href,
  logo: { src: `/images/partners/${file}`, width, height, scale },
});

/** Homepage logo grid: ten of our best-known partners, two rows of five. */
export const FEATURED_PARTNERS: Partner[] = [
  partner("Bosch", "https://www.bosch.com", "bosch.svg", 258, 56),
  partner("Deloitte", "https://www.deloitte.com", "deloitte.svg", 254, 56),
  partner("PwC", "https://www.pwc.com", "pwc.svg", 360, 180),
  partner("Munich Re", "https://www.munichre.com", "munich-re.svg", 151, 36, 1.25),
  partner("Roland Berger", "https://www.rolandberger.com", "roland-berger.svg", 131, 62, 1.35),
  partner("Börse Stuttgart", "https://www.boerse-stuttgart.de", "boerse-stuttgart.svg", 169, 44, 1.2),
  partner("Ledger", "https://www.ledger.com", "ledger.png", 335, 112),
  partner("Base", "https://www.base.org", "base.png", 441, 112),
  partner("Solana", "https://solana.com", "solana.png", 399, 61),
  partner("Polkadot", "https://polkadot.com", "polkadot.png", 523, 112),
];

/* -------------------------------------------------------------------------- */
/* Events                                                                     */
/* -------------------------------------------------------------------------- */

export interface ClubEvent {
  title: string;
  when: string;
  description?: string;
  href: string;
  linkLabel: string;
  image: SiteImage | null;
}

export const UPCOMING_EVENTS: ClubEvent[] = [
  {
    title: "TBC Trading Challenge 2027",
    when: "Online trading 1 to 21 March 2027 · Finale 3 April 2027, TUM Audimax",
    description:
      "A worldwide mock trading competition with virtual capital and two leaderboards: highest return and best Sharpe ratio. Registration is not open yet.",
    href: LINKS.tradingChallenge,
    linkLabel: "Learn more",
    image: PHOTOS.tradingChallenge,
  },
];

export const RECENT_EVENTS: ClubEvent[] = [
  {
    title: "TUM Blockchain Conference 2026",
    when: "29 to 31 October 2026 · House of Communication, Munich",
    href: LINKS.conference,
    linkLabel: "Visit TBC26",
    image: PHOTOS.eventCardTbc26,
  },
  {
    title: "TUM Blockchain Hackathon 2026",
    when: "30 to 31 October 2026 · Winners and photos",
    href: LINKS.hackathon,
    linkLabel: "See the winners",
    image: PHOTOS.eventCardHackathon2026,
  },
  {
    title: "Fragmentation Hub at Devcon 8",
    when: "November 2026 · Mumbai, co-hosted with ETHPrague",
    href: LINKS.devconFragmentationHub,
    linkLabel: "Read on the Devcon forum",
    image: null,
  },
  {
    title: "TUM Blockchain Conference 2025",
    when: "11 to 12 September 2025 · House of Communication, Munich",
    href: LINKS.conference25,
    linkLabel: "Visit TBC25",
    image: null,
  },
];
