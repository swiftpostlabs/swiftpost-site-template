import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import ButtonLink from '@swiftpost/elysium/ui/ButtonLink';

import Section from '@/components/Section';

interface Action {
  label: string;
  href: string;
}

interface Props {
  title: string;
  text?: string;
  primaryAction?: Action;
  secondaryAction?: Action;
}

/** The page's opening band: the main heading, a line of text, and up to two buttons. */
const Hero: React.FC<Props> = ({
  title,
  text,
  primaryAction,
  secondaryAction,
}) => (
  <Section spacing={3} alignItems="flex-start">
    <Text variant="h1" sx={{ maxWidth: '20em' }}>
      {title}
    </Text>
    {text !== undefined && (
      <Text
        variant="body1"
        color="text.secondary"
        sx={{ maxWidth: '40em', fontSize: '1.25rem' }}
      >
        {text}
      </Text>
    )}
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      width={{ xs: '100%', sm: 'auto' }}
    >
      {primaryAction !== undefined && (
        <ButtonLink variant="contained" size="large" href={primaryAction.href}>
          {primaryAction.label}
        </ButtonLink>
      )}
      {secondaryAction !== undefined && (
        <ButtonLink variant="outlined" size="large" href={secondaryAction.href}>
          {secondaryAction.label}
        </ButtonLink>
      )}
    </Stack>
  </Section>
);

export type HeroProps = Props;
export default Hero;
