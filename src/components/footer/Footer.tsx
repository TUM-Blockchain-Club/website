import { Container } from "@/components/container";
import { forwardRef } from "react";
import { Social } from "@/components/social";
import { Button } from "@/components/button";
import { NewsletterSignup } from "@/components/newsletter-signup";
import {
  faDiscord,
  faGithub,
  faInstagram,
  faLinkedin,
  faMedium,
  faTelegram,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import Link from "next/link";
import classNames from "classnames";
import { ADDRESS, BRAND_NAME, LINKS, SOCIAL_LINKS, SocialPlatform } from "@/content/site";

const socialIcons: Record<SocialPlatform, IconDefinition> = {
  x: faXTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  discord: faDiscord,
  telegram: faTelegram,
  github: faGithub,
  youtube: faYoutube,
  medium: faMedium,
};

/** id of the footer newsletter form, e.g. for "Get notified" buttons. */
export const NEWSLETTER_ANCHOR_ID = "newsletter";

export type FooterElement = React.ComponentRef<"footer">;
export type FooterProps = React.ComponentPropsWithoutRef<"footer">;

export const Footer = forwardRef<FooterElement, FooterProps>((prop, ref) => {
  const { className, ...footerProps } = prop;
  return (
    <footer
      {...footerProps}
      className={classNames(className, "bg-accent px-4 pt-[2em]")}
      ref={ref}
    >
      <Container className="flex min-h-[calc(480px-2em)] flex-col justify-between gap-10 py-4 lg:min-h-[calc(360px-2em)]">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="flex flex-col gap-1">
            <span className="font-heading text-xl font-bold text-white md:text-3xl lg:text-5xl">
              {BRAND_NAME}{" "}
              <span title="eingetragener Verein" className="cursor-help">
                e.V.
              </span>
            </span>
            <p className="font-body leading-tight text-white">
              {ADDRESS.street} ({ADDRESS.careOf})
              <br />
              {ADDRESS.postcode} {ADDRESS.city}
              <br />
              {ADDRESS.country}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <Social
                  key={social.platform}
                  icon={socialIcons[social.platform]}
                  href={social.href}
                  title={social.label}
                />
              ))}
            </div>
          </div>
          <NewsletterSignup id={NEWSLETTER_ANCHOR_ID} className="w-full scroll-mt-32" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex gap-6 font-body text-white">
            <Button asChild buttonType="link">
              <Link href="/imprint">Imprint</Link>
            </Button>
            <Button asChild buttonType="link">
              <Link href={LINKS.privacyPolicy}>Privacy Policy</Link>
            </Button>
            <Button asChild buttonType="link">
              <Link href={LINKS.contactForm}>Contact</Link>
            </Button>
          </div>
          <div className="font-body text-sm text-white">
            Copyright {new Date().getFullYear()} by {BRAND_NAME}
          </div>
        </div>
      </Container>
    </footer>
  );
});
Footer.displayName = "Footer";
