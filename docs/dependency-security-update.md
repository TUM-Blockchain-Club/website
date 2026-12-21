# Dependency Security Update (2026-12-08)

> Superseded (December 2026): the project uses pnpm (`pnpm-lock.yaml`), not npm, and the npm overrides are gone. See `docs/codebase-cleanup-2026-12.md`.

Cleared the Dependabot alerts on `package-lock.json`.

- Removed `@million/lint` and `tailwind`. Nothing imported either. `tailwind` is an unrelated server framework, not Tailwind CSS (that is `tailwindcss`, which stays).
- Raised `next` to `^16.4.6` and the Storybook packages to `~10.6.10`, then ran `npm audit fix`.
- Vercel installs from `package-lock.json`, so dependency changes must update that file with npm.
- Three `overrides` in `package.json` force patched versions past what Storybook's own packages ask for: `webpack-dev-middleware` 7 for `@storybook/builder-webpack5`, `flat-cache` 4 (drops the old `rimraf` and `glob`) for `@storybook/react-docgen-typescript-plugin`, and `minimatch` 11 for `fork-ts-checker-webpack-plugin`. The tradeoff: these combinations are not the ones those packages test. `build-storybook` and a `storybook dev` story load were checked. Drop the overrides once an upgrade makes them unnecessary.
- Still open: `elliptic` (low, no published fix), pulled in only by Storybook tooling.
