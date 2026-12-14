'use client';

import Button from '@swiftpost/elysium/ui/base/Button';
import Paper from '@swiftpost/elysium/ui/base/Paper';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import Link from '@swiftpost/elysium/ui/Link';
import { useEffect, useState } from 'react';

import { frameText, privacyPage } from '@/content/pages';

export type ConsentChoice = 'accepted' | 'refused';

const storageKey = 'cookie-consent';

/** The visitor's choice, or null before they made one. Analytics code reads this before it loads. */
export const readConsent = (): ConsentChoice | null => {
  const value = window.localStorage.getItem(storageKey);
  return value === 'accepted' || value === 'refused' ? value : null;
};

/**
 * The cookie notice, at the bottom of the screen until the visitor accepts or refuses. Rendered only when
 * `site.features.cookieConsent` is on. Refusing must be as easy as accepting, under the EU's rules.
 */
const CookieConsent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // The stored choice exists only in the browser, so the notice opens after the first render.
    setIsOpen(readConsent() === null);
  }, []);

  if (!isOpen) {
    return null;
  }

  const choose = (choice: ConsentChoice) => {
    window.localStorage.setItem(storageKey, choice);
    window.dispatchEvent(new CustomEvent(storageKey, { detail: choice }));
    setIsOpen(false);
  };

  return (
    <Paper
      role="region"
      aria-label={frameText.cookieNotice.moreLabel}
      elevation={6}
      sx={{
        position: 'fixed',
        insetInline: { xs: 8, sm: 16 },
        bottom: { xs: 8, sm: 16 },
        zIndex: 'snackbar',
        padding: 2,
        maxWidth: 720,
        marginInline: 'auto',
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', sm: 'center' }}
      >
        <Text variant="body2" sx={{ flexGrow: 1 }}>
          {frameText.cookieNotice.text}{' '}
          <Link href={privacyPage.path}>
            {frameText.cookieNotice.moreLabel}
          </Link>
        </Text>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            onClick={() => {
              choose('refused');
            }}
          >
            {frameText.cookieNotice.refuse}
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              choose('accepted');
            }}
          >
            {frameText.cookieNotice.accept}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default CookieConsent;
