import Box from '@swiftpost/elysium/ui/base/Box';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import type { Metadata } from 'next';

import ContactLines from '@/components/ContactLines';
import PageHeader from '@/components/PageHeader';
import RequestForm from '@/components/RequestForm';
import { contactPage } from '@/content/pages';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = pageMetadata(contactPage);

/** The contact page: the request form beside the direct contacts. */
const ContactPage: React.FC = () => (
  <PageTemplate>
    <PageHeader title={contactPage.title} intro={contactPage.intro} />
    <Box
      sx={{
        display: 'grid',
        gap: 6,
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
        alignItems: 'start',
      }}
    >
      <RequestForm />
      <Stack spacing={2}>
        <Text variant="h3" component="h2">
          {contactPage.directHeading}
        </Text>
        <ContactLines />
      </Stack>
    </Box>
  </PageTemplate>
);

export default ContactPage;
