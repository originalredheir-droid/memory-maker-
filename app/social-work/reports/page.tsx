import { SocialWorkReportsPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Reports & Transparency | Shubh Shree Seva Samiti',
  'Reports, financial statements, certificates, CSR documentation, and organizational policies will be published when supplied and verified.',
  '/social-work/reports'
);

export default function SocialWorkReportsRoute() {
  return <SocialWorkReportsPage />;
}
