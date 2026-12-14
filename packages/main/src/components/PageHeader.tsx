import Breadcrumbs from '@swiftpost/elysium/ui/base/Breadcrumbs';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import Link from '@swiftpost/elysium/ui/Link';

import { frameText, homePage } from '@/content/pages';

interface Crumb {
  href: string;
  label: string;
}

interface Props {
  title: string;
  intro?: string;
  /** The pages above this one, home excluded: home is always first. */
  parents?: readonly Crumb[];
  /** Under the title, such as a post's date. */
  meta?: React.ReactNode;
}

/** A page's title block: breadcrumbs, the main heading and an introduction. */
const PageHeader: React.FC<Props> = ({ title, intro, parents = [], meta }) => (
  <Stack spacing={2}>
    <Breadcrumbs aria-label={frameText.breadcrumbLabel}>
      {[{ href: homePage.path, label: homePage.title }, ...parents].map(
        ({ href, label }) => (
          <Link key={href} href={href} underline="hover" color="text.secondary">
            {label}
          </Link>
        ),
      )}
      <Text color="text.primary" aria-current="page">
        {title}
      </Text>
    </Breadcrumbs>
    <Text variant="h1">{title}</Text>
    {meta}
    {intro !== undefined && (
      <Text
        color="text.secondary"
        sx={{ fontSize: '1.25rem', maxWidth: '40em' }}
      >
        {intro}
      </Text>
    )}
  </Stack>
);

export default PageHeader;
