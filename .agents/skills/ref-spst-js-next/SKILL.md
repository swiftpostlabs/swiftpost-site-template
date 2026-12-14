---
name: ref-spst-js-next
description: "SwiftPost Site Template Next.js static-export conventions and constraints. Use when: creating pages, working with routing, managing client/server boundaries, or configuring Next.js in this template."
metadata:
  shareable-skills.owner-prefix: "spst"
  shareable-skills.owner: "swiftpostlabs/swiftpost-site-template"
  shareable-skills.domain: "js"
  shareable-skills.visibility: "repo-local"
  shareable-skills.reason: "This skill contains Next.js guidance specific to this template's static-export setup."
---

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
