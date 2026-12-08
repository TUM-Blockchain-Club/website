# Public Member Data

The team page is a client component, so everything passed to it is readable in the page source.

- `src/service/memberStrapi.ts` filters and trims Strapi data on the server. `fetchMembers` returns only members with a public status (`core`, `trainees`, `alumni`, `advisor`, `supporting`, `honorary`) and only the fields the cards display. Emails and social handles without an icon are dropped.
- `fetchDepartments` returns name, short name and description, and no longer populates the department head.
- To show a new field, add it to `PublicMember` or `PublicDepartment`. To show a new social platform, add it to both `PUBLIC_PLATFORMS` and the icon map in `MemberCard`.
- Only the original profile picture is downloaded at build time. The page never displayed the resized copies, and downloading them pushed `/about` past the 60 second static generation limit.
- `/about` is built statically, so Strapi changes appear only after a redeploy.
