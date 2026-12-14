import type { MetadataRoute } from 'next';

import {
  aboutPage,
  blogPage,
  contactPage,
  homePage,
  privacyPage,
  projectsPage,
  termsPage,
} from '@/content/pages';
import { projects } from '@/content/projects';
import { getPosts, postPath } from '@/features/blog/posts';
import { projectPath } from '@/features/projects/projects';
import { absoluteUrl } from '@/lib/metadata';

/** Written once at build time as `sitemap.xml`. */
export const dynamic = 'force-static';

/** Every page search engines should find. Add a new page's path here. */
const sitemap = (): MetadataRoute.Sitemap => [
  ...[
    homePage.path,
    aboutPage.path,
    projectsPage.path,
    blogPage.path,
    contactPage.path,
    privacyPage.path,
    termsPage.path,
  ].map((path) => ({ url: absoluteUrl(path) })),
  ...projects.map(({ slug }) => ({ url: absoluteUrl(projectPath(slug)) })),
  ...getPosts().map(({ slug, date }) => ({
    url: absoluteUrl(postPath(slug)),
    lastModified: date,
  })),
];

export default sitemap;
