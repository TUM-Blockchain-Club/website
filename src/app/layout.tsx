import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/header";

import "./globals.css";
import { MenuLink } from "@/components/header/Header";
import { Footer } from "@/components/footer";
import { JoinDialog } from "@/components/join_dialog";
import Script from "next/script";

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
    default: "TUM Blockchain Club",
    template: "%s | TUM Blockchain Club",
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
    url: "https://industry.tum-blockchain.com",
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Web3 Talents",
    url: "https://www.web3-talents.com/",
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Conference",
    url: "https://conference.tum-blockchain.com",
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Hackathon",
    url: "https://hackathon.tum-blockchain.com/",
    buttonType: "secondary",
    target: "_blank"
  },
  {
    name: "Join Us",
    url: "/membership",
    buttonType: "primary"
  }
]

const analyticsSrc = process.env.NEXT_PUBLIC_ANALYTICS_SRC?.trim();

const joinApplicationUrl = "https://tally.so/r/Qo2WEk";
const applicationDeadline = new Date(2026, 10, 15, 23, 59, 59);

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
          <Script defer data-domain="tum-blockchain.com" src={analyticsSrc} strategy="afterInteractive" />
        )}
        <Header menuLinks={menuLinks} logo="/tbc-wordmark.png"/>
        <main className="text-foreground pb-24">
          {children}
        </main>
        <Footer/>

        <JoinDialog
          joinUrl={joinApplicationUrl}
          deadline={applicationDeadline}
        />
      </body>
    </html>
  );
}
