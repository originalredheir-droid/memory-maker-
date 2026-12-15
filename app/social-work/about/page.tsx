import { SocialWorkAboutPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'About Shubh Shree Seva Samiti',
  'Read about the Samiti’s background, vision, mission, objectives, core values, and pending organization details.',
  '/social-work/about'
);

export default function SocialWorkAboutRoute() {
  return <SocialWorkAboutPage />;
}
