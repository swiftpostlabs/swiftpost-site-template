import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';

import { mdxComponents } from '@/features/blog/components/mdxComponents';
import remarkCallouts from '@/features/blog/remarkCallouts';

/**
 * Compiles a post's MDX and renders it, on the server at build time. GitHub-flavored Markdown (tables, task
 * lists, strikethrough, autolinks, footnotes) and `:::` callouts are on.
 */
export const renderMdx = async (source: string) => {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm, remarkDirective, remarkCallouts],
  });
  return <Content components={mdxComponents} />;
};
