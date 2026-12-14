'use client';

import { createSiteTheme } from '../createSiteTheme';
import { colorSchemeAttribute, staticThemeOptions } from './static';

/**
 * Gamut, elysium's default theme: the giordytech site's colors, loosely after the WordPress Neve theme's "Base"
 * and "Dark Mode" palettes. In light mode the accent is giordytech's deep blue (#002a9f, #001d7f on hover)
 * rather than Neve's. In dark mode buttons keep Neve's blue fill, while links and focus rings use a lighter
 * blue: Neve's reads at about 3.2:1 as text on the dark background, under the 4.5:1 body text needs.
 */
export const theme = createSiteTheme({
  staticOptions: staticThemeOptions,
  colorSchemeAttribute,
  light: {
    primary: { main: '#002a9f', dark: '#001d7f', contrastText: '#ffffff' },
    // Neve has one text color: no lighter shade for secondary text.
    text: { primary: '#272626', secondary: '#272626' },
    background: { default: '#ffffff', paper: '#ffffff' },
    divider: '#d9d9d9',
    surface: {
      alt: '#f4f5f7',
      footer: '#24292e',
      footerText: '#ffffff',
      footerLink: '#ffffff',
      link: '#002a9f',
    },
  },
  dark: {
    primary: {
      main: '#0065cb',
      dark: '#0057ad',
      light: '#66b2ff',
      contrastText: '#ffffff',
    },
    text: { primary: '#ffffff', secondary: '#b0bec5' },
    background: { default: '#0d1821', paper: '#14232f' },
    divider: 'rgba(255, 255, 255, 0.12)',
    surface: {
      alt: '#14232f',
      footer: '#070e13',
      footerText: '#ffffff',
      footerLink: '#66b2ff',
      link: '#66b2ff',
    },
  },
});
