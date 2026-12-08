# Dependency Security Update (2026-12-08)

Cleared the Dependabot alerts on `package-lock.json`.

- Removed `@million/lint` and `tailwind`. Nothing imported either. `tailwind` is an unrelated server framework, not Tailwind CSS (that is `tailwindcss`, which stays).
- Raised `next` to `^16.4.6` and the Storybook packages to `~10.6.10`, then ran `npm audit fix`.
- Vercel installs from `package-lock.json`, so dependency changes must update that file with npm.
- Still open: `elliptic` (low, no published fix), pulled in only by Storybook tooling. `npm audit` also lists other Storybook and ESLint tooling items that need Storybook 11, a breaking upgrade.
