# packages/config

Shared ESLint and TypeScript bases for every package.

## What it holds

- `eslintBaseConfig.mjs`: ESLint 10 flat config: recommended rules, `typescript-eslint`
  `strictTypeChecked`, Prettier as a lint rule (its options live here; there is no `.prettierrc`),
  `consistent-type-imports`, and the two core React hook rules for `.tsx` files.
- `tsconfigBase.json`: strict TypeScript 6 with `verbatimModuleSyntax`, `erasableSyntaxOnly` and
  `noUncheckedIndexedAccess`, for bundler resolution and the Next plugin.

## Rules

- `eslint-config-next` and `eslint-plugin-react` do not run on ESLint 10; do not add them back.
- A rule only one package needs goes in that package's `eslint.config.mjs`, not here.
- Fix lint findings in code rather than disabling rules; a disable comment names its reason.
