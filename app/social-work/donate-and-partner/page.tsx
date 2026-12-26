import { SocialWorkDonatePartnerPage } from '@/components/SocialWorkInstitutionalPages';
import {
  createSocialWorkMetadata,
  SOCIAL_WORK_SHARE_IMAGES,
} from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'CSR Partnerships in Bhopal | Shubh Shree Seva Samiti',
  'Discuss CSR partnerships and community collaboration with Shubh Shree Seva Samiti in Bhopal. Contact the Samiti to learn about current initiatives.',
  '/social-work/donate-and-partner',
  SOCIAL_WORK_SHARE_IMAGES.partnerships
);

export default function SocialWorkDonatePartnerRoute() {
  return <SocialWorkDonatePartnerPage />;
}
