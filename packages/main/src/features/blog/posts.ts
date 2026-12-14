import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';

import { blogPage } from '@/content/pages';
import { site } from '@/content/site';

/** The folder of posts: one `.mdx` (or `.md`) file each, named after its address unless the post sets `slug`. */
const postsDir = path.join(process.cwd(), 'src', 'content', 'blog');

/** A post's front matter: the YAML block between `---` lines at the top of its file. */
export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** `YYYY-MM-DD`. */
  date: string;
  author: string;
  tags: readonly string[];
  /** Posts of one series share a name, and the post page lists the others. */
  series?: string;
  /** A path in `public/` for the post's cover and share image. */
  image?: string;
  imageAlt?: string;
  /** A draft is built in `yarn dev` only. */
  draft: boolean;
}

export interface Post extends PostMeta {
  /** The MDX body, front matter removed. */
  source: string;
}

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

const fail = (file: string, problem: string): never => {
  throw new Error(`Blog post ${file}: ${problem}`);
};

const requiredText = (
  data: Record<string, unknown>,
  key: string,
  file: string,
) => {
  const value = data[key];
  return typeof value === 'string' && value.trim() !== '' ?
      value
    : fail(file, `front matter needs "${key}" as text`);
};

const optionalText = (
  data: Record<string, unknown>,
  key: string,
  file: string,
) => {
  const value = data[key];
  if (value === undefined) {
    return undefined;
  }
  return typeof value === 'string' ? value : (
      fail(file, `"${key}" must be text`)
    );
};

/** YAML reads an unquoted 2026-01-31 as a date: both forms are accepted. */
const dateText = (data: Record<string, unknown>, file: string) => {
  const value = data.date;
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : value;
  return typeof text === 'string' && isoDate.test(text) ?
      text
    : fail(file, 'front matter needs "date" as YYYY-MM-DD');
};

const parsePost = (file: string): Post => {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { data, content } = matter(raw) as unknown as {
    data: Record<string, unknown>;
    content: string;
  };
  const tags = data.tags ?? [];
  if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== 'string')) {
    fail(file, '"tags" must be a list of text');
  }
  const slug = optionalText(data, 'slug', file) ?? file.replace(/\.mdx?$/, '');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail(
      file,
      `"${slug}" is not a valid address: use lowercase letters, digits and dashes`,
    );
  }
  return {
    slug,
    title: requiredText(data, 'title', file),
    description: requiredText(data, 'description', file),
    date: dateText(data, file),
    author: optionalText(data, 'author', file) ?? site.author.name,
    tags: tags as string[],
    series: optionalText(data, 'series', file),
    image: optionalText(data, 'image', file),
    imageAlt: optionalText(data, 'imageAlt', file),
    draft: data.draft === true,
    source: content,
  };
};

const showDrafts = process.env.NODE_ENV === 'development';

/** Every published post, newest first. Read at build time: a static export has no server to read them later. */
export const getPosts = (): Post[] => {
  const posts = fs
    .readdirSync(postsDir)
    .filter((file) => /\.mdx?$/.test(file))
    .map(parsePost)
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
  const seen = new Set<string>();
  for (const { slug } of posts) {
    if (seen.has(slug)) {
      throw new Error(`Two blog posts share the address "${slug}"`);
    }
    seen.add(slug);
  }
  return posts;
};

export const getPost = (slug: string) =>
  getPosts().find((post) => post.slug === slug);

export const postPath = (slug: string) => `${blogPage.path}${slug}/`;

/** The other posts of a post's series, oldest first, as a reading order. */
export const seriesPosts = (post: PostMeta) =>
  post.series === undefined ?
    []
  : getPosts()
      .filter((other) => other.series === post.series)
      .reverse();

/** A date as the site's language writes it, such as "15 December 2026". */
export const formatDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString(site.language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
