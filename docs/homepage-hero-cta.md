# Homepage Hero Call to Action

The homepage hero reads "Germany's Leading Blockchain Student Initiative" with no subtitle. Below it, `HeroCta` (`src/components/hero_cta/`) shows one row, bottom-aligned and stacked on small screens:

1. **Get in touch** (`CTA.getInTouch`): solid `cta` button to the partnership form (`LINKS.partnerForm`).
2. **Register for our newsletter** (`NewsletterInline`): an email box with an arrow submit button, in the square outlined style of the CTA buttons. It uses the same double opt-in flow as the footer form (`useNewsletterSignup`, `POST /api/newsletter`) with `source: "website-hero"`. Status and error messages appear under the box without moving the row.
3. **Follow icons**: the platforms in `HERO_SOCIALS` (X, Instagram and LinkedIn), taken from `SOCIAL_LINKS`.

The layout is adapted from a shadcn "footer-01" newsletter block. The site has no shadcn setup (`components/ui`, `lib/utils`), so the block was rebuilt with existing parts (FontAwesome brand icons, `CtaButton`, Tailwind theme colors) rather than adding that scaffolding.

Brand icons for every platform are mapped in `src/components/social/icons.ts`, shared with the footer.
