import Text from '@swiftpost/elysium/ui/base/Text';
import type { Metadata } from 'next';

import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import { aboutContent } from '@/content/about';
import { aboutPage } from '@/content/pages';
import { pageMetadata } from '@/lib/metadata';
import PageTemplate from '@/templates/PageTemplate';

export const metadata: Metadata = pageMetadata(aboutPage);

/** A simple page of text: the pattern for any page that is mostly prose. */
const AboutPage: React.FC = () => (
  <PageTemplate>
    <PageHeader title={aboutPage.title} intro={aboutContent.intro} />
    <Prose>
      {aboutContent.sections.map(({ heading, paragraphs }) => [
        <Text key={heading} variant="h2">
          {heading}
        </Text>,
        ...paragraphs.map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        )),
      ])}
    </Prose>
  </PageTemplate>
);

export default AboutPage;
