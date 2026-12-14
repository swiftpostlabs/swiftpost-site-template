import Text from '@swiftpost/elysium/ui/base/Text';

import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { formatDate } from '@/features/blog/posts';
import { renderMdx } from '@/features/blog/renderMdx';
import { readLegalPage } from '@/features/legal/legalPage';
import PageTemplate from '@/templates/PageTemplate';

interface Props {
  name: 'privacy' | 'terms';
  title: string;
  updatedLabel?: string;
}

/** A legal page: its MDX text from `src/content/legal/`, with the date it was last updated. */
const LegalPageTemplate = async ({
  name,
  title,
  updatedLabel = 'Last updated',
}: Props) => {
  const { source, updated } = readLegalPage(name);
  return (
    <PageTemplate>
      <PageHeader
        title={title}
        meta={
          updated !== undefined && (
            <Text color="text.secondary">{`${updatedLabel}: ${formatDate(updated)}`}</Text>
          )
        }
      />
      <Prose>{await renderMdx(source)}</Prose>
    </PageTemplate>
  );
};

export default LegalPageTemplate;
