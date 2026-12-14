import Box from '@swiftpost/elysium/ui/base/Box';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';
import ColorModeMenu from '@swiftpost/elysium/ui/ColorModeMenu';
import ContentFittedStack from '@swiftpost/elysium/ui/ContentFittedStack';
import Link from '@swiftpost/elysium/ui/Link';

import Logo from '@/components/Logo';
import MobileMenu from '@/components/MobileMenu';
import { contactPage, frameText, homePage, navigation } from '@/content/pages';
import { site } from '@/content/site';
import { containerMaxWidth, staticTheme } from '@/styles/staticTheme';

/**
 * The site's header: the wordmark on the left, linking home; the menu, the color mode and the call to action on
 * the right. On a phone the menu folds into `MobileMenu`.
 */
const Header: React.FC = () => (
  <Box
    component="header"
    sx={{
      bgcolor: 'background.default',
      borderBottom: 1,
      borderColor: 'divider',
    }}
  >
    <ContentFittedStack
      contentMaxWidth={containerMaxWidth}
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      spacing={{ xs: 1, sm: 2 }}
      paddingX={{ xs: 1.5, sm: 2, md: 3 }}
      minHeight={staticTheme.spacing(10)}
    >
      <Link href={homePage.path} underline="none" color="inherit">
        <Logo />
      </Link>
      <Box
        component="nav"
        aria-label={frameText.mainMenuLabel}
        sx={{
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          gap: 3,
        }}
      >
        {navigation.map(({ href, label }) => (
          <Link key={href} href={href} underline="hover" color="text.primary">
            {label}
          </Link>
        ))}
        <ColorModeMenu labels={frameText.colorMode} />
        <ButtonLink
          variant="contained"
          href={contactPage.path}
          sx={{ whiteSpace: 'nowrap' }}
        >
          {site.contact.callToAction}
        </ButtonLink>
      </Box>
      <Box
        sx={{
          display: { xs: 'flex', md: 'none' },
          alignItems: 'center',
          gap: 1,
        }}
      >
        <ColorModeMenu labels={frameText.colorMode} />
        <MobileMenu />
      </Box>
    </ContentFittedStack>
  </Box>
);

export default Header;
