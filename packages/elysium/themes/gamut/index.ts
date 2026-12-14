'use client';

import { createSiteTheme } from '../createSiteTheme';
import { colorSchemeAttribute, staticThemeOptions } from './static';

/**
 * Gamut, elysium's default theme: an indigo accent on white, and a dark scheme with a lighter accent for
 * text so links keep at least 4.5:1 contrast.
 */
export const theme = createSiteTheme({
  staticOptions: staticThemeOptions,
  colorSchemeAttribute,
  light: {
    primary: { main: '#3949ab', dark: '#283593', contrastText: '#ffffff' },
    text: { primary: '#1f2328', secondary: '#57606a' },
    background: { default: '#ffffff', paper: '#ffffff' },
    divider: '#d8dee4',
    surface: {
      alt: '#f4f5f9',
      footer: '#1f2328',
      footerText: '#ffffff',
      footerLink: '#ffffff',
      link: '#3949ab',
    },
  },
  dark: {
    primary: {
      main: '#5c6bc0',
      dark: '#3949ab',
      light: '#9fa8da',
      contrastText: '#ffffff',
    },
    text: { primary: '#f0f3f6', secondary: '#b1bac4' },
    background: { default: '#0f1218', paper: '#171b24' },
    divider: 'rgba(255, 255, 255, 0.12)',
    surface: {
      alt: '#171b24',
      footer: '#08090d',
      footerText: '#ffffff',
      footerLink: '#9fa8da',
      link: '#9fa8da',
    },
  },
});
