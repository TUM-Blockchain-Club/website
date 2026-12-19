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
import type { IconDefinition, IconName } from "@fortawesome/fontawesome-svg-core";
import type { SocialPlatform } from "@/content/site";

/**
 * Luma's star mark, as Luma serves it on luma.com (FontAwesome has no Luma
 * icon). Wrapped as an IconDefinition so FontAwesomeIcon renders it like the rest.
 */
const faLuma: IconDefinition = {
  prefix: "fab",
  iconName: "luma" as IconName,
  icon: [
    133,
    134,
    [],
    "",
    "M133 67C96.282 67 66.5 36.994 66.5 0c0 36.994-29.782 67-66.5 67 36.718 0 66.5 30.006 66.5 67 0-36.994 29.782-67 66.5-67",
  ],
};

/** Brand icon for each platform in SOCIAL_LINKS. */
export const socialIcons: Record<SocialPlatform, IconDefinition> = {
  x: faXTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  discord: faDiscord,
  telegram: faTelegram,
  github: faGithub,
  youtube: faYoutube,
  medium: faMedium,
  luma: faLuma,
};
