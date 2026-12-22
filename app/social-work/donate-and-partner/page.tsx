import { SocialWorkDonatePartnerPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'CSR Partnerships | Shubh Shree Seva Samiti',
  'Explore CSR partnership opportunities with Shubh Shree Seva Samiti in Bhopal. Contact the organization to confirm current donation methods and documentation.',
  '/social-work/donate-and-partner'
);

export default function SocialWorkDonatePartnerRoute() {
  return <SocialWorkDonatePartnerPage />;
}
