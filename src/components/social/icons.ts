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
import type { SocialPlatform } from "@/content/site";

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
};
