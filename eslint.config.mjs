import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import checkFile from "eslint-plugin-check-file";
import storybook from "eslint-plugin-storybook";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...storybook.configs["flat/recommended"],
  {
    // Site code logs warnings and errors only; debug logging does not ship.
    files: ["src/**/*.{ts,tsx}"],
    rules: { "no-console": ["error", { allow: ["warn", "error"] }] },
  },
  {
    // Naming convention (AGENTS.md): folders kebab-case (route groups, dynamic segments and
    // _private folders allowed), React component files PascalCase.tsx, hooks useThing.ts(x),
    // other modules camelCase.ts. Stories are Component.stories.tsx.
    files: ["src/**/*.{ts,tsx}"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/folder-naming-convention": ["error", { "src/**/": "NEXT_JS_APP_ROUTER_CASE" }],
      "check-file/filename-naming-convention": [
        "error",
        {
          "**/*.tsx": "@(+([A-Z])*([a-zA-Z0-9])|use+([A-Z])*([a-zA-Z0-9]))",
          "**/*.ts": "CAMEL_CASE",
        },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
  {
    // Next.js special files keep their framework names.
    files: ["src/app/**/{page,layout,loading,error,not-found,route,template,default,global-error}.{ts,tsx}"],
    rules: { "check-file/filename-naming-convention": "off" },
  },
  // Turn off stylistic rules that Prettier owns. Keep this after every other config.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Storybook build output.
    "storybook-static/**",
  ]),
]);

export default eslintConfig;
