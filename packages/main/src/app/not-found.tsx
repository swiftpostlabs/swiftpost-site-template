import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';
import type { Metadata } from 'next';

import { homePage, notFoundPage } from '@/content/pages';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = {
  title: notFoundPage.title,
  robots: { index: false },
};

/** The 404 page: the static export writes it as `404.html`, which GitHub Pages and most hosts serve. */
const NotFound: React.FC = () => (
  <PageTemplate>
    <Stack spacing={3} alignItems="flex-start" paddingY={6}>
      <Text variant="h1">{notFoundPage.title}</Text>
      <Text sx={{ fontSize: '1.25rem' }}>{notFoundPage.text}</Text>
      <ButtonLink variant="contained" href={homePage.path}>
        {notFoundPage.backLabel}
      </ButtonLink>
    </Stack>
  </PageTemplate>
);

export default NotFound;
