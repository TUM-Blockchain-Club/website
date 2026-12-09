# Public Member Data

The team page is a client component, so everything passed to it is readable in the page source.

- `src/service/memberData.ts` reads public member and department data on the server at build time from the Member Platform Supabase project using server-only `SUPABASE_URL` and `SUPABASE_ANON_KEY` (never `NEXT_PUBLIC_`).
- Members come from the `public.public_members` view (`id, name, group, title, department, picture_url, linkedin, github, twitter, instagram`, ordered by `name`). Only members in a public group (`board`, `core`, `alumni`, `advisor`, `honorary`) are exposed by the view; emails and private fields are never selected or accessible to the anon key.
- Departments come from `cms_departments` (`name, short_name, description`, filtered to `published = true` and ordered by `name`), excluding the `President` and `Vice President` pseudo-departments. `fetchMembers` looks up each member's department `short_name` from `cms_departments`.
- To show a new field, expose it in `public_members` (or `cms_departments`) and add it to `PublicMember` or `PublicDepartment`. To show a new social platform, add it to `SOCIAL_PLATFORMS` / `PROFILE_BASE_URLS` in `src/service/memberData.ts` and the icon map in `MemberCard`.
- `President` and `Vice President` come from `public_members.title` and render as the card ribbon (`is_board` is derived from `group === "board"`, and board members map to `membership_status: "core"`). They are kept out of the department filters and club structure accordion.
- Social fields may hold a full URL, an address without `https://`, or a bare handle. They are normalized to profile URLs on the server, and values that cannot be parsed are dropped.
- Profile pictures are downloaded at build time from `picture_url` into `public/members/<id><ext>` so browsers never load images directly from Supabase Storage on page views. Total bytes downloaded per build are logged during `next build`.
- **Fail-loud builds:** `/about` is built statically on deploy. If `SUPABASE_URL` or `SUPABASE_ANON_KEY` is missing, a Supabase request fails, or zero members (or departments) are returned, the production build throws and fails rather than publishing an empty team page (so Vercel keeps the previous deployment live). Local `next dev` logs a warning and renders an empty list instead.
- Card order (`Team.tsx`): President, Vice President, the rest of the board, then by status (advisor, core, honorary, alumni). Within each group members with a profile picture come first, and ties keep the database name order.
