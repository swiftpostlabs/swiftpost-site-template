import type { Metadata } from 'next';

import { privacyPage } from '@/content/pages';
import { pageMetadata } from '@/lib/metadata';
import LegalPageTemplate from '@/templates/LegalPageTemplate';

export const metadata: Metadata = pageMetadata(privacyPage);

const PrivacyPage = () => (
  <LegalPageTemplate name="privacy" title={privacyPage.title} />
);

export default PrivacyPage;
