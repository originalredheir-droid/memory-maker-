import { SocialWorkDonatePartnerPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Donate & Partner | Shubh Shree Seva Samiti',
  'Learn how to support the Samiti’s stated social welfare work, explore pending documentation, and contact the organization about a partnership.',
  '/social-work/donate-and-partner'
);

export default function SocialWorkDonatePartnerRoute() {
  return <SocialWorkDonatePartnerPage />;
}
