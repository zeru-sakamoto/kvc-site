import LegalPage from '../components/legal-page';
import { privacyPage, pageMeta } from '@/lib/content';

export const metadata = pageMeta({
  path: `/${privacyPage.slug}`,
  metaTitle: privacyPage.metaTitle,
  metaDescription: privacyPage.metaDescription,
});

export default function PrivacyPage() {
  return <LegalPage page={privacyPage} />;
}
