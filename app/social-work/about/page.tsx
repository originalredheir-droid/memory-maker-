import { SocialWorkAboutPage } from '@/components/SocialWorkInstitutionalPages';
import {
  createSocialWorkMetadata,
  SOCIAL_WORK_SHARE_IMAGES,
} from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'About Shubh Shree Seva Samiti | Bhopal NGO',
  'Meet founder Smt. Rashmi Pandey and Program Director Alpana Sharma. Explore the Samiti’s community work, social welfare programs, and local initiatives in Bhopal.',
  '/social-work/about',
  SOCIAL_WORK_SHARE_IMAGES.about
);

export default function SocialWorkAboutRoute() {
  return <SocialWorkAboutPage />;
}
