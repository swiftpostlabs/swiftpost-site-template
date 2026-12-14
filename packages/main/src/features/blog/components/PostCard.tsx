import Card from '@swiftpost/elysium/ui/base/Card';
import CardContent from '@swiftpost/elysium/ui/base/CardContent';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import CardLink from '@swiftpost/elysium/ui/CardLink';
import Image from '@swiftpost/elysium/ui/Image';

import { formatDate, postPath, type PostMeta } from '@/features/blog/posts';

interface Props {
  post: PostMeta;
}

/** A post in a list: cover, date, title and description, linking to the post. */
const PostCard: React.FC<Props> = ({ post }) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardLink href={postPath(post.slug)} sx={{ height: '100%' }}>
      {post.image !== undefined && (
        <Image
          source={post.image}
          alt={post.imageAlt ?? ''}
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      )}
      <CardContent>
        <Stack spacing={1}>
          <Text
            variant="body2"
            color="text.secondary"
            component="time"
            dateTime={post.date}
          >
            {formatDate(post.date)}
          </Text>
          <Text variant="h5" component="h3">
            {post.title}
          </Text>
          <Text color="text.secondary">{post.description}</Text>
        </Stack>
      </CardContent>
    </CardLink>
  </Card>
);

export default PostCard;
