# Storybook 10 Dependency Alignment

> Superseded (December 2026): Storybook uses `@storybook/nextjs-vite` and pnpm. See `docs/codebase-cleanup-2026-12.md`.

- CI (`npm install` on Node 20 / npm 10.8.2) failed with ERESOLVE because Storybook 8 addons were installed next to Storybook 10 core.
- Removed `@storybook/addon-essentials`, `@storybook/addon-interactions`, `@storybook/blocks`, and `@storybook/test` (merged into Storybook 10 core / `@storybook/addon-docs`). Imports now use `storybook/test` and `@storybook/addon-docs/blocks`.
- Removed `@storybook/addon-styling-webpack` (no Storybook 10.5+ support; `@storybook/nextjs` already handles CSS/PostCSS).
- Storybook packages are pinned to `~10.6.10` and `@chromatic-com/storybook` to `~5.1.2`. They were held at `~10.1.10` because `storybook` 10.3+ crashed npm 10.8.2 (`Cannot read properties of null (reading 'edgesOut')`). Checked on 2026-12-08: npm 10.8.2 installs `~10.6.10`, both from the lockfile and resolving from scratch.
- `.storybook/main.ts` uses `createRequire(import.meta.url)` because Storybook 10 requires an ESM main config.
