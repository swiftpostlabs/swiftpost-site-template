import CssBaseline from '@swiftpost/elysium/ui/base/CssBaseline';
import InitColorSchemeScript from '@swiftpost/elysium/ui/base/InitColorSchemeScript';
import AppRouterCacheProvider from '@swiftpost/elysium/core/AppRouterCacheProvider';
import ThemeProvider from '@swiftpost/elysium/core/ThemeProvider';
import type { Metadata } from 'next';

import CookieConsent from '@/components/CookieConsent';
import { blogPage } from '@/content/pages';
import { site } from '@/content/site';
import { colorSchemeAttribute } from '@/styles/staticTheme';
import { theme } from '@/styles/theme';

// `metadataBase` is the site's origin; Next adds the base path to relative metadata addresses itself.
export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.author.name }],
  alternates: {
    types: { 'application/rss+xml': blogPage.feedPath },
  },
  twitter: { card: 'summary_large_image' },
};

interface Props {
  children: React.ReactNode;
}

const RootLayout: React.FC<Props> = ({ children }) => (
  // The color-scheme script changes <html>'s class before React hydrates: React is told to expect it.
  <html lang={site.language} suppressHydrationWarning>
    <body>
      <InitColorSchemeScript attribute={colorSchemeAttribute} />
      <AppRouterCacheProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline enableColorScheme />
          {children}
          {site.features.cookieConsent && <CookieConsent />}
        </ThemeProvider>
      </AppRouterCacheProvider>
    </body>
  </html>
);

export default RootLayout;
