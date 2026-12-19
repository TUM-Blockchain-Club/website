import classNames from "classnames";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { socialIcons } from "@/components/social/icons";
import { SOCIAL_LINKS, type SocialPlatform } from "@/content/site";

const iconSizes = {
  sm: "h-9 w-9 text-base",
  md: "h-10 w-10 text-lg",
  lg: "h-11 w-11 text-lg",
  xl: "h-12 w-12 text-lg",
};

export interface FollowLinksProps {
  /** Platforms from SOCIAL_LINKS, in display order. */
  platforms: SocialPlatform[];
  size?: keyof typeof iconSizes;
  /** Outlined squares like the CTA buttons, or bare icons. */
  bordered?: boolean;
  /** Visible text before the icons, e.g. "Follow us". */
  label?: string;
  className?: string;
}

/** "Follow us" icon links to the club's social accounts. */
export const FollowLinks = ({ platforms, size = "lg", bordered = true, label, className }: FollowLinksProps) => {
  const links = platforms
    .map((platform) => SOCIAL_LINKS.find((link) => link.platform === platform))
    .filter((link) => link !== undefined);

  return (
    <div className={classNames("flex items-center justify-center gap-3", className)}>
      {label && <span className="font-body text-sm text-white/70">{label}</span>}
      <ul className={classNames("flex items-center", bordered ? "gap-3" : "gap-1")} aria-label={label ?? "Follow us"}>
        {links.map((link) => (
          <li key={link.platform}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${link.label}`}
              title={`Follow us on ${link.label}`}
              className={classNames(
                "flex items-center justify-center text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                iconSizes[size],
                bordered
                  ? "border border-white/50 hover:border-white hover:bg-white/10"
                  : "text-white/75 hover:bg-white/10 hover:text-white",
              )}
            >
              <FontAwesomeIcon icon={socialIcons[link.platform]} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
