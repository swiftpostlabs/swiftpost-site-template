import Chip from '@swiftpost/elysium/ui/base/Chip';
import Divider from '@swiftpost/elysium/ui/base/Divider';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import Image from '@swiftpost/elysium/ui/Image';
import Link from '@swiftpost/elysium/ui/Link';

import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { blogPage } from '@/content/pages';
import {
  formatDate,
  postPath,
  seriesPosts,
  type Post,
} from '@/features/blog/posts';
import { renderMdx } from '@/features/blog/renderMdx';
import PageTemplate from '@/templates/PageTemplate';

interface Props {
  post: Post;
  seriesLabel?: string;
}

/** A blog post: title, date and author, cover, the rendered MDX, the rest of its series, and a way back. */
const BlogPostTemplate = async ({
  post,
  seriesLabel = 'In this series',
}: Props) => {
  const series = seriesPosts(post);
  return (
    <PageTemplate>
      <Stack component="article" spacing={4}>
        <PageHeader
          title={post.title}
          intro={post.description}
          parents={[{ href: blogPage.path, label: blogPage.title }]}
          meta={
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              alignItems="center"
            >
              <Text
                color="text.secondary"
                component="time"
                dateTime={post.date}
              >
                {formatDate(post.date)}
              </Text>
              <Text color="text.secondary">{`· ${post.author}`}</Text>
              {post.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Stack>
          }
        />
        {post.image !== undefined && (
          <Image
            source={post.image}
            alt={post.imageAlt ?? ''}
            style={{
              width: '100%',
              maxHeight: 480,
              objectFit: 'cover',
              borderRadius: 8,
            }}
          />
        )}
        <Prose>{await renderMdx(post.source)}</Prose>
      </Stack>
      {series.length > 1 && (
        <Stack component="nav" aria-label={seriesLabel} spacing={1}>
          <Divider />
          <Text variant="h5" component="h2" paddingTop={2}>
            {`${seriesLabel}: ${post.series ?? ''}`}
          </Text>
          <Stack component="ol" spacing={0.5} sx={{ paddingLeft: 3 }}>
            {series.map((each) => (
              <li key={each.slug}>
                {each.slug === post.slug ?
                  <Text component="span" fontWeight={700} aria-current="page">
                    {each.title}
                  </Text>
                : <Link href={postPath(each.slug)}>{each.title}</Link>}
              </li>
            ))}
          </Stack>
        </Stack>
      )}
      <Link href={blogPage.path}>{blogPage.allPostsLabel}</Link>
    </PageTemplate>
  );
};

export default BlogPostTemplate;
