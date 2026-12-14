import type { Metadata } from 'next';

import { site } from '@/content/site';

interface PageMetadataInput {
  title: string;
  description: string;
  /** The page's path, such as `/about/`: it becomes the canonical address. */
  path: string;
  /** A path in `public/`, for a page with its own share image; the site's preview otherwise. */
  image?: string;
  /** For a blog post: makes Open Graph call the page an article. */
  article?: { publishedTime: string; authors: readonly string[] };
}

const shareImages = (image: string | undefined) => {
  if (image !== undefined && image !== '') {
    return [{ url: image }];
  }
  if (site.sharePreview.src === '') {
    return undefined;
  }
  return [
    {
      url: site.sharePreview.src,
      width: site.sharePreview.width,
      height: site.sharePreview.height,
      alt: site.sharePreview.alt,
    },
  ];
};

/**
 * A page's metadata: title, description, canonical address and share preview. Next merges Open Graph one level
 * deep, so a page that sets its own replaces the layout's: this repeats the shared fields.
 */
export const pageMetadata = ({
  title,
  description,
  path,
  image,
  article,
}: PageMetadataInput): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: site.name,
    locale: site.locale,
    images: shareImages(image),
    ...(article === undefined ?
      { type: 'website' }
    : {
        type: 'article',
        publishedTime: article.publishedTime,
        authors: [...article.authors],
      }),
  },
});

/** A full address on the published site, for feeds and the sitemap. */
export const absoluteUrl = (path: string) => `${site.url}${path}`;
