# scripts

Repo maintenance scripts, run directly by Node 24 (TypeScript with type stripping, no build step). Type-checked
by `scripts/tsconfig.json` as part of `yarn typecheck`.

## What it holds

- `linkClaudeSkills.mts`: links `.claude/skills` to `.agents/skills` (a junction on Windows); run on
  `postinstall`.
- `flattenSegments.mts`: run after `next build`; copies Next 16's nested prefetch files to the flat names
  browsers request, so plain static hosts do not answer them with 404.

## Rules

- Node built-ins only; import local files with their `.mts`/`.ts` extension.
- Scripts are idempotent: running one twice changes nothing the second time.
