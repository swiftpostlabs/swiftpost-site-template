# packages/main/src/content

Everything the site says and the settings a derived site changes. Components import from here and hold
no text of their own.

## What it holds

- `site.ts`: name, published URL, language and locale, tagline, description, author, contact details
  (empty values hide their links), social links, share image, feature switches
  (`features.cookieConsent`), template credit.
- `pages.ts`: each page's path, title, description and wording; `navigation` (header menu),
  `footerLinks`, and `frameText` (menu labels, skip link, cookie notice, color-mode labels).
- `home.ts`, `about.ts`: the text of those pages.
- `projects.ts`: the `Project` list for the projects pages and the home page.
- `blog/*.mdx`: blog posts. See `../features/blog/AGENTS.md` for the front matter.
- `legal/privacy.mdx`, `legal/terms.mdx`: legal text in MDX, with an `updated` date in front matter.

## Rules

- Keep copy verbatim when the person supplies it; do not reword it.
- Paths end with `/` (`/about/`), matching `trailingSlash: true`.
- Icons in content are names from `components/icons.ts`; add an icon there to offer a new one.
- `site.ts` is typed by `SiteConfig` so values stay editable; page wording uses `as const`.
- The legal texts are templates, not legal advice: keep their warning until a person has replaced the
  bracketed parts.
