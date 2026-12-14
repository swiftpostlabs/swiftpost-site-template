'use client';

import Button, { type ButtonProps } from '@mui/material/Button';
import NextLink from 'next/link';

interface Props extends Omit<ButtonProps<'a'>, 'component' | 'href'> {
  href: string;
}

/** A button that navigates, through Next for site addresses so the base path applies. Client component, as `Link`. */
const ButtonLink: React.FC<Props> = ({ href, ...otherProps }) =>
  href.startsWith('/') && !href.startsWith('//') ?
    <Button component={NextLink} href={href} {...otherProps} />
  : <Button href={href} {...otherProps} />;

export type ButtonLinkProps = Props;
export default ButtonLink;
