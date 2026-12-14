/**
 * The folder the static site is served from, such as `/my-site`, or empty. The app's `next.config.ts`
 * exposes it as `NEXT_PUBLIC_BASE_PATH`.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Prefixes a root-relative address (`/images/a.png`) with the base path. Next does this for its own links and
 * imported images, but not for a plain `<img src>` or a CSS `url()`. Full URLs and relative paths pass through.
 */
export const withBasePath = (src: string) =>
  src.startsWith('/') && !src.startsWith('//') ? `${basePath}${src}` : src;
