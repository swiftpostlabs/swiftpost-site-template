'use client';

import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@swiftpost/elysium/ui/base/Drawer';
import IconButton from '@swiftpost/elysium/ui/base/IconButton';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';
import Link from '@swiftpost/elysium/ui/Link';
import { useState } from 'react';

import { contactPage, frameText, navigation } from '@/content/pages';
import { site } from '@/content/site';

/** The menu on a phone: a button that opens the links in a panel from the right. */
const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <IconButton
        aria-label={frameText.openMenuLabel}
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen(true);
        }}
      >
        <MenuIcon />
      </IconButton>
      <Drawer anchor="right" open={isOpen} onClose={close}>
        <Stack
          component="nav"
          aria-label={frameText.mainMenuLabel}
          spacing={2}
          padding={3}
          minWidth={240}
        >
          <IconButton
            aria-label={frameText.closeMenuLabel}
            onClick={close}
            sx={{ alignSelf: 'flex-end' }}
          >
            <CloseIcon />
          </IconButton>
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              underline="hover"
              color="text.primary"
              variant="h6"
              onClick={close}
            >
              {label}
            </Link>
          ))}
          <ButtonLink
            variant="contained"
            href={contactPage.path}
            onClick={close}
          >
            {site.contact.callToAction}
          </ButtonLink>
        </Stack>
      </Drawer>
    </>
  );
};

export default MobileMenu;
