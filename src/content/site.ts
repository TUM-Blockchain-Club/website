/**
 * Site content: every fact, number, link and label the pages show.
 * To update the site, edit this file; components read from it.
 *
 * Member counts are not stored here: they are computed from the member data
 * (see `fetchActiveMemberCount` in src/service/memberData.ts).
 */

import type { StaticImageData } from "next/image";

import atRestaurant1 from "@/images/family_photos/at_restaurant_1.png";
import ethBerlin from "@/images/family_photos/eth_berlin.jpeg";
import ethLondon from "@/images/family_photos/eth_london.jpeg";
import parisBlockchainWeek from "@/images/family_photos/paris_blockchain_week.jpeg";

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
  general: "info@tum-blockchain.com",
  partnerships: "sponsors@tum-blockchain.com",
  hackathon: "hackathon@tum-blockchain.com",
  tradingChallenge: "trading@tum-blockchain.com",
} as const;

export const LINKS = {
  partnerForm: "https://apply.tum-blockchain.com/partner",
  contactForm: "https://forms.tum-blockchain.com/contact",
  privacyPolicy: "https://drive.google.com/file/d/1TcXdGF5jARyVKreqJ4ht3Q2ICGOEuyPt/view",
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

/** The seven current departments, with the exact public names. */
export const DEPARTMENTS = [
  "External Affairs",
  "Industry",
  "IT & Development",
  "Legal & Finance",
  "Marketing",
  "Research",
  "Web3 Talents",
] as const;
export type DepartmentName = (typeof DEPARTMENTS)[number];

/** Old department names and short names still found in the member data. */
export const DEPARTMENT_ALIASES: Record<string, string> = {
  "External Relations": "External Affairs",
  "Ext. Relations": "Ext. Affairs",
};

export const MEMBERSHIP_FEE = "20 EUR per semester";

export type RecruitingStatus = "open" | "closed";

export interface Recruiting {
  status: RecruitingStatus;
  /** The intake applications are currently for, or closed for. */
  currentIntake: string;
  nextIntake: string;
  expectedOpen: string;
  /** Month applications usually open for the next intake. */
  usuallyOpens: string;
  /** Application form. Required when status is "open". */
  applyUrl: string | null;
  /** Shown in the join dialog countdown while open. */
  deadline: Date | null;
}

export const recruiting: Recruiting = {
  status: "closed",
  currentIntake: "winter semester 2026/27",
  nextIntake: "Summer semester 2027",
  expectedOpen: "April 2027",
  usuallyOpens: "April",
  applyUrl: null,
  deadline: null,
};

export const isRecruitingOpen = () => recruiting.status === "open" && Boolean(recruiting.applyUrl);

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
  "Kerem Eskici (Ext. Relations)",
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
  emailPartnerships: { label: "Email our partnerships team", href: `mailto:${CONTACT.partnerships}` },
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
  tbc26Panel: {
    src: "/images/2026/tbc26-panel.webp",
    alt: "Panelists discussing digital assets on stage at the TUM Blockchain Conference 2026",
    width: 1000,
    height: 1000,
  },
  tbc26HackathonBuilders: {
    src: "/images/2026/tbc26-hackathon-builders.webp",
    alt: "Builders working side by side on laptops at the TUM Blockchain Hackathon 2026",
    width: 1000,
    height: 1000,
  },
  tbc26Staircase: {
    src: "/images/2026/tbc26-staircase.webp",
    alt: "Attendees sitting on the venue staircase at the TUM Blockchain Conference 2026",
    width: 800,
    height: 800,
  },
  tbc26Venue: {
    src: "/images/2026/tbc26-venue.webp",
    alt: "House of Communication with its illuminated ceiling and the TUM Blockchain Conference 2026 banner",
    width: 800,
    height: 800,
  },
  tbc26HackathonStage: {
    src: "/images/2026/tbc26-hackathon-stage.webp",
    alt: "Participants celebrating on the hackathon stage at the TUM Blockchain Hackathon 2026",
    width: 800,
    height: 800,
  },
  newBatch: {
    src: "/images/2026/new-batch-ws2627.webp",
    alt: "New members of TUM Blockchain Club, winter semester 2026/27",
    width: 800,
    height: 533,
  },
  board: {
    src: "/images/2026/board-2026-27.webp",
    alt: "TUM Blockchain Club board 2026/27",
    width: 800,
    height: 533,
  },
  onboardingGroup: {
    src: "/images/2026/onboarding-ws2627-group.webp",
    alt: "TUM Blockchain Club members at the WiSe 2026/27 onboarding weekend",
    width: 2048,
    height: 819,
  },
  parisBlockchainWeek: {
    src: parisBlockchainWeek,
    alt: "Club members at Paris Blockchain Week",
  },
  ethBerlin: {
    src: ethBerlin,
    alt: "Club members at ETHBerlin",
  },
  ethLondon: {
    src: ethLondon,
    alt: "Club members at ETHLondon",
  },
  atRestaurant: {
    src: atRestaurant1,
    alt: "Club members having dinner together",
  },
} satisfies Record<string, SiteImage>;

/** "A Growing Family" collage, in display order (9 tiles). */
export const FAMILY_GALLERY: SiteImage[] = [
  PHOTOS.newBatch,
  PHOTOS.board,
  PHOTOS.tbc26Staircase,
  PHOTOS.tbc26Venue,
  PHOTOS.tbc26HackathonStage,
  PHOTOS.parisBlockchainWeek,
  PHOTOS.ethBerlin,
  PHOTOS.ethLondon,
  PHOTOS.atRestaurant,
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
    image: PHOTOS.tbc26Panel.src,
  },
  {
    title: "Hackathon",
    text: "We host our own: the TUM Blockchain Hackathon 2026 brought builders to the conference floor for two days, with EUR 12,000+ in prizes and USD 16,000 in audit credits across four tracks. Our members also compete at hackathons across Europe.",
    link: { label: "See the winners", href: LINKS.hackathon },
    image: PHOTOS.tbc26HackathonBuilders.src,
  },
  {
    title: "Trading Challenge 2027",
    text: "A worldwide mock trading competition. Trade virtual capital from 1 to 21 March 2027 and compete on two leaderboards, highest return and best Sharpe ratio. Finalists present their strategies at the TUM Audimax on 3 April 2027.",
    link: { label: "Learn more", href: LINKS.tradingChallenge },
    // trading.tum-blockchain.com has no og:image yet; waiting for an image from Kerem.
    image: null,
  },
  {
    title: "Industry Projects",
    text: "Every semester, student teams work on 3-month Web3 projects with partners such as Bosch, Deloitte, PwC, Munich Re and Börse Stuttgart.",
    link: { label: "For companies", href: LINKS.industry },
    image: "/industry_kickoff.jpg",
  },
  {
    title: "Blockchain Fundamentals",
    text: "Web3 Talents, our free peer-led program: 20 weeks, 10 topics from Bitcoin to DeFi, weekly expert lectures, open to everyone.",
    link: { label: "Web3 Talents", href: LINKS.web3Talents },
    image: "/bootcamp.jpg",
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

export const PARTNERS_CAPTION =
  "Sponsors and partners of the TUM Blockchain Conference 2025 and 2026, the TUM Blockchain Hackathon and our Industry Projects.";

/** Row 1: best-known names first. */
export const PARTNERS_ROW_1: Partner[] = [
  partner("Bosch", "https://www.bosch.com", "bosch.svg", 258, 56),
  partner("Deloitte", "https://www.deloitte.com", "deloitte.svg", 254, 56),
  partner("PwC", "https://www.pwc.com", "pwc.svg", 360, 180, 1.3),
  partner("Munich Re", "https://www.munichre.com", "munich-re.svg", 151, 36),
  partner("Roland Berger", "https://www.rolandberger.com", "roland-berger.svg", 131, 62),
  partner("Börse Stuttgart", "https://www.boerse-stuttgart.de", "boerse-stuttgart.svg", 169, 44),
  partner("Crypto Finance (Deutsche Börse Group)", "https://www.crypto-finance.com", "crypto-finance.png", 449, 112),
  partner("Ledger", "https://www.ledger.com", "ledger.png", 335, 112),
  partner("Bitvavo", "https://bitvavo.com", "bitvavo.svg", 318, 50),
  partner("Ethereum Foundation ESP", "https://esp.ethereum.foundation", "ethereum-esp.png", 265, 112),
  partner("Base", "https://www.base.org", "base.png", 441, 112),
  partner("Cardano", "https://cardano.org", "cardano.png", 554, 112),
  partner("Parity", "https://www.parity.io", "parity.svg", 315, 80),
  partner("Polkadot", "https://polkadot.com", "polkadot.png", 523, 112),
  partner("Solana", "https://solana.com", "solana.png", 399, 61),
  partner("Gnosis", "https://www.gnosis.io", "gnosis.png", 502, 112),
  partner("Giesecke+Devrient", "https://www.gi-de.com", "giesecke-devrient.png", 160, 112, 1.5),
  partner("Staking Facilities", "https://stakingfacilities.com", "staking-facilities.svg", 155, 44),
];

export const PARTNERS_ROW_2: Partner[] = [
  partner("BSV Association", "https://bsvassociation.org", "bsv-association.png", 1200, 81),
  partner("Celsion Bank", "https://celsion-bank.com", "celsion-bank.svg", 276, 32),
  partner("Talos", "https://www.talos.com", "talos.png", 800, 112),
  partner("Fnality", "https://fnality.com", "fnality.svg", 504, 161),
  partner("Tangany", "https://tangany.com", "tangany.png", 617, 112),
  partner("Neodyme", "https://neodyme.io", "neodyme.svg", 851, 745, 1.5),
  partner("softstack", "https://softstack.io", "softstack.svg", 383, 63),
  partner("API3", "https://api3.org", "api3.png", 378, 112),
  partner("Cake Wallet", "https://cakewallet.com", "cake-wallet.svg", 1200, 300),
  partner("Adevar Labs", "https://adevarlabs.com", "adevar-labs.png", 394, 112),
  partner("NYALA", "https://www.nyala.de", "nyala.svg", 537, 752, 1.5),
  partner("tokenforge", "https://tokenforge.io", "tokenforge.svg", 2700, 524),
  partner("Concedus", "https://concedus.com", "concedus.svg", 1201, 215),
  partner("Crystal Intelligence", "https://crystalintelligence.com", "crystal-intelligence.png", 443, 112),
  partner("IOTA", "https://www.iota.org", "iota.png", 430, 112),
  partner("XRPL Commons", "https://www.xrpl-commons.org", "xrpl-commons.png", 504, 112),
  partner("Arcium", "https://www.arcium.com", "arcium.png", 668, 112),
  partner("fetch.ai", "https://fetch.ai", "fetch-ai.png", 290, 112),
  partner("Zircuit", "https://zircuit.com", "zircuit.png", 428, 112),
  partner("SpaceComputer", "https://www.spacecomputer.io", "spacecomputer.svg", 1746, 209),
  partner("Filecoin", "https://filecoin.io", "filecoin.png", 377, 112),
  partner("Hauck Aufhäuser", "https://www.hal-privatbank.com", "hauck-aufhaeuser.svg", 439, 192, 1.6),
  partner("WM Datenservice", "https://www.wmdaten.de", "wm-datenservice.svg", 122, 29),
  partner("StableLab", "https://www.stablelab.xyz", "stablelab.svg", 9223, 795),
  partner("DG nexolution", "https://www.dg-nexolution.de", "dg-nexolution.svg", 213, 25),
  partner("Superteam Germany", "https://de.superteam.fun", "superteam-germany.svg", 269, 56),
  partner("TUM Venture Labs", "https://venturelabs.tum.de", "tum-venture-labs.png", 389, 77),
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
    image: null,
  },
];

export const RECENT_EVENTS: ClubEvent[] = [
  {
    title: "TUM Blockchain Conference 2026",
    when: "29 to 31 October 2026 · House of Communication, Munich",
    href: LINKS.conference,
    linkLabel: "Visit TBC26",
    image: PHOTOS.tbc26Staircase,
  },
  {
    title: "TUM Blockchain Hackathon 2026",
    when: "30 to 31 October 2026 · Winners and photos",
    href: LINKS.hackathon,
    linkLabel: "See the winners",
    image: PHOTOS.tbc26HackathonStage,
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
