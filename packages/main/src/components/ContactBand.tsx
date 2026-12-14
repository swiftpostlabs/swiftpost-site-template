import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';

import ContactLines from '@/components/ContactLines';
import Section from '@/components/Section';
import { contactPage } from '@/content/pages';
import { site } from '@/content/site';

interface Props {
  heading: string;
  text: string;
}

/** The closing call to action on the accent color: a heading, a line, the button to the contact page, contacts. */
const ContactBand: React.FC<Props> = ({ heading, text }) => (
  <Section tone="primary" component="aside" spacing={3} alignItems="flex-start">
    <Text variant="h2">{heading}</Text>
    <Text sx={{ fontSize: '1.125rem', maxWidth: '40em' }}>{text}</Text>
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={4}
      alignItems={{ xs: 'flex-start', md: 'center' }}
    >
      <ButtonLink
        variant="contained"
        size="large"
        href={contactPage.path}
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          '&:hover': { bgcolor: 'surface.alt' },
        }}
      >
        {site.contact.callToAction}
      </ButtonLink>
      <ContactLines onPrimary />
    </Stack>
  </Section>
);

export default ContactBand;
