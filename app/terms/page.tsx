import LegalPage from '../components/legal-page';
import { termsPage, pageMeta } from '@/lib/content';

export const metadata = pageMeta({
  path: `/${termsPage.slug}`,
  metaTitle: termsPage.metaTitle,
  metaDescription: termsPage.metaDescription,
});

export default function TermsPage() {
  return <LegalPage page={termsPage} />;
}
