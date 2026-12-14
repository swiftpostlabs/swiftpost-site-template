import { blogPage } from '@/content/pages';
import { site } from '@/content/site';
import { getPosts, postPath } from '@/features/blog/posts';
import { absoluteUrl } from '@/lib/metadata';

/** Written once at build time as `blog/feed.xml`. */
export const dynamic = 'force-static';

const escapeXml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** The blog's RSS feed, for feed readers. */
export const GET = () => {
  const items = getPosts()
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${absoluteUrl(postPath(post.slug))}</link>
      <guid>${absoluteUrl(postPath(post.slug))}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>
    </item>`,
    )
    .join('\n');
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(`${site.name} · ${blogPage.title}`)}</title>
    <link>${absoluteUrl(blogPage.path)}</link>
    <description>${escapeXml(blogPage.description)}</description>
    <language>${site.language}</language>
${items}
  </channel>
</rss>
`;
  return new Response(feed, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
