'use client';

import { createTheme, type ThemeOptions } from '@mui/material/styles';
import type { PaletteColorOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface SurfacePalette {
    /** The background of alternating page bands. */
    alt: string;
    footer: string;
    footerText: string;
    footerLink: string;
    /** Links and focus rings: the primary color where it reads well as text, a lighter shade where it doesn't. */
    link: string;
  }
  interface Palette {
    surface: SurfacePalette;
  }
  interface PaletteOptions {
    surface?: SurfacePalette;
  }
}

export interface SchemeColors {
  primary: PaletteColorOptions;
  secondary?: PaletteColorOptions;
  text: { primary: string; secondary: string };
  background: { default: string; paper: string };
  divider: string;
  surface: {
    alt: string;
    footer: string;
    footerText: string;
    footerLink: string;
    link: string;
  };
}

export interface SiteThemeInput {
  /** Spacing, breakpoints, typography and other options that need no client code (a theme's `static.ts`). */
  staticOptions: ThemeOptions;
  light: SchemeColors;
  dark: SchemeColors;
  /** How `<html>` marks the color scheme; pass the same value to `InitColorSchemeScript`. */
  colorSchemeAttribute: 'class' | 'data';
}

/**
 * A site theme with a light and a dark color scheme, as CSS variables switched on `<html>`, so a static page
 * never flashes the other mode. Adds a visible keyboard focus ring, flat buttons, and links and outlined buttons
 * colored with `surface.link`.
 */
export const createSiteTheme = ({
  staticOptions,
  light,
  dark,
  colorSchemeAttribute,
}: SiteThemeInput) =>
  createTheme({
    ...staticOptions,
    cssVariables: { colorSchemeSelector: colorSchemeAttribute },
    colorSchemes: { light: { palette: light }, dark: { palette: dark } },
    components: {
      ...staticOptions.components,
      MuiButtonBase: {
        styleOverrides: {
          root: {
            '&.Mui-focusVisible': {
              outline: '3px solid var(--mui-palette-surface-link)',
              outlineOffset: '2px',
            },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        // Outlined and text buttons show the accent as text: use the link color, which keeps 4.5:1 in both schemes.
        styleOverrides: {
          ...staticOptions.components?.MuiButton?.styleOverrides,
          outlinedPrimary: {
            color: 'var(--mui-palette-surface-link)',
            borderColor: 'var(--mui-palette-surface-link)',
          },
          textPrimary: { color: 'var(--mui-palette-surface-link)' },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: ({ ownerState }) =>
            ownerState.color === undefined || ownerState.color === 'primary' ?
              {
                color: 'var(--mui-palette-surface-link)',
                textDecorationColor: 'currentColor',
                textUnderlineOffset: '0.15em',
              }
            : {},
        },
      },
    },
  });
