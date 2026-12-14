import Box from '@swiftpost/elysium/ui/base/Box';

interface Props {
  children: React.ReactNode;
}

/**
 * Long-form text at a readable width, with spacing for plain HTML inside it: the legal pages' text and the
 * blog's MDX output.
 */
const Prose: React.FC<Props> = ({ children }) => (
  <Box
    sx={{
      maxWidth: '46em',
      '& > * + *': { marginTop: 2 },
      '& h2': { marginTop: 5, typography: 'h3' },
      '& h3': { marginTop: 4, typography: 'h4' },
      '& h4': { marginTop: 3, typography: 'h5' },
      '& ul, & ol': { paddingLeft: 3 },
      '& li + li': { marginTop: 0.5 },
      '& img': { maxWidth: '100%', height: 'auto', borderRadius: 1 },
      '& hr': { border: 0, borderTop: 1, borderColor: 'divider', marginY: 4 },
    }}
  >
    {children}
  </Box>
);

export default Prose;
