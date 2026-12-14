import Text from '@swiftpost/elysium/ui/base/Text';
import type { Metadata } from 'next';

import CardGrid from '@/components/CardGrid';
import PageHeader from '@/components/PageHeader';
import { blogPage } from '@/content/pages';
import PostCard from '@/features/blog/components/PostCard';
import { getPosts } from '@/features/blog/posts';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = pageMetadata(blogPage);

/** Every published post, newest first. */
const BlogPage: React.FC = () => {
  const posts = getPosts();
  return (
    <PageTemplate>
      <PageHeader title={blogPage.title} intro={blogPage.description} />
      {posts.length === 0 ?
        <Text>{blogPage.emptyText}</Text>
      : <CardGrid>
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </CardGrid>
      }
    </PageTemplate>
  );
};

export default BlogPage;
