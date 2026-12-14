import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';

/** A legal page's MDX and its last update, from `src/content/legal/<name>.mdx`. */
export const readLegalPage = (name: 'privacy' | 'terms') => {
  const raw = fs.readFileSync(
    path.join(process.cwd(), 'src', 'content', 'legal', `${name}.mdx`),
    'utf8',
  );
  const { data, content } = matter(raw) as unknown as {
    data: { updated?: unknown };
    content: string;
  };
  const updated =
    data.updated instanceof Date ? data.updated.toISOString().slice(0, 10)
    : typeof data.updated === 'string' ? data.updated
    : undefined;
  return { source: content, updated };
};
