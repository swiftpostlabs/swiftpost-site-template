import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getPost, getPosts, postPath } from '@/features/blog/posts';
import { pageMetadata } from '@/lib/metadata';
import BlogPostTemplate from '@/templates/BlogPostTemplate';

interface Props {
  params: Promise<{ slug: string }>;
}

/** A static export builds only the posts listed here. */
export const dynamicParams = false;

export const generateStaticParams = () =>
  getPosts().map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const post = getPost((await params).slug);
  return post === undefined ?
      {}
    : pageMetadata({
        title: post.title,
        description: post.description,
        path: postPath(post.slug),
        image: post.image,
        article: { publishedTime: post.date, authors: [post.author] },
      });
};

const PostPage = async ({ params }: Props) => {
  const post = getPost((await params).slug);
  if (post === undefined) {
    notFound();
  }
  return <BlogPostTemplate post={post} />;
};

export default PostPage;
