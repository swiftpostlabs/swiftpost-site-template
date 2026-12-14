import Stack from '@swiftpost/elysium/ui/base/Stack';

import { staticTheme } from '@/styles/staticTheme';

/** The thin accent band at the top of every page. */
const TopBar: React.FC = () => (
  <Stack
    height={staticTheme.spacing(1)}
    width="100%"
    sx={{ backgroundColor: 'primary.dark', flexShrink: 0 }}
  />
);

export default TopBar;
