import Box from '@swiftpost/elysium/ui/base/Box';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import ContentFittedStack from '@swiftpost/elysium/ui/ContentFittedStack';
import Link from '@swiftpost/elysium/ui/Link';

import { footerLinks, frameText } from '@/content/pages';
import { mapsHref, phoneHref, site } from '@/content/site';
import { containerMaxWidth } from '@/styles/staticTheme';

const footerLinkSx = { color: 'surface.footerLink' } as const;
const currentYear = new Date().getFullYear();

/** The site's dark footer: name and contacts, useful links, social profiles, copyright. */
const Footer: React.FC = () => (
  <Box
    component="footer"
    sx={{ bgcolor: 'surface.footer', color: 'surface.footerText' }}
  >
    <ContentFittedStack
      contentMaxWidth={containerMaxWidth}
      paddingX={{ xs: 2, md: 3 }}
      paddingY={4}
      spacing={2}
    >
      <Stack
        component="address"
        direction={{ xs: 'column', md: 'row' }}
        columnGap={3}
        rowGap={1}
        flexWrap="wrap"
        sx={{ fontStyle: 'normal' }}
      >
        <Text variant="body2" fontWeight={700}>
          {site.name}
        </Text>
        <Text variant="body2">
          <Link href={`mailto:${site.contact.email}`} sx={footerLinkSx}>
            {site.contact.email}
          </Link>
        </Text>
        {site.contact.phone !== '' && (
          <Text variant="body2">
            <Link href={phoneHref} sx={footerLinkSx}>
              {site.contact.phone}
            </Link>
          </Text>
        )}
        {site.contact.address !== '' && (
          <Text variant="body2">
            <Link href={mapsHref} external sx={footerLinkSx}>
              {site.contact.address}
            </Link>
          </Text>
        )}
      </Stack>
      <Stack
        component="nav"
        aria-label={frameText.footerMenuLabel}
        direction="row"
        columnGap={3}
        rowGap={1}
        flexWrap="wrap"
      >
        {footerLinks.map(({ href, label }) => (
          <Text key={href} variant="body2">
            <Link href={href} sx={footerLinkSx}>
              {label}
            </Link>
          </Text>
        ))}
        {site.social.map(({ href, label }) => (
          <Text key={href} variant="body2">
            <Link href={href} external sx={footerLinkSx}>
              {label}
            </Link>
          </Text>
        ))}
      </Stack>
      <Text variant="body2" sx={{ opacity: 0.8 }}>
        {`© ${currentYear} ${site.author.name}. ${frameText.copyright}`}
        {site.templateAttribution && (
          <>
            {' '}
            <Link
              href="https://github.com/swiftpostlab/swiftpost-site-template"
              external
              sx={footerLinkSx}
            >
              {frameText.templateCredit}
            </Link>
          </>
        )}
      </Text>
    </ContentFittedStack>
  </Box>
);

export default Footer;
