'use client';

import CardActionArea, {
  type CardActionAreaProps,
} from '@mui/material/CardActionArea';
import NextLink from 'next/link';

interface Props extends Pick<CardActionAreaProps, 'sx' | 'children'> {
  href: string;
}

/** A card's clickable area, navigating through Next. Client component, as `Link`. */
const CardLink: React.FC<Props> = ({ href, sx, children }) => (
  <CardActionArea component={NextLink} href={href} sx={sx}>
    {children}
  </CardActionArea>
);

export type CardLinkProps = Props;
export default CardLink;
