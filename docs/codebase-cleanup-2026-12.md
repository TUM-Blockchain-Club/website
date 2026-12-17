# Codebase Cleanup (December 2026)

Branch `chore/codebase-cleanup`. A refactor with no visual, content, URL or behaviour change: full-page
screenshots of every route (1440 and 390 px wide) and of the hover/open states match the `main` build, using
the same mock member data (`scripts/mock-supabase.mjs`). The membership platform got the same cleanup, so both
repositories share the toolchain and conventions below.

## Conventions

### Folders and files

| What                                 | Convention                                                    | Example                                         |
| ------------------------------------ | ------------------------------------------------------------- | ----------------------------------------------- |
| Folders                              | kebab-case (route groups, `[dynamic]` and `_private` allowed) | `src/components/join-dialog/`                   |
| React component files                | PascalCase, one component per file, named like the component  | `JoinDialog.tsx`                                |
| Hooks                                | `useThing.ts(x)`                                              | `useOrientation.ts`                             |
| Other modules                        | camelCase                                                     | `memberData.ts`, `utils.ts`, `types.ts`         |
| Stories                              | `Component.stories.tsx` next to the component                 | `src/components/button/Button.stories.tsx`      |
| CSS modules                          | `Component.module.css` next to the component                  | `src/components/button/Button.module.css`       |
| Served images (`public/`)            | `public/images/<area>/kebab-case.ext`                         | `public/images/brand/tbc-wordmark.png`          |
| Imported images                      | `src/assets/<area>/`                                          | `src/assets/stickers/git.png`                   |
| Design sources (not served)          | `design/`                                                     | `design/stickers.afdesign`                      |

ESLint enforces the folder and file names (`eslint-plugin-check-file`); Next.js special files (`page.tsx`,
`layout.tsx`, `route.ts`, `not-found.tsx`, ...) keep their framework names.

### Code tree

```
src/
  app/                    routes; route-only components in _components/ next to the route
    _components/          HomeView, VisionSlideshow (home page)
    about/_components/    ClubStructure, ClubStructureDiagram, Team
    events/_components/   EventCard, EventGroup, YardCalendar
    membership/_components/ ApplicationStatus, FaqAccordion, MembershipInfo
    api/newsletter/       newsletter signup and confirmation routes
  components/<name>/      shared UI: Component.tsx, index.ts, stories, CSS module
  content/site.ts         every fact, number, link and label the pages show
  lib/                    server and shared helpers (memberData, mailgunNewsletter, newsletterToken, utils)
  assets/                 images imported by components
scripts/mock-supabase.mjs stand-in member API for builds without the database
design/                   design source files
```

### Exports

- Components use named exports. Default exports only where Next.js requires them (`page`, `layout`,
  `not-found`, ...).
- Each component folder has one `index.ts` barrel that exports the component and its `Props` type. App code
  imports from the barrel (`@/components/button`); files inside the folder (stories, sibling components) import
  relatively.
- Compound components export one object (`Accordion.Root`, `Slideshow.Item`, ...), not the parts.
- `"use client"` sits in the component file that needs it, not in the barrel.
- `npx -y knip@5` reports no unused files, dependencies or exports (exported types are not checked, because
  components export their `Props` on purpose).

### Styling

- Tailwind CSS 4. The theme (colours, fonts, animations, dark-mode selector) lives in `@theme` in
  `src/app/globals.css`; there is no `tailwind.config.ts`. `globals.css` is the only global stylesheet and is
  imported first in the root layout.
- Prefer Tailwind classes. Use a CSS module when Tailwind cannot express it cleanly (keyframes, pseudo-elements,
  complex selectors). Rules that `className` utilities must be able to override go in `@layer components`
  (see `Button.module.css`).
- Join classes with `cn()` from `src/lib/utils.ts` (clsx + tailwind-merge). Variants use
  `class-variance-authority`.
- Tailwind 3 compatibility kept on purpose (all in `globals.css`): v3 values for the palette colours in use,
  the gray-200 default border colour, a pointer cursor on buttons, and hover styles on touch devices.

### Formatting and linting

- Prettier 3.10.3 with the same `.prettierrc.json` as the platform
  (`{"semi": false, "singleQuote": true, "trailingComma": "all", "printWidth": 120}`), `.editorconfig`.
  `pnpm format` / `pnpm format:check`.
- `pnpm lint` (flat `eslint-config-next` core-web-vitals + TypeScript, Storybook, naming rules, `no-console`
  except `warn`/`error`, `eslint-config-prettier`), `pnpm typecheck` (`next typegen` + `tsc --noEmit`).
- CI (`.github/workflows/ci.yml`) runs format check, lint, typecheck, the Storybook build and a production build
  against the mock member API.

### Toolchain

pnpm 11.1.3 (`packageManager`), Node 22 (`engines`, `.nvmrc`), next 16.4.6, react/react-dom 19.2.9 (exact, shared
with the platform), TypeScript ^5.9.3 (target ES2020), Tailwind CSS ^4.3.3, Storybook 10 on
`@storybook/nextjs-vite`. Dependabot opens weekly grouped minor/patch updates; next, eslint-config-next and react
are upgraded by hand together with the platform.

## Moved and renamed files

| Old path                                     | New path                                              |
| -------------------------------------------- | ----------------------------------------------------- |
| `src/app/HomeView.tsx`                       | `src/app/_components/HomeView.tsx`                    |
| `src/app/slideshow.tsx` (`SlideShow`)        | `src/app/_components/VisionSlideshow.tsx` (`VisionSlideshow`) |
| `src/app/about/club-structure/ClubStructure.tsx` | `src/app/about/_components/ClubStructure.tsx`     |
| `src/app/about/club-structure/diagram.tsx`   | `src/app/about/_components/ClubStructureDiagram.tsx`  |
| `src/app/about/team/Team.tsx` (`OurTeam`)    | `src/app/about/_components/Team.tsx` (`Team`)         |
| `src/app/events/YardCalendar.tsx`            | `src/app/events/_components/YardCalendar.tsx`         |
| `src/app/events/page.tsx` (inline `EventCard`, `EventGroup`) | `src/app/events/_components/EventCard.tsx`, `EventGroup.tsx` |
| `src/app/membership/ApplicationStatus.tsx`   | `src/app/membership/_components/ApplicationStatus.tsx` |
| `src/app/membership/faq/faq.tsx` (`FAQAccordion`) | `src/app/membership/_components/FaqAccordion.tsx` (`FaqAccordion`) |
| `src/app/membership/info/info.tsx`           | `src/app/membership/_components/MembershipInfo.tsx`   |
| `src/components/cta_pair/`                   | `src/components/cta-pair/`                            |
| `src/components/join_dialog/`                | `src/components/join-dialog/`                         |
| `src/components/join_dialog/JoinDialog.css`  | `src/components/join-dialog/JoinDialog.module.css`    |
| `src/components/member_card/`                | `src/components/member-card/`                         |
| `src/components/newsletter/`                 | `src/components/newsletter-signup/`                   |
| `src/components/partner_logos/`              | `src/components/partner-logos/`                       |
| `src/components/photo_wall/`                 | `src/components/photo-wall/`                          |
| `src/components/photo_wall/photo-wall.css`   | `src/components/photo-wall/PhotoWall.module.css`      |
| `src/components/button/button.css`          | `src/components/button/Button.module.css`             |
| `src/components/accordion/accordion.css`, `header/Header.css`, `slideshow/slideshow.css` | Tailwind classes in the components |
| `src/components/header/Header.tsx` (`FullScreenMenu`, `MenuLink`) | `src/components/header/FullScreenMenu.tsx`, `header/types.ts` |
| `src/components/globe/Globe.tsx` (`ThreeJSGlobe`) | same file (`Globe`)                              |
| `src/service/memberData.ts`                  | `src/lib/memberData.ts`                               |
| `src/util/mailgunNewsletter.ts`              | `src/lib/mailgunNewsletter.ts`                        |
| `src/util/newsletterToken.ts`                | `src/lib/newsletterToken.ts`                          |
| (new)                                        | `src/lib/utils.ts` (`cn`)                             |
| `src/images/stickers/*.png`                  | `src/assets/stickers/*.png`                           |
| `images/stickers.afdesign`                   | `design/stickers.afdesign`                            |
| `public/tbc-wordmark.png`                    | `public/images/brand/tbc-wordmark.png` (old URL rewritten in `next.config.ts`) |
| `src/stories/Accordion.stories.tsx`          | `src/components/accordion/Accordion.stories.tsx`      |
| `src/stories/Button.stories.tsx`             | `src/components/button/Button.stories.tsx`            |
| `src/stories/Container.stories.tsx`          | `src/components/container/Container.stories.tsx`      |
| `src/stories/Footer.stories.tsx`             | `src/components/footer/Footer.stories.tsx`            |
| `src/stories/FullScreenMenu.stories.tsx`     | `src/components/header/FullScreenMenu.stories.tsx`    |
| `src/stories/Globe.stories.tsx`              | `src/components/globe/Globe.stories.tsx`              |
| `src/stories/Header.stories.tsx`             | `src/components/header/Header.stories.tsx`            |
| `src/stories/MemberCard.stories.tsx`         | `src/components/member-card/MemberCard.stories.tsx`   |
| `src/stories/Slideshow.stories.tsx`          | `src/components/slideshow/Slideshow.stories.tsx`      |
| `src/stories/Social.stories.tsx`             | `src/components/social/Social.stories.tsx`            |
| `tailwind.config.ts`                         | `@theme` in `src/app/globals.css`                     |
| `package-lock.json`                          | `pnpm-lock.yaml` (+ `pnpm-workspace.yaml`)            |

Constants moved into `src/content/site.ts`: `LINKS.join`, `SITE_DOMAIN` (analytics), `NEWSLETTER_ANCHOR_ID`
(was defined in the footer and again in `ApplicationStatus`), `YARD_CALENDAR` (script URL and authcode).

## Removed

- Unused code: `about/timeline/`, `membership/contact/contact_page.tsx`, `components/constellar/`
  (`TeamConstellation`), `src/types/member.ts`, `about/team/index.ts`, commented-out JSX, the unused Button
  variants `sheen`, `sunray` and `aurora`, the unused gallery masks in `globals.css`, two info `console.log`
  calls in the member data build step.
- Storybook onboarding boilerplate: `src/stories/Configure.mdx`, `src/stories/assets/`,
  `@storybook/addon-onboarding`, template comments and placeholder image URLs in stories.
- Unused public files: `next.svg`, `vercel.svg`, `window.svg`, `globe.svg`, `file.svg`, `group_photo.webp`,
  `group_photo.jpeg`, `membership.png`, `profile_pic.jpg`, `350x264.svg`, `img-13.png`.
- Dependencies: `axios`, `classnames` (now `cn()`), `@radix-ui/react-alert-dialog`,
  `@radix-ui/react-navigation-menu`, `@storybook/testing-library`, `@storybook/nextjs` (now
  `@storybook/nextjs-vite`, which drops the webpack chains behind the elliptic and css-what alerts),
  `@eslint/eslintrc`, `autoprefixer`, `postcss`, `postcss-nesting`.
- Workflows `dev.yml` and `deploy.yml`: they deployed the retired `development` branch. Vercel's Git
  integration deploys `main`.

## Rebasing feature branches

Open branches (`feat/recruiting`, `department-pages`) were cut from the old tree. To bring one up to date:

1. `git fetch origin && git rebase origin/main` (after this branch is merged). Git follows most renames; where
   a file was renamed and reformatted at once, resolve the conflict by applying the branch's change to the new
   path from the table above.
2. Fix imports: `@/service/*`, `@/util/*` → `@/lib/*`; `@/components/foo_bar` → `@/components/foo-bar`;
   `@/images/*` → `@/assets/*`; `classnames` → `cn` from `@/lib/utils`; default imports of route components →
   named imports from `_components/`.
3. Delete `package-lock.json` if it comes back, run `pnpm install`, then `pnpm format`, `pnpm lint` and
   `pnpm typecheck`. Prettier reformats every file it touches, so format before resolving larger conflicts.
4. Tailwind 4 renamed some classes (`shadow-sm` → `shadow-xs`, `rounded` → `rounded-sm`, `outline-none` →
   `outline-hidden`, `flex-shrink-0` → `shrink-0`, `bg-gradient-to-*` → `bg-linear-to-*`); run
   `npx @tailwindcss/upgrade` on the branch or rename by hand.
