import ConstructionIcon from '@mui/icons-material/Construction';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';
import type { Metadata } from 'next';

import { constructionPage, homePage } from '@/content/pages';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = {
  ...pageMetadata(constructionPage),
  robots: { index: false },
};

/** A placeholder for a page still being built: link menu entries here until the page exists. */
const ConstructionPage: React.FC = () => (
  <PageTemplate>
    <Stack spacing={3} alignItems="flex-start" paddingY={6}>
      <ConstructionIcon color="primary" sx={{ fontSize: 64 }} aria-hidden />
      <Text variant="h1">{constructionPage.title}</Text>
      <Text sx={{ fontSize: '1.25rem', maxWidth: '36em' }}>
        {constructionPage.text}
      </Text>
      <ButtonLink variant="contained" href={homePage.path}>
        {constructionPage.backLabel}
      </ButtonLink>
    </Stack>
  </PageTemplate>
);

export default ConstructionPage;
