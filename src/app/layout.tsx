import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/header";

import "./globals.css";
import type { MenuLink } from "@/components/header";
import { Footer } from "@/components/footer";
import { JoinDialog } from "@/components/join-dialog";
import Script from "next/script";
import { BRAND_NAME, CTA, LINKS, SITE_DOMAIN, isRecruitingOpen, recruiting } from "@/content/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin-ext"],
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin-ext"],
})

export const metadata: Metadata = {
  title: {
    default: BRAND_NAME,
    template: `%s | ${BRAND_NAME}`,
  },
  description: "The largest student-led blockchain club in Germany.",
  keywords: ["TUM", "Blockchain"],
};

const menuLinks : MenuLink[] = [
  {
    name: "About",
    url: "/about",
    buttonType: "secondary"
  },
  {
    name: "Membership",
    url: "/membership",
    buttonType: "secondary"
  },
  {
    name: "Events",
    url: "/events",
    buttonType: "secondary"
  },
  {
    name: "Industry",
    url: LINKS.industry,
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Web3 Talents",
    url: LINKS.web3Talents,
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Conference",
    url: LINKS.conferenceHome,
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Trading Challenge",
    url: LINKS.tradingChallenge,
    buttonType: "glow",
    target: "_blank"
  },
  {
    name: "Join Us",
    url: CTA.join.href,
    buttonType: "primary"
  }
]

const analyticsSrc = process.env.NEXT_PUBLIC_ANALYTICS_SRC?.trim();


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-mode="dark" className={`${manrope.variable} ${inter.variable} antialiased bg-background overflow-x-hidden max-w-screen`}>
      <body>
        {/* Analytics is off unless NEXT_PUBLIC_ANALYTICS_SRC points at a script. */}
        {analyticsSrc && (
          <Script defer data-domain={SITE_DOMAIN} src={analyticsSrc} strategy="afterInteractive" />
        )}
        <Header menuLinks={menuLinks} logo="/images/brand/tbc-wordmark.png"/>
        <main className="text-foreground pb-24">
          {children}
        </main>
        <Footer/>

        {/* The application pop-up only appears while recruiting is open. */}
        {isRecruitingOpen() && (
          <JoinDialog
            joinUrl={recruiting.applyUrl ?? CTA.join.href}
            deadline={recruiting.deadline ?? undefined}
          />
        )}
      </body>
    </html>
  );
}
