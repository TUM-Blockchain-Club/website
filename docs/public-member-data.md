# Public Member Data

The team page is a client component, so everything passed to it is readable in the page source.

- `src/service/memberStrapi.ts` filters and trims Strapi data on the server. `fetchMembers` returns only members with a public status (`core`, `trainees`, `alumni`, `advisor`, `supporting`, `honorary`) and only the fields the cards display. Emails and social handles without an icon are dropped.
- `fetchDepartments` returns name, short name and description, and no longer populates the department head.
- To show a new field, add it to `PublicMember` or `PublicDepartment`. To show a new social platform, add it to both `PUBLIC_PLATFORMS` and the icon map in `MemberCard`.
- President and Vice President are Strapi departments named exactly that, because the member database keeps the title in its department field. `memberStrapi.ts` turns them into the card ribbon and leaves them out of the department filters and the club structure list.
- Social fields may hold a full URL, an address without `https://` or a handle. They are turned into profile URLs on the server, and values that cannot be are dropped.
- Only the original profile picture is downloaded at build time. The page never displayed the resized copies, and downloading them pushed `/about` past the 60 second static generation limit.
- `/about` is built statically, so Strapi changes appear only after a redeploy.
- Card order (`Team.tsx`): President, Vice President, the rest of the board, then by status (advisor, core, honorary, alumni). Within each group members with a profile picture come first, and ties keep Strapi's name order.
