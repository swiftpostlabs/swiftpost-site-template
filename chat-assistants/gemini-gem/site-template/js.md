# js knowledge

Covers 8 topics: ref-sp-js-javascript, ref-sp-js-next, ref-sp-js-next-template, ref-sp-js-react, ref-sp-js-typescript, ref-spst-js-elysium, ref-spst-js-next, ref-spst-js-styling.
---

# ref-sp-js-javascript

_When this applies: Maintainable plain JavaScript with JSDoc typing: when to stay JS vs switch to TypeScript, .js vs .mjs, const-first literal maps, const-arrow helpers, CLI libraries, and ESLint by runtime. Use when writing or reviewing JavaScript._

# JavaScript

For code that stays JavaScript. Strict type design is `ref-sp-js-typescript`; React and Next.js
are `ref-sp-js-react` and `ref-sp-js-next`; userscripts and standalone browser apps are
`ref-sp-js-userscript` and `ref-sp-js-web-standalone-template`; language-neutral defaults are
`ref-sp-dev-coding-patterns`, and feature boundaries `ref-sp-dev-projects-architecture`.

## Defaults

- Modern ESM. Simple data flow over mutation-heavy code; named constants and helpers over repeated
  inline logic; explicit input validation at I/O boundaries.
- Yarn for installs and scripts in Node-based projects, unless the repo is Deno-owned.
- JSDoc on exported helpers, shared objects, and non-obvious callbacks.

## JSDoc and typing

- Before choosing JSDoc-backed JavaScript for Node scripts, check whether the repo can use direct TypeScript execution in its supported Node version.
- Use `/** @import { SomeType } from './somewhere.js' */` for imported types instead of duplicating them with local `@typedef` blocks.
- Use local `@typedef` only for shapes owned by the file or for derived const-backed types that do not exist elsewhere.
- Use `@param` where it materially improves editor tooling and readability.
- Prefer inferred return types over `@returns` by default; add `@returns` for exported API contracts, complex callbacks, non-obvious unions, or cases where tooling would infer a misleading type.
- Document object shapes and callback contracts that would otherwise be implicit.
- For fixed literal lookup objects or tuples, prefer `/** @type {const} */` so TypeScript infers the specific keys and values from the literal.
- If checked JavaScript needs a derived union from a fixed lookup object, prefer a `typeof ...[keyof typeof ...]` style typedef over a duplicated string-literal union.
- If a dynamic string needs to index a const-typed lookup object, narrow the key first with a guard or a targeted cast instead of widening the whole object to `Record<string, ...>`.
- Keep JSDoc synchronized with the code; stale type comments are worse than no comments.

Example:

```js
/** @import { ReportRow } from './report-types.js' */

export const statValueLabels = /** @type {const} */ ({
  1: 'Basso',
  2: 'Medio',
  3: 'Alto',
});

/** @typedef {keyof typeof statValueLabels} StatValue */
/** @typedef {typeof statValueLabels[keyof typeof statValueLabels]} StatValueLabel */
```

## Structure

- Break repeated or mentally heavy logic into named helpers.
- Use `const name = (...) => { ... }` as the default function shape for helpers, callbacks, and script-local functions.
- Use a function declaration only when the declaration-specific behavior matters, such as intentional hoisting, generators, or compatibility with an existing API shape.
- Keep DOM access, state transitions, rendering, and event wiring conceptually separate in browser code.
- Avoid giant anonymous functions when a named local helper would clarify intent.
- Keep the module top level side-effect-free: importing should bind names, not open connections, read the environment, or build stateful clients. Export a factory and let the caller construct, so import order stays irrelevant. Wiring at an application entry point is the intended exception; see `ref-sp-dev-coding-patterns`.

## Scripts

- Use consistent flag names and help text when a JS file acts like a CLI.
- Keep script inputs explicit rather than reaching into ambient globals unless the platform requires it.
- Validate file, network, or user-provided input before acting on it.

## Library recommendations

- For a CLI with subcommands, use `commander` for arguments and `consola` for diagnostics, configured as in `./references/cli-setup.md`. Their defaults are not enough: read it before adding either.
- For a single-command script, `parseArgs` from `node:util` with `strict: true` is enough and adds no dependency. It reads `-to` as `-t o`, so refuse attached values as that reference shows.
- Command results go to stdout and everything else to stderr. Never print results through a logger.
- Prefer Jest for Node-facing JavaScript or TypeScript package tests when one runner should cover colocated `*.test.js` and `*.test.ts` files.
- Keep CLI-specific dependencies narrow: if a local helper plus native APIs are enough, do not add a framework just because it is popular.

## File extensions and linting

For the `web-pages` flat ESLint template covering scripts, browser modules, and userscript slices, see the "Config templates" section below.

- If modern Node or Deno can run the file directly, reconsider whether it should be TypeScript before defaulting to `.js`.
- For no-build npm packages or Git-installed CLIs that run from `node_modules`, ship `.mjs` with
  JSDoc and `checkJs` type checking enabled: Node refuses type stripping under `node_modules`. That
  is the reason to use JavaScript there, not a belief that Node needs `tsc` or `ts-node`.
- Use `.mjs` for explicit ESM entrypoints and runnable script shims when a file intentionally stays JavaScript and the extension clarifies runtime intent.
- Keep ordinary feature modules on `.js` only when the repo or delivery target actually wants
  JavaScript: browser-delivered code, JSDoc-first modules, or a repo that chose JS deliberately.
- When a repo mixes browser modules, repo scripts, and userscripts, split the ESLint flat config by file globs rather than diluting one config with many exceptions.

## Example Layouts

### Plain JavaScript package in a monorepo

```text
packages/package-name/
  src/
    csv-tools/
      index.js
      parse-report.js
      parse-report.test.js
```

### Browser script with local helpers

```text
src/features/example-browser-tool/
  example-browser-tool.html
  js/
    app.js
    storage.js
```

### Mixed repo with explicit ESM scripts

```text
scripts/
  generate-catalog.mts
src/features/example-data-transform/
  normalize-results.mjs
```

## Before finishing

- Run the quick JavaScript and JSDoc review pass in `./references/checklist.md`.
- A Node or Deno file is JavaScript by deliberate choice, not inertia.

## Sources

- MDN JavaScript Guide: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide>
- MDN JavaScript Modules: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules>
- TypeScript JSDoc Reference: <https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html>

## Checklist

## Review Checklist

- Shared helpers and non-trivial objects use JSDoc where it materially improves readability.
- Browser code, CLI code, and Node scripts each keep their responsibilities explicit.
- Node scripts stay JavaScript only for a positive reason; modern Node direct TypeScript execution means avoiding `tsc` or `ts-node` is not by itself enough.
- In multi-package repos, JavaScript code stays under the owning package's `src/` tree instead of drifting into shared buckets by default.
- `.mjs` is used deliberately for explicit ESM entrypoints rather than sprinkled arbitrarily across ordinary modules.
- Helpers, callbacks, and script-local functions use `const` arrow functions by default, with function declarations kept only for intentional declaration behavior.
- ESLint config slices follow the real runtime surfaces instead of forcing browser, Node, and userscript code through one loose ruleset.
- DOM queries, selectors, and injected identifiers are named rather than repeated inline.
- External input is validated before business logic depends on it.
- The code stays readable without importing TypeScript-only habits that do not fit plain JavaScript.

## Cli setup

## CLI Setup

A strict, predictable setup for a Node CLI with subcommands, safe for people and for agents that
parse its output. Verified 2026-11-02 with commander 15.0.0 and consola 3.4.2 on Node 24 and Bun
1.4.3. For plain JavaScript, drop the type annotations.

Contents: Output, Arguments, What commander already refuses, What commander still accepts, Why not
the alternatives.

### Output

Command results go to stdout. Everything else, including errors and debug lines, goes to stderr, so
`--debug` never corrupts output that is piped or parsed.

```ts
import { createConsola } from 'consola';

export const createLogger = (debug: boolean) =>
  createConsola({
    fancy: false, // plain `[error] message` lines, the same in every environment
    stdout: process.stderr, // consola sends info and debug to stdout by default
    stderr: process.stderr,
    level: debug ? 4 : 3, // explicit, so NODE_ENV, TEST, and CONSOLA_LEVEL cannot change it
    throttle: 0, // never collapse repeated lines
  });

// Results never go through consola.
process.stdout.write(`${result}\n`);
```

- Log `error.message`, not the `Error` object. The object prints a stack trace, which shows internal
  paths and differs between runtimes. Keep the stack for `--debug`.
- A multi-line message gets the `[error]` prefix on its first line only.

### Arguments

```ts
import { Command, CommanderError, InvalidArgumentError } from 'commander';

// Refuses `--to --dry-run`, which would otherwise take the flag as the destination.
const value = (raw: string): string => {
  if (raw.startsWith('-') && raw !== '-') {
    throw new InvalidArgumentError('expected a value, got a flag.');
  }
  return raw;
};

const collect = (raw: string, previous: string[] = []): string[] => [
  ...previous,
  value(raw),
];

// Commander reads `-to` as `-t` with the value `o`. A letter that takes a value must end its group,
// with the value as the next argument; `-fg` and `-gt out` stay valid.
const refuseAttachedValues =
  (argv: string[]) => (_program: Command, action: Command) => {
    const options = [];
    for (let command: Command | null = action; command; command = command.parent) {
      options.push(...command.options);
    }
    const end = argv.indexOf('--');
    for (const token of end === -1 ? argv : argv.slice(0, end)) {
      if (!/^-[^-]./.test(token)) {
        continue;
      }
      const letters = token.slice(1, -1);
      const attached = options.find(
        (option) =>
          option.short !== undefined &&
          letters.includes(option.short.slice(1)) &&
          (option.required || option.optional),
      );
      if (attached !== undefined) {
        action.error(
          `error: '${token}': ${attached.short} takes a value, so pass it separately or use ${attached.long}=value.`,
          { exitCode: 2, code: 'attachedValue' },
        );
      }
    }
  };

const createProgram = (argv: string[]) => {
  const program = new Command('my-tool')
    .exitOverride() // throw instead of exiting, so the entry point sets the code
    .enablePositionalOptions() // program options only before the subcommand
    .hook('preAction', refuseAttachedValues(argv))
    .option('--debug', 'show debug output');
  program
    .command('copy <name>')
    .option('--to <path>', 'destination', value)
    .option('--exclude <name>', 'skip this name, repeatable', collect)
    .option('--dry-run', 'report without writing')
    .action((name: string, options: unknown) => {
      // Validate `options`, then call the feature.
    });
  return program;
};

/** 0 for success and help, 1 for a group without a command, 2 for a usage error; commander prints its own messages. */
export const run = async (argv: string[]): Promise<number> => {
  try {
    await createProgram(argv).parseAsync(argv, { from: 'user' });
    return 0;
  } catch (error) {
    if (error instanceof CommanderError) {
      if (error.exitCode === 0) {
        return 0;
      }
      // A group without a command prints its help and fails, which is not a malformed line.
      return error.code === 'commander.help' ? 1 : 2;
    }
    throw error;
  }
};
```

- Create subcommands from `program.command(...)` after `.exitOverride()`, so they inherit it.
- Pass `value` to every option that takes a value, and `collect` to repeatable ones. Commander does
  neither by default: a required value takes the next token even if it starts with `-`, and a
  repeated option keeps only the last value.
- Leave `value` off an option that legitimately takes values starting with `-`, such as negative
  numbers. It also refuses the `--to=--x` form. `-` alone stays allowed, for stdin or stdout.
- Define every option as `-x, --full-name` or `--full-name`. Commander refuses `-to` as a definition
  but accepts `--t`, so a one-letter long name is yours to avoid.
- `refuseAttachedValues` keeps standard grouping (`-fg`, `-gt out`) and refuses only a value-taking
  letter with something after it (`-to`, `-tout`, `-tg`). Attached values are legal in POSIX and
  common in tools like `gcc -lm`, but here `-to` is far more likely a typo for `--to`. A negative
  number needs `--count=-10` on an option without `value`, or `--` before a positional.
- Treat `options` as `unknown` and validate it with zod, or use the `@commander-js/extra-typings`
  companion package for inferred types. Plain commander types options loosely.
- Handle an expected runtime failure inside the action: log it and set exit code 1.

For a single-command script on `parseArgs`, pass `tokens: true` and refuse any token with
`kind === 'option'`, `inlineValue === true`, and a `rawName` not starting with `--`. Its error for an
unknown letter inside a group differs between runtimes (`-x` on Node, `x` on Bun); the failure itself
does not.

### What commander already refuses

No configuration needed: unknown options (with a spelling suggestion), including `-help` and `--h`,
extra positionals, a missing required positional, an option with no value, `=value` on a boolean
option, and `--no-x` unless `--no-x` is declared. `-h, --help` is built in.

### What commander still accepts

Checked on commander 15.0.0 on Node, 2026-11-04. Refuse these yourself if the CLI promises exit 2 for
any usage error:

- **Help beside a mistake.** `copy --bogus --help` and `copy extra --help` show help and exit 0,
  because help is checked before unknown options and extra positionals. `preAction` hooks do not run
  on help, so `refuseAttachedValues` misses `-to --help` too. Walk the levels before the real parse
  with `command.parseOptions(tokens)`, on a separate program because it records option values. After
  an unknown option, everything lands in `unknown`, including the group and command names, so
  `--help copy` has `copy` there and must stay valid.
- **A command after `--`.** `-- copy x` runs `copy` rather than refusing it. In the same walk, parse
  only the tokens before `--`, and refuse when a group level has a `--` and no command before it.
- **A `help` subcommand on a group.** `.helpCommand(false)` on the root does not reach groups, so
  `group help` still prints help. Call it on each group as well.

### Why not the alternatives

- **citty:** its parser hardcodes `strict: false`, so unknown options pass silently, a missing value
  becomes an empty string, repeated options keep the last value, and `--no-x` applies to any option.
  None of this can be configured.
- **consola's default instance:** it chooses its style from CI and test detection, not from whether
  output is a terminal, and it drops `log` and `info` lines when `NODE_ENV=test`, `TEST`, or a low
  `CONSOLA_LEVEL` is set, while the command still exits 0.
- **`debug`, pino, winston, signale:** `debug` covers only debug lines and is driven by an
  environment variable; pino and winston are structured loggers for services; signale's last release
  was in 2019.

## Config templates

## Config Templates

Use this file when the task needs concrete linting or mixed-extension examples rather than only structural guidance.

### When to load this file

- The user asks for an ESLint flat-config example.
- The repo mixes browser modules, Node-run scripts, and userscripts.
- The task is about `.js` versus `.mjs` placement or how lint globs should follow those extensions.

### Template provided

- `./assets/web-pages-eslint.config.template.mjs` — copied from the `web-pages` repository root and split into distinct config slices for browser modules, repo scripts, JavaScript userscripts, and TypeScript userscripts.

### Adaptation rules

- Keep separate file globs for browser modules, Node-run scripts, and userscripts when their globals or parser needs differ.
- Pair the script slice with `.mts` or `.ts` globs only if the repo actually executes or type-checks those script extensions.
- If the repo has only JavaScript userscripts, remove the TypeScript userscript slice instead of leaving dead config.
- Pair this template with `ref-sp-js-typescript` when the same repo also needs split `tsconfig` projects.

---

# ref-sp-js-next

_When this applies: Next.js App Router apps: thin route files, Server Components by default with narrow 'use client', per-request clients, and official integrations such as MUI and next-intl. Use when building or reviewing Next routes, layouts, rendering boundaries, or config._

# Next.js

Next.js framework rules. React itself is `ref-sp-js-react`; planning a whole app is
`ref-sp-js-next-template`; strict types are `ref-sp-js-typescript`; framework-free apps are
`ref-sp-js-web-standalone-template`. Expo Router is also file-based, but Server Components,
`'use client'`, and Next's metadata and data APIs don't transfer to it (`ref-sp-js-expo`).

## Defaults

- App Router for new work; strict TypeScript unless the repo chose otherwise; Yarn by default.
- Prefer official framework integrations when a library needs Next wiring; treating it like a
  plain React package often fails in subtle ways.

## Routes and layouts

- Keep route entry points focused on routing, metadata, and high-level composition.
- Prefer colocating feature components outside the route file once the UI grows beyond a small route shell.
- Keep layout and page composition readable from top to bottom.

## Client and server boundaries

- Default to Server Components when the code does not need browser state, DOM APIs, or event handlers.
- Add `'use client'` at the narrowest practical boundary.
- Do not move entire route trees to the client just because one leaf needs interactivity.
- Do not construct request-scoped state at module scope: a module-level `new QueryClient()` (or a similar client) is shared across requests on the server and can leak data between users. Create such clients per request inside a client component with `useState(() => new QueryClient())` instead. See `ref-sp-dev-coding-patterns` for the general import-side-effect rule.

## Integrations and libraries

- If the app uses MUI, prefer the official MUI and Next.js integration path instead of ad hoc SSR wiring.
- Prefer `next-intl` when localization is required in App Router projects.
- Keep package manager usage consistent; do not mix Yarn with another Node package manager without a repo-wide reason.

## Before finishing

- Run the quick Next.js review pass in `./references/checklist.md`.
- Internationalization is added only when the app actually needs it.

## Sources

- Next.js Documentation: <https://nextjs.org/docs>
- Next.js App Router Documentation: <https://nextjs.org/docs/app>
- MUI Next.js Integration: <https://mui.com/material-ui/integrations/nextjs/>
- next-intl App Router Guide: <https://next-intl.dev/docs/getting-started/app-router>

## Checklist

## Review Checklist

- Route and layout files stay thin instead of accumulating most of the app's logic.
- `'use client'` appears only where browser interactivity or browser-only APIs genuinely require it.
- Reusable UI and feature logic live outside route entry files once the route shell grows.
- Next-specific integrations use their documented framework setup instead of ad hoc workarounds.
- Internationalization is introduced only when the app actually needs it, with `next-intl` as the default Next-specific choice.
- Yarn is the explicit package manager for Node-based Next.js work unless the repo already standardized differently.

---

# ref-sp-js-next-template

_When this applies: Planning a whole React + Next.js app: the baseline stack (App Router, strict TypeScript, Yarn), top-level structure, one composition root, and whether the job needs a full app at all. Use when scaffolding or reviewing a complete React/Next app._

# React + Next App

App-level decisions only. Component and hook rules are `ref-sp-js-react`; App Router, `use client`,
metadata, and integrations are `ref-sp-js-next`; types are `ref-sp-js-typescript`. If the job can
stay a no-build browser tool, use `ref-sp-js-web-standalone-template` instead.

## Defaults

- Baseline: Next.js App Router, strict TypeScript, Yarn.
- One coherent UI system across the app; no mixed styling or component stacks.
- Decide early whether the app can stay static-friendly or genuinely needs server features.

## App baseline

When choosing the app baseline and top-level structure, see the "App stack" section below.

- Keep the initial app baseline minimal instead of front-loading many optional libraries.

## Top-level structure

- Keep the top level small and feature-first: route tree, feature code, shared UI, and app shell in
  predictable separate areas.
- Designate one composition root — the root layout and its providers — as the place to wire app-wide singletons and context providers; keep ordinary feature modules import-inert so importing them does no work. See `ref-sp-js-react` and `ref-sp-js-next` for the per-request and `use client` specifics.
- Keep app-level ownership boundaries obvious before worrying about lower-level route or component refinements.
- Avoid leaving prototypes, migration scripts, or maintenance helpers inside the main app tree.

## Before finishing

- Run the quick whole-app review pass in `./references/checklist.md`.
- The choice of a full app over a standalone tool is justified, not habit.

## App stack

## App Stack Baseline

### Baseline choices

- For a full React and Next app, default to `next`, `react`, `react-dom`, and `typescript`.
- Use Yarn as the default package manager and script runner for the Node-based app workflow.
- Keep framework-sensitive dependency choices delegated to the framework reference skills:
  - `ref-sp-js-react` for UI system, validation, async server state, and date-library choices.
  - `ref-sp-js-next` for App Router integrations such as `next-intl` and MUI's Next wiring.

### Structure rule

- Start with a small app shell and add folders only when they earn their keep.
- Keep route entry files thin and put reusable feature logic outside the route tree.
- Keep maintenance scripts, migrations, and scaffolding outside the main app source tree.

### Escalation rule

- If the requirement is a browser-only tool that can stay no-build, use `ref-sp-js-web-standalone-template` instead of creating a full app.
- If the requirement already needs routing, app-wide navigation, SSR or RSC boundaries, or full app deployment concerns, the full React and Next baseline is justified.

## Checklist

## Review Checklist

- The app baseline explicitly chooses Next.js, strict TypeScript, and Yarn for the Node-based workflow.
- The top-level source tree separates routes, feature code, shared UI, and maintenance surfaces intentionally.
- The app did not absorb framework or tooling complexity that a standalone browser app could have avoided.
- React component internals and dependency choices are delegated to `ref-sp-js-react` instead of duplicated here.
- Next.js rendering, routing, and integration rules are delegated to `ref-sp-js-next` instead of duplicated here.
- Package manager usage stays consistent rather than mixing multiple Node package managers in the same app.

---

# ref-sp-js-react

_When this applies: React components and hooks that stay readable: one-pass render flow, the narrowest state owner, effects only for sync, and few deliberate libraries (MUI, zod, TanStack Query). Use when building, refactoring, or reviewing React, or choosing a React library._

# React

React itself. Next.js specifics are `ref-sp-js-next` and whole-app planning `ref-sp-js-next-template`;
type modeling is `ref-sp-js-typescript`; framework-free browser apps are
`ref-sp-js-web-standalone-template`. For native mobile, `ref-sp-js-react-native` builds on this skill,
but there is no DOM, MUI doesn't run, and styling and lists work differently; Expo tooling is `ref-sp-js-expo`.

## Defaults

- Native `Date` and `Intl` first; `date-fns` only when date logic gets genuinely complex.
- Infer return types for components, hooks, and helpers; annotate exported contracts, framework
  callbacks, reusable hooks with non-obvious contracts, or where inference widens wrongly.
- Yarn for installs and scripts in Node-based projects, unless the repo is Deno-owned.

## Component structure

- Keep render logic obvious from top to bottom.
- Split components when one file heavily mixes layout, data loading, mutations, and event choreography.
- Prefer composition and explicit props over deep wrapper stacks or implicit children contracts.
- Extract a hook or child component only when it makes the code easier to read; don't hide simple
  logic behind one.
- Preserve semantic HTML even when a component library provides generic wrappers. A native element
  carries role, focusability, and keyboard behaviour that a styled `<div>` does not, and every
  capability you drop has to be rebuilt in ARIA and kept correct (see `ref-sp-ux-accessibility`,
  its `references/semantic-structure.md`). This rule is web-only:
  React Native has no semantic elements, so the equivalent discipline there is declaring
  `accessibilityRole` and friends explicitly. See `ref-sp-js-react-native`.
- When a component relies on a closed set of variants or labels, keep the canonical list in a const object or tuple and derive the prop or state union from that value.
- In JSDoc-backed React files, import external types with `/** @import { SomeType } from './somewhere.js' */` instead of duplicating typedefs locally.

## Hooks and state

- Keep state local if one component owns it.
- Lift state only when multiple consumers truly need to coordinate on the same value.
- Use derived values during render instead of copying props or query results into extra state.
- Treat effects as synchronization with external systems, not as a fallback place for ordinary calculations.
- Extract a custom hook when effects, subscriptions, or async coordination repeat across
  components.
- Prefer `useEffectEvent`, `startTransition`, and `useDeferredValue` when they clarify event or effect boundaries or keep interactions responsive.
- Do not add `useMemo` or `useCallback` by default unless profiling or an established repo
  convention shows that they earn their keep. With React Compiler, leave memoization to it in new
  code and keep existing memoization unless tests show it can go.
- When a callback needs both a stable identity and the latest values, `useCallback` can't give
  both: use `useEffectEvent` inside effects, and a ref-backed callback such as MUI's
  `useEventCallback` for a handler passed to a memoized child. see the "Callbacks" section below.

## Library recommendations

Before choosing a React dependency or judging whether one is justified, see the "Library recommendations" section below.

- Keep library additions rare and intentional.
- For component-heavy React apps that need a ready-made system, prefer MUI with `@emotion/react` and `@emotion/styled`; if that stack needs icons, prefer `@mui/icons-material`.
- Prefer `zod` for runtime schema validation at form, URL, persistence, and network boundaries.
- Prefer `@tanstack/react-query` for async server state, caching, invalidation, and background refresh when that complexity is real.
- Instantiate an app-wide client such as a TanStack `QueryClient` at the composition root, not at the top of an imported module. In a purely client-side app a single module-level instance is acceptable; when the code can also run on the server, create it inside the component with `useState(() => new QueryClient())` so it is not shared across requests. See `ref-sp-dev-coding-patterns` for the general import-side-effect rule.
- Avoid mixing styling systems casually; if an app already uses a component and theme system such as MUI, do not add Tailwind or a second styling stack without a repo-wide reason.

## Before finishing

- Run the quick React review pass in `./references/checklist.md`.
- Every piece of state has a clear owner (local, derived, or async server state), and input crossing a
  boundary is validated.

## Sources

- React Documentation: <https://react.dev/>
- MUI Documentation: <https://mui.com/material-ui/getting-started/>
- TanStack Query Documentation: <https://tanstack.com/query/latest/docs>
- Zod Documentation: <https://zod.dev/>
- date-fns Documentation: <https://date-fns.org/>

## Callbacks

## Stable Callbacks: useCallback, useEffectEvent, useEventCallback

Read this when a callback's identity matters: an effect re-subscribes on every render, a memoized
child re-renders because a handler changed, or a handler reads stale state.

### Where useCallback stops helping

`useCallback(fn, deps)` keeps one function only while `deps` stay the same. A callback that must
read the latest props or state has those values in `deps`, so its identity changes whenever they
do. Leaving them out keeps the identity but freezes the values the callback sees. There is no deps
list that gives both a stable identity and fresh values; that is the gap the tools below fill.

With React Compiler, memoization is the compiler's job. The React docs recommend relying on it for
new code and keeping `useMemo` and `useCallback` as escape hatches for precise control. For existing
code they recommend leaving memoization in place, or testing carefully before removing it, since
removing it can change what the compiler produces.

### Inside effects: useEffectEvent

`useEffectEvent` (React 19.2) wraps logic that an effect runs but that should not make the effect
re-run, such as logging with the current theme when a connection opens.

- Call the function it returns only inside the same component's `useEffect`, `useLayoutEffect`, or
  `useInsertionEffect`, including callbacks those effects set up, such as an event subscription,
  or from another Effect Event.
- Never call it during render, and never pass it to other components or hooks.
- Never list it in a dependency array: its identity changes on every render by design.
  `eslint-plugin-react-hooks` v6 or later knows this and enforces the rules above.
- Don't use it to hide a real dependency. A value the effect should react to stays in the array.

### Handlers passed down: a ref-backed callback

`useEffectEvent` cannot be passed to children, so it doesn't help a handler a memoized child
receives. When that child's re-renders are measurably costly, a ref-backed callback gives a stable
function that calls the latest one. MUI's `useEventCallback` (in `@mui/utils`) is this pattern; its
copy also marks the file `'use client'` and uses `useEffect` instead of `useLayoutEffect` during
server rendering, to avoid a warning there:

```ts
import { useLayoutEffect, useRef } from 'react';

const useEventCallback = <Args extends unknown[], Return>(
  callback: (...args: Args) => Return,
) => {
  const latest = useRef(callback);
  useLayoutEffect(() => {
    latest.current = callback;
  });
  return useRef((...args: Args) => latest.current(...args)).current;
};
```

- The ref changes in the owning component's layout effect, after commit, so some callers still
  see the previous render's callback: a call during render, a child's layout effect (children's
  run before the parent's), and an unmounting layout effect. The `useEvent` RFC names this the
  pitfall of userland versions. Call it from event handlers; call it from an effect only when the
  previous version would do.
- Prefer the library's copy where the repo already depends on it, over a local one.
- Reach for it only after the plain handler, or React Compiler, has shown a measured cost.

### The useEvent proposal

React never shipped `useEvent`. Its RFC (reactjs/rfcs#220) was closed after a 2022 update saying it
would be revised and possibly renamed. What shipped is `useEffectEvent`, which covers the effect
case and, unlike the proposal, cannot be passed to other components. MUI's own copy is still the
ref-backed pattern above, with comments pointing to that RFC.

### Sources

- `useEffectEvent`: <https://react.dev/reference/react/useEffectEvent>
- React 19.2: <https://react.dev/blog/2025/10/01/react-19-2>
- React Compiler: <https://react.dev/learn/react-compiler/introduction>
- `useEvent` RFC: <https://github.com/reactjs/rfcs/pull/220>
- MUI `useEventCallback`: <https://github.com/mui/material-ui/blob/master/packages/mui-utils/src/useEventCallback/useEventCallback.ts>

## Checklist

## Review Checklist

- Components and hooks have clear ownership boundaries instead of mixing rendering, effects, mutations, and validation in one place.
- State lives at the narrowest level that actually needs to read or update it.
- Effects synchronize external systems rather than recomputing ordinary derived values.
- An effect that re-runs only because a callback changed identity: if that callback is logically an
  event, not something the effect should react to, it moves into `useEffectEvent`; otherwise it
  stays a dependency.
- Library additions are justified and match the default recommendations for the actual problem.
- The UI and styling stack is coherent instead of mixing overlapping systems casually.
- Query or mutation abstractions are used only when caching, invalidation, retries, or background refresh genuinely matter.
- Date helpers and validation libraries appear only where native APIs or small local helpers stop being clear.

## Library recommendations

## Library Recommendations

### Dependency rule

- Start with `react`, `react-dom`, and platform APIs.
- Add a dependency only when it deletes code, removes a recurring failure mode, or gives a capability the platform does not provide cleanly.
- Prefer one default library per concern rather than keeping multiple overlapping options open.
- For Node-based React projects, prefer Yarn for installs and scripts unless the repo is intentionally Deno-owned.

### UI and styling

- For component-heavy React apps that need a ready-made design system, default to `@mui/material` with `@emotion/react` and `@emotion/styled`.
- If the repo already has a design system or component library, stay inside that system instead of mixing multiple component stacks.
- When the stack is MUI, prefer `@mui/icons-material` for icons.
- Avoid mixing Tailwind with MUI unless the repo has already standardized on that combination.

### Validation and data boundaries

- Prefer `zod` when forms, search params, persisted data, or network payloads need runtime validation and inferred types.
- Keep schemas close to the feature that owns the trust boundary.

### Async server state

- Prefer `@tanstack/react-query` when the UI needs caching, invalidation, background refresh, optimistic updates, or request deduplication.
- Do not add it for one-off fetches that can stay inside a small feature without those lifecycle concerns.

### Dates

- Prefer native `Date` and `Intl` for basic formatting, trusted ISO parsing, and simple comparisons.
- Reach for `date-fns` only when date arithmetic, ranges, locale helpers, or formatting complexity starts to obscure the feature code.

### Non-defaults

- Avoid adding multiple overlapping state, form, or styling libraries to the same small feature.
- If the app is Next.js and the question is about i18n, routing, metadata, or framework integration, load `ref-sp-js-next`.
- If a new dependency is not one of these defaults, document why the default did not fit.

---

# ref-sp-js-typescript

_When this applies: Strict TypeScript: unions over optional soup, unknown plus narrowing, const-first literal maps, branded types, TypeScript 6 tsconfig defaults, runtime validation at boundaries, direct Node execution, side-effect-free modules, and .ts vs .mts. Use when writing, reviewing, or configuring TypeScript._

# TypeScript

Strict TypeScript defaults. Plain JavaScript with JSDoc is `ref-sp-js-javascript`; React and
Next.js are `ref-sp-js-react` and `ref-sp-js-next`. React Native and Expo (`ref-sp-js-react-native`,
`ref-sp-js-expo`) use these typing rules, but Metro bundles their app code, so the Node-execution and
per-runtime `tsconfig` rules don't apply there. Language-neutral defaults are
`ref-sp-dev-coding-patterns`.

## Defaults

- Strict mode, and keep it strict. `unknown` plus narrowing over `any`; discriminated unions for
  stateful variants.
- Prefer TypeScript to JavaScript in modern Node and Deno, which run `.ts` and `.mts` directly;
  don't add `ts-node`, `tsx`, or a build step just to execute them.
- `const` arrow functions for helpers, callbacks, components, and script-local functions.
- Infer return types by default; annotate public API contracts, interface or overload
  implementations, recursive or poorly inferred generics, deliberately narrow unions, and
  framework or library boundaries.
- Yarn for installs and scripts in Node-based projects, unless the repo is Deno-owned.
- For CLI libraries and their configuration, see `ref-sp-js-javascript`; they apply to TypeScript too.

## Type design

- Model states and variants with unions instead of optional-property soup.
- Use utility types sparingly and only when they clarify intent.
- Keep literal lookup tables precise with `as const`, then narrow dynamic keys with `keyof typeof ...` or a guard instead of throwing away the literal information.
- When a fixed lookup object already defines the allowed states, labels, or variants, derive unions from it instead of duplicating the same domain in a separate alias or enum.
- Small helpers such as `type Keys<T extends object> = keyof T` and `type Values<T extends object> = T[Keys<T>]` are fine when they make those derived unions easier to read and reuse.
- Avoid deep type-level cleverness when a simple domain type would read better.
- Brand values that share a primitive but must never be swapped, such as two kinds of id or two
  currencies, and create them only through a constructor that validates at the boundary. The
  brand exists only for the checker; at runtime the value stays a plain string or number.
- Mark a generic parameter `const` (TypeScript 5.0+) when callers pass literal arrays or objects
  whose exact values matter, so they need not write `as const` at each call.
- When each call should infer its own type, put the type parameter on the call signature
  (`type Wrap = <F extends AnyFn = () => void>(fn: F) => ...`), not on the alias
  (`type Wrapped<F extends AnyFn = () => void> = ...`): an alias parameter is fixed once, and a
  bare `Wrapped` silently means `Wrapped<() => void>`.

```ts
type Brand<T, Name extends string> = T & { readonly __brand: Name };
export type UserId = Brand<string, 'UserId'>;
export const toUserId = (raw: string): UserId => {
  if (!/^u_[a-z0-9]+$/.test(raw)) throw new Error(`Not a user id: ${raw}`);
  return raw as UserId;
};

const pick = <const Keys extends readonly string[]>(keys: Keys) => keys;
const columns = pick(['id', 'name']); // readonly ['id', 'name'], not string[]

type AnyFn = (...args: never[]) => unknown;
type Wrap = <F extends AnyFn = () => void>(fn: F) => (...args: Parameters<F>) => ReturnType<F>;
```

## Const-first modeling

- Prefer this pattern for closed maps and label sets:

```ts
export const statValueLabels = {
  1: 'Basso',
  2: 'Medio',
  3: 'Alto',
} as const;

export type Keys<T extends object> = keyof T;
export type Values<T extends object> = T[Keys<T>];

export type StatValue = Keys<typeof statValueLabels>;
export type StatValueLabel = Values<typeof statValueLabels>;
```

- Use an explicit `Record<...>` annotation only when the object is intentionally open-ended or must satisfy a broader external contract.

## Runtime boundaries

- Treat network data, filesystem data, environment variables, and parsed JSON as untrusted until validated.
- Narrow `unknown` with guards or validation helpers before use.
- Do not let compile-time confidence hide missing runtime checks.

## Direct Node execution

- Use direct Node TypeScript execution for Node-owned scripts when the supported Node version includes built-in type stripping; older Node 22 releases may need `--experimental-strip-types`.
- Keep directly executed TypeScript erasable: avoid syntax that requires transformation, such as enums, namespaces with runtime output, or parameter properties, unless the repo intentionally enables a transform path.
- Direct execution is not type checking. Keep `tsc --noEmit`, editor checks, or another explicit checker when correctness depends on TypeScript diagnostics.
- Do not ship directly executed `.ts` or `.mts` files as no-build package runtime from `node_modules`; Node rejects type stripping there, so publish JavaScript or use `.mjs` plus JSDoc/checkJs when no build exists.

## Code structure

- Keep module top level free of side effects: importing a module should bind names, not open connections, read environment, or construct stateful clients. Export a factory such as `export const createDb = () => connect(env.databaseUrl)` instead of a ready-made instance, so imports stay order-independent and tree-shaking and test isolation keep working.
- Construction at an application entry point or composition root is the intended exception; the rule targets work triggered by *importing* an ordinary module. See `ref-sp-dev-coding-patterns` for the portable rule.
- Keep types close to the feature or module that owns them.
- Extract shared types only when they are truly shared; a deep shared `types/` folder tends to grow
  faster than the features it serves.
- Use function declarations only when the declaration form is materially useful, such as overload implementations, generators, intentional hoisting, or matching an existing framework/API convention.

## File and config conventions

For ready-to-adapt `tsconfig` templates, see the "Config templates" section below.

- Use `.ts` for package code, browser-oriented modules, and most feature files.
- Use `.mts` for repo scripts or Node-run ESM entrypoints when the runtime or surrounding repo conventions rely on explicit module extensions.
- Use `.d.ts` for ambient declarations or globals that support the main code, such as userscript global definitions.
- Split `tsconfig` files by runtime surface when a repo mixes Node scripts, browser modules, and userscripts instead of forcing one project file to describe incompatible environments.
- Prefer Jest when a Node-managed package needs one test runner for colocated JavaScript and TypeScript feature tests.
- Set `strict`, `types`, `target`, and `module` explicitly, in the project file or a base it
  extends. TypeScript 6 defaults: `strict` on; `types` `[]`, so `process` is unknown until
  `"types": ["node"]` lists it, even with `@types/node` installed; `target` `es2025`; and a
  `module` that is not `esnext`. When `tsc` emits files, also set `rootDir`: it defaults to the
  folder holding `tsconfig.json`, so output can land in `dist/src/`.
- Use no option TypeScript 6 deprecates. `tsc` reports each as an error (TS5101 or TS5107), and
  TypeScript 7, the native compiler, drops them. Among them: `baseUrl`, `moduleResolution`
  `node`, `node10`, or `classic`, `target` `es5`, `downlevelIteration` (even `false`),
  `outFile`, `module` `amd`, `umd`, or `system`, and `esModuleInterop: false`. Use `paths`
  without `baseUrl`, and `nodenext` or `bundler` for module resolution.
  `"ignoreDeprecations": "6.0"` is a short bridge during an upgrade, not a fix. The `module Foo {}`
  namespace keyword is a compile error too; write `namespace Foo {}`, or better, a module file.

## Example Layouts

### TypeScript package in a monorepo

```text
packages/package-name/
  src/
    invoice-import/
      index.ts
      parse-csv.ts
      parse-csv.test.ts
      types.ts
```

### Small feature with local validation

```text
src/
  session-state/
    index.ts
    validate-session.ts
    validate-session.test.ts
```

### Node ESM scripts with a dedicated TypeScript project

```text
scripts/
  generate-catalog.mts
  refresh-manifest.mts
tsconfig.json
```

## Gotchas

- Node's TypeScript execution strips types; it does not replace a checker or make non-erasable TypeScript syntax safe in every runtime mode.
- A side effect at module top level — a `connect(...)` or `new Client(...)` bound at import — breaks `sideEffects: false` tree-shaking and makes import order significant; defer it to an exported factory.

## Before finishing

- Run the quick strict-TypeScript review pass in `./references/checklist.md`.
- No new `any` or unchecked cast without a strong reason.
- The types read clearly to someone who didn't write them.

## Sources

- TypeScript Handbook: <https://www.typescriptlang.org/docs/>
- TSConfig Reference: <https://www.typescriptlang.org/tsconfig>
- TypeScript 6.0 release notes: <https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html>

## Checklist

## Review Checklist

- External or untrusted data is validated at runtime before the rest of the code treats it as trusted.
- `any`, unchecked assertions, and wide casts are rare and justified.
- Types live close to the feature that owns them unless genuine sharing forces extraction.
- In multi-package repos, feature code stays under the owning package's `src/<feature>/` layout rather than under a global shared-types dump.
- Node-owned scripts use direct TypeScript execution when supported; `ts-node`, `tsx`, or build steps are added only for a real transform, compatibility, or packaging reason.
- Separate `tsconfig` project files exist when scripts, browser modules, and userscripts need different runtime assumptions.
- `.mts` is reserved for Node-run ESM scripts or entrypoints where the explicit module extension actually helps.
- Helpers, callbacks, components, and script-local functions use `const` arrow functions by default, with declaration forms reserved for overloads, generators, intentional hoisting, or API conventions.
- Complex unions, generics, or mapped types clarify the domain instead of obscuring it.
- The final code remains readable to an engineer who did not write the original types.
- No-build package runtime under `node_modules` emits JavaScript or uses `.mjs` plus JSDoc/checkJs instead of relying on Node type stripping.
- `tsconfig` sets `strict`, `types`, `target`, and `module` (directly or through a base it extends), sets `rootDir` when `tsc` emits files, and uses no option TypeScript 6 deprecates (`tsc` reports them as TS5101 or TS5107).

## Config templates

## Config Templates

Use these when the task needs concrete TypeScript project configuration rather than only structural advice.

### When to load this file

- The user asks for a `tsconfig` example or starter template.
- The repo mixes Node scripts, browser modules, and userscripts and needs separate project files.
- The task is about `.ts` versus `.mts` placement or how config globs should follow those file extensions.

### Available templates

- `./assets/web-pages-tsconfig.base.template.json` — base options copied from `web-pages/tsconfig.base.json`. This is a mixed web-oriented base and includes `allowJs` plus `verbatimModuleSyntax`.
- `./assets/web-pages-tsconfig.node-scripts.template.json` — copied from `web-pages/tsconfig.json` for Node ESM scripts such as `scripts/*.mts` and `scripts/*.ts`.
- `./assets/web-pages-tsconfig.web.template.json` — copied from `web-pages/tsconfig.web.json` for browser modules such as `src/features/**/*.js` and `src/features/**/*.mjs`.
- `./assets/web-pages-tsconfig.userscripts.template.json` — copied from `web-pages/tsconfig.userscripts.json` for `*.user.js`, `*.user.ts`, and related declaration files.

### Adaptation rules

- Treat these as starting points, not drop-in defaults for every repo.
- Keep the file-extension globs aligned with the actual runtime surface. If the repo uses `.mts` for Node-run ESM scripts, include them explicitly. If it uses only `.ts`, remove the unused globs instead of keeping noise.
- If the repo does not mix Deno with the same TypeScript base settings, remove `deno.ns` or split that concern into a Deno-specific config.
- If userscripts are TypeScript-authored, keep a separate userscripts project file so browser modules and userscript globals do not leak into each other.
- Pair these templates with the ESLint flat-config template in `ref-sp-js-javascript`/` when the repo also needs linting slices for scripts, browser modules, and userscripts.

---

# ref-spst-js-elysium

_When this applies: SwiftPost Elysium UI library reference. Use when: importing components from @swiftpost/elysium, choosing between base and enhanced UI primitives, wiring providers, or using Elysium-specific slots, sx utilities, and theme helpers._

# SwiftPost Elysium

## Purpose

Document the SwiftPost-specific UI layer built in `@swiftpost/elysium`. Use this skill when the task depends on package-specific imports, wrappers, theme helpers, or conventions that do not generalize to other projects.

## When to use this skill

- Importing or using any component from `@swiftpost/elysium`.
- Choosing between base (MUI wrapper) and enhanced components.
- Wiring Elysium providers or theme objects.
- Using Elysium-specific utilities like `spreadSx`.
- Confirming package-specific import paths or component names.

## Import Strategy

**Never import from `@mui/material` directly in the app package.** App UI goes through Elysium.

| What | Import From |
|------|-------------|
| MUI base components | `@swiftpost/elysium/ui/base/{ComponentName}` |
| Enhanced components | `@swiftpost/elysium/ui/{ComponentName}` |
| Hooks | `@swiftpost/elysium/ui/{hookName}` |
| Types (`SxProps`, `InferSlotsFromSlotProps`, etc.) | `@swiftpost/elysium/ui/types` |
| Style utilities (`spreadSx`) | `@swiftpost/elysium/utils/styles/sxProps` |
| Theme provider | `@swiftpost/elysium/core/ThemeProvider` |
| Cache provider | `@swiftpost/elysium/core/AppRouterCacheProvider` |
| Default theme | `@swiftpost/elysium/themes/gamut` |
| Theme factory | `@swiftpost/elysium/themes/createSiteTheme` |
| Base path helpers | `@swiftpost/elysium/utils/basePath` |
| Static theme options | `@swiftpost/elysium/themes/gamut/static` |
| Color tokens | `@swiftpost/elysium/colors/material` |
| MUI Icons | `@mui/icons-material` |

## The App Imports UI Only Through Elysium

Code in `packages/main` never imports from `@mui/material`. Base components come from
`@swiftpost/elysium/ui/base/<Name>`, and enhanced ones from `@swiftpost/elysium/ui/<Name>`. When a MUI
component has no alias yet, add a one-line alias file in `packages/elysium/ui/base/` first
(`export * from '@mui/material/<Name>'; export { default } from '@mui/material/<Name>';`), then import
that. Icons are the exception: import them from `@mui/icons-material`. Keeping MUI behind elysium is
what lets the library move to its own repository, or swap an implementation, without touching the sites.

## Base Components

Thin re-exports of MUI components. Import from `@swiftpost/elysium/ui/base/*`.

| Component | MUI Source | Notes |
|-----------|-----------|-------|
| `Alert` | `@mui/material/Alert` | |
| `Autocomplete` | `@mui/material/Autocomplete` | |
| `Box` | `@mui/material/Box` | |
| `Breadcrumbs` | `@mui/material/Breadcrumbs` | |
| `Button` | `@mui/material/Button` | For navigation, use `ButtonLink`. |
| `Card`, `CardContent`, `CardMedia` | `@mui/material/Card…` | For a clickable card, use `CardLink`. |
| `Chip` | `@mui/material/Chip` | |
| `Container`, `Divider`, `Grid`, `Paper` | `@mui/material/…` | |
| `IconButton` | `@mui/material/IconButton` | |
| `List`, `ListItem` | `@mui/material/List…` | |
| `Checkbox` | `@mui/material/Checkbox` | |
| `FormControl` | `@mui/material/FormControl` | |
| `FormLabel` | `@mui/material/FormLabel` | |
| `Link` | `@mui/material/Link` | Base link only. For navigation, use the enhanced `Link`. |
| `MenuItem` | `@mui/material/MenuItem` | |
| `Modal` | `@mui/material/Modal` | |
| `Radio` | `@mui/material/Radio` | |
| `RadioGroup` | `@mui/material/RadioGroup` | |
| `Select` | `@mui/material/Select` | |
| `Stack` | `@mui/material/Stack` | |
| `Text` | `@mui/material/Typography` | Always use `Text`, never `Typography`. |
| `TextField` | `@mui/material/TextField` | |

### Text Rename

MUI `Typography` is renamed to `Text` across the package.

```tsx
import Text from '@swiftpost/elysium/ui/base/Text';
import type { TextProps } from '@swiftpost/elysium/ui/base/Text';
```

## Enhanced Components

### Link, ButtonLink, CardLink

Client components that route site paths (`/about/`) through `next/link`, so the base path and prefetching
apply, and open full URLs as plain links. `Link` takes `external` (new tab, `rel="noopener"`) and
`inheritStyle`. A server page can render them, because the `component={NextLink}` hand-off happens inside
the client component.

### Image

`@swiftpost/elysium/ui/Image` uses `next/image` for imported images and falls back to a plain `<img>` for
address sources, adding the base path with `withBasePath`.

### ColorModeMenu

`@swiftpost/elysium/ui/ColorModeMenu` switches system, light and dark through MUI's `useColorScheme`. Pass
`labels` for another language. Needs a theme from `createSiteTheme`.

### ContentFittedStack

`@swiftpost/elysium/ui/ContentFittedStack` provides constrained centered content inside a full-width stack container.

### StackLayout

`@swiftpost/elysium/layouts/StackLayout` is the package layout primitive for full-height stacks with optional footer slots.

## Providers and Theme

- `@swiftpost/elysium/core/AppRouterCacheProvider` wraps the MUI Emotion cache for App Router.
- `@swiftpost/elysium/core/ThemeProvider` is the client wrapper around the theme.
- `@swiftpost/elysium/themes/createSiteTheme` builds a theme from static options and light and dark
  `SchemeColors`, as CSS variables with a `surface` palette (`alt`, `footer`, `footerText`,
  `footerLink`, `link`), a focus ring, flat buttons, and accent text in the link color.
- `@swiftpost/elysium/themes/gamut` exports Gamut, the default theme: giordytech's colors with
  Neve-like shapes and a system font.
- `@swiftpost/elysium/themes/gamut/static` exports SSR-safe values: `staticThemeOptions`,
  `containerMaxWidth`, `colorSchemeAttribute`, `darkSchemeClass`.

## Elysium-Specific Styling Helpers

- Use `spreadSx` from `@swiftpost/elysium/utils/styles/sxProps` when merging `sx` values.
- Use `InferSlotsFromSlotProps` from `@swiftpost/elysium/ui/types` when defining slot-based APIs.
- Wrap reusable UI primitives in `memo` and keep `componentBaseName` stable for CSS targeting.

For SwiftPost-specific styling guidance, see the `ref-spst-js-styling` skill.

---

# ref-spst-js-next

_When this applies: SwiftPost Site Template Next.js static-export conventions and constraints. Use when: creating pages, working with routing, managing client/server boundaries, or configuring Next.js in this template._

# SwiftPost Next.js Conventions

## Purpose

Define the Next.js-specific rules and constraints for this static-export project, with an emphasis on simple boundaries and maintainable patterns that fit a static site.

## When to use this skill

- Creating new pages or routes.
- Working with `'use client'` boundaries.
- Configuring Next.js (next.config.ts, metadata, etc.).
- Deciding between server and client components.

## Scope Boundaries

- Use this skill for the constraints that are specific to this template: static-export limits, the
  server-page pattern, base-path-aware links, metadata, and MDX rendering.
- Use `ref-sp-js-next` for portable Next.js guidance — App Router structure, general client/server boundary defaults, and framework integrations. This skill layers on top of it and does not restate it.
- Use `ref-spst-dev-site-architecture` when the question is about package boundaries or where a file belongs rather than a Next.js rule.

## Core Constraint: Static Export Only

This is a **frontend-only** Next.js 16 project exported as a static website (`output: 'export'`,
`trailingSlash: true`, unoptimized images). The following server features are **forbidden**:

- Server Actions
- API routes (`app/api/`); a route handler is allowed only with `export const dynamic = 'force-static'`,
  which writes it once at build time (the blog's `feed.xml`)
- Request-time rendering (`cookies()`, `headers()`, search params read on the server)
- Middleware (runs on server)
- ISR / revalidation

Dynamic routes set `export const dynamicParams = false` and list every page in `generateStaticParams`.
`sitemap.ts` and `robots.ts` set `dynamic = 'force-static'`. The build runs
`scripts/flattenSegments.mts` afterwards, so plain static hosts serve Next 16's prefetch files.

## Page Pattern

`page.tsx` is a **server component**: it exports `metadata` (or `generateMetadata`) and composes a
template, sections and content. Interactivity lives in small client components (`'use client'`) that the
page renders, such as `RequestForm`, `MobileMenu` or `ColorModeMenu`. Never mark a page as client.

```tsx
// app/services/page.tsx
import type { Metadata } from 'next';

import PageHeader from '@/components/PageHeader';
import { servicesPage } from '@/content/pages';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = pageMetadata(servicesPage);

const ServicesPage: React.FC = () => (
  <PageTemplate>
    <PageHeader title={servicesPage.title} intro={servicesPage.description} />
  </PageTemplate>
);

export default ServicesPage;
```

A new page also gets its entry in `content/pages.ts` (path, title, description), its path in
`app/sitemap.ts`, and, if it belongs in the menu, an entry in `navigation`.

A server component cannot hand a function to a client component: not `component={NextLink}`, not an
`sx` callback, not an event handler. Use elysium's client wrappers (`Link`, `ButtonLink`, `CardLink`), or
make the piece that needs the function a client component.

## Metadata

`pageMetadata` in `src/lib/metadata.ts` builds title, description, canonical address and Open Graph
from a page's content entry; the root layout sets the title template (`%s · Site name`), `metadataBase`
and the RSS link. Next merges metadata one level deep, so a page that sets `openGraph` itself must repeat
the shared fields: use `pageMetadata` instead.

## Routing, Links and the Base Path

- The base path comes from `SITE_BASE_PATH` at build time (`/repo-name` for a GitHub Pages project
  site; CI sets it). `next.config.ts` validates it and exposes it as `NEXT_PUBLIC_BASE_PATH`.
- **Never use `next/link` or MUI `href` directly** for site paths. Use `Link`, `ButtonLink` or `CardLink`
  from elysium, which go through `next/link` and get the base path.
- **Never use `next/image` or a raw `<img>`** for site images. Use elysium's `Image`, which adds the base
  path to plain addresses; in CSS `url()`, wrap the path with `withBasePath`.
- Paths end with `/`, matching `trailingSlash`.

## MDX

Blog posts and legal pages are MDX compiled on the server at build time by `renderMdx`
(`@mdx-js/mdx` `evaluate`, with `remark-gfm`, `remark-directive` and the local `remarkCallouts`). Front
matter is read with `gray-matter`. See `packages/main/src/features/blog/AGENTS.md`.

## Static Theme Access

Server components read theme values from `@/styles/staticTheme` (`staticTheme`, `containerMaxWidth`,
`darkSchemeClass`), never from the client theme:

```tsx
import { staticTheme } from '@/styles/staticTheme';

const spacing = staticTheme.spacing(2); // '1rem'
```

---

# ref-spst-js-styling

_When this applies: SwiftPost Site Template styling guidance for Elysium/MUI components, sx merging, Slots and SlotProps APIs, responsive layout, and theme-token use. Use when: building UI in packages/main or packages/elysium, creating reusable styled components, shaping slot APIs, or reviewing visual/layout styling._

# SwiftPost Styling

## Purpose

Define how styling should be authored in the SwiftPost Site Template so UI remains theme-aware, responsive, override-friendly, and consistent with the local `@swiftpost/elysium` layer. Use this skill for concrete styling decisions in this repository rather than generic CSS or MUI advice.

## When To Use This Skill

- Building or reviewing styled UI in `packages/main` or `packages/elysium`.
- Creating reusable components that expose `slots`, `slotProps`, or `sx`.
- Merging incoming `sx` with component defaults.
- Choosing whether a visual rule belongs in component `sx`, the theme, a slot prop, or global CSS.
- Reviewing responsive layout, stable component sizing, or theme token usage.

## Related Skills

- Load `ref-spst-js-elysium` when you need exact component imports, wrapper names, theme exports, or Elysium helper APIs.
- Load `ref-spst-dev-site-architecture` when the styling question also affects package boundaries, route structure, feature placement, or reusable component ownership.
- Load `ref-spst-dev-code-conventions` when the styling change also needs TypeScript, React, hook, or component-quality guidance.

## Inspect First

Before changing styling, inspect the nearest existing component and its import layer:

1. Confirm whether the file lives in `packages/main` or `packages/elysium`.
2. Check existing Elysium component imports before introducing new base primitives.
3. Check whether the component already exposes `sx`, `slotProps`, `slots`, `className`, or fixed dimensions.
4. Check whether a value already exists in `packages/main/src/styles/staticTheme.ts`, `packages/main/src/styles/theme.ts`, or `packages/elysium/themes/gamut` before adding magic numbers.
5. If changing layout, check mobile and desktop behavior, not only the viewport in front of you.

## Core Workflow

1. Keep styling local to the component that owns the visual behavior.
2. Promote repeated values into the local theme or a shared component only when repetition is real and meaningful.
3. Use Elysium wrappers instead of direct MUI imports, except for MUI icons.
4. Expose `sx` and slot props on reusable components so callers can extend styling without reaching into implementation details.
5. Merge `sx` arrays with `spreadSx`; never replace incoming styles accidentally.
6. Define responsive behavior mobile-first and give fixed-format controls stable dimensions.
7. Validate with lint/type-check, and use browser screenshots or manual viewport checks for layout-sensitive changes.

## Import Rules

In `packages/main`, app UI should go through Elysium:

| Need | Import |
| --- | --- |
| Base MUI primitive | `@swiftpost/elysium/ui/base/{ComponentName}` |
| Enhanced Elysium component | `@swiftpost/elysium/ui/{ComponentName}` |
| Elysium layout primitive | `@swiftpost/elysium/layouts/{ComponentName}` |
| `SxProps`, `Theme`, `InferSlotsFromSlotProps` | `@swiftpost/elysium/ui/types` |
| `spreadSx` | `@swiftpost/elysium/utils/styles/sxProps` |
| Static theme values | `@/styles/staticTheme` |
| MUI icons | `@mui/icons-material` |

Do not import app UI primitives directly from `@mui/material`. If the Elysium layer is missing a wrapper the app genuinely needs, add or expose it in `packages/elysium` first.

## `sx` Rules

- Accept `sx?: SxProps` on reusable visual components unless there is a concrete reason not to.
- Treat incoming `sx` as additive caller intent.
- Use `spreadSx(sx)` when composing arrays because `SxProps` may already be an array.
- Put component defaults first and caller overrides last when the caller should be able to override them.
- Keep `sx` objects readable; extract a named constant only when it removes noise or avoids duplication.
- Prefer theme tokens, responsive objects, and component props over ad hoc CSS strings.

Example default-plus-override merge:

```tsx
<Stack
  sx={[
    { width: '100%', minHeight: 0 },
    ...spreadSx(slotProps.root.sx),
    ...spreadSx(sx),
  ]}
>
  {children}
</Stack>
```

## Slots And SlotProps

Use Slots and SlotProps for reusable components that need overridable internal elements. Do not add slots to one-off page sections where ordinary composition is clearer.

Default pattern:

```tsx
import { memo } from 'react';
import Box from '@swiftpost/elysium/ui/base/Box';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import type { InferSlotsFromSlotProps, SxProps } from '@swiftpost/elysium/ui/types';
import { spreadSx } from '@swiftpost/elysium/utils/styles/sxProps';

const componentBaseName = 'feature-panel';

interface SlotProps {
  root: {
    children: React.ReactNode;
    sx?: SxProps;
  };
  header?: {
    children: React.ReactNode;
    sx?: SxProps;
  };
}

interface Props {
  slots?: Partial<InferSlotsFromSlotProps<SlotProps>>;
  slotProps: SlotProps;
  sx?: SxProps;
}

const FeaturePanel: React.FC<Props> = ({ slots, slotProps, sx }) => {
  const Root = slots?.root ?? Stack;
  const Header = slots?.header ?? Box;

  return (
    <Root
      className={componentBaseName}
      sx={[{ width: '100%' }, ...spreadSx(slotProps.root.sx), ...spreadSx(sx)]}
    >
      {slotProps.header != null && (
        <Header
          className={`${componentBaseName}-header`}
          sx={[{ width: '100%' }, ...spreadSx(slotProps.header.sx)]}
        >
          {slotProps.header.children}
        </Header>
      )}
      {slotProps.root.children}
    </Root>
  );
};

export type FeaturePanelProps = Props;
export default memo(FeaturePanel);
```

Slot rules:

- Name slots after their role in the component, not after the current HTML tag.
- Use `Partial<InferSlotsFromSlotProps<SlotProps>>` for optional slot overrides.
- Keep `slotProps` typed and explicit; avoid loose records of arbitrary props.
- Use a stable kebab-case `componentBaseName` for class names when internal parts need CSS targeting.
- Wrap reusable components in `memo` unless local state, refs, or behavior make that inappropriate.
- Do not expose slots only to work around a poor component boundary. Split or compose the component first.

## Responsive Layout

- Write mobile-first base styles and override at larger breakpoints.
- Prefer MUI responsive objects for simple breakpoint changes.
- Use stable dimensions for controls, grids, tiles, boards, toolbars, and media regions so labels, hover states, and loading text do not shift layout.
- Use `minWidth: 0` on flex/grid children that contain text and need to shrink.
- Use `overflow`, wrapping, or smaller local typography intentionally when content can be long.
- Do not scale font sizes with viewport width. Use component-appropriate typography variants and breakpoint-specific values when needed.

Example:

```tsx
sx={{
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) auto' },
  gap: { xs: 2, md: 3 },
  minWidth: 0,
}}
```

## Theme And Tokens

- Use `staticTheme` from `@/styles/staticTheme` for static app values that need to be available outside client-only theme callbacks.
- Use Elysium theme exports from `@swiftpost/elysium/themes/gamut` or `@swiftpost/elysium/themes/gamut/static` when working inside the Elysium package.
- Use spacing, palette, typography, and breakpoint tokens rather than repeating raw values.
- Change colors in the theme (`packages/elysium/themes/gamut`, or a new theme built with `createSiteTheme`) instead of scattering color literals.
- Add theme tokens only when they represent a reusable product decision, not a single local spacing tweak.

## Global CSS

There is no global stylesheet. `CssBaseline` (with `enableColorScheme`) in the root layout is the only
global reset, and the theme owns document-wide defaults (font, colors, focus ring). Style components with
`sx`, theme component overrides, or a wrapper component; long-form text goes inside `Prose`.

## Light and Dark Schemes

- Colors are CSS variables switched by a class on `<html>`; `InitColorSchemeScript` sets it before the
  page shows. Use palette paths (`text.secondary`, `surface.alt`, `surface.link`, `primary.main`), which
  follow the scheme, never hex values in components.
- A server component cannot use `theme.applyStyles`; target dark mode with the
  `.${darkSchemeClass} &` selector from `@/styles/staticTheme`.
- Check every new color in both schemes; text needs 4.5:1 against its background.

## Review Checklist

- Imports go through Elysium in app code.
- Incoming `sx` and slot `sx` are merged, not overwritten.
- Slot names describe roles and class names use a stable `componentBaseName`.
- Responsive behavior is mobile-first and text cannot overlap adjacent UI.
- Fixed-format UI has stable dimensions.
- Theme values are reused where they already exist.
- Global CSS changes are truly global.
- The change has been validated with `yarn lint:ci && yarn typecheck:ci` when behavior or TypeScript surfaces changed.
