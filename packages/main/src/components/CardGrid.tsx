import Box from '@swiftpost/elysium/ui/base/Box';

interface Props {
  children: React.ReactNode;
}

/** Cards in a responsive grid: one column on a phone, up to three on a wide screen. */
const CardGrid: React.FC<Props> = ({ children }) => (
  <Box
    sx={{
      display: 'grid',
      gap: 3,
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, 1fr)',
        lg: 'repeat(3, 1fr)',
      },
    }}
  >
    {children}
  </Box>
);

export default CardGrid;
