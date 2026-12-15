---
name: ref-spst-dev-main-package
description: "SwiftPost main app package overview. Use when: working in packages/main, placing app code, understanding package boundaries, or deciding whether logic belongs in the app package versus another package."
metadata:
  shareable-skills.owner-prefix: "spst"
  shareable-skills.owner: "swiftpostlabs/swiftpost-site-template"
  shareable-skills.domain: "dev"
  shareable-skills.visibility: "repo-local"
  shareable-skills.reason: "This skill documents the template's local packages/main app package."
---

# SwiftPost Main

## Purpose

Clarify the role of `packages/main` as the deployed Next.js app package. Use this skill for package-specific boundaries, entry points, and responsibilities that are specific to SwiftPost's application shell.

## When to use this skill

- Adding or moving code inside `packages/main`.
- Deciding whether logic belongs in the app package or another package.
- Working on route entry points, shared app components, templates, or app-local theme wrappers.

## Package Responsibility

`packages/main` is the deployable Next.js application. It should compose UI and features, not duplicate shared infra that belongs elsewhere.

- Put shared lint and TS config concerns in `@swiftpost/config`.
- Put shared UI primitives and wrappers in `@swiftpost/elysium`.
- Keep app-specific pages, templates, components, and app wiring in `packages/main`.

## Main Entry Points

- `src/app/` for App Router pages, the root layout, `sitemap.ts`, `robots.ts` and the RSS feed.
- `src/content/` for every word and setting the site shows (`site.ts`, `pages.ts`, page texts, projects,
  blog posts, legal MDX).
- `src/components/` for generic sections and frame pieces.
- `src/templates/` for page templates (`PageTemplate`, `BlogPostTemplate`, `LegalPageTemplate`).
- `src/features/` for domain logic (`blog`, `projects`, `legal`).
- `src/lib/metadata.ts` for page metadata.
- `src/styles/` for re-exports of the elysium theme like `staticTheme`.
- `next.config.ts` for static export and the base path.

## Package-Specific Notes

- The app depends on `@swiftpost/elysium` for UI and `@swiftpost/config` for tooling.
- `next.config.ts` sets `output: 'export'`, `trailingSlash`, and the base path from `SITE_BASE_PATH`.
- `packages/main/AGENTS.md` lists the folders and the package's rules in detail.
- Prefer thin route entry points and keep reusable UI logic out of the route file when possible.

## Building on Windows

Git Bash rewrites command-line arguments and settings that start with `/` into Windows paths. For
example, `SITE_BASE_PATH=/my-site yarn build` arrives as `C:/Program Files/Git/my-site`, and
`next.config.ts` rejects it. Turning the rewrite off with `MSYS_NO_PATHCONV=1` breaks Yarn's own
launcher, so it is not a workaround. Set the variable from PowerShell instead
(`$env:SITE_BASE_PATH='/my-site'; yarn build`), or from cmd. CI runs on Linux and is not affected.

For framework-wide rules that can apply to other Next.js projects, see the shared `ref-sp-js-next` skill. For this repo's structure, see the `ref-spst-dev-site-architecture` skill.
