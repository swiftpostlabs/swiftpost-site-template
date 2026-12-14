import ArticleIcon from '@mui/icons-material/Article';
import BuildIcon from '@mui/icons-material/Build';
import DevicesIcon from '@mui/icons-material/Devices';
import EmailIcon from '@mui/icons-material/Email';
import PaletteIcon from '@mui/icons-material/Palette';
import SpeedIcon from '@mui/icons-material/Speed';
import StarIcon from '@mui/icons-material/Star';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

/** Icons content files may name, so text files hold no imports. Add an entry to offer another. */
export const icons = {
  article: ArticleIcon,
  build: BuildIcon,
  devices: DevicesIcon,
  email: EmailIcon,
  palette: PaletteIcon,
  speed: SpeedIcon,
  star: StarIcon,
  support: SupportAgentIcon,
} as const;

export type IconName = keyof typeof icons;
