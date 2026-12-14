# packages/main

The deployable site: a Next.js App Router app built as a static export (`output: 'export'`) into `out/`.
Derived sites change `src/content/`, the theme, and pages; components stay generic.

## What it holds

- `src/app/`: routes. Each `page.tsx` is a server component that exports `metadata` (through
  `pageMetadata` in `src/lib/metadata.ts`) and composes a template, sections and content. Also
  `layout.tsx` (theme, color-scheme script, cookie notice), `not-found.tsx`, `sitemap.ts`, `robots.ts`,
  and `blog/feed.xml/route.ts` (RSS).
- `src/content/`: every word the site shows, and its settings. See `src/content/AGENTS.md`.
- `src/components/`: generic sections and frame pieces: `Header`, `MobileMenu`, `Footer`, `TopBar`,
  `SkipLink`, `Logo`, `Section` (full-width band, tones `plain`, `alt`, `primary`), `Hero`, `FeatureGrid`,
  `CardGrid`, `PageHeader` (breadcrumbs, title, intro), `Prose` (long text), `ContactBand`,
  `ContactLines`, `RequestForm` (mailto, no backend), `CookieConsent`, and `icons.ts` (icon names content
  may use).
- `src/templates/`: `PageTemplate` (variants `fitted` for text pages, `bands` for pages of `Section`s),
  `BlogPostTemplate`, `LegalPageTemplate`.
- `src/features/`: `blog` (MDX posts, see `src/features/blog/AGENTS.md`), `projects` (paths and lookups
  for `content/projects.ts`, `ProjectCard`), `legal` (reads `content/legal/*.mdx`).
- `src/lib/metadata.ts`: `pageMetadata` (title, description, canonical, Open Graph) and `absoluteUrl`.
- `src/styles/`: re-exports of the elysium theme (`theme`) and its static values (`staticTheme`,
  `containerMaxWidth`, `colorSchemeAttribute`, `darkSchemeClass`).
- `public/`: files served as is; images go in `public/images/`.

## Rules

- **Static export only**: no server actions, API routes, middleware, request-time data, or revalidation.
  A dynamic route sets `dynamicParams = false` and lists its pages in `generateStaticParams`; a route
  handler or metadata file sets `dynamic = 'force-static'`.
- **Pages stay server components.** Interactivity lives in small client components (`'use client'`) that
  a page renders; never mark a page itself as client.
- **No text in components.** Wording, paths and settings come from `src/content/`; a new page adds its
  entry (path, title, description) to `content/pages.ts` and its path to `app/sitemap.ts`.
- **UI through elysium**: import components from `@swiftpost/elysium/ui/base/<Name>` and
  `@swiftpost/elysium/ui/<Name>`, never from `@mui/material`; add a one-line alias in elysium when one
  is missing. Icons come from `@mui/icons-material`.
- **Links and images through elysium**: `Link`, `ButtonLink`, `CardLink`, `Image`. They add the base path;
  a raw `<a href="/...">`, MUI `Button href`, or `<img src="/...">` breaks on a site served from a sub-path.
- **Colors from the theme**, never literals: palette paths such as `text.secondary`, `surface.alt`,
  `surface.link`. Check new colors in both light and dark mode.
- **Base path**: set at build time with `SITE_BASE_PATH=/repo-name` (CI does this for GitHub Pages); `yarn
  dev` runs at the root. In Git Bash on Windows, set it from PowerShell or cmd, since Git Bash rewrites
  `/repo-name` into a Windows path.
- After changing routes, content or config, run `yarn build` and check the route list it prints.
