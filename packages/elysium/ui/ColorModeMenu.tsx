'use client';

import Brightness4Icon from '@mui/icons-material/Brightness4';
import CheckIcon from '@mui/icons-material/Check';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useColorScheme } from '@mui/material/styles';
import Tooltip from '@mui/material/Tooltip';
import { useState } from 'react';

export interface ColorModeLabels {
  button: string;
  system: string;
  light: string;
  dark: string;
}

const englishLabels: ColorModeLabels = {
  button: 'Color mode',
  system: 'Follow the system',
  light: 'Light',
  dark: 'Dark',
};

interface Props {
  /** The menu's wording, for a site in another language. */
  labels?: ColorModeLabels;
}

/**
 * The color mode: follow the system (the default), light or dark. MUI keeps the choice in the browser
 * (`useColorScheme`); before it has read it, on the server and the first render, the button shows a neutral
 * icon. Needs a theme with `colorSchemes` and `cssVariables`, as `createSiteTheme` makes.
 */
const ColorModeMenu: React.FC<Props> = ({ labels = englishLabels }) => {
  const { mode, setMode } = useColorScheme();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const modes = [
    { mode: 'system', label: labels.system, Icon: SettingsBrightnessIcon },
    { mode: 'light', label: labels.light, Icon: LightModeIcon },
    { mode: 'dark', label: labels.dark, Icon: DarkModeIcon },
  ] as const;
  const current = modes.find((each) => each.mode === mode);
  const Icon = current?.Icon ?? Brightness4Icon;
  const label =
    current === undefined ?
      labels.button
    : `${labels.button}: ${current.label}`;

  return (
    <>
      <Tooltip title={label}>
        <IconButton
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={anchor !== null}
          onClick={(event) => {
            setAnchor(event.currentTarget);
          }}
        >
          <Icon />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => {
          setAnchor(null);
        }}
      >
        {modes.map(({ mode: each, label: itemLabel, Icon: ItemIcon }) => (
          <MenuItem
            key={each}
            selected={each === mode}
            onClick={() => {
              setMode(each);
              setAnchor(null);
            }}
          >
            <ListItemIcon>
              <ItemIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{itemLabel}</ListItemText>
            {each === mode && <CheckIcon fontSize="small" sx={{ ml: 2 }} />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default ColorModeMenu;
