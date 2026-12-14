import type { Metadata } from 'next';

import { termsPage } from '@/content/pages';
import { pageMetadata } from '@/lib/metadata';
import LegalPageTemplate from '@/templates/LegalPageTemplate';

export const metadata: Metadata = pageMetadata(termsPage);

const TermsPage = () => (
  <LegalPageTemplate name="terms" title={termsPage.title} />
);

export default TermsPage;
