import classNames from "classnames";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CtaButton } from "@/components/cta_pair";
import { NewsletterInline } from "@/components/newsletter";
import { socialIcons } from "@/components/social/icons";
import { SOCIAL_LINKS, type CtaLink, type SocialPlatform } from "@/content/site";

export interface FollowLinksProps {
  /** Platforms from SOCIAL_LINKS, in display order. */
  platforms: SocialPlatform[];
  /** Visible text before the icons. */
  label?: string;
  className?: string;
}

/** A quiet "Follow us" line of social icon links. */
export const FollowLinks = ({ platforms, label = "Follow us", className }: FollowLinksProps) => {
  const links = platforms
    .map((platform) => SOCIAL_LINKS.find((link) => link.platform === platform))
    .filter((link) => link !== undefined);

  return (
    <div className={classNames("flex items-center justify-center gap-3", className)}>
      <span className="font-body text-sm text-white/70">{label}</span>
      <ul className="flex items-center gap-1" aria-label={label}>
        {links.map((link) => (
          <li key={link.platform}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${link.label}`}
              title={`Follow us on ${link.label}`}
              className="flex h-9 w-9 items-center justify-center text-base text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FontAwesomeIcon icon={socialIcons[link.platform]} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export interface HeroCtaProps {
  primary: CtaLink;
  /** Platforms from SOCIAL_LINKS shown on the "Follow us" line. */
  socials: SocialPlatform[];
  className?: string;
}

/**
 * Homepage hero calls to action: a solid button and the newsletter email box
 * in one 48 px row, with a "Follow us" line under it. Stacked on small screens.
 */
export const HeroCta = ({ primary, socials, className }: HeroCtaProps) => (
  <div className={classNames("flex flex-col gap-5", className)}>
    <div className="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-center lg:justify-start">
      <CtaButton link={primary} buttonType="cta" className="min-h-12 px-6" />
      <NewsletterInline className="sm:w-96" />
    </div>
    <FollowLinks platforms={socials} className="lg:justify-start" />
  </div>
);
