import { SocialWorkAboutPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'About Shubh Shree Seva Samiti | Bhopal',
  'Discover Shubh Shree Seva Samiti’s background, mission, values, and stated focus areas in community welfare and development.',
  '/social-work/about'
);

export default function SocialWorkAboutRoute() {
  return <SocialWorkAboutPage />;
}
