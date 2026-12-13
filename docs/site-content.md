# Site Content

Facts, numbers, links and labels the pages show live in one typed module: `src/content/site.ts`. To update the site, edit that file; components read from it.

- **Brand:** `BRAND_NAME` (display) and `LEGAL_NAME` (`… e.V.`). A rename is a one-line change there.
- **Recruiting:** dates come from the membership platform (`src/service/recruiting.ts`, see `docs/recruiting-integration.md`). `recruiting` in `site.ts` is only the closed fallback (current and next intake) used when the platform is unreachable or has no cycle; `RECRUITING_USUALLY_OPENS` gives the usual opening month per semester type, `APPLY_PATH` the form (`/membership/apply`), `CTA.apply` the hero button while open and `CONTACT.recruiting` the address applicants write to. "Get notified" focuses the footer newsletter (`#newsletter`). There are no disabled buttons.
- **Member counts are never hard-coded.** `fetchActiveMemberCount` in `src/service/memberData.ts` counts board plus members (`public_members.group in (board, core)`) at build time for the homepage and the Membership FAQ. Without Supabase credentials the copy leaves the number out.
- **Departments:** `DEPARTMENTS` lists the seven current departments. `DEPARTMENT_ALIASES` maps older names in the member data (e.g. "External Relations") to current ones. The About filter chips and club structure show only `DEPARTMENTS`. `DEPARTMENT_DESCRIPTIONS` overrides the database description for External Affairs, IT & Development and Research (outdated or empty in `cms_departments`); the other departments use the database text.
- **Partners:** `FEATURED_PARTNERS` (ten logos) feeds the static `PartnerLogos` grid on the homepage. Logos are in `public/images/partners/` (SVG where available, PNGs trimmed to 112 px high) and render as white silhouettes with a CSS filter, so they need a transparent background. Each logo gets about the same visual area (height = sqrt(area / aspect ratio)); `scale` in the entry corrects logos with thin wordmarks.
- **Photo wall:** `PHOTO_WALL` (two rows) feeds `PhotoWall` in "A Growing Family". Photos are in `public/images/wall/`, up to 1200 px high, WebP quality 90, without metadata; portrait shots are cropped to 4:5. Rows drift slowly and continuously in opposite directions (no pause on hover) and stand still with reduced motion.
- **Events:** `UPCOMING_EVENTS` and `RECENT_EVENTS` render the "From TUM Blockchain Club" cards on `/events` above the Pulse calendar.
- **Items waiting on owners** are marked in comments: imprint representatives (Legal & Finance, register entry pending), community statistics and the Telegram invite (Marketing).
- **Analytics:** nothing loads unless `NEXT_PUBLIC_ANALYTICS_SRC` is set to a script URL (the previous analytics host is retired).

Shared UI added with this content model:

- `NewsletterSignup` appears only in the footer (`id="newsletter"`), posts to `/api/newsletter` with the honeypot field as before, and uses unique field ids.
- `CtaPair`: solid `cta` plus `outline` Button, same height, stacked on mobile.
- The Vision tabs show the active image in color and inactive ones in grayscale.

## Images

Processed images live in `public/images/`, one folder per page and named after the slot they fill:

- `home/tab-*.webp`: Vision tab images (conference, hackathon, industry projects, blockchain fundamentals).
- `shared/`: images used in more than one place (`team-banner.webp` on the homepage and About, `trading-challenge.webp` in the tabs and on Events).
- `events/card-*.webp`, `membership/group-photo.webp`, `wall/*.webp` (photo wall, named after the event), `partners/` (logos).

Raw originals go in `public/originals/`, named after the image made from them. That folder is git-ignored because originals are large and carry EXIF/GPS data; only processed copies (metadata stripped, WebP quality 90) are committed.
