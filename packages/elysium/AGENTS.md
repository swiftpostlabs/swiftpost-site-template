# packages/elysium

The reusable UI library: MUI aliases, theme, layouts and Next-aware components. It is meant to move to
its own repository, so it never imports from `packages/main` or reads app content.

## What it holds

- `ui/base/*`: one-line aliases of MUI components (`Text` is `Typography`); import them, not
  `@mui/material`, so a site can swap implementations.
- `ui/Link`, `ui/ButtonLink`, `ui/CardLink`: client components that navigate through `next/link` for
  site paths (base path, prefetch) and open full URLs normally; `external` opens a new tab.
- `ui/Image`: `next/image` for imported images, a plain `<img>` with the base path otherwise.
- `ui/ColorModeMenu`: system, light or dark, with translatable `labels`.
- `ui/ContentFittedStack`, `layouts/StackLayout`: the page width and the full-height frame.
- `themes/createSiteTheme.ts`: builds a theme with light and dark color schemes as CSS variables and the
  `surface` palette (`alt`, `footer`, `footerText`, `footerLink`, `link`).
- `themes/gamut/`: the default theme; `static.ts` holds what server code may read (`staticThemeOptions`,
  `containerMaxWidth`, `colorSchemeAttribute`, `darkSchemeClass`).
- `core/`: `ThemeProvider`, `AppRouterCacheProvider` (Emotion cache for the App Router).
- `utils/basePath.ts`, `utils/styles/sxProps.ts` (`spreadSx`).

## Rules

- A component that passes a function or component to MUI (`component={NextLink}`, an `sx` callback) is a
  client component (`'use client'`): server pages cannot send functions to the client.
- A new theme is a folder in `themes/` calling `createSiteTheme`, with its own `static.ts`.
- Text colors keep at least 4.5:1 contrast against their background in both schemes.
- Reusable components follow the slots pattern in `ref-spst-js-styling` and merge `sx` with `spreadSx`.
