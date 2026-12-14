import Box from '@swiftpost/elysium/ui/base/Box';

import { frameText } from '@/content/pages';

/** The first thing a keyboard reaches: a link past the header to the page's content, shown only when focused. */
const SkipLink: React.FC = () => (
  <Box
    component="a"
    href="#main"
    sx={{
      position: 'absolute',
      left: '-10000px',
      top: 'auto',
      zIndex: 'tooltip',
      '&:focus': {
        left: 16,
        top: 16,
        padding: 1.5,
        bgcolor: 'background.paper',
        color: 'text.primary',
        outline: '3px solid var(--mui-palette-surface-link)',
      },
    }}
  >
    {frameText.skipToContent}
  </Box>
);

export default SkipLink;
