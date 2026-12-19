# Homepage Hero Call to Action

The homepage hero reads "Germany's Leading Blockchain Student Initiative" (72 px on desktop, tight tracking) with the club subtitle under it. Below that, `HeroCta` (`src/components/hero_cta/`) shows, stacked on small screens:

1. A 48 px row:
   - **Get in touch** (`CTA.getInTouch`): solid `cta` button to the partnership form (`LINKS.partnerForm`).
   - **Newsletter** (`NewsletterInline`): one email box whose placeholder reads "Register for our newsletter", with an arrow submit button, in the square outlined style of the CTA buttons. It uses the same double opt-in flow as the footer form (`useNewsletterSignup`, `POST /api/newsletter`) with `source: "website-hero"`. Status and error messages appear under the box without moving the row.
2. A quiet **Follow us** line (`FollowLinks`) with the platforms in `HERO_SOCIALS` (X, Instagram and LinkedIn), taken from `SOCIAL_LINKS`.

The layout was adapted from a shadcn "footer-01" newsletter block and chosen from five previewed variants. The site has no shadcn setup (`components/ui`, `lib/utils`), so it is built from existing parts (FontAwesome brand icons, `CtaButton`, Tailwind theme colors) rather than adding that scaffolding.

Brand icons for every platform are mapped in `src/components/social/icons.ts`, shared with the footer.
