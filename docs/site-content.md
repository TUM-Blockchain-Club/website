# Site Content

Facts, numbers, links and labels the pages show live in one typed module: `src/content/site.ts`. To update the site, edit that file; components read from it.

- **Brand:** `BRAND_NAME` (display) and `LEGAL_NAME` (`… e.V.`). A rename is a one-line change there.
- **Recruiting:** `recruiting` drives the Membership page and the join pop-up. While `status` is `"closed"` the page shows the next intake and a "Get notified" button that focuses the footer newsletter (`#newsletter`). Set `status: "open"` and `applyUrl` (optionally `deadline`) to show "Apply now" and the pop-up. There are no disabled buttons.
- **Member counts are never hard-coded.** `fetchActiveMemberCount` in `src/service/memberData.ts` counts board plus members (`public_members.group in (board, core)`) at build time for the homepage and the Membership FAQ. Without Supabase credentials the copy leaves the number out.
- **Departments:** `DEPARTMENTS` lists the seven current departments. `DEPARTMENT_ALIASES` maps older names in the member data (e.g. "External Relations") to current ones. The About filter chips and club structure show only `DEPARTMENTS`.
- **Partners:** `PARTNERS_ROW_1` / `PARTNERS_ROW_2` feed `PartnerMarquee`. Logos are in `public/images/partners/` (SVG where available, PNGs trimmed to 112 px high). The marquee renders them as white silhouettes with a CSS filter, so logos need a transparent background.
- **Events:** `UPCOMING_EVENTS` and `RECENT_EVENTS` render the "From TUM Blockchain Club" cards on `/events` above the Pulse calendar.
- **Items waiting on owners** are marked in comments: imprint representatives (Legal & Finance, register entry pending), community statistics and the Telegram invite (Marketing).
- **Analytics:** nothing loads unless `NEXT_PUBLIC_ANALYTICS_SRC` is set to a script URL (the previous analytics host is retired).

Shared UI added with this content model:

- `NewsletterSignup` (`variant="inline"` in the hero, `variant="band"` in the footer) posts to `/api/newsletter` with the honeypot field, as before.
- `CtaPair`: solid `cta` plus `outline` Button, same height, stacked on mobile.
- `PartnerMarquee`: two opposing CSS-only rows, paused on hover and focus, a static grid with reduced motion.
