import classNames from "classnames";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CtaButton } from "@/components/cta_pair";
import { NewsletterInline } from "@/components/newsletter";
import { socialIcons } from "@/components/social/icons";
import { SOCIAL_LINKS, type CtaLink, type SocialPlatform } from "@/content/site";

export interface HeroCtaProps {
  primary: CtaLink;
  /** Platforms from SOCIAL_LINKS shown as "follow us" icons. */
  socials: SocialPlatform[];
  className?: string;
}

/**
 * Homepage hero calls to action: a solid button, the newsletter email box and
 * follow-us icons in one row, bottom-aligned; stacked full-width on small screens.
 */
export const HeroCta = ({ primary, socials, className }: HeroCtaProps) => {
  const links = SOCIAL_LINKS.filter((link) => socials.includes(link.platform));

  return (
    <div
      className={classNames(
        "flex w-full flex-col items-stretch gap-6 sm:w-auto sm:flex-row sm:flex-wrap sm:items-end sm:justify-center lg:justify-start",
        className,
      )}
    >
      <CtaButton link={primary} buttonType="cta" />
      <NewsletterInline className="sm:w-80" />
      <ul className="flex items-center justify-center gap-3" aria-label="Follow us">
        {links.map((link) => (
          <li key={link.platform}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${link.label}`}
              title={`Follow us on ${link.label}`}
              className="flex h-11 w-11 items-center justify-center border border-white/50 text-lg text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FontAwesomeIcon icon={socialIcons[link.platform]} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
