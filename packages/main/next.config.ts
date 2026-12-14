import type { NextConfig } from 'next';

/**
 * The folder the built site is served from, such as `/my-site` for a GitHub Pages project site, or empty
 * for a domain's root. Set at build time (`SITE_BASE_PATH=/my-site yarn build`); a static export writes it
 * into every address.
 */
const basePath = process.env.SITE_BASE_PATH ?? '';
if (basePath !== '' && !/^(\/[\w.~-]+)+$/.test(basePath)) {
  throw new Error(
    `SITE_BASE_PATH must be empty or a path such as /my-site (leading slash, no trailing slash); got "${basePath}"`,
  );
}

const nextConfig: NextConfig = {
  // Plain files for any static host: no Node server, no request-time rendering.
  output: 'export',
  basePath,
  // `/about/` is written as `about/index.html`, which every static server finds without rewrites.
  trailingSlash: true,
  images: { unoptimized: true },
  // Exposed to the browser so plain <img> and asset links can prefix the base path.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Next would otherwise write its own AGENTS.md and CLAUDE.md on every `next dev`; this repo's are by hand.
  agentRules: false,
};

export default nextConfig;
