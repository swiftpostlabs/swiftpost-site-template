import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import PlaceIcon from '@mui/icons-material/Place';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import Link from '@swiftpost/elysium/ui/Link';

import {
  mapsHref,
  phoneHref,
  site,
  telegramHref,
  whatsappHref,
} from '@/content/site';

interface Props {
  /** For lines on the accent color: links take the surrounding text's color. */
  onPrimary?: boolean;
}

/** The ways to reach the site's owner, each with an icon: email, phone, WhatsApp, Telegram, address. */
const ContactLines: React.FC<Props> = ({ onPrimary = false }) => {
  const linkProps = onPrimary ? ({ color: 'inherit' } as const) : {};
  const { email, phone, whatsapp, telegram, address } = site.contact;
  const lines = [
    { Icon: EmailIcon, href: `mailto:${email}`, label: email, show: true },
    { Icon: PhoneIcon, href: phoneHref, label: phone, show: phone !== '' },
    {
      Icon: WhatsAppIcon,
      href: whatsappHref,
      label: 'WhatsApp',
      show: whatsapp && phone !== '',
    },
    {
      Icon: TelegramIcon,
      href: telegramHref,
      label: 'Telegram',
      show: telegram !== '',
    },
    { Icon: PlaceIcon, href: mapsHref, label: address, show: address !== '' },
  ];

  return (
    <Stack component="address" spacing={1} sx={{ fontStyle: 'normal' }}>
      {lines
        .filter(({ show }) => show)
        .map(({ Icon, href, label }) => (
          <Stack key={href} direction="row" spacing={1.5} alignItems="center">
            <Icon fontSize="small" aria-hidden />
            <Text>
              <Link
                href={href}
                external={href.startsWith('https:')}
                {...linkProps}
              >
                {label}
              </Link>
            </Text>
          </Stack>
        ))}
    </Stack>
  );
};

export default ContactLines;
