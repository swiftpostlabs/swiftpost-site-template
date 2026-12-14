'use client';

import MUILink, { type LinkProps as MUILinkProps } from '@mui/material/Link';
import NextLink from 'next/link';

interface Props extends Omit<MUILinkProps, 'component' | 'href'> {
  href: string;
  /** Opens a full URL in a new tab, safely; site links stay in the tab and go through Next. */
  external?: boolean;
  /** Takes color and weight from the surrounding text. */
  inheritStyle?: boolean;
}

const isSiteAddress = (href: string) =>
  href.startsWith('/') && !href.startsWith('//');

/**
 * MUI's link, navigating through Next for site addresses, so the base path and prefetching apply. A client
 * component: a server page cannot hand `NextLink` to MUI as its `component`, since a function does not cross
 * to the client.
 */
const Link: React.FC<Props> = ({
  href,
  external,
  inheritStyle,
  ...otherProps
}) => {
  const styleProps =
    inheritStyle === true ?
      ({ color: 'inherit', fontWeight: 'inherit' } as const)
    : {};
  if (isSiteAddress(href) && external !== true) {
    return (
      <MUILink
        component={NextLink}
        href={href}
        {...styleProps}
        {...otherProps}
      />
    );
  }
  return (
    <MUILink
      href={href}
      {...(external === true && { target: '_blank', rel: 'noopener' })}
      {...styleProps}
      {...otherProps}
    />
  );
};

export type LinkProps = Props;
export default Link;
