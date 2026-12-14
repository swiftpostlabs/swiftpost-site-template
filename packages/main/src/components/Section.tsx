import Box from '@swiftpost/elysium/ui/base/Box';
import type { StackProps } from '@swiftpost/elysium/ui/base/Stack';
import ContentFittedStack from '@swiftpost/elysium/ui/ContentFittedStack';

import { containerMaxWidth } from '@/styles/staticTheme';

const toneStyles = {
  plain: { bgcolor: 'background.default' },
  alt: { bgcolor: 'surface.alt' },
  primary: { bgcolor: 'primary.main', color: 'primary.contrastText' },
} as const;

export type SectionTone = keyof typeof toneStyles;

interface Props extends Omit<StackProps, 'component' | 'id'> {
  /** The band's background: the page's, the alternate surface, or the accent. */
  tone?: SectionTone;
  /** The band's anchor, such as `services` for `#services`. */
  id?: string;
  component?: React.ElementType;
}

/** A full-width band of the page, with its content in the site's container. Pages are built from these. */
const Section: React.FC<Props> = ({
  tone = 'plain',
  id,
  component = 'section',
  children,
  ...contentProps
}) => (
  <Box component={component} id={id} sx={toneStyles[tone]}>
    <ContentFittedStack
      contentMaxWidth={containerMaxWidth}
      paddingX={{ xs: 2, md: 3 }}
      paddingY={{ xs: 6, md: 10 }}
      {...contentProps}
    >
      {children}
    </ContentFittedStack>
  </Box>
);

export type SectionProps = Props;
export default Section;
