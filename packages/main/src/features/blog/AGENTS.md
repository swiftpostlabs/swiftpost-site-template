# packages/main/src/features/blog

The MDX blog: posts are files in `src/content/blog/`, read and compiled at build time.

## What it holds

- `posts.ts`: reads and validates posts (`getPosts`, `getPost`, `seriesPosts`), `postPath`, `formatDate`.
  Fails the build with the file name when front matter is wrong.
- `renderMdx.tsx`: compiles MDX on the server with `@mdx-js/mdx` `evaluate`, with `remark-gfm`,
  `remark-directive` and `remarkCallouts`; also used for the legal pages.
- `remarkCallouts.ts`: turns `:::note|tip|info|success|warning|caution|danger[Title]` blocks into callouts
  and `:::details[Summary]` into a collapsible section; any other directive is shown as written.
- `components/mdxComponents.tsx`: how Markdown elements render, and the components posts may use by name
  (`Callout`, `ButtonLink`, `Image`).
- `components/Callout.tsx`, `components/PostCard.tsx`.

## Post front matter

`title`, `description` and `date` (`YYYY-MM-DD`) are required. Optional: `author`, `tags` (list),
`series`, `image` (path in `public/`) with `imageAlt`, `slug` (instead of the file name), `draft: true`
(shown only in `yarn dev`). Addresses are lowercase letters, digits and dashes.

## Rules

- A component offered to posts is added to `mdxComponents` and listed in the sample post
  `content/blog/writing-posts.mdx`, which documents what posts can do.
- Override props in `mdxComponents` are typed by hand (`React.ComponentProps<'a'>`): `@types/mdx` relies
  on the global `JSX` namespace that React 19 removed.
- No syntax-highlighting or other MDX plugin without asking: each is a new dependency.
- In MDX, `{` and `<` start code and components; posts escape them as `\{` and `\<`.
