import Box from '@swiftpost/elysium/ui/base/Box';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';

import { icons, type IconName } from '@/components/icons';

interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

interface Props {
  items: readonly Feature[];
}

/** Short points with an icon each, in one to four columns depending on the screen. */
const FeatureGrid: React.FC<Props> = ({ items }) => (
  <Box
    sx={{
      display: 'grid',
      gap: 4,
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, 1fr)',
        md: `repeat(${String(Math.min(items.length, 4))}, 1fr)`,
      },
    }}
  >
    {items.map(({ icon, title, text }) => {
      const Icon = icons[icon];
      return (
        <Stack key={title} spacing={1}>
          <Icon color="primary" fontSize="large" aria-hidden />
          <Text variant="h5" component="h3">
            {title}
          </Text>
          <Text color="text.secondary">{text}</Text>
        </Stack>
      );
    })}
  </Box>
);

export default FeatureGrid;
